import { names, rebelSeat, roads, type Kingdom } from './atlas/roads'
import { fenIron } from './billets'
import type { Career } from './career'
import type { Shop } from './smithy'

// All four boundaries fall on a weekly restock. Keep the towns, roads,
// customer IDs and regional accounts independent of who flies the flag.
export const seasonDays = 21, musterPremium = 8
const seasons = ['Spring','Summer','Autumn','Winter']
export const seasonName = (day:number) => seasons[Math.floor((day-1)/seasonDays)%4]
export const realmName = (seat:Kingdom) => seat===rebelSeat ? 'Bastards Reach' : seat
export const havenIron = {...fenIron,price:14}

export type Campaign = {
  day:number
  town:'Acworth'|'Wulfhamstead'
  crown:Kingdom
  rival:Kingdom
  weapon:0|2
  ally?:Kingdom
  united?:true
}

type Flags = Record<Kingdom,Kingdom>
const independent = () => Object.fromEntries(names.map(n=>[n,n])) as Flags

export function unite(flags:Flags, crown:Kingdom, ally:Kingdom) {
  if (crown===rebelSeat || ally===rebelSeat || crown===ally ||
      flags[crown]!==crown || flags[ally]!==ally) return false
  for (const town of names) if (flags[town]===ally) flags[town] = crown
  return true
}

export function banners(s:Shop) {
  const flags = independent()
  for (const war of s.seasons ?? []) if (war.united) unite(flags,war.crown,war.ally!)
  return flags
}

function neighbours(flags:Flags, crown:Kingdom) {
  const adjacent = new Set<Kingdom>()
  for (const [a,b] of roads) {
    if (flags[a]===crown) adjacent.add(flags[b])
    if (flags[b]===crown) adjacent.add(flags[a])
  }
  adjacent.delete(crown)
  return [...adjacent]
}

// Only the shared midnight clock makes decisions. A pre-seasons career
// joins on its next summer. No past conflict is inferred from its age.
export function changeSeason(state:Career) {
  const s = state.shop!
  if (!s.independent || !state.customers || (s.day-1)%seasonDays) return
  const year = Math.floor((s.day-1)/(4*seasonDays))
  // Mix in the year without advancing the customer's random stream.
  const cycle = Math.imul(year,0x9e3779b9)
  const roll = (Math.imul(state.customers.seed ^ cycle ^ (cycle>>>16),1664525)+1013904223)>>>0
  const war = s.seasons?.at(-1)
  if (seasonName(s.day)==='Summer' && war?.day!==s.day) {
    const town = roll&1 ? 'Acworth' : 'Wulfhamstead'
    const flags = banners(s), crown = flags[town]
    const rivals = neighbours(flags,crown)
    const rival = rivals[(roll>>>10)%rivals.length]
    const history = s.seasons ??= []
    history.push({day:s.day,town,crown,rival,weapon:roll&2 ? 2 : 0})
  } else if (war && s.day===war.day+seasonDays) {
    const friends = neighbours(banners(s),war.crown).filter(n=>n!==rebelSeat && n!==war.rival)
    if (friends.length) war.ally = friends[(roll>>>16)%friends.length]
  } else if (war?.ally && s.day===war.day+2*seasonDays && (roll&8)) {
    if (unite(banners(s),war.crown,war.ally)) war.united = true
  }
}

export function embargo(s:Shop) {
  const war = s.seasons?.at(-1)
  if (war && s.day>=war.day && s.day<war.day+seasonDays) return war
}

export function alliance(s:Shop) {
  const war = s.seasons?.at(-1)
  if (war?.ally && s.day>=war.day+seasonDays && s.day<war.day+2*seasonDays) return war
}

export function metalChange(s:Shop, town:string) {
  return embargo(s)?.town===town ? -2 : alliance(s)?.town===town ? 1 : 0
}

export function validSeasons(s:Shop) {
  if (s.seasons===undefined) return true
  if (!s.independent || !Array.isArray(s.seasons)) return false
  const flags = independent()
  let last = 0
  for (const war of s.seasons) {
    if (!war || !Number.isSafeInteger(war.day) || war.day<=last || war.day>s.day ||
        (war.day-1)%(seasonDays*4)!==seasonDays ||
        !['Acworth','Wulfhamstead'].includes(war.town) || ![0,2].includes(war.weapon) ||
        flags[war.town]!==war.crown) return false
    const adjacent = neighbours(flags,war.crown)
    if (!adjacent.includes(war.rival)) return false
    if (war.ally!==undefined && (s.day<war.day+seasonDays || war.ally===war.rival ||
        war.ally===rebelSeat || !adjacent.includes(war.ally))) return false
    if (war.united!==undefined && (war.united!==true || !war.ally ||
        s.day<war.day+2*seasonDays || !unite(flags,war.crown,war.ally))) return false
    last = war.day
  }
  return true
}
