// Portable scenery examples. Use the game's placement and interior code,
// with separate batches for the trim and fittings. Only the nearest level
// is exported. Reimport each binary before photographing the result.
import * as T from 'three'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {fieldTypes,rng,item} from '../../src/world.js'
import {earthworks,reshapesGround} from '../../src/earthworks.js'
import {planInteriors} from '../../src/rooms.js'
import {materials,Village} from '../../src/surfaces.js'
import {populate,GLASS,LAMP,LIT_GLASS,STEEL,CARDON} from '../../src/scenery.js'
import {PAINT,ILLUMINATED,art,region} from '../../src/high/paint.js'
import {paintedAtlas} from '../../src/high/atlas.js'
import {firCrown} from '../../src/high/botany.js'
import {scrubMap,packCards} from '../../src/undergrowth.js'
import {broadleafMap,crownCards} from '../../src/high/canopy.js'
import originalPine from '../../assets/fir.webp'

const cam=new T.PerspectiveCamera(30,1.5,.02,520)
const renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true})
renderer.setSize(810,540)
renderer.setClearColor(0,0)
const hemisphere=new T.HemisphereLight(0xf2f9ff,0xdec6ac,1.72)
const direct=new T.DirectionalLight(0xfff0c8,2.45)
direct.position.set(3.5,7,4)
const rim=new T.DirectionalLight(0x95dcfd,1.3)
rim.position.set(-5.4,3,-7)
function inspect(loaded,k){
  const scene=new T.Scene()
  scene.add(hemisphere,direct,rim,loaded)
  const box=new T.Box3().setFromObject(loaded),target=box.getCenter(new T.Vector3()),size=box.getSize(new T.Vector3())
  const yaw=['armor','truck'].includes(k)?-2.32:.591
  const v=new T.Vector3(Math.sin(yaw),k==='desk'?.41:k==='fir'?.07:.345,Math.cos(yaw)).normalize()
  cam.position.copy(target).addScaledVector(v,80);cam.lookAt(target);cam.updateMatrixWorld()
  const bounds=new T.Box3(),vertex=new T.Vector3()
  loaded.traverse(m=>{
    if(!m.geometry)return
    const p=m.geometry.attributes.position
    for(let i=0;i<p.count;i++)bounds.expandByPoint(vertex.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld).applyMatrix4(cam.matrixWorldInverse))
  })
  const actual=bounds.getSize(new T.Vector3())
  const point=bounds.getCenter(new T.Vector3()).applyMatrix4(cam.matrixWorld)
  const distance=Math.max(actual.x/1.5,actual.y)/.5358*1.16+actual.z*.27
  cam.position.copy(point).addScaledVector(v,distance)
  cam.lookAt(point);cam.updateMatrixWorld()
  renderer.render(scene,cam)
  const millimetre=v=>+v.toFixed(3)
  return {preview:renderer.domElement.toDataURL('image/png').split(',')[1],
    size:size.toArray().map(millimetre),bounds:box.min.toArray().map(millimetre)}
}

class Model extends Village{
  constructor(high){
    super(high)
    this.trim=new Village(high)
    this.close=new Village(high)
  }
  solid(...args){this.box(...args)}
  sub(batch){
    batch.location.copy(this.location)
    return batch.use(this.layer,this.repeat)
  }
  fine(){return this.sub(this.trim)}
  detail(){return this.sub(this.close)}
  addTo(root,name){
    for(const [b,suffix] of [[this,''],[this.trim,' trim'],[this.close,' fittings']]){
      if(b.indexCount)root.add(part(b,name+suffix))
    }
  }
}
function canvas(s){
  const a=document.createElement('canvas')
  a.width=a.height=s
  return a
}
const cached=new Map()
function map(name,image,repeat=false){
  const t=new T.CanvasTexture(image)
  t.name=name
  t.flipY=false
  t.colorSpace=T.SRGBColorSpace
  if(repeat)t.wrapS=t.wrapT=T.RepeatWrapping
  return t
}
const surfaceNames=['Bark','Stone','Timber','Stucco','Masonry','Terracotta','Slate']
// Average brightness from the seven outdoor swatches, in display space.
const mean=[.337,.62,.248,.42,.407,.405,.533]
const linear=v=>T.ColorManagement.toWorkingColorSpace(new T.Color(v,v,v),T.SRGBColorSpace).r
function natural(sheet,id){
  const s=512,img=canvas(s),c=img.getContext('2d')
  const source=sheet.surface.image.data,relief=sheet.relief.image.data
  const pixels=c.createImageData(s,s)
  const r0=id*s*s*4
  // Convert the game's neutral material sample to a standard base-colour
  // texture. Bake coarse surface relief into the albedo for portable use.
  for(let j=0;j<s*s;j++){
    const p=r0+4*j,x=j%s,y=(j/s)|0
    const q=id*256*256*4+4*((x>>1)+(y>>1)*256)
    const l=source[p]*.28+source[p+1]*.58+source[p+2]*.14
    const contrast=id===3?.4:.9
    const light=.65+.35*relief[q+2]/255
    for(let t=0;t<3;t++){
      const grain=(.61*l+.39*source[p+t])/mean[id]/255
      const ratio=(1+contrast*(Math.min(1.85,Math.max(.18,grain))-1))*light
      pixels.data[4*j+t]=255*ratio/1.353
    }
    pixels.data[4*j+3]=255
  }
  c.putImageData(pixels,0,0)
  return map(surfaceNames[id],img,true)
}
const cellNames=Object.keys(art)
function painted(id){
  const [x,y,s]=region(id),img=canvas(s)
  img.getContext('2d').drawImage(paintedAtlas().image,x,y,s,s,0,0,s,s)
  return map(cellNames[id],img)
}
const labels={'-1':'Pigment','-2':'Window glass','-3':'Lantern','-3.25':'Lit glass','-4':'Steel',
  '-5':'Beam','-6':'Cargo','-7':'Flap','-8':'Tailgate','-9':'Lashing','-10':'Cardón'}
function material(id,cell,sheet,high){
  const key=id+'-'+cell+'-'+high
  if(cached.has(key))return cached.get(key)
  const p=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.84,metalness:0})
  const decal=id===PAINT||id===ILLUMINATED
  p.name=decal?cellNames[cell]:surfaceNames[id]||labels[id]||'Surface '+id
  if(decal){
    p.map=painted(cell)
    p.roughness=cell===art.cab||cell===art.window?.275:.674
  }else if(id>=0){
    p.map=natural(sheet,id)
  }else if(id===STEEL){p.metalness=.34;p.roughness=.54}
  else if(id===GLASS||id===LIT_GLASS){p.metalness=.16;p.roughness=.17}
  else if(id===CARDON){p.roughness=.73}
  if(id===ILLUMINATED){
    p.emissive.set(0xe6dcc4);p.emissiveMap=p.map;p.emissiveIntensity=.41
  }else if(id===LAMP||id===LIT_GLASS){p.emissive.set(0xf9a855);p.emissiveIntensity=.245}
  cached.set(key,p)
  return p
}
const cells=Object.values(art).map(id=>[...region(id),id])
function materialID(id,u,v){
  if(id!==PAINT&&id!==ILLUMINATED)return -1
  const x=u*1024,y=v*1024
  const box=cells.find(([a,b,s])=>x>=a&&x<a+s&&y>=b&&y<b+s)
  if(!box)throw Error('Atlas boundary '+[x,y])
  return box[3]
}
function part(b,name){
  const {attributes,index}=b.geometry()
  const p=attributes.position.array,n=attributes.normal.array,c=attributes.color.array
  const coords=attributes.grain.array,idx=index.array
  if(p.length!==n.length||n.length!==coords.length||p.length!==c.length)throw Error(name+' arrays')
  const group=new T.Group(),pieces=new Map(),sheet=materials(b.high)
  group.name=name
  for(let j=0;j<idx.length;j+=3){
    const start=idx[j]*3,id=coords[start+2],cell=materialID(id,coords[start],coords[start+1])
    const mat=material(id,cell,sheet,b.high)
    if(!pieces.has(mat))pieces.set(mat,{ps:[],ns:[],cs:[],uv:[],order:[],entries:new Map()})
    const {ps,ns,cs,uv,order,entries}=pieces.get(mat)
    for(let s=j;s<j+3;s++){
      const i=idx[s]*3
      let k=entries.get(i)
      if(k===undefined){
        k=ps.length/3;entries.set(i,k)
        const len=Math.hypot(n[i],n[i+1],n[i+2])
        if(!Number.isFinite(len))throw Error('Invalid normal')
        if(!len)ns.push(0,1,0)
        else ns.push(n[i]/len,n[i+1]/len,n[i+2]/len)
        ps.push(p[i],p[i+1],p[i+2])
        const gain=(id>=0&&id<7)?1.323:1
        for(let channel=0;channel<3;channel++)cs.push(linear(Math.min(1,Math.max(0,c[i+channel]*gain))))
        const u=coords[i],v=coords[i+1]
        if(mat.map){
          if(cell!==-1){
            if(materialID(id,u,v)!==cell)throw Error('Crossed atlas seam')
            const [x,y,size]=region(cell)
            uv.push((u*1024-x)/size,(v*1024-y)/size)
          }else uv.push(u,v)
        }
      }
      order.push(k)
    }
  }
  for(const [material,{ps,ns,cs,uv,order}] of pieces){
    if(![ps,ns,cs,uv].every(a=>a.every(Number.isFinite)))throw Error('NaN '+name)
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(ps,3))
    g.setAttribute('color',new T.Float32BufferAttribute(cs,3))
    g.setAttribute('normal',new T.Float32BufferAttribute(ns,3))
    if(uv.length)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    g.setIndex(order)
    const mesh=new T.Mesh(g,material)
    mesh.name=name+' · '+material.name
    group.add(mesh)
  }
  return group
}

// The runtime varies card dimensions with its map-wide random stream.
// Use one representative crown and four windless brush cards in a GLB.
async function leaves(high,fir,angle,tree){
  let img
  if(tree)img=(high?broadleafMap('europe'):scrubMap('europe')).image
  else if(!fir)img=scrubMap('classic',high).image
  else if(high)img=firCrown().image
  else{
    img=new Image()
    img.src=originalPine
    await img.decode()
  }
  const p=[],uv=[],ix=[]
  const card=(x,y,z,w,h,r,rows,lean=0,roll=0)=>{
    const c=Math.cos(r),s=Math.sin(r),a=c*w,b=s*w
    for(const [v,t,ty=1-v] of rows){
      const top=y+h*v,k=p.length/3,dx=s*lean*(v-.5),dz=-c*lean*(v-.5)
      p.push(x-a*t+dx,top-roll,z-b*t+dz,x+a*t+dx,top+roll,z+b*t+dz)
      uv.push(.5-t,ty,.5+t,ty)
      if(v!==rows[0][0])ix.push(k-2,k-1,k+1,k-2,k+1,k)
    }
  }
  if(tree){
    const cards=high?crownCards:packCards
    cards(tree,()=>0,(x,y,z,w,h,r,light,u,top,bottom,u0,raised,lean,roll)=>
      card(x,y,z,w,h,r,[[0,.5,bottom],[1,.5,top]],lean,roll))
  }else if(fir){
    for(let n=0;n<2;n++)card(0,-.18,0,5.89,12.7,angle+n*Math.PI*.5,[[.123,.4],[.62,.4],[1,.078]])
  }else for(let n=0;n<4;n++)card(Math.sin(2*n)*.45,-.17,Math.cos(2*n)*.42,2.44,1.66+.18*Math.sin(n*2),n*Math.PI*.25,[[0,.5],[1,.5]])
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(ix);g.computeVertexNormals()
  const name=fir?'Needle clusters':'Foliage'
  const m=new T.MeshStandardMaterial({side:T.DoubleSide,roughness:.97,alphaTest:.36,map:map(name,img)})
  m.name=name
  const mesh=new T.Mesh(g,m)
  mesh.name=name
  return mesh
}
function count(o){
  let triangles=0,nodes=0
  o.traverse(m=>{if(m.geometry){nodes++;triangles+=(m.geometry.index?.count??m.geometry.attributes.position.count)/3}})
  return {triangles,nodes}
}
async function check(sheet){
  for(let n=0;n<100;n++){
    if(sheet.surface.userData.ready&&sheet.relief.userData.ready)return
    await new Promise(r=>setTimeout(r,100))
  }
  throw Error('Missing textures')
}
// PNG encoders complete out of order. Place those final, padded views in
// material order, preserving every accessor, texture and embedded byte.
function orderImages(buffer){
  const data=new DataView(buffer),length=data.getUint32(12,true)
  const doc=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,20,length)))
  if(!doc.images?.length)return buffer
  const first=doc.bufferViews.length-doc.images.length
  const images=doc.bufferViews.slice(first)
  const offset=images[0].byteOffset
  const bin=new Uint8Array(buffer,28+length)
  const arranged=bin.slice()
  let start=offset
  for(const [i,item] of doc.images.entries()){
    const v=images[item.bufferView-first]
    if(!v||v.byteLength%4)throw Error('Unexpected PNG buffer')
    arranged.set(bin.subarray(v.byteOffset,v.byteOffset+v.byteLength),start)
    doc.bufferViews[first+i]={...v,byteOffset:start}
    item.bufferView=first+i
    start+=v.byteLength
  }
  if(start!==bin.length)throw Error('Unexpected GLB layout')
  const json=new TextEncoder().encode(JSON.stringify(doc)),size=(json.length+3)&~3
  const out=new Uint8Array(28+size+bin.length),header=new DataView(out.buffer)
  out.set(new Uint8Array(buffer,0,20))
  header.setUint32(8,out.length,true)
  header.setUint32(12,size,true)
  out.fill(32,20,20+size);out.set(json,20)
  out.set(new Uint8Array(buffer,20+length,8),20+size)
  out.set(arranged,28+size)
  return out.buffer
}
export async function make([k,high]){
  await check(materials(high))
  const root=new T.Group(),name=fieldTypes[k][0],main=new Model(high),room=new Model(high),trees=[],bushes=[]
  root.name=name;root.userData={application:'Ghost Commander & Ghost Studio',quality:high?'High':'Basic',id:k,units:'m'}
  const level={version:1,seed:443,items:[item(k,0,0,0)],terrain:{height:()=>0,bound:112}}
  // A standalone earthwork needs the part of the terrain that would
  // ordinarily be drawn underneath it. The game uses this same lattice.
  if(reshapesGround(k)){
    main.catalog=true
    level.terrain=earthworks(level.terrain,level.items)
  }
  planInteriors(level)
  populate(level,rng(443),(x,z,kind)=>kind==='interior'?room:main,trees,bushes,[])
  main.addTo(root,'Exterior')
  room.addTo(root,'Interior')
  if(trees.length)root.add(await leaves(high,true,trees[0].angle))
  if(bushes.length)root.add(await leaves(high,false))
  if(k==='hedge'||k==='oak'||k==='poplar')root.add(await leaves(high,false,0,level.items[0]))
  const bytes=orderImages(await new GLTFExporter().parseAsync(root,{binary:true,onlyVisible:true}))
  const {scene}=await new GLTFLoader().parseAsync(bytes,'')
  const info=count(root),copy=count(scene)
  if(info.triangles!==copy.triangles||info.nodes!==copy.nodes||!info.triangles)throw Error('Geometry mismatch '+k)
  const {size,bounds,preview}=inspect(scene,k)
  const loaded=await new Promise((resolve,reject)=>{
    const reader=new FileReader()
    reader.onload=()=>resolve(reader.result.split(',')[1])
    reader.onerror=()=>reject(reader.error)
    reader.readAsDataURL(new Blob([bytes]))
  })
  for(const a of [root,scene])a.traverse(m=>{m.geometry?.dispose()})
  scene.traverse(m=>{if(m.material){m.material.map?.dispose();m.material.dispose()}})
  return {asset:{id:k,name,size,bounds,interior:!!room.indexCount,...info,bytes:bytes.byteLength},loaded,preview}
}
