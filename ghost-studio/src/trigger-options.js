import {actors} from '../../ridgeline/src/world.js'
import {VEHICLES} from '../../ridgeline/src/kits.js'

export const labels={
  schedule:'On schedule',enter:'Player enters area',alarm:'Alarm raised',
  capture:'Rangers capture a position',loss:'Rangers lose a position',
  destroyed:'Vehicle destroyed',wave:'Reinforcements arrive',
  threshold:'Director intensity rises',impact:'Barrage impact'
}

export function available(map,selection=[]){
  const battle=map.battlefield,groups=map.forces?.groups.filter(g=>g.enabled)
  return {
    schedule:true,enter:selection.every(c=>c.mode!=='global'),
    alarm:map.items.some(o=>actors.includes(o.k))||!!map.operations?.some(op=>op.posts.length)||
      !!groups?.some(g=>g.posts?.length),
    capture:!!battle,loss:!!battle,wave:groups?groups.some(g=>g.reserve>0):!!battle,
    destroyed:map.items.some(o=>Object.hasOwn(VEHICLES,o.k))||!!battle?.vehicles?.length,
    threshold:!!battle?.preset,impact:!!battle?.barrages?.length
  }
}
