// Build small catalog cutouts from the game's existing batches, using its
// depth-buffered inspection rasterizer. No separate model or image library.
import {BufferGeometry,DoubleSide,Float32BufferAttribute,Mesh,MeshBasicMaterial} from 'three'
import {item,rng} from '../../ridgeline/src/world.js'
import {planInteriors} from '../../ridgeline/src/rooms.js'
import {Batch} from '../../ridgeline/src/mesh.js'
import {populate} from '../../ridgeline/src/scenery.js'
import {scrubMap} from '../../ridgeline/src/undergrowth.js'
import {firCrown} from '../../ridgeline/src/high/botany.js'
import {paintedAtlas} from '../../ridgeline/src/high/atlas.js'
import {PAINT,ILLUMINATED} from '../../ridgeline/src/high/paint.js'
import {render} from '../../ridgeline/src/studio-raster.js'
import pine from '../../ridgeline/assets/fir.webp'

class Sample extends Batch{
  use(){return this}
  fine(){return this}
  solid(...args){this.box(...args)}
}

// Keep the sample in a single batch without the scene's LOD and occlusion
// machinery. Only painted faces need UVs for these small cutouts.
class DetailedSample extends Sample{
  high=true
  decals=[]
  detail(){return this}
  use(surface,scale=1,layer=surface){this.layer=layer;this.repeat=scale;return this}
  put(g,...args){
    const start=this.positions.length
    super.put(g,...args)
    const {uv,shade,patina}=g.attributes
    if(this.layer===PAINT||this.layer===ILLUMINATED){
      for(let i=0,j=start;i<uv.count;i++,j+=3){
        this.decals[j]=uv.getX(i);this.decals[j+1]=uv.getY(i);this.decals[j+2]=this.layer
      }
    }
    if(shade)for(let i=0,j=start;i<shade.count;i++,j+=3){
      const f=shade.getX(i)
      this.colors[j]*=f*(patina?.getX(i)??1)
      this.colors[j+1]*=f*(patina?.getY(i)??1)
      this.colors[j+2]*=f*(patina?.getZ(i)??1)
    }
  }
}

// The game batches scenery by tile. Keep one shared copy of the detailed
// silhouettes so an editor ray can still identify a roof or a steeple.
// Use generous handles on foliage, thin fence rails and distant posts.
const shapes=new Map()
const handles=new Set(['fir','bush','rock','palm','cactus','sign','mast','fence','oak','poplar','lampPost','wire','blaze','crater','redoubt','casemate','reeds','hedge','banana'])
const material=new MeshBasicMaterial({side:DoubleSide})
function pickGeometry(batch){
  const g=new BufferGeometry()
  g.setIndex(batch.indices)
  g.setAttribute('position',new Float32BufferAttribute(batch.positions,3))
  g.computeBoundingBox()
  return g
}
const key=(k,high)=>high?'high-'+k:k
function model(k,rotation,high){
  const batch=high?new DetailedSample():new Sample(),map={version:1,items:[item(k,0,0,rotation)],terrain:{height:()=>0}}
  batch.catalog=true
  planInteriors(map)
  populate(map,rng(443),()=>batch)
  const id=key(k,high)
  if(!rotation&&!handles.has(k)&&!shapes.has(id))shapes.set(id,pickGeometry(batch))
  return batch
}

export function pickMesh(o,fit,terrain,quality='basic'){
  if(handles.has(o.k))return null
  const high=quality==='high',id=key(o.k,high)
  // A flat catalogue shape cannot pick a downhill foundation, a stepped
  // wall or individually seated wheels. Generate those in world space.
  if(fit.skirt||fit.wheels||o.k==='wall'||o.k==='adobe'){
    const batch=high?new DetailedSample():new Sample()
    populate({version:1,items:[o],terrain},rng(443),()=>batch)
    return new Mesh(pickGeometry(batch),material)
  }
  if(!shapes.has(id))model(o.k,0,high)
  const mesh=new Mesh(shapes.get(id),material)
  if(fit.matrix)mesh.applyMatrix4(fit.matrix)
  else{
    mesh.position.set(o.x,fit.y,o.z)
    mesh.rotation.y=-Math.PI*o.r/2
    mesh.scale.setScalar(o.s)
  }
  mesh.updateMatrixWorld()
  return mesh
}

const images=new Map()
function sample(k,rotation,high){
  const canvas=document.createElement('canvas'),w=224,h=152
  canvas.width=w;canvas.height=h
  const ctx=canvas.getContext('2d')
  if(k==='bush'){
    ctx.drawImage(scrubMap('classic',high).image,21,0,w-42,h)
    return canvas
  }
  if(k==='fir'){
    ctx.drawImage(firCrown().image,0,0,1024,1578,57,0,110,h)
    ctx.fillStyle='#715337';ctx.fillRect(w*.5-2,h-38,4,34)
    return canvas
  }
  const {indices,positions,colors,normals,decals}=model(k,rotation,high)
  const paint=decals?.length?paintedAtlas().userData.samples:null
  const angle=(k==='truck'||k==='armor'||k==='jeep'?2.15:.61),tilt=.42
  const sa=Math.sin(angle),ca=Math.cos(angle),st=Math.sin(tilt),ct=Math.cos(tilt)
  const x=[],y=[],z=[],lit=[]
  let minX=Infinity,minY=Infinity,maxX=-Infinity,maxY=-Infinity
  for(let i=0;i<positions.length;i+=3){
    const depth=sa*positions[i]+ca*positions[i+2]
    const u=ca*positions[i]-sa*positions[i+2],v=ct*positions[i+1]-st*depth
    x.push(u);y.push(v);z.push(st*positions[i+1]+ct*depth)
    minX=Math.min(minX,u);maxX=Math.max(maxX,u);minY=Math.min(minY,v);maxY=Math.max(maxY,v)
    const key=-.33*normals[i]+.8*normals[i+1]+.48*normals[i+2]
    const light=decals?.[i+2]===ILLUMINATED?1.09:.81+.71*Math.max(0,key)
    for(let j=i;j<i+3;j++)lit.push(255*colors[j]*light)
  }
  const scale=.96*Math.min(w/(maxX-minX),h/(maxY-minY))
  const cx=(w-(maxX+minX)*scale)/2,cy=(h+(maxY+minY)*scale)/2
  const pixels=render({parts:[{x,y,z,lit,indices,paint,decals}],w,h,scale,cx,cy,angle,tilt},false)
  ctx.putImageData(new ImageData(pixels,w,h),0,0)
  return canvas
}

export function thumbnail(k,r=0,quality='basic'){
  const high=quality==='high'
  if(k==='fir'&&!high){
    const img=new Image()
    img.alt='';img.src=pine
    return img
  }
  const id=key(k,high)+'-'+r
  if(!images.has(id))images.set(id,sample(k,r,high))
  const original=images.get(id),copy=original.cloneNode()
  copy.setAttribute('aria-hidden','true')
  copy.getContext('2d').drawImage(original,0,0)
  return copy
}
