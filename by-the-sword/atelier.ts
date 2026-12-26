import { sketchBook } from './sketch-book'
import { sameLayout, sketch, type Layout } from './sketchwork'
import { knows } from './discovery'
import {benefit,suits,treatedStats,treatment as rareMaterial} from './rare-stock'
import {confirmAction} from './pad-dialog'
import {practice} from './identity'
import {cashBid} from './merchant'
import {familyOrder,knifeType,shortBlade} from './craft'
import {fenRoute} from './season-news'
import {trainer} from './assistants'
import {staffSpare} from './mill-belt'
import { spareStamina } from './opening'
import { firstWeapon, daggerWait, guidedLesson, nextLesson, nextTool, sellStock, type Lesson } from './apprenticeship'
import { apprenticeTask, supplyTrip, lessonName, teach } from './apprentice-ui'
import {reserved} from './sets'
import {billet,billets,bundles,fenIron} from './billets'
import {evidence} from './provenance'
import {fitReport,forgeJob,jobById} from './career'
import { requirements, requestedParts, requestTier, tierSlot } from './customer-trade'
import {client,family,title as orderTitle} from './commission-board'
import {supplyPlan} from './contract-board'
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
import {produce,sellGoods,toolView,goodsIcon,promisedTools,toolQuote,toolStock,inventoryCount} from './toolGoods'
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
export function atelier(state,save,preview,image,home,inventoryActions,tone,reset,edit,afterWork,visitWheel){
 let running=false
 const root=$('atelier'),stage=document.querySelector('section'),main=document.querySelector('main')
 $('families').className='categoryBar'
 $('families').setAttribute('role','group')
 let tools=false,good=0
 let stock=false,selectedTool:number|undefined,completed
 const inForge=()=>!stock&&!root.hidden
 let t=0,j=0,idx=0,filter=0,msg='',plans=types.map((_,i)=>simple(i).fill(0))
 const sources = new Map<number,string>()
 const additions = new Map<number,string>()
 const specs = new Map<number, Plan>()
 const traced = new Map<number,number>()
 function layoutOnBench():Layout|undefined {
   const parts=plans[t]
   if (parts.includes(0)) return
   const plan=measuredFamily(t)?fitPlan(t,parts,specs.get(t)??preset(t,t===0?linked()?.request?.intent??0:2)):undefined
   return {type:t,parts,plan,source:sources.get(t),treatment:additions.get(t)}
 }
 function nameOnBench() {
   const draft=layoutOnBench(), sheet=sketch(state.shop,traced.get(t))
   return sheet && !sheet.shelved && draft && sameLayout(sheet,draft)?sheet:undefined
 }
 function readDrawings(){
   const s=state.shop
   if (!inForge() || tools || completed || s.pending.length || !s.handForged || !state.signature) return
   const draft=layoutOnBench()
   sketchBook(state,t,draft,nameOnBench()?.no??0,
     d=>image({...d,...state.signature,drawn:d.plan?.values},-3,true),save,(d,no)=>{
       if (!inForge() || t!==d.type || s.pending.length) return
       plans[t]=[...d.parts]
       if (d.source) sources.set(t,d.source); else sources.delete(t)
       if (d.treatment) additions.set(t,d.treatment); else additions.delete(t)
       if (d.plan) specs.set(t,d.plan); else specs.delete(t)
       if (no) traced.set(t,no); else traced.delete(t)
       filter=j=0;msg=''
       rememberDesign();reset();render()
       $('catalog').scrollTop=0
     })
   $('sketchBook')?.addEventListener('close',()=>{if (inForge() && !tools && !completed) {
     render();$('myDrawings')?.focus({preventScroll:true})
   }})
 }
 function close(){
 if(root.hidden)return
 window.scrollTo(0,0);stage.style.visibility="";root.hidden=true;main.prepend(stage);$('parts').hidden=false
 $('bench').classList.add('active')
 document.body.classList.remove('designing')
 }
 function open(forge:boolean,tool=-1,selectedId?:number){
 completed=undefined;selectedTool=undefined
 tools=forge&&tool>=0;good=tools?tool:0
 if(!forge&&tool>=0)selectedTool=tool
 const selected=forgeJob(state)
 plans=types.map((_,i)=>simple(i).fill(0))
 const skill=level(state.shop)
 const starter=skill<forgeLevel(state.shop,3,1)?knifeType:3
 t=family(selected)??supplyPlan(state)?.type??(firstWeapon(state.shop)||state.shop.independent&&skill<12?starter:0)
 j=0
 specs.clear();sources.clear();additions.clear();traced.clear()
 if(forge&&!state.shop.pending.length&&skill<forgeLevel(state.shop,t,1))tools=true
 if(selected?.draft){
   plans[t]=[...selected.draft.parts]
   j=Math.max(0,plans[t].indexOf(0))
   if(selected.draft.treatment)additions.set(t,selected.draft.treatment)
   if(selected.draft.source)sources.set(t,selected.draft.source)
   if(selected.draft.plan)specs.set(t,selected.draft.plan)
   if(selected.draft.sketch)traced.set(t,selected.draft.sketch)
 }
 stock=!forge;filter=0;idx=selectedId?state.shop.items.findIndex(a=>a.id===selectedId):0;msg=''
 migrate(state.shop)
 document.exitPointerLock?.()
 $('shop').hidden=true;main.hidden=true;root.hidden=false
 document.body.classList.add('designing');window.scrollTo(0,0)
 $('bench').classList.remove('active')
 $('display').prepend(stage);$('parts').hidden=true
 reset();render()
 if(forge&&state.shop.pending.length)$('resumePiece')?.focus()
 }
 function linked(){
   const selected=forgeJob(state)
   return (tools?selected?.id===good:family(selected)===t)?selected:undefined
 }
 function lesson(key:Lesson,fromDesign=false) {
   if(!inForge())return
   teach(state.shop,key,save,()=>{
     // The final scrap lesson can also award XP. Wait until its dialog closes.
     if(level(state.shop)>=5&&!state.signature)
       return edit(()=>open(true,state.shop.apprentice?.training==='nails'?0:-1))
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
     job.draft={parts:[...plans[t]],plan:specs.get(t),...(nameOnBench() && {sketch:nameOnBench()!.no}),treatment:additions.get(t),source:source?.material===mat?source.id:undefined}
     save()
   }
 }
 const stockPreview=()=>selectedTool==null?state.shop.items[idx]:{tool:selectedTool}
 function inspectStock(){
   const s=state.shop, lots=toolStock(s)
   idx=Math.max(0,Math.min(idx,s.items.length-1))
   const tool=lots.find(row=>row.i===selectedTool) ?? (!s.items.length?lots[0]:undefined)
   selectedTool=tool?.i
   const item=tool?undefined:s.items[idx]
   const set=item&&reserved(s,item.id)
   $('aTop').innerHTML='<button id="leave">← Workshop</button><h2>Inventory</h2><strong>'+state.silver+' silver</strong>'
   $('families').innerHTML=''
   inventoryActions($('families'),item)
   $('stores').innerHTML=materials.map((name,i)=>'<div>'+supplyIcon(i)+'<b>'+s.stock[i]+'</b><span>'+name+'</span></div>').join('')
   $('catalog').innerHTML='<div class="eyebrow">Finished goods <span>'+inventoryCount(s)+' in stock</span></div>'+
     lots.map(row=>'<button class="stockRow toolLot '+(row===tool?'lit':'')+'" data-tool-stock="'+row.i+'">'+goodsIcon(row.i)+'<div>'+row.name+' × '+row.stock+'<span>'+row.grades+'</span></div><b>'+(row.sale ? row.sale+' silver / '+row.count : 'Market full')+'</b></button>').join('')+
     s.items.map((a,i)=>'<button class="stockRow '+(item===a?'lit':'')+'" data-stock="'+i+'">'+image(a,-1,false,s.items.length>12?stockPreview:undefined)+'<div>'+a.name+'<span>Tier '+roman[a.tier-1]+(a.id?' · № '+a.id+(a.parts?' · '+testLabel(a):''):' · Salvage')+'</span></div><b>'+(a.value||5)+' silver</b></button>').join('')
   $('drawing')?.remove()
   stage.style.visibility=item||tool?'visible':'hidden'
   $('captionA').innerHTML='<small>'+(tool?'Graded batches':item?'Tier '+roman[item.tier-1]+' · '+(item.quality??'Salvage'):'Inventory')+'</small><h2></h2>'
   $('captionA').querySelector('h2').textContent=tool?tool.name+' × '+tool.stock:item?.name??'Empty rack'
   let info='',sale='',warning=''
   if(tool){
     preview({tool:tool.i})
     info=tool.remaining ? 'Local demand · Up to '+tool.remaining+' more batches' : 'Market full · Try another town or check tomorrow'
     const order=promisedTools(s,tool.i)
     function reminder(qty:number) {
       if(!order)return ''
       const short=qty-order.spare
       return 'Commissions · '+order.buyer+' pays '+order.pay+' silver for '+order.count+' '+order.name+
         (order.due?' by day '+order.due:'')+'. '+
         (short<=0?'Ready to deliver.':qty?'After this sale, make '+short+' more.':'Make '+short+' more.')
     }
     if(order)warning='<div id="toolPromise" aria-live="polite">'+reminder(tool.sale?tool.count:0)+'</div>'
     const batches=Math.min(tool.remaining,Math.floor(tool.stock/tool.count))
     if(batches>1&&s.apprentice?.morning!=='pay'){
       const choices=Array.from({length:batches},(_,k)=>'<option value="'+(k+1)+'">'+(k+1)+' × '+tool.count+'</option>')
       $('catalog').insertAdjacentHTML('beforeend','<label class="lotSize">Batches to sell <select id="saleBatches">'+choices.join('')+'</select></label>')
       $('saleBatches').onchange=()=>{
         const {qty,sale}=toolQuote(s,tool.i,Number($('saleBatches').value))
         $('sellTools').textContent='Sell '+qty+' '+tool.name+' · '+sale+' silver'
         if(order)$('toolPromise').textContent=reminder(qty)
       }
     }
     sale='<button id="sellTools" '+(tool.sale?'':'disabled')+'>'+(tool.sale?'Sell '+tool.count+' '+tool.name+' · '+tool.sale+' silver':'Market full · Try tomorrow')+'</button>'
   }else if(item){
     preview(item)
     const order=jobById(state,item.commission?.orderId)??state.active
     const pass=stockPass(s,item)
     const fit=!set&&item.id&&order?.type===item.type?'<p>'+fitReport(order,item,s.day)+'</p>':''
     const extra=pass?'<p>One extra pass · Gain up to '+improvementLimit+' points. '+pass.warning+'</p><button id="regrind" '+(pass.eligible?'':'disabled')+'>Walk to Forge · '+pass.text+'</button>':''
     $('catalog').insertAdjacentHTML('beforeend',details(item)+fit+extra)
     info=set?'Reserved · '+set.name:item.returnDeal?'Heirloom · Keep or pair':'Appraisal · '+(item.value||5)+' silver'
     if(!set&&!item.returnDeal){
       const bid=cashBid(state,item)
       info+=' · '+bid.remaining+' more wanted'+(bid.mark?' · Mark '+(bid.mark>0?'+':'')+bid.mark+' pts':'')+
         (bid.competition?' · Local forges '+(bid.competition>0?'+':'')+bid.competition+' pts':'')+
         (bid.custom?' · Local custom +'+bid.custom+' silver':'')+
         (bid.guild?' · Guild +'+bid.guild+' silver':'')
       sale=bid.remaining?'<button id="sellA">Sell for cash · '+bid.price+' silver</button>':
         '<button disabled>Market full · Try tomorrow</button>'
     }
   }
   $('purchase').innerHTML='<div role="status"></div>'+warning+sale
   $('purchase').firstChild.textContent=msg||info
 }
 function details(item){
   const parts=item.parts?.map((v,i)=>slots[item.type][i]+' — '+partName(item.type,i,v)).join(' · ')
   const ratings=item.stats&&!hasMeasurements(item)?'<div class="ratings">'+['Damage','Speed','Handling','Length','Weight','Balance'].map((n,i)=>'<div>'+n+' <b>'+Number((+item.stats[i]).toFixed(2))+'</b></div>').join('')+'</div>':''
   const note=state.shop.metallurgy?.notes[item.treatment]
   const extra=note?.made?'<p>Proof hearth · Learned from #'+note.id+' on day '+note.day+'</p>':''
   return (parts?'<p>'+parts+'</p>':'')+ratings+evidence(item)+extra+comparison(item)+edgeAppraisal(item.results?.grind)
 }
 function reveal(item){
   $('aTop').innerHTML='<h2>Craft complete</h2><strong>Tier '+roman[item.tier-1]+' · '+item.quality+' · #'+item.id+'</strong>'
   $('families').innerHTML=''
   $('drawing')?.remove()
   $('captionA').innerHTML='<small>Added to inventory</small><h2></h2>'
   $('captionA').querySelector('h2').textContent=item.name
   $('catalog').innerHTML='<div class="eyebrow">Workmanship</div>'+details(item)
   $('stores').innerHTML=['hammer','quench','grind'].map(k=>'<div><small>'+k+'</small>'+item.results[k].score+' / 100</div>').join('')
   $('purchase').innerHTML='<div role="status">'+msg+'</div><button id="returnForge">Return to Forge</button><button id="leave">Return to Workshop</button>'
   stage.style.visibility='visible'
   preview(item)
 }
 function render(){
 const user=state,s=user.shop
 $('families').classList.toggle('categoryBar',!stock&&!completed)
 $('families').setAttribute('aria-label',stock?'Inventory options':'Forge categories')
 root.classList.toggle('completed',!!completed)
 root.classList.toggle('inventory',stock)
 root.classList.toggle('crafting',!stock&&!completed)
 if(completed)return reveal(completed)
 if(stock)return inspectStock()
 const reservedPiece=!tools?s.pending[0]:undefined
 if(reservedPiece)t=reservedPiece.type
 const l=level(s),p=plans[t]
 const usable=(slot:number,v:number)=>knows(s,t,slot,v)&&l>=forgeLevel(s,t,grade(v))
 if(!reservedPiece)for(let i=0;i<p.length;i++)if(p[i]&&!usable(i,p[i]))p[i]=0
 const d=design(t,p.map(v=>v||1),sources.get(t))
 const experience=practice(s,t)
 d.energy-=experience
 const extras=Object.keys(s.discovery?.supplies??{}).filter(id=>s.discovery.supplies[id]>0&&suits(t,id))
 if(!extras.includes(additions.get(t)))additions.delete(t)
 const extra=rareMaterial(additions.get(t))
 d.d+=extra?.work??0
 const order=reservedPiece?jobById(state,reservedPiece.commission?.orderId):linked()
 const assignment=(order?'◆ '+orderTitle(order)+' · '+client(order):'Workshop stock')+
   (!tools&&!stock&&!reservedPiece&&s.grounds?.mill?(s.grounds.belt?' · Water hammer × '+s.grounds.belt:
     staffSpare(s)?' · New belt at midnight or fit at Workshop':' · Replace belt at Workshop'):'')
 if(billet(sources.get(t))?.material!==d.mat)sources.delete(t)
 const source=billet(sources.get(t))
 const required=Math.max(d.d,forgeLevel(s,t,d.tier))
 const normal=nominal(l,d.d),minutes=Object.values(stageMinutes(d.tier,!!s.grounds?.belt)).reduce((sum,n)=>sum+n,0)
 const reason=
   s.pending.length?'Open the Forge to resume unfinished work':
   p.includes(0)?'Select '+slots[t].filter((_,i)=>!p[i]).join(', '):
   !inForge()?'Visit Forge to craft':
   !ready(s)?(s.independent?'Reach Smithing 5 to choose a mark':'Make nails and reach Smithing 5'):
   !user.signature?'Choose a mark at the Forge':
   l<required?'Requires Smithing '+required:
   shortBlade(t)&&daggerWait(s,state.travel)?daggerWait(s,state.travel):
   s.stamina<d.energy?'Need '+d.energy+' stamina · Rest at the cot':
   spareStamina(s)<d.energy?'Keep enough stamina for the master’s lessons':
   s.stock[1]<d.charcoal?'Need charcoal':
   source&&!bundles(s,source.id)?'Buy a billet '+(source.id==='wulfhamstead'?'in Wulfhamstead':'at Trade'):
   s.stock[d.mat]<d.bars?'Need '+d.bars+' '+materials[d.mat]+(d.bars===1?' bar':' bars')+
     (source?' with the billet':billets.some(b=>b.material===d.mat&&bundles(s,b.id))?' · Scroll to choose a billet':''):''
 function needs(rows:[string,string|number][]) {
   $('stores').innerHTML=rows.map(([name,text])=>'<div><small>'+name+'</small>'+text+'</div>').join('')
 }
 $('aTop').innerHTML='<button id="leave">← Workshop</button><h2>Forge</h2><b id="forgeSkill">Smithing '+l+'</b>'
 $('families').innerHTML=familyOrder.filter(i=>reservedPiece?.type===i||l>=forgeLevel(s,i,1)).map(i=>'<button data-family="'+i+'" class="'+(!tools&&t===i?'lit':'')+'"><span>'+types[i]+'</span></button>').join('')+
 '<button id="toolsFamily" class="'+(tools?'lit':'')+'"><span>Tools</span></button>'
 root.querySelectorAll('#families button').forEach(b=>b.setAttribute('aria-pressed',String(b.classList.contains('lit'))))
 if(reservedPiece){
   // A paid blank has its own fittings and challenge. Never offer a new
   // draft or show another materials deduction while it owns the bench.
   const {id,parts,plan,stamp,stage:key,challenges}=reservedPiece
   const name=types[t]+' #'+id
   const {minutes,stamina}=challenges[key]
   stage.style.visibility='hidden'
   $('drawing')?.remove()
   $('display').insertAdjacentHTML('beforeend','<div id="drawing">'+image({...sample(t,parts),...stamp,plan,treatment:reservedPiece.treatment},-2)+'</div>')
   $('captionA').innerHTML='<small>Unfinished work</small><h2>'+name+'</h2>'
   $('families').querySelectorAll('[data-family]:not(.lit)').forEach(b=>b.disabled=true)
   needs([['Materials','Reserved'],['Next stage',key],['Stamina',stamina+' / '+s.stamina],['Work time',forecast(s,minutes)]])
   $('catalog').innerHTML='<div class="eyebrow">Materials already reserved</div><p>'+
     parts.map((part,i)=>slots[t][i]+' — '+partName(t,i,part)).join('<br>')+'</p>'+
     '<p>Next stage · '+key+' · '+stamina+' stamina · '+forecast(s,minutes)+'</p>'
   const accent=rareMaterial(reservedPiece.treatment)
   if(accent)$('catalog').insertAdjacentHTML('beforeend','<p>'+accent.name+' · '+accent.use+'</p>')
   assignmentButton()
   const pupil=trainer(s,id)
   $('catalog').insertAdjacentHTML('beforeend','<button id="scrap">Scrap unfinished work</button>')
   $('purchase').innerHTML='<div role="status">'+(pupil?pupil.name+' training · See Staff':canResume()?remainingEnergy(s)+' stamina to finish':'Rest to recover stamina')+'</div>'+
     '<button id="resumePiece" '+(canResume()?'':'disabled')+'>Resume '+key+' · '+name+'</button>'
   return
 }
 if(tools){
 const view=toolView(s,good,1,msg)
 stage.style.visibility='hidden';$('drawing')?.remove()
 $('display').insertAdjacentHTML('beforeend',view.drawing)
 $('captionA').innerHTML='<small>Tools · Batch production</small><h2>'+(good?'Horseshoes':'Nails')+'</h2>'
 const quote=toolQuote(s,good,1)
 needs([['Iron ore',quote.ore+' / '+s.stock[2]],['Fuel','None'],['Stamina',quote.energy+' / '+s.stamina],['Work time',forecast(s,quote.minutes)]])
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
 }else assignmentButton()
 $('purchase').innerHTML=view.purchase
 return
 }
 $('captionA').innerHTML='<small>Tier '+roman[d.tier-1]+' · '+materials[d.mat]+' · '+p.filter(Boolean).length+' / '+p.length+' parts</small><h2>'+types[t]+(p[0]?' · '+partName(t,0,p[0]):'')+'</h2>'
 needs([[materials[d.mat],(source?source.name+' + ':'')+d.bars+' / '+s.stock[d.mat]],
   ['Charcoal',d.charcoal+' / '+s.stock[1]],['Stamina',d.energy+' / '+Math.max(0,spareStamina(s))],['Work time',forecast(s,minutes)]])
 if (s.handForged && state.signature) {
   const sheet=nameOnBench()
   $('forgeSkill').insertAdjacentHTML('beforebegin','<button id="myDrawings" aria-pressed="'+!!sheet+'">'+
     '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6Q8 2 2 4V19Q8 17 12 21Q16 17 22 19V4Q16 2 12 6V21 M5 9L9 10M5 13L9 14M15 10L19 9M15 14L19 13"/></svg>Pattern book</button>')
   if (sheet) {
     const name=document.createElement('strong')
     name.className='drawingTitle';name.textContent='№ '+sheet.no+' · '+sheet.name
     $('captionA').append(name)
   }
 }
 const stats=treatedStats(d.stats,additions.get(t))
 const list=$('catalog'),old=list.scrollTop
 const request=t===0?order?.request:undefined
 // Customer work uses free stock. Never borrow a letter's commission or design.
 const customers=order?[]:state.customers?.buyers.filter(b=>
   b.accepted && b.accepted.terms.need.type===t) ?? []
 const supply=order?undefined:supplyPlan(state)
 const fitting=supply&&supply.type===t?supply.fitting:undefined
 const draft=measuredFamily(t)?fitPlan(t,p,specs.get(t)??preset(t,request?.intent??(t===4?2:0))):undefined
 const row=slots[t]
 const visible=[1,6,2,7,3,8,4,9,5,10].filter(v=>usable(j,v))
 const levels=[...new Set(visible.map(grade))]
 if(!levels.includes(filter))filter=0
 list.innerHTML= (draft?specButton(t,draft,request):'')+
 '<div class="slotbar">'+row.map((n,i)=>'<button data-slot="'+i+'" aria-pressed="'+(j===i)+'" class="'+(j===i?'lit':'')+'">'+n+'<span>'+(partName(t,i,p[i])||'Choose')+'</span></button>').join('')+'</div>'+
 (levels.length>1?'<div class="tierbar">'+[0,...levels].map(i=>'<button data-tier="'+i+'" class="'+(filter===i?'lit':'')+'">'+(i?roman[i-1]:'All')+'</button>').join('')+'</div>':'')+
 '<div class="motifs">'+visible.filter(v=>!filter||grade(v)===filter).map(v=>{
 const q=simple(t);q[j]=v
 const requested=request?.parts[j]===v||(fitting?.slot===j&&fitting.part===v)||customers.some(b=>{
   return requestedParts(b.accepted.terms).some(f=>f.slot===j&&f.part===v)
 })
 return '<button class="'+(p[j]===v?'lit':'')+'" data-pattern="'+v+'" '+(requested?'data-requested ':'')+'aria-label="'+partName(t,j,v)+' '+row[j]+(requested?' requested':'')+'"><i>'+roman[grade(v)-1]+'</i>'+image(sample(t,q),j)+'<span>'+partName(t,j,v)+'</span></button>'}).join('')+'</div>'
 list.innerHTML+=stats?
 '<div class="eyebrow">'+('Smithing '+l+' / Difficulty '+d.d+(experience?' · Practice '+experience+'/4':''))+'<span>'+(l<required?'Locked':'Max · '+ranks[normal])+'</span></div>'+(draft?'':'<div class="ratings">'+['Damage','Speed','Handling','Length','Weight','Balance'].map((n,i)=>'<div>'+n+' <b>'+Number((+stats[i]).toFixed(2))+'</b><div><div style="width:'+Math.min(100,100*stats[i]/[65,75,70,150,4,70][i])+'%"></div></div></div>').join('')+'</div>'):''
 if(billets.some(b=>b.material===d.mat)){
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
 function assignmentButton(){
   if(!order&&(!s.grounds?.mill||stock||tools||reservedPiece))return
   const assigned=document.createElement('p')
   assigned.className='preferred'
   assigned.textContent=assignment
   $('catalog').prepend(assigned)
 }
 if(extras.length){
   const ids=['',...extras]
   list.insertAdjacentHTML('beforeend','<div class="eyebrow">Special materials · optional</div>'+
     '<div class="billets">'+ids.map(id=>'<button data-extra="'+id+'" aria-pressed="'+((additions.get(t)??'')===id)+'">'+
       (id?rareMaterial(id).name+' · '+s.discovery.supplies[id]+' held':'Plain work')+'</button>').join('')+'</div>'+
     (extra?'<p>'+extra.use+' · '+benefit(additions.get(t),t)+' · Spent when you start.</p>':''))
 }
 if(supply && supply.type===t){
   const hint=document.createElement('p')
   hint.className='preferred supplyPlanHint'
   hint.textContent=supply.text+(fitting&&p[fitting.slot]===fitting.part?' selected':'')
   list.prepend(hint)
 }
 for(const buyer of customers){
   const terms=buyer.accepted.terms
   const hint=document.createElement('p')
   hint.className='preferred customerPlan'
   hint.textContent=buyer.name+' · '+requirements(terms)
   const tier=requestTier(terms)
   if(!terms.copy&&d.tier<tier){
     const slot=tierSlot(state,terms,tier)
     if(slot)hint.textContent+=' · Try a Tier '+roman[tier-1]+' '+slot.toLowerCase()
   }
   if(terms.source===fenIron.id)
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
 $('purchase').innerHTML='<div role="status">'+(msg||reason||metal+' · '+d.charcoal+' charcoal · '+d.energy+' stamina')+'</div>'+
 '<button id="makeA" '+(reason?'disabled':'')+'>Forge '+types[t]+' · '+forecast(s,minutes)+'</button>'
 const missing = shortBlade(t) && !reason && nextLesson(s)
 if(missing){
   $('purchase').querySelector('[role=status]').textContent='Before your first blade · Free practice on scrap'
   $('makeA').textContent='Learn · '+lessonName[missing]
 }
 stage.style.visibility='hidden'
 $('drawing')?.remove()
 $('display').insertAdjacentHTML('beforeend','<div id="drawing">'+gradeBar(p.some(Boolean)?d.d:0)+(p.some(Boolean)?image({...sample(t,p),plan:draft,treatment:additions.get(t)},-2):
 '<div class="study">'+emblem('forge')+'<div>Choose a '+row[j].toLowerCase()+' style</div></div>')+'</div>')
 }
 root.addEventListener('click',e=>{
 const b=(e.target as HTMLElement).closest('button')
 if(!b||b.disabled||running||busy||root.hidden||b.closest('section')||b.dataset.act)return
 const a=b.dataset,s=state.shop
 msg=''
 if(b.id==='designSpecs')return
 if(b.id==='myDrawings')return readDrawings()
 if(b.id==='leave'){home();return}
 if(completed){
   if(b.id==='returnForge')open(true)
   return
 }
 if(stock){
   if(a.toolStock!=null)selectedTool=+a.toolStock
   else if(a.stock!=null){idx=+a.stock;selectedTool=undefined}
   else if(b.id==='regrind')return visitWheel(s.items[idx].id)
   else if(b.id==='sellTools'&&selectedTool!=null){
     msg=sellGoods(state,selectedTool,Number($('saleBatches')?.value??1))
     if(!msg)return
     if(!selectedTool&&s.apprentice?.morning==='pay'){
       delete s.apprentice.morning
       s.apprentice.training='tools'
       save();home();return
     }
     tone(740);save()
   }else if(b.id==='sellA'&&s.items[idx]){
     msg=sellStock(state,idx)
     if(!msg)return
     tone(800);save()
   }else return
   reset();render();return
 }
 if(b.id==='scrap')return confirmAction('Discard unfinished work? Materials will be lost.',()=>{scrap();render()})
 if(b.id==='resumePiece'){
   if(inForge()&&canResume())runStage()
   return
 }
 if(b.id==='toolsFamily'){tools=true;stock=false}
 if(a.good!=null){good=+a.good}

 if(b.id==='makeTools'&&!busy&&!b.disabled){
 const q=toolQuote(s,good,1)
 if(!inForge()||!q.make)return
 work(s,q.qty+' '+q.j.name,q.seconds,tone,()=>{
 const assignment=s.apprentice?.training
 msg=produce(s,good,1)
 if(!msg)return
 advanceWork(state,q.minutes)
 save()
 if(level(s)>=5&&!state.signature)return edit(()=>{
   if(s.apprentice?.morning==='pay'||s.apprentice?.training==='fuel')return home()
   open(true,good)
 })
 if(s.apprentice?.morning==='pay'||s.apprentice?.training==='fuel'||assignment==='nails')return home()
 if(assignment==='tools'){
   good=nextTool(s)
   render()
   return
 }
 render()
 });return}
 if(a.family!=null){tools=false;t=+a.family;filter=j=0}
 if(a.slot!=null){j=+a.slot;filter=0}

 if(a.pattern!=null){plans[t][j]=+a.pattern;rememberDesign();const next=plans[t].indexOf(0);if(next>=0){j=next;filter=0}}
 if(a.tier!=null)filter=+a.tier
 if(a.extra!=null){additions.set(t,a.extra);rememberDesign()}
 if(a.source!=null){sources.set(t,a.source);rememberDesign()}
 if(b.id==='makeA'){
   if(!inForge())return
   const missing=shortBlade(t) && nextLesson(s)
   if(missing)return lesson(missing,true)
   const order=linked()
   if(beginWork(s,t,plans[t],state.signature,1,()=>{
     if(order)delete order.draft
     save()
   },order,specs.get(t),sources.get(t),state.travel,additions.get(t),nameOnBench()?.no))runStage()
   return
 }
 if(a.pattern==null&&a.tier==null&&a.source==null&&a.extra==null)$('catalog').scrollTop=0
 if(a.family!=null)reset()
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
     completed=s.items.find(item=>item.id===id)
     msg='+'+(s.xp-xp)+' Smithing XP'
     done()
   },setAside)
 }
 function scrap(){abandon(state.shop,state.shop.pending[0]?.id,save)}
 return {
   openForge:(tool=-1)=>open(true,tool),
   browse:(stockId?:number,tool=-1)=>open(false,tool,stockId),
   exit:home,
   rework(id:number){
     const item=state.shop.items.find(a=>a.id===id)
     if(inForge()&&item)returnToWheel(state,item,note=>{msg=note;save();render()})
   },
   inForge,close,lesson,image:(item,large=false)=>image(item,large?-3:-1,true),scrap,canResume,
   running:()=>running,refresh(){if(!root.hidden&&!$('heat'))render()},
 }
}
