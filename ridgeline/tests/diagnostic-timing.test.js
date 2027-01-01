import test from 'node:test'
import assert from 'node:assert/strict'
import {GpuTimer,summarizeMs} from '../src/diagnostic-timing.js'

const ext={TIME_ELAPSED_EXT:1,GPU_DISJOINT_EXT:2,QUERY_COUNTER_BITS_EXT:3}
function driver(){
  return {
    QUERY_RESULT_AVAILABLE:4,QUERY_RESULT:5,
    queries:[],deleted:[],calls:[],
    getExtension(name){return name==='EXT_disjoint_timer_query_webgl2'?ext:null},
    getQuery(){return 64},
    isContextLost(){return !!this.lost},
    createQuery(){const q={ready:false,ns:1e6};this.queries.push(q);return q},
    beginQuery(target,q){this.calls.push(['begin',target,q])},
    endQuery(target){this.calls.push(['end',target])},
    getQueryParameter(q,key){
      this.calls.push(['read',key,q])
      return key===this.QUERY_RESULT_AVAILABLE?q.ready:q.ns
    },
    getParameter(key){this.calls.push(['check',key]);return !!this.disjoint},
    deleteQuery(q){this.deleted.push(q)}
  }
}

test('playtest GPU results follow the submitted frame without accumulating a second history',()=>{
  const gl=driver(),timer=new GpuTimer(gl)
  for(let i=0;i<250;i++){
    const frame={}
    assert.ok(timer.begin('field',frame))
    timer.end()
    timer.poll()
    assert.equal(frame.ms,undefined)
    const q=gl.queries.at(-1)
    q.ready=true;q.ns=1e6*(i+1)
    for(let j=1;j<6;j++)assert.equal(timer.begin('field',{}),false)
    timer.poll()
    assert.equal(frame.ms,i+1)
    assert.equal(timer.stats('field').samples,0)
    assert.equal(timer.pending.length,0)
  }
  assert.equal(gl.deleted.length,250)
  const invalid={}
  timer.begin('field',invalid);timer.end()
  gl.queries.at(-1).ready=gl.disjoint=true
  timer.poll()
  assert.equal(invalid.ms,undefined)
  assert.equal(timer.stats('field').disjoint,1)
})

test('empty timing samples stay null and the nearest-rank p95 leaves input intact',()=>{
  assert.deepEqual(summarizeMs([NaN,null,Infinity,-1]),{samples:0,medianMs:null,p95Ms:null})
  const values=Float32Array.from({length:20},(_,i)=>19-i)
  assert.deepEqual(summarizeMs(values),{samples:20,medianMs:9.5,p95Ms:18})
  assert.equal(values[0],19)
  assert.deepEqual(summarizeMs([2,1,8]),{samples:3,medianMs:2,p95Ms:8})
})

test('missing extensions or disabled counters provide no GPU time',()=>{
  for(const gl of [null,{getExtension:()=>null},{...driver(),getQuery:()=>0}]){
    const timer=new GpuTimer(gl)
    assert.equal(timer.supported,false)
    assert.equal(timer.begin('world'),false)
    assert.equal(timer.end(),false)
    timer.poll()
    assert.deepEqual(timer.stats('world'),{status:'unsupported',supported:false,
      samples:0,pending:0,disjoint:0,dropped:0,medianMs:null,p95Ms:null})
    timer.dispose()
  }
})

test('sparse queries return asynchronously and stay with the stage that opened them',()=>{
  const gl=driver(),timer=new GpuTimer(gl)
  assert(timer.begin('world'))
  assert.equal(timer.begin('nested'),false)
  assert(timer.end())
  for(let i=0;i<5;i++){
    assert.equal(timer.begin('world'),false)
    assert.equal(timer.end(),false)
  }
  assert(timer.begin('terrain'));timer.end()
  const [a,b]=gl.queries
  timer.poll()
  assert.equal(timer.stats('world').status,'pending')
  assert.deepEqual(gl.calls,[['begin',1,a],['end',1],['begin',1,b],['end',1],['read',4,a]])
  Object.assign(a,{ready:true,ns:17250000})
  Object.assign(b,{ready:true,ns:2100000})
  timer.poll()
  assert.deepEqual(gl.calls.slice(-3),[['read',4,a],['check',2],['read',5,a]])
  assert.equal(timer.stats('world').medianMs,17.25)
  assert.equal(timer.stats('terrain').samples,0)
  timer.poll()
  assert.equal(timer.stats('terrain').p95Ms,2.1)
  assert.deepEqual(gl.deleted,[a,b])
  assert(timer.begin('world'))
  timer.dispose();timer.dispose()
  assert.equal(timer.begin('world'),false)
  assert.equal(gl.calls.at(-1)[0],'end')
  assert.deepEqual(gl.deleted,gl.queries)
})

test('a disjoint event invalidates all outstanding stages before any result read',()=>{
  const gl=driver(),timer=new GpuTimer(gl)
  for(const id of ['world','sky']){timer.begin(id);timer.end()}
  gl.queries[0].ready=true
  gl.disjoint=true;timer.poll()
  assert.equal(gl.calls.some(([,key])=>key===gl.QUERY_RESULT),false)
  assert.deepEqual(gl.deleted,gl.queries)
  for(const id of ['world','sky']){
    const s=timer.stats(id)
    assert.equal(s.status,'disjoint')
    assert.equal(s.disjoint,1)
    assert.equal(s.pending,0)
    assert.equal(s.medianMs,null)
  }
  gl.disjoint=false
  timer.begin('next');timer.end()
  gl.queries.at(-1).ready=true
  timer.poll()
  assert.equal(timer.stats('next').status,'ok')
})

test('a driver that never signals readiness cannot grow the queue or force a read',()=>{
  const gl=driver(),timer=new GpuTimer(gl)
  for(let i=0;i<120;i++){timer.poll();timer.begin('busy');timer.end()}
  const s=timer.stats('busy')
  assert.equal(s.pending,4)
  assert.equal(s.dropped,16)
  assert.equal(s.samples,0)
  assert.equal(gl.queries.length,4)
  assert.equal(gl.calls.some(([,key])=>key===gl.QUERY_RESULT),false)
  timer.dispose()
  assert.deepEqual(gl.deleted,gl.queries)
})

test('context loss and driver errors stop sampling without interrupting rendering',()=>{
  const gl=driver(),timer=new GpuTimer(gl)
  timer.begin('world');timer.end();timer.begin('terrain')
  gl.lost=true
  assert.equal(timer.end(),false)
  assert.equal(timer.stats('world').status,'lost')
  assert.equal(timer.stats('terrain').dropped,1)
  timer.poll();timer.dispose()
  assert.equal(gl.calls.length,3)
  const broken=new GpuTimer({...driver(),createQuery(){throw Error('allocation failed')}})
  assert.equal(broken.begin('world'),false)
  assert.equal(broken.stats('world').status,'error')
  assert.equal(broken.stats('world').medianMs,null)
})
