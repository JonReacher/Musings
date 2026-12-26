// A treatment supplements the standard recipe. A light grip affects swing,
// a heavy counterweight affects balance and a steel facing affects temper.
export const treatments = {
  shear: {name:'Shear steel', use:'Edge', tint:0x91adbc, price:44, chance:.14, work:3, temper:5, mass:0, balance:0},
  bog: {name:'Twisted bog iron', use:'Guard', tint:0x685849, price:30, chance:.21, work:2, temper:0, mass:40, balance:-1},
  horn: {name:'Amber horn', use:'Grip', tint:0xd98d35, price:24, chance:.24, work:1, temper:0, mass:-30, balance:1},
  silver: {name:'Niello silver', use:'Pommel', tint:0x8a9bb5, price:84, chance:.08, work:4, temper:0, mass:80, balance:-2},
  bronze: {name:'Bell bronze', use:'Guard', tint:0xc99551, price:36, chance:.18, work:2, temper:0, mass:50, balance:-1},
  yew: {name:'Heartwood yew', use:'Grip', tint:0x853f27, price:32, chance:.21, work:2, temper:0, mass:-50, balance:1},
  crucible: {name:'Watered crucible steel', use:'Edge', tint:0x55728f, price:188, chance:.025, work:7, temper:9, mass:0, balance:0},
  garnet: {name:'Garnet in gold', use:'Pommel', tint:0xa22e35, price:225, chance:.017, work:6, temper:0, mass:100, balance:-3},
  bloom: {name:'Folded bloom iron', use:'Guard', tint:0x73828a, price:20, chance:.28, work:1, temper:0, mass:20, balance:-1},
  damask: {name:'Pattern-welded steel', use:'Edge', tint:0x657c76, price:96, chance:.06, work:5, temper:7, mass:0, balance:0},
  wire: {name:'Copper wire', use:'Grip', tint:0xcc7243, price:18, chance:.29, work:1, temper:0, mass:30, balance:-1},
  jet: {name:'Carved jet', use:'Pommel', tint:0x372f45, price:60, chance:.10, work:3, temper:0, mass:-40, balance:1},
} as const
// Goods belong to the merchants' and collectors' existing draw. These
// methods can only be learnt at the proof hearth, never by opening a stall.
export const workshopLots = {
  braid:    {name:'Black iron braid',    use:'Grip',   tint:0x627582, price:22,  work:1,  temper:0,  mass:50,  balance:-2},
  seam:     {name:'Frost line',          use:'Edge',   tint:0x99c8d9, price:32,  work:2,  temper:4,  mass:0,   balance:0},
  shell:    {name:'Shell pommel',       use:'Pommel', tint:0xd1d4c3, price:42,  work:3,  temper:0,  mass:-70, balance:2},
  bands:    {name:'Socket bands',       use:'Head',   tint:0xb3c4bc, price:56,  work:4,  temper:4,  mass:90,  balance:2},
  lattice:  {name:'Copper lattice',     use:'Grip',   tint:0xd7814f, price:66,  work:3,  temper:0,  mass:70,  balance:-3},
  twist:    {name:'Herringbone weld',   use:'Edge',   tint:0xa0b6a8, price:82,  work:6,  temper:7,  mass:40,  balance:1},
  serpent:  {name:'Serpent weld',       use:'Edge',   tint:0x769bab, price:144, work:8,  temper:9,  mass:0,   balance:0},
  raven:    {name:'Raven silver',       use:'Guard',  tint:0xd1d9e8, price:198, work:7,  temper:0,  mass:100, balance:-3},
  river:    {name:'Midnight river',     use:'Edge',   tint:0x8799cf, price:340, work:10, temper:12, mass:0,   balance:0},
} as const
export type Technique = keyof typeof workshopLots
export type Treatment = keyof typeof treatments
export function treatment(id?:string) {
  if (id && Object.hasOwn(treatments,id)) return treatments[id as Treatment]
  if (id && Object.hasOwn(workshopLots,id)) return workshopLots[id as Technique]
}
export function suits(type:number,id:string) {
  const t=treatment(id)
  if (!t || !Number.isInteger(type) || type<0 || type>5) return false
  if (t.use==='Head') return [1,2,4].includes(type)
  return t.use==='Grip' || [0,3,5].includes(type) || (t.use==='Edge' && type!==4)
}
export function treatedStats(stats:(string|number)[],id?:string) {
  const t=treatment(id)
  if (!t) return stats
  const adjusted=[...stats]
  adjusted[0]=Number(stats[0])+t.temper
  adjusted[4]=(Number(stats[4])+t.mass/1000).toFixed(2)
  adjusted[5]=Number(stats[5])+t.balance
  return adjusted
}
export function benefit(id:string,type?:number) {
  const t=treatment(id)!
  const edge=t.temper ? '+'+t.temper+(type===undefined?' temper or damage':type===0||type===4?' temper':' damage') : ''
  const heft=t.mass ? (t.mass>0?'+':'')+t.mass+' g · '+Math.abs(t.balance)+' cm toward '+(t.balance<0?'hand':'tip') : ''
  return [edge,heft,'+'+t.work+' difficulty','+'+t.price+' silver at Common or better'].filter(Boolean).join(' · ')
}
// Clients only supply their special stock once per house, even on release.
export const patronLots:Record<number,Treatment> = {1:'bronze',4:'horn',8:'garnet'}
