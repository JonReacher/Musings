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
    this.collision=true
    // Capture positions only. Furnished interiors have hundreds of thousands
    // of vertices, and a ray query never consumes mesh colours or normals.
    this.normals=this.colors=null
    this.bounds=new T.Box3()
    this.parts=[]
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
    // A tilted prop's world-space bounding box includes empty wedges.
    // Trace its actual triangles just as for individually rotated parts.
    const e=this.location.elements
    if(rx||ry||rz||e[1]||e[9])return super.box(x,y,z,w,h,d,col,rx,ry,rz)
    const bounds=new T.Box3(new T.Vector3(x-w/2,y-h/2,z-d/2),new T.Vector3(x+w/2,y+h/2,z+d/2))
    bounds.applyMatrix4(this.location)
    this.bounds.union(bounds)
    this.parts.push({bounds,material:this.material})
  }
  collect(start,sheetMetal){
    const bounds=new T.Box3()
    for(let i=start;i<this.indices.length;i++)bounds.expandByPoint(a.fromArray(this.positions,3*this.indices[i]))
    this.bounds.union(bounds)
    this.parts.push({bounds,material:this.material,start,end:this.indices.length,sheetMetal})
  }
  put(g,...args){
    const start=this.indices.length
    super.put(g,...args)
    this.collect(start,g.sheetMetal)
  }
  tri(...args){
    const start=this.indices.length
    super.tri(...args)
    this.collect(start)
  }
  // The next prop reuses the matrices and scratch arrays. Only ray
  // data remains live in the grid, in the original object/part order.
  emit(add,vehicle){
    if(!this.parts.length)return
    const group=new SurfaceGroup(this,vehicle)
    const {min,max}=this.bounds
    add(group,min.x,max.x,min.z,max.z)
    this.positions.length=this.indices.length=0
    this.parts=[]
    this.bounds=new T.Box3()
  }
}
class SurfaceGroup {
  constructor(batch,vehicle){
    this.bounds=batch.bounds
    this.parts=batch.parts
    this.vehicle=vehicle
    this.stamp=0
    if(batch.indices.length){
      this.positions=new Float32Array(batch.positions)
      const Index=batch.positions.length/3>65535?Uint32Array:Uint16Array
      this.indices=new Index(batch.indices)
    }
  }
  // Deployment needs solid cover over a small patch, not a hit on a
  // single point. Use only the opaque interior of actual boxes. A leaf,
  // trim, pane or triangle can stop a round without hiding the patch.
  screens(column){
    if(enter(this.bounds)>1)return false
    for(const part of this.parts){
      if(part.start!=null||part.material==='glass'||enter(part.bounds)>1)continue
      cover.copy(part.bounds)
      cover.min.add(inset)
      cover.max.sub(inset)
      if(cover.isEmpty())continue
      const t=enter(cover)
      if(t>1)continue
      // At this depth every lower ray down to the inset bottom face
      // crosses the same opaque part. Skip those vehicle samples.
      if(column!==true)column.low=t?ray.origin.y+(cover.min.y-ray.origin.y)/t:-Infinity
      return true
    }
    return false
  }
  trace(limit,anyHit,surface){
    if(enter(this.bounds)>limit)return 2
    let nearest=2
    for(const part of this.parts){
      const t=enter(part.bounds)
      if(t>limit||t>=nearest)continue
      if(part.start==null){
        nearest=t
        if(surface){
          surface.material=part.material
          // Retain the entry face for decals. enter() uses shared scratch
          // coordinates, so reconstruct the contact before the next query.
          const {min,max}=part.bounds
          ray.at(t,p)
          if(Math.abs(p.x-min.x)<1e-5)face.set(-1,0,0)
          else if(Math.abs(p.x-max.x)<1e-5)face.set(1,0,0)
          else if(Math.abs(p.y-min.y)<1e-5)face.set(0,-1,0)
          else if(Math.abs(p.y-max.y)<1e-5)face.set(0,1,0)
          else face.set(0,0,p.z<=(min.z+max.z)/2?-1:1)
        }
      }
      else for(let i=part.start;i<part.end;i+=3){
        a.fromArray(this.positions,this.indices[i]*3)
        b.fromArray(this.positions,this.indices[i+1]*3)
        c.fromArray(this.positions,this.indices[i+2]*3)
        if(!ray.intersectTriangle(a,b,c,false,p))continue
        const u=p.sub(ray.origin).dot(ray.direction)*invLength2
        if(u<=limit&&u<nearest){
          const tin=part.sheetMetal?.[(i-part.start)/3]
          // Only a live round requests crossings. Keep searching for
          // the nearest hard stop, even within the same mesh or tick.
          if(tin&&surface?.sheets){
            T.Triangle.getNormal(a,b,c,p)
            if(p.dot(ray.direction)>0)p.negate()
            surface.sheets.push({t:u,normal:p.toArray()})
            continue
          }
          nearest=u
          if(surface){
            surface.material=tin?'metal':part.material
            T.Triangle.getNormal(a,b,c,face)
            if(face.dot(ray.direction)>0)face.negate()
          }
        }
        if(anyHit&&nearest<=limit)return nearest
      }
      if(anyHit&&nearest<=limit)return nearest
    }
    return nearest
  }
}

const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),p=new T.Vector3(),ray=new T.Ray()
const face=new T.Vector3()
const cover=new T.Box3(),inset=new T.Vector3(.065,.105,.065)
let invLength2,x0,x1,y0,y1,z0,z1
function enter(box){
  // Densely furnished rooms have hundreds of parts. Reject boxes outside
  // the actual shot segment before invoking the infinite ray intersection.
  const {min,max}=box
  if(max.x<x0||min.x>x1||max.z<z0||min.z>z1||max.y<y0||min.y>y1)return 2
  if(box.containsPoint(ray.origin))return 0
  if(!ray.intersectBox(box,p))return 2
  return p.sub(ray.origin).dot(ray.direction)*invLength2
}

export function makeSurfaces(map,add){
  const batch=new Surfaces()
  let index=0,vehicle
  // Each call to tile begins a distinct body, including the interior
  // following a shell. Flush the last one after the traversal as well.
  populate(map,rng(map.seed),(x,z,kind)=>{
    batch.emit(add,vehicle)
    batch.material=undefined
    vehicle=Object.hasOwn(VEHICLES,kind)?index++:undefined
    return batch
  })
  batch.emit(add,vehicle)
}

// The playable ground is a grid of two-metre triangles. Between consecutive
// grid edges (including diagonals) the ray's clearance is linear. Test each
// crossing and solve for contact inside the first intersected triangle.
function edge(x,dx){
  if(!dx)return Infinity
  return ((dx>0?Math.floor(x)+1:Math.ceil(x)-1)-x)/dx
}
function groundHit(world,x,z,y,dx,dz,dy,limit){
  x*=.5;z*=.5;dx*=.5;dz*=.5
  const ground=world.gridGround??world.meshGround
  let prev=0,h=y-ground(x*2,z*2)
  if(h<=0)return 0
  let tx=edge(x,dx),tz=edge(z,dz),td=edge(x+z,dx+dz)
  const sx=1/Math.abs(dx),sz=1/Math.abs(dz),sd=1/Math.abs(dx+dz)
  while(prev<limit){
    const t=Math.min(tx,tz,td,limit)
    const next=y+t*dy-ground(2*(x+dx*t),2*(z+dz*t))
    if(next<=0)return prev+(t-prev)*h/(h-next)
    if(tx===t)tx+=sx
    if(tz===t)tz+=sz
    if(td===t)td+=sd
    prev=t;h=next
  }
  return 2
}

// A linear triangle cannot rise above its highest vertex. Bound each
// visited static cell once, including its shared border. Clamped outer
// cells extend indefinitely, so always run the exact triangle test there.
function highest(world,col,row,width,size){
  if(!col||!row||col===width-1||row===width-1)return Infinity
  const x=(col-width/2)*size,z=(row-width/2)*size
  const ground=world.gridGround??world.meshGround
  let top=-Infinity
  for(let i=0;i<=size;i+=2)for(let j=0;j<=size;j+=2)
    top=Math.max(top,ground(x+i,z+j))
  return top
}

export function surfaceTrace(world,from,to,y,endY,anyHit,surface,screen=false){
  const dx=to.x-from.x,dz=to.z-from.z,dy=endY-y
  ray.origin.set(from.x,y,from.z)
  ray.direction.set(dx,dy,dz)
  x0=Math.min(from.x,to.x)-1e-5;x1=Math.max(from.x,to.x)+1e-5
  y0=Math.min(y,endY)-1e-5;y1=Math.max(y,endY)+1e-5
  z0=Math.min(from.z,to.z)-1e-5;z1=Math.max(from.z,to.z)+1e-5
  invLength2=1/(ray.direction.lengthSq()||1)
  let nearest=2
  if(surface){surface.vehicle=null;surface.material=null}
  // A static scene can be reused by a fresh mission with its own world.
  const stamp=++world.surfaces.seq
  // Visit every crossed cell, including short clips across a cell corner.
  const {cells,cell,width,size,peaks}=world.surfaces
  let low=false
  let tx=edge(from.x/size,dx/size),tz=edge(from.z/size,dz/size)
  const sx=size/Math.abs(dx),sz=size/Math.abs(dz)
  for(let t=0;t<=1&&t<nearest;){
    const next=Math.min(tx,tz,1),mid=(t+next)*.5
    const col=cell(from.x+dx*mid),row=cell(from.z+dz*mid),index=col+row*width
    if(!low&&y0<=(peaks[index]??=highest(world,col,row,width,size)))low=true
    const group=cells[index]
    if(group)for(const obj of group){
      if(obj.stamp===stamp)continue
      obj.stamp=stamp
      if(screen){
        if(obj.screens(screen))return 1
        continue
      }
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
  const terrain=low?groundHit(world,from.x,from.z,y,dx,dz,screen?dy+.2:dy,Math.min(nearest,1)):2
  if(surface&&terrain<nearest){surface.vehicle=null;surface.material='dirt'}
  if(surface)surface.normal=nearest<=1&&nearest<=terrain?face.toArray():null
  return Math.min(nearest,terrain)
}
