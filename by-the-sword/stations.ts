// The order preserves walk button IDs. Desk tabs 5–8 and 13 belong to the journal.
export const stations = [
  { id: 'refine', name: 'Refine', panel: 0, visit: 'visit0' },
  { id: 'smelt', name: 'Smelt', panel: 1, visit: 'visit1' },
  { id: 'trade', name: 'Trade', panel: 2, visit: 'visit2' },
  { id: 'forge', name: 'Forge', panel: 3, visit: 'visit3' },
  { id: 'rest', name: 'Rest', panel: 4, visit: 'visit4' },
  { id: 'poster', name: 'Guild poster', panel: 9, visit: 'visitPoster' },
  { id: 'market', name: 'Market rates', panel: 10, visit: 'visitMarket' },
  { id: 'food', name: 'Coffee & food', panel: 11, visit: 'visitFood' },
  { id: 'display', name: 'Display', panel: 12, visit: 'visitDisplay' },
  { id: 'knight', name: 'Straw knight', panel: null, visit: 'visitKnight' },
] as const

export type StationId = typeof stations[number]['id']
