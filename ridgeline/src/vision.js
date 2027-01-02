import {skyHorizon,thermalAmbient,thermalReach} from './atmosphere.js'

// Local camera modes. A thermal sample belongs to a visible surface, so
// teammates, patrols and the captive all go through the same depth test.
export const NORMAL=0,NIGHT=1,THERMAL=2
export const visionNames=['Normal vision','Night vision','Thermal · White hot']
export const nextVision=mode=>(mode+1)%visionNames.length
export const sensorSeed=clock=>Math.imul(Math.floor(clock*60),0x27d4eb2d)

// Extra signal above ambient, in display levels. Use the garment channels
// from the rig, independent of team dyes, camouflage and animation LOD.
const warmth={
  skin:182,face:183,eye:129,hair:132,camo:156,trousers:146,cloth:142,
  glove:122,boot:68,rig:110,harness:106,strap:109,pad:97,rim:90,seam:110,
  rubber:62,ceramic:80,gun:7,rail:7,iron:5,metal:5,lens:0,bronze:9
}
export function heatOf({dyes},channels){
  const heat=new Uint8Array(dyes.length/4)
  for(let i=0;i<heat.length;i++)heat[i]=warmth[channels[dyes[i*4]]]??96
  return heat
}

export const darkGain=5.8

// The tube recovers gain in shade and gates down when pointed at the sun.
// Reuse the smoothed local light from the weapon instead of reading back
// the framebuffer or letting a passing muzzle flash pump the exposure.
export function nightGain({handSun,handShade},night=false){
  if(night)return darkGain
  const glare=Math.max(0,-handSun.value.z)
  return 1+.48*(1-handShade.value)-.16*glare**8
}

function smooth(a,b,x){
  const t=Math.min(1,Math.max(0,(x-a)/(b-a)))
  return t*t*(3-2*t)
}

// Roll off the last few degrees of the image and defocus the eyecup.
// Distances are in units of the short axis to keep the arcs circular.
function transmission(field,w,h){
  const scale=1/Math.min(w,h)
  const edge=r=>(1-.28*smooth(.15,.29,r))*(1-.98*smooth(.263,.283,r))
  // Mirror the quadrants, including the middle row at odd resolutions.
  // Only the curved section needs a radial calculation.
  for(let y=0;y<h/2;y++){
    const v=(y+.5)*2/h-1,dy=Math.max(0,.25-(y+.5)*scale),side=edge(dy)
    const row=y*w
    for(let x=0;x<w/2;x++){
      const u=(x+.5)*2/w-1,dx=.25-(x+.5)*scale
      const stop=dx>0?edge(Math.sqrt(dx*dx+dy*dy)):side
      field[row+x]=field[row+w-1-x]=Math.round(255*(1-.075*u*u-.055*v*v)*stop)
    }
    field.copyWithin((h-1-y)*w,row,row+w)
  }
}

const phosphor=new Uint32Array(256),whiteHot=new Uint32Array(256)
for(let i=0;i<256;i++){
  // Saturated green in the midtones, bleaching toward pale yellow-green
  // at the brightest phosphor highlights. Keep blacks just above cutoff.
  const x=i/255,top=x**4
  const r=Math.round(3+36*x+149*top),b=Math.round(2+45*x+109*top)
  phosphor[i]=0xff000000|b<<16|i<<8|r
  whiteHot[i]=0xff000000|i*0x010101
}

// Extract bright sources before averaging. A small light should still
// spill across a dark window frame or the edge of a near object.
function bright(c){
  return Math.max(0,(((c&255)*4+(c>>8&255)*3+(c>>16&255))>>3)-148)
}

function noise(i,seed){
  const a=Math.imul(i^seed,0x9e3779b9),n=Math.imul(a^a>>>16,0x85ebca6b)
  return (n>>>24)+(n&255)-255
}

// The same final pass runs after the worker merge on SIMD, scalar Wasm
// and JS. Only touch the presentation buffer, never the cached backdrop.
export class Sensor {
  constructor(w,h){
    this.w=w;this.h=h
    // Power-of-two intervals keep the interpolation exact on both paths.
    this.shift=Math.max(2,Math.round(Math.log2(h/112)))
    this.step=1<<this.shift
    this.cols=Math.ceil(w/this.step)+1
    const cells=this.cols*(Math.ceil(h/this.step)+1)
    // Two 256-entry word tables followed by the mask and the glare grid.
    // A single upload also works when Wasm memory grows during a frame.
    this.tables=new Uint8Array(2048+w*h+cells)
    new Uint32Array(this.tables.buffer,0,256).set(phosphor)
    this.response=new Uint32Array(this.tables.buffer,1024,256)
    this.aperture=this.tables.subarray(2048,2048+w*h)
    this.bloom=this.tables.subarray(2048+w*h)
    transmission(this.aperture,w,h)
  }
  // A coarse irradiance grid spreads light from windows, sky and flashes.
  // Interpolate it across scanlines so the grid is invisible when panning.
  glare(rgb,w,h){
    const {step,cols,bloom}=this
    const d=Math.max(1,step>>1)
    for(let j=0,y=0;j<bloom.length;y+=step){
      const a=Math.min(h-1,Math.max(0,y-d))*w,b=Math.min(h-1,y+d)*w
      for(let x=0;x<cols*step;x+=step){
        const l=Math.min(w-1,Math.max(0,x-d)),r=Math.min(w-1,x+d)
        const sum=bright(rgb[a+l])+bright(rgb[b+l])+bright(rgb[a+r])+bright(rgb[b+r])
        bloom[j++]=sum>>3
      }
    }
  }
  apply(rgb,mode,clock,gain=1,depth=null,simd=null,scratch=0,density=0){
    if(!mode)return
    const {aperture,response,step,cols,bloom,w,h}=this
    const seed=sensorSeed(clock),fog=depth?density/thermalReach**2:0
    if(mode===NIGHT){
      for(let i=0;i<256;i++){
        // Compress bright lamp pools as the gain rises after dark.
        const x=i*gain/(255+(gain===darkGain?4.15*i:0))
        response[i]=Math.min(255,6+438*x/(1+.95*x))
      }
      this.glare(rgb,w,h)
    }
    if(simd){
      new Uint8Array(simd.memory.buffer,scratch,this.tables.length).set(this.tables)
      const mask=scratch+aperture.byteOffset
      if(mode===THERMAL)simd.whiteHot(mask,seed,!!depth,fog,thermalAmbient,1/skyHorizon)
      else simd.intensify(mask,seed,this.shift,cols)
      return
    }
    if(mode===THERMAL){
      for(let i=0;i<rgb.length;i++){
        const c=rgb[i],r=c&255,g=c>>8&255,b=c>>16&255
        const l=(r*3+g*4+b)>>3
        // Sky radiates less than terrain. Reserve the upper range for
        // bodies and incandescent sources, even on bright desert roads.
        const sky=depth&&depth[i]===0
        const fire=Math.max(0,r-b-98)*Math.max(0,r-212)>>5
        const ambient=sky?57-(l>>2):14+(l>>1)+((r-b)>>3)+fire
        let signal=ambient+(255-(c>>>24))
        if(fog){
          const q=depth[i]||1/skyHorizon,t=q*q/(q*q+fog)
          signal=Math.round(thermalAmbient+(Math.min(255,signal)-thermalAmbient)*t*t)
        }
        const level=Math.min(255,Math.max(0,signal+(noise(i,seed)>>7)))
        rgb[i]=whiteHot[(level*aperture[i]+128)>>8]
      }
      return
    }
    for(let y=0,i=0;y<h;y++){
      const row=Math.floor(y/step)*cols,t=y%step/step
      let right=bloom[row]+(bloom[row+cols]-bloom[row])*t
      for(let j=row+1;i<(y+1)*w;j++){
        const left=right
        right=bloom[j]+(bloom[j+cols]-bloom[j])*t
        const delta=(right-left)/step,end=Math.min((y+1)*w,i+step)
        let glow=left
        for(;i<end;i++,glow+=delta){
          const c=rgb[i],l=response[((c&255)*3+(c>>8&255)*4+(c>>16&255))>>3]
          // A fresh, triangular noise distribution with less scintillation
          // in strong light. Hash the index so cached views still breathe.
          const grain=(noise(i,seed)*(480-l))>>13
          const signal=Math.min(255,Math.max(0,l+Math.floor(glow)+grain))
          rgb[i]=phosphor[(signal*aperture[i]+128)>>8]
        }
      }
    }
  }
}
