import { buyers } from './docs/CHARACTERS.json'
import type { Kingdom } from './atlas/roads'
import type { Stage } from './workpiece'

// The order of the prototype is part of its seeded draws. Keep that order
// even though the catalogue groups people by occupation.
const original = ['osric','edwin','matthias','agnes','mara','iven','wren','nell',
  'collector','wyn','ulf','wulfric','cenric','saewyn','leof']

export const profiles = new Map(buyers.map(b => [b.id,{
  id:b.id, name:b.scriptName ?? b.name, role:b.role, faction:b.faction, category:b.category,
  town:b.town as Kingdom, district:b.district, regionId:b.regionId,
  ties:b.fixedContacts, distant:b.distantOptions, stage:b.stage as Stage, purse:b.purse,
  needs:b.needs.map(({type,line,slot,part}) => ({type,line,slot,part})),
}]))
export const localRoster = original.map(id => profiles.get(id)!)
export const fullRoster = [...localRoster,...Array.from(profiles.values()).filter(p => !original.includes(p.id))]

function regions(people:typeof localRoster) {
  return [...new Map(people.map(p => [p.regionId,{regionId:p.regionId,name:p.district,town:p.town}])).values()]
}
export const districts = regions(localRoster)
export const allDistricts = regions(fullRoster)
