import {summarizeMs} from './diagnostic-timing.js'

// Match the camera path and buffer size whenever adding one feature. The
// cube ladder isolates pixel load before compiling any game shaders.
export const stages=[
  ['cube360','Rotating cube',640,'cube'],
  ['cube720','Rotating cube',1280,'cube'],
  ['cube1080','Rotating cube',1920,'cube'],
  ['terrain','Terrain and sky',1280],
  ['buildings','Buildings and rocks',1280],
  ['foliage','Trees and grass',1280],
  ['lighting','Sun and shadows',1280],
  ['resolve','Edge smoothing',1280],
  ['full','Full scene',1280],
  ['full1080','Full scene',1920,'full'],
  ['high','Full scene · High',1920],
  ['enhanced','Full scene · Enhanced',1920]
].map(([id,label,width,mode=id])=>({id,label,width,height:width*9/16,mode}))

export const sampleTime=2000,warmTime=500
export const round=n=>Number.isFinite(n)?Math.round(n*100)/100:null

// Never infer GPU time from the CPU clock. A frame interval is the wait
// from one submitted draw's animation callback to the next callback.
function summary(values){
  const {samples,medianMs,p95Ms}=summarizeMs(values)
  return {samples,medianMs:round(medianMs),p95Ms:round(p95Ms),maxMs:samples?round(Math.max(...values)):null}
}
export class StageSamples {
  constructor(){
    this.intervals=[]
    this.work=[]
    this.calls=[]
    this.triangles=[]
    this.ms=0
    this.frames=0
    this.warmMs=0
    this.severe=0
    this.slow=0
    this.maxGap=0
    this.firstSubmitMs=null
  }
  get measuring(){return this.warmMs>=warmTime&&this.frames>=3}
  get done(){return this.ms>=sampleTime}
  add(gap,draw){
    const measuring=this.measuring
    this.maxGap=Math.max(this.maxGap,gap)
    this.frames++
    if(measuring){
      this.intervals.push(gap)
      this.ms+=gap
      this.work.push(draw.cpu)
      this.calls.push(draw.calls)
      this.triangles.push(draw.triangles)
    }else{
      this.firstSubmitMs??=round(draw.cpu)
      this.warmMs+=gap
    }
    // A single slow first frame may include compilation or uploads.
    this.severe=gap>=250?this.severe+1:0
    this.slow=gap>=100?this.slow+1:0
    if(this.severe>=2||this.slow>=5||gap>=(measuring?sampleTime:5000))return 'stall'
    return null
  }
  get fps(){return this.ms>0?round(this.intervals.length*1000/this.ms):null}
  result(stage,status){
    return {...stage,status,setupMs:this.setupMs??null,frames:this.intervals.length,elapsedMs:round(this.ms),fps:this.fps,
      warmupFrames:this.frames-this.intervals.length,warmupMs:round(this.warmMs),firstSubmitMs:this.firstSubmitMs,
      longestGapIncludingWarmupMs:round(this.maxGap),frame:summary(this.intervals),submit:summary(this.work),
      framesOver50ms:this.intervals.filter(x=>x>50).length,
      medianDrawCalls:summarizeMs(this.calls).medianMs,medianTriangles:summarizeMs(this.triangles).medianMs}
  }
}

export function shouldSkip(stage,results){
  // Compare at 720p even when a higher pixel count would be unwise. Don't
  // skip intermediate layers based on the FPS of a single cold shader.
  if(stage.width!==1920)return false
  const previous=results[results.length-1]
  return !previous||previous.status!=='complete'||previous.fps<24||
    previous.frame.p95Ms>75||previous.frame.maxMs>=250
}

// Only compare like-for-like workloads in the 720p sweep. Display a
// difference only when the source and destination have useful measurements.
export function biggestChange(results){
  const rows=results.filter(r=>r.width===1280&&r.mode!=='cube'&&r.status==='complete'&&r.frames>=3)
  const useGpu=rows.length>1&&rows.every(r=>r.gpu?.samples>=3&&r.gpu.medianMs!=null)
  const key=useGpu?'gpu':'frame'
  let best=null
  for(let i=1;i<rows.length;i++){
    const a=rows[i-1][key].medianMs,b=rows[i][key].medianMs
    const increase=round(b-a)
    if(a!=null&&b!=null&&increase>=1&&increase>=a*.1&&increase>(best?.increaseMs||0))
      best={stage:rows[i].id,label:rows[i].label,metric:key,increaseMs:increase}
  }
  return best
}
