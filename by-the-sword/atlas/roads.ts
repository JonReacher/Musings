// Positions are in the coordinates of the unscaled painting. The last number
// chooses a cell from the four-column town illustration sheet.
export const towns = {
  Stanburh: [274, 423, 124, 108, 11],
  Oakhaven: [275, 734, 112, 97, 8],
  Eorlstan: [872, 133, 136, 116, 1],
  'Bastards Haven': [518, 164, 119, 101, 3],
  'Ashwold Keep': [759, 310, 128, 106, 2],
  Thorncastel: [1255, 381, 122, 104, 5],
  Dunstanmere: [1025, 362, 111, 94, 10],
  Thornburh: [719, 528, 118, 101, 4],
  Brackenford: [447, 603, 129, 108, 6],
  Acworth: [988, 650, 159, 132, 0],
  Hrafnaburh: [1233, 740, 116, 100, 7],
  Wulfhamstead: [701, 754, 124, 107, 9],
}
// Bidirectional road, game miles, and pen strokes between towns.
export const roads: [Kingdom, Kingdom, number, string][] = [
  ['Bastards Haven', 'Stanburh', 88, 'C449 182 435 235 414 254 S353 267 357 314 S293 367 274 423'],
  ['Stanburh', 'Brackenford', 84, 'C312 459 397 413 415 451 S442 470 464 509 Q483 534 447 603'],
  ['Brackenford', 'Oakhaven', 75, 'C436 650 406 685 373 709 S313 693 275 734'],
  [
    'Oakhaven',
    'Wulfhamstead',
    128,
    'C298 795 393 795 421 768 S497 741 527 758 S605 797 641 774 Q679 755 701 754',
  ],
  [
    'Bastards Haven',
    'Eorlstan',
    100,
    'C568 160 570 109 627 115 S686 136 714 118 S786 93 810 114 Q842 136 872 133',
  ],
  ['Eorlstan', 'Ashwold Keep', 88, 'C853 206 807 195 814 232 S773 274 759 310'],
  [
    'Bastards Haven',
    'Ashwold Keep',
    94,
    'C570 162 586 227 633 222 S671 270 714 281 Q744 291 759 310',
  ],
  [
    'Bastards Haven',
    'Brackenford',
    159,
    'C541 248 511 272 536 318 S555 382 521 413 S499 471 477 497 S455 546 447 603',
  ],
  ['Ashwold Keep', 'Thornburh', 98, 'C774 372 709 372 726 422 S694 470 719 528'],
  [
    'Ashwold Keep',
    'Dunstanmere',
    89,
    'C838 328 846 290 885 309 S917 353 956 348 S994 366 1025 362',
  ],
  ['Dunstanmere', 'Thorncastel', 64, 'C1073 382 1091 426 1133 407 S1189 393 1255 381'],
  ['Dunstanmere', 'Acworth', 58, 'C1020 432 938 394 931 454 S879 524 907 560 S946 607 988 650'],
  [
    'Thorncastel',
    'Acworth',
    114,
    'C1254 435 1200 439 1195 479 S1119 504 1104 553 S1041 620 988 650',
  ],
  ['Brackenford', 'Thornburh', 73, 'C495 586 513 529 565 548 S650 499 719 528'],
  ['Thornburh', 'Acworth', 60, 'C752 571 766 551 803 558 S838 620 882 624 S936 659 988 650'],
  ['Thornburh', 'Wulfhamstead', 64, 'C718 577 661 602 684 651 S677 707 701 754'],
  ['Brackenford', 'Wulfhamstead', 78, 'C470 667 537 641 547 681 S593 688 621 720 S666 742 701 754'],
  ['Wulfhamstead', 'Acworth', 68, 'C736 747 793 772 820 727 S896 734 930 681 Q957 663 988 650'],
  ['Acworth', 'Hrafnaburh', 61, 'C1055 650 1048 703 1102 697 S1154 755 1233 740'],
]
// Calendar time is independent of the animated trip and its playback speed.
export const journeyMinutes = (miles: number) => miles * 3
export const rebelSeat = 'Bastards Haven'
export type Kingdom = keyof typeof towns
export const names = Object.keys(towns) as Kingdom[]

// Use the painting, independent of the camera and the road network. Prefer
// a nearby town in front, penalizing sideways movement to keep rows stable.
export function nextTown(from: Kingdom, direction: number): Kingdom {
  const [x, y] = towns[from]
  const horizontal = Math.abs(direction) === 1
  let best = from, cost = Infinity
  for (const name of names) {
    const [a, b] = towns[name]
    const forward = Math.sign(direction) * (horizontal ? a - x : b - y)
    const side = Math.abs(horizontal ? b - y : a - x)
    if (forward <= 0 || side > forward * 1.6) continue
    const score = forward + 2 * side
    if (score < cost) {
      best = name
      cost = score
    }
  }
  return best
}

export type JourneyLog = {
  destinations: Kingdom[]
  underway?: { target: Kingdom; progress: number; paused: boolean; stallVisit?:import('../consignment').Visit }
  pendingVisit?: Kingdom
}

// Replaying the log and deciding where to resume must agree, even for older saves.
export function journeyState(log?: JourneyLog) {
  const completed = Array.isArray(log?.destinations) ? log.destinations.filter(n => names.includes(n)) : []
  const current = completed.at(-1) ?? 'Acworth'
  const trip = log?.underway
  const underway = trip && names.includes(trip.target) && trip.target !== current ? trip : undefined
  return { completed, current, underway }
}

const neighbors = new Map<Kingdom, Leg[]>(names.map((name) => [name, []]))
type Leg = { to: Kingdom; miles: number; index: number; reverse: boolean }
roads.forEach(([a, b, miles], index) => {
  neighbors.get(a)!.push({ to: b, miles, index, reverse: false })
  neighbors.get(b)!.push({ to: a, miles, index, reverse: true })
})

// Find shortest routes by game miles, independent of the screen projection.
export function routeBetween(from: Kingdom, target: Kingdom) {
  const left = new Set(names)
  const paths = new Map<Kingdom, { miles: number; legs: Leg[] }>()
  paths.set(from, { miles: 0, legs: [] })
  while (left.size) {
    let next: Kingdom | undefined
    let best = Infinity
    for (const n of left) {
      const cost = paths.get(n)?.miles ?? Infinity
      if (cost < best) {
        next = n
        best = cost
      }
    }
    if (!next) break
    const path = paths.get(next)!
    if (next === target) return path
    left.delete(next)
    for (const leg of neighbors.get(next)!) {
      const miles = path.miles + leg.miles
      if (miles < (paths.get(leg.to)?.miles ?? Infinity))
        paths.set(leg.to, { miles, legs: [...path.legs, leg] })
    }
  }
  throw new Error('Unreachable kingdom: ' + target)
}
