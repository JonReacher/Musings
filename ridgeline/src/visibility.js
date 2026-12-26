import {Box3,Vector3,DynamicDrawUsage} from 'three'

// Static positions are already in world space. AABB tests are especially
// useful for wide, flat patches that almost always pass a sphere test.
export function staticBounds(mesh,padding=0){
  mesh.geometry.computeBoundingBox()
  const box=mesh.geometry.boundingBox
  if(padding)box.expandByScalar(padding)
  mesh.matrixAutoUpdate=false
  mesh.frustumCulled=false
  mesh.userData.center=box.getCenter(new Vector3())
  return mesh
}

const nearFirst=(a,b)=>a.distance-b.distance
// Keep one draw per cutout material. Reorder small blocks of cards, never
// individual triangles. Even the invisible tail remains a complete permutation
// so the directional shadow bake can always submit the entire forest.
export class CardOrder {
  constructor(mesh,indicesPerPlant){
    this.g=mesh.geometry
    const {position}=this.g.attributes,source=this.g.index.array
    const buckets=new Map(),p=new Vector3()
    for(let i=0;i<source.length;i+=indicesPerPlant){
      p.fromBufferAttribute(position,source[i])
      const id=Math.floor(p.x/14)+Math.floor(p.z/14)*64
      if(!buckets.has(id))buckets.set(id,{box:new Box3(),indices:[]})
      const cell=buckets.get(id)
      for(let j=i;j<i+indicesPerPlant;j++){
        cell.indices.push(source[j])
        cell.box.expandByPoint(p.fromBufferAttribute(position,source[j]))
      }
    }
    this.cells=[...buckets.values()]
    for(const c of this.cells){
      c.center=c.box.getCenter(new Vector3())
      c.indices=new source.constructor(c.indices)
    }
    this.g.index.setUsage(DynamicDrawUsage)
    this.eye=new Vector3(Infinity,Infinity,Infinity)
    this.count=source.length
  }
  update(eye,frustum){
    const cells=this.cells
    let dirty=this.eye.distanceToSquared(eye)>16
    for(const c of cells){
      const visible=frustum.intersectsBox(c.box)
      if(visible!==c.visible){dirty=true;c.visible=visible}
    }
    if(dirty){
      this.eye.copy(eye)
      for(const c of cells)c.distance=c.visible?c.center.distanceToSquared(eye):Infinity
      cells.sort(nearFirst)
      let n=0
      this.count=0
      for(const c of cells){
        this.g.index.array.set(c.indices,n)
        n+=c.indices.length
        if(c.visible)this.count=n
      }
      this.g.index.needsUpdate=true
    }
    this.g.setDrawRange(0,this.count)
  }
}

// Each opaque axial face defines a cone from the eye through its four
// corners. A box may be culled only if it fits entirely inside that cone.
export class Occluders {
  constructor(){this.boxes=[];this.faces=[]}
  add(box){this.boxes.push(box.expandByScalar(-.03))}
  update(camera,frustum,diagonal){
    this.eye=camera.position
    this.frustum=frustum
    this.count=0
    // Never rely on a surface that could be clipped by either renderer.
    const near=Math.max(camera.near,.09)*diagonal+.04
    for(const box of this.boxes){
      if(!frustum.intersectsBox(box))continue
      this.face(box,'x','z',near)
      this.face(box,'z','x',near)
    }
  }
  face({min,max},axis,side,near){
    const eye=this.eye
    const sign=eye[axis]<min[axis]?1:-1
    const d=sign>0?min[axis]-eye[axis]:eye[axis]-max[axis]
    if(d<near||d>12||eye[side]<min[side]-d||eye[side]>max[side]+d)return
    const f=this.faces[this.count++]??={}
    f.axis=axis;f.side=side;f.sign=sign;f.d=d
    f.left=(min[side]-eye[side])/d;f.right=(max[side]-eye[side])/d
    f.bottom=(min.y-eye.y)/d;f.top=(max.y-eye.y)/d
  }
  intersectsBox(box){
    if(!this.frustum.intersectsBox(box))return false
    const {min,max}=box,eye=this.eye
    for(let i=0;i<this.count;i++){
      const {axis,side,sign,d,left,right,bottom,top}=this.faces[i]
      const lo=sign>0?min[axis]-eye[axis]:eye[axis]-max[axis]
      if(lo<=d)continue
      const hi=sign>0?max[axis]-eye[axis]:eye[axis]-min[axis]
      if(min[side]-eye[side]>left*(left>0?hi:lo)&&max[side]-eye[side]<right*(right>0?lo:hi)&&
          min.y-eye.y>bottom*(bottom>0?hi:lo)&&max.y-eye.y<top*(top>0?lo:hi))return false
    }
    return true
  }
}

export function cullEnvironment(env,camera,frustum,range,viewportHeight=Infinity){
  const eye=camera.position,cover=env.cover
  const p=camera.projectionMatrix.elements,m=camera.matrixWorldInverse.elements
  const diagonal=Math.hypot(1,1/p[0],1/p[5])
  // Include the perspective stretch in the corners. Keep fine features
  // until even the nearest point of their tile is below 1.5 pixels.
  const focal=viewportHeight*.5*p[5]*diagonal
  const solids=env.scenery,view=env.blockers
  view.update(camera,frustum,diagonal)
  for(const mesh of solids){
    const box=mesh.geometry.boundingBox
    mesh.visible=view.intersectsBox(box)
    if(mesh.visible&&mesh.userData.trim){
      const {min,max}=box
      const nearest=-(m[2]*(m[2]>0?max.x:min.x)+m[6]*(m[6]>0?max.y:min.y)+m[10]*(m[10]>0?max.z:min.z)+m[14])
      mesh.visible=nearest<=mesh.userData.trim*focal/1.5
    }
    mesh.distance=mesh.visible?mesh.userData.center.distanceToSquared(eye):Infinity
  }
  solids.sort(nearFirst)
  for(const cards of cover.orders)cards.update(eye,view)
  if(cover.grass.visible)for(const tile of cover.grass.children){
    const dx=Math.max(0,Math.abs(tile.userData.x-eye.x)-11)
    const dz=Math.max(0,Math.abs(tile.userData.z-eye.z)-11)
    tile.visible=dx*dx+dz*dz<range*range&&view.intersectsBox(tile.geometry.boundingBox)
  }
}
