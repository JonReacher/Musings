import {actors,singles,item} from './world.js'

// A short, repeatable opening for learning the controls. Use the normal
// mission, terrain, detection and weapons. Never modify the editor library.
export const practiceName='Four Pines'
export function practiceMap(original){
  const items=original.items.filter(o=>!singles.includes(o.k)&&!actors.includes(o.k)&&
    !(Math.abs(o.x)<=10&&o.z>=-8&&o.z<=29))
  items.push(item('alpha',0,27),item('bravo',17,26),item('prisoner',0,-5),item('extract',-16,30))
  for(const x of [-7.35,-2.45,2.45,7.35])items.push(item('guard',x,12))
  return {...original,name:practiceName,teamRescue:false,items}
}
