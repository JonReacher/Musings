import { journeyState, type Kingdom } from './atlas/roads'
import { learning } from './apprenticeship'
import { assistants, dailyWage, employed, onNotice, worker, type Assistant } from './assistants'
import { post } from './cashbook'
import type { Career } from './career'
import { lots } from './craft'
import { admit, draw } from './discovery'
import { recordHouse } from './estates'
import { houses, rival } from './houses'
import { beltFee, beltLife, staffSpare, takeSpare } from './mill-belt'
import { advanceWork } from './shift'
import type { Shop } from './smithy'
import { qualified, specialty } from './specialists'
import { calendarMinute } from './transactions'
import { stages, type Stage } from './workpiece'

type Calling={stage:Stage;town:Kingdom;voice:string;master:string;offer:string}
export const callings:Record<Assistant['id'],Calling>={
  mira:{stage:'quench',town:'Thorncastel',
    voice:'At home I slept beside the kiln. I could tell by the smell of the smoke when it was time to wake Father.',
    master:'Father came to see me work. He watched a whole morning without saying a word. Then he asked for a lesson.',
    offer:'I would stay if I had someone to teach. Father taught me for nothing.'},
  aldwin:{stage:'hammer',town:'Hrafnaburh',
    voice:'My brother builds ships. One day I’ll make every nail that holds his hull together. And the axe he keeps aboard.',
    master:'I sent my brother a little axe for his ship. He hung it over the hearth at home. Says it’s too good to take to sea.',
    offer:'My brother could use the silver. I could use a little more time at the anvil.'},
  hild:{stage:'grind',town:'Brackenford',
    voice:'A woodcutter saved two of my fingers. He showed me how to dress an axe before I could do myself a mischief.',
    master:'The old woodcutter still brings his axe round. He pays me in split logs. I’ve never asked him for silver.',
    offer:'I’d sooner stay here if you’ll let me show the others how to dress an edge.'},
  godric:{stage:'hammer',town:'Stanburh',
    voice:'A horse tells you soon enough if you’ve fitted a shoe badly. I wish a blade would do the same.',
    master:'Every apprentice I teach gets a turn with my mare. She’s got a good eye for bad work, and a better kick.',
    offer:'I’ve grown fond of this place. Give me a week of honest work and I’ll stay.'},
  edith:{stage:'grind',town:'Thornburh',
    voice:'Give me a handful of nails. I’ll tell you how many hands made them, by the nicks of the file.',
    master:'See that nick on the chapel door? I made those nails when I was twelve. My hand shook for a week.',
    offer:'I’d rather have a hand in the work here. There’s more I could show the others.'},
  leofric:{stage:'quench',town:'Dunstanmere',
    voice:'When my mother melted the last of her wedding silver, I asked to keep the old crucible. I still use it.',
    master:'I cast a silver clasp for Mother in her old crucible. She wears it to market, even in the rain.',
    offer:'I’d like to teach someone before I go. I might even find cause to stay.'},
}
type Bid={town:Kingdom; day:number; week?:{until:number;goal:number}}
type Response='raise'|'bonus'|'week'|'release'
type Result='raise'|'bonus'|'stay'|'release'|'depart'|'return'|'withdraw'
type Articles={
  rank:1|2; stage:Stage; day:number; start:number; taught:number; raises:number
  review:number; bid?:Bid; away?:{town:Kingdom;until:number}; spare?:number
  last?:{town:Kingdom;day:number;result:Result}
}
export type GuildStaff=Partial<Record<Assistant['id'],Articles>>
const payStep=2
const visitLength=14
const maxRaises=3
const price=[36,96]

export function staffAtHome(state:Career) {
  const s=state.shop, t=journeyState(state.travel)
  return !!s?.shift && !!s.discovery && !s.assistant && !learning(s) && t.current==='Acworth' && !t.underway
}

// Successful assignments already earn personal XP. Count existing work
// on older careers, without making idle days a source of recognition.
export function experience(s:Shop,p:Assistant) {
  const a=s.guildStaff?.[p.id]
  const xp=stages.map(stage=>specialty(s,p,stage))
  const attempts=xp.reduce((n,x)=>n+x,0)/10
  const taught=a?.taught??0
  const credit=attempts+2*taught
  const standing=credit+Math.floor(worker(s,p).xp/30)
  const preferred=specialty(s,p,callings[p.id].stage)
  return {xp,attempts,preferred,best:Math.max(...xp),taught,credit,standing}
}

function noWork(s:Shop,p:Assistant) {
  const w=worker(s,p)
  return !w.hired?p.name+' is away.':w.debt?'Settle '+p.name+'’s arrears first.':
    w.queue.length?'Wait for '+p.name+' to finish work.':''
}

export function promotion(state:Career,p:Assistant) {
  const s=state.shop!, a=s.guildStaff?.[p.id]
  if (!staffAtHome(state) || !worker(s,p).hired || a?.rank===2) return
  const {best,preferred,standing}=experience(s,p)
  const role=callings[p.id]
  const fee=price[a?1:0], rate=dailyWage(s,p)+payStep
  const need=Math.max(7,(a?.start??0)+2)
  const reason=noWork(s,p) || (a?.bid?'Answer the rival first.':
    best<qualified?'Reach '+qualified+' XP in one stage.':
    a && preferred<40 && best<60?'Reach 40 XP in '+role.stage+' or 60 XP in any stage.':
    a && standing<need?'Build standing to '+need+'.':
    state.silver<fee?'Need '+fee+' silver.':'')
  return {id:p.id,minute:calendarMinute(s),standing,master:!!a,rate,fee,need,reason}
}

export function promote(state:Career,p:Assistant,quote:NonNullable<ReturnType<typeof promotion>>) {
  const q=promotion(state,p)
  if (!q || q.reason || JSON.stringify(q)!==JSON.stringify(quote)) return false
  const s=state.shop!, a=s.guildStaff??={}, role=callings[p.id]
  post(state,'hiring',-q.fee,(q.master?'Master':'Journeyman')+' · '+p.name)
  if (q.master) {
    a[p.id]!.rank=2
    admit(state,role.town,p.name+' · master’s introduction')
  } else {
    a[p.id]={rank:1,day:s.day,stage:role.stage,start:q.standing,taught:0,raises:0,review:s.day+7}
  }
  return true
}

// A pair can work together on spare iron instead of risking a paid blank.
// A pupil cannot teach a stage until they have qualified in their own right.
export function lesson(state:Career,teacher:Assistant,pupil:Assistant,stage:Stage) {
  const s=state.shop!, a=s.guildStaff?.[teacher.id]
  if (!staffAtHome(state) || !a || teacher.id===pupil.id || !stages.includes(stage)) return
  const t=worker(s,teacher), p=worker(s,pupil)
  if (!t.hired || !p.hired || onNotice(s,teacher) || onNotice(s,pupil)) return
  const skill=specialty(s,teacher,stage), xp=specialty(s,pupil,stage)
  if (skill<qualified || xp>=Math.min(40,skill)) return
  const gain=Math.min(40-xp,skill-xp,a.rank===2 && a.stage===stage?20:10)
  const energy=16, fee=12, minutes=120
  const reason=noWork(s,teacher) || noWork(s,pupil) ||
    (p.energy<energy || t.energy<energy?'Each needs '+energy+' stamina.':
      !s.stock[1] || !s.stock[4]?'Need one charcoal and one wrought iron.':
      state.silver<fee?'Need '+fee+' silver.':'')
  return {teacher:teacher.id,pupil:pupil.id,stage,minute:calendarMinute(s),xp,gain,energy,minutes,fee,reason}
}

export function instruct(state:Career,teacher:Assistant,pupil:Assistant,q:NonNullable<ReturnType<typeof lesson>>) {
  const current=lesson(state,teacher,pupil,q.stage)
  if (!current || current.reason || JSON.stringify(q)!==JSON.stringify(current)) return false
  const s=state.shop!
  worker(s,teacher).energy-=q.energy
  worker(s,pupil).energy-=q.energy
  s.stock[1]--
  s.stock[4]--
  lots(s)
  post(state,'expenses',-q.fee,teacher.name+' teaches '+pupil.name+' · '+q.stage)
  const ratings=s.shift.specialties??={}
  ;(ratings[pupil.id]??={})[q.stage]=q.xp+q.gain
  s.guildStaff![teacher.id]!.taught++
  advanceWork(state,q.minutes)
  return true
}

export function spareQuote(state:Career,p:Assistant) {
  const s=state.shop!, w=worker(s,p), g=s.grounds
  if (!staffAtHome(state) || !w.hired || !s.guildStaff?.[p.id] || onNotice(s,p) || !g?.mill || staffSpare(s)) return
  const energy=12
  const reason=noWork(s,p) || (w.energy<energy?p.name+' needs '+energy+' stamina.':
    state.silver<beltFee?'Need '+beltFee+' silver.':'')
  return {id:p.id,minute:calendarMinute(s),left:g.belt,energy,fee:beltFee,reason}
}

export function laceSpare(state:Career,p:Assistant,q:NonNullable<ReturnType<typeof spareQuote>>) {
  const now=spareQuote(state,p)
  if (!now || now.reason || JSON.stringify(now)!==JSON.stringify(q)) return false
  const s=state.shop!
  worker(s,p).energy-=q.energy
  post(state,'expenses',-q.fee,p.name+' · Spare leather belt')
  s.guildStaff![p.id]!.spare=s.day
  return true
}

function settle(a:Articles,s:Shop,town:Kingdom,result:Result) {
  a.last={town,day:s.day,result}
  a.review=s.day+28
  delete a.bid
}

function leave(s:Shop,p:Assistant,why:'depart'|'release') {
  const a=s.guildStaff![p.id]!, town=a.bid!.town
  worker(s,p).hired=false
  a.away={town,until:s.day+visitLength}
  settle(a,s,town,why)
}

function outsideHouse(state:Career,town:Kingdom) {
  return !!state.customers && !rival(state,town).owned
}

export function withdrawBid(state:Career,town:Kingdom) {
  const s=state.shop!, staff=s.guildStaff
  if (!staff || !rival(state,town).owned) return
  for (const p of assistants) {
    const a=staff[p.id]
    if (a?.bid?.town===town) settle(a,s,town,'withdraw')
  }
}

export function proposal(state:Career,p:Assistant) {
  const s=state.shop!, a=s.guildStaff?.[p.id], bid=a?.bid
  if (!staffAtHome(state) || !a || !bid || !outsideHouse(state,bid.town) || !worker(s,p).hired) return
  const {credit}=experience(s,p)
  return {id:p.id,minute:calendarMinute(s),town:bid.town,day:bid.day,credit,late:onNotice(s,p),
    goal:bid.week?.goal??credit+2,until:bid.week?.until??s.day+7,started:!!bid.week,
    rate:dailyWage(s,p)+1,bonus:16+6*a.rank+4*a.raises,back:s.day+visitLength}
}

export function answerBid(state:Career,p:Assistant,q:NonNullable<ReturnType<typeof proposal>>,choice:Response) {
  const now=proposal(state,p), s=state.shop!, a=s.guildStaff?.[p.id]
  if (!now || !a?.bid || a.raises>=maxRaises || worker(s,p).debt || (q.started && !q.late && q.credit>=q.goal) ||
      JSON.stringify(q)!==JSON.stringify(now)) return false
  if (choice==='week') {
    if (a.bid.week) return false
    a.bid.week={goal:q.goal,until:q.until}
  } else if (choice==='release') {
    if (noWork(s,p)) return false
    leave(s,p,'release')
  } else {
    if (choice==='raise') a.raises++
    else if (choice==='bonus' && state.silver>=q.bonus) post(state,'wages',-q.bonus,p.name+' · retention bonus')
    else return false
    settle(a,s,q.town,choice)
  }
  return true
}

// Run once per midnight after paying the last shift. No unseen bid can
// remove a worker. The seven-day clock starts only on an explicit promise.
// A late handoff or unpaid wage keeps the worker until both are settled.
export function advanceStaff(state:Career) {
  const s=state.shop!, staff=s.guildStaff
  if (!staff) return
  const prepared=staffSpare(s)
  if (prepared && takeSpare(s)) {
    s.grounds!.belt=beltLife
    recordHouse(state,'The miller fitted '+prepared.name+'’s spare belt to the water hammer.')
  }
  for (const [i,p] of assistants.entries()) {
    const a=staff[p.id]
    if (!a) continue
    if (a.away && a.away.until<=s.day) {
      const ratings=s.shift.specialties??={}
      ;(ratings[p.id]??={})[a.stage]=specialty(s,p,a.stage)+10
      settle(a,s,a.away.town,'return')
      delete a.away
    }
    if (!worker(s,p).hired || !state.customers) continue
    const bid=a.bid, {standing,credit}=experience(s,p)
    if (bid) {
      if (!outsideHouse(state,bid.town)) settle(a,s,bid.town,'withdraw')
      else if (bid.week) {
        if (s.day<=bid.week.until && credit>=bid.week.goal) settle(a,s,bid.town,'stay')
        else if (s.day>=bid.week.until && !noWork(s,p)) leave(s,p,'depart')
      }
      continue
    }
    if (standing<5 || s.day<a.review || a.raises>=maxRaises) continue
    a.review=s.day+7
    // One invitation on the desk at a time. A known market or the
    // worker's own home may hear of a rising journeyman.
    if (assistants.some(other=>staff[other.id]?.bid)) continue
    const home=callings[p.id].town
    const towns=[...new Set([home,...(s.discovery?.rights??[]).map(r=>r.town)])]
    const candidates=towns.map(t=>rival(state,t)).filter(r=>!r.owned && !r.retiring)
    if (!candidates.length) continue
    const rand=(n:number)=>draw(state.customers!.seed,s.day,8500+3*i+n)
    const r=candidates[Math.floor(rand(0)*candidates.length)]
    const chance=Math.min(.76,.13+.025*standing+.085*a.rank+(r.busy ? .14 : 0))
    if (rand(1)<chance) a.bid={town:r.town,day:s.day}
  }
}

export function staffNotice(s:Shop) {
  const guild=s.guildStaff
  if (!guild) return ''
  for (const p of employed(s)) {
    const bid=guild[p.id]?.bid
    if (!bid) continue
    if (!bid.week) return p.name+' has another offer · See Assistants'
    if (onNotice(s,p)) return p.name+' has given notice · See Assistants'
    if (experience(s,p).credit>=bid.week.goal) return p.name+' will stay · Promise kept'
    return p.name+' may leave on day '+bid.week.until+' · See Assistants'
  }
  const back=assistants.find(p=>guild[p.id]?.last?.result==='return' &&
    guild[p.id]?.last?.day===s.day && !worker(s,p).hired)
  if (back) return back.name+' is back from '+guild[back.id]!.last!.town+' · Available to hire'
  const away=assistants.find(p=>guild[p.id]?.away)
  return away?away.name+' works away until day '+guild[away.id]!.away!.until:''
}

export function validStaff(state:Career) {
  const s=state.shop!, active=s.guildStaff
  if (active===undefined) return true
  if (!active || typeof active!=='object' || Array.isArray(active) || !s.shift || !s.discovery ||
      Object.keys(active).some(id=>!assistants.some(p=>p.id===id))) return false
  const whole=(n:number)=>Number.isSafeInteger(n)&&n>=0
  const date=(d:number)=>whole(d)&&d>=1&&d<=s.day
  const town=(k:Kingdom)=>typeof k==='string' && Object.hasOwn(houses,k)
  let offers=0, spares=0
  for (const p of assistants) {
    const a=active[p.id]
    if (a===undefined) continue
    const w=worker(s,p)
    if (!a || ![1,2].includes(a.rank) || a.stage!==callings[p.id].stage || !date(a.day) ||
        !whole(a.start) || a.start<qualified/10 || !whole(a.taught) || !whole(a.raises) || a.raises>maxRaises ||
        !whole(a.review) || a.review<a.day+7 || a.review>s.day+28 ||
        typeof w.hired!=='boolean' || !whole(w.xp) || !whole(w.debt)) return false
    const {best,preferred,credit,standing}=experience(s,p)
    const capacity=assistants.filter(other=>other!==p).reduce((n,other)=>
      n+stages.reduce((m,stage)=>m+Math.min(40,specialty(s,other,stage))/10,0),0)
    if (a.taught>capacity) return false
    if (a.spare!==undefined && (!s.grounds?.mill || !date(a.spare) || a.spare<a.day ||
        a.spare<s.grounds.mill || ++spares>1)) return false
    if (best<qualified || a.start+2*a.taught>standing || (a.rank===2 && ((preferred<40 && best<60) || standing<Math.max(7,a.start+2)))) return false
    if (a.last!==undefined && (!a.last || !date(a.last.day) || a.last.day<a.day+7 || !town(a.last.town) ||
        !['raise','bonus','stay','release','depart','return','withdraw'].includes(a.last.result))) return false
    if ((a.raises && !a.last) || a.last?.result==='raise' && !a.raises ||
        (['release','depart'].includes(a.last?.result??'') && !a.away)) return false
    if (a.away!==undefined && (!a.away || w.hired || w.debt || w.queue.length || a.bid || !a.last ||
        !['release','depart'].includes(a.last.result) || a.last.town!==a.away.town ||
        a.away.until!==a.last.day+visitLength || a.away.until<=s.day)) return false
    if (a.bid!==undefined) {
      const b=a.bid
      if (!b || !state.customers || !w.hired || a.raises>=maxRaises || !date(b.day) || b.day<a.day+7 ||
          standing<5 || a.review!==b.day+7 || (a.last && b.day<a.last.day+28) ||
          !town(b.town) || ++offers>1) return false
      if (b.week!==undefined && (!b.week || !whole(b.week.goal) || b.week.goal<2 || b.week.goal>credit+2 ||
          !whole(b.week.until) || b.week.until<b.day+7 || b.week.until>s.day+7)) return false
    }
  }
  return true
}
