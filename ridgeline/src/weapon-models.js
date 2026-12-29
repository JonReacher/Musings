// All views use the same family of meshes and sight, feed and grip data.
// Hero pieces have engraved details. Field pieces shed them with distance.
import * as T from 'three'
import {inflateSync,strFromU8} from 'fflate'
import {at4,maaws,mgl,cylinder,okc,patrolBlade,pdm} from './weapons/special.js'
import {ARMORY} from './arsenal.js'
import {Hardware} from './weapons/hardware.js'
import {finishHardware} from './high/gear.js'
import {Parts} from './weapons/parts.js'
import {arRifle,monolith,aug} from './weapons/rifles.js'
import {support} from './weapons/support.js'
import {precision,ebr,m107} from './weapons/precision.js'
import {opposition} from './weapons/opposition.js'
import {compact} from './weapons/compact.js'
import {pistol} from './weapons/pistols.js'
import {muzzle,underbarrel,accessory} from './weapons/attachments.js'
import {mountBipod} from './weapons/bipod.js'
export {setBipod} from './weapons/bipod.js'
import {sight,magnifier} from './weapons/sights.js'
import {ammo,medkit,scanner} from './weapons/supplies.js'
export {Hardware}

// First-person grips. The optional empties in a replacement
// GLB override individual points. Each uses model-space metres and an
// XYZW rotation from the glove's neutral grasp, with no inherited scale.
const hold=(x,y,z)=>[x,y,z,0,0,0,1]
const reloadAt=(x,y,z)=>[x,y,z,Math.SQRT1_2,0,0,Math.SQRT1_2]
const handholds={
  rocket:{GripLeft:hold(-.021,-.125,-.624),GripRight:hold(0,-.178,-.248)},
  heavyrocket:{GripLeft:hold(-.014,-.185,-.651),GripRight:hold(0,-.237,-.234)},
  grenade:{GripLeft:hold(0,-.131,-.68)}
}
function gripPoints(id,handheld,custom){
  let points
  if(id==='knife'||id==='6kh5')points={GripRight:hold(0,0,0)}
  else if(handheld){
    // Both thumbs turn in towards the near corners of the case.
    const palm=side=>{
      const rotation=new T.Quaternion().setFromEuler(new T.Euler(.13,side*.45,0))
      const p=new T.Vector3(0,-.076,-.604).applyQuaternion(rotation)
      return [p.x+side*.18,p.y-.014,p.z+.555,...rotation.toArray()]
    }
    points={GripLeft:palm(1),GripRight:palm(-1)}
  }else points={GripLeft:hold(0,-.076,-.604),GripRight:hold(0,-.183,-.223),...handholds[id]}
  for(const name of Object.keys(points))points[name]=(custom?.[name]??points[name]).slice()
  return points
}

// Replacement point for the whole arsenal. Distances are in model space.
// Shoulder pieces face -Z, hand-held items face +Z. Sights align to (0,0).
// Meshes use the supplied material and position, normal, color, surface
// attributes. Keep the detachable magazine separate for the reload motion.
const items={
  rocket:{draw:at4},heavyrocket:{draw:maaws},grenade:{draw:mgl},
  medkit:{draw:medkit,handheld:true},ammo:{draw:ammo,handheld:true},
  scanner:{draw:scanner,handheld:true},mine:{draw:pdm,handheld:true},
  knife:{draw:okc},'6kh5':{draw:patrolBlade}
}
// Builds without replacement GLBs use the procedural models directly.
// Return fresh geometry for the preview, field view and placed mines.
const custom=typeof __EQUIPMENT__==='undefined'?null:__EQUIPMENT__
function buildBody(b){
  const id=b.gun.id
  if(b.gun.belt)return support(b)
  if(b.gun.pistol)return pistol(b)
  if(b.gun.role==='engineer'&&id!=='rattler')return compact(b)
  if(b.gun.mode==='bolt')return precision(b)
  if(id==='ebr')return ebr(b)
  if(id==='m107')return m107(b)
  if(b.gun.role==='guard')return opposition(b)
  if(id==='aug')return aug(b)
  if(['m7','scar','mk20','bren'].includes(id))return monolith(b)
  return arRifle(b)
}
function firearm(w,material,level,split=false){
  const body=new Parts(w,level)
  const p=buildBody(body)
  const parts=[]
  function add(name,draw,parent){
    const part=new Parts(w,level)
    Object.assign(part,{stock:body.stock,body:body.body,fore:body.fore,open:split})
    const metadata=draw(part,p)
    if(part.indices.length){
      const child=part.mesh(material)
      child.name=name
      if(parent)parts.find(mesh=>mesh.name===parent).add(child)
      else parts.push(child)
    }
    return metadata
  }
  // Production meshes fold fittings into their parent draw. The editable
  // reference keeps individually selectable nodes in the same bind pose.
  const mount=(name,draw)=>split?add(name,draw):draw(body,p)
  p.detachedMagnifier=w.sight.flip&&level<=1
  let optics={}
  if(p.lid){
    // The rail, sight body and flip mount travel with the feed cover.
    optics=add('Cover',part=>{
      p.lid.draw(part)
      return sight(part,p)
    })
  }else if(!w.pistol)optics=mount('Optic',sight)
  if(p.detachedMagnifier)optics.magnifierD=add('Magnifier',magnifier,p.lid?'Cover':null)
  mount('Underbarrel',underbarrel)
  mount('Accessory',accessory)
  const exit=mount('Muzzle',muzzle)
  const model=body.mesh(material)
  mountBipod(model,body)
  add('Magazine',p.drawMag)
  if(p.lid){
    add('Belt',p.lid.belt,'Magazine')
    add('Links',p.lid.lead,'Magazine')
    const {hinge,latch,link}=p.lid
    optics.lid={hinge,latch,link}
  }
  if(p.drawSlide){
    add('Slide',part=>{
      p.drawSlide(part)
      if(!split)optics=sight(part,p)
    })
    if(split)optics=add('Optic',sight,'Slide')
  }
  if(p.drawBolt)add('Bolt',p.drawBolt)
  for(const part of parts)model.add(part)
  const [mag,mid,x=0]=p.mag
  const support=p.hold||601
  const under=w.slots.under
  const lower=under==='vertical'||under==='stub'?32:under==='angled'?18:0
  const grips={
    GripRight:p.right||hold(0,-.183,-.223),
    GripLeft:p.left||hold(0,-.001*((p.floor||119)-42+lower),-support*.001),
    GripReload:reloadAt(x*.001,-mid*.001,-mag*.001)
  }
  model.name=w.id
  model.userData={...optics,muzzle:-.001*(exit+8),muzzleHeight:-.001*(p.bore||85),
    handheld:false,grips,behind:!!p.behind,top:!!p.top,shell:!!p.shell,bolt:p.bolt,pistol:!!w.pistol}
  return model
}

export function equipmentReference(item,material){
  const gun=typeof item==='string'?Object.hasOwn(ARMORY,item)&&ARMORY[item]:item
  return gun?finish(firearm(gun,material,0,true),material):itemModel(item,material)
}

function finish(model,material){
  return material?.userData?.highAssets?finishHardware(model):model
}
export function itemModel(item,material=new T.MeshBasicMaterial({vertexColors:true}),level=0){
  return finish(buildItem(item,material,level),material)
}
function buildItem(item,material,level){
  const w=typeof item==='string'?Object.hasOwn(ARMORY,item)&&ARMORY[item]:item
  const id=w?w.id:item
  if(!w&&!Object.hasOwn(items,id))throw Error('Unknown equipment model')
  if(w&&(level>=2||!custom?.[id]||w.key!==ARMORY[id].key))return firearm(w,material,level)
  const {draw,handheld}=items[id]||{}
  let model,grips,metadata
  if(custom?.[id]){
    const bytes=Uint8Array.from(atob(custom[id]),c=>c.charCodeAt(0))
    const mesh=JSON.parse(strFromU8(inflateSync(bytes)))
    grips=mesh.grips
    const loader=new T.BufferGeometryLoader()
    model=new T.Mesh(loader.parse({data:mesh.body}),material)
    for(const [key,name] of [['mag','Magazine'],['bolt','Bolt'],['slide','Slide'],['cylinder','Cylinder']]){
      if(!mesh[key])continue
      const child=new T.Mesh(loader.parse({data:mesh[key]}),material)
      child.name=name
      model.add(child)
    }
    if(w){
      const stock=firearm(w,material,level)
      metadata=stock.userData
      stock.traverse(part=>part.geometry.dispose())
    }
  }else{
    const b=new Parts({slots:{}},level)
    draw(b)
    model=b.mesh(material)
    if(id==='mine'||id==='knife'||id==='6kh5')model.geometry.rotateY(-Math.PI/2)
    if(id==='grenade'){
      const drum=new Parts({slots:{}},level)
      cylinder(drum)
      const child=drum.mesh(material)
      child.name='Cylinder'
      model.add(child)
    }
  }
  model.name=id
  model.userData=metadata?{...metadata,grips:{...metadata.grips,...grips}}:
    {handheld:!!handheld,grips:gripPoints(id,handheld,grips)}
  return model
}

// Detached items for the parts tray and for GLB export. Reuse the fitted
// builders and their finishes. Fixed gun features have no detachable mesh.
export function attachmentModel(w,slot,material=new T.MeshBasicMaterial({vertexColors:true})){
  const id=w?.slots?.[slot]
  if(!id||['bare','iron','plain','integral'].includes(id)||slot==='finish')return null
  const body=new Parts(w,4)
  const p=buildBody(body)
  const part=new Parts(w,0)
  Object.assign(part,{stock:body.stock,body:body.body,fore:body.fore})
  if(slot==='optic')sight(part,{...p,backup:false})
  else if(slot==='muzzle')muzzle(part,p)
  else if(slot==='under')underbarrel(part,p)
  else if(slot==='rail')accessory(part,p)
  else if(slot==='feed')p.drawMag(part)
  if(!part.indices.length)return null
  const model=part.mesh(material)
  if(part.legs){
    model.geometry.computeBoundingBox()
    mountBipod(model,part,model.geometry.boundingBox.getCenter(new T.Vector3()))
  }
  model.geometry.center()
  model.name=slot+'-'+id
  return finish(model,material)
}
