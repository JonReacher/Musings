import {clamp,lerp,PI} from './world.js'
import {fovFor,powerFor} from './arsenal.js'
import {Vector3} from 'three'
import {offsetAim} from './aim.js'

const screen=new Vector3(),forward=new Vector3(0,0,-1)
// Project the sight into both lenses. The rifle has its own FOV and
// the software renderer reads the hand camera's inverse matrix.
export function aimCamera(view,yaw,pitch,input,roll=0,limit=view.settings?.aimDeadzone){
  const {camera,handcam}=view
  view.aimLimit=limit
  view.aimX=view.aimY=0
  // Magnification can change between the input sample and this draw.
  if(input.freeYaw||input.freePitch)offsetAim(input,0,0,limit,camera.fov)
  camera.rotation.set(pitch-(input.freePitch||0),-yaw+(input.freeYaw||0),roll,'YXZ')
  camera.updateMatrixWorld()
  if(input.freeYaw||input.freePitch){
    const c=Math.cos(pitch)
    screen.set(Math.sin(yaw)*c,Math.sin(pitch),-Math.cos(yaw)*c).add(camera.position).project(camera)
    view.aimX=screen.x;view.aimY=screen.y
    const m=handcam.projectionMatrix.elements
    screen.set(view.aimX/m[0],view.aimY/m[5],-1).normalize()
    handcam.quaternion.setFromUnitVectors(screen,forward)
  }else handcam.quaternion.identity()
  handcam.updateMatrixWorld()
}

export function sightFov(view,spec,p,dt,low,ready,tool,motion){
  // Match the magnifier hinge's travel in both directions. Interpolate
  // projected size so a zoom step feels even at either end of the range.
  const target=low?0:1
  const adjusting=spec.sight.low&&ready&&!tool&&motion&&view.aim>.65&&
    view.opticOwner===p.id&&view.opticKey===spec.key
  const phase=view.opticPhase=adjusting?view.opticPhase+clamp(target-view.opticPhase,-dt*7,dt*7):target
  const blend=view.powerBlend=phase*phase*(3-2*phase)
  view.opticKey=spec.key;view.opticOwner=p.id
  view.power=powerFor(spec,low)
  view.opticFov=fovFor(spec,low)
  if(phase>0&&phase<1){
    const wide=Math.tan(fovFor(spec,true)*PI/360),tight=Math.tan(spec.fov*PI/360)
    view.opticFov=360/PI*Math.atan(wide*(tight/wide)**blend)
  }
  // The open sight becomes visible once the hinged tube clears the bore.
  view.scoped=spec.power>1&&view.aim>=.8&&!tool&&ready&&(!spec.sight.flip||blend>.6)
  const portrait=view.w<view.h?19:0
  const hip=Math.min(102,(view.settings.fov||67)+portrait)
  const ads=tool?44+portrait:view.opticFov+portrait*(spec.power===1?1:spec.sight.low===1?1-blend:0)
  return lerp(hip,ads,view.aim)
}
