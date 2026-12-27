// Keep launch state separate from graphics preferences. If the GPU process
// takes the tab down before it can report an error, the next launch sees
// the unfinished attempt and waits for an explicit retry.
const key='ridgeline.webgl-recovery'
const token=()=>Date.now()+'-'+Math.random()
export class GraphicsRecovery {
  constructor(storage){
    try{this.storage=storage??globalThis.localStorage}catch{}
    this.pending=null
    this.restore()
  }
  read(){
    try{return this.storage?.getItem(key)??null}catch{return null}
  }
  restore(){
    this.saved=this.read()
    this.reason=null
    try{
      const record=JSON.parse(this.saved)
      if(record?.launch)this.reason='WebGL startup interrupted'
      else if(typeof record?.reason==='string')this.reason=record.reason.slice(0,120)||null
    }catch{}
  }
  begin(){
    if(this.pending||this.reason)return
    this.restore()
    if(this.reason)return
    this.pending=JSON.stringify({launch:token()})
    this.remaining=120
    try{this.storage?.setItem(key,this.pending)}catch{}
  }
  presented(){
    if(this.pending&&--this.remaining===0)this.end()
  }
  end(){
    if(!this.pending)return
    // Another tab may have reported a failure since this launch began.
    if(this.read()===this.pending){
      try{this.storage.removeItem(key)}catch{}
    }
    this.pending=null
  }
  fail(reason){
    if(this.reason)return
    this.reason=reason
    this.pending=null
    this.saved=JSON.stringify({reason,id:token()})
    try{this.storage?.setItem(key,this.saved)}catch{}
  }
  retry(){
    if(!this.reason)return
    if(this.read()===this.saved){
      try{this.storage?.removeItem(key)}catch{this.storage=null}
    }
    this.restore()
  }
}

export const graphicsRecovery=new GraphicsRecovery()
globalThis.addEventListener?.('pagehide',()=>graphicsRecovery.end())
