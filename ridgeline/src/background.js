// Self-contained so the single-file game can create a dedicated raster
// worker even on origins without shared memory or cross-origin isolation.
function backgroundThread(){
  let kernel
  self.onmessage=({data})=>{
    if(data.module){
      kernel=new WebAssembly.Instance(data.module).exports
      kernel.init(1,1)
      kernel.terrainSpan(data.span,data.arid,data.generated,data.fieldMode)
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
      kernel.batch(commands[i],0,commands[i+1],commands[i+2],commands[i+3],arena,.09,sky[1],commands[i+4],commands[i+5],0)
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
    // WebKit may start reading a blob after the Worker constructor returns.
    // Keep this URL until the raster worker acknowledges its textures.
    this.url=URL.createObjectURL(new Blob(['(',backgroundThread.toString(),')()'],{type:'text/javascript'}))
    try{this.worker=new Worker(this.url)}catch(e){this.releaseURL();throw e}
    this.share=.5;this.reset()
    this.worker.onmessage=({data})=>{
      if(data===null){
        this.releaseURL()
        this.ready=true
      }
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
      this.worker.postMessage({module:r.module,textures,span:r.span,arid:r.arid,generated:r.generated,fieldMode:r.fieldMode},[textures.buffer])
    }catch{this.close()}
  }
  releaseURL(){
    if(this.url)URL.revokeObjectURL(this.url)
    this.url=null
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
    this.releaseURL()
    this.ready=false
    this.bytes=0
    this.packet=null
    this.complete(null)
  }
  submit(r,view,rows){
    if(this.resolve)return
    const updates=[],commands=[],transfer=[]
    const mem=r.fast.memory.buffer
    // Only scenery is copied. Use the space reserved for character maps
    // on the main thread, then pack overflow after this worker's buffers.
    // Rebase the cached offsets when the adaptive framebuffer grows.
    if(this.cache!==r.cache){
      this.cache=r.cache
      this.loaded=new WeakMap()
      this.free=r.fast.fieldAddress()
      this.limit=r.fast.fieldLimit()
      this.arena=r.arenaStart
    }
    let scratch=0
    // New meshes are drawn in full on their first local upload.
    r.backgroundMeshes(view.env,(obj,mode,index)=>{
      const g=obj.geometry,d=r.cache.get(g),length=Math.min(index.count,g.drawRange.count)
      if(!length)return
      if(!d?.start)return
      let slot=this.loaded.get(d)
      if(!slot){
        const size=d.end-d.start
        const start=this.free+size<=this.limit?this.free:this.arena
        if(start===this.free)this.free+=size
        else this.arena+=size
        slot={start,version:d.indexVersion}
        this.loaded.set(d,slot)
        const bytes=new Uint8Array(mem,d.start,size).slice()
        updates.push(start,bytes)
        transfer.push(bytes.buffer)
      }
      const offset=slot.start-d.start
      if(slot.version!==index.version){
        const list=index.array.slice(0,index.count)
        updates.push(d.indices+offset,list)
        transfer.push(list.buffer)
        slot.version=index.version
      }
      const n=g.attributes.position.count
      commands.push(mode,slot.start,n,length,d.grain?d.grain+offset:0,d.lighting?d.lighting+offset:0)
      scratch=Math.max(scratch,n*24+length/3*4)
    })
    if(!commands.length)return
    const {w,h,haze}=r,cam=view.camera,arena=this.arena,capacity=arena+scratch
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
