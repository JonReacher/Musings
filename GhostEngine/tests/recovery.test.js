import test from 'node:test'
import assert from 'node:assert/strict'
import {FrameBudget,GraphicsRecovery} from 'ghostengine'

const key='game.webgl-recovery'

function memory(){
  const records=new Map()
  return {
    writes:0,
    getItem:key=>records.get(key)??null,
    setItem(key,value){this.writes++;records.set(key,value)},
    removeItem(key){this.writes++;records.delete(key)}
  }
}

test('games sharing an origin keep independent launch guards and failure records',()=>{
  const storage=memory(),other='other.webgl-recovery'
  const a=new GraphicsRecovery(key,storage),b=new GraphicsRecovery(other,storage)
  a.begin()
  b.begin()
  a.fail('WebGL context lost')
  b.end()
  assert.equal(new GraphicsRecovery(other,storage).reason,null)
  assert.equal(new GraphicsRecovery(key,storage).reason,'WebGL context lost')
  b.fail('Shader compilation failed')
  a.retry()
  assert.equal(new GraphicsRecovery(key,storage).reason,null)
  assert.equal(new GraphicsRecovery(other,storage).reason,'Shader compilation failed')
  for(const invalid of [undefined,'', ' ',storage]){
    assert.throws(()=>new GraphicsRecovery(invalid,storage),TypeError)
  }
})

test('interrupted launch guards later attempts until explicit retry',()=>{
  const storage=memory(),first=new GraphicsRecovery(key,storage)
  assert.equal(first.reason,null)
  first.begin()
  first.presented()
  const next=new GraphicsRecovery(key,storage)
  assert.equal(next.reason,'WebGL startup interrupted')
  next.begin()
  assert.equal(storage.writes,1)
  next.retry()
  assert.equal(next.reason,null)
  next.begin()
  next.fail('WebGL context lost')
  next.end()
  assert.equal(new GraphicsRecovery(key,storage).reason,'WebGL context lost')
})

test('healthy launches and clean exits release the guard without per-frame writes',()=>{
  const storage=memory(),guard=new GraphicsRecovery(key,storage)
  guard.begin()
  guard.begin()
  assert.equal(storage.writes,1)
  for(let frame=0;frame<10000;frame++)guard.presented()
  assert.equal(storage.writes,2)
  assert.equal(new GraphicsRecovery(key,storage).reason,null)
  guard.begin()
  guard.end()
  assert.equal(new GraphicsRecovery(key,storage).reason,null)
})

test('cleanup and a stale retry cannot erase a newer failure from another tab',()=>{
  const storage=memory(),a=new GraphicsRecovery(key,storage),b=new GraphicsRecovery(key,storage)
  a.begin()
  b.fail('WebGL context lost')
  a.end()
  const stale=new GraphicsRecovery(key,storage)
  assert.equal(stale.reason,'WebGL context lost')
  b.retry()
  b.fail('WebGL context lost')
  stale.retry()
  assert.equal(new GraphicsRecovery(key,storage).reason,'WebGL context lost')
})

test('denied storage still supports in-memory recovery and retry',()=>{
  const denied=()=>{throw new Error('Storage unavailable')}
  const guard=new GraphicsRecovery(key,{getItem:denied,setItem:denied,removeItem:denied})
  guard.begin()
  guard.fail('WebGL rendering failed')
  guard.begin()
  assert.equal(guard.reason,'WebGL rendering failed')
  guard.retry()
  assert.equal(guard.reason,null)
})

test('fixed WebGL keeps full scale through isolated hitches and slow but steady frames',()=>{
  const b=new FrameBudget(true),settings={backend:'gpu',adaptive:false,quality:'high'}
  const frame=seconds=>b.sample(seconds,8,settings,false)
  for(const seconds of [2,1,1,.016,.65,.3,.016])assert.equal(frame(seconds),false)
  for(let i=0;i<200;i++)assert.equal(frame(.066),false)
  assert.equal(b.factor,1)
  assert.equal(frame(1),false)
  assert.equal(frame(1),false)
  b.resetClock()
  for(const seconds of [8,1,1])assert.equal(frame(seconds),false)
  assert.equal(frame(1),true)
  b.reset()
  frame(0)
  for(let i=0;i<31;i++)assert.equal(frame(.125),false)
  assert.equal(frame(.125),true)
  assert.equal(b.factor,1)
  for(let i=0;i<80;i++)assert.equal(b.sample(1,100,settings,true),false)
})
