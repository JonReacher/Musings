// The actual Ashbrook terrain, patrols, routes and interiors. Only the
// requested strengths and cadence differ from the authoring example.
import source from '../../ghost-studio/examples/forces/ashbrook.json' with {type:'json'}
import {DEFAULT_SQUAD} from '../src/kits.js'

export function pressureTrial(dense){
  const map=structuredClone(source)
  if(dense){
    const [green,,south,north]=map.forces.groups
    map.forces.cap=100
    Object.assign(green,{delay:1,interval:1,wave:4})
    for(const [i,g] of [south,north].entries())
      Object.assign(g,{start:32,cap:42+i,reserve:200,interval:2,wave:9})
  }
  const kits=DEFAULT_SQUAD.slice()
  ;[kits[0],kits[2]]=[kits[2],kits[0]]
  return {map,kits,seed:923}
}
