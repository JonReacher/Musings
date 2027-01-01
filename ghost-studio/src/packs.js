import {environmentDefaults} from '../../ridgeline/src/environment.js'
import {theaterDefaults} from '../../ridgeline/src/theater.js'

// A look changes no geometry. Author the terrain and objects separately or
// mix any of the related Populate recipes into the same mission.
export const packs={
  classic:['trail',0,'alpine','pines','Olive meadows and pine woods. Mix any assets into the valley.'],
  europe:['broken',0,'alpine','open','Townhouses, shops and a church with a clock tower. Choose damage in the inspector. Set fire sites in open rooms or behind rubble.'],
  country:['trail',435,'alpine','pines','Plant rows of poplars and hedges. Link farmyards with dirt trails and use hay for cover.'],
  forest:['trail',224,'alpine','pines','Use pines for height, oaks for a broad canopy and thickets for concealment. Break up paths with log stacks.'],
  alpine:['trail',0,'alpine','pines','Pair rocky outcrops with tall pines and a hillside chalet. Try a mountain base in Terrain.'],
  snow:['cobbles',365,'alpine','pines','Snow-covered trees and bright roofs. Use a village street to cross open ground between houses.'],
  desert:['trail',0,'desert','open','Combine adobe homes with a military post. Sand bastions and tents give cover in the scrub.'],
  industry:['paved',184,'alpine','open','Bring a road through a brick factory or warehouse. Mark lanes with containers, storage tanks and cargo.'],
  tropical:['trail',320,'desert','open','Mix palms and banana groves with huts. Use reed beds and low thickets for concealment.'],
  coast:['paved',0,'alpine','open','Face north for the sea. Set a flat shoreline with beached boats, warehouses and mooring posts.']
}
export function packPreset(map,region){
  if(!Object.hasOwn(packs,region))throw Error('Choose an environment pack.')
  const [roads,visibility,sky,backdrop]=packs[region]
  const theater={...theaterDefaults,...map.theater,region,roads,skyline:region==='europe'}
  const environment={...environmentDefaults,...map.environment,visibility,sky,backdrop}
  return {theater,environment}
}
