// CPU renderer for systems that expose only a software WebGL driver. It uses
// the same scene meshes, camera and z-buffer semantics as the hardware path.
// Integer colours are little-endian RGBA. Depth stores reciprocal eye distance.
import * as T from 'three'
import kernel from './pixels.ts'
import vectorKernel from './pixels.ts?simd'
import {clamp,PI} from './world.js'
import {emulated} from './performance.js'
import {graphicsRecovery} from './recovery.js'
import {TerrainIndex} from './visibility.js'
import {Background} from './background.js'
import {fieldSurface,meadowGrain,streetTone} from './field-surface.js'
import {plume} from './flash.js'
import {drawTracers} from './tracers.js'
import {projectShadow} from './actor-shadows.js'
import {cableRadius} from './cables.js'
import {ROCK,LAMP,LIT_GLASS,GLASS as PANE} from './scenery.js'
import {PAINT,ILLUMINATED} from './high/paint.js'
import {scopeRadius} from './kits.js'
import {moonlight,lampGlare} from './moonlight.js'
import {fireLight,fireParticles} from './fire-raster.js'
import {applyAir} from './atmosphere.js'
import {sampleMist} from './mist.js'
import {combatLight} from './combat-raster.js'
import {Sensor,NIGHT,THERMAL,nightGain} from './vision.js'

const pack=(r,g,b)=>0xff000000|(clamp(b|0,0,255)<<16)|(clamp(g|0,0,255)<<8)|clamp(r|0,0,255)
const screen=(q,n)=>Math.min(n,Math.max(0,Math.ceil(q-.5)))
const SUN={x:.3564,y:.1892,z:-.9149}
const SILHOUETTE=-1,FLAT=0,TERRAIN=1,FIR=2,TUFT=3,SHADOW=4,GLASS=5,SCRUB=15
// 16 draws plain kit, 17..22 sample the six field textures.
const OUTFIT=16
const WATER=33
const dyes=[0xff49695c,0xff585e50,0xff4e6881,0xff5c7aa9,0xff3b524f,0xffe8e8e8]
const means=[87,157,66,106,105,100,134,109,57]
const images=new WeakMap(),sprites=new WeakMap()
function pixels(tex,size,card=false,shade=0){
  const cache=shade?sprites:images
  if(!tex?.image?.width)return null
  if(cache.has(tex))return cache.get(tex)
  if(!shade&&tex.userData?.samples?.length===size*size*4){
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
  const buffer=new Uint32Array(ctx.getImageData(0,0,size,size).data.buffer)
  if(shade){
    // Without WebAssembly, use the browser's premultiplied 2:1 resampling.
    // Bake the cutout and tint after filtering to keep thin branches.
    const levels=[buffer]
    ctx.resetTransform()
    ctx.globalCompositeOperation='copy'
    for(let n=size;n>size/32;n>>=1){
      ctx.drawImage(tmp,0,0,n,n,0,0,n/2,n/2)
      levels.push(new Uint32Array(ctx.getImageData(0,0,n/2,n/2).data.buffer))
    }
    for(const mip of levels){
      for(let i=0;i<mip.length;i++)mip[i]=(mip[i]>>>24)<109?0:light(mip[i],shade)
    }
    sprites.set(tex,levels)
    return levels
  }
  images.set(tex,buffer)
  return buffer
}
function rgbHex(n){const c=n.getHex();return pack(c>>16,(c>>8)&255,c&255)}
function mix(a,b,t){
  t=t|0
  const rb=a&0xff00ff,g=a&0xff00
  return 0xff000000|((((rb<<8)+((b&0xff00ff)-rb)*t)>>>8)&0xff00ff)|((((g<<8)+((b&0xff00)-g)*t)>>>8)&0xff00)
}
function ripple(page,x,t){
  return ((page[((Math.round(t)&511)<<9)+(Math.round(x)&511)]>>>24)-128)/60
}
function poolColor(page,image,x,t,bed,d,up,dx,dz){
  const a=ripple(page,5*x+3.1*t,8.7*t-2*x),b=ripple(page,14*x+6*t,64*t-22*x+4*a)
  const r=(b+.6*ripple(page,37*x-19*t,115*t+44*x+3*b))*Math.min(1,24/d)*clamp(bed*12,0,1)
  const dy=Math.abs(d*up),c=dy/Math.sqrt(dx*dx+dy*dy+dz*dz+.0001),spec=(1-c)**4
  const body=mix(0xff436477,0xff574e1e,256*clamp(bed/(.27+.36*c)+.042*a,0,1))
  const s=.24+Math.atan2(dx,-dz)/(2*PI)+.006*a+.009*r
  const u=Math.round((1-Math.abs(2*(s-Math.floor(s))-1))*2047)
  const v=clamp(Math.round(1813-2190*c+85*a+111*r),0,2047)
  const sky=image?.[(v<<11)+u]??0xffdfd8c8
  return mix(body,sky,clamp(37+140*spec+r*(28+32*spec),0,225)*clamp(bed*14,0,1))
}
// Let a partially covered pixel transmit the same fraction of the
// underlying heat as visible light. This matters at soft smoke edges.
function overlay(a,b,t){
  return mix(a,b,t)^(((255-(a>>>24))*(1-t/256))<<24)
}
function light(col,k){
  k=k|0
  return 0xff000000|((((col&0xff00ff)*k)>>>8)&0xff00ff)|((((col&0xff00)*k)>>>8)&0xff00)
}
// Match the filtered road profile in the non-Wasm fallback.
function roadProfile(mask,x,z){
  const u=clamp(x-.5,0,1022),v=clamp(z-.5,0,1022),i=(v|0)*1024+(u|0)
  const a=u-(u|0),b=v-(v|0)
  const top=(mask[i]&255)*(1-a)+(mask[i+1]&255)*a
  const bottom=(mask[i+1024]&255)*(1-a)+(mask[i+1025]&255)*a
  return top*(1-b)+bottom*b
}
// Each mask texel spans nearly two metres at maximum size. Blend the
// trails, shadows and rock exposure without blurring the surface texture.
function largeFieldMask(mask,x,z,street=false){
  const u=clamp(x-.5,0,1023),v=clamp(z-.5,0,1023)
  const i=Math.min(1022,u|0),j=Math.min(1022,v|0),k=i+j*1024
  const a=mask[k],b=mask[k+1],c=mask[k+1024],d=mask[k+1025]
  const s=u-i,t=v-j
  const color=mix(mix(a,b,s*256),mix(c,d,s*256),t*256)
  if(street&&(a>>>24>=254||b>>>24>=254||c>>>24>=254||d>>>24>=254))
    return (color&0xffffff)|(mask[Math.round(v)*1024+Math.round(u)]&0xff000000)
  const top=(a>>>24)*(1-s)+(b>>>24)*s,bottom=(c>>>24)*(1-s)+(d>>>24)*s
  return (color&0xffffff)|(Math.round(top*(1-t)+bottom*t)<<24)
}
function shade(colors,normals,i,m,kind,illumination=1,sun=SUN,gain=255){
  const a=normals[i],b=normals[i+1],c=normals[i+2]
  const nx=m[0]*a+m[4]*b+m[8]*c,ny=m[1]*a+m[5]*b+m[9]*c,nz=m[2]*a+m[6]*b+m[10]*c
  const l=Math.max(0,sun.x*nx+sun.y*ny+sun.z*nz)
  const sky=(kind===0?.55:kind===1?.74:.68)+ny*.19,spot=.91*l*illumination+.075
  const glint=kind===2?(5+Math.max(0,ny)*(9+18*illumination))*gain/255:0
  return pack(colors[i]*(sky*.79+spot)*gain+glint,colors[i+1]*(sky*.927+spot*.75)*gain+glint,colors[i+2]*(sky*1.13+spot*.50)*gain+glint)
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
        this.module=new WebAssembly.Module(binary)
        this.fast=new WebAssembly.Instance(this.module).exports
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
      this.background?.close();this.background=undefined
      this.cache=new WeakMap();this.lastCam='';this.terrainIndex=this.terrainTiles=null
      this.sensor=null
      // Keep the immutable panorama and photo library over mission restarts.
      this.lastImage[2]=null
      if(this.regional){this.lastImage[3]=null;this.regional=null}
      this.night=null
      this.mask=this.tuft=this.scrub=null;this.arena=this.arenaStart
      this.paint=this.paintCache=null
      this.fast?.preparePaint(0)
      this.village=this.villageCache=null
      this.fast?.prepareVillage(0,0)
    }}
    this.info={render:{calls:0,triangles:0}}
    this.missing=new Uint32Array(1024*1024);this.missing.fill(pack(97,105,65))
  }
  setSize(w,h){
    this.w=w;this.h=h;this.cx=w*.5;this.cy=h*.5
    this.sensor=null
    const canvas=this.domElement;canvas.width=w;canvas.height=h
    if(this.fast&&w<6900){
      this.rgbStart=this.fast.init(w,h)
      // Keep the mesh addresses stable across adaptive steps. Reserve the
      // second tier only above 720p, with room for aspect-ratio rounding.
      const pixels=w*h>960000?Math.max(w*h,1920*1080+4096):960000
      const limit=this.rgbStart+8*pixels
      if(!this.arenaStart||this.arenaStart<limit){
        this.arenaStart=this.arena=limit
        this.cache=new WeakMap()
      }
      this.refreshBuffers()
      this.tri=this.fast.triangle
    }else{
      this.background?.close();this.background=null;this.simd=false
      this.fast=null;this.depth=new Float32Array(w*h);this.cache=new WeakMap()
      delete this.tri
      this.output=this.ctx.createImageData(w,h)
      this.rgb=new Uint32Array(this.output.data.buffer)
    }
    this.baseColor=new Uint32Array(w*h);this.baseDepth=new Float32Array(w*h)
    this.colMap=new Int32Array(w);this.elevation=new Float32Array(w)
    this.lastCam=this.previousKey='';this.moving=this.reusedScene=false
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
  clear(vision){
    // Latch the camera mode across both halves of an asynchronous frame.
    this.vision=vision
    this.info.render.calls=0;this.info.render.triangles=0
  }
  clearDepth(){this.depth.fill(0)}
  scopeMask(){
    // Skip shading and texture fetches behind the opaque scope housing.
    // Leave two internal pixels past the edge for filtering when upscaled.
    const {w,h,cx,cy,depth,rgb}=this,r=scopeRadius(w,h)+2
    rgb.fill(0xff070805)
    for(let row=0;row<h;row++){
      const dy=row+.5-cy
      const edge=Math.floor(cx-Math.sqrt(Math.max(0,r*r-dy*dy)))
      if(edge<=0)continue
      depth.fill(64,row*w,row*w+edge)
      depth.fill(64,(row+1)*w-edge,(row+1)*w)
    }
  }
  finish(clock,gain,depth,fire){
    this.fast?.resolve(this.vision===THERMAL)
    if(this.vision){
      this.sensor??=new Sensor(this.w,this.h)
      if(this.simd)this.reserve(this.arena+this.sensor.tables.length)
      this.sensor.apply(this.rgb,this.vision,clock,gain,depth,this.simd&&this.fast,this.arena)
    }
    if(fire)fireParticles(this,fire)
    if(this.fast&&this.copyBytes)this.output.data.set(this.copyBytes)
    this.ctx.putImageData(this.output,0,0)
  }
  copyTextures(){
    if(!this.fast)return
    let offset=65536
    const maps=[this.sky,this.tree,this.regional?.color??this.mask,this.regional?.page??this.turf,this.tuft,this.surface,this.scrub]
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
    const far=this.paint&&this.arid?1/260:0
    for(let y=0;y<h;y++){
      const el=Math.atan((cy-y)/f)+pitch
      if(el<-.22){
        for(let i=y*w;i<w*h;i++)if(!depth[i])rgb[i]=0xff7a837d
        break
      }
      const base=y*w
      for(let x=0;x<w;x++){
        const i=base+x,z=depth[i]
        if(z>far)continue
        const j=Math.min(2047,Math.max(0,((.886-1.07*el*elevation[x])*2047)|0))
        const color=sky[(j<<11)+colMap[x]]
        rgb[i]=z?mix(rgb[i],color,Math.min(256,Math.round(256*(far-z)/(1/260-1/290)))):color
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
    const i=(clamp((512+z*this.maskScale)|0,0,1023)<<10)+clamp((512+x*this.maskScale)|0,0,1023)
    return .22+.78*((this.mask[i]>>>8)&255)/255
  }
  backgroundMeshes(env,draw){
    const edges=env.water?[]:null
    for(const obj of env.scenery){
      if(!obj.visible)break
      if(edges&&obj.userData.shallow){edges.push(obj);continue}
      draw(obj,FLAT,obj.geometry.index)
    }
    if(this.terrainTiles){
      for(const tile of this.terrainTiles)draw(tile,TERRAIN,tile.geometry.index)
    }else draw(env.terrain,TERRAIN,this.terrainIndex)
    // The first few centimetres of water show through to the bed. Keep
    // the same pass order on the worker and on the main thread.
    if(edges)for(const obj of edges)draw(obj,FLAT,obj.geometry.index)
    if(this.tree)draw(env.cover.pines,FIR,env.cover.pines.geometry.index)
    if(this.scrub&&env.cover.scrub)draw(env.cover.scrub,SCRUB,env.cover.scrub.geometry.index)
    if(this.tuft&&env.cover.grass.visible)for(const card of env.cover.grass.children)if(card.visible)draw(card,TUFT,card.geometry.index)
  }
  bindCloth(cloth){
    const field=cloth?.userData.ready?cloth.image.data:null
    if(field&&this.field?.buffer!==field.buffer){
      this.field=new Uint32Array(field.buffer,field.byteOffset,field.byteLength/4)
      if(this.fast){
        new Uint32Array(this.fast.memory.buffer,this.fast.fieldAddress(),this.field.length).set(this.field)
        this.fast.prepareField()
      }
    }
  }
  bindPaint(texture){
    if(!texture||this.paintCache===this.cache)return
    this.paintCache=this.cache
    this.paint=pixels(texture,1024)
    if(!this.fast)return
    // Full 1024² image and its five mip levels, before any mesh uploads.
    // A larger adaptive framebuffer invalidates the mesh arena as a unit.
    const start=this.arena,mem=this.fast.memory
    this.arena+=4*(1024**2+512**2+256**2+128**2+64**2+32**2)
    if(this.arena>mem.buffer.byteLength){
      mem.grow(Math.ceil((this.arena-mem.buffer.byteLength)/65536)+16)
      this.refreshBuffers()
    }
    new Uint32Array(mem.buffer,start,this.paint.length).set(this.paint)
    this.fast.preparePaint(start)
  }
  bindVillage(texture){
    if(!texture?.userData.ready||this.villageCache===this.cache)return
    const {width:side,data}=texture.image
    const pixels=new Uint32Array(data.buffer)
    const bytes=pixels.byteLength*(1+341/1024)
    this.village={side,pixels,bytes}
    this.villageCache=this.cache
    this.lastCam=''
    if(!this.fast)return
    const start=this.arena
    this.arena+=bytes
    this.reserve(this.arena)
    new Uint32Array(this.fast.memory.buffer,start,pixels.length).set(pixels)
    this.fast.prepareVillage(start,side)
  }
  renderScene(view,parallel=false){
    const env=view.env
    this.night=env.night
    this.parallelFrame=false
    this.sky=pixels(env.sky.material.uniforms.skyMap.value,2048)
    this.turf=pixels(env.terrain.material.uniforms.ground.value,512)||this.missing
    this.mask=pixels(env.shadows,1024)||this.missing
    this.span=env.uniforms.groundSpan.value
    this.arid=env.uniforms.aridTerrain.value
    this.generated=!!env.terrain.material.defines.GENERATED_TERRAIN
    this.maskScale=1024/this.span
    this.ambient=!!env.surface
    this.lantern=env.uniforms.lantern.value
    const raw=env.surface?.userData.ready?env.surface.image.data:null
    if(raw&&this.surface?.buffer!==raw.buffer){
      this.surface=new Uint32Array(raw.buffer,raw.byteOffset,raw.byteLength/4)
      this.lastCam=''
    }
    if(!raw)this.surface=null
    this.bindPaint(env.uniforms.paintTex?.value)
    this.bindVillage(env.uniforms.villageTex?.value)
    const settings=env.terrain.material.userData?.surface
    this.regional=settings?fieldSurface(settings,this.mask,this.turf,this.surface,this.regional,env.shadows.userData.soil):null
    this.fieldMode=this.regional?.street?2:this.regional?1:0
    this.fast?.terrainSpan(this.span,this.arid,this.generated,this.fieldMode)
    this.bindCloth(env.uniforms.fieldAtlas?.value)
    const forest=env.cover.pines,hasTrees=forest.geometry.index.count>0
    this.tree=hasTrees?pixels(forest.material.uniforms.map.value,1024,true,this.fast?0:205):null
    this.canopyReady=!hasTrees||!!this.tree
    this.tuft=pixels(env.cover.grassTex,256,true,this.fast?0:162)
    this.scrub=pixels(env.cover.scrubTex||env.cover.scrub?.material.uniforms.map.value,512,true,this.fast?0:192)
    const inv=view.camera.matrixWorldInverse
    this.eyeY=view.camera.position.y
    this.f=this.cy*view.camera.projectionMatrix.elements[5]
    this.near=.09
    this.frustum.setFromProjectionMatrix(this.vp.multiplyMatrices(view.camera.projectionMatrix,inv))
    // Scenery, terrain and cutout vertices already use world coordinates.
    // Only moving meshes need their world matrices updated here.
    if(view.beacon.visible)view.beacon.updateMatrixWorld()
    this.copyTextures()
    const sun=Math.max(0,Math.cos(-view.camera.rotation.y-.403))**4
    this.haze=this.arid?pack(181+sun*44,171+sun*13,163-sun*34):pack(119+sun*88,145+sun*22,182-sun*40)
    this.handSun=env.uniforms.handSun.value
    this.handShade=env.uniforms.handShade.value
    this.sun=sun;this.fast?.tint(this.haze)
    if(parallel&&this.simd&&this.background===undefined&&this.sky&&this.canopyReady&&this.surface&&this.tuft&&this.scrub&&this.turf!==this.missing){
      try{this.background=new Background(this)}catch{this.background=null}
    }
    const worker=parallel&&this.background?.ready?this.background:null
    const rows=worker?Math.round(this.h*worker.share):0
    // Reuse opaque terrain, trees and scenery while only actors move.
    const cam=view.camera
    // Keep cached scenery within a fraction of a pixel of the live
    // reticle. A fixed angular tolerance hides breathing at high power.
    const precision=Math.max(1300,this.f*4)
    // With free aim the scope moves across a stationary backdrop. Keep
    // that whole image so a cached frame never exposes a masked edge.
    const mask=view.scoped&&!(view.aimLimit??view.settings?.aimDeadzone)
    const key=[cam.position.x,cam.position.y,cam.position.z,cam.rotation.x,cam.rotation.y,cam.rotation.z,this.f,env.cover.grass.visible?1:0,mask?1:0].map((n,i)=>Math.round(n*(i<3?140:i<6?precision:1300))).join('/')
    // While moving continuously, fill opaque hands and rifle first. Their
    // depth rejects the scenery, grass and actors they cover. A still camera
    // instead caches a complete backdrop, independent of weapon animation.
    const moving=!!this.previousKey&&this.previousKey!==key
    const early=view.gun.visible&&this.moving&&moving&&this.lastCam!==key
    this.moving=moving;this.previousKey=key
    this.reusedScene=this.lastCam===key
    if(this.reusedScene){
      // Upload the starting view while the player is still. This result
      // only warms the worker, it never replaces a newer camera view.
      if(rows&&!worker.primed)worker.submit(this,view,rows)
      this.rgb.set(this.baseColor);this.depth.set(this.baseDepth)
    }else{
      this.depth.fill(0)
      if(mask)this.scopeMask()
      if(!this.sky)this.skybox(view.camera)
      if(env.terrain.children.length){
        // Avoid uploading and transforming the entire field on every turn.
        const list=this.terrainTiles??=[]
        list.length=0
        if(env.blockers.intersectsBox(env.terrain.geometry.boundingBox))list.push(env.terrain)
        for(const tile of env.terrain.children)if(env.blockers.intersectsBox(tile.geometry.boundingBox))list.push(tile)
      }else{
        const terrain=this.terrainIndex??=new TerrainIndex(env.terrain.geometry)
        terrain.update(env.blockers)
      }
      const task=rows&&worker.submit(this,view,rows)
      const start=task&&performance.now()
      if(early)this.opaqueWeapon(view)
      if(task){this.split=rows;this.fast.rows(rows,this.h)}
      this.backgroundMeshes(env,(obj,mode,index)=>{
        const cached=task&&this.cache.get(obj.geometry)
        if(cached?.workerOnly){
          // Count each actual submission once, including worker draws.
          const length=Math.min(index.count,obj.geometry.drawRange.count)
          if(length){this.info.render.calls++;this.info.render.triangles+=length/3}
          return
        }
        const local=task&&!cached?.start
        if(local){this.split=0;this.fast.rows(0,this.h)}
        this.raster(obj,inv,mode,0,obj.matrixWorld,index)
        if(local){this.split=rows;this.fast.rows(rows,this.h)}
      })
      if(this.sky)this.skybox(view.camera)
      if(task){
        this.split=0;this.fast.rows(0,this.h)
        // During a turn the actors can draw into the foreground depth
        // buffer now. A still view needs a clean backdrop for later reuse.
        if(early)this.actors(view)
        worker.draw=performance.now()-start
        const frame=view.frame,buffer=this.output,sim=view.sim
        return task.then(packet=>{
          if(view.frame!==frame||view.sim!==sim||view.env!==env||this.output!==buffer)return
          if(!packet){
            this.clear(this.vision);this.lastCam=''
            return this.renderScene(view,false)
          }
          this.mergeBackdrop(packet,rows)
          this.parallelFrame=true
          return this.foreground(view,early,key,worker)
        })
      }
    }
    return this.foreground(view,early,key,worker)
  }
  reserve(need){
    const {memory}=this.fast
    if(need>memory.buffer.byteLength){
      memory.grow(Math.ceil((need-memory.buffer.byteLength)/65536)+16)
      this.refreshBuffers()
    }
  }
  mergeBackdrop(packet,rows){
    // The worker returns colours followed by depths. Only the part from
    // the first locally drawn pixel needs a scratch copy and a depth test.
    const count=this.w*rows,first=this.fast.cleanPrefix(count)
    if(first){
      this.rgb.set(packet.subarray(0,first))
      this.depth.set(new Float32Array(packet.buffer,packet.byteOffset+count*4,first))
      if(first===count)return
    }
    this.reserve(this.arena+8*count)
    const temp=new Uint32Array(this.fast.memory.buffer,this.arena,2*count)
    if(first){
      temp.set(packet.subarray(first,count),first)
      temp.set(packet.subarray(count+first,2*count),count+first)
    }else temp.set(packet.subarray(0,2*count))
    this.fast.composite(this.arena,count,first)
  }
  actors(view){
    const inv=view.camera.matrixWorldInverse
    const flashes=this.flashes??=[]
    flashes.length=0
    for(const p of view.people){
      if(!p.root.visible||this.hidden(p.root,inv))continue
      p.root.updateMatrixWorld()
      p.root.traverseVisible(mesh=>{
        if(!mesh.isMesh||!this.frustum.intersectsObject(mesh))return
        if(mesh===p.muzzle)flashes.push(mesh)
        else this.raster(mesh,inv,FLAT,1)
      })
    }
    for(const {mesh} of view.inferno.marks.layers){
      for(let i=0;i<mesh.count;i++){
        mesh.getMatrixAt(i,this.matrix)
        this.raster(mesh,inv,FLAT,1,this.matrix)
      }
    }
    const {solids}=view.effects
    if(solids.visible){
      solids.updateMatrixWorld()
      for(const part of solids.children)if(part.visible&&this.frustum.intersectsObject(part))this.raster(part,inv,FLAT,1)
    }
  }
  foreground(view,early,key,worker){
    // A cache hit has already restored the clean backdrop. Claim the
    // rifle's depth before drawing the squad, leaving the lens for last.
    if(this.reusedScene&&view.gun.visible){
      this.opaqueWeapon(view)
      early=true
    }
    if(!early&&!this.reusedScene){
      this.baseColor.set(this.rgb);this.baseDepth.set(this.depth)
      if(this.canopyReady&&this.sky&&this.turf!==this.missing)this.lastCam=key
    }
    if(!early||!this.parallelFrame)this.actors(view)
    const inv=view.camera.matrixWorldInverse
    // Blend partially covered wires over the complete opaque scene,
    // including any character visible behind the wire.
    if(view.env.wires)this.cables(view.env.wires.geometry,inv)
    for(const a of view.people){
      if(a.shadowSlot<0)continue
      view.shadows.getMatrixAt(a.shadowSlot,this.matrix)
      if(this.fast&&view.quality!=='low'&&a.root.visible&&a.level<2){
        const p=a.root.position,range2=view.camera.position.distanceToSquared(p)
        const grid=this.receiver??=new T.Mesh(new T.PlaneGeometry(1,1,2,5))
        if(range2<81&&projectShadow(this.fast,a,this.matrix,this.sunlight(p.x,p.z),grid,range2)){
          this.raster(grid,inv,SILHOUETTE,0)
          continue
        }
      }
      this.raster(view.shadows,inv,SHADOW,0,this.matrix)
    }
    for(let i=0;i<view.contacts.count;i++){
      view.contacts.getMatrixAt(i,this.matrix)
      this.raster(view.contacts,inv,SHADOW,0,this.matrix)
    }
    const beacon=view.beacon.children[0]
    if(view.beacon.visible&&beacon.visible&&this.frustum.intersectsObject(beacon))this.raster(beacon,inv,FLAT,0)
    const {cloud}=view.effects
    if(cloud.visible)this.billboards(cloud.geometry,inv)
    const {traces}=view.effects
    if(traces.visible)drawTracers(this,traces.geometry)
    // Add gas only after the parallel scenery depth has been combined.
    for(const mesh of this.flashes)this.flash(mesh,inv)
    if(view.gun.visible){
      // Use the separate hand depth range even on the first still frame.
      // Thermal, local lighting and fog need the remaining world depths.
      if(!early&&(this.night||view.env.fire||view.env.combatLights?.active||view.env.air?.density||view.env.grade||this.vision===THERMAL)){this.opaqueWeapon(view);early=true}
      if(!early)this.clearDepth()
      this.weapon(view,early?'overlay':'full')
    }
    return this.finishScene(view,worker)
  }
  lightRows({camera,env:{fire}},first,last){
    if(first||last!==this.h)this.fast.rows(first,last)
    try{
      if(this.night)moonlight(this,camera,this.night)
      if(fire?.field)fireLight(this,camera,fire)
    }finally{
      if(first||last!==this.h)this.fast.rows(0,this.h)
    }
  }
  finishScene(view,worker){
    const {env,frame,sim}=view,{air,fire}=env
    fire?.prepare(view.camera,this.w,this.h,view.clock,air,this.vision,sim?.wind)
    if(this.vision!==THERMAL&&(this.night||fire?.field)){
      // Light the complete foreground at the same resolution on both
      // cores. Wait to filter across the join until all rows are ready.
      const rows=this.h>>1
      const job=rows&&worker?.light(this,view.camera,this.night,fire,rows)
      this.lightRows(view,job?rows:0,this.h)
      if(job){
        const buffer=this.output
        return job.then(packet=>{
          if(view.frame!==frame||view.sim!==sim||view.env!==env||this.output!==buffer)return
          if(packet)this.rgb.set(packet.subarray(0,rows*this.w))
          else this.lightRows(view,0,rows)
          this.presentScene(view)
        })
      }
    }
    this.presentScene(view)
  }
  // Cache the immutable colour table alongside the scene. A resize that
  // relocates the mesh arena invalidates both through the same WeakMap.
  gradeAddress(grade){
    let address=this.cache.get(grade)
    if(address)return address
    address=this.arena
    this.arena+=grade.atlas.byteLength
    this.reserve(this.arena)
    new Uint8Array(this.fast.memory.buffer,address,grade.atlas.byteLength).set(grade.atlas)
    this.cache.set(grade,address)
    return address
  }
  presentScene(view){
    const {air,fire}=view.env
    if(this.vision!==THERMAL){
      if(view.env.combatLights?.active)combatLight(this,view.camera,view.env.combatLights)
      const grade=!this.vision&&view.env.grade
      if(air||grade)applyAir(this,air,sampleMist(view.env,view.camera,view.clock,view.sim?.wind),grade)
      if(this.night)lampGlare(this,view.camera,this.night,air)
    }
    this.finish(view.clock,this.vision===NIGHT?nightGain(view.env.uniforms,this.night):1,this.depth,fire)
  }
  billboards(geometry,inv){
    const {w,h,f,cx,cy,rgb,depth}=this,m=inv.elements
    const p=geometry.attributes.centerSize.array,c=geometry.attributes.tone.array
    this.info.render.calls++;this.info.render.triangles+=2*geometry.instanceCount
    for(let i=0;i<4*geometry.instanceCount;i+=4){
      const x=p[i],y=p[i+1],z=p[i+2]
      const d=-(x*m[2]+y*m[6]+z*m[10]+m[14])
      if(d<this.near)continue
      const q=1/d,r=f*q*p[i+3]
      const u=cx+f*q*(x*m[0]+y*m[4]+z*m[8]+m[12])
      const v=cy-f*q*(x*m[1]+y*m[5]+z*m[9]+m[13])
      const x0=screen(u-r,w),x1=screen(u+r,w),y0=screen(v-r,h),y1=screen(v+r,h)
      if(x0>=x1||y0>=y1)continue
      const color=pack(c[i]*255,c[i+1]*255,c[i+2]*255),opacity=c[i+3]*256,scale=1/r
      for(let row=y0;row<y1;row++){
        const edge=1-((row+.5-v)*scale)**2
        for(let col=x0,at=row*w+x0;col<x1;col++,at++){
          if(depth[at]>=q)continue
          const weight=edge-((col+.5-u)*scale)**2
          if(weight>0)rgb[at]=overlay(rgb[at],color,weight*weight*opacity)
        }
      }
    }
  }
  // Scan along the major axis of each span and blend the length covered
  // in the other axis.
  cables(geometry,inv){
    const {w,h,cx,cy,f,near,rgb,depth}=this
    const p=geometry.attributes.position,indices=geometry.index.array
    const a=cableA,b=cableB
    for(let j=0;j<indices.length;j+=6){
      a.fromBufferAttribute(p,indices[j]).applyMatrix4(inv)
      b.fromBufferAttribute(p,indices[j+2]).applyMatrix4(inv)
      if(a.z>=-near&&b.z>=-near)continue
      if(a.z> -near)a.lerp(b,(-near-a.z)/(b.z-a.z))
      if(b.z> -near)b.lerp(a,(-near-b.z)/(a.z-b.z))
      const q=-1/a.z,t=-1/b.z
      const x=cx+a.x*f*q,y=cy-a.y*f*q,dx=cx+b.x*f*t-x,dy=cy-b.y*f*t-y
      const steep=Math.abs(dy)>Math.abs(dx)
      const u=steep?y:x,v=steep?x:y,du=steep?dy:dx,dv=steep?dx:dy
      const start=screen(Math.min(u,u+du),steep?h:w),end=screen(Math.max(u,u+du),steep?h:w)
      if(start>=end)continue
      const slope=dv/du,radius=cableRadius*f*Math.sqrt(1+slope*slope)
      const color=mix(0xff272725,this.haze,Math.min(158,1.74/(q+t)))
      for(let k=start;k<end;k++){
        const d=k+.5-u,center=v+d*slope,z=q+(t-q)*d/du
        const left=center-radius*z,right=center+radius*z
        const stop=Math.min(steep?w:h,Math.ceil(right))
        for(let i=Math.max(0,Math.floor(left));i<stop;i++){
          const addr=steep?k*w+i:i*w+k
          if(z<=depth[addr])continue
          const coverage=Math.min(i+1,right)-Math.max(i,left)
          rgb[addr]=overlay(rgb[addr],color,coverage*256)
          if(coverage===1)depth[addr]=z
        }
      }
    }
  }
  opaqueWeapon(view){
    const f=this.f,near=this.near
    this.weapon(view,'opaque')
    this.f=f;this.near=near
  }
  weapon(view,pass){
    const inv=view.handcam.matrixWorldInverse
    this.handDetail=view.quality==='high'||view.env?.assetQuality==='high'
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
      const camera=pass==='full'?inv:this.handView
      if(mesh===view.gun.userData.red)this.sightDot(mesh,camera)
      else if(mesh===view.gun.userData.flare)this.flash(mesh,camera)
      else this.raster(mesh,camera,mesh===view.gun.userData.optics||mesh===view.gun.userData.rearLens?GLASS:FLAT,2)
    })
    if(pass!=='opaque'&&this.handDetail)this.fast?.handFinish(this.f,pass==='overlay')
  }
  flash(mesh,inv){
    const {f,cx,cy,w,h,depth,rgb}=this
    const m=this.mv.multiplyMatrices(inv,mesh.matrixWorld).elements
    const size=f*Math.hypot(m[0],m[1],m[2])
    for(const [x,y,z,r,red,green,blue] of plume){
      const d=-(x*m[2]+y*m[6]+z*m[10]+m[14])
      if(d<this.near)continue
      const q=1/d,rx=cx+f*q*(x*m[0]+y*m[4]+z*m[8]+m[12])
      const ry=cy-f*q*(x*m[1]+y*m[5]+z*m[9]+m[13])
      const radius=r*size*q
      const a=Math.max(0,Math.floor(rx-radius)),b=Math.min(w,Math.ceil(rx+radius))
      const stop=Math.min(h,Math.ceil(ry+radius))
      for(let j=Math.max(0,Math.floor(ry-radius));j<stop;j++){
        const v=(j+.5-ry)/radius
        for(let i=a;i<b;i++){
          const k=j*w+i
          if(depth[k]>=q)continue
          const u=(i+.5-rx)/radius,t=1-u*u-v*v
          if(t<=0)continue
          const gain=255*t*t*t,c=rgb[k]
          rgb[k]=pack((c&255)+red*gain,(c>>8&255)+green*gain,(c>>16&255)+blue*gain)
        }
      }
    }
  }
  // The centre of the emitter always lies on the firing ray. Its triangle
  // fan can lose the centre row at odd resolutions. Evaluate the same core
  // and halo as the WebGL emitter over just the few pixels the dot covers.
  sightDot(mesh,inv){
    const {w,h,f,depth,rgb}=this
    // Bodycam and free aim can move the firing ray off screen centre.
    // Project the emitter through the hand camera, just like the lens.
    const m=this.mv.multiplyMatrices(inv,mesh.matrixWorld).elements
    const z=-1/m[14],cx=this.cx+f*m[12]*z,cy=this.cy-f*m[13]*z
    const radius=Math.max(2.25,mesh.geometry.parameters.radius*f*z*inv.elements[15])
    for(let y=Math.max(0,Math.floor(cy-radius));y<Math.min(h,cy+radius);y++){
      for(let x=Math.max(0,Math.floor(cx-radius));x<Math.min(w,cx+radius);x++){
        const i=y*w+x
        if(z<=depth[i])continue
        const dx=x+.5-cx,dy=y+.5-cy,r=Math.sqrt(dx*dx+dy*dy)/radius
        if(r>=1)continue
        const a=1-T.MathUtils.smoothstep(r,.37,.57)
        const halo=.45*(1-T.MathUtils.smoothstep(r,.17,1))
        rgb[i]=mix(rgb[i],pack(255,22+71*a,7+20*a),Math.min(1,a+halo)*256)
      }
    }
  }
  batch(data,mode,kind,attrs,index,l,m,model){
    const n=attrs.position.count,mem=this.fast.memory
    const hasUV=mode===FIR||mode===TUFT||mode===SCRUB
    const start=data.start||this.arena
    const indices=start+n*(hasUV?20:12),colors=indices+index.array.length*4
    const grain=attrs.grain?.array,grainStart=colors+(kind?n*24:data.rgb?.byteLength||0)
    const lighting=grainStart+(grain?.byteLength||0)
    // Field lighting and first-person surface parameters are exclusive.
    // Keep the buffer layout stable when changing quality mid-mission.
    const alloy=kind===2&&attrs.surface?.array
    const heat=attrs.bodyHeat?.array
    const heatStart=lighting+(data.stops?.byteLength||alloy?.byteLength||0)
    const end=heatStart+(heat?(n+3)&~3:0)
    const scratch=Math.max(this.arena,end),need=scratch+n*24+l/3*4
    if(need>mem.buffer.byteLength){
      mem.grow(Math.ceil((need-mem.buffer.byteLength)/65536)+32)
      this.refreshBuffers()
    }
    if(!data.start){
      if(data.rgb)new Int32Array(mem.buffer,colors,l/3).set(data.rgb)
      if(grain)new Float32Array(mem.buffer,grainStart,grain.length).set(grain)
      if(data.stops)new Uint32Array(mem.buffer,lighting,data.stops.length).set(data.stops)
      if(alloy)new Float32Array(mem.buffer,lighting,alloy.length).set(alloy)
      if(heat)new Uint8Array(mem.buffer,heatStart,n).set(heat)
      if(kind)new Float32Array(mem.buffer,colors,n*3).set(attrs.color.array)
      this.arena=end;data.start=start
      data.end=end;data.indices=indices
      data.grain=grain?grainStart:0;data.lighting=data.stops?lighting:0
    }
    // Reordered foliage keeps the hidden cards for a later shadow bake.
    // Only the visible prefix is needed by either rasterizer this frame.
    if(data.indexVersion!==index.version||data.indexCount<l){
      new Uint32Array(mem.buffer,indices,l).set(l===index.array.length?index.array:index.array.subarray(0,l))
      data.indexVersion=index.version;data.indexCount=l
    }
    if(data.revision!==attrs.position.version){
      new Float32Array(mem.buffer,start,n*3).set(attrs.position.array)
      if(hasUV)new Float32Array(mem.buffer,start+n*12,n*2).set(attrs.uv.array)
      if(kind)new Float32Array(mem.buffer,colors+n*12,n*3).set(attrs.normal.array)
      data.revision=attrs.position.version
    }
    if(!m)return null // Staging a new background batch for the worker.
    this.matrices.set(m)
    if(kind){
      this.matrices.set(model.elements,16)
      // Spare components in the affine matrix carry the light direction
      // in the same space as the normals. The weapon has its own camera.
      const sun=kind===2?this.handSun:SUN
      this.matrices[19]=sun.x;this.matrices[23]=sun.y;this.matrices[27]=sun.z
      this.matrices[31]=kind===1?this.sunlight(model.elements[12],model.elements[14]):this.handShade
    }
    const count=this.fast.batch(mode,kind,start,n,l,scratch,this.near,this.f,grain?grainStart:0,
      data.stops||alloy&&this.handDetail?lighting:0,heat&&this.vision===THERMAL?heatStart:0)
    return count?new Int32Array(mem.buffer,scratch+n*24,count):null
  }
  raster(mesh,inv,mode,kind,model=mesh.matrixWorld,index=mesh.geometry.index){
    const g=mesh.geometry,attributes=g.attributes,p=attributes.position.array,idx=index?.array,colors=attributes.color?.array,normals=attributes.normal?.array
    const n=p.length/3,l=Math.min(index?.count??n,g.drawRange.count)
    if(!l)return
    // A null view matrix stages geometry without drawing or counting it.
    const m=inv&&this.mv.multiplyMatrices(inv,model).elements
    const ct=mode===TERRAIN,texture=mode!==FLAT
    const uv=attributes.uv?.array,grain=(kind||this.surface||mesh.userData.water)&&attributes.grain?.array
    const outfit=kind&&grain
    const heat=this.vision===THERMAL&&attributes.bodyHeat?.array
    const w=this.w,h=this.h,cx=this.cx,cy=this.cy,f=this.f,near=this.near
    if(inv){
      this.info.render.calls++
      this.info.render.triangles+=l/3
    }
    const batched=this.fast&&((mode>=FLAT&&mode<=TUFT)||mode===SCRUB)&&idx&&(mode!==FLAT||colors)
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
          if(layer===ILLUMINATED){
            // Same window marker as the original lit panes. Sample the
            // artwork first, then restore transmission outside thermal.
            if(this.night){data.rgb[j/3]=0xfda4a7aa;continue}
            c=mix(c,0xffffffff,214)
          }
          if((layer===LAMP||layer===LIT_GLASS)&&this.night){
            // The same static cache feeds thermal, which sees the cooler
            // pane. Restore its visible transmission only in moonlight().
            const pane=layer===LIT_GLASS,k=pane?2/3:1
            data.rgb[j/3]=pack(colors[i]*283*k,colors[i+1]*278*k,colors[i+2]*271*k)^(pane?0x02000000:0x01000000)
            continue
          }
          if(layer===LAMP)c=mix(c,0xff82cbff,175)
          if(layer===PANE)c=mix(c,0xff62544a,74)
          // Bake the chapel lantern into the cached colour of nearby trim.
          // A broad wall must not light up from one corner touching the lamp.
          if(idx&&layer!==LAMP&&Math.abs(p[i]-this.lantern.x)<3){
            const a=idx[j+1]*3,b=idx[j+2]*3
            const x=this.lantern.x-(p[i]+p[a]+p[b])/3
            const y=this.lantern.y-(p[i+1]+p[a+1]+p[b+1])/3
            const z=this.lantern.z-(p[i+2]+p[a+2]+p[b+2])/3
            const d=x*x+y*y+z*z
            if(d<4){
              const facing=Math.max(0,x*normals[i]+y*normals[i+1]+z*normals[i+2])
              c=mix(c,0xff63adff,Math.min(117,57*(.25+facing)*(1-d*.25)/(.32+d)))
            }
          }
          // Keep the face average for distant rocks. For curved faces also
          // pack three corner brightnesses to shade the close texture.
          if(layer===ROCK&&idx){
            const v=idx[j+1]*3,w=idx[j+2]*3
            const b=shade(colors,normals,v,model.elements,0,.54+.46*this.sunlight(p[v],p[v+2]))
            const d=shade(colors,normals,w,model.elements,0,.54+.46*this.sunlight(p[w],p[w+2]))
            if(batched&&(normals[i]!==normals[v]||normals[i+1]!==normals[v+1]||normals[i+2]!==normals[v+2])){
              data.stops??=new Uint32Array(l/3)
              data.stops[j/3]=(c>>8&255)|(b&0xff00)|((d&0xff00)<<8)
            }
            c=mix(mix(b,d,128),c,85)
          }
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
    const clippedFaces=batched?this.batch(data,mode,kind,attributes,index,l,m,model):null
    if(!inv||batched&&!clippedFaces)return
    const {x,y,z,u,v,flag}=data
    const active=mode===TUFT?Math.min(n,l/6*4):n
    const meadow=mode===TUFT&&this.fieldMode,zoom=meadow?Math.max(1,f/h):1
    let fadeAt=18,endAt=28
    if(!batched)for(let i=0,a=0;i<active;i++,a+=3){
      const px=p[a],py=p[a+1],pz=p[a+2]
      const d=-(m[2]*px+m[6]*py+m[10]*pz+m[14])
      if(meadow&&!(i&3)){
        const size=p[a+7]-p[a+4]
        fadeAt=clamp(size*zoom*(i&4?13:24),5,18)
        endAt=Math.min(28,fadeAt+1.8+size*10)
      }
      if(mode===TUFT&&d>endAt){flag[i]=32;continue}
      const fade=mode===TUFT?Math.max(0,d-fadeAt)*(meadow?.1:.068):0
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
    const illumination=kind===1?this.sunlight(model.elements[12],model.elements[14]):this.handShade
    const sun=kind===2?this.handSun:SUN
    if(batched){
      if(this.split)this.fast.rows(0,this.h)
      for(const j of clippedFaces){
        const clipped=clip([point(idx[j]),point(idx[j+1]),point(idx[j+2])],near,cx,cy,f)
        const corner=idx[j]*3
        const color=mode===TUFT?this.fast.tuftShade(p[corner],p[corner+2])
          :data.rgb?data.rgb[j/3]:face?shade(colors,normals,corner,model.elements,kind,illumination,sun):0
        const which=outfit?OUTFIT+1+grain[3*idx[j]+2]:grain&&grain[3*idx[j]+2]>=0?6+grain[3*idx[j]+2]:mode
        for(let i=2;i<clipped.length;i++){
          if((face||ct)&&clippedBack(clipped[0],clipped[i-1],clipped[i]))continue
          this.tri(which,heat?color^(heat[idx[j]]<<24):color,...clipped[0],...clipped[i-1],...clipped[i])
        }
      }
      if(this.split)this.fast.rows(this.split,this.h)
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
      let color=face?data.rgb?data.rgb[j/3]:shade(colors,normals,a*3,model.elements,kind,illumination,sun,smooth?128:255):constant
      if(kind!==2&&mode===FLAT&&!smooth&&(color>>>24)===255){
        const depth=3/(z[a]+z[b]+z[c]||1)
        const fog=Math.min(158,Math.max(0,~~((depth-2)*.87)))
        color=mix(color,this.haze,fog)
        if(heat)color^=heat[a]*(1-fog/512)<<24
      }else if(heat)color^=heat[a]<<24
      const which=outfit?OUTFIT+1+grain[3*a+2]:grain&&grain[3*a+2]>=0&&(grain[3*a+2]>=PAINT||z[a]+z[b]+z[c]>(this.paint?.057:.1))?6+grain[3*a+2]:mode
      if(flags&16){
        const clipped=clip([point(a),point(b),point(c)],near,cx,cy,f)
        for(let i=2;i<clipped.length;i++){
          if((face||ct)&&clippedBack(clipped[0],clipped[i-1],clipped[i]))continue
          this.tri(which,color,...clipped[0],...clipped[i-1],...clipped[i])
        }
      }else if(smooth){
        const cb=shade(colors,normals,b*3,model.elements,kind,illumination,sun,128)
        const cc=shade(colors,normals,c*3,model.elements,kind,illumination,sun,128)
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
    const shade=this.haze,mask=this.mask,turf=this.turf
    const foliage=mode===FIR||mode===TUFT||mode===SCRUB
    let tex,texSide
    if(foliage){
      const density=this.f*az*(mode===FIR?2.5:mode===SCRUB?.8:1.14)
      const level=density>100?0:density>50?1:density>25?2:density>12.5?3:density>6.25?4:5
      tex=(mode===FIR?this.tree:mode===SCRUB?this.scrub:this.tuft)[level]
      texSide=((mode===FIR?1024:mode===SCRUB?512:256)>>level)-1
    }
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
      let z=az+offset*dzdy+dx*dzdx
      const stop=y*w+end
      let i=y*w+left
      if(mode===FLAT){
        for(;i<stop;i++,z+=dzdx)if(z>depth[i]){depth[i]=z;buf[i]=color}
        continue
      }
      let u=au+offset*dudy+dx*dudx,v=av+offset*dvdy+dx*dvdx
      if(foliage){
        for(;i<stop;i++,z+=dzdx,u+=dudx,v+=dvdx){
          if(z<=depth[i])continue
          const mult=texSide/z,src=tex[((texSide-v*mult)|0)*(texSide+1)+((u*mult)|0)]
          if(!src)continue
          depth[i]=z;buf[i]=fog?mix(src,shade,fog):src
        }
      }else if(mode===TERRAIN){
        const wide=this.generated&&this.span>260||this.paint
        const region=this.regional
        for(;i<stop;i++,z+=dzdx,u+=dudx,v+=dvdx){
          if(z<=depth[i])continue
          const d=1/z,x=u*d,t=v*d
          if(region){
            const k=largeFieldMask(region.color,512+x*this.maskScale,512+t*this.maskScale,region.street)
            const code=k>>>24,scale=region.street?80:167.18368
            const tx=Math.round(x*scale),tz=Math.round(t*scale)
            const grain=region.street&&code>=80&&code<254?region.page[((tz&511)<<9)+(tx&511)]:
              meadowGrain(region.page,tx,tz,region.street,!!this.paint),base=grain&255
            const g=region.street?streetTone(code,grain):base+((grain>>16&255)-base)*code/256
            let c=light(k,2*g)
            if(code===255&&this.surface){
              const m=this.mv.elements
              const up=((i-y*w+.5-this.cx)*m[4]+(this.cy-yCtr)*m[5])/this.f-m[6]
              const h=this.eyeY+d*up
              const east=(((140*h-26*x+16*t)&511)<<9)+((145*x+31*h+50*t)&511)
              const north=(((72*h+21*x+34*t)&511)<<9)+((106*t+24*h-42*x)&511)
              c=mix(c,mix(this.surface[262144+east],this.surface[262144+north],128),125)
            }
            buf[i]=mix(c,shade,Math.min(176,Math.max(0,(d-4)*.97)));depth[i]=z
            continue
          }
          const sx=(x*86.016)&1023,sz=(t*86.016)&1023
          const index=((sz>511?1023-sz:sz)<<9)+(sx>511?1023-sx:sx)
          const texel=turf[index]
          const mx=512+x*this.maskScale,mz=512+t*this.maskScale
          const k=wide?largeFieldMask(mask,mx,mz):mask[(clamp(mz|0,0,1023)<<10)+clamp(mx|0,0,1023)]
          let brightness=110+(k>>8&255)*.45,road=k&255
          if(this.arid&&road){
            const profile=roadProfile(mask,mx,mz)
            const offset=Math.abs(profile-187)
            brightness*=1-clamp((26-offset)*.008,0,.17)
            road=clamp((profile-52)*3,0,255)
          }
          let c=texel
          if(d>16)c=mix(c,this.arid?0xff6897ba:0xff475b59,clamp((d-16)*5,0,212))
          if(road>10){
            const path=this.surface?mix(this.surface[8*262144+index],this.surface[7*262144+index],clamp((road-40)*1.6,0,256)):0xff526a81
            c=mix(c,path,road*.8)
          }
          const cliff=255-(k>>>24)
          if(cliff){
            const m=this.mv.elements
            const up=((i-y*w+.5-this.cx)*m[4]+(this.cy-yCtr)*m[5])/this.f-m[6]
            const bed=(this.eyeY+d*up+.074*x-.045*t)*155
            const east=((bed&511)<<9)+((x*146)&511)
            const north=(((bed+x*20.48)&511)<<9)+((t*133)&511)
            const rock=this.surface?mix(this.surface[262144+east],this.surface[262144+north],128):0xff808790
            c=mix(c,rock,cliff*2)
          }
          c=light(c,brightness*(this.ambient?.65+.35*(k>>16&255)/255:1))
          buf[i]=mix(c,shade,Math.min(176,Math.max(0,(d-4)*.97)));depth[i]=z
        }
      }else if(mode===WATER){
        const m=this.mv.elements,ox=-(m[0]*m[12]+m[1]*m[13]+m[2]*m[14])
        const oz=-(m[8]*m[12]+m[9]*m[13]+m[10]*m[14])
        for(;i<stop;i++,z+=dzdx,u+=dudx,v+=dvdx){
          if(z<=depth[i])continue
          const d=1/z,px=i-y*w+.5-this.cx,py=this.cy-yCtr
          const x=ox+d*((px*m[0]+py*m[1])/this.f-m[2]),up=(px*m[4]+py*m[5])/this.f-m[6]
          const bed=u*d,wet=clamp(bed*5,0,1)
          const water=mix(poolColor(this.regional.page,this.sky,x,v*d,bed,d,up,x-ox,v*d-oz),shade,clamp((d-3)*.96,0,168))
          buf[i]=wet<1&&depth[i]?mix(buf[i],water,256*wet*wet*(3-2*wet)):water
          depth[i]=z
        }
      }else if(mode>=24){
        if(!this.village)continue
        const {pixels,side}=this.village,base=(mode-24)*side*side
        for(;i<stop;i++,z+=dzdx,u+=dudx,v+=dvdx){
          if(z<=depth[i])continue
          const k=side/z,mask=side-1
          const t=pixels[base+(Math.floor(v*k)&mask)*side+(Math.floor(u*k)&mask)]
          buf[i]=pack((t&255)*(color&255)/229,(t>>8&255)*(color>>8&255)/229,(t>>16&255)*(color>>16&255)/229)
          depth[i]=z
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
          const heat=(255-(color>>>24))*(1-haze/512)
          buf[i]=(haze?mix(pixel,shade,haze):pixel)^(heat<<24)
          depth[i]=z
        }
      }else if((mode===6+PAINT||mode===6+ILLUMINATED)&&this.paint){
        const marker=color>>>24===253?0x02000000:0
        for(;i<stop;i++,z+=dzdx,u+=dudx,v+=dvdx){
          if(z<=depth[i])continue
          const k=1024/z,t=this.paint[(v*k&1023)*1024+(u*k&1023)]
          buf[i]=pack((t&255)*(color&255)/229,(t>>8&255)*(color>>8&255)/229,(t>>16&255)*(color>>16&255)/229)^marker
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
        for(;i<stop;i++,z+=dzdx,u+=dudx,v+=dvdx){
          if(z<=depth[i])continue
          const x=2*u/z-1,y=2*v/z-1
          const rim=Math.max(0,x*x+y*y-.38)
          const band=Math.max(0,1-Math.abs(y-.26*x-.48)*2.7)
          const glass=mix(buf[i],mix(0xff281b0c,0xffa89556,255*v/z),11+Math.min(68,rim*62+band*27))
          buf[i]=(glass&0xffffff)|(buf[i]&0xff000000)
        }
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
const cableA=new T.Vector3(),cableB=new T.Vector3()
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
  graphicsRecovery.begin()
  if(graphicsRecovery.reason){
    const renderer=new Software(canvas)
    renderer.fallbackReason=graphicsRecovery.reason
    return renderer
  }
  const forced=setting==='gpu'&&!adaptive
  const options={antialias:false,powerPreference:'high-performance',alpha:false,
    stencil:false,failIfMajorPerformanceCaveat:!forced}
  let gl,driver,reason='WebGL 2 unavailable'
  try{
    // Inspect the actual drawing context. A separate probe can select a
    // different graphics adapter or fail when the context limit is reached.
    gl=canvas.getContext('webgl2',options)
    if(gl?.isContextLost())reason='WebGL context lost'
    else if(gl){
      const info=gl.getExtension('WEBGL_debug_renderer_info')
      const generic=gl.getParameter(gl.RENDERER)
      driver=(info&&gl.getParameter(info.UNMASKED_RENDERER_WEBGL))||generic||''
      if(forced||!emulated(driver)){
        const renderer=new T.WebGLRenderer({...options,canvas,context:gl})
        renderer.driver=driver
        renderer.namedGPU=!!driver&&driver!==generic&&!emulated(driver)
        return renderer
      }
      reason='Emulated WebGL driver'
    }
  }catch{reason='WebGL initialization failed'}
  // Automatic can legitimately decline a slow or emulated adapter.
  if(reason==='Emulated WebGL driver'||(setting==='auto'&&reason==='WebGL 2 unavailable'))graphicsRecovery.end()
  else graphicsRecovery.fail(reason)
  try{if(gl&&!gl.isContextLost())gl.getExtension('WEBGL_lose_context')?.loseContext()}catch{}
  const next=softwareCanvas(canvas,reason)
  next.previousDriver=driver
  return next
}
