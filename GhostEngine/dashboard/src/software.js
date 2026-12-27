import {draw} from './raster.ts'
import {bind} from './memory.js'
import {dot} from './math.js'

function kernel(){
  try{
    const bytes=Uint8Array.from(atob(__KERNEL__),c=>c.charCodeAt(0))
    return new WebAssembly.Instance(new WebAssembly.Module(bytes)).exports
  }catch{
    // Some hosts disallow Wasm through CSP. Keep the software path available.
    return null
  }
}

const start=16384 // First 64 KiB reserved for AssemblyScript.
export class Software {
  constructor(canvas){
    this.ctx=canvas.getContext('2d',{alpha:true})
    this.kernel=kernel()
    this.wasm=!!this.kernel
    this.name=this.wasm?'Software · Wasm':'Software · JS'
    this.software=true
  }
  render(scene,cam,wire){
    const {mesh,moving}=scene
    const {width:w,height:h,right,up,forward,origin,focal}=cam
    const offset=start+mesh.length, end=offset+moving.length
    const bufferStart=offset+moving.data.length, words=bufferStart+2*w*h
    if(!this.memory||this.memory.length<words){
      if(this.wasm){
        const memory=this.kernel.memory
        const pages=Math.ceil(words/16384)-memory.buffer.byteLength/65536
        if(pages>0)memory.grow(pages)
        this.memory=new Uint32Array(memory.buffer)
      }else this.memory=new Uint32Array(words)
      this.image=null
      this.mesh=null
    }
    if(this.mesh!==mesh){
      this.memory.set(mesh.words.subarray(0,mesh.length),start)
      this.mesh=mesh
    }
    if(!this.image||this.image.width!==w||this.image.height!==h||this.bufferStart!==bufferStart){
      const data=new Uint8ClampedArray(this.memory.buffer,bufferStart*4,w*h*4)
      this.image=new ImageData(data,w,h)
      this.bufferStart=bufferStart
    }
    this.memory.set(moving.words.subarray(0,moving.length),offset)
    if(!this.wasm)bind(this.memory.buffer)
    const raster=this.kernel?.draw??draw
    const render=(a,b)=>raster(a,b,bufferStart,w,h,focal,wire,
      ...right,-dot(right,origin),...up,-dot(up,origin),...forward,-dot(forward,origin))
    // Keep a copy of static colour AND depth only after two stationary
    // frames. A flyby never spends time taking copies of the terrain.
    const key=[w,h,wire,...origin,...forward].join('/')
    const stationary=this.previousMesh===mesh&&this.key===key
    const reused=stationary&&this.saved
    if(reused)this.memory.set(this.cache,bufferStart)
    else{
      this.memory.fill(0,bufferStart,words)
      render(start,offset)
      if(stationary){
        if(this.cache?.length!==2*w*h)this.cache=new Uint32Array(2*w*h)
        this.cache.set(this.memory.subarray(bufferStart,words))
      }
    }
    this.key=key
    this.previousMesh=mesh
    this.saved=stationary
    render(offset,end)
    this.ctx.putImageData(this.image,0,0)
    return reused
  }
  dispose(){
    if(!this.wasm)bind(new ArrayBuffer(0))
  }
}
