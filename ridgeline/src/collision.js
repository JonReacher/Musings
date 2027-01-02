import {addFoliage} from './foliage.js'
import {materials} from './combat-materials.js'
import * as T from 'three'
import {Batch} from './mesh.js'
import {populate,BARK,PLANK,GLASS,LAMP,LIT_GLASS,STEEL,FLAT} from './scenery.js'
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
    this.material=type===BARK||type===PLANK?'wood':type===GLASS||type===LAMP||type===LIT_GLASS?'glass':
      type===STEEL||type===FLAT?'metal':'stone'
    this.leaves=this.kind==='palm'&&type===FLAT
    this.profile=this.override??(this.material==='glass'?materials.glass:
      this.kind==='tent'&&type!==STEEL&&type!==PLANK?materials.canvas:materials.solid)
    return this
  }
  fine(){return this}
  solid(...args){this.box(...args)}
  box(x,y,z,w,h,d,col,rx,ry,rz){
    // A tilted prop's world-space bounding box includes empty wedges.
    // Trace its actual triangles just as for individually rotated parts.
    if(this.leaves)return
    const e=this.location.elements
    const profile=!this.override&&this.kind==='fence'&&d<.1?materials.board:this.profile
    if(rx||ry||rz||e[1]||e[9]){
      super.box(x,y,z,w,h,d,col,rx,ry,rz)
      Object.assign(this.parts.at(-1),{profile,closed:true})
      return
    }
    const bounds=new T.Box3(new T.Vector3(x-w/2,y-h/2,z-d/2),new T.Vector3(x+w/2,y+h/2,z+d/2))
    bounds.applyMatrix4(this.location)
    this.bounds.union(bounds)
    this.parts.push({bounds,material:this.material,profile})
  }
  collect(start,sheetMetal){
    const bounds=new T.Box3()
    for(let i=start;i<this.indices.length;i++)bounds.expandByPoint(a.fromArray(this.positions,3*this.indices[i]))
    this.bounds.union(bounds)
    this.parts.push({bounds,material:this.material,profile:this.profile,start,end:this.indices.length,sheetMetal})
  }
  put(g,...args){
    if(this.leaves)return
    const start=this.indices.length
    super.put(g,...args)
    this.collect(start,g.sheetMetal)
  }
  tri(...args){
    if(this.leaves)return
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
  // single point. Use only the opaque interior of actual boxes.
  screens(column){
    if(enter(this.bounds)>1)return false
    for(const part of this.parts){
      if(part.start!=null||part.profile?.sight||enter(part.bounds)>1)continue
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
      const profile=part.profile??materials.solid
      const sight=surface?.contrast!=null,round=surface?.ballistic
      const passes=sight?profile.sight>0:round&&profile.speed>0
      if(passes&&round&&!surface.sheets)continue
      if(part.start==null){
        if(passes&&sight){surface.contrast*=profile.sight;continue}
        if(surface&&!sight){
          const normal=passes?pNormal:face
          const {min,max}=part.bounds
          ray.at(t,p)
          if(Math.abs(p.x-min.x)<1e-5)normal.set(-1,0,0)
          else if(Math.abs(p.x-max.x)<1e-5)normal.set(1,0,0)
          else if(Math.abs(p.y-min.y)<1e-5)normal.set(0,-1,0)
          else if(Math.abs(p.y-max.y)<1e-5)normal.set(0,1,0)
          else normal.set(0,0,p.z<=(min.z+max.z)/2?-1:1)
          if(passes){
            // An origin still inside a pane already paid on entry.
            if(t>0)crossing(surface,t,normal,profile,part)
            continue
          }
          surface.material=profile.impact??part.material
        }
        nearest=t
      }else{
        // A closed tilted pane has front and back triangles. Charge only
        // its first face. Mixed Canal Village batches contain distinct sheets.
        let entry=2
        for(let i=part.start;i<part.end;i+=3){
          a.fromArray(this.positions,this.indices[i]*3)
          b.fromArray(this.positions,this.indices[i+1]*3)
          c.fromArray(this.positions,this.indices[i+2]*3)
          if(!ray.intersectTriangle(a,b,c,passes&&round&&part.closed,p))continue
          const u=p.sub(ray.origin).dot(ray.direction)*invLength2
          if(u>limit||u>=nearest)continue
          const tin=part.sheetMetal?.[(i-part.start)/3]
          if(round&&tin){
            if(surface.sheets&&u>0)crossing(surface,u,triangleNormal(pNormal),materials.sheet,part)
            continue
          }
          if(passes){
            if(sight){surface.contrast*=profile.sight;break}
            if(u<entry){entry=u;triangleNormal(pNormal)}
            continue
          }
          nearest=u
          if(surface&&!sight){
            surface.material=tin?'metal':profile.impact??part.material
            triangleNormal(face)
          }
          if(anyHit)return nearest
        }
        if(entry>0&&entry<=1)crossing(surface,entry,pNormal,profile,part)
      }
      if(anyHit&&nearest<=limit)return nearest
    }
    return nearest
  }
}

const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),p=new T.Vector3(),ray=new T.Ray()
const face=new T.Vector3(),pNormal=new T.Vector3()
function triangleNormal(out){
  T.Triangle.getNormal(a,b,c,out)
  return out.dot(ray.direction)>0?out.negate():out
}
function crossing(surface,t,normal,profile,part){
  surface.sheets.push({t,normal:normal.toArray(),material:profile.impact??part.material,speed:profile.speed})
}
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

export function makeSurfaces(map,add,addPlant){
  const batch=new Surfaces()
  let index=0,vehicle
  // Each call to tile begins a distinct body, including the interior
  // following a shell. Flush the last one after the traversal as well.
  populate(map,rng(map.seed),(x,z,kind,item,y)=>{
    batch.emit(add,vehicle)
    if(item)addFoliage(item,y,addPlant)
    batch.kind=kind
    batch.override=materials[item?.combatMaterial]
    batch.use(FLAT)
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
  const {cells,plants,cell,width,size,peaks}=world.surfaces
  let low=false
  let tx=edge(from.x/size,dx/size),tz=edge(from.z/size,dz/size)
  const sx=size/Math.abs(dx),sz=size/Math.abs(dz)
  for(let t=0;t<=1&&t<nearest;){
    const next=Math.min(tx,tz,1),mid=(t+next)*.5
    const col=cell(from.x+dx*mid),row=cell(from.z+dz*mid),index=col+row*width
    if(!low&&y0<=(peaks[index]??=highest(world,col,row,width,size)))low=true
    const brush=surface?.contrast!=null&&plants[index]
    if(brush)for(const plant of brush){
      if(plant.stamp===stamp)continue
      plant.stamp=stamp
      surface.contrast*=plant.transmission(ray)
    }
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
  if(surface&&!anyHit&&surface.contrast==null)surface.normal=nearest<=1&&nearest<=terrain?face.toArray():null
  return Math.min(nearest,terrain)
}
