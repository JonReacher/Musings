import type { Career, Piece } from './career'
import { billet } from './billets'
import { warrants } from './contract-offers'
import {
  client, contractAccount, contractStock, declineContract, deliverContract, extendContract, paymentOwned, priceContract,
  quoteDelivery, releaseContract, repayContract, replyBy, sealContract, windowFor, type Choice, type Contract,
} from './contracts'
import { ranks } from './craft'
import { detailName } from './customer-trade'
import { drawingName } from './exchange'
import { blueprint } from './exchange-book'
import { practice } from './identity'
import { confirmAction } from './pad-dialog'
import { treatment, treatments } from './rare-stock'
import { forgeCost, materials, tiers } from './smithy'
import { stageMinutes } from './workpiece'

type Button=(label:string, run:()=>void, id?:string, primary?:boolean, enabled?:boolean, pressed?:boolean)=>string
const products=['swords','axes','polearms','daggers','maces','knives']
const items=(ids:number[])=>ids.map(id=>'#'+id).join(', ')
const escape=(text:string)=>text.replaceAll('&','&amp;').replaceAll('<','&lt;')
const key='supply'

// Supply work stays loose stock. Point out a requested fitting without
// assigning a blank, changing a draft or reserving the finished piece.
export function supplyPlan(state:Career) {
  const q=state.contracts?.current, t=q?.terms
  if (!q || !t) return
  const {type}=warrants[q.patronId], fitting=q.pattern ?? q.example
  const text=client(q).name+' · '+t.count+' '+products[type]+' by day '+windowFor(q).due+
    ' · Tier '+tiers[q.tier-1]+' or higher · '+ranks[t.minimum]+(t.minimum<3?' or better':'')
  return {type,fitting,text:text+(fitting?' · '+detailName(type,fitting)+(q.example?' from #'+q.example.id:''):'')}
}

function gift(q:Contract) {
  const p=q.payment
  if (p.kind==='charter') return client(q).town+' trading rights'
  if (p.kind==='material') return treatments[p.id].name
  const {type,slot,part}=p.drawing
  return drawingName(type,slot,part)+' drawing'
}
function invoiceStatus(load:Contract['loads'][number],today:number) {
  const due=load.day+3
  return load.paid?'paid day '+load.paid:today<due?'due day '+due:'late · due day '+(due+2)
}
function invoices(q:Contract,today:number) {
  return q.loads.map(load=>{
    return '<p>Day '+load.day+' · '+items(load.ids)+' · '+load.balance+' silver '+invoiceStatus(load,today)+
      (load.cashInstead?' · Silver in place of the gift':'')+'</p>'
  }).join('')
}

// Collection lists each weapon's share of the sale. The buyer settles the
// whole lot together. Show the actual invoice, including unsettled credit.
export function supplyReceipt(state:Career,piece:Piece) {
  const book=state.contracts
  if (!book || typeof piece.orderId!=='string' || !piece.orderId.startsWith('supply-')) return
  const q=book.current?.terms?.orderId===piece.orderId ? book.current :
    book.history.find(c=>c.terms.orderId===piece.orderId)
  const t=q?.terms
  if (!q || !t) return
  const index=q.loads.findIndex(load=>load.dealId===piece.dealId && load.ids.includes(piece.id!))
  const load=q.loads[index]
  if (!load) return
  const final=index===t.lots-1
  const deduction=final && t.deduction && !load.cashInstead ? ' · '+t.deduction+' silver for '+gift(q) : ''
  return 'Day '+load.day+' · '+items(load.ids)+' · '+t.unit+' silver each'+
    (final?' · '+t.deposit+' silver advanced on day '+t.signed:'')+deduction+
    '. Lot balance · '+load.balance+' silver '+invoiceStatus(load,state.shop!.day)+'.'
}

// A draft and a selection of numbered pieces belong to this visit to Trade.
// The only durable choices are sealed terms, extensions and actual payments.
export function contractDesk(state:Career,board:HTMLDialogElement,button:Button,
  changed:()=>boolean,makeStock:()=>void,render:(selection?:string,message?:string)=>void,
  read:(selection:string)=>void) {
  const s=state.shop!, book=state.contracts
  let draft:Choice|undefined, selected:number[]=[], pickedLot=-1
  function update(ok:boolean,message:string,to=key) {
    if (!ok) return render(to,'The stock or terms changed. Check this letter again.')
    if (changed()===false) message+=' · Changes are only in this session. Download your game at Rest.'
    render(to,message)
  }
  function refresh(id:string) {
    const panel=board.querySelector<HTMLElement>('.orderDetail')!
    const top=panel.scrollTop
    read(key)
    board.querySelector<HTMLElement>('.orderDetail')!.scrollTop=top
    const control=board.querySelector<HTMLButtonElement>('#'+id)
    control?.focus({preventScroll:true})
    control?.scrollIntoView({block:'nearest'})
  }
  function terms(q:Contract) {
    const {type}=warrants[q.patronId]
    draft??={size:'full',method:'cash',minimum:q.minimum}
    const t=q.terms ?? priceContract(q,s.day,draft)!
    const substitute=paymentOwned(state,q)
    const trade=t.deduction && !substitute
    const total=t.count*t.lots*t.unit-(trade?t.deduction:0)
    const balance=total-t.deposit-q.loads.reduce((n,v)=>n+v.balance,0)
    const dates=Array.from({length:t.lots},(_,i)=>windowFor({...q,terms:t},i))
    const timetable=dates.map(({opens,due},i)=>{
      const label=t.lots===1?due:opens+'–'+due
      return i<q.loads.length?'<s>'+label+'</s>':label
    }).join(' · ')
    const stock=contractStock(state,q,t.minimum)
    const ready=stock.filter(row=>!row.reason)
    // Price up all remaining lots. A weekly order can eat a month's metal
    // even when the first rack is full. Assume ordinary bars and the current
    // belt, no future repairs, billets, extra practice or rejected pieces.
    const left=Math.max(0,t.count*(t.lots-q.loads.length)-ready.length), cost=forgeCost(type,q.tier)
    const metal=left*cost.bars, fuel=left*cost.charcoal
    const powered=Math.min(left,s.grounds?.belt ?? 0)
    const minutes=(mill:boolean)=>Object.values(stageMinutes(q.tier,mill)).reduce((n,v)=>n+v,0)
    const time=(left-powered)*minutes(false)+powered*minutes(true)
    const hours=Math.floor(time/60)+' h'+(time%60?' '+time%60+' min':'')
    const plan=ready.length+' ready · '+(ready.length>=t.count?'Enough for this lot':t.count-ready.length+' short this lot')+
      (left?'<br>For '+left+' more in all · '+metal+' '+materials[cost.mat].toLowerCase()+' bars + '+fuel+' charcoal'+
        '<br>At this bench ≈ '+hours+' · '+left*(cost.energy-practice(s,type))+' stamina'+
        (metal>s.stock[cost.mat] || fuel>s.stock[1] ?
          '<br><b>Short of stock</b> · '+s.stock[cost.mat]+' bars and '+s.stock[1]+' charcoal in store':''):'')
    const fallback=q.payment.kind==='material'?'':' Cash if already yours.'
    const credit='Three days from delivery, after payroll'+(q.risk?' · '+q.risk+'% chance of two more days':'')
    const payment=t.method==='credit'?credit:t.method==='cash'?'Paid on delivery':trade?
      'Trade '+t.deduction+' from the last lot for '+gift(q)+'.'+fallback:'Already yours. Cash on delivery.'
    const adjustment=q.rival?'Competing bid from '+escape(q.rival.name)+' · −'+q.rival.discount+' per piece':''
    const note=[adjustment,q.market && escape(q.market)].filter(Boolean).join(' · ')
    const sheet='<div class="supplyBill" aria-live="polite">'+
      '<div class="supplySum">'+total+' silver <small>'+(q.terms?'Agreed':'Offer')+'</small></div>'+
      '<div>'+t.lots+' '+(t.lots===1?'lot':'weekly lots')+' × '+t.count+' '+products[type]+' at '+t.unit+' each</div>'+
      '<div class="supplyDates">'+(t.lots===1?'Due by day ':'Delivery days · ')+timetable+'</div>'+
      '<div>'+t.deposit+' advance '+(q.terms?'received':'on signing')+' · '+balance+(q.loads.length?' still to earn':' balance')+'</div>'+
      '<div>'+(q.pattern || trade && q.payment.kind==='drawing'?'<span id="supplyDrawing"></span>':'')+payment+'</div>'+
      (note?'<div class="supplyBid">'+note+'</div>':'')+'</div>'
    const previous=q.repeat?book?.history.find(v=>v.patronId===q.patronId && v.outcome==='fulfilled'):undefined
    const last=previous?.loads.at(-1)
    const brief='<div class="supplyBrief"><small>'+warrants[q.patronId].kind+' contract · '+client(q).town+
      ' · '+(q.terms?'Signed day '+t.signed:'Reply by day '+replyBy(q))+'</small>'+
      '<h2>'+warrants[q.patronId].title+'</h2><p>“'+(q.repeat?warrants[q.patronId].again:warrants[q.patronId].line)+'”</p>'+
      '<strong>'+client(q).name+' · '+client(q).role+'</strong>'+
      (last?'<div class="supplyMemory">Previous order fulfilled day '+last.day+' · '+items(last.ids)+'</div>':'')+'</div>'
    const quality=ranks[t.minimum]+(t.minimum<3?' or better':'')
    const model=q.pattern?' · Use '+drawingName(q.pattern.type,q.pattern.slot,q.pattern.part)+
      (q.terms?' · Drawing received':' · Keep the drawing on signing'):
      q.example?' · Match the '+detailName(type,q.example)+' on #'+q.example.id:''
    const instructions='<div class="supplyNeeds">Signed '+products[type]+' · Tier '+tiers[q.tier-1]+
      ' or higher · '+quality+model+
      '</div>'
    const risk='Miss a date or withdraw and you owe the advance, lose trust, 1 standing and 4 recognition.'
    const warning='<div class="supplyRisk">'+risk+' You can buy three extra days once for '+t.extensionCost+' silver.</div>'
    const form=(controls:string,actions:string)=>
      '<div class="supplyPaper">'+brief+instructions+'<div class="supplyColumns"><div>'+controls+'</div>'+
      sheet+'</div><div class="supplyActions">'+actions+'</div></div>'

    if (!q.terms) {
      function option(field:keyof Choice,value:string|number,label:string) {
        const id='supply-'+field+'-'+value
        return button(label,()=>{
          draft={...draft!,[field]:value}
          refresh(id)
        },id,false,value!=='barter' || !substitute,draft![field]===value)
      }
      const group=(name:string,buttons:string)=>'<div class="supplyOptions" role="group" aria-label="'+name+
        '"><small>'+name+'</small><div>'+buttons+'</div></div>'
      const volume=option('size','trial','2 pieces')+option('size','full',q.quantity+' pieces')+
        (q.weeks>1?option('size','weekly',q.weeks+' × '+(q.quantity-1)+' weekly'):'')
      const standard=q.maximum===q.minimum?'':group('Grade',option('minimum',q.minimum,ranks[q.minimum])+
        option('minimum',q.maximum,ranks[q.maximum]))
      const barter=q.payment.kind==='charter'?'Rights':q.payment.kind==='drawing'?'Drawing':'Material'
      const payment=group('Payment',option('method','cash','Cash')+option('method','credit','On account')+
        option('method','barter',barter))
      const stockNote='<div class="supplyPlan">'+plan+'</div>'
      const accept=button('Sign · +'+t.deposit+' silver',()=>confirmAction(
        'Supply '+t.lots+' lot'+(t.lots===1?'':'s')+' of '+t.count+' '+quality+' '+products[type]+
        ' for '+total+' silver'+(trade?' and '+gift(q):'')+'? '+t.deposit+' paid up front. '+
        (t.method==='credit'?'Balance three to five days after delivery. ':'')+
        (t.lots===1?'Due':'First lot due')+' by day '+t.firstDue+'. '+risk,()=>
          update(sealContract(state,t),'Signed · '+t.deposit+' silver received.'+(q.pattern?' Drawing added to the Forge.':''))),
        'signSupply',true)
      const decline=button('Pass',()=>confirmAction('Pass on this contract? No loss of standing.'+
        (q.rival?' '+q.rival.name+' gets the work.':''),()=>update(declineContract(state,q),'Contract declined.','')),'passSupply')
      return form(group('Order',volume)+standard+payment+stockNote,accept+decline+warning)
    }

    const lot=q.loads.length, {opens,due}=windowFor(q,lot)
    const special=({item}:typeof ready[number])=>!!(item.source || item.treatment || item.tier>q.tier)
    if (lot!==pickedLot) {
      // Never quietly include a rare piece or something worth more than the bid.
      selected=ready.filter(r=>!special(r) && r.item.value<=t.unit).slice(0,t.count).map(r=>r.item.id)
      pickedLot=lot
    }
    const quote=quoteDelivery(state,selected)
    const pick=ready.length>=t.count && selected.length<t.count && s.day>=opens ?
      ready.find(r=>!selected.includes(r.item.id))?.item.id : undefined
    const rows=stock.map(({item,reason})=>{
      const {id}=item, included=selected.includes(id)
      const source=billet(item.source), finish=treatment(item.treatment)
      const label='<b>#'+id+' · '+item.quality+' '+(tiers[item.tier-1] ?? '')+
        (Number.isSafeInteger(item.masterId)?' · Staff copy of #'+item.masterId:'')+
        (source?' · '+source.name+' billet':'')+(finish?' · '+finish.name:'')+
        '</b><span>'+(reason || item.value+' silver')+'</span>'
      return button(label,()=>{
        selected=included?selected.filter(n=>n!==id):[...selected,id]
        refresh('supply-item-'+id)
      },'supply-item-'+id,id===pick,!reason && (included || selected.length<t.count),included)
    }).join('')
    const timing=s.day<opens?'Opens day '+opens:due===s.day?'Due today':'Due day '+due
    const controls='<strong>Lot '+(lot+1)+' of '+t.lots+' · '+timing+'</strong>'+
      '<div class="supplyPlan">'+plan+'</div>'+
      '<div class="supplyLoad"><small>'+selected.length+' / '+t.count+' selected</small>'+rows+'</div>'+
      '<div class="supplyPlan">'+(ready.some(special)?
        'Choose named billets, special finishes and higher tiers by hand.':
        'Use loose stock or staff copies. Sets, equipped pieces and other orders stay out.')+'</div>'
    const bill=t.method==='credit'?'Invoice':'Deliver'
    const amount=quote?' · '+quote.balance+' silver':''
    const when=t.method==='credit'?' in three to five days':' now'
    const grant=quote?.grant?' and '+gift(q):''
    const caution=quote && quote.value>t.count*t.unit?' These pieces are worth '+quote.value+' in stock.':''
    const handOver=button(bill+' lot'+amount,()=>{
      if (quote) confirmAction('Hand over '+items(quote.ids)+' for '+quote.balance+' silver'+when+grant+'?'+caution,
        ()=>update(deliverContract(state,quote),'Handed over '+items(quote.ids)+' · '+quote.balance+' silver'+when+
          grant+(quote.last?' · Contract fulfilled. +1 trust.':''),quote.last?'history':key))
    },'sendSupply',!!quote,!!quote)
    const forge=button('Make for stock',makeStock,'forgeSupply',!quote&&!pick)
    const extend=q.extended!=null?'':button('Buy 3 days · '+t.extensionCost,()=>confirmAction(
      'Pay '+t.extensionCost+' silver to move all remaining deadlines three days later?',
      ()=>update(extendContract(state,q),'Deadlines extended by three days.')),'extendSupply',false,state.silver>=t.extensionCost)
    const release=button('Withdraw',()=>confirmAction('Withdraw from this contract? '+risk+
      ' Any unpaid advance will remain a debt.',()=>update(releaseContract(state,q),'Contract ended. Your remaining stock is yours.','history')),'releaseSupply')
    return form(controls,handOver+forge+extend+release+
      '<div class="supplyRisk">'+risk+(q.extended!=null?' Extension used.':'')+caution+'</div>')+invoices(q,s.day)
  }
  function entry() {
    const q=book?.current
    if (!q) return
    const t=q.terms
    return {key,active:!!t,id:q.patronId,name:client(q).name,label:warrants[q.patronId].title,
      status:t?'Lot '+(q.loads.length+1)+' / '+t.lots+' · due day '+windowFor(q).due:'Supply contract · reply by day '+replyBy(q),
      show:()=>terms(q)}
  }
  function note() {
    const past=book?.history[0]
    const {receivable,paymentDay}=contractAccount(state)
    const late=past?.outcome==='missed' && past.closed+2>=s.day?
      '<p>Day '+past.closed+' · Missed '+client(past).name+'’s delivery. Lost trust, standing and recognition.</p>':''
    const money=late+(receivable?'<p>Outstanding invoices · '+receivable+' silver · Next payment day '+paymentDay+'</p>':'')
    if (!past?.debt) return money
    return money+'<p>Return '+past.debt+' silver to '+client(past).name+' before taking another supply contract.</p>'+
      button('Repay advance · '+past.debt,()=>confirmAction('Return '+past.debt+' silver to '+client(past).name+'?',
        ()=>update(repayContract(state,past),'Advance repaid.','history')),'repaySupply',true,state.silver>=past.debt)
  }
  function history() {
    return (book?.history ?? []).map(q=>{
      const outcome=q.outcome==='fulfilled'?'Fulfilled':q.outcome==='missed'?'Deadline missed':'Withdrawn'
      const grant=q.terms.deduction && q.outcome==='fulfilled' && !q.loads.at(-1)?.cashInstead?' · '+gift(q):''
      const {lots,count,minimum,unit}=q.terms
      return '<div class="supplyRecord"><strong>'+warrants[q.patronId].title+' · '+client(q).name+'</strong>'+
        '<div>'+q.loads.length+' / '+lots+' lots · '+count+' '+ranks[minimum]+' '+
        products[warrants[q.patronId].type]+' at '+unit+' silver</div>'+
        '<div>'+outcome+' day '+q.closed+' · '+q.terms.deposit+' advance'+
        (q.outcome==='fulfilled'?' received':q.debt?' partly outstanding':' returned')+grant+'</div>'+invoices(q,s.day)+'</div>'
    }).join('')
  }
  function mount() {
    const el=board.querySelector('#supplyDrawing'), q=book?.current
    if (el && q?.pattern) {
      const {type,slot,part}=q.pattern
      el.append(blueprint(q.pattern,drawingName(type,slot,part),'Use this drawing for '+warrants[q.patronId].title))
    } else if (el && q?.payment.kind==='drawing')
      el.append(blueprint(q.payment.drawing,gift(q),'Payment for '+warrants[q.patronId].title))
  }
  return {entry,note,history,mount}
}
