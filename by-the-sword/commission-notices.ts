import { offers as letters, type Career } from './career'
import { offers as village } from './shift'
import { receivedRequests } from './customer-book'
import { pairAvailable } from './set-trade'
import { buyerPortrait, loadBuyerPortraits, supportingPortrait } from './buyer-portraits'
import { client, orderId, windowFor } from './contracts'

// Unaccepted letters share a provisional serial. Accepting an unrelated
// letter must not make the remaining offers new again.
export function incoming(state:Career) {
  const s=state.shop!
  const entries=new Map<string,string>()
  const supply=state.contracts?.current
  if (supply && !supply.terms) entries.set(orderId(supply),supply.patronId)
  for(const j of letters(state)) if(!j.due) {
    const delivered=state.archive.filter(p=>p.patronId===j.patronId && p.title===j.title).length
    entries.set('letter:'+j.index+':'+delivered+':'+(state.mail?.letters.find(l=>l.index===j.index)?.day ?? s.apprentice?.nextDay ?? 0),j.patronId)
  }
  for(const o of village(s)) if(!o.due)entries.set(o.orderId,o.patronId)
  for(const b of receivedRequests(state)) if(!b.accepted) {
    const source=b.copyOffer?.evidence?.dealId ?? (b.sale ? 1+(b.repeats?.length??0) : 0)
    entries.set('request:'+b.id+':'+source+':'+(b.enquiry ?? 0),b.id)
  }
  if(s.apprentice?.invitation==='shoes' && s.apprentice.edwin!=='accepted')entries.set('stable','edwin')
  if(!state.pairOrder && pairAvailable(state))entries.set('pair:'+state.mail?.pair+':'+(state.setSales?.filter(s=>s.quote.orderId).length??0),'collector')
  return entries
}

export function commissionNotices(state:Career,persist:()=>void) {
  const seen=new Set(Array.isArray(state.announced)?state.announced:[])
  const queue=new Map<string,{id:string;line:string}>()
  let showing:HTMLElement|undefined
  let until=0
  function refresh(){
    queue.clear()
    const add=(key:string,id:string,line:string)=>{
      if (!seen.has(key)) queue.set(key,{id,line})
    }
    // Time-sensitive notices do not count as extra incoming business.
    const day=state.shop!.day, book=state.contracts, active=book?.current
    if (active?.terms) {
      const {due}=windowFor(active)
      if (day>=due-1) add(orderId(active)+'-due-'+due+'-'+day,active.patronId,
        client(active).name+' · Lot '+(active.loads.length+1)+' due '+(day===due?'today':'tomorrow')+' at Trade')
    }
    const past=book?.history[0]
    if (past?.outcome==='missed' && past.closed===day)
      add(orderId(past)+'-missed',past.patronId,client(past).name+' · Missed delivery. '+
        (past.debt?'Return '+past.debt+' silver at Trade':'Advance returned'))
    // Two days between offers and five to settle the longest invoice.
    for (const q of [active,...(book?.history.slice(0,3) ?? [])]) {
      if (q?.terms?.method!=='credit') continue
      for (const lot of q.loads) {
        if (lot.paid===day) add(lot.dealId+'-paid',q.patronId,client(q).name+' paid '+lot.balance+' silver')
        else if (!lot.paid && day>=lot.day+3) add(lot.dealId+'-late',q.patronId,
          client(q).name+' · Payment delayed to day '+(lot.day+5))
      }
    }
    const post=state.mail?.returned
    if (post?.day===day) add('clerk-'+day,'clerk','Your clerk returned '+post.count+' unsigned offer'+(post.count===1?'':'s')+'. No new mail today.')
    for (const [key,id] of incoming(state)) add(key,id,key.startsWith('supply-')?
      'A supply contract awaits your reply at Trade':'A new commission is available in Trade')
  }
  function tick(visible:boolean){
    if(showing && performance.now()>=until){
      showing.remove()
      showing=undefined
    }
    if(!visible || showing || !queue.size)return
    const [key,{id,line}]=queue.entries().next().value!
    queue.delete(key)
    const portrait=id==='clerk'?supportingPortrait('clerk'):buyerPortrait(id)
    if(id && !portrait)return
    showing=document.createElement('div')
    showing.id='commissionNotice'
    showing.setAttribute('role','status')
    showing.innerHTML=portrait+'<span></span>'
    showing.lastElementChild!.textContent=line
    loadBuyerPortraits(showing)
    document.getElementById('shop')!.append(showing)
    until=performance.now()+5000
    seen.add(key)
    state.announced=[...seen]
    persist()
  }
  return {refresh,tick}
}
