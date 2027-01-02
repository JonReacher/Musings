#!/usr/bin/env node
import {applyActions} from './headless/actions.mjs'
import {inspectForces} from './headless/forces.mjs'
import {parseArgs} from 'node:util'
import {basename,resolve,dirname} from 'node:path'
import {fileURLToPath} from 'node:url'
import {mkdirSync,readFileSync,writeFileSync,unlinkSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
import {editorJSON} from '../ridgeline/src/editor-state.js'
import {parse} from './src/files.js'
import {catalog,template} from './headless/catalog.mjs'
import {patch,edit} from './headless/edit.mjs'
import {produce,provenance,open,adopt,verify} from './headless/produce.mjs'
import {validate,repair} from './headless/validate.mjs'

const usage={
  catalog:'[schema|templates|assets|markers|packs|biomes|sites|features|terrain|environment|firefight|operations|library|effects|triggers|presets|battlefield|forces|actions|budget] [query]',
  template:'NAME -o FILE',
  build:'RECIPE -o FILE [--set path=value] [--patch JSON_OR_FILE]',
  batch:'RECIPE... -o DIR [--seeds 1,2 | --rolls 1,2]',
  update:'MISSION -o FILE [--recipe RECIPE] [--set path=value] [--patch JSON_OR_FILE] [--regen sites.id]',
  adopt:'MISSION -o FILE',
  apply:'MISSION --actions JSON_ARRAY_OR_FILE [--preview | -o FILE]',
  edit:'MISSION -o FILE [--set path=value] [--patch JSON_OR_FILE]',
  verify:'MISSION',
  inspect:'MISSION [--recipe-only | --kind ASSET | --forces]',
  combat:'MISSION [--operation N] [--seed N] [--seconds N] [--fire quiet|suppressed|loud] [--coop] [--side 0|1]',
  walk:'MISSION [--operation N] [--seed N] [--coop]',
  validate:'MISSION [--budget JSON_OR_FILE] [--limit N]',
  repair:'MISSION --item N [--end] [--radius N] -o FILE',
  export:'MISSION -o FILE [--runtime]',
  integrate:'MISSION --id slug',
  browser:'python3 ghost-studio/headless/browser.py MISSION [--out DIR] [--help]',
  options:'--draft saves a failed build/update/edit/apply/repair for inspection. New files only. --set and --regen repeat.'
}
const text=file=>readFileSync(file,'utf8').replace(/^\uFEFF/,'')
const json=file=>parse(text(file))
const object=v=>v.trim().startsWith('{')?parse(v):json(v)
const string={type:'string'},bool={type:'boolean'}
function options(){
  return parseArgs({allowPositionals:true,options:{
  out:{...string,short:'o'},patch:string,actions:string,preview:bool,set:{...string,multiple:true},budget:string,limit:string,
  regen:{...string,multiple:true},seeds:string,rolls:string,item:string,end:bool,radius:string,kind:string,
  operation:string,seed:string,seconds:string,fire:string,side:string,coop:bool,recipe:string,'recipe-only':bool,help:bool,forces:bool,runtime:bool,draft:bool,id:string
  }})
}
let args
try{args=options()}catch(e){
  console.log(JSON.stringify({ok:false,error:e.message}))
  process.exit(1)
}
const {values:v,positionals:[command,...files]}=args
const [file]=files
const limit=Number(v.limit??4)
function write(path,data){
  mkdirSync(dirname(path),{recursive:true})
  writeFileSync(path,data,{flag:'wx'})
}
function report(source,original=source){
  const budget=v.budget?object(v.budget):undefined
  let embedded
  if(budget===undefined){
    try{embedded=JSON.parse(original).studioRecipe?.recipe?.budget}catch{}
  }
  return validate(source,{limit,budget:budget??embedded})
}
function save(path,result){
  const {map,...summary}=result
  const original=editorJSON(map),data=v.runtime?JSON.stringify(map):original
  const check=report(data,original)
  if(v.preview)return {preview:true,...summary,...check,
    ...(summary.actions.some(a=>a.startsWith('force.'))&&{forces:inspectForces(map)}),
    ...(summary.actions.some(a=>a.startsWith('battlefield.'))&&{battlefield:map.battlefield??null})}
  if(check.ok||v.draft)write(path,data)
  return {output:check.ok||v.draft?path:null,...summary,...check}
}
function build(recipe,path,source){
  const plan=patch(recipe,v.patch?object(v.patch):{},v.set)
  return save(path,produce(plan,{source,regenerate:v.regen}))
}
function batch(){
  if(v.seeds&&v.rolls)throw Error('Choose either world --seeds or deployment --rolls.')
  const runs=[]
  for(const filename of files){
    const stem=basename(filename).replace(/(\.recipe)?\.json$/,'')
    let recipe
    try{recipe=patch(json(filename),v.patch?object(v.patch):{},v.set)}
    catch(e){runs.push({ok:false,filename,error:e.message});continue}
    let source
    for(const id of (v.seeds??v.rolls)?.split(',')??[null]){
      const path=resolve(v.out,stem+(id===null?'':'-'+id)+'.json')
      try{
        if(id!==null&&!/^\d+$/.test(id))throw Error('Use comma-separated unsigned integers.')
        const variation=v.rolls?{deployment:{seed:Number(id)}}:v.seeds?{seed:Number(id)}:{}
        const result=produce(patch(recipe,variation),{source})
        if(v.rolls)source=result.map
        const {changed,...summary}=save(path,result)
        runs.push(summary)
      }catch(e){runs.push({ok:false,path,error:e.message})}
    }
  }
  return {ok:runs.every(r=>r.ok),runs}
}
function integrate(source){
  if(!/^[a-z][a-z0-9-]{0,47}$/.test(v.id??''))throw Error('Use --id with a short lowercase slug.')
  const check=report(source)
  if(!check.ok)return check
  const cwd=fileURLToPath(new URL('../ridgeline/',import.meta.url)),path=resolve(cwd,'missions',v.id+'.json')
  write(path,JSON.stringify(open(source)))
  try{execFileSync(process.execPath,['build.mjs','--commander'],{cwd,stdio:'pipe'})}
  catch(e){unlinkSync(path);throw Error('Build failed, removed the new roster file. '+e.message)}
  return {ok:true,roster:path,build:resolve(cwd,'index.html'),warnings:check.warnings}
}
async function run(){
  if(!command||v.help||command==='help')return usage
  if(!Object.hasOwn(usage,command)||['browser','options'].includes(command))throw Error('Run level.mjs help for commands.')
  const enabled={
    verify:[],combat:['operation','seed','seconds','fire','side','coop'],walk:['operation','seed','coop'],catalog:[],template:[],build:['patch','set'],batch:['seeds','rolls','patch','set'],update:['recipe','regen','patch','set'],
    adopt:[],apply:['actions','preview'],edit:['patch','set'],inspect:['kind','recipe-only','limit','forces'],validate:[],repair:['item','radius','end'],
    export:['runtime'],integrate:['id']
  }[command]
  if(!['catalog','inspect','verify','combat','walk'].includes(command))enabled.push('budget','limit')
  if(!['catalog','inspect','verify','combat','walk','integrate','validate'].includes(command))enabled.push('out')
  if(['batch','update','build','edit','apply','repair'].includes(command))enabled.push('draft')
  for(const option of Object.keys(v))if(!enabled.includes(option))throw Error('--'+option+' is not supported for '+command+'.')
  if(!Number.isSafeInteger(limit)||limit<1)throw Error('Choose a positive integer --limit.')
  if(command==='catalog'){
    if(files.length>2)throw Error('catalog '+usage.catalog)
    return catalog(...files)
  }
  if(!file||command!=='batch'&&files.length!==1)throw Error(command+' '+usage[command])
  if(v.preview&&(v.out||v.draft))throw Error('Use --preview alone, without -o or --draft.')
  if(!v.out&&!v.preview&&!['validate','inspect','verify','combat','walk','integrate'].includes(command))throw Error('Provide -o with a new destination.')
  if(command==='batch')return batch()
  if(command==='template')return save(v.out,{map:template(file)})
  if(command==='build')return build(json(file),v.out)
  const source=text(file)
  if(command==='verify')return verify(open(source))
  if(command==='validate')return report(source)
  if(command==='combat'){
    const {combat}=await import('./headless/combat.mjs')
    const number=k=>v[k]===undefined?undefined:Number(v[k])
    return combat(open(source),{index:number('operation'),seed:number('seed'),seconds:number('seconds'),
      fire:v.fire,side:number('side'),coop:v.coop})
  }
  if(command==='walk'){
    const {walk}=await import('./headless/walk.mjs')
    return walk(open(source),{index:v.operation===undefined?undefined:Number(v.operation),
      seed:v.seed===undefined?undefined:Number(v.seed),coop:v.coop})
  }
  if(command==='integrate')return integrate(source)
  if(command==='adopt')return save(v.out,{map:adopt(source)})
  if(command==='update'){
    const map=open(source)
    return build(v.recipe?json(v.recipe):provenance(map).recipe,v.out,map)
  }
  if(command==='apply'){
    if(!v.actions)throw Error(usage.apply)
    return save(v.out,applyActions(source,v.actions.trim().startsWith('[')?parse(v.actions):json(v.actions)))
  }
  if(command==='edit')return save(v.out,{map:edit(source,v.patch?object(v.patch):{},v.set)})
  if(command==='export')return save(v.out,{map:open(source)})
  if(command==='repair')return save(v.out,repair(source,{item:Number(v.item),end:v.end,radius:Number(v.radius??4)}))
  const m=open(source)
  if(v.forces)return inspectForces(m)
  if(v['recipe-only'])return provenance(m).recipe
  if(v.kind)return m.items.flatMap((o,index)=>o.k===v.kind?[{index,...o}]:[]).slice(0,Number(v.limit??20))
  const {name,version,environment,theater,deployment}=m
  return {name,version,environment,theater,deployment,items:m.items.length,roads:m.roads.length,
    effects:m.studioEffects?.cues.length,battlefield:m.battlefield,firefight:m.firefight,forces:m.forces,
    objectives:m.operations?.map(op=>[op.name,...op.stages.map(s=>s.name)])}
}
try{
  const result=await run()
  console.log(JSON.stringify(result))
  if(result.ok===false)process.exitCode=1
}catch(e){
  console.log(JSON.stringify({ok:false,error:e.message,...(e.issue?{issues:[e.issue]}:{}),...(e.result?{result:e.result}:{})}))
  process.exitCode=1
}
