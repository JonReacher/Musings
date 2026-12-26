import type { Career } from './career'
import { localCarrier, onTheRoad, postOpen } from './commerce'
import { cartersPost } from './commerce-book'
import { type Kingdom } from './atlas/roads'
import { profiles } from './roster'
import { buyerPortrait, loadBuyerPortraits } from './buyer-portraits'
import { confirmAction } from './pad-dialog'
import { familyOrder } from './craft'
import { level, slots, types } from './smithy'
import { buyCharter, fees, hasTrade, knows, type Drawing } from './discovery'
import { benefit, treatment } from './rare-stock'
import { drawingLevel, drawingName, exchangeStock, localMarket, localOffers, rumour, sellMaterial, tradeLocal, trades } from './exchange'
import './exchange-book.css'

const escape=(s:unknown)=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')

type Pattern = Pick<Drawing,'type'|'slot'|'part'>

// Use the saved style ID, not its tier. The same tier has two distinct drawings.
export function blueprint(d:Pattern, title:string, note:string) {
  const button=document.createElement('button')
  button.className='blueprint'
  button.setAttribute('aria-label','Enlarge '+title+' · '+note)
  button.setAttribute('aria-haspopup','dialog')
  const img=document.createElement('img')
  img.width=384
  img.height=341
  img.alt=''
  img.loading='lazy'
  img.onerror=()=>{
    img.remove()
    button.removeAttribute('aria-haspopup')
    button.disabled=true
    button.prepend('Drawing unavailable')
  }
  img.src='textures/blueprints/'+d.type+'-'+d.slot+'-'+d.part+'.webp'
  button.append(img)
  button.onclick=()=>{
    const view=document.createElement('dialog')
    view.className='blueprintView'
    view.setAttribute('aria-label',title)
    view.innerHTML='<button autofocus>Close</button><b>'+escape(title)+'</b><p>'+escape(note)+'</p>'
    const full=img.cloneNode() as HTMLImageElement
    full.loading='eager'
    view.prepend(full)
    view.querySelector('button')!.onclick=()=>view.close()
    view.onclose=()=>view.remove()
    document.body.append(view)
    view.showModal()
  }
  return button
}

export function exchangeBook(state:Career, save:()=>void|boolean, target?:Kingdom, visitForge?:(town:Kingdom)=>void) {
  const s=state.shop!, book=s.discovery!, town=localMarket(state)
  if (!town) return
  const {master,craft}=trades[town]
  const artisan=profiles.get(master)!
  const dialog=document.createElement('dialog')
  dialog.id='exchangeBook'
  dialog.setAttribute('aria-labelledby','exchangeTitle')
  document.body.append(dialog)
  dialog.onclose=()=>dialog.remove()
  const tabs=['Local trade','Blueprint archive','Trading rights']
  if (postOpen(s)) tabs.push('Carters’ post')
  const find=(id:string)=>dialog.querySelector<HTMLButtonElement>('#'+id)!
  function render(page:number,message='') {
    const speaker=page===3 ? localCarrier(state,town)?.id ?? master : master
    dialog.innerHTML='<header>'+buyerPortrait(speaker)+'<div><span>'+town+' · Day '+s.day+'</span><h2 id="exchangeTitle">Craft exchange</h2></div>'+
      '<strong>'+state.silver+' silver</strong><button id="exitExchange">Close</button></header>'+
      '<div class="exchangeTabs" role="group" aria-label="Exchange pages">'+tabs.map((tab,i)=>'<button id="exchangeTab'+i+'" aria-pressed="'+(i===page)+'">'+tab+'</button>').join('')+'</div>'+
      (message?'<p role="status">'+escape(message)+'</p>':'')+'<div class="exchangeScroll"></div>'
    loadBuyerPortraits(dialog)
    if (postOpen(s) && onTheRoad(s).some(t=>s.commerce!.carriers![t]!.cargo!.delay)) {
      find('exchangeTab3').className='cartDelayed'
      find('exchangeTab3').setAttribute('aria-label','Carters’ post · Delayed cargo')
    }
    find('exitExchange').onclick=()=>dialog.close()
    tabs.forEach((_,i)=>find('exchangeTab'+i).onclick=()=>render(i))
    const body=dialog.querySelector<HTMLElement>('.exchangeScroll')!
    function row(title:string,note:string,action='',drawing?:Pattern) {
      body.insertAdjacentHTML('beforeend','<article><div><b>'+escape(title)+'</b><span>'+escape(note)+'</span></div>'+action+'</article>')
      if (drawing) body.lastElementChild!.prepend(blueprint(drawing,title,note))
    }
    function finish(ok:boolean,text:string) {
      if (!ok) return render(page,'The terms have changed. Check the offer again.')
      render(page,(save()===false?'Session only · ':'')+text)
    }
    if (page===0) {
      body.innerHTML='<div class="exchangeLocal"><h3>'+artisan.name+' · '+craft+'</h3></div>'+
        '<p>Local merchants pay more for our advanced styles. Show a signed Fine weapon of your own for a lesson. Travelling stock changes at midnight.</p>'
      if (visitForge) {
        const visit=document.createElement('button')
        visit.id='visitForge'
        visit.textContent='Visit the forge'
        visit.setAttribute('aria-haspopup','dialog')
        visit.onclick=()=>{
          if (!dialog.open || !visit.isConnected || localMarket(state)!==town) return
          // First restore focus to the map or desk. Only a person present
          // at this counter may then meet the local smith.
          dialog.addEventListener('close',()=>{
            if (localMarket(state)===town) visitForge(town)
          },{once:true})
          dialog.close()
        }
        body.querySelector('.exchangeLocal')!.append(visit)
      }
      const offers=localOffers(state)
      const spare=exchangeStock(state)
      if (!offers.length) body.insertAdjacentHTML('beforeend','<p>No new work on the counter today.</p>')
      for (const q of offers) {
        const d=q.drawing, extra=treatment(q.goods)
        const title=d ? drawingName(d.type,d.slot,d.part) : extra!.name+' · one lot'
        const note=d ? (q.barter?'Private lesson · Trade one signed Fine or better piece made by your own hand. ':
          q.key==='local'?'Local blueprint · ':q.key==='invitation'?'Your mark on #'+s.identity!.families[d.type].example!.id+' brought this drawing · ':'Visiting merchant · ')+
          'Use at Smithing '+drawingLevel(state,d)+'.' : extra!.use+' · '+benefit(q.goods!)
        const label=q.barter?'Trade weapon':(d?'Study':'Buy')+' · '+q.price+' silver'
        const pick=q.barter && spare.length ? '<select id="lessonWeapon" aria-label="Weapon to barter">'+spare.map(i=>
          '<option value="'+i.id+'">#'+i.id+' · '+escape(i.name)+' · '+i.value+' silver</option>').join('')+'</select>' : ''
        const disabled=q.barter?!spare.length:state.silver<q.price
        row(title,note,pick+'<button id="offer-'+q.key+'" '+(disabled?'disabled':'')+'>'+label+'</button>',d)
        find('offer-'+q.key).onclick=()=>{
          const id=q.barter ? Number((dialog.querySelector('#lessonWeapon') as HTMLSelectElement).value) : undefined
          confirmAction((id?'Give up weapon #'+id:'Pay '+q.price+' silver')+' for '+title+'?',()=>{
            const guild=hasTrade(state,'Thornburh')
            const ok=tradeLocal(state,q,id)
            finish(ok,title+(d?' · Filed in Blueprint archive':' · In stock')+
              (!guild && hasTrade(state,'Thornburh')?' · Guild sponsorship opens Thornburh.':''))
          })
        }
      }
      const news=rumour(state,town)
      if (news) body.insertAdjacentHTML('beforeend','<blockquote>'+escape(news)+'</blockquote>')
      for (const [id,n] of Object.entries(book.supplies)) if (n>0) {
        const lot=treatment(id)!
        const price=Math.floor(lot.price*.6)
        row(lot.name+' × '+n,lot.use+' · '+benefit(id),'<button id="release-'+id+'">Sell · '+price+' silver</button>')
        find('release-'+id).onclick=()=>confirmAction('Sell one lot of '+lot.name+' for '+price+' silver?',
          ()=>finish(sellMaterial(state,id),'Sold '+lot.name+' · +'+price+' silver'))
      }
    } else if (page===1) {
      body.innerHTML='<div class="archiveHeading"><h3>Workshop drawings</h3>'+
        '<select aria-label="Filter drawings by weapon"><option value="">All weapons</option>'+
        familyOrder.map(t=>'<option value="'+t+'">'+types[t]+'</option>').join('')+'</select></div>'+
        '<p>Select a drawing to enlarge it. Only ready parts appear at the Forge.</p><div class="drawingGrid"></div>'
      const filter=body.querySelector('select')!
      const grid=body.querySelector<HTMLElement>('.drawingGrid')!
      const skill=level(s)
      function showDrawing(d:Pattern,source:string) {
        if (filter.value && filter.value!==String(d.type)) return
        const title=drawingName(d.type,d.slot,d.part)
        const needed=drawingLevel(state,d)
        const status=skill>=needed?'Ready':'Smithing '+needed
        const card=blueprint(d,title,source+' · '+status)
        card.insertAdjacentHTML('beforeend','<b>'+escape(title)+'</b><span>'+escape(source)+'</span>'+
          '<em class="'+(skill>=needed?'ready':'')+'">'+status+'</em>')
        grid.append(card)
      }
      function displayDrawings() {
        grid.replaceChildren()
        body.scrollTop=0
        for (const d of [...book.drawings].reverse()) showDrawing(d,'Day '+d.day+' · '+d.from)
        // Old careers may already have dated records for the training pair.
        for (const type of familyOrder) for (const slot of slots[type].keys()) for (const part of [1,6]) {
          if (knows(s,type,slot,part) && !book.drawings.some(d=>d.type===type && d.slot===slot && d.part===part))
            showDrawing({type,slot,part},'River Gate training')
        }
      }
      filter.onchange=displayDrawings
      displayDrawings()
    } else if (page===3) {
      cartersPost(state,town,body,finish)
    } else {
      body.innerHTML='<h3>River Gate compact</h3><p>Acworth and Wulfhamstead honour your home seal. Beyond them, town wardens require a sponsor or a charter. A client can vouch for you, and the guild welcomes fine work. Buy charters at home.</p>'
      const towns=(Object.keys(fees) as Kingdom[]).sort((a,b)=>Number(b===target)-Number(a===target)||fees[a]-fees[b])
      for (const place of towns) {
        const grant=book.rights.find(r=>r.town===place)
        if (grant) row(place,grant.from+' · Day '+grant.day,'<em>Open</em>')
        else {
          const id='charter-'+towns.indexOf(place)
          row(place,'A sponsor can open this market.',town==='Acworth'?
            '<button id="'+id+'" data-charter="'+place+'" '+(state.silver<fees[place]?'disabled':'')+'>Charter · '+fees[place]+' silver</button>':'<em>Seal required</em>')
          if (town==='Acworth') find(id).onclick=()=>confirmAction('Pay '+fees[place]+' silver for permanent trading rights in '+place+'?',
            ()=>finish(buyCharter(state,place),place+' · Charter recorded. Visit in person for local trade.'))
        }
      }
    }
    if (dialog.open) find('exchangeTab'+page).focus()
  }
  render(target?2:0)
  dialog.showModal()
  return dialog
}
