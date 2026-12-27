import {test} from 'node:test'
import assert from 'node:assert/strict'
import {graphicsProfile} from '../../src/index.js'
import {comparable,defaults,historyKey,limit,Meter,profileOf,profiles,rate,readRuns,Run,saveRuns,renderTarget} from '../src/metrics.js'

const config=()=>({
  version:'0.1.0',renderer:'Software · Wasm',settings:defaults(),duration:15,
  viewport:[1000,550,1],target:'viewport',quality:'native'
})
const sample={cpu:2,w:1024,h:540}
function result(){
  const run=new Run(config())
  for(let i=0;i<450;i++)run.sample(100/3,sample)
  if(!run.complete)run.sample(100/3,sample)
  return run.finish()
}
test('the default is the shared laptop profile and the selector tracks overrides',()=>{
  const s=defaults()
  assert.equal(profileOf(s),'laptop')
  assert.equal(profileOf({...s,adaptive:false}),'custom')
  for(const id of profiles){
    assert.equal(profileOf({...s,...graphicsProfile(id),trees:0,wire:true}),id)
  }
  s.quality='low'
  assert.equal(defaults().quality,'native')
})
test('frame rates use elapsed time, including slow frames',()=>{
  assert.equal(rate([10,90]),20)
  const meter=new Meter()
  assert.equal(meter.add(0,0,0),undefined)
  for(let i=1;i<1500;i++)meter.add(i*100,100,5)
  assert.ok(meter.points.every(p=>p.fps===10&&p.cpu===5&&p.frame===100))
  assert.ok(meter.points.length<450)
  meter.reset()
  assert.equal(meter.points.length,0)
})
test('the live meter uses a moving half second and the run retains every interval',()=>{
  const meter=new Meter(),run=new Run(config())
  for(let i=1;i<=600;i++){
    const ms=i<=300?40:10
    meter.add(i*25,ms,3)
    run.sample(ms,sample)
  }
  assert.equal(meter.points.at(-1).fps,100)
  assert.equal(run.finish().fps,40)
})
test('incomplete runs have no report and cadence overshoot counts in measured time',()=>{
  const run=new Run(config())
  run.sample(0,sample)
  run.sample(-20,sample)
  for(let i=0;i<149;i++)run.sample(100,sample)
  assert.throws(()=>run.finish(),/Incomplete/)
  run.sample(105,{cpu:8,w:800,h:400})
  const row=run.finish()
  assert.equal(row.elapsedMs,15005)
  assert.equal(row.frames,150)
  assert.equal(row.fps,150000/15005)
  assert.equal(row.frame.p95Ms,100)
  assert.equal(row.cpu.medianMs,2)
  assert.equal(row.gpu,null)
  assert.deepEqual(row.minSize,[800,400])
  assert.deepEqual(row.maxSize,[1024,540])
  assert.equal(row.points.at(-1).at,15005)
})
test('P95 is nearest rank, missing GPU data stays missing',()=>{
  const run=new Run(config())
  for(let i=1;i<=200;i++)run.sample(i,{...sample,cpu:i/10})
  const gpu={status:'unsupported',samples:0,medianMs:null,p95Ms:null}
  const row=run.finish(gpu)
  assert.equal(row.frame.p95Ms,190)
  assert.equal(row.frame.medianMs,100.5)
  assert.equal(row.cpu.p95Ms,19)
  assert.deepEqual(row.gpu,gpu)
})
test('fixed targets are independent of display resolution and device pixel ratio',()=>{
  const device=[982,450,2]
  assert.deepEqual(renderTarget('viewport',device),device)
  assert.deepEqual(renderTarget('720p',device),[1280,720,1])
  assert.deepEqual(renderTarget('1080p',[450,260,3]),[1920,1080,1])
})
test('comparisons allow different graphics paths but reject changed workloads',()=>{
  const ref=result(), other=structuredClone(ref)
  other.renderer='WebGL 2'
  Object.assign(other.settings,graphicsProfile('enhanced'))
  assert.ok(comparable(ref,other))
  for(const [key,value] of Object.entries({duration:30,target:'720p',viewport:[1000,550,2],version:'0.2.0',schema:2}))
    assert.ok(!comparable(ref,{...other,[key]:value}))
  for(const [key,value] of Object.entries({scene:'signal',time:'day',trees:0,fog:0,wire:true}))
    assert.ok(!comparable(ref,{...other,settings:{...other.settings,[key]:value}}))
})
test('history is bounded, scoped to this app and filters malformed records',()=>{
  const db=new Map([['game.options','original']])
  const storage={setItem:(k,v)=>db.set(k,v),getItem:k=>db.get(k),removeItem:k=>db.delete(k)}
  const ref=result()
  assert.ok(saveRuns(Array(100).fill(ref),storage))
  assert.equal(readRuns(storage).length,limit)
  db.set(historyKey,JSON.stringify([null,{},ref,{...ref,points:[{}]},
    {...ref,settings:{...ref.settings,scene:'toString'}},
    {...ref,settings:{...ref.settings,time:['dawn']}},
    {...ref,settings:{...ref.settings,fog:-1}}]))
  assert.deepEqual(readRuns(storage),[ref])
  db.set(historyKey,'unreadable')
  assert.deepEqual(readRuns(storage),[])
  assert.ok(saveRuns([],storage))
  assert.deepEqual([...db],[['game.options','original']])
})
test('restricted storage continues in memory',()=>{
  const blocked=()=>{throw Error('Blocked')}
  const storage={setItem:blocked,getItem:blocked,removeItem:blocked}
  assert.deepEqual(readRuns(storage),[])
  assert.equal(saveRuns([result()],storage),false)
  assert.equal(saveRuns([],storage),false)
})
