import { buyers } from './docs/CHARACTERS.json'
import type { Kingdom } from './atlas/roads'
import type { Stage } from './workpiece'

// Lead the book with the people who teach the early trade routes. The
// remaining entries follow the catalogue within each district.
const firstEntries = ['osric','edwin','matthias','agnes','mara','iven','wren','nell',
  'collector','wyn','ulf','wulfric','cenric','saewyn','leof']

// Art belongs to the roster, so existing saves get new portraits too.
export const buyerPortraits = new Set(buyers.filter(b => b.portraitBasis !== 'Proposed').map(b => b.id))

export const profiles = new Map(buyers.map(b => [b.id,{
  earlyAccess:b.status === 'Repeat buyer',
  id:b.id, name:b.scriptName ?? b.name, role:b.role, faction:b.faction, category:b.category,
  town:b.town as Kingdom, district:b.district, regionId:b.regionId,
  ties:b.fixedContacts, distant:b.distantOptions, stage:b.stage as Stage, purse:b.purse, household:b.household ?? 0,
  needs:b.needs.map(({type,line,slot,part}) => ({type,line,slot,part})),
}]))
export const fullRoster = [
  ...firstEntries.map(id => profiles.get(id)!),
  ...Array.from(profiles.values()).filter(p => !firstEntries.includes(p.id)),
]
export const districts = [...new Map(fullRoster.map(p => [
  p.regionId,{regionId:p.regionId,name:p.district,town:p.town},
])).values()]
