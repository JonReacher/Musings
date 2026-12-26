import { rumour } from './exchange'
import { contractDesk } from './contract-board'
import { clerkAvailable, returnDates, setReturnAfter } from './commission-arrivals'
import { commissionLimit, occupied } from './commission-slots'
import { showingNote } from './influence-ui'
import { destination } from './cargo'
import { courier, trainer } from './assistants'
import { decline as declineVisit, stableWork, stablePay } from './apprenticeship'
import { acceptCommission, releaseBrief, declineOffer, refusalDays, swordWorkReason, evaluatePatron, fitReport, forgeJob, offers as briefs, introductionFor, selectJob } from './career'
import { reserved } from './sets'
import { groups } from './commission-work'
import { patronPortrait } from './conversation'
import { patronTerms, villageTerms } from './job-terms'
import { causeLabel, readPatrol } from './patrol-ui'
import { acceptOrder, declineOrder, deliver, offers as orders, visitors } from './shift'
import { contacts, testLabel } from './assessment'
import { claimItem } from './transactions'
import { abandon, remainingEnergy } from './workpiece'
import { place } from './gifts'
import { confirmAction } from './pad-dialog'
import { emblem } from './journal'
import './commission-board.css'
import { types } from './smithy'
import { requestFits, requestFor, requirements } from './customer-trade'
import { pairAvailable, pairTerms, quoteSet } from './set-trade'
import { customerBook, receivedRequests } from './customer-book'
import { buyerPortrait, loadBuyerPortraits } from './buyer-portraits'

const villageTitles = ['Nails', 'Horseshoes', 'Marked daggers', 'Swept guard sword']
export const family = job => job?.type ?? (job?.id === 2 ? 3 : job?.id === 3 ? 0 : undefined)
export const title = job => job.title ?? villageTitles[job.id]
export const client = job => job.client ?? visitors[job.id][0]

export function commissionBoard(state, { start, test, inspect, changed, meetPatron, showSets }) {
  const s = state.shop
  const board = document.createElement('dialog')
  board.id = 'commissionBoard'
  board.setAttribute('aria-labelledby', 'boardTitle')
  document.body.append(board)
  board.onclose = () => board.remove()
  const actions = new Map<string, () => void>()
  function bind(root:HTMLElement) {
    root.querySelectorAll<HTMLButtonElement>('[data-task]').forEach(b => b.onclick = actions.get(b.dataset.task!)!)
    actions.clear()
  }
  function button(label, run, id = '', primary = false, enabled = true, pressed?:boolean) {
    const key = String(actions.size)
    actions.set(key, run)
    const toggle=pressed===undefined?'':'aria-pressed="'+pressed+'"'
    return `<button data-task="${key}" ${id ? 'id="' + id + '"' : ''} class="${primary ? 'orderPrimary' : ''}" ${toggle} ${enabled ? '' : 'disabled'}>${label}</button>`
  }
  let read:(key:string)=>void
  const supply=contractDesk(state,board,button,changed,()=>begin(null),render,key=>read(key))
  function pending(job) {
    return groups(s).find(group => group[0].commission?.orderId === job.orderId)
  }
  const pieces = job => s.items.filter(item => !reserved(s,item.id) &&
    (item.commission?.orderId === job.orderId ||
      (job.due && job.index!=null && !item.commission && evaluatePatron(job,item,s.day).accepted)))
  function status(job) {
    if (!job.due) return swordWorkReason(state,job.index) || 'Available'
    const rider = courier(s,job.orderId)
    if (rider) return 'On the road · '+rider.name
    const work = pending(job)?.[0]
    if (work) return (trainer(s,work.id) ? 'Training · ' : 'Resume · ') + work.stage
    if (job.id != null) {
      const {have,count} = villageTerms(s,job)
      return have >= count ? 'Ready to deliver' : have + ' / ' + count + ' in stock'
    }
    const stock = pieces(job)
    if (stock.length) return stock.some(item => evaluatePatron(job,item,s.day).accepted) ? 'Ready to deliver' : 'Review work'
    return job.draft ? 'Design in progress' : 'Accepted'
  }
  function begin(job, resume = false, groupId?: number) {
    selectJob(state, job, groupId)
    board.close()
    changed()
    start(job, resume)
  }
  function restart(job) {
    if (job) delete job.draft
    begin(job)
  }
  function stockActions(job, item) {
    const quote = job.index != null ? evaluatePatron(job, item, s.day) : null
    const handOver = quote?.accepted ? button('Deliver · Review finish', () => {
      if (!s.items.includes(item)) return
      selectJob(state, job)
      board.close()
      changed()
      inspect(item)
    }, '', true) : ''
    const practice = test && item.parts ? button((contacts(item) === 3 ? 'Practice' : 'Test') + ' at straw knight', () => {
      board.close()
      test(item.id)
    }) : ''
    const scrap = !item.commission?'':button('Scrap & restart', () => confirmAction(
      'Scrap #' + item.id + ' and restart this commission? Materials are spent.', () => {
        if (claimItem(s, item.id)) restart(job)
      }))
    return `<div class="orderPiece"><strong>${item.name} · #${item.id}</strong> · ${testLabel(item)}
      ${quote ? '<p>' + fitReport(job,item,s.day) + '</p>' : ''}
      <div class="orderActions">${handOver + practice + scrap}</div></div>`
  }
  function detail(job) {
    const day = s.day
    const decline = !job.due && s.apprentice?.invitation===job.index && job.index!=null ? {
      label:'Decline · At least three days clear',
      choose(){
        if(declineVisit(s,job.index)){changed();render('','Declined · No silver or standing lost.')}
      }
    } : s.independent && job.index != null && !job.due ? {
      label: 'Decline for ' + refusalDays + ' days',
      choose() {
        if (!declineOffer(state, job, day)) return render('', 'The offer has changed. Review the current terms.')
        changed()
        render('', title(job)+' declined until day '+(day+refusalDays)+'. Your silver and standing are unchanged.')
      },
    } : undefined
    const cause = job.cause ? button(causeLabel, () => readPatrol(state,board.querySelector('#boardCause')!), 'boardCause') : ''
    const village = job.id != null
    const order = village ? villageTerms(s,job) : undefined
    const terms = order ? order.lines : patronTerms(job,day)
    const market = !village && s.independent && place(job.regionId)
    let html = `<small>${job.due ? status(job) : 'Awaiting reply'}</small>
      <h2>${client(job)}</h2><strong>${title(job)}</strong>${cause}<p>“${order ? order.line : job.brief}”</p>
      <div class="orderTerms"><small>Requirements &amp; delivery</small><br>${terms.join('<br>')}<br>Hand over at River Gate.
      ${market ? '<br>Delivery earns standing in '+market.name : ''}</div>
      ${job.witnessId ? '<p>Recognized your mark on '+types[job.witnessType??3].toLowerCase()+' #'+job.witnessId+'</p>' : ''}`
    if (!village && patronPortrait(job.index) && !job.due) {
      const id = job.cause ? 'meetWatch' : job.index === 1 ? 'meetMara' : 'meetIven'
      const referral = introductionFor(state, job.index)
      return html + (referral ? '<p>'+referral+'</p>' : '') +
        button('Speak to ' + client(job), () => meetPatron(job, board.querySelector('#'+id),
          () => begin(state.active), message => render('', message), decline), id, true)
    }
    if (!job.due) {
      const refuse = village ? button('Decline · −1 trust',()=>confirmAction('Decline and lose one trust?',()=>{
        if (!declineOrder(s,job)) return
        changed()
        render('','Declined · −1 trust')
      })) : ''
      return html + button('Accept & start', () => {
        if (village ? acceptOrder(s, job) : acceptCommission(state, job.index)) begin(village ? job : state.active)
      }, 'startOrder', true) + refuse + (decline ? button(decline.label, decline.choose, 'declineOffer') : '')
    }
    const rider = courier(s,job.orderId)
    if (rider) return html+'<p>'+rider.name+' has the delivery. Check Assistants for the return time.</p>'
    const group = pending(job)
    const stock = pieces(job)
    if (!village && stock.length) html += '<p>Or send the finished weapon with an idle rider. Assistants → Trade trip → '+destination(job)+'.</p>'
    if (group) {
      const piece = group[0]
      const pupil = trainer(s,piece.id)
      const enough = s.stamina >= remainingEnergy({...s, pending:group})
      if (pupil) html += '<p>'+pupil.name+' training on #'+piece.id+' · '+piece.stage+' · See Staff</p>'
      else {
        html += `<p>#${piece.id} · Materials reserved${enough ? '' : ' · Rest before continuing'}</p>`
        html += '<div class="orderActions">' + button('Resume ' + piece.stage, () => begin(job, true), 'resumeOrder', true, enough) +
          button('Scrap & restart', () => confirmAction('Discard the unfinished work and restart? Committed materials are spent.', () => {
            selectJob(state, job)
            if (abandon(s, piece.id, () => {})) restart(job)
          }), 'scrapOrder') + '</div>'
      }
    } else {
      if (job.draft) {
        const done = job.draft.parts.filter(Boolean).length
        html += '<p>Design saved · ' + done + ' / ' + job.draft.parts.length + ' parts selected</p>'
      }
      html += button(job.draft ? 'Resume design' : stock.length ? 'Start another piece' : 'Start work',
        () => begin(job), 'startOrder', !stock.length)
      if (job.draft) html += button('Restart design', () => confirmAction(
        'Clear the selected parts and plan? No materials have been spent on this design.', () => restart(job)))
    }
    if (order) {
      const i = job.id
      const {have,count} = order
      html += '<div class="orderActions">' + button('Deliver from stock · ' + have + ' / ' + count, () => {
        const note = deliver(state, job)
        if (note) { changed(); render('', note) }
      }, 'sendOrder', true, have >= count)
      html += '</div>'
    }
    if(!village && job.index>=2 && !group)html+=button('Release brief',()=>{
      if(releaseBrief(state,job)){changed();render('','Brief released. Your stock is unchanged.')}
    },'releaseBrief')
    html += stock.map(item => stockActions(job,item)).join('')
    return html
  }
  const escape = (text:string) => String(text).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
  function history() {
    const rows:string[] = []
    const entry = (day,name,item,pay) => rows.push(`<p><b>${escape(name)}</b> · ${escape(item)}
      ${day?' · Day '+day:''}${pay!=null?' · '+pay+' silver':''}</p>`)
    for (const piece of state.archive) if (!String(piece.orderId).startsWith('supply-'))
      entry(piece.day,piece.client??'Patron',piece.title??piece.name??'Delivery',piece.paid)
    for (const o of s.shift.deliveries??[]) entry(o.day,client(o),title(o),o.pay)
    for (const b of state.customers?.buyers??[]) for (const piece of [b.sale,...(b.repeats??[])])
      if(piece)entry(piece.day,b.name,(piece.title??'Handover')+' #'+piece.id,piece.paid)
    for (const receipt of state.setSales??[]) entry(receipt.day,receipt.client,receipt.quote.name,receipt.quote.price)
    if (state.pairSale) entry(1+Math.floor(state.pairSale.minute/1440),'Wren','Pair of daggers',state.pairSale.paid)
    if (s.apprentice?.edwin==='delivered')entry(null,'Edwin','Four horseshoes',stablePay)
    return '<h2>Past orders</h2>'+supply.note()+(supply.history()+rows.join('')||'<p>No completed orders yet.</p>')
  }
  function render(selection = '', message = '') {
    const current = forgeJob(state)
    const entries: {key:string,active:boolean,id:string,name:string,label:string,status:string,show:()=>string}[]=[]
    const order=supply.entry()
    if (order) entries.push(order)
    for(const job of [...briefs(state),...orders(s)]) {
      entries.push({key:String(job.index??job.orderId),active:!!job.due,id:job.patronId,
        name:client(job),label:title(job),status:(job===current?'Selected · ':'')+status(job),show:()=>detail(job)})
    }
    for (const b of receivedRequests(state)) {
      const request=requestFor(state,b)!
      const ready=requestFits(state,request).find(item=>!item.reason)
      const key='personal-'+b.id
      const label=types[request.need.type]+' · '+request.price+' silver'
      const progress=ready?'Matching stock · #'+ready.id:b.accepted?'Awaiting piece':'Personal request'
      entries.push({key,active:!!b.accepted,id:b.id,name:b.name,label,status:progress,show:()=>{
        const review=()=> {
          let updated=false
          const sheet=customerBook(state,()=>{updated=true;return changed()},b)
          sheet.addEventListener('close',()=>{if(updated)render(key)},{once:true})
        }
        return `<small>${escape(b.role)} · ${escape(b.town)}</small><h2>${escape(b.name)}</h2>
          <p>${request.visit?'<b>'+escape(request.visit.reason)+'</b><br>':''}“${escape([request.visit?.line,request.need.line].filter(Boolean).join(' '))}”</p><strong>${label} on delivery</strong>
          <div class="orderTerms"><small>Requirements</small><br>One signed ${types[request.need.type].toLowerCase()} · Common or better
          <br>${escape(requirements(request))}<br>Unequipped, outside sets and orders · Value up to ${request.price} silver.
          <br>Hand over at River Gate · No deadline</div><p>${progress}</p>`+
          button(b.accepted?'Review delivery':'Review offer & stock',review,'reviewRequest',true)+
          (b.accepted&&!ready?button('Make for stock',()=>begin(null)):'')
      }})
    }
    const a=s.apprentice
    if(a?.invitation==='shoes'||a?.edwin==='accepted'){
      const active=a.edwin==='accepted', have=s.shift.goods[1]
      entries.push({key:'stable',active,id:'edwin',name:'Edwin',label:'Four horseshoes',status:have+' / 4 in stock',show:()=>
        `<small>Stablemaster · River Gate</small><h2>Edwin</h2><p>“Just the mare today. The other one won’t let me near him.”</p>
        <div class="orderTerms">Four horseshoes · Forge → Tools · ${have} / 4 in stock<br>${stablePay} silver on handover here · No deadline</div>`+
        button(active?'Hand over four shoes':'Take the stable work',()=>{
          if(stableWork(state,active)){changed();render(active?'':'stable',active?'Delivered · +'+stablePay+' silver':'Accepted')}
        },'boardStable',true,!active||have>=4)+(active?'':button('Decline',()=>{
          if(declineVisit(s,'shoes')){changed();render('','Declined')}
        }))})
    }
    const sets=()=>{board.close();showSets()}
    const pair=state.pairOrder
    if(pairAvailable(state)||pair){
      const rider=pair&&courier(s,pair.orderId)
      const ready=pair&&s.sets?.find(set=>{
        const quote=quoteSet(state,set.id,'collector',pair.higher)
        return quote?.orderId===pair.orderId&&!quote.reason
      })
      const progress=rider?'On the road · '+rider.name:ready?'Ready · '+escape(ready.name):pair?'Awaiting matching set':'Pair commission'
      entries.push({key:'pair',active:!!pair,id:'collector',name:'Aldith',label:'Two matched daggers',status:progress,show:()=>
        '<small>Collector · Woolford</small><h2>Aldith</h2><p>Two daggers with matching guards. Reserve them as a set.</p>'+
        '<div class="orderTerms">'+(pair?pair.minimum+' or better · '+pair.price+' silver':
          [false,true].map(high=>pairTerms(state,high)).map(q=>q.minimum+' or better · '+q.price+' silver'+(q.unlocked?'':' (locked)')).join('<br>'))+
        '<br>Paid on delivery · Matched sets or a rider to Wulfhamstead · No deadline</div><p>'+progress+'</p>'+
        button('Review matched sets',sets,'pairCommission',true)+
          (!pair && state.mail?.pair ? button('Decline',()=>{
            delete state.mail.pair
            changed()
            render('','Pair declined')
          },'declinePair') : '')})
    }
    const places=occupied(state), full=places>=commissionLimit, dates=returnDates(state)
    const returnDay=(key:string)=>dates.has(key)?'<br>Clerk returns day '+Math.max(s.day+1,dates.get(key)!):''
    function clerk() {
      if (!clerkAvailable(state)) return ''
      const {returned,returnAfter}=state.mail
      function option(days:0|7|14) {
        const id='clerk'+days
        return button(days?'After '+days+' days':'Keep',()=>{
          if (!setReturnAfter(state,days)) return
          render('',changed()===false?'Session only · Storage unavailable.':'')
          board.querySelector<HTMLButtonElement>('#'+id)?.focus()
        },id,false,true,(returnAfter??0)===days)
      }
      return '<div class="clerk"><small>Clerk · Unanswered mail</small>'+
        '<p>Return ordinary unsigned letters, personal requests and pairs without penalty. Count from arrival. No new offers on return days.</p>'+
        '<div role="group" aria-label="Return unanswered mail">'+option(0)+option(7)+option(14)+'</div>'+
        (returned && s.day-returned.day<7?'<p>Day '+returned.day+' · The clerk returned '+returned.count+
          ' unsigned offer'+(returned.count===1?'':'s')+'.</p>':'')+'</div>'
    }
    const list=(active:boolean)=>{
      const rows=entries.filter(e=>e.active===active).map(e=>
        `<button data-brief="${escape(e.key)}" aria-expanded="false">
          ${buyerPortrait(e.id)||emblem('poster')}<span><b>${escape(e.name)}</b>${escape(e.label)}<br><em>${e.status}${returnDay(e.key)}</em></span></button>`)
      return '<small>'+(active?'Accepted work':full?'Book full · Awaiting reply':'Awaiting reply')+'</small>'+(rows.join('')||'<p>None at present</p>')
    }
    const heading=full?'Order book full':entries.length?'Choose a commission':'No current orders'
    const advice=full?'Offers and accepted work share four places. Finish work or decline an offer to make room for new mail on later days.':
      'Offers and work in hand share four places. New work may arrive on later days. Forge for stock and check local demand in Inventory.'
    const loose = groups(s).filter(g => !g[0].commission)
    const free = (current?button('Make for stock',()=>begin(null),'freeDesign'):'')+loose.map(group => trainer(s,group[0].id) ? '<p>Training · #'+group[0].id+' · See Staff</p>' : button('Resume stock #' + group[0].id, () => begin(null,true,group[0].id))).join('')
    board.innerHTML = `<div class="boardHead"><button id="closeBoard">← Trade</button><h2 id="boardTitle">Commissions · ${places} / ${commissionLimit}</h2>
      <button id="pastOrders">Past orders</button></div>
      <div class="boardBody"><div class="orderList">${list(false)}${list(true)}${free}</div>
      <div class="orderDetail"></div></div>`
    bind(board)
    loadBuyerPortraits(board)
    board.querySelector<HTMLButtonElement>('#closeBoard')!.onclick = () => board.close()

    // The list, its portraits and the stock checks stay put while the
    // smith reads letters. Transactions still rebuild the entire board.
    const paper=board.querySelector<HTMLElement>('.orderDetail')!
    const historyButton=board.querySelector<HTMLButtonElement>('#pastOrders')!
    const rows=new Map<string,HTMLButtonElement>()
    for(const row of board.querySelectorAll<HTMLButtonElement>('[data-brief]')) {
      const key=row.dataset.brief!
      rows.set(key,row)
      row.onclick=()=>show(key)
    }
    let last:HTMLButtonElement|undefined
    function show(key:string,notice='') {
      const past=key==='history', selected=entries.find(e=>e.key===key)
      const row=rows.get(key), previous=last
      last?.setAttribute('aria-expanded','false')
      row?.setAttribute('aria-expanded','true')
      last=row
      historyButton.textContent=past?'Current orders':'Past orders'
      historyButton.onclick=()=>show(past?'':'history')
      const back=board.querySelector<HTMLButtonElement>('#allOrders')
      if (!selected&&!past) back?.remove()
      else if (!back) {
        const button=document.createElement('button')
        button.id='allOrders'
        button.textContent='‹ All commissions'
        button.onclick=()=>show('')
        paper.before(button)
      }
      paper.innerHTML=`${notice ? '<div role="status">' + escape(notice) + '</div>' : ''}
        ${past?history():selected?buyerPortrait(selected.id)+selected.show():
          '<div class="boardIntro">'+emblem('poster')+'<h2>'+heading+'</h2>'+supply.note()+'<p>'+advice+'</p>'+clerk()+
            (rumour(state,'Acworth')?'<p>'+escape(rumour(state,'Acworth'))+'</p>':'')+showingNote(state)+'</div>'}
        ${selected && selected!==order?'<div class="orderHint">Walk to the Forge to start or resume crafting.</div>':''}`
      bind(paper)
      loadBuyerPortraits(paper)
      supply.mount()
      paper.scrollTop=0
      const focus=past?historyButton:selected?
        paper.querySelector<HTMLButtonElement>('.supplyOptions button[aria-pressed=true]') ??
        paper.querySelector<HTMLButtonElement>('.orderPrimary:enabled') ??
        paper.querySelector<HTMLButtonElement>('button:enabled') ?? row :
        previous ?? board.querySelector<HTMLButtonElement>('[data-brief],.orderDetail button:enabled')
      focus?.focus({preventScroll:true})
      if (!past) (row ?? previous)?.scrollIntoView({block:'nearest'})
    }
    read=show
    show(selection,message)
  }
  render()
  board.showModal()
  board.querySelector<HTMLButtonElement>('[data-brief]')?.focus({preventScroll:true})
}
