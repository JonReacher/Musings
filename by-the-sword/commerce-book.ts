import { names, towns, type Kingdom } from './atlas/roads'
import type { Career } from './career'
import { bookCargo, buyReserve, cargoOffer, consignable, delayMessage, emergencyOffer, graceDays, ironToll,
  localCarrier, marketHeadline, onTheRoad, rescueOffer, resolveDelay, roadNews, supplierName, townCondition } from './commerce'
import { ranks } from './craft'
import { hearsay } from './household'
import { confirmAction } from './pad-dialog'
import { treatments } from './rare-stock'
import { materials } from './smithy'
import { trades } from './traditions'
import './commerce-book.css'

const goods=(town:Kingdom,rare:boolean,grade:number)=>ranks[grade]+' · '+consignable(town,grade).map(([id,n])=>
  n+' '+materials[id].toLowerCase()).join(' + ')+(rare?' + '+treatments[trades[town].goods].name:'')

// Only the local counter and the player's own waybills appear here.
// Closing the exchange discards an unconfirmed choice of extra material.
export function cartersPost(state:Career,town:Kingdom,body:HTMLElement,finish:(ok:boolean,note:string)=>void) {
  const s=state.shop!, accounts=s.commerce?.carriers ?? {}
  const local=localCarrier(state,town), book=accounts[town]
  const event=townCondition(s,town), word=roadNews(state,town)
  const carts=onTheRoad(s), reserve=emergencyOffer(state)
  const next=Math.ceil(s.day/7)*7+1
  const cell=towns[town][4]
  const banner=event ? marketHeadline(event) : town+' · Ordinary trade through day '+(next-1)
  const conditions=(event?'“'+event.line+'”':'The road is clear. The stalls are paying their usual prices.')+
    (ironToll(s,town)?' Local ore and worn daggers cost 1 extra silver per lot.':'')
  body.classList.add('carters')
  body.innerHTML=`<div class="cartWord">
    <div class="tripTown" style="background-position:${cell%4*100/3}% ${Math.floor(cell/4)*50}%" aria-hidden="true"></div>
    <div><b>${banner}</b><p>${conditions}</p></div>
  </div><div class="cartPages"><div class="cartOffer"></div><div class="cartRoad"></div></div>`
  const offer=body.querySelector<HTMLElement>('.cartOffer')!
  const road=body.querySelector<HTMLElement>('.cartRoad')!

  function button(target:HTMLElement,id:string,text:string,price:number,question:string,run:()=>void) {
    const el=document.createElement('button')
    el.id=id
    el.textContent=text
    if (price>state.silver) {
      el.disabled=true
      el.append(' · '+(price-state.silver)+' short')
    }
    el.onclick=()=>confirmAction(question,()=>{
      if (el.isConnected && !el.disabled) run()
    })
    target.append(el)
  }

  const ordinary=cargoOffer(state,town)
  const parcel=cargoOffer(state,town,false,true)
  const extra=treatments[trades[town].goods]
  function quote(rare=false) {
    offer.innerHTML='<small>'+town+' · Supplies</small><h3>'+(local?supplierName(town):'Word at the stall')+'</h3>'
    if (!local || !ordinary) {
      const reason=!local ? town==='Hrafnaburh'?'The iron merchants want someone on the wool road to vouch for you.':
        town==='Wulfhamstead'?'The factor keeps a cart for the people who buy her charcoal.':
        'The carters know the hands that supply the village. Sell goods here to meet one.' :
        book?.cargo?.delay?'“'+delayMessage(s,town)+'”':
        book?.cargo?'Your load is on its way. Ask again after delivery, from day '+Math.max(book.cargo.due,Math.ceil(book.booked/7)*7+1)+'.':
        book && book.booked>=next-7?'You had my place on this week’s cart. Try me again on day '+next+'.':
        carts.length===2?'The smithy has room for two carts on the road. Both are already coming.':
        'Another smith has booked this week’s cart. Ask again on day '+next+'.'
      offer.insertAdjacentHTML('beforeend','<p>'+reason+'</p>')
      return
    }

    const regular=book?.orders && state.customers?.buyers.find(b=>b.id===local.id)
    const tale=regular ? hearsay(state,regular) : ''
    const line=book?.report?.delivery==='recalled'?'I lost a fare when you called that load back. See this one through and we’ll mend things.':
      parcel?'I put a little something aside for you. There’s room in the cart if you’d like it.':
      tale ? tale :
      book?.bond===3?'Your mark is on the tailboard now. When the others come asking, I keep your place for last.':
      local.line
    const {grade,change,discount}=ordinary
    const terms=[grade===2?'Extra test bar included':book?.orders ? book.orders+(book.orders===1?' load':' loads')+' received' : 'One load a week',
      change && 'Freight '+(change>0?'+':'−')+Math.abs(change)+' silver',discount && 'Past trade −'+discount+' silver'].filter(Boolean).join(' · ')
    const greeting=document.createElement('p')
    greeting.textContent='“'+line+'”'
    offer.append(greeting)
    offer.insertAdjacentHTML('beforeend',`<div class="cartLoad"><b>${goods(town,rare,grade)}</b><span>${terms}</span></div>`)
    if (parcel) {
      const add=document.createElement('button')
      add.id='cartParcel'
      add.setAttribute('aria-pressed',String(rare))
      add.textContent=(rare?'Leave ':'Add ')+extra.name+' · '+(rare?'−':'+')+(parcel.paid-ordinary.paid)+' silver'
      add.onclick=()=>{
        quote(!rare)
        offer.querySelector<HTMLButtonElement>('#cartParcel')!.focus()
      }
      offer.append(add)
    }
    for (const guard of [false,true]) {
      const q=cargoOffer(state,town,guard,rare)!
      const label=guard?'Guarded cart':'Shared cart'
      const due='Day '+q.due
      const risk=guard?'Guaranteed arrival':q.risk+'% chance of a '+graceDays+'-day delay'
      const ask='Prepay '+q.paid+' silver for '+goods(town,rare,grade)+'? '+label+' to Acworth · '+due+
        '. '+risk+'. You’ll have '+(state.silver-q.paid)+' silver left.'
      button(offer,guard?'bookGuard':'bookCart',label+' · '+q.paid+' silver\n'+due+' · '+risk,
        q.paid,ask,()=>finish(bookCargo(state,q),'Paid '+q.paid+' silver · '+label+' due day '+q.due))
    }
  }
  quote()

  road.innerHTML='<h3>On the road · '+carts.length+' / 2</h3>'
  for (const source of carts) {
    const c=accounts[source]!.cargo!
    const route=document.createElement('div')
    route.className='cartStatus'
    const terms=c.delay ? 'Delayed · Arrives day '+(c.due+graceDays) : 'Due day '+c.due+
      (c.risk?' · '+c.risk+'% risk of delay':' · Guarded')
    route.innerHTML='<b>'+source+' · '+c.paid+' silver paid</b><span>'+goods(source,c.rare,c.grade)+'</span><em>'+terms+'</em>'
    if (c.delay && source!==town)
      route.insertAdjacentHTML('beforeend','<span>'+supplierName(source)+' · “'+delayMessage(s,source)+'”</span>')
    const q=rescueOffer(state,source)
    if (q) {
      route.insertAdjacentHTML('beforeend','<span>Wait for free or settle now.</span>')
      const i=names.indexOf(source)
      button(route,'cartRelief'+i,'Bring it in now · '+q.cost+' silver',q.cost,
        'Pay '+q.cost+' silver for a relief cart? You’ll receive the whole load now.',
        ()=>finish(resolveDelay(state,q,'relief'),source+' · Cart unloaded at the smithy.'))
      button(route,'cartRecall'+i,'Recall · '+q.refund+' silver back',0,
        'Give up this load for a refund of '+q.refund+' silver? You lose '+(c.paid-q.refund)+
        ' silver and put future terms at risk.',
        ()=>finish(resolveDelay(state,q,'recalled'),source+' · Load recalled. Refunded '+q.refund+' silver.'))
    } else if (c.delay) route.insertAdjacentHTML('beforeend','<span>Return to Acworth to hire a relief cart or recall this load.</span>')
    road.append(route)
  }
  if (!carts.length) road.insertAdjacentHTML('beforeend',`<p>Book in person. Carts unload at your forge in Acworth at midnight, even if you’re away. Regulars get better terms.</p>`)
  if (reserve) {
    road.insertAdjacentHTML('beforeend','<b>Emergency stores</b><p>One ore and three charcoal, once this week.</p>')
    button(road,'cartReserve','Buy now · '+reserve.price+' silver',reserve.price,
      'Spend '+reserve.price+' silver for the village’s one emergency lot? You’ll receive one ore and three charcoal now.',
      ()=>finish(buyReserve(state,reserve.day),'Emergency stores · Added one ore and three charcoal.'))
  }
  const reports=names.filter(t=>accounts[t]?.report).sort((a,b)=>accounts[b]!.report!.day-accounts[a]!.report!.day)
  if (ordinary && !carts.length && !reserve && !reports.length)
    road.insertAdjacentHTML('beforeend','<div class="cartPainting" aria-hidden="true" style="background-image:url(textures/echoes/road.webp)"></div>')
  if (word && !reserve && carts.length<2)
    road.insertAdjacentHTML('beforeend','<div class="cartRumour"><b>Word from '+word.town+'</b><em>'+marketHeadline(word.condition)+'</em></div>')
  if (!reports.length) return
  road.insertAdjacentHTML('beforeend','<h4>Last word from each supplier</h4>')
  for (const source of reports) {
    const r=accounts[source]!.report!
    const summary=r.delivery==='recalled'?'Recalled · '+Math.floor(r.paid*.75)+' silver back':
      r.delivery==='relief'?'By relief cart':r.delivery==='late'?'Arrived late':'On time'
    road.insertAdjacentHTML('beforeend','<div class="cartReceipt"><b>Day '+r.day+' · '+supplierName(source)+
      '</b><span>'+summary+' · '+goods(source,r.rare,r.grade)+'</span></div>')
  }
}
