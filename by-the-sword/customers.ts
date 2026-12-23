import type { Kingdom } from './atlas/roads'
import type { Career, Piece } from './career'
import { ironMerchant, wharf } from './contacts'
import { destinations } from './gifts'
import { partName } from './partNames'
import { buyers as setBuyers } from './set-trade'
import { visitors } from './shift'
import { river } from './transactions'
import type { Stage } from './workpiece'

const wool = destinations.find(d => d.patron === 'nell')!
export const districts = [
  { regionId:river, name:'River Gate', town:'Acworth' },
  { regionId:wool.id, name:wool.name, town:wool.kingdom as Kingdom },
  { regionId:'wharf', name:'The Wharf', town:wharf },
] as const

type Need = { type:number; line:string; slot:number; part:number }
export type CustomerRequest = {
  patronId:string; need:Need; stage:Stage; minimum:number; price:number; budget:number
  contrast?:{slot:number; part:number; from?:number}
  service?:string
  masterwork?:'double'|'reach'
  source?:'blackfen'
  copy?:{parts:number[]; name?:string}
  evidence?:{source:string; dealId:string; itemId:number; score?:number; contest?:boolean}
}
export type Agreement = { terms:CustomerRequest; day:number }
type Purchase = Piece & { agreement?:Agreement }
export type Buyer = {
  id:string; name:string; role:string; faction:string
  regionId:string; town:Kingdom
  contacts:string[]; budget:number; stage:Stage; need:Need
  laterNeeds?:Need[]
  sale?:Purchase
  repeats?:Purchase[]
  accepted?:Agreement
  copyOffer?:CustomerRequest
  declinedUntil?:number
}
export type Customers = {
  seed:number; buyers:Buyer[]
  toolDays?:Record<number,number>
  invitations?:import('./referrals').Invitation[]
  recentSales?:import('./demand').MarketSale[]
  marketSales?:import('./regional-markets').MarketReceipt[]
  resales?:import('./sword-history').Resale[]
  showings?:import('./influence').Showing[]
  contests?:import('./contests').Contest[]
}

// Two local acquaintances and a working relationship are part of each person's
// history. The last connection is drawn from another district, without replacement.
function person(district:number, id:string, name:string, role:string, faction:string,
    ties:[string,string,string], stage:Stage, purse:number, a:Need, b:Need, c:Need) {
  return {district,id,name,role,faction,ties,stage,purse,needs:[a,b,c]}
}
const knife = (line:string, slot:number, part:number): Need => ({type:3,line,slot,part})
const sword = (line:string, slot:number, part:number): Need => ({type:0,line,slot,part})
const axe = (line:string, slot:number, part:number): Need => ({type:1,line,slot,part})
const people = [
  person(0,'osric',visitors[0][0],visitors[0][1],'Mill', ['edwin','mara','wulfric'],'hammer',32,
    knife('The mill rope frays. Give me a straight blade to trim the ends.',0,1),
    knife('I cut pegs all winter. A short guard leaves room for my thumb.',1,6),
    knife('The lads share a hook by the chute. Give mine a flax grip so I can pick it out in the dark.',2,6)),
  person(0,'edwin',visitors[1][0],visitors[1][1],'Stables', ['osric','matthias','ulf'],'quench',31,
    knife('The lads share a tack knife. I can find a flax grip in dark straw.',2,6),
    knife('I lost my belt knife galloping the south road. A plain pommel sits snug in my palm.',3,1),
    knife('Cutting a horse free, I want a curved blade to lift the strap away from the skin.',0,6)),
  person(0,'matthias',visitors[2][0],visitors[2][1],'River traders', ['wren','agnes','nell'],'grind',68,
    knife('I’ve a buyer at the fair who collects curved blades. Show me one that shines.',0,6),
    axe('My wagon needs a camp axe. A compact head will fit beneath the seat.',0,1),
    knife('The fair is over. For counting silver on the road I keep a narrow purse and a knife with a short guard.',1,6)),
  person(0,'agnes',visitors[3][0],visitors[3][1],'Household', ['mara','osric','collector'],'hammer',172,
    sword('My lord’s son takes his oath this spring. A stepped pommel would match his father’s.',3,6),
    sword('A new usher stands at the door. Our household wears a plain guard.',1,1),
    sword('Our gatekeeper wants a straight blade. He has his old scabbard yet.',0,1)),
  person(0,'mara','Lady Mara','Landowner','Household', ['iven','agnes','collector'],'quench',185,
    sword('My brother taught me to spot a good sword. He would pick the chestnut grip.',2,1),
    sword('The ford is narrow. My escort wants a blade with a short guard for the crossing.',1,6),
    sword('The children of my house are grown. For the eldest, a stepped pommel like the one on my seal.',3,6)),
  person(0,'iven',setBuyers.iven.name,'Quartermaster','River guard', ['edwin','mara','nell'],'hammer',145,
    sword('We’re a sword short on the first watch. Straight blade, same as the others.',0,1),
    sword('I need a sword for the relief. Give it a flax grip so I can tell the shifts apart.',2,6),
    sword('The men on the stair carry their swords close. Give this one a short guard.',1,6)),
  person(0,'wren','Wren','Outlaw','Bastards Reach', ['matthias','osric','wulfric'],'grind',47,
    knife('One snag in the lining is enough. Cut the guard short.',1,6),
    knife('This one goes in my boot. Keep the pommel plain and the sale between us.',3,1),
    knife('A curved blade will part a drawstring with one pull. Keep my name out of it.',0,6)),

  person(1,'nell',wool.contact,'Factor','Wool traders', ['collector','ulf','wulfric'],'grind',58,
    knife('The first knife on the cloth sells the rest. A curved blade catches the light.',0,6),
    knife('My shears are too clumsy for the fine bales. A straight knife, with a clean edge.',0,1),
    knife('No dyes near the white wool. Bind this one in flax and I’ll put it with the shears.',2,6)),
  person(1,'collector',setBuyers.collector.name,'Collector','Wool traders', ['wyn','nell','matthias'],'grind',160,
    knife('I have its twin already. All it lacks is a stepped pommel to make a pair.',3,6),
    sword('My father wore a sword with a plain guard. I’d like one for the hall.',1,1),
    sword('I have a place above the fire for a sword with a stepped pommel. You’ll see its shadow on the beams.',3,6)),
  person(1,'wyn','Wyn','Weaver','Cloth hall', ['ulf','nell','saewyn'],'grind',34,
    knife('My loom knife went out with the last bolt. A curved blade lifts a single thread.',0,6),
    knife('I trim my borders by lamplight. Bind the grip in flax and I can see it.',2,6),
    knife('The warp keeps catching as I reach across. Can you make me a short guard?',1,6)),
  person(1,'ulf','Ulf','Drover','Wool traders', ['nell','collector','edwin'],'quench',63,
    axe('I cut stakes for the pens every night. Give me a twin head so I can turn it when one edge dulls.',0,6),
    knife('I cut the sheep free of briars. A plain guard keeps the thorns off my knuckles.',1,1),
    axe('The night pen needs a new rail. I’ll know my axe by the flax binding in the moonlight.',2,6)),

  person(2,ironMerchant.id,ironMerchant.name,'Iron merchant','Iron traders', ['cenric','saewyn','nell'],'quench',94,
    axe('Crates come in with the lids nailed down. Give me a compact head and a hard edge.',0,1),
    knife('I test every bundle before I pay. A straight knife cuts the lashings neatly.',0,1),
    axe('My men lay their axes down among the ropes. Give us a flax binding to mark the iron crew’s tools.',2,6)),
  person(2,'cenric','Cenric','Shipwright','Shipyard', ['leof','wulfric','osric'],'hammer',84,
    axe('I rough out the ribs with one edge and keep the other keen for fitting. I need a twin head.',0,6),
    axe('The old haft split driving wedges. I’d know my own axe by the chestnut binding.',2,1),
    axe('There’s little room to swing below deck. A compact head for the inside seams, please.',0,1)),
  person(2,'saewyn','Sæwyn','Sailmaker','Shipyard', ['wulfric','cenric','wyn'],'grind',42,
    knife('A hooked cut saves a lot of picking. Can you put a keen edge on a curved blade?',0,6),
    knife('I lay canvas by the yard. Give me a straight blade that follows the chalk.',0,1),
    knife('The apprentices mix their knives up with mine. Put a stepped pommel on this one.',3,6)),
  person(2,'leof','Leof','Watchman','Harbour watch', ['saewyn','cenric','iven'],'quench',138,
    sword('The quay is slick. I want a stepped pommel to stop the sword slipping my hand.',3,6),
    sword('I stand the night watch. Bind my sword in chestnut so it won’t show in the dark.',2,1),
    sword('I meet the customs boat at dawn. A short guard won’t foul the ladder as I climb.',1,6)),
]

// Keep the first draw and first receipt intact.
export function latestPurchase(b:Buyer) {
  return b.repeats?.at(-1) ?? b.sale
}

function laterNeeds(needs:Need[], first:Need) {
  return needs.filter(n => n.type !== first.type || n.slot !== first.slot || n.part !== first.part)
}

export function nextNeed(b:Buyer) {
  if (!b.sale) return b.need
  // Older saves store only the first draw. Their agreed jobs remain frozen.
  const later = b.laterNeeds ?? laterNeeds(people.find(p => p.id === b.id)!.needs,b.need)
  const index = (b.repeats?.length ?? 0) % (later.length+1)
  return later[index] ?? b.need
}

export function customerWorld(seed:number): Customers {
  if (!Number.isInteger(seed) || seed < 0 || seed > 0xffffffff) throw Error('Invalid world seed')
  // A private stream keeps visits and forge rolls independent of world creation.
  let n = seed
  function pick<T>(pool:T[]) {
    n = (Math.imul(n,1664525) + 1013904223) >>> 0
    return pool[Math.floor(n / 2**32 * pool.length)]
  }
  const buyers = people.map(({district,id,name,role,faction,ties,stage,purse,needs}) => {
    const {regionId,town} = districts[district]
    const distant = people.filter(p => p.district !== district && !ties.includes(p.id))
    const contacts = [...ties, pick(distant).id]
    // Keep the original stream and both opening choices for each seed.
    const need = {...pick(needs.slice(0,2))}
    const budget = Math.round(purse * pick([.8,1,1.2]))
    return {id,name,role,faction,regionId,town,contacts,need,budget,stage,laterNeeds:laterNeeds(needs,need).map(n => ({...n}))}
  })
  const world = {seed,buyers}
  if (!validNetwork(world)) throw Error('Invalid customer network')
  return world
}

export function validNetwork(world:Customers) {
  if (!Array.isArray(world?.buyers) || world.buyers.length !== 15) return false
  const byId = new Map(world.buyers.map(b => [b.id,b]))
  if (byId.size !== people.length) return false
  for (const {id,district,ties} of people) {
    const b = byId.get(id)
    if (!b || b.town !== districts[district].town || b.regionId !== districts[district].regionId ||
        !Array.isArray(b.contacts) || b.contacts.length !== 4 || new Set(b.contacts).size !== 4 || b.contacts.includes(id) ||
        b.contacts.some(key => !byId.has(key)) || !ties.every((key,i) => b.contacts[i] === key) ||
        byId.get(b.contacts[3])!.regionId === b.regionId ||
        !Number.isSafeInteger(b.budget) || b.budget <= 0 || !b.need || !partName(b.need.type,b.need.slot,b.need.part)) return false
  }
  // Check reach from each independent entry into the trade, even for directed ties.
  for (const start of ['osric','nell','cenric']) {
    const seen = new Set([start])
    for (const id of seen) for (const next of byId.get(id)!.contacts) seen.add(next)
    if (seen.size !== byId.size) return false
  }
  return true
}

// An old independent autosave and its named copies must agree even when the
// player opens either one first. No prior meetings are inferred on migration.
export function restoreCustomers(state:Career) {
  if (state.shop?.independent) state.customers ??= customerWorld(21)
}
