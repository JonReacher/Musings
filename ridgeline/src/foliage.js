import {coverPlant} from './theater.js'
import {fieldTypes,size} from './world.js'
import {materials,defaultBrush} from './combat-materials.js'

// A single volume per plant in the static grid. Canopy bounds in metres
// [radius, bottom, top] are independent of optional render detail.
const crowns={fir:[1.85,2,11],oak:[3.55,2.7,9.5],poplar:[1.55,2.1,12],palm:[2.85,5.6,9]}
export function addFoliage(o,y,add){
  const crown=crowns[o.k]
  if(!crown&&!coverPlant(o.k))return
  const {x,z,s,k}=o,{w,d}=size(o)
  const rx=crown?crown[0]*s:w/2,rz=crown?rx:d/2
  const bottom=y+(crown?crown[1]*s:0),top=y+(crown?crown[2]:k==='bush'?1.71:fieldTypes[k][3])*s
  const sight=materials[crown?'sparse':o.combatMaterial??defaultBrush(k)].sight
  add(new Foliage(x,(bottom+top)/2,z,rx,(top-bottom)/2,rz,sight,k==='hedge'),
    x-rx,x+rx,z-rz,z+rz)
}

class Foliage {
  constructor(x,y,z,rx,ry,rz,sight,hedge){
    Object.assign(this,{x,y,z,rx,ry,rz,sight,hedge,stamp:0})
  }
  contains(x,y,z){
    x=(x-this.x)/this.rx;y=(y-this.y)/this.ry;z=(z-this.z)/this.rz
    return this.hedge?Math.max(Math.abs(x),Math.abs(y),Math.abs(z))<1:x*x+y*y+z*z<1
  }
  transmission(ray){
    const {origin:o,direction:v}=ray
    const x=(o.x-this.x)/this.rx,y=(o.y-this.y)/this.ry,z=(o.z-this.z)/this.rz
    const dx=v.x/this.rx,dy=v.y/this.ry,dz=v.z/this.rz
    let lo=0,hi=1
    if(this.hedge){
      // A hedge has a continuous rectangular core along its full span.
      for(const [a,b] of [[x,dx],[y,dy],[z,dz]]){
        if(!b){if(Math.abs(a)>1)return 1;continue}
        lo=Math.max(lo,(-Math.sign(b)-a)/b)
        hi=Math.min(hi,(Math.sign(b)-a)/b)
      }
    }else{
      const a=dx*dx+dy*dy+dz*dz,b=x*dx+y*dy+z*dz,c=x*x+y*y+z*z-1
      const root=b*b-a*c
      if(!a||root<=0)return 1
      const h=Math.sqrt(root)
      lo=Math.max(lo,(-b-h)/a)
      hi=Math.min(hi,(-b+h)/a)
    }
    return hi>lo?this.sight**((hi-lo)*v.length()):1
  }
}
