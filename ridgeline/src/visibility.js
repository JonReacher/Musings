import {Box3,Vector3,DynamicDrawUsage} from 'three'
import {syncScenery} from './scenery-gl.js'
import {RidgeView,tileRidges} from './ridge.js'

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

// The worker draws rows above the split. The main thread also draws all
// near-clipped triangles, so keep both halves for any box touching that
// plane. Positions are already in world space, including grass padding.
export class SplitRows {
  set(m,offset){
    // y_screen < split iff view_y + (split - cy) / focal * depth > 0.
    this.dx=-m[2];this.dy=-m[6];this.dz=-m[10];this.depth=-m[14]
    this.x=m[1]+offset*this.dx
    this.y=m[5]+offset*this.dy
    this.z=m[9]+offset*this.dz
    this.bias=m[13]+offset*this.depth
    return this
  }
  // +1 only above, -1 only below, 0 spans both or has no fixed bounds.
  side(box){
    if(!box)return 0
    const {min,max}=box,{x,y,z,dx,dy,dz}=this
    if(this.depth+dx*(dx>0?min.x:max.x)+dy*(dy>0?min.y:max.y)+dz*(dz>0?min.z:max.z)<.13)return 0
    // Leave extra room for f32 projection on the edges of a 2 km map.
    if(this.bias+x*(x>0?min.x:max.x)+y*(y>0?min.y:max.y)+z*(z>0?min.z:max.z)>.02)return 1
    if(this.bias+x*(x>0?max.x:min.x)+y*(y>0?max.y:min.y)+z*(z>0?max.z:min.z)<-.02)return -1
    return 0
  }
}

const nearFirst=(a,b)=>a.distance-b.distance
// Keep an immutable source for the full sun bake. Copy only visible runs
// of cells, preserving the original diagonal and both triangles in a cell.
export class TerrainIndex {
  constructor(geometry){
    const {widthSegments:w,heightSegments:h}=geometry.parameters
    const vertex=new Vector3(),p=geometry.attributes.position
    this.rows=[]
    this.source=geometry.index.array
    this.array=new this.source.constructor(this.source.length)
    this.count=this.source.length
    this.version=0
    const side=12
    for(let y=0;y<h;y+=side){
      const bottom=Math.min(h,y+side),cells=[]
      for(let x=0;x<w;x+=side){
        const right=Math.min(w,x+side),box=new Box3()
        for(let j=y;j<=bottom;j++)for(let i=x;i<=right;i++){
          box.expandByPoint(vertex.fromBufferAttribute(p,j*(w+1)+i))
        }
        cells.push({box,start:x*6,end:right*6})
      }
      this.rows.push({cells,start:y*w*6,end:bottom*w*6,stride:w*6})
    }
  }
  update(view,reverse=false,ridges=null){
    let dirty=reverse!==this.reverse
    this.reverse=reverse
    for(const row of this.rows)for(const c of row.cells){
      const visible=view.intersectsBox(c.box)&&!ridges?.hidden(c.box)
      if(visible!==c.visible){dirty=true;c.visible=visible}
    }
    if(!dirty)return
    let n=0
    for(let r=0;r<this.rows.length;r++){
      // Front rows can reject hidden ground before the material shader.
      const {cells,start,end,stride}=this.rows[reverse?this.rows.length-1-r:r]
      for(let j=start;j<end;j+=stride)for(let i=0;i<cells.length;i++){
        if(!cells[i].visible)continue
        const a=cells[i].start
        while(cells[i+1]?.visible)i++
        const b=cells[i].end
        this.array.set(this.source.subarray(j+a,j+b),n)
        n+=b-a
      }
    }
    this.count=n
    this.version++
  }
}

// WebGL uses a single draw for medium fields. Retain the same normals,
// vertices and GPU buffer, and upload nothing while the visible set holds.
// Larger fields are already separate mesh tiles and bypass this path.
const groundIndices=new WeakMap()
export function fullTerrain(mesh){
  const g=mesh?.geometry,grid=groundIndices.get(g)
  if(!grid||g.index.array===grid.source)return
  g.index.array=grid.source
  g.index.clearUpdateRanges()
  g.index.needsUpdate=true
  g.setDrawRange(0,Infinity)
}
function visibleTerrain(mesh,frustum,north,camera,diagonal){
  const g=mesh?.geometry
  if(!g?.parameters?.widthSegments||!g.parameters.heightSegments)return
  let grid=groundIndices.get(g)
  if(!grid){
    grid=new TerrainIndex(g)
    if(g.userData.gridEdge)grid.ridges=new RidgeView(g)
    groundIndices.set(g,grid)
  }
  const version=grid.version,index=g.index
  const ridges=grid.ridges?.prepare(camera,diagonal)
  grid.update(frustum,north,ridges)
  if(index.array===grid.array&&version===grid.version)return ridges
  index.array=grid.array
  index.clearUpdateRanges()
  if(grid.count){
    index.addUpdateRange(0,grid.count)
    index.needsUpdate=true
  }
  g.setDrawRange(0,grid.count)
  return ridges
}
// Group immutable bounds separately from the renderer's stable draw
// order. On wide fields one rejected 108 m area can skip dozens of
// meshes or foliage cells. Clear its flags just once when it disappears.
const areas=new WeakMap()
const meshBox=o=>o.geometry.boundingBox
const cellBox=o=>o.box
function visitAreas(items,view,bounds,visit){
  if(items.length<256){visit(items,true);return}
  let index=areas.get(items)
  if(!index||index.length!==items.length){
    const blocks=new Map()
    for(const item of items){
      const box=bounds(item),{min,max}=box
      const id=Math.floor((min.x+max.x)/216)+Math.floor((min.z+max.z)/216)*128
      let block=blocks.get(id)
      if(!block){block={box:new Box3(),list:[]};blocks.set(id,block)}
      block.box.union(box)
      block.list.push(item)
    }
    index={length:items.length,blocks:[...blocks.values()]}
    areas.set(items,index)
  }
  for(const block of index.blocks){
    const visible=view.intersectsBox(block.box)
    if(visible||!block.hidden)visit(block.list,visible)
    block.hidden=!visible
  }
}

// A nearby pine is a pair of crossing cards. Draw the broader face first
// so the edge-on needles blend against it instead of trapping bright sky
// in front of branches. Cache the order while the player looks around.
function pineOrder(cell,p,eye,half){
  if(!cell.trees){
    const src=cell.indices
    cell.sorted=src.slice()
    cell.trees=[]
    cell.eye=new Vector3(Infinity,Infinity,Infinity)
    for(let j=0;j<src.length;j+=2*half){
      const a=src[j],b=src[j+1]
      const x=(p.getX(a)+p.getX(b))*.5,z=(p.getZ(a)+p.getZ(b))*.5
      cell.trees.push({x,z,dx:p.getX(a)-x,dz:p.getZ(a)-z,
        first:src.subarray(j,j+half),second:src.subarray(j+half,j+2*half)})
    }
  }
  if(cell.eye.distanceToSquared(eye)<1)return cell.sorted
  cell.eye.copy(eye)
  for(const t of cell.trees){
    const x=eye.x-t.x,z=eye.z-t.z
    t.distance=-(x*x+z*z)
    t.swap=Math.abs(t.dx*x+t.dz*z)>Math.abs(t.dx*z-t.dz*x)
  }
  cell.trees.sort(nearFirst)
  let j=0
  for(const t of cell.trees){
    cell.sorted.set(t.swap?t.second:t.first,j)
    cell.sorted.set(t.swap?t.first:t.second,j+half)
    j+=2*half
  }
  return cell.sorted
}

// Keep one draw per cutout material. Even the invisible tail remains a
// complete permutation so the sun bake can always submit the whole forest.
export class CardOrder {
  constructor(mesh,indicesPerPlant,crossedPines=false){
    this.g=mesh.geometry
    this.indicesPerCard=crossedPines?indicesPerPlant/2:0
    const {position}=this.g.attributes,source=this.g.index.array
    const buckets=new Map(),p=new Vector3()
    for(let i=0;i<source.length;i+=indicesPerPlant){
      p.fromBufferAttribute(position,source[i])
      const id=Math.floor(p.x/14)+Math.floor(p.z/14)*256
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
  update(eye,frustum,backToFront=false){
    const cells=this.cells
    const paired=backToFront&&this.indicesPerCard>0
    let dirty=this.backToFront!==backToFront||this.eye.distanceToSquared(eye)>(paired?1:16)
    visitAreas(cells,frustum,cellBox,(group,inside)=>{
      for(const c of group){
        const visible=inside&&frustum.intersectsBox(c.box)
        if(visible!==c.visible){dirty=true;c.visible=visible}
      }
    })
    if(dirty){
      this.backToFront=backToFront
      this.eye.copy(eye)
      const sign=backToFront?-1:1
      for(const c of cells)c.distance=c.visible?sign*c.center.distanceToSquared(eye):Infinity
      cells.sort(nearFirst)
      let n=0
      this.count=0
      for(const c of cells){
        // Blended cells have negative sort keys. Beyond 48 metres the
        // coarser cell order suffices, including the outer belt of trees.
        const order=paired&&c.visible&&c.distance>-(48*48)
          ?pineOrder(c,this.g.attributes.position,eye,this.indicesPerCard):c.indices
        if(c.offset!==n||c.order!==order||order!==c.indices){
          this.g.index.array.set(order,n)
          c.offset=n;c.order=order
        }
        n+=c.indices.length
        if(c.visible)this.count=n
      }
      // The sun pass explicitly requests the entire permutation. A
      // camera turn only needs to upload the visible prefix to WebGL.
      const index=this.g.index
      index.clearUpdateRanges()
      if(backToFront&&this.count&&this.count<index.count)index.addUpdateRange(0,this.count)
      index.needsUpdate=true
    }
    this.g.setDrawRange(0,this.count)
  }
}

// A distant block may be completely hidden by several overlapping shacks
// even when no single wall covers it. Bin rays by horizontal slope in four
// directions (+X, -X, +Z, -Z). The overlap lets a tile straddle a diagonal.
// Each row holds coverage by walls strictly nearer than 4, 8, ... 256 m.
const bins=2048,half=bins/2,scale=bins*3/8,rowSize=4*bins
const depthRow=d=>d<4?-1:d<8?0:d<16?1:d<32?2:d<64?3:d<128?4:d<256?5:6
class StreetViews {
  constructor(){
    this.up=new Float32Array(rowSize*7)
    this.down=new Float32Array(this.up.length)
  }
  update(boxes,eye,near){
    const {up,down}=this
    up.fill(0);down.fill(0)
    for(const {min,max} of boxes){
      // Use only the solid wall panels identified by villagePanels.
      // Their vertical intervals all contain the horizon, so combining
      // the upper and lower limits cannot cover a window or doorway.
      if(min.x!==max.x&&min.z!==max.z||min.y>=eye.y||max.y<=eye.y)continue
      const l=min.x-eye.x,r=max.x-eye.x,t=min.z-eye.z,b=max.z-eye.z
      if(l>near)this.stamp(l,r,t,b,min.y-eye.y,max.y-eye.y,0)
      if(r< -near)this.stamp(-r,-l,t,b,min.y-eye.y,max.y-eye.y,bins)
      if(t>near)this.stamp(t,b,l,r,min.y-eye.y,max.y-eye.y,2*bins)
      if(b< -near)this.stamp(-b,-t,l,r,min.y-eye.y,max.y-eye.y,3*bins)
    }
    for(let k=rowSize;k<up.length;k++){
      up[k]=Math.max(up[k],up[k-rowSize])
      down[k]=Math.max(down[k],down[k-rowSize])
    }
  }
  stamp(lo,hi,left,right,bottom,top,offset){
    // Round coverage inwards. The far edge supplies the smallest
    // guaranteed vertical span over the entire width of the panel.
    const a=Math.max(-half,Math.ceil(left/(left<0?lo:hi)*scale))
    const b=Math.min(half,Math.floor(right/(right<0?hi:lo)*scale))
    if(a>=b||hi>=256)return
    const start=offset+half+rowSize*(depthRow(hi)+1)
    const {up,down}=this,u=top/hi,d=-bottom/hi
    for(let k=start+a;k<start+b;k++){
      up[k]=Math.max(up[k],u)
      down[k]=Math.max(down[k],d)
    }
  }
  hidden({min,max},eye){
    const l=min.x-eye.x,r=max.x-eye.x,t=min.z-eye.z,b=max.z-eye.z
    const lo=Math.max(l,-r,t,-b)
    if(lo<4)return false
    const hi=lo===l?r:lo===-r?-l:lo===t?b:-t
    const offset=lo===l?0:lo===-r?bins:lo===t?2*bins:3*bins
    const left=offset<2*bins?t:l,right=offset<2*bins?b:r
    // Round the candidate outwards and require every touched bin to
    // cover its full height with clearance for floating-point rounding.
    const first=Math.floor(left/(left<0?lo:hi)*scale)
    const end=Math.ceil(right/(right<0?hi:lo)*scale)
    if(first< -half||end>half||first>=end)return false
    const start=offset+half+rowSize*depthRow(lo)
    const {up,down}=this,u=(max.y-eye.y+.002)/lo,d=(eye.y-min.y+.002)/lo
    for(let k=start+first;k<start+end;k++)if(up[k]<=u||down[k]<=d)return false
    return true
  }
}

// Each opaque axial face defines a cone from the eye through its four
// corners. A box may be culled only if it fits entirely inside that cone.
export class Occluders {
  constructor(){this.boxes=[];this.faces=[]}
  add(box,actors=true){
    box.actors=actors
    this.boxes.push(box.expandByScalar(-.03))
  }
  update(camera,frustum,diagonal,village=false){
    this.eye=camera.position
    this.frustum=frustum
    this.count=0
    // Never rely on a surface that could be clipped by either renderer.
    const near=Math.max(camera.near,.09)*diagonal+.04
    const eye=this.eye
    if(village)(this.streets??=new StreetViews()).update(this.boxes,eye,near)
    else this.streets=null
    for(const box of this.boxes){
      // Either face() test requires both horizontal offsets within 12 m.
      const {min,max}=box
      if(eye.x<min.x-12||eye.x>max.x+12||eye.z<min.z-12||eye.z>max.z+12)continue
      if(!frustum.intersectsBox(box))continue
      this.face(box,'x','z',near)
      this.face(box,'z','x',near)
    }
  }
  face({min,max,actors=true},axis,side,near){
    const eye=this.eye
    const sign=eye[axis]<min[axis]?1:-1
    const d=sign>0?min[axis]-eye[axis]:eye[axis]-max[axis]
    if(d<near||d>12||eye[side]<min[side]-d||eye[side]>max[side]+d)return
    const f=this.faces[this.count++]??={}
    f.axis=axis;f.side=side;f.sign=sign;f.d=d;f.actors=actors
    f.left=(min[side]-eye[side])/d;f.right=(max[side]-eye[side])/d
    f.bottom=(min.y-eye.y)/d;f.top=(max.y-eye.y)/d
  }
  intersectsBox(box){
    return this.frustum.intersectsBox(box)&&!this.hidden(box)
  }
  hidden(box,actor=false){
    const {min,max}=box,eye=this.eye
    if(this.streets?.hidden(box,eye))return true
    for(let i=0;i<this.count;i++){
      const {axis,side,sign,d,left,right,bottom,top,actors}=this.faces[i]
      if(actor&&!actors)continue
      const lo=sign>0?min[axis]-eye[axis]:eye[axis]-max[axis]
      if(lo<=d)continue
      const hi=sign>0?max[axis]-eye[axis]:eye[axis]-min[axis]
      if(min[side]-eye[side]>left*(left>0?hi:lo)&&max[side]-eye[side]<right*(right>0?lo:hi)&&
          min.y-eye.y>bottom*(bottom>0?hi:lo)&&max.y-eye.y<top*(top>0?lo:hi))return true
    }
    return false
  }
}

function terrainLayer(tile,frustum,ridges){
  const box=tile.geometry.boundingBox
  if(frustum.intersectsBox(box)&&!ridges?.hidden(box))tile.layers.enable(0)
  else tile.layers.disable(0)
}

export function cullEnvironment(env,camera,frustum,range,viewportHeight=Infinity,blend=false){
  const eye=camera.position,cover=env.cover
  const p=camera.projectionMatrix.elements,m=camera.matrixWorldInverse.elements
  const diagonal=Math.hypot(1,1/p[0],1/p[5])
  // Include the perspective stretch in the corners. Keep fine features
  // until even the nearest point of their tile is below 1.5 pixels.
  const focal=viewportHeight*.5*p[5]*diagonal
  const solids=env.scenery,view=env.blockers
  if(env.assetQuality==='high'&&env.uniforms?.aridTerrain?.value){
    // The dome is opaque beyond 290 m in both High renderers. Keep the
    // gameplay frustum intact and use a separate plane for scenery only.
    const clipped=env.sceneryFrustum??=frustum.clone()
    clipped.copy(frustum)
    clipped.planes[4].constant-=Math.max(0,camera.far-290)
    frustum=clipped
  }
  view.update(camera,frustum,diagonal,!!env.uniforms?.villageTex)
  // Flat, 128 m terrain tiles often pass Three's sphere test far outside
  // the image. Exclude the mesh on layer 0, not its children. The first
  // tile is also their parent. Sun bakes use separate meshes with all tiles.
  let ridges
  if(blend&&env.terrain?.children.length){
    ridges=tileRidges(env.terrain)?.prepare(camera,diagonal)
    terrainLayer(env.terrain,frustum,ridges)
    for(const tile of env.terrain.children)terrainLayer(tile,frustum,ridges)
  }else if(blend)ridges=visibleTerrain(env.terrain,frustum,m[10]>0,camera,diagonal)
  else fullTerrain(env.terrain)
  visitAreas(solids,view,meshBox,(group,inside)=>{
    for(const mesh of group){
      const box=mesh.geometry.boundingBox
      mesh.visible=inside&&view.intersectsBox(box)
      const {trim,lodBox,distant,range:cut}=mesh.userData
      if(mesh.visible&&(trim||lodBox)){
        const {min,max}=lodBox||box
        const nearest=-(m[2]*(m[2]>0?max.x:min.x)+m[6]*(m[6]>0?max.y:min.y)+m[10]*(m[10]>0?max.z:min.z)+m[14])
        if(lodBox)mesh.visible=distant===(nearest>cut*focal/1.5)
        if(trim&&nearest>trim*focal/1.5)mesh.visible=false
      }
      if(mesh.visible&&ridges?.hidden(box))mesh.visible=false
      if(!env.pages)mesh.distance=mesh.visible?mesh.userData.center.distanceToSquared(eye):Infinity
    }
  })
  if(env.pages)syncScenery(env.pages)
  else solids.sort(nearFirst)
  // Blend WebGL edges against more distant trees. Software cutouts are
  // opaque and benefit from rejecting the nearest hidden pixels first.
  for(const cards of cover.orders)cards.update(eye,view,blend)
  if(cover.grass.visible)cover.updateGrass?.(eye,range)
  if(cover.grass.visible)for(const tile of cover.grass.children){
    const dx=Math.max(0,Math.abs(tile.userData.x-eye.x)-tile.userData.half)
    const dz=Math.max(0,Math.abs(tile.userData.z-eye.z)-tile.userData.half)
    tile.visible=tile.geometry.drawRange?.count!==0&&dx*dx+dz*dz<range*range&&view.intersectsBox(tile.geometry.boundingBox)
  }
}
