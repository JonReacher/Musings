import {diff,PI} from './world.js'

export const compassPoints=['N','NE','E','SE','S','SW','W','NW']
export const compassPoint=yaw=>compassPoints[(Math.round(yaw*4/PI)+8)%8]
export const validHeading=yaw=>Number.isFinite(yaw)&&Math.abs(yaw)<=2*PI
export function coverLabel(yaw){
  const degrees=(Math.round(yaw*180/PI)+360)%360
  return 'Cover '+compassPoint(yaw)+' '+String(degrees).padStart(3,'0')+'°'
}

// 0 straight ahead, 1 directly behind. The sector stays fixed while the
// soldier turns. Physical turn time is paid separately, from actual yaw.
const offset=(watch,dir)=>(1-Math.cos(dir-watch))*.5
export const attentionCost=(watch,dir)=>.6+offset(watch,dir)
export const settleScale=(watch,dir)=>.6+1.3*offset(watch,dir)

// Stagger glances around each soldier's last bearing, independent of the
// camera and of the wedge's delayed response to the leader turning.
export function scanHeading(a,time){
  const phase=time*.79+a.slot*2.4
  return a.heading+1.9*Math.sin(phase)+.47*Math.sin(phase*1.7)
}

// Quiet sightings can draw a glance away from the assigned bearing. Keep
// returning to the sector even when a single distant sentry stays visible.
export function watchHeading(a,watch,time,contact){
  const phase=time*1.6+a.slot*2.4
  if(contact==null)return watch+.09*Math.sin(phase)
  const delta=diff(contact,watch)
  return watch+delta*(1-offset(watch,contact)*(.77+.23*Math.sin(phase)))
}
