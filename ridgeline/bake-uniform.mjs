// Build-only ambient occlusion for the folded cloth and equipment. The
// silhouette changes with each animation, so count only nearby surfaces.
import {Box3,Vector3} from 'three'
import {decodeUniform} from './src/rig.js'

const count=64, size=384
function bake({position,normals,indices,dyes}){
  const box=new Box3().setFromArray(position),centre=box.getCenter(new Vector3())
  const scale=(size-2)/box.getSize(new Vector3()).length()
  const map=new Float32Array(size*size),p=new Float32Array(position.length)
  const total=new Float32Array(p.length/3),blocked=total.slice()
  const sun=new Vector3(),xAxis=new Vector3(),yAxis=new Vector3(),point=new Vector3()
  // Orthographic depth maps from a Fibonacci sphere. The bounding box
  // diagonal leaves a one-pixel margin for all rotations of the model.
  for(let step=0;step<count;step++){
    sun.setFromSphericalCoords(1,Math.acos(1-(2*step+1)/count),step*2.39996323)
    xAxis.set(sun.z,0,-sun.x).normalize()
    yAxis.crossVectors(sun,xAxis)
    for(let i=0;i<p.length;i+=3){
      point.fromArray(position,i).sub(centre)
      p[i]=size*.5+point.dot(xAxis)*scale
      p[i+1]=size*.5+point.dot(yAxis)*scale
      p[i+2]=point.dot(sun)
    }
    map.fill(-Infinity)
    for(let j=0;j<indices.length;j+=3){
      const a=indices[j]*3,b=indices[j+1]*3,c=indices[j+2]*3
      const x0=p[a],y0=p[a+1],z0=p[a+2]
      const dx=p[b]-x0,dy=p[b+1]-y0,ex=p[c]-x0,ey=p[c+1]-y0
      const det=dx*ey-dy*ex
      if(det<=1e-6)continue
      const left=Math.ceil(Math.min(x0,p[b],p[c])),right=Math.max(x0,p[b],p[c])
      const top=Math.ceil(Math.min(y0,p[b+1],p[c+1])),bottom=Math.max(y0,p[b+1],p[c+1])
      for(let y=top;y<=bottom;y++)for(let x=left;x<=right;x++){
        const u=(x-x0)*ey-(y-y0)*ex,v=(y-y0)*dx-(x-x0)*dy
        if(u<0||v<0||u+v>det)continue
        const z=z0+(u*(p[b+2]-z0)+v*(p[c+2]-z0))/det
        const k=y*size+x
        if(z>map[k])map[k]=z
      }
    }
    for(let i=0,j=0;i<p.length;i+=3,j++){
      const cosine=point.fromArray(normals,i).dot(sun)
      if(cosine<=0)continue
      total[j]+=cosine
      const depth=map[Math.round(p[i+1])*size+Math.round(p[i])]-p[i+2]
      // Offset the receiver 5 mm along its normal to avoid self-shadow.
      if(depth*cosine>.005&&depth<.22)blocked[j]+=cosine*(1-depth/.22)
    }
  }
  // Keep the team dye in _KIT.x. Quantize the light factor in _KIT.y
  // so it compresses well, including the many fully exposed vertices.
  for(let i=0;i<total.length;i++){
    const ao=blocked[i]/(total[i]||1)
    dyes[i*4+1]=Math.round(64*(1.055-Math.min(.36,ao*.63)))
  }
}
export function bakeUniform(source){
  const bytes=new Uint8Array(source)
  for(const lod of decodeUniform(bytes).lods)bake(lod)
  return bytes
}
