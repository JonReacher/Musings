import type { Shop } from './smithy'

// Each bundle substitutes for exactly two units at the named recipe index.
// Separating bundles also keeps tool lots 9 and 10 in their original slots.
export const barsPerBillet = 2
export const billets = [
  { id: 'acworth', name: 'Acworth', material: 4, price: 8, minutes: 45 },
  { id: 'wulfhamstead', name: 'Wulfhamstead', material: 4, price: 12, minutes: 15 },
] as const
export const billet = (id?: string) => billets.find(b => b.id === id)
export const bundles = (s: Shop, id: string) => s.billets?.[id] ?? 0
