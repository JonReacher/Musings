import { learning } from './apprenticeship'
import type { Career } from './career'
import { townCondition } from './commerce'
import { draw, fees, hasTrade, knows, type Drawing } from './discovery'
import { need, nominal, value } from './craft'
import { distinction, markRate } from './identity'
import { competingBid } from './houses'
import { type Buyer } from './customers'
import { type Treatment, treatments } from './rare-stock'
import { circumstances } from './relationships'
import { profiles } from './roster'
import { forgeLevel, grade, level, slots } from './smithy'
import { trades } from './traditions'
import { tierUnlocked } from './transactions'

// A warrant comes from the same person as a personal request, acting here for
// a crew, muster or household. The buyer's own need and purse remain intact.
type BuyerKind = 'Trade' | 'Muster' | 'Household'
type Warrant = { type:number; kind:BuyerKind; title:string; line:string; again:string; specialist?:boolean }
export const warrants:Record<string,Warrant> = {
  edwin:{type:5,kind:'Trade',title:'A knife at each post',
    line:'A mare went down in the traces last night. We’d nearly lost her by the time a lad came running with a knife.',
    again:'The mare’s foaled. We’ve opened up the old stables across the lane and I want a knife hanging by every door.'},
  matthias:{type:3,kind:'Trade',title:'The first stall at the fair',
    line:'Buyers come to my stall in pairs. The moment I sell one dagger, the other fellow wants one just like it.',
    again:'I sold the last of yours to a man who’d passed us twice. He came back the third time with his brother.'},
  aldous:{type:0,kind:'Muster',title:'Across the ford',
    line:'My father ferries the new watch over at dusk. I’m tired of him having to bring their swords back for the morning watch.',
    again:'The old man’s boat rides higher these days. I’d like to do the same for the watch at the lower crossing.'},
  radulf:{type:0,kind:'Trade',title:'School prizes',
    line:'My best pupils are leaving to take service. I can’t send them out with the wooden swords they learnt on.',
    again:'Two of last year’s boys rode back for a lesson. One still keeps his prize in the very cloth you wrapped it in.'},
  bennet:{type:4,kind:'Muster',title:'The left flank',
    line:'My squires can all use a mace with either hand. Now I need enough of them to prove it.',
    again:'They knocked the straw knight off its peg. I’ve twice as many squires coming to practise.'},
  garin:{type:0,kind:'Muster',title:'The wool road',
    line:'The wool bales go by night this year. If I can put a sword on every wagon we can leave the lamps dark.',
    again:'Every bale reached the fair. The other dealers saw your work and want their escorts armed as well.'},
  wyn:{type:3,kind:'Trade',title:'Along the looms',
    line:'I’ve more weavers than blades. When a shuttle jams we pass a single dagger down the line.',
    again:'The dyers borrowed two of ours to cut cord. They’ve offered to pay if I can order more.'},
  alys:{type:2,kind:'Trade',title:'Where the barges turn',
    line:'We tie up below the bridge now. A watchman on the bank needs a long reach to keep strangers off a low deck.',
    again:'There are more boats tied up at the bend than there are men to guard them. The toll keeper will meet my price.'},
  dunstan:{type:1,kind:'Trade',title:'A year of spokes',
    line:'There’s good ash down in the wood. I can give every new hand a bench if you can give each an axe.',
    again:'I wore out a saw before I found a chip on one of your edges. My son’s opening a yard of his own.'},
  cenric:{type:1,kind:'Trade',title:'Keel and rib',
    line:'The ribs have to go in before the tide comes round. I’ll pay well for axes I can leave with the night crew.',
    again:'The hull floated true. Now the owner wants another and he’s paying for our tools.'},
  signe:{type:3,kind:'Trade',title:'Salt under canvas',
    line:'A wet sack of salt is a ruined sack. My crew need blades to cut the lashings at a moment’s notice.',
    again:'One of the lads took his along when he shipped out. I’d like the fresh hands to have the same chance.'},
  petra:{type:4,kind:'Muster',title:'The pay wagon',
    line:'Twice now we’ve had to turn back before the quarry. I’m putting an escort round the wages.',
    again:'The miners saw what the escort carried. They’ve voted to pay for a watch on the cutting floor too.'},
  meriel:{type:2,kind:'Household',title:'The reed wardens',
    line:'The high water has hidden the shore path. My wardens need to stand off a boat without stepping into the lake.',
    again:'My son liked your work so much that he’s drawn up a second watch. He can pay for this one himself.'},
  letta:{type:5,kind:'Trade',title:'A clean edge',
    line:'I send my assistants out with fresh linen and clean water. Each needs a little knife that answers on the first cut.',
    again:'Three villages now call on us. I want a spare bag of tools ready at the far end of the road.'},
  adela:{type:3,kind:'Household',title:'Gifts for the embassy',
    line:'The old custom is to exchange daggers at table. It used to be a small table.',
    again:'Our hosts recognised your mark before I could name the maker. They’ve ordered gifts for their sons.'},
  elsin:{type:5,kind:'Trade',title:'In the scriptorium',
    line:'My pupils are sharpening their quills with a kitchen knife. The cook would like it back.',
    again:'The cook has his knife. Now the clerks of the court have seen ours and want a set for their own desks.'},
  freyda:{type:2,kind:'Muster',title:'Along the wall',
    line:'The new tower looks down on a narrow path. One good row of polearms should spare us a good deal of shouting.',
    again:'The east tower has asked for the same arms. I’d like your mark on both ends of the wall.'},
  ysabel:{type:0,kind:'Household',title:'The queen’s peace',
    line:'Both houses will take their oath before me. They must go home with equal gifts. I leave the work to you.',
    again:'Your swords now hang in two halls that once sent only threats. I have more halls in mind.'},
  markus:{type:4,kind:'Household',title:'Wardens of the bells',
    line:'When the bells ring for council my wardens go first. A fine mace says more than a herald in a crowd.',
    again:'The guilds sent their thanks. Now they want the same honour for the wardens of their own doors.'},
  hroth:{type:0,kind:'Household',title:'No borrowed colours',
    line:'I’ve chiefs here wearing the colours of three different kings. It’s time they wore one mark on their swords.',
    again:'The swords are all accounted for. I counted them myself. Now send a fresh rack for the boats.'},
  linnet:{type:1,kind:'Trade',title:'A path through the alders',specialist:true,
    line:'One fallen alder kept twelve laden horses on the road till dark. I’ll put an axe on every third saddle.',
    again:'We cut our way through before noon. The men who take the long road north have asked for axes too.'},
  kenelm:{type:2,kind:'Muster',title:'Riders on the ridge',specialist:true,
    line:'I can see a rider coming for a mile up here. I’d like to be able to keep him a good six feet away.',
    again:'The riders took one look at the points above the cart and carried on. I’ve another convoy due next week.'},
}

type Pattern=Pick<Drawing,'type'|'slot'|'part'>
export type Consideration =
  | {kind:'material'; id:Treatment}
  | {kind:'drawing'; drawing:Pattern}
  | {kind:'charter'}
export type Proposal = {
  patronId:string; day:number; tier:number; minimum:number; maximum:number
  quantity:number; weeks:number; rate:number; risk:number; repeat:boolean
  payment:Consideration; pattern?:Pattern
  example?:{id:number; slot:number; part:number}
  market?:string; rival?:{name:string; discount:number}
}

export function privateStyle(type:number,slot:number) {
  return Object.values(trades).some(t=>t.type===type && t.slot===slot)
}

const drawingPrice=(part:number)=>[0,0,22,68,155,360][grade(part)]
export function goodsFor(town:Buyer['town'],budget:number) {
  const local=trades[town].goods
  // A modest order can cover basic wire from Acworth, never a costly
  // court stone for a couple of common knives.
  return treatments[local].price<=budget ? local : 'wire'
}
function inKind(state:Career, buyer:Buyer, type:number, tier:number, budget:number,
  roll:(n:number)=>number, issued?:Pattern):Consideration {
  const s=state.shop!
  if (!hasTrade(state,buyer.town) && fees[buyer.town]<=budget) return {kind:'charter'}
  if (!issued && roll(1)<.46) {
    // Never release a teaching master's exclusive Tier V variant.
    const styles=slots[type].flatMap((_,slot)=>[7,8,9,10].flatMap(part=>
      grade(part)<=tier+1 && drawingPrice(part)<=budget &&
        !(part===10 && privateStyle(type,slot)) && !knows(s,type,slot,part)
        ? [{type,slot,part}] : []))
    if (styles.length) return {kind:'drawing',drawing:styles[Math.floor(roll(2)*styles.length)]}
  }
  return {kind:'material',id:goodsFor(buyer.town,budget)}
}

export function allowance(q:Proposal) {
  const gift=q.payment
  return gift.kind==='charter' ? fees[profiles.get(q.patronId)!.town] :
    gift.kind==='drawing' ? drawingPrice(gift.drawing.part) : treatments[gift.id].price
}

// The choices only live for this draw. Keep a commission to the real buyer,
// but pay out of the purse for the whole crew rather than a personal bid.
export function supplyChoices(state:Career,busy:Set<string>) {
  const s=state.shop!, p=s.identity, book=state.contracts
  if (!s.independent || learning(s) || !state.signature || !s.discovery || !state.customers || !p ||
      p.overall<6 || s.handForged<3 || book?.current || book?.history[0]?.debt ||
      (book?.next ?? 0)>s.day) return []
  const day=s.day, world=state.customers, smith=level(s)
  const work=book?.history ?? []
  const specialty=distinction(s,'renown')
  const candidates=Object.entries(warrants).flatMap(([patronId,{type,kind,specialist}],index)=>{
    if (busy.has(patronId) || smith<forgeLevel(s,type,1)) return []
    const buyer=world.buyers.find(b=>b.id===patronId)
    if (!buyer || day<(buyer.declinedUntil ?? 0)) return []
    const {town,regionId}=buyer
    const {trusted,traits,funds,levy}=circumstances(state,buyer,type)
    const family=p.families[type]
    const repeat=work.some(c=>c.patronId===patronId && c.outcome==='fulfilled')
    if (specialist && specialty!==type && !repeat) return []
    const roll=(n:number)=>draw(world.seed,day,6100+index*16+n)
    const established=trusted>0 || repeat || !!buyer.met || state.travel?.destinations.includes(town)
    if (!family.renown && !(established && p.reliability>=2)) return []
    if (!established && !hasTrade(state,town) && !(p.prestige>=6 && family.renown>=8 && roll(0)<.12)) return []
    if (kind==='Household' && p.prestige<6 && !trusted) return []
    if (kind==='Muster' && !levy && p.reliability<2 && family.renown<6) return []
    const purse=funds*(kind==='Trade'?1:2)
    const available=[1,2,3,4,5].filter(k=>smith>=forgeLevel(s,type,k) &&
      tierUnlocked(state,regionId,k) && value(type,k,1)*1.2<=purse)
    const viable=available.filter(k=>s.parts[type].some(slot=>slot.includes(k)))
    if (!viable.length) return []
    // One loan of a new design per patron. The enclosed style becomes a
    // working drawing on signature, even if the agreement later falls through.
    let pattern:Pattern|undefined
    if ((kind==='Household' || repeat && trusted || levy && established) && roll(7)<.42 &&
        !work.some(c=>c.patronId===patronId && c.pattern)) {
      const drawings=available.filter(k=>k>=2 && k<=4 && k<=viable.at(-1)!+1)
        .flatMap(k=>slots[type].flatMap((_,slot)=>[k,k+5].flatMap(part=>
          knows(s,type,slot,part)?[]:[{type,slot,part}])))
      pattern=drawings[Math.floor(roll(8)*drawings.length)]
    }
    const tier=pattern ? grade(pattern.part) : roll(3)<.6 ? viable.at(-1)! : viable[Math.floor(roll(4)*viable.length)]
    const ceiling=nominal(smith,need(type,tier))
    const minimum=kind==='Household' && ceiling>=2 && value(type,tier,2)*1.2<=purse ? 2 : 1
    const maximum=ceiling>minimum && value(type,tier,minimum+1)*1.2<=purse ? minimum+1 : minimum
    const condition=townCondition(s,town)
    const rate=condition?.kind===type ? condition.rate : 0
    const quantity=(type===5||type===3 ? 4 : 3)+(levy || repeat ? 1 : 0)
    const weeks=repeat && trusted ? 3 : trusted || p.reliability>=4 || levy ? 2 : 1
    const rival=competingBid(state,town,type)
    const offer:Proposal={
      patronId,day,tier,minimum,maximum,quantity,weeks,repeat,
      rate:10+markRate(s,type)+traits.generosity+Math.min(6,trusted*2)+rate,
      risk:Math.max(0,17+(condition?.risk ?? 0)-traits.loyalty*2-Math.min(8,trusted*2)),
      payment:inKind(state,buyer,type,tier,2*value(type,tier,minimum),roll,pattern),
      ...(pattern && {pattern}),...(rival && {rival}),
      ...(condition && (rate || condition.risk) && {market:condition.title}),
    }
    const example=family.example
    if (example && !pattern && roll(5)<.6) {
      // A remembered fitting must leave a slot capable of meeting the tier.
      const want=example.parts.flatMap((part,slot)=>
        knows(s,type,slot,part) && grade(part)<=tier &&
        (grade(part)===tier || s.parts[type].some((p,j)=>j!==slot && p.includes(tier))) ?
          [{id:example.id,slot,part}] : [])
      if (want.length) offer.example=want[Math.floor(roll(6)*want.length)]
    }
    const weight=(repeat?5:established?3:1)*(levy?3:rate>0?1.5:1)
    return [{offer,type,weight}]
  })
  // One supply order at a time. A smith working in many towns should still
  // receive personal requests, letters and smaller local work.
  const scale=Math.max(1,candidates.reduce((n,c)=>n+c.weight,0)/12)
  return candidates.map(c=>({...c,weight:c.weight/scale}))
}
