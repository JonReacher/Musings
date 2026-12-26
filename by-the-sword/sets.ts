import { hasMeasurements } from './forge-specs'
import type { Shop } from './smithy'

export type WeaponSet = { id: number; name: string; members: [number,number] }
export const reserved = (shop: Shop, id: number) =>
  id && (shop.sets?.find(set => set.members.includes(id)) ??
    (shop.grounds?.display?.includes(id) ? {name:'Hall of blades'} : undefined))

export function availableMember(s: Shop, item) {
  return Number.isSafeInteger(item.id) && item.id > 0 && item.parts?.length === 4 &&
    [0,3].includes(item.type) && !item.commission && !reserved(s,item.id)
}

export function members(s: Shop, ids: number[]) {
  if (ids.length !== 2 || ids[0] === ids[1] || ids.some(id=>!Number.isSafeInteger(id)||id<=0)) return
  const pieces = ids.map(id => s.items.filter(item => item.id === id))
  if (pieces.every(matches => matches.length === 1)) return pieces.map(matches => matches[0])
}

export function pairing(items) {
  if (!items || !items.some(item => item.type === 3) || items.some(item => ![0,3].includes(item.type))) return
  if (items[0].parts[1] === items[1].parts[1]) return 'Matching guards'
  if (items[0].parts[3] === items[1].parts[3]) return 'Matching pommels'
}

export function setValue(items) {
  return items.reduce((sum,item) => sum + (item.value || 5), 0)
}

// Stock shows the finished measurement for swords. Daggers and older
// designs only have the original appraisal.
export function memberWeight(item) {
  const kg = hasMeasurements(item) ? item.finished.values[1] : Number(item.stats?.[4])
  return Number.isFinite(kg) && kg > 0 ? kg : undefined
}

export function assemble(s: Shop, ids: [number,number], title: string) {
  const pieces = members(s,ids)
  const name = title.trim().replace(/\s+/g,' ')
  if (!pieces?.every(item => availableMember(s,item)) || !pairing(pieces) ||
      !/^[\p{L}\p{N} ’'-]{1,32}$/u.test(name)) return
  const id = s.setSerial = Math.max(s.setSerial ?? 0,...(s.sets ?? []).map(set=>set.id)) + 1
  const set: WeaponSet = { id, name, members: [...ids] }
  if (ids.includes(s.equipped?.id ?? s.equipped)) s.equipped = null
  ;(s.sets ??= []).push(set)
  return set
}

export function dismantle(s: Shop, id: number) {
  const i = s.sets?.findIndex(set => set.id === id) ?? -1
  if (i < 0) return false
  s.sets!.splice(i,1)
  return true
}
