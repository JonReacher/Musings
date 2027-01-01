import {SplitRows} from './visibility.js'
import {moonArgs} from './moonlight.js'
import {fireArgs} from './fire-raster.js'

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
      if(data.paint){
        new Uint32Array(kernel.memory.buffer,kernel.fieldAddress(),data.paint.length).set(data.paint)
        kernel.preparePaint(kernel.fieldAddress())
      }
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
    if(data.village)kernel.prepareVillage(...data.village)
    const depth=start+4*w*h
    const n=rows*w
    kernel.rows(0,rows)
    if(data.moon||data.fire){
      // Actors and weapon are already in this packet. The light passes
      // read depth but only write RGB. Keep projection height unchanged.
      const {packet,moon,fire}=data
      const rgb=new Uint32Array(mem,start,n)
      rgb.set(packet.subarray(0,n))
      new Uint32Array(mem,depth,n).set(packet.subarray(n,2*n))
      // Four transient circuits fit beside the camera matrix.
      if(data.circuits)new Float32Array(mem,4160,16).set(data.circuits)
      if(moon)kernel.moonlight(...moon)
      if(fire)kernel.fireLight(...fire)
      packet.set(rgb)
      self.postMessage({packet,bytes:mem.byteLength},[packet.buffer])
      return
    }
    // Clear to the next complete occlusion tile, even on an odd split.
    new Uint32Array(mem,depth,w*Math.min(h,(rows+7)&~7)).fill(0)
    kernel.tint(haze)
    for(let i=0;i<commands.length;i+=6){
      kernel.batch(commands[i],0,commands[i+1],commands[i+2],commands[i+3],arena,.09,sky[1],commands[i+4],commands[i+5],0)
    }
    kernel.backdrop(...sky)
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
    this.split=new SplitRows()
    this.share=.5;this.reset()
    this.worker.onmessage=({data})=>{
      if(this.closed)return
      if(data===null){
        this.releaseURL()
        this.ready=true
      }
      else{
        this.packet=data.packet
        this.bytes=data.bytes
        // A late reply can supply reusable storage. Its pixels belong
        // to an older view and must never resolve another frame.
        if(!this.ready){
          clearTimeout(this.timer)
          this.reset()
          this.ready=true
          return
        }
        if(this.draw&&data.work!=null)this.balance(data.work)
        this.complete(data.packet)
      }
    }
    this.worker.onerror=e=>{e.preventDefault();this.close()}
    this.worker.onmessageerror=()=>this.close()
    try{
      // Character texture maps stay on the main thread.
      const textures=new Uint8Array(r.fast.memory.buffer,65536,r.fast.fieldAddress()-65536).slice()
      const paint=r.paint?.slice()
      this.worker.postMessage({module:r.module,textures,paint,span:r.span,arid:r.arid,generated:r.generated,fieldMode:r.fieldMode},
        paint?[textures.buffer,paint.buffer]:[textures.buffer])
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
  timeout(){
    // A large initial upload or a busy tab can miss the deadline once.
    // Draw locally right away. Accept no more work until the old reply
    // arrives, and retire a silent or repeatedly slow worker.
    if(this.retried)return this.close()
    this.retried=true
    this.ready=false
    this.complete(null)
    this.timer=setTimeout(()=>this.close(),1000)
  }
  close(){
    this.closed=true
    this.worker.terminate()
    this.releaseURL()
    this.ready=false
    this.bytes=0
    this.packet=null
    this.complete(null)
  }
  allocate(size){
    if(this.free+size<=this.limit){
      const address=this.free
      this.free+=size
      return address
    }
    const address=this.arena
    this.arena+=size
    return address
  }
  // Reuse the scenery packet for a second, independent job. No shared
  // memory required. A busy or unavailable worker leaves all rows local.
  light(r,camera,night,fire,rows){
    const {w,h,cy}=r,packet=this.packet,n=w*rows
    if(!this.ready||this.resolve||this.cache!==r.cache||!packet||packet.length<2*n)return
    const updates=[],transfer=[packet.buffer]
    const upload=field=>{
      let address=this.loaded.get(field.data)
      if(!address){
        const bytes=field.data.slice()
        address=this.allocate(bytes.byteLength)
        this.loaded.set(field.data,address)
        updates.push(address,bytes)
        transfer.push(bytes.buffer)
      }
      return address
    }
    const f=cy*camera.projectionMatrix.elements[5],matrix=camera.matrixWorld.elements
    const moon=night?[upload(night),...moonArgs(night,f)]:null
    const circuits=night?.circuits?.count?night.circuits.zones:null
    const field=fire?.field
    const glow=field?[upload(field),...fireArgs(field,f,fire.pulses,fire.night?1:.31)]:null
    packet.set(r.rgb.subarray(0,n))
    packet.set(new Uint32Array(r.depth.buffer,r.depth.byteOffset,n),n)
    return this.send({w,h,rows,capacity:this.arena,updates,matrix,moon,circuits,fire:glow,packet},transfer)
  }
  submit(r,view,rows){
    if(!this.ready||this.resolve)return
    const updates=[],commands=[],transfer=[]
    // Only scenery is copied. Use the space reserved for character maps
    // on the main thread, then pack overflow after this worker's buffers.
    // Rebase the cached offsets when the adaptive framebuffer grows.
    if(this.cache!==r.cache){
      this.cache=r.cache
      this.loaded=new WeakMap()
      this.free=r.fast.fieldAddress()
      if(r.paint)this.free+=4*(1024**2+512**2+256**2+128**2+64**2+32**2)
      this.limit=r.fast.fieldLimit()
      this.arena=r.arenaStart
      this.village=null
    }
    const {w,h,haze}=r,cam=view.camera,matrix=cam.matrixWorldInverse.elements
    this.split.set(matrix,(rows-r.cy)/r.f)
    let scratch=0
    r.backgroundMeshes(view.env,(obj,mode,index)=>{
      const g=obj.geometry,length=Math.min(index.count,g.drawRange.count)
      if(!length)return
      let d=r.cache.get(g)
      // A freshly exposed strip of trim can be coplanar with its wall.
      // Stage new batches before dispatch so both halves resolve
      // equal depths in the same order, even on the first frame.
      if(!d?.start||d.revision!==g.attributes.position.version){
        r.raster(obj,null,mode,0,obj.matrixWorld,index)
        d=r.cache.get(g)
      }
      if(!d?.start)return
      // A tile wholly inside one half needs only one projection, index
      // traversal and draw. Near-plane cuts still use the local clipper.
      const side=this.split.side(g.boundingBox)
      d.workerOnly=side>0
      if(side<0)return
      let slot=this.loaded.get(d)
      if(!slot){
        const size=d.end-d.start
        const start=this.allocate(size)
        slot={start,version:d.indexVersion,count:d.indexCount,revision:d.revision}
        this.loaded.set(d,slot)
        const bytes=new Uint8Array(r.fast.memory.buffer,d.start,size).slice()
        updates.push(start,bytes)
        transfer.push(bytes.buffer)
      }else if(slot.revision!==d.revision){
        // A meadow slot only changes its positions and UVs. Keep its
        // existing arena address, indices and draw order.
        const bytes=new Uint8Array(r.fast.memory.buffer,d.start,d.indices-d.start).slice()
        updates.push(slot.start,bytes)
        transfer.push(bytes.buffer)
        slot.revision=d.revision
      }
      const offset=slot.start-d.start
      if(slot.version!==index.version||slot.count<length){
        const list=index.array.slice(0,length)
        updates.push(d.indices+offset,list)
        transfer.push(list.buffer)
        slot.version=index.version;slot.count=length
      }
      const n=g.attributes.position.count
      commands.push(mode,slot.start,n,length,d.grain?d.grain+offset:0,d.lighting?d.lighting+offset:0)
      scratch=Math.max(scratch,n*24+length/3*4)
    })
    if(!commands.length)return
    let village
    if(r.village&&this.village!==r.village){
      this.village=r.village
      const {side,pixels,bytes}=r.village,start=this.allocate(bytes)
      const copy=pixels.slice()
      updates.push(start,copy)
      transfer.push(copy.buffer)
      village=[start,side]
    }
    const arena=this.arena,capacity=arena+scratch
    const packet=this.packet?.length>=2*rows*w?this.packet:null
    if(packet)transfer.push(packet.buffer)
    this.primed=true
    return this.send({w,h,rows,arena,capacity,updates,matrix,commands,haze,village,
      sky:[cam.rotation.x,r.f,-cam.rotation.y],packet},transfer)
  }
  send(data,transfer){
    try{this.worker.postMessage(data,transfer)}catch{this.close();return}
    this.draw=0
    return new Promise(resolve=>{
      this.resolve=resolve
      this.timer=setTimeout(()=>this.timeout(),250)
    })
  }
}
