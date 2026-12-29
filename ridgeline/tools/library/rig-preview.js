// Browser half of the character export. Sample the game's field fabrics,
// then check every GLB and animation with the same independent glTF reader.
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {fieldAtlas} from '../../src/field-atlas.js'
const decode=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))
export async function swatches([jpeg,high]){
  const atlas=fieldAtlas(decode(jpeg),high)
  for(let i=0;!atlas.userData.ready;i++){
    if(i>200||atlas.userData.failed)throw Error('Uniform swatches did not load')
    await new Promise(r=>setTimeout(r,50))
  }
  const {width,height,depth,data}=atlas.image
  const canvas=document.createElement('canvas'),pixels=width*height*4
  canvas.width=width;canvas.height=height
  const c=canvas.getContext('2d')
  return Array.from({length:depth},(_,i)=>{
    c.putImageData(new ImageData(new Uint8ClampedArray(data.buffer,i*pixels,pixels),width,height),0,0)
    return canvas.toDataURL('image/png').split(',')[1]
  })
}
const renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true})
renderer.setClearColor(0,0)
const camera=new T.PerspectiveCamera(29,1.5,.03,18)
renderer.setSize(1080,720)
const hemi=new T.HemisphereLight(0xf6fdff,0xe2cec1,1.59)
const sun=new T.DirectionalLight(0xfff1d9,2.72),rim=new T.DirectionalLight(0xb4edff,1.74)
sun.position.set(-3.7,5,-4);rim.position.set(2.5,3,5)
export async function inspect([b64,id]){
 const {scene:root,animations}=await new GLTFLoader().parseAsync(decode(b64).buffer,'')
 const mixer=new T.AnimationMixer(root)
 const scene=new T.Scene()
 const scout=id==='scout'
 scene.add(root,hemi,sun,rim)
 const meshes=[],bones=[]
 root.traverse(m=>{
   if(m.isMesh)meshes.push(m)
   if(m.isBone)bones.push(m)
 })
 const body=meshes.filter(m=>m.isSkinnedMesh)
 const triangles=body.reduce((s,m)=>s+m.geometry.index.count/3,0)
 // Check frame data for the entire clip, including magazine and prop handoffs.
 const clips=[]
 for(const clip of animations){
   const action=mixer.clipAction(clip).play()
   if(!clip.validate()||!Number.isFinite(clip.duration)||clip.duration<=0)throw Error('Bad duration')
   const sample=new T.Vector3()
   for(let i=0;i<=24;i++){
     mixer.setTime(clip.duration*i/24)
     root.updateMatrixWorld(true)
     for(const m of bones)if(!m.matrixWorld.elements.every(Number.isFinite))throw Error('Invalid bone '+m.name)
     for(const mesh of body){
       const idx=mesh.geometry.index,step=Math.ceil(idx.count/53)
       for(let j=i;j<idx.count;j+=step){
         mesh.getVertexPosition(idx.getX(j),sample)
         if(!(sample.length()<4.5))throw Error('Bad skin '+[clip.name,mesh.name,i,j,sample.toArray()])
       }
     }
   }
   clips.push({name:clip.name,seconds:+clip.duration.toFixed(4),tracks:clip.tracks.length})
   action.stop()
 }
 const clip=animations.find(c=>c.name===(scout?'Scout idle':'Idle'))
 mixer.clipAction(clip).play();mixer.setTime(.3);root.updateMatrixWorld(true)
 const pitch=.085
 const angle=({alpha:-.49,bravo:.52,guard:-.31,lookout:.26,patrol:-.67,sentry:.49,scout:-.34})[id]??.37
 const target=new T.Vector3(0,1.30,scout?-.06:-.205)
 camera.position.copy(target).addScaledVector(new T.Vector3(Math.sin(angle),pitch,-Math.cos(angle)).normalize(),2.45)
 camera.lookAt(target);renderer.render(scene,camera)
 const preview=renderer.domElement.toDataURL('image/png').split(',')[1]
 mixer.stopAllAction();mixer.uncacheRoot(root)
 for(const m of meshes){m.geometry.dispose();m.material.map?.dispose();m.material.dispose();m.skeleton?.dispose()}
 return {preview,triangles,bones:bones.length,clips}
}
