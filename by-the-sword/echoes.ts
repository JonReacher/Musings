import type { Kingdom } from './atlas/roads'
import type { Career, Piece } from './career'
import type { Stage } from './workpiece'
import { draw } from './discovery'
import { districts, profiles } from './roster'
import { treatment } from './rare-stock'
import { collection } from './set-trade'
import { seasonDays, embargo } from './seasons'
import { resaleFor, buybackFor, currentOwner } from './sword-history'
import { contestFor, contestReport } from './contests'
import { hasMeasurements } from './forge-specs'
import { handling } from './encounters/commissions'
import { awardStanding } from './transactions'
import { acclaim } from './identity'
import { toolBatches } from './craft'
import { slots } from './smithy'
import { openClaim, storyIndex } from './echo-witness'

export const year=4*seasonDays
export const scenes=['bridge','ford','mill','road','ropes','muster','patrol','hunt','hall','show','heir','mending','ship','flood','tent','song'] as const
export type Scene=typeof scenes[number]
export type Source={
  ref:string; id?:number; sold:number; town:Kingdom; owner:string; patron?:string
  item?:Piece; tool?:number; count?:number; grade?:number
}
export type Reply={
  choice:'repair'|'restore'|'pay'|'refuse'|'exhibit'|'lend'|'keep'|'lapsed'
  day:number; silver:number; trust:number; fame:number; score?:number; restored?:boolean; invite?:Kingdom; lesson?:string
}
export type Echo={
  ref:string; id?:number; owner:string; patron?:string; town:Kingdom; day:number
  scene:Scene; variant:number; held:boolean; luck:boolean; focus:Stage
  standing:number; fame:number; word?:string
  issue?:'fault'|'accident'|'wear'|'invitation'; examined?:number; reply?:Reply
  heir?:string; name?:string; read?:true
}
type Candidate={ref:string; id?:number; due:number; cycle:number}
export type Echoes={
  day:number; deals:number; villages:number; tools:number; market:number
  pending:Candidate[]; letters:Echo[]
  readNews?:string[]
}

export function freshEchoes(day:number):Echoes {
  return {day,deals:0,villages:0,tools:0,market:0,pending:[],letters:[]}
}

export function keyOf(p:{ref:string;id?:number}) {
  return p.ref+'/'+(p.id??0)
}

function signed(p:Piece) {
  return !!(p.id && p.type!=null && p.m!=null && p.parts?.length===slots[p.type]?.length &&
    ['hammer','quench','grind'].every(k=>Number.isFinite(p.results?.[k]?.score)))
}

// Instant bids used to discard the piece entirely. Keep a provenance record
// for the first of a trade and distinguished work. Never invent earlier sales.
export function rememberMarket(state:Career,item,regionId:string,paid:number) {
  const world=state.customers, s=state.shop!
  if (!world || !s.discovery || !signed(item) || !paid || item.returnDeal) return
  const trades=state.cashSales ??= []
  if (!item.sketch && !item.treatment && item.quality!=='Masterwork' && trades.some(p=>p.type===item.type)) return
  const owner=districts.find(d=>d.regionId===regionId)
  if (!owner) return
  const client=owner.town+' traders', day=s.day, dealId='cash-'+item.id
  // The serial of an accepted job and the market's receipt are independent.
  const copy=structuredClone(item)
  delete copy.edgePasses
  trades.push({...copy,dealId,day,firstOwner:client,client,regionId,title:'Cash sale · '+client,
    history:[...(copy.history ?? []),{day,owner:client,dealId}],paid,gain:0})
}

// Index only at handover boundaries or on demand. Keep references, never a
// second inventory, a stale bid or a cached copy of the buyer on the save.
export function sources(state:Career) {
  const rows=new Map<string,Source>()
  const add=(row:Source)=>rows.set(keyOf(row),row)
  const world=state.customers!, histories=storyIndex(state)
  for (const p of collection(state)) {
    if (!signed(p) || !p.dealId || !p.day || !p.firstOwner || p.patronId==='wren' || p.client==='Wren') continue
    const sold=p.day, sale=resaleFor(state,p)
    const patron=sale?.toId ?? p.patronId
    const town=(sale && profiles.get(sale.toId)?.town) ??
      districts.find(d=>d.regionId===p.regionId)?.town ?? profiles.get(patron)?.town ?? 'Acworth'
    add({ref:p.dealId,id:p.id,sold,town,owner:currentOwner(state,p,histories(p)) ?? p.firstOwner,patron,item:p})
  }
  for (const v of state.shop!.shift?.deliveries ?? []) {
    if (!v.orderId || !v.day) continue
    const patron=v.patronId, owner=profiles.get(patron)?.name
    if (!owner) continue
    const base={ref:v.orderId,sold:v.day,town:'Acworth' as const,owner,patron}
    if (v.id<2) add({...base,tool:v.id,count:v.batches ? v.batches*toolBatches[v.id].count : v.id ? 24 : 100,grade:v.grade})
    else for (const item of v.items ?? []) if (signed(item)) add({...base,item,id:item.id})
  }
  for (const tool of [0,1]) {
    const sold=world.toolDays?.[tool]
    if (sold) add({ref:'first-lot-'+tool,tool,sold,owner:'A market carter',town:'Acworth'})
  }
  return rows
}

function importance(p:Piece) {
  return (p.honor ? 4 : 0)+(p.quality==='Masterwork'?2:p.quality==='Fine'?1:0)+
    Number(!!p.treatment)+Number((p.tier ?? 1)>=3)
}

function serial(row:Source) {
  return row.id ?? 100000+(row.tool ?? 0)+row.sold*5+(row.patron?2:0)
}

const bulkOrder=(p:Piece)=>typeof p.orderId==='string' && p.orderId.startsWith('supply-')

// One bearer can write on behalf of a whole wagon. Choose once per paid
// load, not per sword. A hand-made original outranks any workshop copy.
function standards(rows:Map<string,Source>,seed:number,day:number,first:boolean) {
  const standards=new Map<string,Source>()
  const merit=(r:Source)=>importance(r.item!)+(r.item!.masterId?0:10)+draw(seed,r.id!,1737)
  for (const r of rows.values()) {
    if ((!first && day-r.sold>1) || !r.item || !bulkOrder(r.item)) continue
    const last=standards.get(r.ref)
    if (!last || merit(r)>merit(last)) standards.set(r.ref,r)
  }
  return standards
}

function plan(state:Career,book:Echoes,rows:Map<string,Source>,first:boolean) {
  const day=state.shop!.day, seed=state.customers!.seed
  const standard=standards(rows,seed,day,first)
  const keys=new Set([...book.letters,...book.pending].map(keyOf))
  let tool=[...book.letters,...book.pending].some(x=>!x.id)
  let blade=[...book.letters,...book.pending].some(x=>!!x.id)
  // Most deliveries produce no message. A smith's first tool and first
  // signed work have a much better chance to open the chronicle.
  for (const r of rows.values()) {
    const age=day-r.sold
    if (keys.has(keyOf(r)) || age<0 || (!first && age>1) || (standard.has(r.ref) && standard.get(r.ref)!==r)) continue
    const n=serial(r), roll=(i:number)=>draw(seed,n,1700+i)
    let due:number
    if (r.item) {
      const weight=importance(r.item)
      if (buybackFor(state,r.item) || (age>1 && (!weight || age>year*3)) ||
          (blade && roll(1)>=Math.min(.92,.24+.12*weight))) continue
      const days=2+Math.floor(roll(2)*(blade?12:4))
      due=Math.max(day,r.sold+days)
      if (age>1) due=day+3+Math.floor(roll(3)*year)
      blade=true
    } else {
      if (age>1 || (tool && (roll(1)>.14 || book.letters.slice(-12).some(e=>!e.id && day-e.day<16)))) continue
      due=r.sold+1+(tool?Math.floor(roll(2)*6):0)
      tool=true
    }
    book.pending.push({ref:r.ref,...(r.id && {id:r.id}),due,cycle:0})
    keys.add(keyOf(r))
  }
}

// Favour a scene supported by the recipient's actual work, not just the
// shape of the weapon. The same axe may join a muster or build a ship.
function chooseScene(state:Career,r:Source,cycle:number,roll:(stream:number)=>number):Scene {
  const p=r.item
  if (!p) return r.tool===0?'bridge':'ford'
  const type=p.type!, role=profiles.get(r.patron!)?.role ?? ''
  if (cycle>=2) return 'song'
  if (cycle===1 && r.patron && roll(11)<.61) return 'heir'
  const candidates:Scene[]=[]
  const levy=embargo(state.shop!)
  if (levy?.weapon===type || bulkOrder(p)) candidates.push('muster','patrol')
  if (p.honor || /steward|lady|abbess|prince|king|lord/i.test(role)) candidates.push('hall','show')
  if (r.patron==='osric' && type===5) return 'mill'
  if (type===5) candidates.push('mill','flood','hunt')
  if (type===1) candidates.push('ship','hunt','road')
  if (type===2) candidates.push('hunt','muster','patrol')
  if (type===0 || type===4) candidates.push('patrol','muster','hall')
  if (type===3) candidates.push('road','flood','hunt')
  if (importance(p)) candidates.push('show')
  if (/trade|merchant|carter|draper|factor/i.test(role)) candidates.push('road','road')
  const recent=state.echoes!.letters.slice(-3)
  const different=candidates.filter(a=>!recent.some(e=>e.scene===a))
  const options=different.length?different:candidates
  return options[Math.floor(roll(12)*options.length)]
}

const focusByScene:Record<Scene,Stage>={
  mill:'grind',ship:'hammer',ford:'hammer',bridge:'hammer',road:'quench',muster:'quench',
  patrol:'hammer',hunt:'grind',flood:'quench',show:'grind',hall:'hammer',heir:'quench',
  tent:'quench',song:'grind',mending:'grind',ropes:'grind',
}

// Blade behaviour and the carrier's fortunes use separate draws. A favour
// from an owner cannot improve a temper, nor does a defeat prove a fault.
export function trialOfUse(p:Piece,scene:Scene) {
  const focus=focusByScene[scene]
  const measured=hasMeasurements(p)
  const h=measured ? handling(p.type===4,p.finished!.values) : undefined
  // Use a measured swing when we have one. Other families have a stamped
  // profile. A skinning knife and a heavy ship axe suit different tasks.
  const head=p.parts?.[0]
  let fit=scene==='patrol' || scene==='road'?h?.nimble : scene==='hunt' || scene==='muster' || scene==='tent'?h?.long : undefined
  if (head && !measured) {
    if (scene==='hunt' && p.type===5) fit=[6,7,8,10].includes(head)
    if (scene==='mill' && p.type===5) fit=[1,2,4,9].includes(head)
    if (scene==='ship' && p.type===1) fit=[3,4,5].includes(head)
    if (scene==='hunt' && p.type===1) fit=[1,2].includes(head)
    if (scene==='hunt' && p.type===2) fit=[2,5,6,7].includes(head)
    if (scene==='flood' && p.type===3) fit=[1,3,5].includes(head)
  }
  const extra=treatment(p.treatment)
  const heat=p.results!.quench!.score
  const workmanship=.26*p.results!.hammer!.score+.31*heat+.18*p.results!.grind!.score+.25*p.results![focus]!.score
  const bearing=fit==null?0:fit?6:-3
  const merit=workmanship+bearing+Math.min(5,(p.tier??1)-1)+(extra?.temper??0)
  const stress=['muster','tent','flood','hunt','patrol'].includes(scene)?7:0
  const risk=Math.max(.018,Math.min(.65,(stress+77-merit)*.009+.036))
  return {focus,merit,fit,risk}
}

function resolve(state:Career,r:Source,cycle:number):Echo {
  const s=state.shop!, world=state.customers!, p=r.item
  const roll=(i:number)=>draw(world.seed,serial(r),1850+cycle*100+i)
  const receiver=world.buyers.find(b=>b.id===r.patron)
  const scene=chooseScene(state,r,cycle,roll)
  const trial=p && trialOfUse(p,scene)
  const held=(scene==='song' || scene==='heir') || (trial ? roll(1)>=trial.risk : (r.grade??1)>0 || roll(1)>.45)
  const experience=(receiver?.traits?.risk ?? 1)*.025+(receiver?.sale ? .04:0)
  const luck=roll(2)<.47+experience+(held ? .11 : -.05)
  const e:Echo={ref:r.ref,...(r.id && {id:r.id}),day:s.day,town:r.town,owner:r.owner,
    ...(r.patron && {patron:r.patron}),scene,focus:focusByScene[scene],variant:Math.floor(roll(3)*6),
    luck,held,standing:0,fame:0}
  if (!p) return e
  const prior=state.echoes!.letters.filter(x=>x.id===r.id)
  const old=prior.find(v=>v.heir)
  if (old?.heir) {
    e.owner=old.heir
    e.town=old.town
  }
  const exceptional=importance(p)>0 || !!p.excellent
  if (scene==='heir') {
    e.heir='The heir of '+e.owner
    if (receiver) e.town=profiles.get(receiver.contacts[3])?.town ?? e.town
    e.issue='wear'
  } else if (scene==='song') {
    const title=prior.find(x=>x.name)?.name ?? p.honor?.name
    const ballads=['Swallow at Dusk','Low Water','Winter Guest','The Far Bell','Ash and Amber','Grey Morning',
      'The Almond Tree','Rook’s Wing','Snow in May','The Red Kite','Fox in the Stubble','The Sixth Tide']
    const named=new Set(state.echoes!.letters.map(x=>x.name))
    const start=Math.floor(roll(13)*ballads.length)
    const place=[...ballads.slice(start),...ballads.slice(0,start)].find(name=>!named.has(name))
    e.name=title ?? place ?? (ballads[start]+' of '+e.town)
    e.issue='invitation'
  } else if (!held) {
    const weakest=(['hammer','grind','quench'] as Stage[]).sort((a,b)=>p.results![a]!.score-p.results![b]!.score)[0]
    e.focus=weakest
    e.issue=p.results![weakest]!.score<68 && roll(4)<.86?'fault':'accident'
  } else if (scene==='show' && exceptional) {
    e.issue='invitation'
  }
  if (scene==='muster' && !luck && roll(8)<.45) e.scene='tent'
  // A good result can travel even when the owner fared badly. Do not
  // repeat a contest or charge the player for refusing an unproven fault.
  if ((r.patron || scene==='song') && held && scene!=='heir' && (exceptional || (luck && roll(5)<.34))) {
    const amount=scene==='song'?7:exceptional?3:1
    const district=districts.find(d=>d.town===e.town)
    if (district && cycle>0) e.standing=awardStanding(state,district.regionId,1)
    e.fame=acclaim(state,p,amount,'Word from '+e.town)
    if (receiver && roll(6)<.68) {
      const candidates=receiver.contacts.filter(c=>!['wren','wulfric'].includes(c) && !world.buyers.find(b=>b.id===c)?.sale)
      if (candidates.length) e.word=candidates[Math.floor(roll(7)*candidates.length)]
    }
  }
  return e
}

// The midnight cursor consumes even quiet days. A due letter can wait two
// nights for a quiet morning. There is never a queue of commissions here.
export function advanceEchoes(state:Career) {
  const s=state.shop, world=state.customers
  if (!s?.shift || !world || !s.discovery) return
  const first=!state.echoes
  const book=state.echoes ??= freshEchoes(s.day-1)
  if (book.day>=s.day) return
  book.day=s.day
  for (let i=book.letters.length-1;i>=0;i--) {
    const e=book.letters[i]
    if (e.day<s.day-15) break
    if (openClaim(e) && e.day+14<s.day)
      e.reply={choice:'lapsed',day:s.day,silver:0,trust:0,fame:0}
  }
  const villages=s.shift.deliveries?.length ?? 0, deals=state.dealSerial ?? 0
  const tools=Object.keys(world.toolDays ?? {}).length, market=(world.marketSales?.length ?? 0)+(state.cashSales?.length ?? 0)
  let rows:ReturnType<typeof sources>|undefined
  if (first || deals!==book.deals || villages!==book.villages || tools!==book.tools || market!==book.market) {
    rows=sources(state)
    plan(state,book,rows,first)
    Object.assign(book,{deals,villages,tools,market})
    // A bulk order cannot fill every following morning with similar reports.
    book.pending.sort((a,b)=>a.due-b.due || (a.id??0)-(b.id??0))
    book.pending.length=Math.min(book.pending.length,48)
  }
  if (!book.pending.length || book.pending[0].due>s.day) return
  const last=book.letters.at(-1)
  if (last && last.day+2>s.day) return
  rows ??= sources(state)
  while (book.pending[0]?.due<=s.day) {
    const candidate=book.pending.shift()!
    const r=rows.get(keyOf(candidate))
    if (!r || candidate.due<s.day-2) continue
    const p=r.item
    if (p && (buybackFor(state,p) || s.items.some(i=>i.id===p.id))) continue
    const old=book.letters.filter(e=>e.id===r.id && e.ref===r.ref)
    if (old.length!==candidate.cycle || old.some(openClaim)) continue
    if (!candidate.cycle && p) {
      const c=contestFor(state,p)
      if (s.day-r.sold<seasonDays && ((c && contestReport(c)) || state.patrol?.itemId===p.id)) {
        // Let the ropes or patrol report stand on its own for a season.
        book.pending.push({...candidate,due:s.day+seasonDays})
        book.pending.sort((a,b)=>a.due-b.due)
        continue
      }
    }
    const e=resolve(state,r,candidate.cycle)
    book.letters.push(e)
    if (p && candidate.cycle<2) {
      const strength=importance(p)+Number(e.fame>0)+Number(!!contestFor(state,p)?.result)
      const roll=draw(world.seed,serial(r),2060+candidate.cycle)
      // A second account may concern ordinary work. A song takes a
      // remarkable original and usually another year in someone else's hands.
      const chance=candidate.cycle===0 ? Math.min(.94,.055+.17*strength) :
        (p.masterId || (!p.honor && p.quality!=='Masterwork' && strength<4)) ? 0 : Math.min(.55,.018+.051*strength)
      if (roll<chance) {
        const due=s.day+Math.floor(year*((candidate.cycle ? .96 : .55)+.9*draw(world.seed,serial(r),2063+candidate.cycle)))
        book.pending.push({...candidate,due,cycle:candidate.cycle+1})
        book.pending.sort((a,b)=>a.due-b.due)
      }
    }
    break
  }
}
