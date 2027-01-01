// Nearest-rank p95, matching the rescue benchmark. Never turn missing
// measurements into zeroes or substitute a CPU duration for a GPU sample.
export function summarizeMs(values=[]){
  const sorted=Array.from(values).filter(v=>Number.isFinite(v)&&v>=0).sort((a,b)=>a-b)
  const samples=sorted.length
  if(!samples)return {samples:0,medianMs:null,p95Ms:null}
  const mid=samples>>1
  const medianMs=samples%2?sorted[mid]:(sorted[mid-1]+sorted[mid])/2
  return {samples,medianMs,p95Ms:sorted[Math.ceil(.95*samples)-1]}
}

const STRIDE=6,MAX_PENDING=4

// One timer owns the elapsed-query target for a diagnostic run. Poll once
// per animation frame, outside begin/end. Results can arrive in later stages.
export class GpuTimer {
  constructor(gl){
    this.gl=gl
    this.stages=new Map()
    this.pending=[]
    this.active=null
    this.state='unsupported'
    try{
      if(gl?.isContextLost?.()){this.state='lost';return}
      const ext=gl?.getExtension?.('EXT_disjoint_timer_query_webgl2')
      if(!ext)return
      // A zero-width elapsed counter cannot provide meaningful samples.
      if(ext.QUERY_COUNTER_BITS_EXT!=null&&gl.getQuery?.(ext.TIME_ELAPSED_EXT,ext.QUERY_COUNTER_BITS_EXT)===0)return
      this.ext=ext
      this.state='ready'
    }catch{this.state='error'}
  }
  get supported(){return this.state==='ready'}
  available(){
    if(!this.supported)return false
    try{if(!this.gl.isContextLost?.())return true}catch{}
    this.stop('lost')
    return false
  }
  begin(stageId,sample=null){
    if(this.active||!this.supported)return false
    let stage=this.stages.get(stageId)
    if(!stage){
      stage={attempts:0,values:[],disjoint:0,dropped:0}
      this.stages.set(stageId,stage)
    }
    if(stage.attempts++%STRIDE||!this.available())return false
    if(this.pending.length>=MAX_PENDING){stage.dropped++;return false}
    let query
    try{
      query=this.gl.createQuery()
      if(!query)throw Error('No GPU timer query')
      this.gl.beginQuery(this.ext.TIME_ELAPSED_EXT,query)
      this.active={stage,query,sample}
      return true
    }catch{
      stage.dropped++
      if(query)this.release(query)
      this.stop('error')
      return false
    }
  }
  end(){
    if(!this.active||!this.available())return false
    this.pending.push(this.active)
    this.active=null
    try{
      this.gl.endQuery(this.ext.TIME_ELAPSED_EXT)
      return true
    }catch{this.stop('error');return false}
  }
  poll(){
    if(this.active||!this.pending.length||!this.available())return
    const {gl,ext}=this,{stage,query,sample}=this.pending[0]
    try{
      // Inspect only the oldest query. Reading QUERY_RESULT before the
      // browser signals availability would serialize CPU and GPU execution.
      const ready=gl.getQueryParameter(query,gl.QUERY_RESULT_AVAILABLE)
      if(ready==null){this.stop('error');return}
      if(!ready)return
      const disjoint=gl.getParameter(ext.GPU_DISJOINT_EXT)
      if(disjoint==null){this.stop('error');return}
      if(disjoint){
        // The disjoint flag is consumed by reading it. No outstanding
        // query from this period can be trusted, even in another stage.
        this.discard('disjoint')
        return
      }
      const ns=gl.getQueryParameter(query,gl.QUERY_RESULT)
      if(Number.isSafeInteger(ns)&&ns>0){
        // During an open-ended playtest write back to the original frame,
        // never to the frame that happens to collect this query. The ring
        // buffer, rather than a second unbounded list, owns these samples.
        if(sample)sample.ms=ns/1e6
        else stage.values.push(ns/1e6)
      }else stage.dropped++
      this.pending.shift()
      this.release(query)
    }catch{this.stop('error')}
  }
  stats(stageId){
    const stage=this.stages.get(stageId)
    const times=summarizeMs(stage?.values)
    const pending=this.pending.filter(q=>q.stage===stage).length+Number(!!this.active&&this.active.stage===stage)
    const disjoint=stage?.disjoint||0,dropped=stage?.dropped||0
    const status=!this.supported?this.state:times.samples?'ok':pending?'pending':disjoint?'disjoint':dropped?'dropped':'idle'
    return {...times,pending,disjoint,dropped,supported:this.supported,status}
  }
  release(query){
    try{this.gl.deleteQuery(query)}catch{}
  }
  discard(reason){
    for(const {query,stage} of this.pending){
      stage[reason]++
      if(this.state!=='lost')this.release(query)
    }
    this.pending.length=0
  }
  stop(state){
    this.state=state
    if(this.active){
      if(state!=='lost')try{this.gl.endQuery(this.ext.TIME_ELAPSED_EXT)}catch{}
      this.pending.push(this.active)
      this.active=null
    }
    this.discard('dropped')
  }
  dispose(){
    if(this.available())this.stop('disposed')
  }
}
