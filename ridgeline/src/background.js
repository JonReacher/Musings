// Self-contained so the single-file game can create a dedicated raster
// worker even on origins without shared memory or cross-origin isolation.
function backgroundThread(){
  let kernel
  self.onmessage=({data})=>{
    if(data.module){
      kernel=new WebAssembly.Instance(data.module).exports
      kernel.init(1,1)
      new Uint8Array(kernel.memory.buffer,65536,data.textures.byteLength).set(data.textures)
      kernel.materials(true)
      self.postMessage(null)
      return
    }
    const startTime=performance.now()
    const {w,h,rows,arena,capacity,updates,matrix,commands,sky,haze}=data
    const start=kernel.init(w,h)
    if(capacity>kernel.memory.buffer.byteLength)kernel.memory.grow(Math.ceil((capacity-kernel.memory.buffer.byteLength)/65536)+16)
    const mem=kernel.memory.buffer
    new Float32Array(mem,4096,16).set(matrix)
    for(let j=0;j<updates.length;j+=2){
      const offset=updates[j],bytes=updates[j+1]
      if(bytes instanceof Uint8Array)new Uint8Array(mem,offset,bytes.length).set(bytes)
      else new Uint32Array(mem,offset,bytes.length).set(bytes)
    }
    const depth=start+4*w*h
    // Clear to the next complete occlusion tile, even on an odd split.
    new Uint32Array(mem,depth,w*Math.min(h,(rows+7)&~7)).fill(0)
    kernel.tint(haze)
    kernel.rows(0,rows)
    for(let i=0;i<commands.length;i+=6){
      kernel.batch(commands[i],0,commands[i+1],commands[i+2],commands[i+3],arena,.09,sky[1],commands[i+4],commands[i+5])
    }
    kernel.backdrop(...sky)
    const n=rows*w
    const packet=data.packet||new Uint32Array(w*Math.ceil(h*.625)*2)
    packet.set(new Uint32Array(mem,start,n))
    packet.set(new Uint32Array(mem,depth,n),n)
    self.postMessage({packet,work:performance.now()-startTime,bytes:mem.byteLength},[packet.buffer])
  }
}

export class Background {
  constructor(r){
    const url=URL.createObjectURL(new Blob(['(',backgroundThread.toString(),')()'],{type:'text/javascript'}))
    try{this.worker=new Worker(url)}finally{URL.revokeObjectURL(url)}
    this.loaded=new WeakMap()
    this.share=.5;this.reset()
    this.worker.onmessage=({data})=>{
      if(data===null)this.ready=true
      else{
        this.packet=data.packet
        this.bytes=data.bytes
        if(this.draw)this.balance(data.work)
        this.complete(data.packet)
      }
    }
    this.worker.onerror=e=>{e.preventDefault();this.close()}
    this.worker.onmessageerror=()=>this.close()
    try{
      // The worker only shades scenery. Character maps stay on the main thread.
      const textures=new Uint8Array(r.fast.memory.buffer,65536,r.fast.fieldAddress()-65536).slice()
      this.worker.postMessage({module:r.module,textures},[textures.buffer])
    }catch{this.close()}
  }
  reset(){
    this.count=this.cost=this.local=0
  }
  balance(work){
    // Keep the same image size and move the division by 1/32 of its
    // height if one side consistently takes longer than the other.
    this.cost+=work
    this.local+=this.draw
    if(++this.count<10)return
    if(this.cost>this.local*1.12)this.share=Math.max(.375,this.share-.03125)
    else if(this.local>this.cost*1.12)this.share=Math.min(.625,this.share+.03125)
    this.reset()
  }
  complete(packet){
    clearTimeout(this.timer)
    this.resolve?.(packet)
    this.resolve=null
  }
  close(){
    this.worker.terminate()
    this.ready=false
    this.bytes=0
    this.packet=null
    this.complete(null)
  }
  submit(r,view,rows){
    if(this.resolve)return
    const updates=[],commands=[],transfer=[]
    const mem=r.fast.memory.buffer
    let capacity=r.arena
    // New meshes are drawn in full on their first local upload.
    r.backgroundMeshes(view.env,(obj,mode,index)=>{
      const g=obj.geometry,d=r.cache.get(g),length=Math.min(index.count,g.drawRange.count)
      if(!length)return
      if(!d?.start)return
      const last=this.loaded.get(d)
      if(last===undefined){
        const bytes=new Uint8Array(mem,d.start,d.end-d.start).slice()
        updates.push(d.start,bytes)
        transfer.push(bytes.buffer)
      }
      if(last!==index.version){
        if(last!==undefined||d.indexVersion!==index.version){
          const list=index.array.slice(0,index.count)
          updates.push(d.indices,list)
          transfer.push(list.buffer)
        }
        this.loaded.set(d,index.version)
      }
      const n=g.attributes.position.count
      commands.push(mode,d.start,n,length,d.grain,d.lighting)
      capacity=Math.max(capacity,r.arena+n*24+length/3*4)
    })
    if(!commands.length)return
    const {w,h,arena,haze}=r,cam=view.camera
    const matrix=cam.matrixWorldInverse.elements
    const packet=this.packet?.length>=2*rows*w?this.packet:null
    if(packet)transfer.push(packet.buffer)
    try{
      this.worker.postMessage({w,h,rows,arena,capacity,updates,matrix,commands,haze,
        sky:[cam.rotation.x,r.f,-cam.rotation.y],packet},transfer)
    }catch{this.close();return}
    this.primed=true
    this.draw=0
    return new Promise(resolve=>{
      this.resolve=resolve
      this.timer=setTimeout(()=>this.close(),250)
    })
  }
}
