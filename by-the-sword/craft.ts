// A cash buyer takes the risk of finding an owner. Round once per piece.
export const cashPrice = item => Math.max(1, Math.round((item.value || 5) * .45))
export const ranks = ['Rough', 'Common', 'Fine', 'Masterwork']
export const priceFactor = [0.65, 1, 1.4, 2]
export const toolBatches = [
  { name: 'Nails', count: 10, price: 3, ore: 1, energy: 8 },
  { name: 'Horseshoes', count: 4, price: 7, ore: 2, energy: 11 },
]
export const charcoalBatch = { wood: 2, energy: 10 }
// Keep saved family IDs independent of their order in the workshop.
export const knifeType = 5
export const familyOrder = [knifeType, 3, 1, 2, 4, 0] as const
export const shortBlade = (type:number) => type === knifeType || type === 3
// Preserve the existing seed bit for each family in both kinds of market.
export const marketVariant = (seed:number,type:number) => (seed >>> [1,2,3,0,4,5][type]) & 1
const base = [12, 30, 70, 10, 50, 7]
export const need = (t, k) => base[t] + (k - 1) * 15
export const time = (t, k) => [10, 7, 9, 6, 8, 5][t] * (1 + (k - 1) / 4)
export const value = (t, k, q) =>
  Math.round([85, 31, 65, 19, 47, 14][t] * (1 + (k - 1) * 0.65) * priceFactor[q])
export const nominal = (skill, target) =>
  skill < target ? 0 : Math.min(3, 1 + Math.floor((skill - target) / 25))
export function roll(skill, target, r = Math.random()) {
  const normal = nominal(skill, target)
  return {
    normal,
    q: Math.max(0, Math.min(3, normal + (r < 0.1 ? -1 : r >= 0.9 ? 1 : 0))),
    target,
  }
}
export function tally(values) {
  return ranks
    .map((n, i) => values.filter((v) => v === i).length + ' ' + n)
    .filter((x) => !x.startsWith('0 '))
    .join(' · ')
}
export function gradeBar(target) {
  return (
    '<div class="assay"><b>' +
    target +
    '</b><div><i style="height:' +
    target / 1.8 +
    '%"></i><em style="bottom:' +
    target / 1.8 +
    '%"></em></div><small>Skill</small></div>'
  )
}
export function emblem(label) {
  const fire = /Refining|Salvage|Charcoal/i.test(label)
  return (
    '<svg class="labour" viewBox="0 0 160 104" fill="#b4996c">' +
    (fire
      ? '<path class="flame" fill="#dc5924" d="M37 75Q19 55 45 25Q39 47 55 49Q76 26 69 2Q113 29 105 52L124 30Q147 66 120 82Z"/><path class="flame" fill="#ffca59" d="M55 86Q42 58 69 45L70 64L89 31Q119 73 95 85Z"/><path d="M19 72H141L123 93H37Z"/><path fill="#473429" d="M27 76H133L129 81H31Z"/>'
      : '<path d="M14 59H145Q132 73 106 74L99 85L119 94H40L59 85L52 73Q20 72 14 59"/><path fill="#ffac47" d="M34 53H115V59H34Z"/><g class="mallet"><path fill="#ac733a" d="M79 33H152V42H79Z"/><path d="M57 22H91V53H57Z"/><path fill="#f9de9c" d="M57 22H91V27H57Z"/></g><path class="flash" stroke="#ffbe47" stroke-width="3" d="M49 42L32 32M44 50L21 47M98 49L122 42"/>') +
    '</svg>'
  )
}
// Keep counts compatible with existing saves. Each entry is one unit in stock order.
export function lots(s) {
  s.lots ??= Array.from({ length: 11 }, () => [])
  const counts = [...s.stock, ...(s.shift?.goods || [0, 0])]
  counts.forEach((n, i) => {
    const q = s.lots[i]
    if (q.length > n) q.splice(0, q.length - n)
    while (q.length < n) q.push(1)
  })
  return s.lots
}
export function record(s, i, n, q) {
  const bucket = lots(s)[i]
  bucket.fill(q, -n)
}
export function quoteLot(s, i, n, unit) {
  const list = lots(s)[i].slice(0, n)
  return Math.round(list.reduce((sum, q) => sum + priceFactor[q] * unit, 0))
}
