import * as T from 'three'
import {itemModel,attachmentModel,setBipod} from './weapon-models.js'
import {ARMORY} from './arsenal.js'
import {flipSight} from './weapons/sights.js'
import {render} from './studio-raster.js'
import {refine,cancelRefine} from './studio-refine.js'

// A small orthographic studio that works before the user chooses a renderer,
// including on machines where creating a WebGL context is unsafe. The mesh
// and its surface channels are the ones used in the mission.
const inspected=new Map(),thumbnails=new Map()
const basicMaterial=new T.MeshBasicMaterial(),highMaterial=new T.MeshBasicMaterial()
highMaterial.userData.highAssets=true
function acquire(item,small,part,open,braced,high){
  const material=high?highMaterial:basicMaterial
  const key=(part?item.key+'/'+part:open?item.key+'/open':item.key||item)+(braced?'/braced':'')+(high?'/high':'')
  if(!small&&inspected.has(key))return inspected.get(key)
  const model=part?attachmentModel(item,part,material):itemModel(item,material,small?2:0)
  if(!model)return null
  if(item==='knife'||item==='6kh5')model.rotation.set(0,-Math.PI/2,Math.PI/2,'YXZ')
  const tube=open&&model.getObjectByName('Magnifier')
  if(tube)flipSight(tube,1)
  if(braced)setBipod(model,1)
  model.updateMatrixWorld()
  const parts=[]
  model.traverse(mesh=>{
    if(!mesh.isMesh)return
    const g=mesh.geometry
    g.applyMatrix4(mesh.matrixWorld)
    const {position,normal,color,surface,grain}=g.attributes,n=position.count
    parts.push({high,patrol:item.role==='guard',painted:grain&&['woodland','desert'].includes(item.slots?.finish),uv:grain?.array,shine:grain?new Float32Array(n):null,p:position.array,n:normal.array,c:color.array,s:surface.array,indices:g.index.array,
      x:new Float32Array(n),y:new Float32Array(n),z:new Float32Array(n),lit:new Float32Array(n*3)})
    g.dispose()
  })
  const studio={parts,handheld:model.userData.handheld}
  if(!small){
    if(inspected.size===4)inspected.delete(inspected.keys().next().value)
    inspected.set(key,studio)
  }
  return studio
}
// Light the smooth vertices independently before interpolation. Wide soft
// boxes overhead and from behind rake the small bevels and knurled dials.
function project(parts,angle,tilt){
  const sa=Math.sin(angle),ca=Math.cos(angle),st=Math.sin(tilt),ct=Math.cos(tilt)
  let left=Infinity,right=-Infinity,top=-Infinity,bottom=Infinity
  for(const {p,n,c,s,x,y,z,lit,shine,high} of parts){
    for(let i=0,j=0,k=0;i<x.length;i++,j+=3,k+=2){
      const back=sa*p[j+2]-ca*p[j]
      x[i]=sa*p[j]+ca*p[j+2]
      y[i]=ct*p[j+1]-st*back
      z[i]=st*p[j+1]+ct*back
      left=Math.min(left,x[i]);right=Math.max(right,x[i]);bottom=Math.min(bottom,y[i]);top=Math.max(top,y[i])
      const nz=sa*n[j+2]-ca*n[j]
      const a=sa*n[j]+ca*n[j+2],b=ct*n[j+1]-st*nz,d=st*n[j+1]+ct*nz
      const rough=s[k],metal=s[k+1]
      const key=Math.max(0,.81*b+.45*d-.37*a)
      const warm=Math.max(0,.55*b+.83*a-.21*d)
      const fill=Math.max(0,-.49*b+.69*d+.53*a)
      const sky=.59+.19*b+.76*key+.32*fill
      const rim=Math.max(0,1-Math.abs(d))
      const soft=.24+metal*.76
      const spec=soft*(Math.pow(Math.max(0,.49*b+.854*d-.19*a),10+63*(1-rough))*94+
        Math.pow(Math.max(0,-.38*b+.89*d+.25*a),19)*20)
      const edge=(Math.pow(Math.max(0,b*.92+.37*a),5)*.53+rim*rim*.63)*soft
      const grade=.955+.07*Math.sin(2.1+p[j+2]*4.5)-.16*Math.max(0,-p[j+1]*3)
      const cold=(.34*rim*rim*rim+edge)*69
      const gain=grade*(sky+warm*.35)
      if(shine)shine[i]=spec+cold*.94
      lit[j]=c[j]*gain*265+spec+cold*.84+warm*9
      lit[j+1]=c[j+1]*gain*263+spec*1.02+cold*.96+warm*5
      lit[j+2]=c[j+2]*gain*262+spec*1.06+cold*1.14+key*3.5
      if(high){
        // Two narrow strip lights running along the inspection table.
        // A blue top reflection and a warm return from the bench move
        // across curved parts and leave the flat sides legible.
        const spread=.076+.29*rough
        const y1=(2*d*b-.63)/spread,y2=(2*d*b+.46)/spread
        const sheen=(.14+.86*metal)*(1.12-rough)*Math.max(0,d)
        const top=sheen*79/(1+y1*y1),base=sheen*38/(1+y2*y2)
        const occlusion=.93+.109*b+.057*key
        lit[j]=lit[j]*occlusion+top*.74+base
        lit[j+1]=lit[j+1]*occlusion+top*.93+base*.71
        lit[j+2]=lit[j+2]*occlusion+top*1.17+base*.44
        if(shine)shine[i]+=top+.72*base
      }
    }
  }
  return {width:right-left,height:top-bottom,x:(left+right)*.5,y:(top+bottom)*.5}
}
let buffer
function fill(canvas,w,h,pixels){
  canvas.width=w;canvas.height=h
  canvas.getContext('2d').putImageData(new ImageData(pixels,w,h),0,0)
}
export function drawItem(canvas,id,{angle=.17,tilt=.16,zoom=1,panX=0,panY=0,moving=false,progressive=false,thumbnail=false,part=null,lowPower=false,braced=false,constrainPan,assetQuality='basic'}={}){
  const high=assetQuality==='high'
  const item=typeof id==='string'&&Object.hasOwn(ARMORY,id)?ARMORY[id]:id
  const cw=canvas.clientWidth,ch=canvas.clientHeight
  if(!cw||!ch)return
  const density=Math.min(devicePixelRatio||1,2)
  if(progressive)cancelRefine()
  const limit=moving?Math.max(135000,300000/zoom**.54):thumbnail?110000:2900000
  const ratio=Math.min(moving?1:Math.max(2,density*1.42),Math.sqrt(limit/(cw*ch)))
  const w=Math.max(1,Math.round(cw*ratio)),h=Math.max(1,Math.round(ch*ratio))
  const key=thumbnail?[high,item.key||id,part,w,h,angle,tilt,zoom,panX,panY].join(':'):null
  const dest=canvas.getContext('2d')
  canvas.width=Math.max(1,Math.round(cw*density))
  canvas.height=Math.max(1,Math.round(ch*density))
  let source=thumbnail&&thumbnails.get(key)
  if(!source){
    const studio=acquire(item,thumbnail,part,!thumbnail&&lowPower&&item.sight?.flip,
      !thumbnail&&braced&&item.slots?.under==='bipod',high)
    if(!studio)return false
    const {parts,handheld}=studio
    const orbit=handheld?angle+.97:angle,detail=!moving&&!thumbnail
    const bounds=project(parts,orbit,tilt)
    const scale=Math.min(w/Math.max(.001,bounds.width),h/Math.max(.001,bounds.height))*.975*zoom
    if(constrainPan)({panX,panY}=constrainPan(bounds.width*scale/w,bounds.height*scale/h))
    const cx=w*(.5+panX)-bounds.x*scale,cy=h*(.5+panY)+bounds.y*scale
    source=thumbnail?document.createElement('canvas'):(buffer??=document.createElement('canvas'))
    const frame={parts,w,h,scale,cx,cy,angle:orbit,tilt}
    const paint=pixels=>{
      fill(source,w,h,pixels||render(frame))
      dest.imageSmoothingQuality='high'
      dest.clearRect(0,0,canvas.width,canvas.height)
      dest.drawImage(source,0,0,canvas.width,canvas.height)
      canvas.dataset.studio=pixels?'ready':'local'
    }
    if(progressive&&detail&&refine(canvas,frame,paint)){
      canvas.dataset.studio='refining'
      const f=Math.min(1,Math.sqrt(410000/(w*h)))
      const preview={...frame,w:Math.round(w*f),h:Math.round(h*f),scale:scale*f,cx:cx*f,cy:cy*f}
      fill(source,preview.w,preview.h,render(preview,false))
    }else{
      fill(source,w,h,render(frame,detail))
      if(progressive)canvas.dataset.studio=moving?'moving':'local'
    }
    if(thumbnail){
      if(thumbnails.size>=48)thumbnails.delete(thumbnails.keys().next().value)
      thumbnails.set(key,source)
    }
  }
  dest.imageSmoothingQuality=moving?'low':'high'
  dest.drawImage(source,0,0,canvas.width,canvas.height)
  return true
}
