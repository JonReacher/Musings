import * as T from 'three'

// CPU batch builder. Static meshes share a single material, with colours in sRGB.
const boxGeo=new T.BoxGeometry(), ball=new T.IcosahedronGeometry(1,0), sphere=new T.IcosahedronGeometry(1,1)
// The paired faces of a box are ordered X, Y, Z. Reuse the subsets and
// omit their unused vertices as well as the triangles.
const boxes={7:boxGeo}
function boxFaces(mask){
  if(!boxes[mask]){
    const part=new T.BufferGeometry(),indices=[]
    for(const [key,attr] of Object.entries(boxGeo.attributes)){
      const a=[]
      for(let i=0;i<attr.count;i++)if(mask&(1<<(i>>3))){
        for(let j=0;j<attr.itemSize;j++)a.push(attr.array[i*attr.itemSize+j])
      }
      part.setAttribute(key,new T.Float32BufferAttribute(a,attr.itemSize))
    }
    const n=part.attributes.position.count
    for(let i=0;i<n;i+=4)indices.push(i,i+2,i+1,i+2,i+3,i+1)
    part.setIndex(indices)
    boxes[mask]=part
  }
  return boxes[mask]
}
const cyl=new Map()
function cylinder(top,n,open=false){
  const key=(open?-1:1)*(top*1000+n)
  if(!cyl.has(key))cyl.set(key,new T.CylinderGeometry(top,1,1,n,1,open))
  return cyl.get(key)
}
const axis=new T.Vector3(0,1,0),a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),q=new T.Quaternion(),e=new T.Euler(),t=new T.Matrix4()
export const rad=n=>n*Math.PI/180
export const tint=(rgb,k)=>(Math.min(255,(rgb>>16)*k)<<16)|(Math.min(255,((rgb>>8)&255)*k)<<8)|Math.min(255,(rgb&255)*k)|0
export class Batch {
  constructor(){
    this.positions=[];this.colors=[];this.normals=[];this.indices=[]
    this.matrix=new T.Matrix4();this.normal=new T.Matrix3();this.location=new T.Matrix4()
  }
  at(x,y,z,yaw=0,s=1){
    this.location.makeRotationY(yaw).scale(c.set(s,s,s)).setPosition(x,y,z)
    return this
  }
  compose(x,y,z,sx,sy,sz,rx,ry,rz,quat){
    return this.matrix.multiplyMatrices(this.location,t.compose(a.set(x,y,z),quat||q.setFromEuler(e.set(rx,ry,rz)),b.set(sx,sy,sz)))
  }
  put(g,x,y,z,sx,sy,sz,col,rx=0,ry=0,rz=0,quat=null){
    const start=this.positions.length/3
    const m=this.compose(x,y,z,sx,sy,sz,rx,ry,rz,quat)
    const nm=this.normals&&this.normal.getNormalMatrix(m)
    const p=g.attributes.position,n=g.attributes.normal,idx=g.index
    const r=(col>>16&255)/255,v=(col>>8&255)/255,w=(col&255)/255
    for(let i=0;i<p.count;i++){
      a.fromBufferAttribute(p,i).applyMatrix4(m)
      this.positions.push(a.x,a.y,a.z)
      if(nm){
        b.fromBufferAttribute(n,i).applyNormalMatrix(nm)
        this.normals.push(b.x,b.y,b.z);this.colors.push(r,v,w)
      }
      if(!idx)this.indices.push(start+i)
    }
    if(idx)for(let i=0;i<idx.count;i++)this.indices.push(start+idx.array[i])
  }
  box(x,y,z,w,h,d,col,rx=0,ry=0,rz=0,mask=7){this.put(boxFaces(mask),x,y,z,w,h,d,col,rx,ry,rz)}
  oval(x,y,z,sx,sy,sz,col,detail=false,rx=0,ry=0,rz=0){this.put(detail?sphere:ball,x,y,z,sx,sy,sz,col,rx,ry,rz)}
  tube(x,y,z,r,h,col,top=1,n=8,rx=0,ry=0,rz=0){this.put(cylinder(top,n),x,y,z,r,h,r,col,rx,ry,rz)}
  rod(x,y,z,u,v,w,r,col,top=1,n=7,open=false){
    const dir=c.set(u-x,v-y,w-z),len=dir.length()
    if(len<.0001)return
    const quat=q.setFromUnitVectors(axis,dir.normalize())
    this.put(cylinder(top,n,open),(x+u)/2,(y+v)/2,(z+w)/2,r,len,r,col,0,0,0,quat)
  }
  tri(ax,ay,az,bx,by,bz,cx,cy,cz,col){
    const start=this.positions.length/3
    a.set(ax,ay,az).applyMatrix4(this.location)
    b.set(bx,by,bz).applyMatrix4(this.location)
    c.set(cx,cy,cz).applyMatrix4(this.location)
    this.positions.push(a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z)
    this.indices.push(start,start+1,start+2)
    if(!this.normals)return
    b.sub(a).cross(c.sub(a)).normalize()
    for(let j=0;j<3;j++){
      this.colors.push((col>>16&255)/255,(col>>8&255)/255,(col&255)/255)
      this.normals.push(b.x,b.y,b.z)
    }
  }
  geometry(){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(this.positions,3))
    g.setAttribute('normal',new T.Float32BufferAttribute(this.normals,3))
    g.setAttribute('color',new T.Float32BufferAttribute(this.colors,3))
    g.setIndex(this.indices)
    return g
  }
  mesh(mat){return new T.Mesh(this.geometry(),mat)}
}
export function disposeTree(root,keepMaterials=[]){
  const geos=new Set(),mats=new Set()
  root.traverse(node=>{
    if(node.isBatchedMesh)node.dispose()
    else if(node.geometry)geos.add(node.geometry)
    if(node.material)mats.add(node.material)
  })
  for(const g of geos)g.dispose()
  for(const m of mats)if(!keepMaterials.includes(m))m.dispose()
  root.clear()
}
export function makeTexture(width,height,draw,repeat=false,contextOptions){
  const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height
  const ctx=canvas.getContext('2d',contextOptions)
  draw(ctx,width,height)
  const tex=new T.CanvasTexture(canvas)
  tex.flipY=false
  if(repeat){tex.wrapS=T.RepeatWrapping;tex.wrapT=T.RepeatWrapping}
  return tex
}
