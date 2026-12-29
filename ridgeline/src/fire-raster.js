import {sampleLight,cacheBytes} from './moonlight.js'
import {fireAtlas,fireRanges,HALO} from './fire-art.js'

const rgba=(r,g,b)=>0xff000000|Math.min(255,r+.5)|Math.min(255,g+.5)<<8|Math.min(255,b+.5)<<16

// Blend both channel pairs, including opacity. Match the texel centres
// used by WebGL's linear sampler even when a flame fills the entire view.
function blend(a,b,t){
  const rb=a&0xff00ff,ga=a>>>8&0xff00ff
  return ((rb*256+((b&0xff00ff)-rb)*t+0x800080)>>>8&0xff00ff)|
    ((ga*256+((b>>>8&0xff00ff)-ga)*t+0x800080)&0xff00ff00)
}

// Reconstruct opaque receivers from the worker-composited inverse depth.
// Only the gains vary over time. The light field and visibility stay cached.
export function fireArgs(field,f,pulses,gain){
  return [field.w,field.h,field.x0,field.z0,field.cell,f,field.floorOrigin,field.floorUnit,field.step,...pulses,gain]
}
export function fireLight(renderer,camera,{field,pulses,night}){
  const f=renderer.cy*camera.projectionMatrix.elements[5],m=camera.matrixWorld.elements
  const gain=night?1:.31
  if(renderer.fast){
    const base=cacheBytes(renderer,field.data)
    renderer.matrices.set(m)
    renderer.fast.fireLight(base,...fireArgs(field,f,pulses,gain))
    return
  }
  const {w,h,rgb,depth,cx,cy}=renderer
  const ax=(.5-cx)/f,sx=m[0]/f,sy=m[1]/f,sz=m[2]/f
  for(let row=0,i=0;row<h;row++){
    const ay=(cy-row-.5)/f
    let x=m[0]*ax+m[4]*ay-m[8],y=m[1]*ax+m[5]*ay-m[9],z=m[2]*ax+m[6]*ay-m[10]
    for(let col=0;col<w;col++,i++,x+=sx,y+=sy,z+=sz){
      const q=depth[i]
      if(!q)continue
      const d=q>=64?.48:1/q
      const light=sampleLight(field,m[12]+d*x,m[13]+d*y,m[14]+d*z)
      if(!light)continue
      const power=Math.min(1.55,((light&255)*pulses[0]+(light>>8&255)*pulses[1]+(light>>16&255)*pulses[2])/255)
      const c=rgb[i],r=c&255,g=c>>8&255,b=c>>16&255
      const level=(3*r+4*g+b)*.125
      const warmth=power*gain*(47+Math.min(138,level*4.8))/(1+.26*power*power)*(q>=64?.56:1)
      rgb[i]=rgba(r+warmth*(1-r/255),g+warmth*(.32+.1*power)*(1-g/255),b+warmth*.074*(1-b/255))
    }
  }
}

// Draw after the sensor so a flame seen against the cold sky stays hot.
// The atlas is premultiplied. Additive glows and opaque soot share the same
// depth-tested pass and never write into the reusable scenery buffers.
export function fireParticles(renderer,{particles:p,count,highAssets}){
  if(!count)return
  const atlas=fireAtlas(highAssets)
  const aperture=renderer.vision?renderer.sensor.aperture:null
  if(renderer.fast){
    const base=cacheBytes(renderer,atlas),ranges=cacheBytes(renderer,fireRanges(atlas))
    const offset=renderer.arena
    // The sensor mask is resolution-dependent. Use frame scratch so that
    // adaptive resolution changes cannot strand masks in the mesh cache.
    const end=offset+count*48
    renderer.reserve(end+(aperture?.length??0))
    new Float32Array(renderer.fast.memory.buffer,offset,count*12).set(p.subarray(0,count*12))
    if(aperture)new Uint8Array(renderer.fast.memory.buffer,end,aperture.length).set(aperture)
    renderer.fast.fireParticles(base,offset,count,aperture?end:0,ranges,highAssets)
    return
  }
  const {w,h,rgb,depth}=renderer
  const texels=new Uint32Array(atlas.buffer)
  for(let i=0;i<count*12;i+=12){
    const x=p[i],y=p[i+1],rx=p[i+2],ry=p[i+3],q=p[i+4],id=p[i+5]
    const x0=Math.max(0,Math.ceil(x-rx-.5)),x1=Math.min(w,Math.ceil(x+rx-.5))
    const y0=Math.max(0,Math.ceil(y-ry-.5)),y1=Math.min(h,Math.ceil(y+ry-.5))
    const src=(id&7)*128+(id>>3)*128*1024,du=63.5/rx,dv=63.5/ry
    const opacity=p[i+6],cover=(1-p[i+7])*opacity/255,softness=p[i+11]
    const red=p[i+8]*opacity,green=p[i+9]*opacity,blue=p[i+10]*opacity
    for(let j=y0;j<y1;j++){
      const v=63.5+(j+.5-y)*dv,iv=Math.min(126,v|0)
      const row=src+1024*iv,t=Math.round((v-iv)*256)
      const dy=(j+.5-y)/ry
      let u=63.5+(x0+.5-x)*du
      for(let col=x0,k=j*w+x0;col<x1;col++,k++,u+=du){
        if(depth[k]>q)continue
        if(id===HALO){
          const dx=(col+.5-x)/rx,rad=dx*dx+dy*dy
          if(rad>=1)continue
          const edge=softness?Math.min(1,(q-depth[k])*softness):1
          const intensity=(1-rad)**2/(1+7*rad)*edge*(aperture?aperture[k]:255)
          const c=rgb[k]
          rgb[k]=rgba((c&255)+intensity*red,(c>>8&255)+intensity*green,(c>>16&255)+intensity*blue)
          continue
        }
        const iu=Math.min(126,u|0),at=row+iu,s=Math.round((u-iu)*256)
        const texel=blend(blend(texels[at],texels[at+1],s),blend(texels[at+1024],texels[at+1025],s),t)
        const alpha=texel>>>24
        if(!alpha)continue
        const edge=softness?Math.min(1,(q-depth[k])*softness):1
        const c=rgb[k],through=1-alpha*cover*edge,r=texel&255
        const mask=aperture?edge*aperture[k]/255:edge
        rgb[k]=rgba((c&255)*through+r*red*mask,
          (c>>8&255)*through+(aperture?r:texel>>8&255)*green*mask,
          (c>>16&255)*through+(aperture?r:texel>>16&255)*blue*mask)
      }
    }
  }
}
