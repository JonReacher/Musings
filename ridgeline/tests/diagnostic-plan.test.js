import assert from 'node:assert/strict'
import test from 'node:test'
import {StageSamples,biggestChange,shouldSkip,stages} from '../src/diagnostic-plan.js'

const draw={cpu:2.5,calls:4,triangles:150}
const target=id=>stages.find(s=>s.id===id)

test('GPU tests isolate size, cumulative layers and matched High and Enhanced passes',()=>{
  assert.deepEqual(stages.slice(0,3).map(s=>[s.mode,s.height]),[['cube',360],['cube',720],['cube',1080]])
  assert.deepEqual(stages.slice(3,9).map(s=>s.mode),['terrain','buildings','foliage','lighting','resolve','full'])
  assert(stages.slice(3,9).every(s=>s.width===1280&&s.height===720))
  assert.deepEqual(stages.slice(-3).map(s=>[s.mode,s.height]),[['full',1080],['high',1080],['enhanced',1080]])
})

test('GPU tests separate setup and first draws from measured intervals and submission times',()=>{
  const sample=new StageSamples()
  assert.equal(sample.fps,null)
  assert.equal(sample.add(620,{...draw,cpu:101}),null)
  assert(!sample.measuring)
  sample.add(20,draw)
  sample.add(20,draw)
  assert(sample.measuring)
  for(let i=0;i<95;i++)sample.add(20,draw)
  assert(!sample.done)
  sample.add(100,{...draw,cpu:25})
  assert(sample.done)
  const row=sample.result(stages[0],'complete')
  assert.equal(row.firstSubmitMs,101)
  assert.equal(row.warmupMs,660)
  assert.equal(row.warmupFrames,3)
  assert.equal(row.longestGapIncludingWarmupMs,620)
  assert.equal(row.fps,48)
  assert.equal(row.elapsedMs,2000)
  assert.equal(row.framesOver50ms,1)
  assert.deepEqual(row.frame,{samples:96,medianMs:20,p95Ms:20,maxMs:100})
  assert.deepEqual(row.submit,{samples:96,medianMs:2.5,p95Ms:2.5,maxMs:25})
  assert.equal(row.medianDrawCalls,4)
  assert.equal(row.medianTriangles,150)
})

test('long freezes and repeated stalls stop even in warm-up, with no invented results',()=>{
  for(const gaps of [[5000],[1000,17,350,250],[100,165,175,177,150]]){
    const sample=new StageSamples()
    for(const [i,gap] of gaps.entries())assert.equal(sample.add(gap,draw),i===gaps.length-1?'stall':null)
  }
  const stopped=new StageSamples().result(stages[0],'stopped')
  assert.equal(stopped.fps,null)
  assert.equal(stopped.firstSubmitMs,null)
  assert.equal(stopped.frame.p95Ms,null)
  assert.equal(stopped.submit.medianMs,null)
  assert.equal(stopped.medianTriangles,null)
  const cold=new StageSamples()
  for(const gap of [2000,17,17])assert.equal(cold.add(gap,draw),null)
  assert.equal(cold.add(2000,draw),'stall')
})

test('a slow 720p pass skips harder 1080p work without losing matched 720p comparisons',()=>{
  const pass=(fps,p95Ms)=>[{status:'complete',fps,frame:{p95Ms}}]
  assert(shouldSkip(target('cube1080'),pass(20,50)))
  assert(!shouldSkip(target('terrain'),[{status:'skipped'}]))
  assert(shouldSkip(target('full1080'),pass(35,78)))
  assert(shouldSkip(target('full1080'),[{status:'complete',fps:28,frame:{p95Ms:17,maxMs:900}}]))
  assert(shouldSkip(target('high'),[{status:'skipped'}]))
  assert(!shouldSkip(target('high'),pass(24,75)))
  assert(shouldSkip(target('enhanced'),pass(21,55)))
  assert(!shouldSkip(target('enhanced'),pass(59.5,17)))
})

test('layer comparison uses consistent metrics, excludes cubes and missing or skipped samples',()=>{
  const row=(id,frame,ms)=>({...target(id),status:'complete',frames:60,frame:{medianMs:frame},gpu:{samples:4,medianMs:ms}})
  const rows=[row('cube720',2,1),row('terrain',17,5),row('buildings',34,6),
    row('foliage',34,9),{...row('lighting',500,100),status:'stopped'},row('full1080',55,29)]
  assert.deepEqual(biggestChange(rows),{stage:'foliage',label:'Trees and grass',metric:'gpu',increaseMs:3})
  rows[2].gpu.samples=1
  assert.deepEqual(biggestChange(rows),{stage:'buildings',label:'Buildings and rocks',metric:'frame',increaseMs:17})
  assert.equal(biggestChange([row('terrain',16.7,null),row('buildings',16.9,null)]),null)
  assert.equal(biggestChange([]),null)
})
