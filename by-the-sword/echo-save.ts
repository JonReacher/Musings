import { names as towns } from './atlas/roads'
import type { Career } from './career'
import { contestReport } from './contests'
import { exhibitionCost, repairCost } from './echo-replies'
import { keyOf, scenes, sources, type Echo, type Source } from './echoes'
import { names } from './marks'
import { patrolSale } from './patrol'
import { suits } from './rare-stock'
import { districts, profiles } from './roster'
import { collection } from './set-trade'
import { slots } from './smithy'
import { handedOver } from './sword-history'
import { stages } from './workpiece'

const natural=(n:unknown):n is number=>Number.isSafeInteger(n) && (n as number)>=0
const label=(x:unknown)=>typeof x==='string' && x.length>0 && x.length<=250

function validIssue(e:Echo,r:Source,today:number) {
  const wear=e.issue==='wear', invite=e.issue==='invitation'
  if (e.issue!==undefined && !['fault','accident','wear','invitation'].includes(e.issue)) return false
  if (e.examined!==undefined && (!natural(e.examined) || e.examined<e.day || e.examined>today ||
      e.examined>e.day+14 || !e.issue || wear || invite)) return false
  if (e.issue && (!r.item || e.held!==(wear || invite))) return false
  if (wear!==(e.scene==='heir') || (invite && e.scene!=='show' && e.scene!=='song')) return false
  const reply=e.reply
  if (reply===undefined) return !e.issue || e.day+14>=today
  if (!e.issue || !reply || !natural(reply.day) || reply.day<(e.examined ?? e.day) || reply.day>today ||
      !Number.isSafeInteger(reply.trust) || reply.trust< -1 || reply.trust>2 ||
      !Number.isSafeInteger(reply.fame) || reply.fame< -3 || reply.fame>5 ||
      !Number.isSafeInteger(reply.silver) || reply.silver>0) return false
  const {choice,silver,score,restored}=reply
  if (choice==='restore' || choice==='repair') {
    if (wear!==(choice==='restore') || invite || !natural(score) || score>100 || typeof restored!=='boolean') return false
  } else if (score!==undefined || restored!==undefined) return false
  if (reply.invite!==undefined && (!towns.includes(reply.invite) || choice!=='exhibit' || reply.lesson)) return false
  if (reply.lesson!==undefined && (!label(reply.lesson) || choice!=='exhibit')) return false
  if (choice==='lapsed') return reply.day===e.day+15 && !silver && !reply.trust && !reply.fame
  if (reply.day>e.day+14) return false
  switch (choice) {
    case 'repair': case 'restore':return silver===-repairCost
    case 'lend':return invite && !!e.patron && !silver
    case 'exhibit':return invite && silver===-exhibitionCost
    case 'keep':return (wear || invite) && !silver
    case 'refuse':return !wear && !invite && !silver
    case 'pay':return !wear && !invite && silver===-Math.max(4,Math.ceil((r.item!.paid??18)/5))
    default:return false
  }
}

// Import never runs a draw or a handover. References point to the original
// immutable receipt in this career. A second reply cannot create a new item.
export function validEchoes(c:Career) {
  const book=c.echoes, cash=c.cashSales
  if (book===undefined && cash===undefined) return true
  if (!c.customers || !c.shop?.shift) return false
  const day=c.shop.day
  const date=(n:unknown)=>natural(n) && n>0 && n<=day
  if (cash!==undefined) {
    if (!Array.isArray(cash)) return false
    const ids=new Set<number>()
    for (const p of cash) {
      if (!p?.id || !natural(p.id) || ids.has(p.id) || p.dealId!=='cash-'+p.id ||
          !date(p.day) || !natural(p.paid) || !p.paid || !natural(p.m) || !names[p.m] ||
          !natural(p.type) || !Array.isArray(p.parts) || p.parts.length!==slots[p.type]?.length ||
          !p.parts.every(n=>natural(n) && n>0 && n<=10) || !label(p.client) || p.firstOwner!==p.client ||
          !handedOver(p,p.day!) || !districts.some(d=>d.regionId===p.regionId && p.client===d.town+' traders') ||
          (p.treatment!==undefined && !suits(p.type,p.treatment)) ||
          !stages.every(k=>natural(p.results?.[k]?.score) && p.results![k]!.score<=100)) return false
      ids.add(p.id)
    }
    if (collection(c).filter(p=>ids.has(p.id)).length!==ids.size ||
        c.shop.items.some(i=>!i.returnDeal && ids.has(i.id))) return false
  }
  if (book===undefined) return true
  if (!book || !date(book.day) || ![book.deals,book.tools,book.villages,book.market].every(natural) ||
      !Array.isArray(book.letters) || !Array.isArray(book.pending) || book.pending.length>48) return false
  if (book.readNews!==undefined) {
    const keys=new Set((c.customers.contests ?? []).filter(contestReport).map(x=>'c'+x.itemId))
    if (c.patrol?.standing!=null && patrolSale(c)) keys.add('p'+c.patrol.itemId)
    if (!Array.isArray(book.readNews) || !book.readNews.every(k=>keys.delete(k))) return false
  }
  if (!book.letters.length && !book.pending.length) return true
  const items=sources(c), ages=new Map<string,number>()
  let previous=-1
  for (const e of book.letters) {
    if (!e || !label(e.ref) || !date(e.day) || e.day<previous+2 || !towns.includes(e.town) ||
        !label(e.owner) || !stages.includes(e.focus) || !scenes.includes(e.scene) ||
        e.scene==='mending' || e.scene==='ropes' || (e.read!==undefined && e.read!==true) ||
        (e.word!==undefined && !profiles.has(e.word)) || (e.patron!==undefined && !profiles.has(e.patron)) ||
        !natural(e.variant) || e.variant>5 || !natural(e.standing) || e.standing>1 || !natural(e.fame) || e.fame>7 ||
        typeof e.luck!=='boolean' || typeof e.held!=='boolean') return false
    const key=keyOf(e), row=items.get(key), count=ages.get(key) ?? 0
    if (!row || row.id!==e.id || row.sold>=e.day || !validIssue(e,row,day) ||
        count>2 || (count===2)!==(e.scene==='song') ||
        (e.scene==='heir' ? count!==1 || !label(e.heir) : e.heir!==undefined) ||
        (e.scene==='song' ? !label(e.name) || e.issue!=='invitation' : e.name!==undefined) ||
        (!row.item && (count || e.scene!==(row.tool?'ford':'bridge')))) return false
    ages.set(key,count+1)
    previous=e.day
  }
  let due=0
  const queue=new Set()
  for (const p of book.pending) {
    if (!p || !label(p.ref) || !natural(p.due) || p.due<due || !natural(p.cycle) || p.cycle>2) return false
    const key=keyOf(p), row=items.get(key)
    if (!row || row.id!==p.id || p.due<=row.sold || queue.has(key) || p.cycle!==(ages.get(key) ?? 0)) return false
    due=p.due
    queue.add(key)
  }
  return true
}
