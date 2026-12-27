import * as T from 'three'
import {itemModel} from './weapon-models.js'
import {WEAPONS} from './kits.js'

// Render each item once, independently of the mission renderer. Orthographic
// projection keeps the comparison at a consistent angle. Sorting by average
// face depth leaves gaps where trim meets a long side, so depth test per pixel.
const previews=new Map()
function preview(id){
  const model=itemModel(id)
  const angle=model.userData.handheld?1.23:.19,tilt=.24
  const right=new T.Vector3(Math.sin(angle),0,Math.cos(angle))
  const front=new T.Vector3(-right.z*Math.cos(tilt),Math.sin(tilt),right.x*Math.cos(tilt))
  const up=front.clone().cross(right)
  const project=new T.Matrix4().makeBasis(right,up,front).transpose()
  const parts=[]
  const bounds=new T.Box3()
  if(id==='knife')model.rotation.z=Math.PI/2
  model.updateMatrixWorld()
  model.traverse(mesh=>{
    if(!mesh.isMesh)return
    const g=mesh.geometry
    g.applyMatrix4(new T.Matrix4().multiplyMatrices(project,mesh.matrixWorld))
    g.computeBoundingBox()
    bounds.union(g.boundingBox)
    parts.push(g)
  })
  const {min,max}=bounds
  // Bound both axes. A very tall replacement or an edge-on detail should
  // never allocate an unbounded canvas just to fit its projected width.
  const scale=Math.min((WEAPONS[id]?1280:420)/Math.max(1e-6,max.x-min.x),1280/Math.max(1e-6,max.y-min.y))
  const canvas=document.createElement('canvas')
  const w=canvas.width=Math.ceil((max.x-min.x)*scale)+2
  const h=canvas.height=Math.ceil((max.y-min.y)*scale)+2
  const ctx=canvas.getContext('2d'),image=ctx.createImageData(w,h)
  const rgba=image.data,depth=new Float32Array(w*h)
  depth.fill(-Infinity)
  for(const g of parts){
    const {position,normal,color,surface}=g.attributes,index=g.index.array
    const x=new Float32Array(position.count),y=new Float32Array(position.count)
    for(let i=0;i<x.length;i++){
      x[i]=(position.getX(i)-min.x)*scale+1
      y[i]=(max.y-position.getY(i))*scale+1
    }
    for(let i=0;i<index.length;i+=3){
      const a=index[i],b=index[i+1],c=index[i+2],ax=x[a],ay=y[a]
      const dx=x[b]-ax,dy=y[b]-ay,ex=x[c]-ax,ey=y[c]-ay
      const area=dx*ey-dy*ex
      if(area>=-.05)continue
      const x0=Math.floor(Math.min(ax,x[b],x[c])),x1=Math.ceil(Math.max(ax,x[b],x[c]))
      const y0=Math.floor(Math.min(ay,y[b],y[c])),y1=Math.ceil(Math.max(ay,y[b],y[c]))
      const z=position.getZ(a),dz=position.getZ(b)-z,ez=position.getZ(c)-z
      const nx=normal.getX(a),ny=normal.getY(a),nz=normal.getZ(a)
      const key=Math.max(0,ny*.83+nz*.52-nx*.28)
      const light=147+key*208+ny*38
      const rim=Math.pow(1-Math.abs(nz),3)*36
      const shine=surface.getY(a)*Math.pow(Math.max(0,ny*.59+nz*.8-nx*.11),12)*74
      const r=color.getX(a)*light+rim+shine,gc=color.getY(a)*light+rim*1.1+shine,bv=color.getZ(a)*light+rim*1.2+shine
      for(let j=y0;j<y1;j++)for(let k=x0;k<x1;k++){
        const u=k+.5-ax,v=j+.5-ay
        const s=(u*ey-v*ex)/area,t=(dx*v-dy*u)/area
        if(s<0||t<0||s+t>1)continue
        const d=z+dz*s+ez*t,at=k+w*j
        if(depth[at]>=d)continue
        depth[at]=d
        rgba[at*4]=r;rgba[at*4+1]=gc;rgba[at*4+2]=bv;rgba[at*4+3]=255
      }
    }
    g.dispose()
  }
  model.material.dispose()
  ctx.putImageData(image,0,0)
  return canvas
}

export function drawItem(canvas,id){
  if(!previews.has(id))previews.set(id,preview(id))
  const source=previews.get(id),dpr=Math.min(devicePixelRatio,2)
  const width=Math.max(1,Math.round(canvas.clientWidth*dpr)),height=Math.max(1,Math.round(canvas.clientHeight*dpr))
  canvas.width=width;canvas.height=height
  const scale=Math.min(width/source.width,height/source.height)
  const w=source.width*scale,h=source.height*scale
  const ctx=canvas.getContext('2d')
  ctx.imageSmoothingQuality='high'
  ctx.drawImage(source,(width-w)/2,(height-h)/2,w,h)
}
