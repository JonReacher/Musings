import {summarizeMs,PRESETS,graphicsProfile} from '../../src/index.js'
import {scenes} from './landscape.js'
import {skies} from './sky.js'

export const defaults=()=>({...graphicsProfile('laptop'),scene:'lookout',time:'dusk',fog:50,trees:70,orbit:false,wire:false})
export const profiles=['laptop','native','high','enhanced']
export function profileOf(s){
  return profiles.find(id=>{
    const p=graphicsProfile(id)
    return s.backend===p.backend&&s.quality===p.quality&&s.adaptive===p.adaptive
  })||'custom'
}
export const sceneName=id=>scenes.find(s=>s.id===id).title
export const sum=a=>a.reduce((total,n)=>total+n,0)
export const rate=frames=>frames.length*1000/sum(frames)
export const historyKey='ghostengine.dashboard.runs.v1'
export const limit=25
export const warmup=2000
// Increment for a change to the workload or results format. Comparisons
// are valid only between identical scene generators and camera routes.
const schema=1
export function renderTarget(target,viewport){
  if(target==='1080p')return [1920,1080,1]
  if(target==='720p')return [1280,720,1]
  return viewport
}

// Rows are measured at the end of the display interval following a render.
// Average FPS is frames / wall time, never a mean of instantaneous FPS.
export class Meter {
  constructor(){this.reset()}
  reset(){
    this.frames=[]
    this.points=[]
    this.last=null
  }
  add(now,ms,cpu){
    if(ms<=0||!Number.isFinite(ms)||!Number.isFinite(cpu))return
    const rows=this.frames
    rows.push({now,ms,cpu})
    while(rows.length>1&&rows[0].now<=now-500)rows.shift()
    if(this.last!==null&&now-this.last<135)return
    const frame=sum(rows.map(f=>f.ms))/rows.length
    const point={at:now,fps:1000/frame,frame,cpu:sum(rows.map(f=>f.cpu))/rows.length}
    this.last=now
    this.points.push(point)
    while(this.points[0].at<now-60000)this.points.shift()
    return point
  }
}

export class Run {
  constructor(config){
    this.config=config
    this.frames=[]
    this.work=[]
    this.points=[]
    this.elapsed=0
    this.segment=0
    this.segmentCount=0
    this.min=null
    this.max=null
  }
  sample(ms,{cpu,w,h}){
    if(!Number.isFinite(ms)||ms<=0)return
    this.frames.push(ms)
    this.work.push(cpu)
    this.elapsed+=ms
    if(!this.min||w*h<this.min[0]*this.min[1])this.min=[w,h]
    if(!this.max||w*h>this.max[0]*this.max[1])this.max=[w,h]
    this.segmentCount++
    const span=this.elapsed-this.segment
    if(span>=250||this.complete){
      this.points.push({at:this.elapsed,fps:this.segmentCount*1000/span})
      this.segmentCount=0
      this.segment=this.elapsed
    }
  }
  get complete(){return this.elapsed>=this.config.duration*1000}
  finish(gpu){
    if(!this.complete||!this.frames.length)throw Error('Incomplete benchmark')
    return {
      schema, ...this.config, date:new Date().toISOString(),elapsedMs:this.elapsed,
      frames:this.frames.length, fps:rate(this.frames), frame:summarizeMs(this.frames),
      cpu:summarizeMs(this.work),gpu:gpu||null,
      minSize:this.min,maxSize:this.max,points:this.points
    }
  }
}

// Only compare the same route, scene conditions, duration and viewport.
// Graphics settings can intentionally differ, including the renderer.
export function comparable(a,b){
  return a.schema===b.schema&&a.version===b.version&&a.duration===b.duration&&
    a.target===b.target&&a.viewport.every((v,i)=>v===b.viewport[i])&&
    ['scene','time','fog','trees','wire'].every(k=>a.settings[k]===b.settings[k])
}

const positive=n=>Number.isFinite(n)&&n>0
const option=(choices,key)=>typeof key==='string'&&Object.hasOwn(choices,key)
function validRun(row){
  const s=row?.settings
  const size=a=>Array.isArray(a)&&a.length===2&&a.every(positive)
  const times=t=>t&&Number.isFinite(t.medianMs)&&Number.isFinite(t.p95Ms)
  return row?.schema===schema&&s&&typeof row.version==='string'&&
    typeof row.date==='string'&&Number.isFinite(Date.parse(row.date))&&
    typeof row.renderer==='string'&&option(PRESETS,row.quality)&&
    scenes.some(item=>item.id===s.scene)&&option(skies,s.time)&&
    ['cpu','gpu','auto'].includes(s.backend)&&option(PRESETS,s.quality)&&
    ['wire','orbit','adaptive'].every(k=>typeof s[k]==='boolean')&&
    ['trees','fog'].every(k=>Number.isInteger(s[k])&&s[k]>=0&&s[k]<=100)&&
    ['viewport','720p','1080p'].includes(row.target)&&
    Array.isArray(row.viewport)&&row.viewport.length===3&&row.viewport.every(positive)&&
    size(row.minSize)&&size(row.maxSize)&&[15,30,60].includes(row.duration)&&
    positive(row.fps)&&positive(row.elapsedMs)&&positive(row.frames)&&times(row.frame)&&times(row.cpu)&&
    (!row.gpu||row.gpu.medianMs===null||times(row.gpu))&&
    Array.isArray(row.points)&&row.points.length<=242&&row.points.every(p=>positive(p?.at)&&positive(p?.fps))
}

export function readRuns(storage){
  try{
    const rows=JSON.parse((storage??localStorage).getItem(historyKey)||'[]')
    return Array.isArray(rows)?rows.filter(validRun).slice(0,limit):[]
  }catch{return []}
}
export function saveRuns(rows,storage){
  try{
    const db=storage??localStorage
    if(rows.length)db.setItem(historyKey,JSON.stringify(rows.slice(0,limit)))
    else db.removeItem(historyKey)
    return true
  }catch{return false}
}
