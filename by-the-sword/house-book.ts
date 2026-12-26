import { buyerPortrait, loadBuyerPortraits, supportingPortrait } from './buyer-portraits'
import { chase } from './chasing'
import { saveLeaf } from './folio'
import { emblems } from './marks'
import { classBonus, classCost, heading, leafNote, postpone, receive, unshown, visitTerms, wallLesson,
  type Exhibit, type Leaf, type VisitTerms } from './visitors'
import { estateDisplay, standard } from './estate-display'
import { localAllowance } from './merchant'
import { propertyAccount, midnightBills, spendingNote } from './accounts'
import type { Kingdom } from './atlas/roads'
import { commissionBatch, counterOffer, dispatch, freight, limitOf, lotsAt, manage, management, production, releaseCopies, roomFor,
  sellLocal, selling, serviceFee, serviceLife, specialtyFee } from './branches'
import type { Career } from './career'
import { dyes, dyeCost, houseSign, paintSign, type Dye } from './estates'
import { accessHouse, atHome, branch, collaborate, currentName, establish, homeBase, houseName, legalName,
  localSmith, notice, originals, premises, renameHouse, visiting, type Branch, type Deed, type Depot, type Lot } from './estates'
import { staffSpare } from './mill-belt'
import { confirmAction, typeText } from './pad-dialog'
import { partName } from './partNames'
import { clock, forecast } from './shift'
import { level, materials, types } from './smithy'
import { trades } from './traditions'
import { acquireSite, beltFee, buildingPlans, canDisplay, cycleLimit, display, improve, industries, investment,
  newBelt, orderRun, property, runTerms, sites, wallSize, type Building } from './works'
import './house-book.css'

import { esc, head, intro, line, row, silver, delta } from './house-lines'
import { guildBook } from './guild-book'
const tabs={gate:'River Gate',smith:'Local forge',shop:'Shops',routes:'Carriage',works:'Works',hall:'Hall',guests:'Visitors',guild:'Guild',ledger:'Books'}
type Tab=keyof typeof tabs
type Options={
  state:Career; save:()=>void|boolean; picture:(item:Lot|Exhibit,large?:boolean)=>string; tone:(f:number)=>void; walk:()=>void; done:()=>void
}

// The smith next door and the deeds on offer are only visible in person.
// A branch can report what it holds to River Gate without opening the
// town's exchange, its itinerant merchants or any unvisited settlement.
export function houseBook({state:c,save,picture,tone,walk,done}:Options,local?:Kingdom,hall=false) {
  if (document.getElementById('ironHouse') || (local?!visiting(c,local):!accessHouse(c)||!atHome(c))) return
  const s=c.shop!, dialog=document.createElement('dialog')
  dialog.id='ironHouse'
  dialog.setAttribute('aria-label',local?local+' forge':'Smithing house')
  let tab:Tab=local?'smith':hall && s.grounds?.hall?'hall':'gate'
  let town=local ?? c.house?.branches?.[0]?.town
  let from:Depot=local ?? homeBase, to:Depot=local?homeBase:town
  let model=0, cargo=0, count=1, useBars=false, carried=false
  let focus='', message='', show=0, leafIndex=-1, title=''
  const guestBook=()=>c.house?.visitors
  const leaves=()=>guestBook()?.pages ?? []
  const leaf=()=>leaves()[leafIndex]
  const actions=new Map<string,()=>void>()
  const changes=new Map<string,(value:string)=>void>()
  function button(id:string,text:string,run:()=>void,enabled=true,pressed?:boolean) {
    actions.set(id,run)
    return '<button id="'+id+'"'+(enabled?'':' disabled')+(pressed==null?'':' aria-pressed="'+pressed+'"')+'>'+esc(text)+'</button>'
  }
  function select<T extends string|number>(id:string,name:string,items:readonly T[],current:T,
      label:(x:T)=>string,change:(x:T)=>void) {
    changes.set(id,v=>{
      const option=items.find(x=>String(x)===v)
      if (option!=null) {change(option);render(id)}
    })
    return '<label for="'+id+'">'+esc(name)+'<select id="'+id+'">'+items.map(x=>
      '<option value="'+esc(x)+'"'+(x===current?' selected':'')+'>'+esc(label(x))+'</option>').join('')+'</select></label>'
  }
  function go(t:Tab) {
    tab=t;message=''
    if (tab==='guests') leafIndex=guestBook()?.guest?-1:leaves().length-1
    render('house-'+t,true)
  }
  function change(operation:()=>boolean,success?:string,next?:Tab) {
    if (!dialog.open) return
    if (!operation()) message='Those terms have changed. Check the new figures.'
    else {
      message=(save()===false?'Session only · ':'')+(success || c.house?.news?.[0]?.text || 'Book updated')
      if (next) tab=next
    }
    render(next?'house-'+next:focus,!!next)
  }
  const commit=(id:string,text:string,question:string,action:()=>boolean,can:boolean|number=true,next?:Tab,extraRent=0)=>
    button(id,text,()=>confirmAction(question+(typeof can==='number'?spendingNote(c,can,extraRent):''),
      ()=>change(action,undefined,next)),typeof can==='number'?c.silver>=can:can)
  function name() {
    const accept=(raw:string)=>{
      if (!legalName(raw.trim().replace(/\s+/g,' '))) {
        message='Use 2–31 letters, numbers, spaces, &, hyphens or apostrophes. Begin with a letter or number.'
        return render('nameHouse')
      }
      if (raw.trim()!==c.house?.name) change(()=>renameHouse(c,raw),'The house has its new name. Earlier marks stay as struck.')
    }
    if (document.body.classList.contains('usingPad')) typeText(null,accept,true,'Name your house')
    else {
      const value=prompt('Name your smithing house · 2–31 letters or numbers',c.house?.name ?? '')
      if (value!==null) accept(value)
    }
  }
  function item(p:Lot,detail:string,controls='') {
    return '<div class="houseItem">'+picture(p)+row((p.honor?.name || p.name || types[p.type])+' · #'+p.id,detail,controls)+'</div>'
  }

  const guild=guildBook(c,local,{button,select,item,refresh:render,
    sign:(id,text,question,operation,can=true)=>commit(id,text,question,operation,can,'guild')})
  function guildNotice() {
    const call=c.house?.guild?.call
    const student=c.house?.guild?.proofs.find(p=>p.school && !p.school.graduate &&
      (p.school.study?.ready??p.school.letter)<=s.day && (!local || p.call.town===local))
    const a=call && (!local || call.town===local)?call:student?.call
    if (!a) return ''
    return row(a.town+' · '+(a===call?'A guild invitation':'News from the school'),
      a===call?'Open through day '+a.through+'. Enter with a piece of your own making.':'A pupil awaits your answer.',
      button('openProving',a===call?'The proving →':'To the school →',()=>{guild.openTo(a.day);go('guild')}))
  }
  function colours() {
    const sign=houseSign(c)
    if (!sign) return line('Name the house to commission a painted standard.')
    const choices=(Object.keys(dyes) as Dye[]).map(dye=>{
      const value=dyes[dye], current=dye===sign.dye
      return '<div style="--dye:'+value.cloth+';--thread:'+value.trim+'">'+
        button('dye-'+dye,value.label,()=>confirmAction('Pay the painter '+silver(dyeCost)+' and wait 45 minutes for '+value.label+'?'+spendingNote(c,dyeCost),
          ()=>change(()=>paintSign(c,dye))),!current && c.silver>=dyeCost,current)+'</div>'
    }).join('')
    return head('House colours')+line('Repaint the sign'+(s.grounds?.estate?' and dye the banners':'')+' · '+silver(dyeCost))+
      '<div class="houseDyes">'+choices+'</div>'
  }
  const siteArt={pit:'mine',burn:'coppice',mill:'bloomery'}
  const homeArt={mill:'hammer',depot:'yard',hall:'hall',estate:'estate'}
  const illustrated=(art:string,text:string)=>'<div class="houseDeed"><img alt="" loading="lazy" src="textures/estates/'+art+'.webp">'+text+'</div>'
  function grounds() {
    const g=s.grounds, plans=buildingPlans(c), spare=staffSpare(s)
    const home=(Object.keys(property) as Building[]).filter(k=>g?.[k] || plans.includes(k)).map(k=>{
      return illustrated(homeArt[k],details(k))
    })
    function details(k:Building) {
      const a=property[k]
      if (g?.[k]) {
        if (k==='mill') return row(a.name,spare && !g.belt?spare.name+' prepared a spare. Free fitting at midnight, or spend 45 minutes now.':g.belt?'Belt · '+g.belt+' blanks left. Thirty minutes saved per new blank. '+(spare?spare.name+' left a spare with the miller.':'A promoted assistant can prepare a spare.'):'Belt worn out. The hand forge is still available.',
          !g.belt && spare?commit('houseBelt','Fit spare','Fit the spare in 45 minutes now?',()=>newBelt(c)):!g.belt?commit('houseBelt','Refit · '+silver(beltFee),'Buy a belt for '+silver(beltFee)+' and fit it in 45 minutes?',()=>newBelt(c),beltFee):'')
        if (k==='hall') return row(a.name,g.display!.length+' of '+wallSize(s)+' places used.',
          button('houseWall','Hang work →',()=>go('hall')))
        return row(a.name+' · Day '+g[k],a.body)
      }
      return row(a.name,a.body,commit('build-'+k,'Build · '+silver(a.price),
        'Spend '+silver(a.price)+' and three hours on '+a.name.toLowerCase()+'? '+a.body,()=>improve(c,k),a.price))
    }
    return head('The home workshop')+
      row(houseName(c),s.handForged+' made by your hand · '+(s.identity?.overall??0)+' recognition',
        button('nameHouse','Name the house',name))+guildNotice()+
      (guestBook()?.guest?row('A caller at the gate',guestBook()!.guest!.person+' wishes to see your work.',
        button('goGuest','Welcome →',()=>go('guests'))):'')+home.join('')+
      (home.length?'':intro('The millwright wants to see you finish three weapons by hand before he will put a belt on the hammer.'))+
      head('Beyond the gate')+row('Acworth · The local forge','Meet the smith at Trade. A fine example of your work is a better introduction than silver.',
        button('walkForge','Walk to Trade →',()=>{carried=true;dialog.close()}))+
      line('In other towns visit the forge through Craft exchange. Shop leases and deeds change hands in person.')+colours()
  }
  function neighbour(t:Kingdom) {
    const bid=localSmith(c,t)!, q=premises(c,t)!, {other:o,teach}=bid
    const type=types[o.type].toLowerCase(), drawing=(part:number)=>partName(o.type,trades[t].slot,part)
    let text=guildNotice()+head(o.name)+(o.owned?intro('The old sign still hangs outside. Inside, the hearth is yours.'):
      '<div class="houseSpeaker">'+supportingPortrait(`rival-${o.smith.toLowerCase()}`)+
      '<blockquote>“'+esc(o.saying)+'”<cite>'+esc(o.smith)+' · '+esc(t)+'</cite></blockquote></div>'+
      line('Local craft · '+type+' · '+o.prestige+' standing'+(o.help?' · '+o.help+' exchanges':'')+
        (o.won?' · '+o.won+' contracts won':'')+(o.retiring?' · Seeking a buyer':o.busy?' · Rush of orders':'')))
    if (!o.owned && !bid.free) text+=intro(o.smith+' is busy until day '+(o.term*14+15)+'.')
    if (!o.owned && bid.free) {
      if (teach) text+=row('A shared lesson · '+drawing(teach.part),
        'Compare your #'+teach.model+' with the local style. Take home the drawing and a better chance of success at the proof hearth.',
        commit('houseLesson','Study · '+silver(teach.fee),'Share #'+teach.model+' and spend '+silver(teach.fee)+
          ' and 90 minutes on the drawing? You keep the piece. One exchange this fortnight.',()=>collaborate(c,bid),teach.fee))
      else text+=intro(bid.known?'No further lesson today.':'Bring a Fine or Masterwork '+type+' forged by your own hand, or its record in Collection.')
      for (const offer of bid.goods) {
        const p=s.items.find(i=>i.id===offer.id)
        text+=item(p,'Rush purchase · Includes '+silver(offer.bonus)+' over today’s bid.',
          commit('rush-'+p.id,'Sell · '+silver(offer.price),'Sell #'+p.id+' to '+o.smith+' for '+silver(offer.price)+'? One exchange this fortnight.',()=>collaborate(c,bid,p.id)))
      }
      if (o.busy && !bid.goods.length) text+=line('There is a rush on '+type+' work. Bring a signed piece in saleable condition while the town is still buying.')
    }
    const owned=branch(c,t)
    if (!owned || q.expand || q.buy) text+=head('At the guild table')
    if (!owned && !q.shop) {
      const backing=q.backing?'Local backing secured.':'Work with the local smith, a carter or a customer to find backing.'
      text+=intro('To lease a counter, show six weapons forged by hand and 30 recognition. You have '+q.hand+' and '+q.fame+'. '+backing)
    }
    function deed(k:Deed,title:string,body:string) {
      const d=q[k]
      if (!d) return ''
      const through=owned?.paidThrough ?? q.day+6
      return row(title,body+' Rent · '+silver(d.rent)+' every seven days from day '+(through+1)+'.',
        commit('deed-'+k,silver(d.price)+' →',title+' for '+silver(d.price)+' and two hours? '+silver(d.rent)+
          ' rent falls due on day '+(through+1)+', then weekly. An unpaid bill shutters the shop.',()=>{
          if (!establish(c,q,k)) return false
          town=t; model=0; return true
        },d.price,'shop',owned && owned.paidThrough===s.day?d.rent-owned.rent:0))
    }
    text+=deed('shop','Lease a shop','Sell stock in this town. Direct it here or from River Gate.')+
      deed('expand','Fit a forge','Employ a crew for each batch. Send them one of your best patterns.')+
      deed('buy','Take over '+o.name,'Keep the established crew, forge and six shelves.'+
        (q.buy?.part?' Learn the '+drawing(q.buy.part)+' fitting.':''))
    for (const k of industries) {
      if (sites[k].town!==t) continue
      const v=investment(c,k), site=sites[k]
      if (v) text+=row(site.name,site.body+' One run a week. '+(v.local?'Order from River Gate.':'A local reference is needed. Try the forge or the carters.'),
        commit('acquire-'+k,'Buy · '+silver(v.price),'Spend '+silver(v.price)+' and 90 minutes for the deed? Each run is paid separately.',
          ()=>acquireSite(c,v),v.local && v.price))
      else if (c.house?.works?.[k]) text+=row(site.name,'You hold the deed. Order a run from River Gate.')
    }
    return text
  }

  function pattern(p:Lot) {
    return '#'+p.id+' · '+p.quality+' '+types[p.type]+' · T'+p.tier+' · '+p.parts.join('–')
  }
  function lotPicker(id:string,label:string,list:Lot[],current:number,change:(id:number)=>void) {
    const byId=new Map(list.map(p=>[p.id,p]))
    return select(id,label,[...byId.keys()],current,key=>pattern(byId.get(key)!),change)
  }
  function batch(b:Branch) {
    if (!b.forge || b.shut) return ''
    if (b.batch) return row('Under the hammer',b.batch.ids.map(id=>'#'+id).join(', ')+' from #'+b.batch.drawing.id+
      ' · '+silver(b.batch.cost)+' paid · Due day '+b.batch.due)
    const list=originals(c), models=list.filter(p=>p.type===b.specialty)
    const p=list.find(x=>x.id===model) ?? models[0] ?? list[0]
    const how='The crew needs a Fine or Masterwork '+types[b.specialty].toLowerCase()+' that you forged yourself. A sold original in Collection also serves.'
    if (!p) return intro(how)
    model=p.id
    const form=lotPicker('housePattern','Master drawing',list,model,id=>{model=id})
    const terms=management(c,b.town)!
    if (p.type!==b.specialty) {
      const custom=localAllowance(b.town,b.specialty), next=localAllowance(b.town,p.type)
      const note=custom?' Lose '+silver(custom)+' per local '+types[b.specialty].toLowerCase()+'.':
        next?' Add '+silver(next)+' per sound, signed '+types[p.type].toLowerCase()+' sold here.':''
      return intro(how)+form+item(p,'The crew can change its specialty to '+types[p.type].toLowerCase()+' work.'+note,
        commit('retoolHouse','Retool · '+silver(specialtyFee),'Retrain on #'+model+' for '+silver(specialtyFee)+' and 30 minutes?'+note,
          ()=>manage(c,terms,'switch',p.id),specialtyFee))
    }
    const max=Math.min(3,roomFor(c,b),serviceLife-b.wear)
    if (!max) return intro(b.wear>=serviceLife?'The tools need maintenance.':'No shelf space. Sell or move stock to make room.')
    count=Math.min(max,count)
    const q=production(c,b.town,p.id,count,useBars)!
    const needs=silver(q.cost)+(q.useBars?' + '+q.metal+' '+materials[q.mat].toLowerCase()+' + '+q.fuel+' charcoal':'')
    const today=q.common?'Today’s bids for '+q.wanted+' of '+count+' · Common '+q.common+' / Fine '+silver(q.better)+' total.':'No local demand today.'
    const market=useBars?'In stock '+s.stock[q.mat]+' '+materials[q.mat].toLowerCase()+' and '+s.stock[1]+' charcoal':
      q.shortage || 'Takes '+q.order.metal+' of '+q.stock!.metal+' metal and '+q.order.fuel+' of '+q.stock!.fuel+' fuel from this week’s stalls.'
    const charge='Pay '+needs+' now for '+count+' from #'+p.id+'? Due day '+q.due+'. No buyer is promised.'
    return form+'<div class="houseFields">'+
      select('batchCount','Quantity',[1,2,3].slice(0,max),count,String,n=>{count=n})+
      select('houseBars','Materials',[0,1],Number(useBars),n=>n?'Send bars & fuel':'Buy locally',n=>{useBars=!!n})+'</div>'+
      item(p,today+' The crew copies the shape and seal. Rare stock, treatments and honours stay with the original.')+
      (q.lesson?line('Lesson in the hall · +'+q.lesson+' training with '+types[b.specialty].toLowerCase()+' work. The forecast includes the benefit.'):'')+
      (q.teaching?line('School of '+b.town+' · +'+q.teaching+' training included.'):'')+
      row('Day '+q.due+' · '+q.fine+'% Fine · '+q.fault+'% Rough',
        q.wages+' wages + '+q.inputs+(useBars?' carriage':' materials')+
        ' · '+market+
        ' · Total '+needs,commit('orderBatch','Order · '+silver(q.cost),charge,()=>commissionBatch(c,q),q.eligible && q.cost))
  }
  function shop(shops:Branch[]) {
    const b=shops.find(a=>a.town===town) ?? shops[0]
    town=b.town
    const t=b.town, q=management(c,t)!, price=q.due+(q.day>q.through?q.rent:0)
    const choose=(v:Kingdom)=>{town=v;model=0}
    const address=(v:Kingdom)=>{
      const spot=shops.find(k=>k.town===v)!
      const rent=spot.shut?(spot.debt?'Owes '+spot.debt:'Closed'):spot.paidThrough===s.day?'Rent tonight':''
      const work=spot.batch?'Due day '+spot.batch.due:spot.forge && !spot.shut?(spot.wear===serviceLife?'Service':'Bench free'):''
      return [v,rent,spot.stock.length?spot.stock.length+' on shelf':'',work].filter(Boolean).join(' · ')
    }
    let html=shops.length>1?select('chooseShop','Location',shops.map(a=>a.town),t,address,choose):''
    if (shops.length>1) {
      const i=shops.indexOf(b)
      const others=[...shops.slice(i+1),...shops.slice(0,i)]
      const sale=others.find(a=>!a.shut && a.stock.some(p=>selling(c,a.town,p.id)?.price))
      const free=others.find(a=>a.forge && !a.batch && !a.shut && roomFor(c,a) && a.wear<serviceLife)
      const jump=(a:Branch)=>{choose(a.town);render('chooseShop',true)}
      if (sale || free) html+='<div class="shopJumps">'+
        (sale?button('nextSale','Buyers · '+sale.town+' →',()=>jump(sale)):'')+
        (free && free!==sale?button('nextCrew','Free bench · '+free.town+' →',()=>jump(free)):'')+'</div>'
    }
    html+=head(currentName(c,t))+line(t+' · '+(b.acquired?'Established forge':b.forge?'Workshop':'Storefront')+' · '+
      types[b.specialty]+' work · '+(limitOf(c,b)-roomFor(c,b))+'/'+limitOf(c,b)+' shelves committed')
    if (b.shut)
      html+=row('Shuttered · '+silver(b.debt??0)+' owing','No further rent until reopening. Collect stock in person for free, even with an empty purse.',
        commit('reopenShop',price?'Reopen · '+silver(price):'Reopen','Open the shop for '+silver(price)+'? Rent resumes at '+silver(q.rent)+' a week.',()=>manage(c,q,'open'),price,undefined,q.through===s.day?q.rent:0))
    else html+=row('Rent · '+silver(q.rent)+' on day '+(q.through+1),'Every seven days. '+(q.busy?'Finish this batch before closing.':'Close before rent falls due to stop payment.'),
      commit('shutShop','Close shop','Close the shutters? Your stock and prepaid rent stay with the shop.',()=>manage(c,q,'shut'),!q.busy))
    if (b.forge && !b.shut) html+=row('Tools · '+(serviceLife-b.wear)+' uses left','Worn tools increase the chance of Rough work.',
      q.service?commit('serviceShop','Service · '+silver(serviceFee),'Pay '+silver(serviceFee)+' and allow 30 minutes to service the tools?',()=>manage(c,q,'repair'),!q.busy && serviceFee):'')
    if (!b.forge && !b.shut) html+=line('Visit the local forge in '+t+' to fit out a workshop.')
    const custom=!b.shut && localAllowance(t,b.specialty)
    if (custom) html+=line('Local custom · +'+silver(custom)+' for each signed '+types[b.specialty].toLowerCase()+' of Common quality or better sold here.')
    html+=head('Stock · '+t)
    const lot=counterOffer(c,t)
    if (lot) {
      const list=lot.bids.map(v=>'#'+v.id+' · '+silver(v.price)).join(', ')
      html+=row(lot.bids.length+' shop copies · '+silver(lot.total),list+'. Lower bids on each further piece are included.',
        commit('sellCopies','Sell together','Accept '+silver(lot.total)+' for '+list+'? Original and Rough pieces stay on the shelf. '+
          forecast(s,lot.minutes),()=>releaseCopies(c,lot)))
    }
    html+=b.stock.map(p=>{
      const quote=selling(c,t,p.id)
      return item(p,(p.masterId?'From #'+p.masterId:'Original')+' · '+p.origin?.forge+(quote?' · '+quote.remaining+' wanted today':''),
        (quote?commit('bid-'+p.id,quote.price?'Sell · '+silver(quote.price):'No bid','Sell #'+p.id+' in '+t+' for '+silver(quote.price)+'?',()=>sellLocal(c,quote),!!quote.price):'')+
        button('move-'+p.id,'Move',()=>{from=t;to=homeBase;cargo=p.id;go('routes')}))
    }).join('') || intro('No finished pieces here.')
    if (!b.shut) html+=button('bringStock','Send stock here',()=>{from=homeBase;to=t;cargo=0;go('routes')})
    if (b.forge && !b.shut) html+='<div class="houseBatch">'+head('A batch to order')+batch(b)+'</div>'
    return html+line(b.made+' made · '+b.sold+' sold · '+silver(b.takings)+' received · '+silver(b.cost)+' running costs')
  }
  function routes() {
    const all=[homeBase,...c.house!.branches!.map(b=>b.town)] as Depot[]
    if (!all.includes(from)) from=local ?? homeBase
    // A branch must be one end of the route. Keep the chosen origin.
    if (local && from!==local) to=local
    const choices=all.filter(t=>t!==from && (!local || from===local || t===local))
    if (!choices.includes(to)) to=choices[0]
    let text=head('The carters')+'<div class="houseFields">'+
      select('houseFrom','From',all,from,t=>t,t=>{from=t;cargo=0})+
      select('houseTo','To',choices,to,t=>t,t=>{to=t})+'</div>'
    const list=lotsAt(c,from), p=list.find(x=>x.id===cargo) ?? list[0]
    if (p) {
      cargo=p.id
      text+=lotPicker('houseLot','Choose a piece',list,p.id,id=>{cargo=id})
      const q=freight(c,from,to,p.id), dest=branch(c,to)
      const describe=!q?dest?.shut?'The shop is closed.':dest && !roomFor(c,dest)?'There is no room on the shelves.':'All the carts are away.':
        q.carry?'You are here. Carry it in person.':'Due day '+q.due+' · '+q.risk+'% chance of a one-day delay.'
      text+=item(p,describe,q?(q.carry?
        button('sendCart','Carry to '+to,()=>change(()=>dispatch(c,q))):
        commit('sendCart','Send · '+silver(q.fee),'Pay '+silver(q.fee)+' for carriage of #'+p.id+' to '+to+'? '+describe,()=>dispatch(c,q),q.eligible && q.fee)):'')
    } else text+=intro(from===homeBase?'No loose, saleable work to send. Set aside a signed weapon of Common quality or better.':'Nothing on the shelf at '+from+'.')
    const boxes=c.house?.cargo ?? []
    text+=head('On the road · '+boxes.length+' / '+(s.grounds?.depot?6:2))
    return text+(boxes.map(box=>row('#'+box.lot.id+' · '+box.from+' → '+box.to,
      (box.delayed?'Delayed · ':'')+silver(box.paid)+' paid · Due day '+box.due)).join('') || line('All carts are in.'))
  }
  function works() {
    let text=head('Shares in the works')+intro('Hire a crew for a single run. Your local shop can reduce risk. Pay for a guarantee to receive a full delivery.')
    for (const key of industries) {
      const w=c.house?.works?.[key], site=sites[key]
      if (!w) continue
      const r=w.receipt, q=w.order
      text+=illustrated(siteArt[key],'<div>'+head(site.name)+line(site.town+' · '+w.runs+' runs · '+silver(w.costs)+' paid · Maintenance after '+cycleLimit+' runs')+'</div>')
      if (r) text+=line('Day '+r.day+' · '+r.count+' '+materials[r.material].toLowerCase()+(r.poor?' after a bad run':' delivered'))
      if (q) text+=row('In transit',silver(q.cost)+' advanced · Due day '+q.due+(q.insured?' · Guaranteed':''))
      else if (s.day<w.next) text+=intro('The crew can work again on day '+w.next+'.')
      else {
        text+=intro(site.body)
        for (const fine of key==='mill' && level(s)>=65?[false,true]:[false]) {
          const a=runTerms(c,key,false,fine)!, b=runTerms(c,key,true,fine)!
          const raw=a.ore?' · '+a.ore+' ore + '+a.fuel+' charcoal':''
          const send=(order:typeof a)=>commit('run-'+key+(fine?'-fine':'')+(order.insured?'-insured':''),
            (order.insured?'Guaranteed':'Ordinary')+' · '+silver(order.cost),'Spend '+silver(order.cost)+raw+
            ' on a run? Due day '+order.due+(order.insured?' with full cover.':' with '+order.risk+'% risk of shortfall.'),()=>orderRun(c,order),order.eligible && order.cost)
          text+=row((fine?'8 ':'')+materials[a.material]+raw,
            'Due day '+a.due+' · '+a.risk+'% risk of shortfall'+(a.renewal?' · Includes '+silver(a.renewal)+' maintenance':''),
            send(a)+send(b))
        }
      }
    }
    return text
  }

  function wall() {
    const ids=s.grounds!.display!, limit=wallSize(s), eligible=s.items.filter(p=>canDisplay(s,p))
    let text=head('The private wall · '+ids.length+' / '+limit)+intro('Mounted pieces remain yours. Take one down to use it, sell it or have it worked on.')
    if (s.grounds!.estate) {
      const g=guestBook()?.guest
      const body=g?g.person+' would like a showing by day '+g.through+'.':
        unshown(c).length?'Past buyers sometimes write to ask for a private showing. Give the carters time.':
        'For another showing, hang a piece that has yet to be entered in the book.'
      text+=row('The visitors’ book',body,button('enterBook',g?'Welcome →':'Open →',()=>go('guests')))
    }
    for (const id of ids) {
      const p=s.items.find(x=>x.id===id), last=c.echoes?.letters.filter(e=>e.id===id).at(-1)
      const n=leaves().findIndex(l=>l.exhibit.id===id)
      const signed=n<0?undefined:leaves()[n]
      text+=item(p,(signed?signed.exhibit.name+' · ':'')+'Forged day '+p.origin.day+' · '+(p.returnDeal?'Returned to the maker':p.quality)+
        (last?' · Word from '+last.town+' on day '+last.day:''),
        (signed?button('leaf-'+id,'Read page',()=>readPage(n)):'')+
        button('unhang-'+id,'Take down',()=>change(()=>display(c,id,false),'Removed #'+id+' from the wall.')))
    }
    if (ids.length<limit) {
      text+=head('In stock')
      text+=eligible.map(p=>item(p,'Tier '+p.tier+(p.returnDeal?' · Recovered':p.treatment?' · Treated':' · Hand-forged'),
        button('hang-'+p.id,'Hang',()=>change(()=>display(c,p.id,true),'Hung #'+p.id+' in the hall.')))).join('') ||
        intro('Bring a personal Masterwork, a Fine piece with a special treatment, an honoured weapon or a recovered heirloom. Free it from any set first.')
    }
    return text
  }
  function readPage(n:number) {
    leafIndex=n;tab='guests';message=''
    render('house-guests',true)
  }
  function signVisit(q:VisitTerms) {
    const show=(strikes?:number[])=>change(()=>{
      if (!receive(c,q,strikes,title)) return false
      leafIndex=leaves().length-1;title=''
      return true
    },'The account is sealed. The piece is still yours.','guests')
    const cost=silver(q.fee)+(q.teaching?', one wrought iron, one charcoal and '+classCost.energy+' stamina':'')
    confirmAction((q.teaching?'Show the apprentices how to set five pins':'Set a place for your visitors')+
      ' for '+cost+'? '+forecast(s,q.minutes)+'. '+
      (q.teaching?'Set aside for free until the fifth strike. ':'')+
      'The name on the page will be permanent.'+spendingNote(c,q.fee),()=>{
      if (!dialog.open) return
      if (q.teaching) chase(c.signature!.m,tone,show)
      else show()
    })
  }
  function nameExhibit() {
    function accept(raw:string) {
      const value=raw.trim().replace(/\s+/g,' ')
      if (value && !legalName(value)) message='Use 2–31 letters, numbers, spaces, &, hyphens or apostrophes.'
      else title=value
      render('nameExhibit')
    }
    if (document.body.classList.contains('usingPad')) typeText(null,accept,true,'Name your piece')
    else {
      const value=prompt('A name for the visitors’ book · Leave blank to use the original name.',title)
      if (value!=null) accept(value)
    }
  }
  function portrait(p:Lot|Exhibit) {
    return '<div class="guestPortrait">'+picture(p,true)+'</div>'
  }
  function signedPage(l:Leaf) {
    const {guest:g,exhibit:p}=l
    const active=s.grounds?.display?.includes(p.id), benefit=classBonus(l.score??0)
    const caption=['Day '+l.day,p.quality+' '+types[p.type],materials[p.material],
      p.returned?'Back in the maker’s hands':'Forged day '+p.day].join(' · ')
    const result=['+'+l.fame+' recognition',l.trust?'+'+l.trust+' trust':'',l.sketch?
      partName(p.type,l.sketch.slot,l.sketch.part)+' drawing':'',l.score!=null?'Lesson '+l.score+'/100':''].filter(Boolean).join(' · ')
    return head(p.name+' · #'+p.id)+line(caption)+portrait(p)+
      '<div class="houseSpeaker">'+buyerPortrait(g.patron ?? '')+
      '<blockquote>“'+esc(leafNote(l))+'”<cite>'+esc(g.person)+' · '+esc(g.town)+'</cite></blockquote></div>'+
      line('Bought #'+g.purchase+' on day '+g.sold+' · '+result)+
      (benefit?line('+'+benefit+' training for shops making '+types[p.type].toLowerCase()+'s while #'+p.id+' is on the wall. '+
        (active && wallLesson(c,p.type)===benefit?'In use.':active?'A stronger lesson is in use.':'Off display.')):'')+
      '<div class="guestActions">'+button('saveLeaf','Save illustrated page · PNG',async()=>{
        const out=dialog.querySelector<HTMLElement>('#leafStatus')!
        const img=dialog.querySelector<HTMLImageElement>('.guestPortrait img')
        if (!img?.naturalWidth) {out.textContent='The portrait is still being drawn. Try again in a moment.';return}
        out.textContent='Illuminating the page…'
        try {
          await saveLeaf(l,img)
          out.textContent='Look for the illustrated page in your downloads.'
        } catch {
          out.textContent='Could not save this page. Close the book and try again.'
        }
      })+'</div><div id="leafStatus" class="houseNote" role="status"></div>'
  }
  function visits() {
    const g=guestBook()?.guest, signed=leaves(), reading=leaf()
    const all=signed.map((_,i)=>i).reverse()
    const picker=signed.length?'<div class="guestPicker">'+
      select('bookPages','The visitors’ book',g?[-1,...all]:all,leafIndex,i=>{
        const l=signed[i]
        return l?'Day '+l.day+' · '+l.exhibit.name+' · '+l.guest.person:'A caller · '+g!.person
      },i=>{leafIndex=i})+'</div>':''
    if (reading) return picker+signedPage(reading)
    if (!g) return head('The visitors’ book')+intro('The bookbinder has left space for the people who buy your work. A merchant can speak for a blade sold at market as readily as a lord can speak for a commission.')+
      row('Keep a piece on the wall',unshown(c).length?'The hall is ready to receive callers.':'A guest will need something to see.',
        button('backWall','Hall →',()=>go('hall')))
    let text=picker+head(g.person)+line('Bought #'+g.purchase+' · '+types[g.type]+' · Day '+g.sold+' · Here through day '+g.through)
    const eligible=unshown(c)
    const reunion=eligible.find(p=>p.id===g.purchase)
    const p=eligible.find(p=>p.id===show) ?? reunion ?? eligible.find(p=>p.type===g.type) ?? eligible[0]
    if (p) {
      show=p.id
      const meal=visitTerms(c,p.id,false)!, lesson=visitTerms(c,p.id,true)!
      const greeting=meal.reunion?'“I had heard it came home to you. May I hold it again?”':
        meal.matched?'“We know your '+types[g.type].toLowerCase()+' work. Which one did you keep for yourself?”':
        '“Show us a piece you could not bear to sell.”'
      text+='<div class="houseSpeaker">'+buyerPortrait(g.patron ?? '')+intro(greeting)+'</div>'+select('chooseExhibit','Bring down a piece',eligible.map(k=>k.id),p.id,
        id=>{const k=eligible.find(j=>j.id===id)!;return '#'+id+' · '+(k.honor?.name ?? k.name)},n=>{show=n;title=''})+
        row(p.honor?.name || title || p.name,'For the book · The maker’s original seal and any earned honours stay with the work.',
          p.honor?'':button('nameExhibit',title?'Change name':'Give a name',nameExhibit))+
        row('A private supper',forecast(s,meal.minutes)+' · '+(meal.trust?'Build trust. ':'')+
          (meal.sketch?'A family drawing will be left with you. ':'')+'Keep an illustrated account. '+meal.reason,
          button('guestSupper','Dine · '+silver(meal.fee),()=>signVisit(meal),!meal.reason))+
        row('Teach the apprentices',forecast(s,lesson.minutes)+' · Set the book’s five brass pins by hand. A precise lesson helps your shops make '+types[p.type].toLowerCase()+'s while this piece hangs in the hall. One wrought iron, one charcoal and '+classCost.energy+' stamina. '+lesson.reason,
          button('guestTeach','Teach · '+silver(lesson.fee),()=>signVisit(lesson),!lesson.reason))
    } else text+=row('No new work on display','Hang a piece that has yet to be entered in the book.',
      button('findExhibit','Hall →',()=>go('hall')))
    return text+'<div class="guestActions">'+commit('guestRegrets','Send regrets',
      'Turn down this visit? You will lose no trust.',()=>postpone(c,g),true,'hall')+'</div>'
  }
  function ledger() {
    const a=propertyAccount(c), records=c.house?.news ?? []
    const rows=Object.entries(c.house?.trade ?? {})
    const bills=midnightBills(c)
    let text=head('The week ahead')+
      row('Midnight · '+silver(bills.total),silver(bills.payroll)+' payroll with back pay · '+silver(bills.rent)+' rent · '+
        (bills.total>c.silver?'Short by '+silver(bills.total-c.silver):silver(c.silver-bills.total)+' to spare'))+
      row(silver(a.rent)+' rent each week',silver(a.debt)+' in arrears on closed shops')+
      row('Capital · '+silver(a.equipment),'Stock at shops '+a.stock+' · In transit '+a.freight+' · Advances to crews '+a.prepaid)
    if (rows.length) {
      text+=head('Through the shops')+line('Silver received less batch costs and carriage. Excludes rent, equipment and the value of stock sent from home.')
      for (const [type,r] of rows) text+=row(types[type]+' · '+delta(r.takings-r.cost)+' silver',
        r.made+' made · '+r.sold+' sold · '+r.takings+' received · '+r.cost+' spent')
    }
    return text+head('Recent word')+records.map(e=>'<p class="houseRecord"><b>Day '+e.day+'</b><span>'+esc(e.text)+'</span></p>').join('')
  }
  function render(target='',reset=false) {
    const shops=c.house?.branches?.filter(b=>!local || b.town===local) ?? []
    const pages:Tab[]=local?['smith']:['gate']
    if (shops.length) pages.push('shop','routes')
    if (!local && c.house?.works && Object.keys(c.house.works).length) pages.push('works')
    if (!local && s.grounds?.hall) pages.push('hall')
    if (!local && s.grounds?.estate) pages.push('guests')
    if (guild.pages().length) pages.push('guild')
    if (!local && c.house?.news?.length) pages.push('ledger')
    if (!pages.includes(tab)) tab=pages[0]
    if (!target) target='house-'+tab
    actions.clear();changes.clear()
    const previous=dialog.querySelector('.houseScroll')?.scrollTop ?? 0
    const register=tab==='guild'?guild.read():undefined
    const content=register?register.html:tab==='guests'?visits():tab==='hall'?wall():tab==='shop'?shop(shops):tab==='routes'?routes():tab==='works'?works():
      tab==='ledger'?ledger():local?neighbour(local):grounds()
    const page=tab==='guests'?leaf():undefined
    const plates={
      gate:s.grounds?.estate?'estate':'gate', smith:'rivals', shop:'shops', routes:'carriage', hall:'hall', ledger:'ledger',
      works:siteArt[industries.find(k=>c.house?.works?.[k]) ?? 'pit'],
      guests:page?page.strikes?'teaching':'supper':guestBook()?.guest?'audience':'book',
      guild:register?.art ?? 'proving',
    }
    const art=plates[tab]
    const signal=local?'':notice(c)
    const branchName=local?localSmith(c,local)!.other.name:houseName(c)
    const plate=register?register.title:tab==='guests'?(page?heading(page):guestBook()?.guest?'A caller at the gate':'The visitors’ book'):tab==='smith'?branchName:tab==='shop'?town!:tab==='works'?'The works':
      tab==='routes'?'Carriage':tab==='hall'?'Hall of blades':tab==='ledger'?'The books':s.grounds?.estate?'The river estate':'River Gate'
    const summary=register?register.subtitle:local?'Guild precinct · '+local:page?.arms.name ?? houseName(c)
    const display=local || register?undefined:estateDisplay(c)
    if (page && display) display.arms={...page.arms,...dyes[page.arms.dye],path:emblems[page.arms.m]}
    dialog.innerHTML='<div class="houseTitle"><strong>'+esc(local?local:'Smithing house')+'</strong><span>Day '+s.day+
      ' · '+clock(s).slice(0,5)+'<b>'+silver(c.silver)+'</b></span>'+button('exitHouse','× Close',()=>dialog.close())+'</div>'+
      (pages.length>1?'<div role="group" class="houseTabs" aria-label="House pages">'+pages.map(t=>button('house-'+t,tabs[t],()=>go(t),true,t===tab)).join('')+'</div>':'')+
      '<div class="houseScroll exchangeScroll"><div class="housePaper"><div class="houseMargin"><figure><img alt="" src="textures/estates/'+art+'.webp">'+
      (display?standard(display):'')+'<figcaption><span>'+esc(summary)+'</span><strong>'+esc(plate)+'</strong></figcaption></figure>'+
      (signal && tab!=='guests' && !register?'<div class="houseSeal">'+esc(signal)+'</div>':'')+'</div><div class="houseEntries">'+content+'</div></div></div>'+
      (message?'<div class="houseStatus" role="status">'+esc(message)+'</div>':'')
    loadBuyerPortraits(dialog)
    for (const b of dialog.querySelectorAll('button')) {
      const run=actions.get(b.id)!
      b.onclick=()=>{
        if (!dialog.open || !b.isConnected) return
        focus=b.id;message='';run()
      }
    }
    for (const el of dialog.querySelectorAll('select')) el.onchange=()=>{
      if (!dialog.open || !el.isConnected) return
      focus=el.id;message='';changes.get(el.id)!(el.value)
    }
    const scroll=dialog.querySelector('.houseScroll')!
    if (!reset) scroll.scrollTop=previous
    const selection=dialog.querySelector<HTMLElement>('#'+target+':enabled') ??
      dialog.querySelector<HTMLElement>('.houseTabs [aria-pressed=true],#exitHouse')!
    if (dialog.open) {
      selection.focus({preventScroll:true})
      if (scroll.contains(selection)) {
        const lot=selection.closest('.houseBatch')
        if (lot && lot.clientHeight<=scroll.clientHeight-8) lot.scrollIntoView({block:'nearest'})
        else selection.scrollIntoView({block:'nearest'})
      }
    }
  }
  dialog.onclose=()=>{
    dialog.remove()
    done()
    if (carried) walk()
  }
  document.body.append(dialog)
  render()
  dialog.showModal()
  dialog.querySelector<HTMLButtonElement>('.houseTabs [aria-pressed=true]')?.focus()
  return dialog
}
