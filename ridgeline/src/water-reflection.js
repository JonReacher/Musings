import {size,TAU} from './world.js'

// Three concentric horizons let the near treeline shift against the far
// ridge as the observer moves. Bake only static shapes. No mirrored scene,
// depth target or dependency on what happens to be visible on screen.
export const profileWidth=512
export const innerRadius=w=>(w.kind==='creek'?.44:.91)*w.radius+1
export const ringGap=16
const crowns={fir:2.5,oak:4.8,poplar:2.3,palm:2.7,banana:2.2}
const sampleAngle=TAU/profileWidth
const scale=160 // encode the tangent of the elevation angle in one byte

export function shoreProfiles({waters,height,bound},items){
  const data=new Uint8ClampedArray(profileWidth*waters.length*12)
  for(const [i,w] of waters.entries()){
    const r=innerRadius(w),limit=r+82
    const start=i*3*profileWidth
    const row=d=>start+(d<r+ringGap*.45?0:d<r+ringGap*1.8?profileWidth:2*profileWidth)
    for(let j=0;j<profileWidth;j++){
      const angle=(j+.5)*sampleAngle,dx=Math.cos(angle),dz=Math.sin(angle)
      for(let t=4;t<limit;t+=3){
        const x=w.x+dx*t,z=w.z+dz*t
        if(Math.max(Math.abs(x),Math.abs(z))>bound)break
        const k=4*(row(t)+j)
        data[k]=Math.max(data[k],(height(x,z)-w.level)*scale/t)
      }
    }
    for(const o of items){
      const dx=o.x-w.x,dz=o.z-w.z,d=Math.hypot(dx,dz)
      if(d>limit||d<2)continue
      const {w:width,d:depth,h}=size(o)
      if(!(h>1.4))continue
      const tree=crowns[o.k],a=tree?tree*o.s:(width*Math.abs(dz)+depth*Math.abs(dx))/(2*d)
      if(a<.4)continue
      const offset=row(d)
      const centre=Math.atan2(dz,dx)/sampleAngle-.5
      const span=Math.max(.55,Math.atan(a/d)/sampleAngle)
      const bottom=height(o.x,o.z)-w.level,gain=scale/d
      for(let j=Math.ceil(centre-span);j<=centre+span;j++){
        const k=4*(offset+(j&(profileWidth-1)))
        const u=Math.abs(j-centre)/span
        const shape=tree?o.k==='fir'?1-.71*u:.44+.56*Math.sqrt(1-u*u):1
        const top=(bottom+h*shape)*gain
        if(data[k+1]>=top)continue
        // R = hillside, G/B = top/bottom of a crown or roof. A selects
        // a cool conifer, a sunlit deciduous crown or masonry.
        data[k+1]=top
        data[k+2]=(bottom+(tree&&u>.11?h*(o.k==='palm'?.64:.16):0))*gain
        data[k+3]=tree?o.k==='fir'?0:96:255
      }
    }
  }
  return data
}
