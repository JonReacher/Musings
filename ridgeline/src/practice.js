import {actors,singles,item} from './world.js'

// A short, repeatable opening for learning the controls. Use the normal
// mission, terrain, detection and weapons. Never modify the editor library.
export const practiceName='Four Pines'
export function practiceMap(original){
  const items=original.items.filter(o=>!singles.includes(o.k)&&!actors.includes(o.k)&&
    !(Math.abs(o.x)<=10&&o.z>=-8&&o.z<=29))
  items.push(item('alpha',0,27),item('bravo',17,26),item('prisoner',0,-5),item('extract',-16,30))
  for(const x of [-7.35,-2.45,2.45,7.35])items.push(item('guard',x,12))
  return {...original,name:practiceName,teamRescue:false,initialRoe:'return',items}
}

// Both starts overlook an open depot. The first truck is directly in
// Alpha's sights. Guards face away until disturbed, so both commanders
// have time to examine their kits, tag the sentries and set up a shot.
export const depotName='Motor Pool'
export function depotMap(original){
  const items=original.items.filter(o=>!singles.includes(o.k)&&!actors.includes(o.k)&&
    o.k!=='truck'&&o.k!=='armor'&&!(Math.abs(o.x)<24&&o.z>=-25&&o.z<39))
  items.push(item('alpha',0,29),item('bravo',15,28),item('prisoner',0,-19),item('extract',-14,27),
    item('truck',0,5,1),item('armor',12,0,3),item('barn',-9.7,4),item('crate',-14,9),item('crate',17,8),
    item('crate',-5,-12),item('wall',5,-15),item('guard',4.5,5),item('guard',11,3),
    {...item('patrol',-7,-4),to:{x:-15,z:-4}})
  return {...original,name:depotName,teamRescue:false,initialRoe:'return',items}
}

// This practice level uses the Armory's local firing bench.
export const desertRange={name:'Sierra Seca',range:true}
