import test from 'node:test'
import assert from 'node:assert/strict'
import {resolveObjectURL} from 'node:buffer'
import {Background} from '../src/background.js'

// A real blob registry with a worker that can defer reading the URL until
// after construction. Immediate revocation breaks this case in WebKit.
const renderer={fast:{memory:{buffer:new ArrayBuffer(65540)},fieldAddress:()=>65540}}
test('a raster worker keeps its embedded program until startup or cancellation',async t=>{
  const original=globalThis.Worker
  t.after(()=>{
    if(original)globalThis.Worker=original
    else delete globalThis.Worker
  })
  let last,mode
  globalThis.Worker=class{
    constructor(url){
      last=url
      if(mode==='denied')throw Error('Worker denied')
    }
    postMessage(){
      if(mode==='clone')throw Error('Could not clone module')
    }
    terminate(){this.stopped=true}
  }
  const scene=new Background(renderer)
  assert.match(await resolveObjectURL(last).text(),/WebAssembly.Instance/)
  scene.worker.onmessage({data:null})
  assert.equal(resolveObjectURL(last),undefined)
  assert.equal(scene.ready,true)
  scene.close()
  assert.ok(!scene.ready&&scene.worker.stopped)
  for(mode of ['cancel','error','clone']){
    const bg=new Background(renderer)
    if(mode==='cancel')bg.close()
    if(mode==='error')bg.worker.onerror({preventDefault(){}})
    assert.equal(resolveObjectURL(last),undefined)
    assert.ok(bg.worker.stopped)
  }
  mode='denied'
  assert.throws(()=>new Background(renderer),/denied/)
  assert.equal(resolveObjectURL(last),undefined)
})

test('a missed raster deadline permits one bounded recovery and never revives a closed worker',t=>{
  const original=globalThis.Worker
  t.after(()=>{
    if(original)globalThis.Worker=original
    else delete globalThis.Worker
  })
  t.mock.timers.enable({apis:['setTimeout']})
  globalThis.Worker=class{
    postMessage(){}
    terminate(){this.stopped=true}
  }
  const reply={data:{packet:new Uint32Array(8),work:500,bytes:32}}
  for(const mode of ['late','silent','cancel']){
    const bg=new Background(renderer),frames=[]
    bg.worker.onmessage({data:null})
    bg.resolve=data=>frames.push(data)
    bg.timeout()
    assert.deepEqual(frames,[null])
    assert.equal(bg.ready,false)
    assert.equal(bg.submit(),undefined)
    if(mode==='silent')t.mock.timers.tick(1000)
    if(mode==='cancel')bg.close()
    if(mode==='late'){
      t.mock.timers.tick(100)
      bg.worker.onmessage(reply)
      assert.deepEqual(frames,[null])
      assert.equal(bg.ready,true)
      assert.equal(bg.packet,reply.data.packet)
      t.mock.timers.tick(1000)
      assert.ok(!bg.worker.stopped)
      bg.resolve=data=>frames.push(data)
      bg.timeout()
      assert.deepEqual(frames,[null,null])
    }
    bg.worker.onmessage(reply)
    assert.equal(bg.ready,false)
    assert.equal(bg.packet,null)
    assert.ok(bg.worker.stopped)
  }
})
