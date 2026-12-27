// CPU renderer for systems that expose only a software WebGL driver. It uses
// the same scene meshes, camera and z-buffer semantics as the hardware path.
// Integer colours are little-endian RGBA. Depth stores reciprocal eye distance.
import * as T from 'three'
import kernel from './pixels.ts'
import vectorKernel from './pixels.ts?simd'
import {clamp,PI} from './world.js'
import {emulated} from './performance.js'

const pack=(r,g,b)=>0xff000000|(clamp(b|0,0,255)<<16)|(clamp(g|0,0,255)<<8)|clamp(r|0,0,255)
const screen=(q,n)=>Math.min(n,Math.max(0,Math.ceil(q-.5)))
const SUN={x:.3564,y:.1892,z:-.9149}
const FLAT=0,TERRAIN=1,FIR=2,TUFT=3,SHADOW=4,GLASS=5,SCRUB=15
// 16 draws plain kit, 17..22 sample the six field textures.
const OUTFIT=16
const dyes=[0xff49695c,0xff585e50,0xff4e6881,0xff5c7aa9,0xff3b524f,0xffe8e8e8]
const means=[87,157,66,106,105,100,134,109,57]
const images=new WeakMap()
function pixels(tex,size,card=false){
  if(!tex?.image?.width)return null
  if(images.has(tex))return images.get(tex)
  if(tex.userData?.samples?.length===size*size*4){
    const a=tex.userData.samples,buffer=new Uint32Array(a.buffer,a.byteOffset,size*size)
    images.set(tex,buffer);return buffer
  }
  const tmp=document.createElement('canvas')
  tmp.width=size;tmp.height=size
  const ctx=tmp.getContext('2d',{willReadFrequently:true})
  // The kernel samples foliage with v=0 at the bottom. CanvasTexture often
  // has flipY disabled while a loaded photograph defaults to flipY enabled.
  if(card&&!tex.flipY){ctx.translate(0,size);ctx.scale(1,-1)}
  ctx.drawImage(tex.image,0,0,size,size)
  const data=ctx.getImageData(0,0,size,size).data
  const buffer=new Uint32Array(data.buffer)
  images.set(tex,buffer)
  return buffer
}
function rgbHex(n){const c=n.getHex();return pack(c>>16,(c>>8)&255,c&255)}
function mix(a,b,t){
  t=t|0
  const u=256-t
  return 0xff000000|((((a&0xff00ff)*u+(b&0xff00ff)*t)>>>8)&0xff00ff)|((((a&0xff00)*u+(b&0xff00)*t)>>>8)&0xff00)
}
function light(col,k){
  k=k|0
  return 0xff000000|((((col&0xff00ff)*k)>>>8)&0xff00ff)|((((col&0xff00)*k)>>>8)&0xff00)
}
function shade(colors,normals,i,m,kind,illumination=1,gain=255){
  const a=normals[i],b=normals[i+1],c=normals[i+2]
  const nx=m[0]*a+m[4]*b+m[8]*c,ny=m[1]*a+m[5]*b+m[9]*c,nz=m[2]*a+m[6]*b+m[10]*c
  const l=Math.max(0,kind===2?-.49*nx+.76*ny-.52*nz:SUN.x*nx+SUN.y*ny+SUN.z*nz)
  const sky=.52+ny*.19+(kind===1?.19:kind===2?.13:0),spot=.85*l*illumination+.075
  const glint=kind===2?4:0
  return pack(colors[i]*(sky*.84+spot)*gain+glint,colors[i+1]*(sky*.935+spot*.787)*gain+glint,colors[i+2]*(sky*1.055+spot*.56)*gain+glint)
}
// Clip triangles crossing the near plane, including the player's weapon.
function clip(points,near,cx,cy,f){
  const out=[]
  for(let i=0;i<3;i++){
    const a=points[i],b=points[(i+1)%3]
    if(a[2]>=near)out.push([cx+a[0]*f/a[2],cy-a[1]*f/a[2],1/a[2],a[3]/a[2],a[4]/a[2]])
    if((a[2]>=near)!==(b[2]>=near)){
      const u=(near-a[2])/(b[2]-a[2]),v=1-u
      out.push([cx+(a[0]*v+b[0]*u)*f/near,cy-(a[1]*v+b[1]*u)*f/near,1/near,(a[3]*v+b[3]*u)/near,(a[4]*v+b[4]*u)/near])
    }
  }
  return out
}

// Apply the same winding rule to near-clipped walls as the fast batch.
// Cutout cards and overlays remain two-sided.
function clippedBack(a,b,c){
  return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])>=-.1
}

export class Software {
  constructor(canvas){
    this.domElement=canvas;this.software=true
    // Engines without SIMD still get the scalar Wasm rasterizer. The
    // existing JS path remains available when Wasm itself is unavailable.
    for(const binary of [vectorKernel,kernel]){
      try{
        this.fast=new WebAssembly.Instance(new WebAssembly.Module(binary)).exports
        this.simd=binary===vectorKernel
        break
      }catch{}
    }
    this.lastImage=[]
    this.ctx=canvas.getContext('2d',{alpha:false,willReadFrequently:true})
    this.handView=new T.Matrix4();this.mv=new T.Matrix4();this.frustum=new T.Frustum()
    this.matrix=new T.Matrix4()
    this.vp=new T.Matrix4()
    this.cache=new WeakMap()
    this.renderLists={dispose:()=>{
      this.cache=new WeakMap();this.lastCam=''
      // Keep the immutable panorama and photo library over mission restarts.
      this.lastImage[2]=null
      this.mask=this.tuft=this.scrub=null;this.arena=this.arenaStart
    }}
    this.info={render:{calls:0,triangles:0}}
    this.missing=new Uint32Array(1024*1024);this.missing.fill(pack(97,105,65))
  }
  setSize(w,h){
    this.w=w;this.h=h;this.cx=w*.5;this.cy=h*.5
    const canvas=this.domElement;canvas.width=w;canvas.height=h
    if(this.fast&&w<6900){
      this.rgbStart=this.fast.init(w,h)
      // A change in resolution within the usual range needs no mesh uploads.
      const limit=this.rgbStart+8*Math.max(w*h,960000)
      if(!this.arenaStart||this.arenaStart<limit){
        this.arenaStart=this.arena=limit
        this.cache=new WeakMap()
      }
      this.refreshBuffers()
      this.tri=this.fast.triangle
    }else{
      this.fast=null;this.depth=new Float32Array(w*h);this.cache=new WeakMap()
      delete this.tri
      this.output=this.ctx.createImageData(w,h)
      this.rgb=new Uint32Array(this.output.data.buffer)
    }
    this.baseColor=new Uint32Array(w*h);this.baseDepth=new Float32Array(w*h)
    this.colMap=new Int32Array(w);this.elevation=new Float32Array(w)
    this.lastCam=this.previousKey='';this.moving=false
  }
  refreshBuffers(){
    // Growing Wasm memory invalidates its previous ArrayBuffer, including the
    // zero-copy canvas view. Rebind all views together when that happens.
    const mem=this.fast.memory.buffer,start=this.rgbStart,pixels=this.w*this.h
    this.rgb=new Uint32Array(mem,start,pixels)
    this.depth=new Float32Array(mem,start+4*pixels,pixels)
    this.matrices=new Float32Array(mem,4096,32)
    new Uint8Array(mem,4256,means.length).set(means)
    const bytes=new Uint8ClampedArray(mem,start,4*pixels)
    try{this.output=new ImageData(bytes,this.w,this.h)}
    catch{this.output=this.ctx.createImageData(this.w,this.h)}
    this.copyBytes=this.output.data.buffer===mem?null:bytes
  }
  clear(){
    this.info.render.calls=0;this.info.render.triangles=0
  }
  clearDepth(){this.depth.fill(0)}
  finish(){
    if(this.fast&&this.copyBytes)this.output.data.set(this.copyBytes)
    this.ctx.putImageData(this.output,0,0)
  }
  copyTextures(){
    if(!this.fast)return
    let offset=65536
    const maps=[this.sky,this.tree,this.mask,this.turf,this.tuft,this.surface,this.scrub]
    const lengths=[2048**2,1024**2,1024**2,512**2,256**2,9*512**2,512**2]
    for(let i=0;i<maps.length;i++){
      const data=maps[i],n=lengths[i]
      if(data&&data!==this.lastImage[i]){
        new Uint32Array(this.fast.memory.buffer,offset,n).set(data.subarray(0,n))
        this.fast.prepare(i,!!this.ambient)
        this.lastImage[i]=data;this.lastCam=''
      }
      offset+=n*4
    }
    this.fast.materials(!!this.surface)
  }
  // One panorama lookup per column. Vertical mapping changes with pitch and FOV.
  skybox(camera){
    const {w,h,f,cx,cy,sky,rgb,colMap,elevation,depth}=this
    if(!sky){rgb.fill(0xffc4c5c1);return}
    const yaw=-camera.rotation.y,pitch=camera.rotation.x
    if(this.fast){
      this.fast.backdrop(pitch,f,yaw)
      return
    }
    for(let x=0;x<w;x++){
      let dx=(x-cx)/f
      let angle=(yaw+Math.atan(dx))/(2*PI)+.24
      const u=1-Math.abs((angle-Math.floor(angle))*2-1)
      colMap[x]=Math.min(2047,(u*2047)|0)
      elevation[x]=1/Math.sqrt(1+dx*dx)
    }
    for(let y=0;y<h;y++){
      const el=Math.atan((cy-y)/f)+pitch
      if(el<-.22){
        for(let i=y*w;i<w*h;i++)if(!depth[i])rgb[i]=0xff7a837d
        break
      }
      const base=y*w
      for(let x=0;x<w;x++){
        if(depth[base+x])continue
        const j=Math.min(2047,Math.max(0,((.886-1.07*el*elevation[x])*2047)|0))
        rgb[base+x]=sky[(j<<11)+colMap[x]]
      }
    }
  }
  // Conservative screen-space occlusion of distant actors. A single uncovered
  // pixel anywhere in the expanded bounding rectangle keeps the full mesh.
  hidden(root,inv){
    const m=inv.elements,x=root.position.x,y=root.position.y+.88,z=root.position.z
    const d=-(x*m[2]+y*m[6]+z*m[10]+m[14])
    if(d<30)return false
    const tx=x*m[0]+y*m[4]+z*m[8]+m[12],ty=-(x*m[1]+y*m[5]+z*m[9]+m[13])
    const near=d-1.98,far=d+1.98
    const x0=Math.max(0,Math.floor(this.cx+this.f*(tx-1.98)/(tx<1.98?near:far)))
    const x1=Math.min(this.w,Math.ceil(this.cx+this.f*(tx+1.98)/(tx> -1.98?near:far)))
    const y0=Math.max(0,Math.floor(this.cy+this.f*(ty-1.98)/(ty<1.98?near:far)))
    const y1=Math.min(this.h,Math.ceil(this.cy+this.f*(ty+1.98)/(ty> -1.98?near:far)))
    const q=1/near
    for(let row=y0;row<y1;row++){
      const end=row*this.w+x1
      for(let i=row*this.w+x0;i<end;i++)if(this.depth[i]<=q)return false
    }
    return true
  }
  sunlight(x,z){
    const i=(clamp((512+z*5.22449)|0,0,1023)<<10)+clamp((512+x*5.22449)|0,0,1023)
    return .22+.78*((this.mask[i]>>>8)&255)/255
  }
  renderScene(view){
    const env=view.env
    this.sky=pixels(env.sky.material.uniforms.skyMap.value,2048)
    this.turf=pixels(env.terrain.material.uniforms.ground.value,512)||this.missing
    this.mask=pixels(env.shadows,1024)||this.missing
    this.ambient=!!env.surface
    const raw=env.surface?.userData.ready?env.surface.image.data:null
    if(raw&&this.surface?.buffer!==raw.buffer){
      this.surface=new Uint32Array(raw.buffer,raw.byteOffset,raw.byteLength/4)
      this.lastCam=''
    }
    if(!raw)this.surface=null
    const cloth=env.uniforms.fieldAtlas?.value
    const field=cloth?.userData.ready?cloth.image.data:null
    if(field&&this.field?.buffer!==field.buffer){
      this.field=new Uint32Array(field.buffer,field.byteOffset,field.byteLength/4)
      if(this.fast){
        new Uint32Array(this.fast.memory.buffer,this.fast.fieldAddress(),this.field.length).set(this.field)
        this.fast.prepareField()
      }
    }
    this.tree=pixels(env.cover.pines.material.uniforms.map.value,1024,true)
    this.tuft=pixels(env.cover.grassTex,256,true)
    this.scrub=pixels(env.cover.scrubTex||env.cover.scrub?.material.uniforms.map.value,512,true)
    const inv=view.camera.matrixWorldInverse
    this.f=this.cy*view.camera.projectionMatrix.elements[5]
    this.near=.09
    this.frustum.setFromProjectionMatrix(this.vp.multiplyMatrices(view.camera.projectionMatrix,inv))
    // Scenery, terrain and cutout vertices already use world coordinates.
    // Only moving meshes need their world matrices updated here.
    if(view.beacon.visible)view.beacon.updateMatrixWorld()
    this.copyTextures()
    const sun=Math.max(0,Math.cos(-view.camera.rotation.y-.403))**4
    this.haze=pack(150+sun*66,164+sun*29,179-sun*10)
    this.sun=sun;this.fast?.tint(this.haze)
    const show=(mesh,mode=FLAT,kind=0)=>{
      if(!mesh.visible||!this.frustum.intersectsObject(mesh))return
      this.raster(mesh,inv,mode,kind)
    }
    // Reuse opaque terrain, trees and scenery while only actors move.
    const cam=view.camera
    const key=[cam.position.x,cam.position.y,cam.position.z,cam.rotation.x,cam.rotation.y,cam.rotation.z,this.f,env.cover.grass.visible?1:0].map((n,i)=>Math.round(n*(i<3?140:1300))).join('/')
    // While moving continuously, fill opaque hands and rifle first. Their
    // depth rejects the scenery, grass and actors they cover. A still camera
    // instead caches a complete backdrop, independent of weapon animation.
    const moving=!!this.previousKey&&this.previousKey!==key
    const early=view.gun.visible&&this.moving&&moving&&this.lastCam!==key
    this.moving=moving;this.previousKey=key
    if(this.lastCam===key){
      this.rgb.set(this.baseColor);this.depth.set(this.baseDepth)
    }else{
      this.depth.fill(0)
      if(!this.sky)this.skybox(view.camera)
      if(early){
        const f=this.f
        this.weapon(view,'opaque')
        this.f=f;this.near=.09
      }
      for(const obj of env.scenery){
        if(!obj.visible)break
        this.raster(obj,inv,FLAT,0)
      }
      this.raster(env.terrain,inv,TERRAIN,0)
      if(this.tree)this.raster(env.cover.pines,inv,FIR,0)
      if(this.scrub&&env.cover.scrub)this.raster(env.cover.scrub,inv,SCRUB,0)
      if(this.tuft&&env.cover.grass.visible)for(const card of env.cover.grass.children)if(card.visible)this.raster(card,inv,TUFT,0)
      if(this.sky)this.skybox(view.camera)
      if(!early){
        this.baseColor.set(this.rgb);this.baseDepth.set(this.depth)
        if(this.tree&&this.sky&&this.turf!==this.missing)this.lastCam=key
      }
    }
    for(const p of view.people){
      if(!p.root.visible||this.hidden(p.root,inv))continue
      p.root.updateMatrixWorld()
      p.root.traverseVisible(mesh=>{if(mesh.isMesh)show(mesh,FLAT,1)})
    }
    for(let i=0;i<view.shadows.count;i++){
      view.shadows.getMatrixAt(i,this.matrix)
      this.raster(view.shadows,inv,SHADOW,0,this.matrix)
    }
    if(view.beacon.visible)show(view.beacon.children[0])
    const lines=view.tracer.drawRange.count
    if(lines)this.tracers(view,lines)
    if(view.gun.visible){
      if(!early)this.clearDepth()
      this.weapon(view,early?'overlay':'full')
    }
    this.finish()
  }
  weapon(view,pass){
    const inv=view.handcam.matrixWorldInverse
    this.near=.025;this.f=this.cy*view.handcam.projectionMatrix.elements[5]
    if(pass!=='overlay')view.hands.updateMatrixWorld()
    if(pass!=='full'){
      // Uniform power-of-two scaling leaves the perspective divide exact.
      // Reserve reciprocal depths above 64 for the hands (far plane 3 m).
      // World depths never exceed 1/.09. The lens still blends last.
      this.handView.copy(inv).multiplyScalar(1/256)
      this.near/=256
    }
    view.gun.traverseVisible(mesh=>{
      if(!mesh.isMesh)return
      if(pass!=='full'&&(pass==='opaque')!==(mesh.material===view.env.gun))return
      this.raster(mesh,pass==='full'?inv:this.handView,mesh===view.gun.userData.optics?GLASS:FLAT,2)
    })
  }
  tracers(view,count){
    for(let j=0;j<count*3;j+=6){
      const d=view.lineData
      const a=view.project(d[j],d[j+1],d[j+2]),b=view.project(d[j+3],d[j+4],d[j+5])
      if(!a||!b)continue
      const x=a.x*this.w/view.w,y=a.y*this.h/view.h,dx=(b.x-a.x)*this.w/view.w,dy=(b.y-a.y)*this.h/view.h
      const steps=Math.min(500,Math.ceil(Math.hypot(dx,dy)))
      for(let t=0;t<steps;t++){
        const i=~~(x+dx*t/steps),k=~~(y+dy*t/steps)
        if(i>=0&&i<this.w&&k>=0&&k<this.h&&this.depth[i+k*this.w]<64)this.rgb[i+k*this.w]=0xff98dcfe
      }
    }
  }
  batch(data,mode,kind,attrs,index,l,m,model){
    const n=attrs.position.count,mem=this.fast.memory
    const hasUV=mode===FIR||mode===TUFT||mode===SCRUB
    const start=data.start||this.arena
    const indices=start+n*(hasUV?20:12),colors=indices+index.count*4
    const grain=attrs.grain?.array,grainStart=colors+(kind?n*24:data.rgb?.byteLength||0)
    const end=grainStart+(grain?.byteLength||0)
    const scratch=Math.max(this.arena,end),need=scratch+n*24+l/3*4
    if(need>mem.buffer.byteLength){
      mem.grow(Math.ceil((need-mem.buffer.byteLength)/65536)+32)
      this.refreshBuffers()
    }
    if(!data.start){
      if(hasUV)new Float32Array(mem.buffer,start+n*12,n*2).set(attrs.uv.array)
      if(data.rgb)new Int32Array(mem.buffer,colors,l/3).set(data.rgb)
      if(grain)new Float32Array(mem.buffer,grainStart,grain.length).set(grain)
      if(kind)new Float32Array(mem.buffer,colors,n*3).set(attrs.color.array)
      this.arena=end;data.start=start
    }
    if(data.indexVersion!==index.version){
      new Uint32Array(mem.buffer,indices,index.count).set(index.array)
      data.indexVersion=index.version
    }
    if(data.revision!==attrs.position.version){
      new Float32Array(mem.buffer,start,n*3).set(attrs.position.array)
      if(kind)new Float32Array(mem.buffer,colors+n*12,n*3).set(attrs.normal.array)
      data.revision=attrs.position.version
    }
    this.matrices.set(m)
    if(kind){
      this.matrices.set(model.elements,16)
      this.matrices[31]=kind===1?this.sunlight(model.elements[12],model.elements[14]):1
    }
    const count=this.fast.batch(mode,kind,start,n,l,scratch,this.near,this.f,grain?grainStart:0)
    return count?new Int32Array(mem.buffer,scratch+n*24,count):null
  }
  raster(mesh,inv,mode,kind,model=mesh.matrixWorld){
    const g=mesh.geometry,attributes=g.attributes,p=attributes.position.array,idx=g.index?.array,colors=attributes.color?.array,normals=attributes.normal?.array
    const n=p.length/3,l=Math.min(idx?idx.length:n,g.drawRange.count)
    if(!l)return
    const m=this.mv.multiplyMatrices(inv,model).elements
    const ct=mode===TERRAIN,texture=mode!==FLAT&&mode!==GLASS
    const uv=attributes.uv?.array,grain=(kind||this.surface)&&attributes.grain?.array
    const outfit=kind&&grain
    const w=this.w,h=this.h,cx=this.cx,cy=this.cy,f=this.f,near=this.near
    this.info.render.calls++
    this.info.render.triangles+=l/3
    const batched=this.fast&&(mode<=TUFT||mode===SCRUB)&&idx&&(mode!==FLAT||colors)
    let data=this.cache.get(g)
    if(!data){
      data=batched?{}:{x:new Float32Array(n),y:new Float32Array(n),z:new Float32Array(n),u:new Float32Array(n),v:new Float32Array(n),flag:new Uint8Array(n)}
      if(mode===FLAT&&kind===0&&colors){
        data.rgb=new Int32Array(l/3)
        for(let j=0;j<l;j+=3){
          const i=(idx?idx[j]:j)*3
          const sun=this.ambient?.54+.46*this.sunlight(p[i],p[i+2]):1
          let c=shade(colors,normals,i,model.elements,0,sun)
          const layer=attributes.grain?.array[i+2]
          if(layer===-3)c=mix(c,0xff82cbff,175)
          if(layer===-2)c=mix(c,0xff62544a,74)
          // Box faces share a diagonal. Sampling only the first corner of
          // each triangle would split the wall into two different exposures.
          if(idx&&j>=3&&idx[j]===idx[j-2]&&idx[j+2]===idx[j-1]){
            const prev=3*idx[j-3]
            if(normals[i]===normals[prev]&&normals[i+1]===normals[prev+1]&&normals[i+2]===normals[prev+2]){
              c=mix(data.rgb[j/3-1],c,128)
              data.rgb[j/3-1]=c
            }
          }
          data.rgb[j/3]=c
        }
      }
      this.cache.set(g,data)
    }
    const clippedFaces=batched?this.batch(data,mode,kind,attributes,g.index,l,m,model):null
    if(batched&&!clippedFaces)return
    const {x,y,z,u,v,flag}=data
    if(!batched)for(let i=0,a=0;i<n;i++,a+=3){
      const px=p[a],py=p[a+1],pz=p[a+2]
      const d=-(m[2]*px+m[6]*py+m[10]*pz+m[14])
      if(mode===TUFT&&d>28){flag[i]=32;continue}
      const fade=mode===TUFT?Math.max(0,d-18)*.068:0
      const sx=m[0]*px+m[4]*py+m[8]*pz+m[12],sy=m[1]*px+m[5]*py+m[9]*pz+m[13]-fade
      // Preserve side-plane flags behind the camera so a whole triangle
      // outside the viewport needn't go through the near-plane clipper.
      if(d<near){
        flag[i]=16|(sx*f< -cx*d?1:0)|(sx*f>=cx*d?2:0)|(sy*f>cy*d?4:0)|(sy*f<= -cy*d?8:0)
        continue
      }
      const q=1/d,xx=cx+sx*f*q,yy=cy-sy*f*q
      x[i]=xx;y[i]=yy;z[i]=q
      flag[i]=(xx<0?1:xx>=w?2:0)|(yy<0?4:yy>=h?8:0)
      if(grain){
        u[i]=grain[a]*q;v[i]=grain[a+1]*q
      }else if(texture){
        u[i]=(ct?px:uv[i*2])*q;v[i]=(ct?pz:uv[i*2+1])*q
      }
    }
    const constant=mesh.material.color?rgbHex(mesh.material.color):0
    const point=i=>{
      const a=i*3,X=p[a],Y=p[a+1],Z=p[a+2]
      return [m[0]*X+m[4]*Y+m[8]*Z+m[12],m[1]*X+m[5]*Y+m[9]*Z+m[13],-(m[2]*X+m[6]*Y+m[10]*Z+m[14]),ct?X:grain?grain[a]:uv?.[i*2]||0,ct?Z:grain?grain[a+1]:uv?.[i*2+1]||0]
    }
    const face=mode===FLAT&&!!colors
    const illumination=kind===1?this.sunlight(model.elements[12],model.elements[14]):1
    if(batched){
      for(const j of clippedFaces){
        const clipped=clip([point(idx[j]),point(idx[j+1]),point(idx[j+2])],near,cx,cy,f)
        const color=data.rgb?data.rgb[j/3]:face?shade(colors,normals,idx[j]*3,model.elements,kind,illumination):0
        const which=outfit?OUTFIT+1+grain[3*idx[j]+2]:grain&&grain[3*idx[j]+2]>=0?6+grain[3*idx[j]+2]:mode
        for(let i=2;i<clipped.length;i++){
          if((face||ct)&&clippedBack(clipped[0],clipped[i-1],clipped[i]))continue
          this.tri(which,color,...clipped[0],...clipped[i-1],...clipped[i])
        }
      }
      return
    }
    for(let j=0;j<l;j+=3){
      const a=idx?idx[j]:j,b=idx?idx[j+1]:j+1,c=idx?idx[j+2]:j+2
      if(flag[a]&flag[b]&flag[c])continue
      const flags=flag[a]|flag[b]|flag[c]
      if(flags&32)continue
      if(!(flags&16)){
        const area=(x[b]-x[a])*(y[c]-y[a])-(y[b]-y[a])*(x[c]-x[a])
        if(face||ct?area>=-.09:Math.abs(area)<.1)continue
        // Reject subpixel faces before lighting, haze and texture setup.
        if(Math.ceil(y[a]-.5)===Math.ceil(y[b]-.5)&&Math.ceil(y[b]-.5)===Math.ceil(y[c]-.5))continue
        if(Math.ceil(x[a]-.5)===Math.ceil(x[b]-.5)&&Math.ceil(x[b]-.5)===Math.ceil(x[c]-.5))continue
      }
      const smooth=outfit&&!this.fast
      let color=face?data.rgb?data.rgb[j/3]:shade(colors,normals,a*3,model.elements,kind,illumination,smooth?128:255):constant
      if(kind!==2&&mode===FLAT&&!smooth){
        const depth=3/(z[a]+z[b]+z[c]||1)
        color=mix(color,this.haze,Math.min(158,Math.max(0,~~((depth-2)*.87))))
      }
      const which=outfit?OUTFIT+1+grain[3*a+2]:grain&&grain[3*a+2]>=0&&z[a]+z[b]+z[c]>.1?6+grain[3*a+2]:mode
      if(flags&16){
        const clipped=clip([point(a),point(b),point(c)],near,cx,cy,f)
        for(let i=2;i<clipped.length;i++){
          if((face||ct)&&clippedBack(clipped[0],clipped[i-1],clipped[i]))continue
          this.tri(which,color,...clipped[0],...clipped[i-1],...clipped[i])
        }
      }else if(smooth){
        const cb=shade(colors,normals,b*3,model.elements,kind,illumination,128)
        const cc=shade(colors,normals,c*3,model.elements,kind,illumination,128)
        this.tri(which,color,x[a],y[a],z[a],u[a],v[a],x[b],y[b],z[b],u[b],v[b],x[c],y[c],z[c],u[c],v[c],cb,cc)
      }else this.tri(which,color,x[a],y[a],z[a],u[a],v[a],x[b],y[b],z[b],u[b],v[b],x[c],y[c],z[c],u[c],v[c])
    }
  }
  tri(mode,color, ax,ay,az,au,av, bx,by,bz,bu,bv, cx,cy,cz,cu,cv, cb=color,cc=color){
    const y0=screen(Math.min(ay,by,cy),this.h),y1=screen(Math.max(ay,by,cy),this.h)
    if(y0>=y1)return
    const dx1=bx-ax,dx2=cx-ax,dy1=by-ay,dy2=cy-ay,area=dx1*dy2-dy1*dx2
    if(Math.abs(area)<.1)return
    const inv=1/area
    const dzdx=((bz-az)*dy2-(cz-az)*dy1)*inv,dzdy=((cz-az)*dx1-(bz-az)*dx2)*inv
    const dudx=((bu-au)*dy2-(cu-au)*dy1)*inv,dudy=((cu-au)*dx1-(bu-au)*dx2)*inv
    const dvdx=((bv-av)*dy2-(cv-av)*dy1)*inv,dvdy=((cv-av)*dx1-(bv-av)*dx2)*inv
    const sx1=dx1/dy1,sx2=dx2/dy2,sx3=(cx-bx)/(cy-by)
    const w=this.w,buf=this.rgb,depth=this.depth
    const tex=mode===FIR?this.tree:mode===SCRUB?this.scrub:this.tuft,shade=this.haze,mask=this.mask,turf=this.turf
    const foliage=mode===FIR||mode===TUFT||mode===SCRUB
    const texSide=mode===FIR?1023:mode===SCRUB?511:255
    const fog=mode===FIR||mode===SCRUB?Math.min(149,~~(3.4/(az+bz+cz+0.001))):0
    for(let y=y0;y<y1;y++){
      const yCtr=y+.5,offset=yCtr-ay
      let q1,q2
      if((ay<=yCtr)!==(by<=yCtr)){
        q1=ax+offset*sx1
        q2=(ay<=yCtr)!==(cy<=yCtr)?ax+offset*sx2:bx+(yCtr-by)*sx3
      }else{
        q1=ax+offset*sx2;q2=bx+(yCtr-by)*sx3
      }
      const left=screen(Math.min(q1,q2),w),end=screen(Math.max(q1,q2),w)
      if(left>=end)continue
      const dx=left+.5-ax
      let z=az+offset*dzdy+dx*dzdx,u=au+offset*dudy+dx*dudx,v=av+offset*dvdy+dx*dvdx
      const stop=y*w+end
      let i=y*w+left
      if(mode===FLAT){
        for(;i<stop;i++,z+=dzdx)if(z>depth[i]){depth[i]=z;buf[i]=color}
      }else if(foliage){
        for(;i<stop;i++,z+=dzdx,u+=dudx,v+=dvdx){
          if(z<=depth[i])continue
          const mult=texSide/z,src=tex[((texSide-v*mult)|0)*(texSide+1)+((u*mult)|0)]
          if((src>>>24)<105)continue
          depth[i]=z;buf[i]=mix(light(src,mode===FIR?205:mode===SCRUB?192:162),shade,fog)
        }
      }else if(mode===TERRAIN){
        for(;i<stop;i++,z+=dzdx,u+=dudx,v+=dvdx){
          if(z<=depth[i])continue
          const d=1/z,x=u*d,t=v*d
          const sx=(x*86.016)&1023,sz=(t*86.016)&1023
          const index=((sz>511?1023-sz:sz)<<9)+(sx>511?1023-sx:sx)
          const texel=turf[index]
          const k=mask[(clamp((512+t*5.22)|0,0,1023)<<10)+clamp((512+x*5.22)|0,0,1023)]
          const brightness=k>>8&255,road=k&255
          let c=texel
          if(d>16)c=mix(c,0xff475b59,clamp((d-16)*5,0,212))
          if(road>10){
            const path=this.surface?mix(this.surface[8*262144+index],this.surface[7*262144+index],clamp((road-40)*1.6,0,256)):0xff526a81
            c=mix(c,path,road*.8)
          }
          c=light(c,Math.min(235,110+brightness*.45)*(this.ambient?.65+.35*(k>>16&255)/255:1))
          buf[i]=mix(c,shade,Math.min(176,Math.max(0,(d-4)*.97)));depth[i]=z
        }
      }else if(mode>=OUTFIT){
        const layer=mode-OUTFIT-1,map=layer>=0&&this.field
        const haze=clamp((3/(az+bz+cz)-2)*.87,0,158)
        const ar=color&255,ag=color>>8&255,ab=color>>16&255
        let t=dyes[layer]??0xffffffff
        let b=(dx*dy2-offset*dx2)*inv,c=(offset*dx1-dx*dy1)*inv
        for(;i<stop;i++,z+=dzdx,u+=dudx,v+=dvdx,b+=dy2*inv,c-=dy1*inv){
          if(z<=depth[i])continue
          if(map){
            const s=512/z
            t=map[layer*262144+(clamp(v*s|0,0,511)<<9)+clamp(u*s|0,0,511)]
          }
          const a=1-b-c
          const red=ar*a+(cb&255)*b+(cc&255)*c
          const green=ag*a+(cb>>8&255)*b+(cc>>8&255)*c
          const blue=ab*a+(cb>>16&255)*b+(cc>>16&255)*c
          const pixel=pack((t&255)*red/128,(t>>8&255)*green/128,(t>>16&255)*blue/128)
          buf[i]=haze?mix(pixel,shade,haze):pixel
          depth[i]=z
        }
      }else if(mode>=6){
        const strength=clamp((30-3/(az+bz+cz+.0001))*14,0,218)
        const layer=mode-6
        for(;i<stop;i++,z+=dzdx,u+=dudx,v+=dvdx){
          if(z<=depth[i])continue
          const scale=512/z,idx=((v*scale&511)<<9)+(u*scale&511)
          const t=this.surface[layer*262144+idx],l=(t&255)*54+(t>>8&255)*183+(t>>16&255)*19
          const d=((clamp(l/means[layer],55,480)-256)*strength)>>8
          buf[i]=d>0?mix(color,0xffcadce6,d>>1):light(color,256+d);depth[i]=z
        }
      }else if(mode===GLASS){
        for(;i<stop;i++,z+=dzdx)if(z>depth[i])buf[i]=mix(buf[i],color,23)
      }else if(mode===SHADOW){
        for(;i<stop;i++,z+=dzdx,u+=dudx,v+=dvdx){
          if(z<=depth[i])continue
          const xx=u/z-.5,yy=v/z-.5,t=xx*xx+yy*yy
          if(t<.25)buf[i]=light(buf[i],(117+t*550)|0)
        }
      }
    }
  }
}
export function softwareCanvas(canvas,reason){
  // A canvas which has acquired a GL context cannot subsequently provide 2D.
  // Input is attached to the stable game container, not to this canvas.
  const next=canvas.cloneNode(false)
  const renderer=new Software(next)
  canvas.replaceWith(next)
  renderer.fallbackReason=reason
  return renderer
}

export function chooseRenderer(canvas,setting,adaptive=true){
  if(setting==='cpu')return new Software(canvas)
  const forced=setting==='gpu'&&!adaptive
  const options={antialias:false,powerPreference:'high-performance',alpha:false,
    stencil:false,failIfMajorPerformanceCaveat:!forced}
  let gl,reason='WebGL 2 unavailable'
  try{
    // Inspect the actual drawing context. A separate probe can select a
    // different graphics adapter or fail when the context limit is reached.
    gl=canvas.getContext('webgl2',options)
    if(gl){
      const info=gl.getExtension('WEBGL_debug_renderer_info')
      const name=gl.getParameter(info?.UNMASKED_RENDERER_WEBGL||gl.RENDERER)||''
      if(forced||!emulated(name))return new T.WebGLRenderer({...options,canvas,context:gl})
      reason='Emulated WebGL driver'
    }
  }catch{reason='WebGL initialization failed'}
  if(gl){
    gl.getExtension('WEBGL_lose_context')?.loseContext()
    return softwareCanvas(canvas,reason)
  }
  const renderer=new Software(canvas)
  renderer.fallbackReason=reason
  return renderer
}
