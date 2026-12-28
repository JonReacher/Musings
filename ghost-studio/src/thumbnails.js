// Build small catalog cutouts from the game's existing batches, using its
// depth-buffered inspection rasterizer. No separate model or image library.
import {item,rng} from '../../ridgeline/src/world.js'
import {planInteriors} from '../../ridgeline/src/rooms.js'
import {Batch} from '../../ridgeline/src/mesh.js'
import {populate} from '../../ridgeline/src/scenery.js'
import {scrubMap} from '../../ridgeline/src/undergrowth.js'
import {render} from '../../ridgeline/src/studio-raster.js'
import pine from '../../ridgeline/assets/fir.webp'

class Sample extends Batch{
  use(){return this}
  fine(){return this}
  solid(...args){this.box(...args)}
}

const images=new Map()
function sample(k,rotation){
  const canvas=document.createElement('canvas'),w=224,h=152
  canvas.width=w;canvas.height=h
  const ctx=canvas.getContext('2d')
  if(k==='bush'){
    ctx.drawImage(scrubMap().image,21,0,w-42,h)
    return canvas
  }
  const batch=new Sample(),map={version:1,items:[item(k,0,0,rotation)]}
  planInteriors(map)
  populate(map,rng(443),()=>batch)
  const {indices,positions,colors,normals}=batch
  const angle=(k==='truck'||k==='armor'?2.15:.61),tilt=.42
  const sa=Math.sin(angle),ca=Math.cos(angle),st=Math.sin(tilt),ct=Math.cos(tilt)
  const x=[],y=[],z=[],lit=[]
  let minX=Infinity,minY=Infinity,maxX=-Infinity,maxY=-Infinity
  for(let i=0;i<positions.length;i+=3){
    const depth=sa*positions[i]+ca*positions[i+2]
    const u=ca*positions[i]-sa*positions[i+2],v=ct*positions[i+1]-st*depth
    x.push(u);y.push(v);z.push(st*positions[i+1]+ct*depth)
    minX=Math.min(minX,u);maxX=Math.max(maxX,u);minY=Math.min(minY,v);maxY=Math.max(maxY,v)
    const key=-.33*normals[i]+.8*normals[i+1]+.48*normals[i+2]
    const light=.81+.71*Math.max(0,key)
    for(let j=i;j<i+3;j++)lit.push(255*colors[j]*light)
  }
  const scale=.96*Math.min(w/(maxX-minX),h/(maxY-minY))
  const cx=(w-(maxX+minX)*scale)/2,cy=(h+(maxY+minY)*scale)/2
  const pixels=render({parts:[{x,y,z,lit,indices}],w,h,scale,cx,cy,angle,tilt},false)
  ctx.putImageData(new ImageData(pixels,w,h),0,0)
  return canvas
}

export function thumbnail(k,r=0){
  if(k==='fir'){
    const img=new Image()
    img.alt='';img.src=pine
    return img
  }
  const id=k+'-'+r
  if(!images.has(id))images.set(id,sample(k,r))
  const original=images.get(id),copy=original.cloneNode()
  copy.setAttribute('aria-hidden','true')
  copy.getContext('2d').drawImage(original,0,0)
  return copy
}
