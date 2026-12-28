import {Quaternion,Vector3} from 'three'
import {braced} from '../arsenal.js'

// Two tilted pivots spread the feet as the legs swing down. Some belt-fed
// and long rifles have rear-folding legs, hence the sign on both axes.
// Ranges index the existing meshes. They need no extra material or draw.
export const travel=1.45
const mounts=new WeakMap()
export const bipodLegs=mesh=>mounts.get(mesh)?.legs
export function mountBipod(model,b,offset){
  if(!b.legs)return
  const {d,h,direction,ranges}=b.legs
  const legs=ranges.map(([first,last],i)=>{
    const s=i?1:-1
    const pivot=new Vector3(s*.037,-(h+19)*.001,-d*.001)
    if(offset)pivot.sub(offset)
    const axis=new Vector3(-direction,-direction*s*.39,0).normalize()
    return {pivot,axis,first,last}
  })
  mounts.set(model,{legs,phase:0})
}

export function braceTarget(w,u){
  return +(braced(w,u)<1&&u.hp!==0&&!u.reload&&!u.melee&&!u.vault&&!u.zoom)
}
const turn=new Quaternion(),point=new Vector3()
// The first-person and inspection meshes use their own, unskinned streams.
// Always transform the original folded values. Repeated folding introduces
// no drift, and the two inspection cameras have independent geometry.
export function setBipod(model,phase){
  const state=mounts.get(model)
  if(!state)return false
  phase=Math.max(0,Math.min(1,phase))
  if(phase===state.phase)return true
  const g=model.geometry,{position,normal}=g.attributes
  for(const leg of state.legs){
    const {first,last,pivot,axis}=leg
    leg.points??=position.array.slice(3*first,3*last)
    leg.normals??=normal.array.slice(3*first,3*last)
    if(!phase){
      position.array.set(leg.points,first*3)
      normal.array.set(leg.normals,first*3)
      continue
    }
    turn.setFromAxisAngle(axis,travel*phase)
    for(let i=first,j=0;i<last;i++,j+=3){
      point.fromArray(leg.points,j).sub(pivot).applyQuaternion(turn).add(pivot).toArray(position.array,i*3)
      point.fromArray(leg.normals,j).applyQuaternion(turn).toArray(normal.array,i*3)
    }
  }
  const start=3*state.legs[0].first,length=3*state.legs[1].last-start
  for(const attr of [position,normal]){
    attr.clearUpdateRanges()
    attr.addUpdateRange(start,length)
    attr.needsUpdate=true
  }
  g.boundingBox=g.boundingSphere=null
  state.phase=phase
  return true
}
