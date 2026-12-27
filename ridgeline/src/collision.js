import * as T from 'three'
import {Batch} from './mesh.js'
import {populate,BARK,PLANK,GLASS,LAMP,STEEL,FLAT} from './scenery.js'
import {rng} from './world.js'
import {VEHICLES} from './kits.js'

// Walking uses broad, padded footprints. Sights and rounds instead intersect
// the rendered solids. Capture boxes directly and keep the actual triangles
// of sloped roofs, wheels, tapered trunks, rocks and other irregular parts.
class Surfaces extends Batch {
  constructor(){
    super()
    // Capture positions only. Furnished interiors have hundreds of thousands
    // of vertices, and a ray query never consumes mesh colours or normals.
    this.normals=this.colors=null
    this.bounds=new T.Box3()
    this.parts=[]
    this.stamp=0
  }
  // Keep the finish of the exact struck part (e.g. glass, frame or plaster
  // on the same chalet). This adds no second raycast for impact sounds.
  use(type){
    this.material=type===BARK||type===PLANK?'wood':type===GLASS||type===LAMP?'glass':
      type===STEEL||type===FLAT?'metal':'stone'
    return this
  }
  fine(){return this}
  solid(...args){this.box(...args)}
  box(x,y,z,w,h,d,col,rx,ry,rz){
    if(rx||ry||rz)return super.box(x,y,z,w,h,d,col,rx,ry,rz)
    // The world transform is a uniform scale and a multiple of 90 degrees.
    const bounds=new T.Box3(new T.Vector3(x-w/2,y-h/2,z-d/2),new T.Vector3(x+w/2,y+h/2,z+d/2))
    bounds.applyMatrix4(this.location)
    this.bounds.union(bounds)
    this.parts.push({bounds,material:this.material})
  }
  collect(start){
    const bounds=new T.Box3()
    for(let i=start;i<this.indices.length;i++)bounds.expandByPoint(a.fromArray(this.positions,3*this.indices[i]))
    this.bounds.union(bounds)
    this.parts.push({bounds,material:this.material,start,end:this.indices.length})
  }
  put(...args){
    const start=this.indices.length
    super.put(...args)
    this.collect(start)
  }
  tri(...args){
    const start=this.indices.length
    super.tri(...args)
    this.collect(start)
  }
  trace(limit,anyHit,surface){
    if(enter(this.bounds)>limit)return 2
    let nearest=2
    for(const part of this.parts){
      const t=enter(part.bounds)
      if(t>limit||t>=nearest)continue
      if(part.start==null){
        nearest=t
        if(surface)surface.material=part.material
      }
      else for(let i=part.start;i<part.end;i+=3){
        a.fromArray(this.positions,this.indices[i]*3)
        b.fromArray(this.positions,this.indices[i+1]*3)
        c.fromArray(this.positions,this.indices[i+2]*3)
        if(!ray.intersectTriangle(a,b,c,false,p))continue
        const u=p.sub(ray.origin).dot(ray.direction)*invLength2
        if(u<=limit&&u<nearest){
          nearest=u
          if(surface)surface.material=part.material
        }
        if(anyHit&&nearest<=limit)return nearest
      }
      if(anyHit&&nearest<=limit)return nearest
    }
    return nearest
  }
}

const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),p=new T.Vector3(),ray=new T.Ray()
let invLength2
function enter(box){
  if(box.containsPoint(ray.origin))return 0
  if(!ray.intersectBox(box,p))return 2
  return p.sub(ray.origin).dot(ray.direction)*invLength2
}

export function makeSurfaces(map,add){
  const objects=[]
  let index=0
  populate(map,rng(map.seed),(x,z,kind)=>{
    const o=new Surfaces()
    // Matches world.solids order, but uses exact hulls and wheel gaps.
    if(Object.hasOwn(VEHICLES,kind))o.vehicle=index++
    objects.push(o)
    return o
  })
  for(const obj of objects){
    if(!obj.parts.length)continue
    if(obj.indices.length){
      obj.positions=Float32Array.from(obj.positions)
      obj.indices=obj.positions.length/3>65535?Uint32Array.from(obj.indices):Uint16Array.from(obj.indices)
    }
    const {min,max}=obj.bounds
    add(obj,min.x,max.x,min.z,max.z)
  }
}

// The playable ground is a grid of two-metre triangles. Between consecutive
// grid edges (including diagonals) the ray's clearance is linear. Test each
// crossing and solve for contact inside the first intersected triangle.
function vertex(world,x,z){
  const samples=world.samples??=new Map()
  const key=x+z*4096
  let y=samples.get(key)
  if(y==null){y=Math.fround(world.height(x*2,z*2));samples.set(key,y)}
  return y
}
function ground(world,x,z){
  let i=Math.floor(x),j=Math.floor(z),u=x-i,v=z-j,d=1
  if(u+v>1){i++;j++;u=1-u;v=1-v;d=-1}
  const y=vertex(world,i,j)
  return y+u*(vertex(world,i+d,j)-y)+v*(vertex(world,i,j+d)-y)
}
function edge(x,dx){
  if(!dx)return Infinity
  return ((dx>0?Math.floor(x)+1:Math.ceil(x)-1)-x)/dx
}
function groundHit(world,x,z,y,dx,dz,dy,limit){
  x*=.5;z*=.5;dx*=.5;dz*=.5
  let prev=0,h=y-ground(world,x,z)
  if(h<=0)return 0
  let tx=edge(x,dx),tz=edge(z,dz),td=edge(x+z,dx+dz)
  const sx=1/Math.abs(dx),sz=1/Math.abs(dz),sd=1/Math.abs(dx+dz)
  while(prev<limit){
    const t=Math.min(tx,tz,td,limit)
    const next=y+t*dy-ground(world,x+dx*t,z+dz*t)
    if(next<=0)return prev+(t-prev)*h/(h-next)
    if(tx===t)tx+=sx
    if(tz===t)tz+=sz
    if(td===t)td+=sd
    prev=t;h=next
  }
  return 2
}

export function surfaceTrace(world,from,to,y,endY,anyHit,surface){
  const dx=to.x-from.x,dz=to.z-from.z,dy=endY-y
  ray.origin.set(from.x,y,from.z)
  ray.direction.set(dx,dy,dz)
  invLength2=1/(ray.direction.lengthSq()||1)
  let nearest=2
  if(surface){surface.vehicle=null;surface.material=null}
  // A static scene can be reused by a fresh mission with its own world.
  const stamp=++world.surfaces.seq
  // Visit every crossed cell, including short clips across a cell corner.
  const {cells,cell,width,size}=world.surfaces
  let tx=edge(from.x/size,dx/size),tz=edge(from.z/size,dz/size)
  const sx=size/Math.abs(dx),sz=size/Math.abs(dz)
  for(let t=0;t<=1&&t<nearest;){
    const next=Math.min(tx,tz,1),mid=(t+next)*.5
    const group=cells[cell(from.x+dx*mid)+cell(from.z+dz*mid)*width]
    if(group)for(const obj of group){
      if(obj.stamp===stamp)continue
      obj.stamp=stamp
      const f=obj.trace(Math.min(nearest,1),anyHit,surface)
      if(f<nearest){
        if(surface)surface.vehicle=obj.vehicle??null
        if(anyHit)return f
        nearest=f
      }
    }
    if(next===1)break
    if(tx===next)tx+=sx
    if(tz===next)tz+=sz
    t=next
  }
  const terrain=groundHit(world,from.x,from.z,y,dx,dz,dy,Math.min(nearest,1))
  if(surface&&terrain<nearest){surface.vehicle=null;surface.material='dirt'}
  return Math.min(nearest,terrain)
}
