// Bearings name where the air travels, clockwise from map north (-Z).
// Keep mph and yard markings at the controls, SI units in the simulation.
import {boreAngle} from './trajectory.js'

export const YARD=.9144,CLICK=.0001
export const compass=['N','NE','E','SE','S','SW','W','NW']
export const arrows=['↑','↗','→','↘','↓','↙','←','↖']
const bounded=(n,min,max)=>Number.isFinite(n)?Math.max(min,Math.min(max,Math.round(n))):min
export function windFor(speed=0,direction=0){
  const mph=bounded(speed,0,30),heading=bounded(direction,0,7)
  const a=heading*Math.PI/4
  return {mph,heading,x:Math.sin(a)*mph*.44704,z:-Math.cos(a)*mph*.44704}
}
export function windLabel(wind,yaw=0){
  if(!wind?.mph)return 'CALM'
  const arrow=arrows[(wind.heading-Math.round(yaw*4/Math.PI)+16)%8]
  return arrow+' '+wind.mph+' MPH '+compass[wind.heading]
}
export const windageLabel=d=>d?.clicks?(Math.abs(d.clicks)/10).toFixed(1)+(d.clicks>0?' R':' L'):'0.0'

// The adjustment belongs to the soldier, never to the shared frozen build.
// Zero in still air. Changing weather must never silently re-zero a scope.
export function dialFor(w,zero=w.zero,clicks=0,yards=false){
  const step=yards?100:50,max=w.zero===50?300:1000
  zero=bounded(zero/step,1,max/step)*step
  const distance=zero*(yards?YARD:1)
  return {zero,yards,clicks:bounded(clicks,-200,200),
    angle:distance===w.zero?w.zeroAngle:boreAngle(w,distance,0)}
}
export function adjustDial(p,w,direction,yards=false){
  if(!(w.power>1))return false
  const d=p.dial??dialFor(w,undefined,0,yards)
  const zero=d.zero+(direction===12?1:direction===13?-1:0)*(yards?100:50)
  const clicks=d.clicks+(direction===15?1:direction===14?-1:0)
  p.dial=zero===d.zero?{...d,clicks:bounded(clicks,-200,200)}:dialFor(w,zero,clicks,yards)
  return true
}
