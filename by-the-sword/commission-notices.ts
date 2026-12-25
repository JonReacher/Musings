import { offers as letters, type Career } from './career'
import { offers as village } from './shift'
import { receivedRequests } from './customer-book'
import { pairAvailable } from './set-trade'
import { buyerPortrait, loadBuyerPortraits } from './buyer-portraits'

// Unaccepted letters share a provisional serial. Accepting an unrelated
// letter must not make the remaining offers new again.
export function incoming(state:Career) {
  const s=state.shop!
  const entries=new Map<string,string>()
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
  let queue=new Map<string,string>()
  let showing:HTMLElement|undefined
  let until=0
  function refresh(){
    queue=incoming(state)
    for(const key of queue.keys())if(seen.has(key))queue.delete(key)
  }
  function tick(visible:boolean){
    if(showing && performance.now()>=until){
      showing.remove()
      showing=undefined
    }
    if(!visible || showing || !queue.size)return
    const [key,id]=queue.entries().next().value!
    queue.delete(key)
    const portrait=buyerPortrait(id)
    if(!portrait)return
    showing=document.createElement('div')
    showing.id='commissionNotice'
    showing.setAttribute('role','status')
    showing.innerHTML=portrait+'<span>A new commission is available in Trade</span>'
    loadBuyerPortraits(showing)
    document.getElementById('shop')!.append(showing)
    until=performance.now()+5000
    seen.add(key)
    state.announced=[...seen]
    persist()
  }
  return {refresh,tick}
}
