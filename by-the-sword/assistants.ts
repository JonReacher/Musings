import { post } from './cashbook'
export const assistants = [
  { id: 'mira', name: 'Mira', role: 'Charcoal burner' },
  { id: 'aldwin', name: 'Aldwin', role: 'Ironworker' },
  { id: 'hild', name: 'Hild', role: 'Woodcutter' },
  { id: 'godric', name: 'Godric', role: 'Farrier' },
  { id: 'edith', name: 'Edith', role: 'Nail maker' },
  { id: 'leofric', name: 'Leofric', role: 'Smelter' },
] as const
export type Assistant = typeof assistants[number]
export const hireCost = 30, wage = 4

// Mira's original fields remain authoritative, including in named saves.
// Reading a candidate's profile never adds a record to the save.
export function worker(s, person: Assistant = assistants[0]) {
  const x = s.shift
  if (person.id === 'mira') return {
    get hired() { return s.helper },
    set hired(value) { s.helper = value },
    get xp() { return s.helperXP },
    set xp(value) { s.helperXP = value },
    get energy() { return s.energy },
    set energy(value) { s.energy = value },
    get debt() { return x.debt },
    set debt(value) { x.debt = value },
    queue: x.queue,
  }
  return x.staff?.[person.id] ?? { hired: false, xp: 0, energy: 100, debt: 0, queue: [] }
}

export const employed = s => assistants.filter(person => worker(s, person).hired)

export function hire(state, person: Assistant) {
  const w = worker(state.shop, person)
  if (w.hired || !(state.silver >= hireCost)) return false
  post(state,'hiring',-hireCost,'Hire '+person.name)
  w.hired = true
  if (person.id !== 'mira') (state.shop.shift.staff ??= {})[person.id] = w
  return true
}

export function payArrears(state, person: Assistant) {
  const w = worker(state.shop, person)
  if (!w.hired || !w.debt || state.silver < w.debt) return false
  post(state,'wages',-w.debt,person.name+' · arrears')
  w.debt = 0
  return true
}

export function fire(state, person: Assistant) {
  const w = worker(state.shop, person)
  if (!w.hired || w.queue.length || w.debt) return false
  w.hired = false
  return true
}

// A lesson follows the paid piece even when another order comes to the front.
export function trainer(s, id:number) {
  return s.shift && employed(s).find(person => worker(s,person).queue.some(q => q.lesson?.id === id))
}

// The letter stays on the board until accepted. A refusal keeps the
// reservation until the rider brings the same work back.
export function courier(s, orderId:string) {
  return orderId && s?.shift && employed(s).find(person => {
    const cargo = worker(s,person).queue[0]?.trade?.delivery
    return cargo?.orderId===orderId && cargo.pieces.length
  })
}
