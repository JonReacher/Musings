import {cashPrice,familyOrder,knifeType,shortBlade} from './craft'
import {fenRoute} from './season-news'
import {trainer} from './assistants'
import { spareStamina } from './opening'
import { firstWeapon, daggerWait, guidedLesson, nextLesson, nextTool, sellStock, type Lesson } from './apprenticeship'
import { apprenticeTask, supplyTrip, lessonName, teach } from './apprentice-ui'
import {reserved} from './sets'
import {billet,billets,bundles,fenIron} from './billets'
import {evidence} from './provenance'
import {fitReport,forgeJob,jobById} from './career'
import {requirements,requestFits,requestedParts,requestTier,tierSlot} from './customer-trade'
import {client,family,title as orderTitle} from './commission-board'
import {specButton, editSpecs, comparison} from './specs-ui'
import {drawLength, fitPlan, hasMeasurements, measuredFamily, preset, temperNote, type Plan} from './forge-specs'
import {wheel,edgeAppraisal,returnToWheel} from './grind-ui'
import {resolveGrind,stockPass,improvementLimit} from './grind'
import {anvil} from './hammer-ui'
import {hammer} from './hammer'
import {testLabel} from './assessment'
import {advanceWork,forecast,clock} from './shift'
import {stageMinutes,beginWork,resolveStage,remainingEnergy,abandon} from './workpiece'
import {treatment,quench,practiseQuench} from './heat'
import {produce,sellGoods,toolView,goodsIcon,toolQuote,toolStock,inventoryCount} from './toolGoods'
import {emblem} from './journal'
import {partName} from './partNames'
import {nominal,ranks,gradeBar} from './craft'
import {work,busy} from './shift'
import {types,slots,materials,tiers as roman,forgeCost,forgeLevel,design,grade,level,ready,migrate} from './smithy'
import './atelier.css'
const $=id=>document.getElementById(id) as any
const simple=t=>slots[t].map(()=>1)
const sample=(type,parts=simple(type))=>({type,parts,m:16})
export function resource(i){
 const color=['#a8794b','#424140','#8c6350','#6c6053','#948478','#aaa9a4','#b6c2cb','#fce4b6','#d7ccf5'][i]
 return '<svg viewBox="0 0 60 36" width="47"><g fill="'+color+'">'+(i===0?
 '<path d="M2 20L36 4l19 4v12L20 34 2 31Z"/><path fill="#0006" d="M20 21L55 8v12L20 34Z"/><path stroke="#ffe2b265" d="M10 21L43 6M16 22L51 8"/>':
 i<3?'<path d="M4 26L9 13 24 5 34 9 43 7 57 23 49 31 24 33Z"/><path fill="#fff4" d="M9 13L24 5 34 9 21 21Z"/><path fill="#0007" d="M21 21L34 9 38 24 57 23 49 31 24 33Z"/>':
 '<path d="M4 18L37 5 54 9 58 20 23 33 2 29Z"/><path fill="#0006" d="M4 18L23 22 54 9 58 20 23 33 2 29Z"/><path fill="#fff4" d="M4 18L23 22 23 33 2 29Z"/><path fill="none" stroke="#fff9" d="M4 18L23 22 54 9"/>')+'</g></svg>'}
export function supplyIcon(i:number){
 const cell=i+3
 return '<span aria-hidden="true" class="supplyIcon" style="background-position:'+cell%4*100/3+'% '+Math.floor(cell/4)*50+'%"></span>'
}
export function atelier(state,save,preview,image,home,inspect,tone,reset,follow,afterWork,visitWheel){
 let running=false
 const root=$('atelier'),stage=document.querySelector('section'),main=document.querySelector('main')
 $('families').className='categoryBar'
 $('families').setAttribute('role','group')
 $('families').setAttribute('aria-label','Forge categories')
 let tools=false,good=0
 // Stock uses this same window away from the anvil. Switching its category
 // or opening the order board must never grant access to the Forge.
 let atForge=false
 const inForge=()=>atForge&&!root.hidden
 let stock=false,t=0,j=0,idx=0,filter=0,msg='',plans=types.map((_,i)=>simple(i).fill(0))
 const sources = new Map<number,string>()
 const specs = new Map<number, Plan>()
 function close(){
 if(root.hidden)return
 window.scrollTo(0,0);stage.style.visibility="";root.hidden=true;main.prepend(stage);$('parts').hidden=false
 $('bench').classList.add('active')
 document.body.classList.remove('designing')
 }
 function open(forge:boolean,tool=-1,selectedId?:number){
 atForge=forge
 tools=tool>=0;good=tools?tool:0
 const selected=forgeJob(state)
 plans=types.map((_,i)=>simple(i).fill(0))
 const skill=level(state.shop)
 const starter=skill<forgeLevel(state.shop,3,1)?knifeType:3
 t=family(selected)??(firstWeapon(state.shop)||state.shop.independent&&skill<12?starter:0)
 j=0
 specs.clear();sources.clear()
 if(selected?.draft){
   plans[t]=[...selected.draft.parts]
   j=Math.max(0,plans[t].indexOf(0))
   if(selected.draft.source)sources.set(t,selected.draft.source)
   if(selected.draft.plan)specs.set(t,selected.draft.plan)
 }
 stock=!forge||selectedId!=null;filter=0;idx=selectedId?state.shop.items.findIndex(a=>a.id===selectedId):0;msg=''
 migrate(state.shop)
 document.exitPointerLock?.()
 $('shop').hidden=true;main.hidden=true;root.hidden=false
 document.body.classList.add('designing');window.scrollTo(0,0)
 $('bench').classList.remove('active')
 $('display').prepend(stage);$('parts').hidden=true
 reset();render()
 if(forge&&selectedId!=null)$('regrind')?.focus()
 else if(forge&&state.shop.pending.length)$('resumePiece')?.focus()
 }
 function linked(){
   const selected=forgeJob(state)
   return (tools?selected?.id===good:family(selected)===t)?selected:undefined
 }
 function lesson(key:Lesson,fromDesign=false) {
   if(!inForge())return
   teach(state.shop,key,save,()=>{
     if(fromDesign){
       render()
       $('makeA')?.focus({preventScroll:true})
       return
     }
     const next=guidedLesson(state.shop)
     if(next)return lesson(next)
     if(state.shop.apprentice?.training==='nails'){
       tools=true;good=0;stock=false
       render()
       $('makeTools')?.focus({preventScroll:true})
       return
     }
     home()
     $('forgeLesson')?.focus({preventScroll:true})
   },practice=>{
     reset()
     practiseQuench(stage,practice,tone)
     preview({...sample(3),...state.signature,wear:.65})
   },$(fromDesign?'makeA':'leave'))
 }
 function rememberDesign(){
   const job=linked()
   if(job&&!stock&&!tools){
     const mat=design(t,plans[t].map(v=>v||1)).mat
     const source=billet(sources.get(t))
     job.draft={parts:[...plans[t]],plan:specs.get(t),source:source?.material===mat?source.id:undefined}
     save()
   }
 }
 function render(){
 const user=state,s=user.shop
 const reservedPiece=inForge()&&!tools&&!stock?s.pending[0]:undefined
 if(reservedPiece)t=reservedPiece.type
 const p=plans[t],d=design(t,p.map(v=>v||1),sources.get(t)),l=level(s)
 idx=Math.max(0,Math.min(idx,s.items.length-1))
 const item=s.items[idx],piece=stock?item:{...sample(t,p),...user.signature}
 const order=reservedPiece?jobById(state,reservedPiece.commission?.orderId):stock?jobById(state,item?.commission?.orderId):linked()
 const set=stock&&reserved(s,item?.id)
 const assignment=set?'Set · '+set.name:order?'◆ '+orderTitle(order)+' · '+client(order):'Workshop stock'
 const locked=p.some((v,i)=>v&&!s.parts[t][i].includes(grade(v)))
 if(billet(sources.get(t))?.material!==d.mat)sources.delete(t)
 const source=billet(sources.get(t))
 const required=forgeLevel(s,t,d.tier)
 const normal=nominal(l,d.d),minutes=Object.values(stageMinutes(d.tier)).reduce((sum,n)=>sum+n,0)
 const reason=
   s.pending.length?'Open the Forge to resume unfinished work':
   p.includes(0)?'Select '+slots[t].filter((_,i)=>!p[i]).join(', '):
   !inForge()?'Visit Forge to craft':
   !ready(s)?(s.independent?'Reach Smithing 5 to choose a mark':'Make nails and reach Smithing 5'):
   !user.signature?'Choose a mark at the Forge':
   l<required?'Requires Smithing '+required:
   shortBlade(t)&&daggerWait(s,state.travel)?daggerWait(s,state.travel):
   locked?'Learn this tier at Smelt':
   s.stamina<d.energy?'Need '+d.energy+' stamina · Rest at the cot':
   spareStamina(s)<d.energy?'Keep enough stamina for the master’s lessons':
   s.stock[1]<d.charcoal?'Need charcoal':
   source&&!bundles(s,source.id)?'Buy a billet '+(source.id==='wulfhamstead'?'in Wulfhamstead':'at Trade'):
   s.stock[d.mat]<d.bars?'Need '+d.bars+' '+materials[d.mat]+(d.bars===1?' bar':' bars')+
     (source?' with the billet':billets.some(b=>b.material===d.mat&&bundles(s,b.id))?' · Scroll to choose a billet':''):''
 const crafting=inForge()&&!stock
 root.classList.toggle('crafting',crafting)
 function needs(rows:[string,string|number][]) {
   $('stores').innerHTML=rows.map(([name,text])=>'<div><small>'+name+'</small>'+text+'</div>').join('')
 }
 $('aTop').innerHTML=crafting ? '<button id="leave">← Workshop</button><h2>Forge</h2><b id="forgeSkill">Smithing '+l+'</b>' : '<div><small>River Gate · '+(user.succession?'Eadric':'Career')+'</small><b id="forgeSkill">Smithing '+l +'</b><strong>'+user.silver+' silver</strong><span>'+s.stamina+' stamina · '+clock(s).slice(0,5)+'</span></div><div><button id="blueprint" '+(stock||tools?'':'hidden')+'>Design</button><button id="leave">Exit ×</button></div>'
 $('families').innerHTML=familyOrder.map(i=>'<button data-family="'+i+'" class="'+(!tools&&!stock&&t===i?'lit':'')+'">'+(crafting?'':image(sample(i)))+'<span>'+types[i]+'</span></button>').join('')+
 '<button id="toolsFamily" class="'+(tools?'lit':'')+'">'+(crafting?'':goodsIcon(1))+'<span>Tools</span></button>'+
 (crafting?'':'<button id="stock" class="'+(stock?'lit':'')+'">'+emblem('display')+'<span>Stock · '+inventoryCount(s)+'</span></button>')
 root.querySelectorAll('#families button').forEach(b=>b.setAttribute('aria-pressed',String(b.classList.contains('lit'))))
 if(!crafting)$('aTop').querySelector('small').textContent=assignment
 if(reservedPiece){
   // A paid blank has its own fittings and challenge. Never offer a new
   // draft or show another materials deduction while it owns the bench.
   const {id,parts,plan,stamp,stage:key,challenges}=reservedPiece
   const name=types[t]+' #'+id
   const {minutes,stamina}=challenges[key]
   stage.style.visibility='hidden'
   $('drawing')?.remove()
   $('display').insertAdjacentHTML('beforeend','<div id="drawing">'+image({...sample(t,parts),...stamp,plan},-2)+'</div>')
   $('captionA').innerHTML='<small>Unfinished work</small><h2>'+name+'</h2>'
   $('families').querySelectorAll('[data-family]:not(.lit)').forEach(b=>b.disabled=true)
   needs([['Materials','Reserved'],['Next stage',key],['Stamina',stamina+' / '+s.stamina],['Work time',forecast(s,minutes)]])
   $('catalog').innerHTML='<div class="eyebrow">Materials already reserved</div><p>'+
     parts.map((part,i)=>slots[t][i]+' — '+partName(t,i,part)).join('<br>')+'</p>'+
     '<p>Next stage · '+key+' · '+stamina+' stamina · '+forecast(s,minutes)+'</p>'
   assignmentButton()
   const pupil=trainer(s,id)
   $('purchase').innerHTML='<div role="status">'+(pupil?pupil.name+' training · See Staff':canResume()?remainingEnergy(s)+' stamina to finish':'Rest to recover stamina')+'</div>'+
     '<button id="resumePiece" '+(canResume()?'':'disabled')+'>Resume '+key+' · '+name+'</button>'
   return
 }
 if(tools){
 const view=toolView(s,good,1,inForge(),msg)
 stage.style.visibility='hidden';$('drawing')?.remove()
 $('display').insertAdjacentHTML('beforeend',view.drawing)
 $('captionA').innerHTML='<small>Tools · Batch production</small><h2>'+(good?'Horseshoes':'Nails')+'</h2>'
 const quote=toolQuote(s,good,1)
 if(crafting)needs([['Iron ore',quote.ore+' / '+s.stock[2]],['Fuel','None'],['Stamina',quote.energy+' / '+s.stamina],['Work time',forecast(s,quote.minutes)]])
 else $('stores').innerHTML=materials.map((n,i)=>'<div title="'+n+'" class="'+(i!==2?'':s.stock[i]<view.ore?'short':'used')+'">'+supplyIcon(i)+'<b>'+s.stock[i]+(i===2?' <em>−'+view.ore+'</em>':'')+'</b><span>'+n+'</span></div>').join('')
 $('catalog').innerHTML=view.list
 const task=apprenticeTask(state)
 if (task) {
   const advice=$('catalog').querySelector('.toolAdvice')
   const rack=s.apprentice?.training==='tools' && task[0]===3
   const here=rack || s.apprentice?.training==='nails' && task[0]===3 || task[2]==='nails' || task[2]==='shoes'
   const hint=rack?'Keep one ore and 18 stamina for charcoal and the nails after your lessons.':supplyTrip(state,task)??task[1]
   advice.textContent='Master Blacksmith · '+(here?'':'Exit Tools. ')+hint
 }
 if(s.apprentice?.morning==='forge'||s.apprentice?.training==='nails'){
   $('captionA').querySelector('small').textContent=s.apprentice.morning?'Forge · Osric’s order':'Forge · After the lessons'
   $('families').querySelectorAll('button:not(#toolsFamily)').forEach(b=>b.disabled=true)
   if($('blueprint'))$('blueprint').hidden=true
 }else assignmentButton()
 $('purchase').innerHTML=view.purchase
 return
 }
 $('captionA').innerHTML='<small>'+(stock?(item?'In stock · Tier '+roman[item.tier-1]:'Stockroom'):'Tier '+roman[d.tier-1]+' · '+materials[d.mat]+' · '+p.filter(Boolean).length+' / '+p.length+' parts')+'</small><h2>'+(stock?item?.name||'Empty rack':types[t]+(p[0]?' · '+partName(t,0,p[0]):''))+'</h2>'
 if(crafting)needs([[materials[d.mat],(source?source.name+' + ':'')+d.bars+' / '+s.stock[d.mat]],
   ['Charcoal',d.charcoal+' / '+s.stock[1]],['Stamina',d.energy+' / '+Math.max(0,spareStamina(s))],['Work time',forecast(s,minutes)]])
 else $('stores').innerHTML=materials.map((n,i)=>{
 const cost=stock?0:i===1?d.charcoal:i===d.mat?d.bars:0
 return '<div title="'+n+'" class="'+(cost?(s.stock[i]<cost?'short':'used'):'')+'">'+supplyIcon(i)+'<b>'+s.stock[i]+(cost?' <em>−'+cost+'</em>':'')+'</b><span>'+n+'</span></div>'}).join('')
 const parts=piece?.parts||simple(piece?.type||0)
 const stats=stock?item?.stats:d.stats
 const list=$('catalog'),old=list.scrollTop
 const request=t===0?order?.request:undefined
 // Customer work uses free stock. Never borrow a letter's commission or design.
 const customers=order||set?[]:state.customers?.buyers.filter(b=>
   b.accepted && b.accepted.terms.need.type===(stock?item?.type:t)) ?? []
 const draft=!stock&&measuredFamily(t)?fitPlan(t,p,specs.get(t)??preset(t,request?.intent??(t===4?2:0))):undefined
 const row=slots[t]
 list.innerHTML=stock?
 '<div class="eyebrow '+(s.items.length>1?'stockIndex':'')+'">Workshop inventory <span>'+inventoryCount(s)+' in stock</span></div>'+
 toolStock(s).map(({i,name,stock,grades,sale,count})=>
   '<button class="stockRow toolLot" data-tool-stock="'+i+'">'+goodsIcon(i)+'<div>'+name+' × '+stock+'<span>'+grades+'</span></div><b>'+sale+' silver / '+count+' ›</b></button>').join('')+
 (s.items.map((a,i)=>'<button class="stockRow '+(i===idx?'lit':'')+'" data-stock="'+i+'">'+image(a)+'<div>'+a.name+'<span>Tier '+roman[a.tier-1]+(a.id?' · № '+a.id+(a.parts?' · '+testLabel(a):''):' · Salvage')+'</span></div><b>'+(a.value||5)+' silver</b></button>').join('')||'<p>No weapons on the rack.</p>'):
 (draft?specButton(t,draft,request):'')+
 '<div class="slotbar">'+row.map((n,i)=>'<button data-slot="'+i+'" aria-pressed="'+(j===i)+'" class="'+(j===i?'lit':'')+'">'+n+'<span>'+(partName(t,i,p[i])||'Choose')+'</span></button>').join('')+'</div>'+
 '<div class="tierbar">'+['All',...roman].map((label,i)=>'<button data-tier="'+i+'" class="'+(filter===i?'lit':'')+'">'+label+'</button>').join('')+'</div>'+
 '<div class="motifs">'+[1,6,2,7,3,8,4,9,5,10].filter(v=>!filter||grade(v)===filter).map(v=>{
 const q=simple(t);q[j]=v
 const learnt=s.parts[t][j].includes(grade(v))
 const requested=request?.parts[j]===v||customers.some(b=>{
   return requestedParts(b.accepted.terms).some(f=>f.slot===j&&f.part===v)
 })
 return '<button class="'+(p[j]===v?'lit':'')+'" data-pattern="'+v+'" '+(requested?'data-requested ':'')+'aria-label="'+partName(t,j,v)+' '+row[j]+(learnt?'':' locked')+(requested?' requested':'')+'"><i>'+roman[grade(v)-1]+'</i>'+image(sample(t,q),j)+'<span>'+partName(t,j,v)+(learnt?'':'<small class="lock">Locked</small>')+'</span></button>'}).join('')+'</div>'
 list.innerHTML+=(stock&&item?.parts?'<p>'+parts.map((v,i)=>slots[item.type][i]+' — '+partName(item.type,i,v)).join(' · ')+'</p>':'')+(stats?
 '<div class="eyebrow">'+(stock?'Appraisal':'Smithing '+l+' / Difficulty '+d.d)+'<span>'+(stock?item.quality:l<required?'Locked':'Max · '+ranks[normal])+'</span></div>'+(draft||hasMeasurements(item)&&stock?'':'<div class="ratings">'+['Damage','Speed','Handling','Length','Weight','Balance'].map((n,i)=>'<div>'+n+' <b>'+Number((+stats[i]).toFixed(2))+'</b><div><div style="width:'+Math.min(100,100*stats[i]/[65,75,70,150,4,70][i])+'%"></div></div></div>').join('')+'</div>'):'')
 if(!stock&&billets.some(b=>b.material===d.mat)){
   const extra=forgeCost(t,1,true).bars
   const bars=forgeCost(t,1).bars
   const options=billets.filter(b=>bundles(s,b.id)||b===source)
   const barLabel=bars+' wrought iron bars · '+s.stock[d.mat]+' held'
   const supplement=extra?' + '+extra+(extra===1?' bar':' bars'):''
   list.insertAdjacentHTML('beforeend', options.length ?
    '<div class="eyebrow">Choose iron from stock</div><p>One billet replaces two bars. Select the iron to use when you forge.</p>'+
    '<div class="billets"><button data-source="" aria-pressed="'+!source+'">'+barLabel+'</button>'+
    options.map(b=>'<button data-source="'+b.id+'" aria-pressed="'+(source===b)+'" '+(bundles(s,b.id)?'':'disabled')+'>'+b.name+' billet'+supplement+' · '+bundles(s,b.id)+' held</button>').join('')+'</div>' :
    '<div class="eyebrow">Iron needed<span>'+barLabel+'</span></div><p>Optional · A billet from Trade replaces two bars.</p>')
 }
 if(stock&&item){
   const job=order??state.active
   const fit=!set&&item.id&&job?.type===item.type?'<p>'+fitReport(job,item,s.day)+'</p>':''
   const pass=stockPass(s,item)
   const extra=pass?'<p>One extra pass · Gain up to '+improvementLimit+' points. '+pass.warning+'</p><button id="regrind" '+(pass.eligible?'':'disabled')+'>'+(inForge()?'':'Walk to Forge · ')+pass.text+'</button>':''
   list.insertAdjacentHTML('beforeend',evidence(item)+comparison(item)+edgeAppraisal(item.results?.grind)+fit+extra)
 }
 function assignmentButton(){
   if(crafting&&!order&&!state.active&&!s.shift.orders.some(job=>job.due))return
   const assigned=document.createElement('button')
   assigned.id='selectCommission'
   assigned.setAttribute('aria-haspopup','dialog')
   assigned.innerHTML='<span>Commissions ›</span><b></b>'
   assigned.querySelector('b').textContent=assignment
   $('catalog').prepend(assigned)
 }
 for(const buyer of customers){
   const terms=buyer.accepted.terms
   const fit=stock && requestFits(state,terms).find(f=>f.id===item.id)
   if(stock&&!fit)continue
   const hint=document.createElement('p')
   hint.className='preferred customerPlan'
   hint.textContent=buyer.name+' · '+(fit ? fit.reason||'Deliver in Commissions' : requirements(terms))+(stock?' · '+terms.price+' silver':'')
   const tier=requestTier(terms)
   if(!stock&&!terms.copy&&d.tier<tier){
     const slot=tierSlot(state,terms,tier)
     if(slot)hint.textContent+=' · Try a Tier '+roman[tier-1]+' '+slot.toLowerCase()
   }
   if(!stock&&terms.source===fenIron.id)
     hint.textContent+=source===fenIron?' · Iron selected':bundles(s,fenIron.id)?' · Choose Blackfen below':' · '+fenRoute(s)
   list.prepend(hint)
 }
 assignmentButton()
 if(draft)$('designSpecs').onclick=()=>{
   editSpecs(t,p,draft,request,next=>{
     specs.set(t,next);rememberDesign();render();$('designSpecs').focus({preventScroll:true})
   })
 }
 list.scrollTop=old
 const metal=[source && source.name+' billet',d.bars && d.bars+' '+materials[d.mat]].filter(Boolean).join(' + ')
 $('purchase').innerHTML='<div role="status">'+(msg||(set?'Reserved · Manage this set in Inventory':!stock?(reason||metal+' · '+d.charcoal+' charcoal · '+d.energy+' stamina'):item?.returnDeal?'Heirloom · '+(item.honor?.name??item.name):item?'Appraisal · '+(item.value||5)+' silver':'Choose Design to begin'))+'</div>'+
 (stock?set?'<button id="viewSet">View set · '+set.name+'</button>':item?.returnDeal?'<button id="viewSet">Matched sets</button>':item?'<div class="sale">'+(item.id&&(item.type===0||shortBlade(item.type))?'<button id="commission">Commission</button>':'')+'<button id="sellA">Cash · '+cashPrice(item)+' silver</button></div>':'<button id="newA">New design</button>':'<button id="makeA" '+(reason?'disabled':'')+'>Forge '+types[t]+' · '+forecast(s,minutes)+'</button>')
 const missing = !stock && shortBlade(t) && !reason && nextLesson(s)
 if(missing){
   $('purchase').querySelector('[role=status]').textContent='Before your first blade · Free practice on scrap'
   $('makeA').textContent='Learn · '+lessonName[missing]
 }
 stage.style.visibility=stock&&piece?'visible':'hidden'
 $('drawing')?.remove()
 if(stock)preview(piece||sample(t))
 else $('display').insertAdjacentHTML('beforeend','<div id="drawing">'+gradeBar(p.some(Boolean)?d.d:0)+(p.some(Boolean)?image({...sample(t,p),plan:draft},-2):
 '<div class="study">'+emblem('forge')+'<div>Choose a '+row[j].toLowerCase()+' style</div></div>')+'</div>')
 }
 root.addEventListener('click',e=>{
 const b=(e.target as HTMLElement).closest('button')
 if(!b||b.disabled||running||busy||root.hidden||b.closest('section'))return
 const a=b.dataset,s=state.shop
 msg=''
 if(b.id==='designSpecs')return
 if(b.id==='selectCommission'||b.id==='commission'&&jobById(state,s.items[idx]?.commission?.orderId)?.id!=null){
   $('commissions').click()
   return
 }
 if(b.id==='leave'){home();return}
 if(b.id==='resumePiece'){
   if(inForge()&&canResume())runStage()
   return
 }
 if(b.id==='regrind'){
   if(!inForge())return visitWheel(s.items[idx].id)
   returnToWheel(state,s.items[idx],note=>{msg=note;save();render()})
   return
 }
 if(b.id==='viewSet'){home();$('bag').click();$('manageSets').click();return}
 if(b.id==='commission'){const item=s.items[idx];close();inspect(item);return}
 if(b.id==='toolsFamily'){tools=true;stock=false}
 if(a.good!=null){good=+a.good}
 if(a.toolStock!=null){good=+a.toolStock;tools=true;stock=false}

 if(b.id==='makeTools'&&!busy&&!b.disabled){
 const q=toolQuote(s,good,1)
 if(!inForge()||!q.make)return
 work(s,q.qty+' '+q.j.name,q.seconds,tone,()=>{
 const before=level(s),assignment=s.apprentice?.training
 msg=produce(s,good,1)
 if(!msg)return
 advanceWork(state,q.minutes)
 save()
 if(s.apprentice?.morning==='pay'||s.apprentice?.training==='fuel'||assignment==='nails')return home()
 if(assignment==='tools'){
   good=nextTool(s)
   render()
   return
 }
 const milestone=(before<5&&level(s)>=5)||(before<10&&level(s)>=10)
 if(good!==0||!milestone||!follow('nails',msg))render()
 });return}
 if(b.id==='sellTools'&&!inForge()){msg=sellGoods(state,good,1);save();tone(740)}
 if(b.id==='blueprint'||b.id==='newA')stock=false
 if(['blueprint','newA','stock'].includes(b.id)||a.family!=null)tools=false
 if(b.id==='stock'){idx=0;stock=true}
 if(a.family!=null){t=+a.family;filter=j=0;stock=false}
 if(a.slot!=null){j=+a.slot;filter=0}

 if(a.pattern!=null){plans[t][j]=+a.pattern;rememberDesign();const next=plans[t].indexOf(0);if(next>=0){j=next;filter=0}}
 if(a.tier!=null)filter=+a.tier
 if(a.stock!=null)idx=+a.stock
 if(a.source!=null){sources.set(t,a.source);rememberDesign()}
 if(b.id==='makeA'){
   if(!inForge())return
   const missing=shortBlade(t) && nextLesson(s)
   if(missing)return lesson(missing,true)
   const order=linked()
   if(beginWork(s,t,plans[t],state.signature,1,()=>{
     if(order)delete order.draft
     save()
   },order,specs.get(t),sources.get(t),state.travel))runStage()
   return
 }
 if(b.id==='sellA'&&s.items[idx]){
 msg=sellStock(state,idx);if(!msg)return
 idx=Math.max(0,Math.min(idx,s.items.length-1));tone(800);save()}
 if(a.pattern==null&&a.tier==null&&a.source==null)$('catalog').scrollTop=0
 if(stock&&['makeA','stock'].includes(b.id)&&window.innerWidth<=800)window.scrollTo(0,0)
 if(a.family!=null||a.stock!=null||['stock','makeA','sellA','blueprint','newA'].includes(b.id))reset()
 render()})
 document.addEventListener('keydown',e=>{
   if(e.key!=='Escape'||running||busy||root.hidden||document.querySelector('dialog[open]'))return
   // Returning to the desk reactivates its listener during this same event.
   e.preventDefault()
   home()
 })
 function canResume(){
   return !!state.shop.pending.length && !trainer(state.shop,state.shop.pending[0].id) && state.shop.stamina>=remainingEnergy(state.shop)
 }
 function runStage(){
   const s=state.shop,p=s.pending[0],{id,stage:key}=p
   running=true
   t=p.type;plans[t]=[...p.parts]
   if(p.plan)specs.set(t,p.plan)
   const owner=jobById(state,p.commission?.orderId)
   const title=(owner?orderTitle(owner)+' · ':'')+types[t]+' · '+clock(s).slice(0,5)+' · '+p.challenges[key].minutes+' min · '+p.challenges[key].stamina+' stamina'
   const loss = 'Materials spent · Buy supplies at Trade'
   function done(){
     running=false
     idx=j=filter=0
     if(stock){plans.forEach(plan=>plan.fill(0));specs.clear();sources.clear()}
     reset();render();window.scrollTo(0,0)
     afterWork()
   }
   function setAside(){
     running=false
     home()
   }
   if(key==='hammer'){
     anvil(p,title,trace=>{
       if(!resolveStage(state,id,key,hammer,trace,save))return done()
       if(s.pending.length)return runStage()
       msg=loss
       done()
     },setAside)
     return
   }
   if(key==='quench'){
     reset()
     treatment(stage,title,p.type,p.challenges.quench,tone,position=>{
       resolveStage(state,id,key,quench,position,save)
       msg=s.pending.length?'Ready to grind':loss
       return s.pending.length&&p.plan?temperNote(p.results.quench.score)+' · '+msg:msg
     },()=>s.pending.length?runStage():done(),setAside)
     const drawn=p.plan&&[drawLength(t,p.parts,p.plan,p.results.hammer),p.plan.values[1]]
     preview({...sample(t,p.parts),...p.stamp,wear:.65,drawn})
     return
   }
   wheel(s,title,trace=>{
     const xp=s.xp
     if(!resolveGrind(state,id,trace,save))return done()
     if(s.pending.length)return runStage()
     stock=true
     msg=title+' · '+s.items[0].name+' · +'+(s.xp-xp)+' XP'
     done()
   },setAside)
 }
 function scrap(){abandon(state.shop,state.shop.pending[0]?.id,save)}
 return {
   openForge:(tool=-1,stockId?:number)=>open(true,tool,stockId),
   browse:(stockId?:number)=>open(false,-1,stockId),
   inForge,close,lesson,image:(item,large=false)=>image(item,large?-3:-1,true),scrap,canResume,
   running:()=>running,refresh(){if(!root.hidden&&!$('heat'))render()},
 }
}
