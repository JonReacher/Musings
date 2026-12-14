import {testLabel} from './assessment'
import {treatment} from './heat'
import {stockCount,produce,sellGoods,toolView,goodsIcon,toolQuote} from './toolGoods'
import {partName} from './partNames'
import {nominal,ranks,value,time,gradeBar} from './craft'
import {work,busy} from './shift'
import {types,slots,materials,forgeEnergy,forge,design,fresh,grade,level,ready,take,migrate} from './smithy'
import './atelier.css'
const $=id=>document.getElementById(id) as any
const roman=['I','II','III','IV','V']
const key='makers-free-forge-1'
const simple=t=>slots[t].map(()=>1)
const sample=(type,parts=simple(type))=>({type,parts,m:16})
function sandbox(){
 const s=fresh()
 s.practice=1;s.end=8;s.xp=2200;s.items=[];s.stock.fill(24)
 s.parts.forEach(set=>set.forEach(row=>row.push(2,3,4,5)))
 return {shop:s,silver:0,signature:{m:3,initials:'RG'}}}
export function resource(i){
 const color=['#a8794b','#424140','#8c6350','#6c6053','#948478','#aaa9a4','#b6c2cb','#fce4b6','#d7ccf5'][i]
 return '<svg viewBox="0 0 60 36" width="47"><g fill="'+color+'">'+(i===0?
 '<path d="M2 20L36 4l19 4v12L20 34 2 31Z"/><path fill="#0006" d="M20 21L55 8v12L20 34Z"/><path stroke="#ffe2b265" d="M10 21L43 6M16 22L51 8"/>':
 i<3?'<path d="M4 26L9 13 24 5 34 9 43 7 57 23 49 31 24 33Z"/><path fill="#fff4" d="M9 13L24 5 34 9 21 21Z"/><path fill="#0007" d="M21 21L34 9 38 24 57 23 49 31 24 33Z"/>':
 '<path d="M4 18L37 5 54 9 58 20 23 33 2 29Z"/><path fill="#0006" d="M4 18L23 22 54 9 58 20 23 33 2 29Z"/><path fill="#fff4" d="M4 18L23 22 23 33 2 29Z"/><path fill="none" stroke="#fff9" d="M4 18L23 22 54 9"/>')+'</g></svg>'}
export function atelier(state,save,preview,photo,home,inspect,tone,reset,lesson,inventory){
 let free
 try{free=JSON.parse(localStorage.getItem(key))}catch{}
 free??=sandbox();free.shop.end=8;free.shop.xp=2200
 const root=$('atelier'),stage=document.querySelector('section'),main=document.querySelector('main')
 let tools=false,good=0,batches=1
 let practiceBonus=0,count=1,demo=false,stock=false,t=0,j=0,idx=0,filter=0,msg='',plans=types.map((_,i)=>simple(i).fill(0))
 const player=()=>demo?free:state
 function persist(){
 if(!demo)return save()
 try{localStorage.setItem(key,JSON.stringify(free))}catch{msg='Session only · storage unavailable'}}
 function close(){
 if(root.hidden)return
 window.scrollTo(0,0);stage.style.visibility="";root.hidden=true;main.prepend(stage);$('parts').hidden=false
 $('bench').classList.add('active');$('free').classList.remove('active')
 document.body.classList.remove('designing')
 }
 const image=(item,slot=-1)=>'<img alt="" src="'+photo(item,slot)+'">'
 function open(test=true,items=false,tool=-1){
 tools=tool>=0;good=tools?tool:0;batches=1
 count=1;{plans=types.map((_,i)=>simple(i).fill(0));t=j=0}
 demo=test;stock=items;idx=filter=0;msg=''
 migrate(player().shop)
 document.exitPointerLock?.()
 $('shop').hidden=true;main.hidden=true;root.hidden=false
 document.body.classList.add('designing');window.scrollTo(0,0)
 $('bench').classList.toggle('active',!demo);$('free').classList.toggle('active',demo)
 $('display').prepend(stage);$('parts').hidden=true
 reset();render()}
 function render(){
 const user=player(),s=user.shop,p=plans[t],d=design(t,p.map(v=>v||1)),l=demo?(tools?220:d.d+practiceBonus):level(s)
 const guided=lesson.active&&!demo
 root.classList.toggle('guided',guided)
 const item=s.items[idx],piece=stock?item:{...sample(t,p),...user.signature}
 const locked=p.some((v,i)=>v&&!s.parts[t][i].includes(grade(v)))
 const normal=nominal(l,d.d),seconds=time(t,d.tier)*count
 const reason=p.includes(0)?'Select '+slots[t].filter((_,i)=>!p[i]).join(', '):!demo&&$('shop').dataset.station!=='3'?'Visit Forge to craft':!ready(s)?'Make nails and reach Smithing 5':!user.signature?'Choose a mark at the Forge':l<d.d?'Requires Smithing '+d.d:locked?'Learn this tier at Smelt':s.stamina<forgeEnergy*count?'Rest to recover stamina':s.stock[1]<count?'Need charcoal':s.stock[d.mat]<2*count?'Need '+2*count+' '+materials[d.mat]:''
 $('aTop').innerHTML='<div><small>'+(demo?'Free Forge · Separate save':guided?'First shift · Training':'River Gate · Career')+'</small><b id="forgeSkill">' + (demo?'Smithing '+l+' · Practice':'Smithing '+l) +'</b><strong>'+user.silver+' silver</strong><span>'+s.stamina+' stamina</span></div><div><button id="blueprint" class="'+(!stock?'lit':'')+'">Design</button><button id="stock" class="'+(stock?'lit':'')+'">'+(guided?'Inventory':'Stock')+' · '+stockCount(s)+'</button><button id="leave">Exit ×</button></div>'
 if(!guided){
 $('families').innerHTML=types.map((n,i)=>'<button data-family="'+i+'" class="'+(!tools&&!stock&&t===i?'lit':'')+'">'+image(sample(i))+'<span>'+n+'</span></button>').join('')
 $('families').innerHTML+='<button id="toolsFamily" class="'+(tools?'lit':'')+'">'+goodsIcon(1)+'<span>Tools</span></button>'
 }else{
 $('blueprint').hidden=true
 $('families').innerHTML='<small>First shift · '+(lesson.stage+1)+' / '+lesson.total+'</small><strong>'+lesson.task[2]+'</strong>'
 }
 if(tools){
 if(guided&&lesson.stage!==2){
 $('stores').replaceChildren()
 $('captionA').innerHTML='<h2>10 nails sold</h2>'
 $('catalog').innerHTML='<p>You earned 3 silver and reached Smithing 5. Return to the workshop and select Choose your mark.</p>'
 $('purchase').innerHTML='<div role="status">'+msg+'</div><button id="toolsDone">Return to the workshop</button>'
 return
 }
 const view=toolView(s,good,batches,demo||$('shop').dataset.station==='3',!demo&&lesson.active,msg)
 stage.style.visibility='hidden';$('drawing')?.remove()
 $('display').insertAdjacentHTML('beforeend',view.drawing)
 $('captionA').innerHTML='<small>Tools · Batch production</small><h2>'+(good?'Horseshoes':'Nails')+'</h2>'
 $('stores').innerHTML=materials.map((n,i)=>'<div title="'+n+'" class="'+(i!==2||!view.ore?'':s.stock[i]<view.ore?'short':'used')+'">'+resource(i)+'<b>'+s.stock[i]+(i===2&&view.ore?' <em>−'+view.ore+'</em>':'')+'</b><span>'+n+'</span></div>').join('')
 $('catalog').innerHTML=view.list
 $('purchase').innerHTML=view.purchase+(demo?'<button id="refill">Replenish practice supplies & stamina</button>':'')
 return
 }
 $('captionA').innerHTML='<small>'+(stock?(item?'In stock · Tier '+roman[item.tier-1]:'Stockroom'):'Design · '+p.filter(Boolean).length+' / '+p.length+' parts')+'</small><h2>'+(stock?item?.name||'Empty rack':types[t]+(p[0]?' · '+partName(t,0,p[0]):''))+'</h2>'
 $('stores').innerHTML=materials.map((n,i)=>{
 const cost=stock?0:i===1?count:i===d.mat?2*count:0
 return '<div title="'+n+'" class="'+(cost?(s.stock[i]<cost?'short':'used'):'')+'">'+resource(i)+'<b>'+s.stock[i]+(cost?' <em>−'+cost+'</em>':'')+'</b><span>'+n+'</span></div>'}).join('')
 const parts=piece?.parts||simple(piece?.type||0)
 const stats=stock?item?.stats:d.stats
 const list=$('catalog'),old=list.scrollTop
 const row=slots[t]
 list.innerHTML=stock?
 (s.shift?.goods.map((qty,k)=>qty?'<button class="batchStock" data-good="'+k+'">'+goodsIcon(k)+qty+(k?' horseshoes':' nails')+' · View in Tools →</button>':'').join('')||'')+
 '<div class="eyebrow">Workshop inventory <span>'+s.items.length+' pieces</span></div>'+
 (s.items.map((a,i)=>'<button class="stockRow '+(i===idx?'lit':'')+'" data-stock="'+i+'">'+image(a)+'<div>'+a.name+'<span>Tier '+roman[a.tier-1]+(a.id?' · № '+a.id+(!demo&&a.parts?' · '+testLabel(a):''):' · Salvage')+'</span></div><b>'+(a.value||5)+' silver</b></button>').join('')||'<p>Your rack is empty. Forge a piece to put it up for sale.</p>'):
 '<div class="eyebrow">Choose a part <span>'+row.length+' parts</span></div><div class="slotbar">'+row.map((n,i)=>'<button data-slot="'+i+'" class="'+(j===i?'lit':'')+'">'+n+'<span>'+(partName(t,i,p[i])||'Choose')+'</span></button>').join('')+'</div>'+
 '<div class="tierbar">'+['All',...roman].map((label,i)=>'<button data-tier="'+i+'" class="'+(filter===i?'lit':'')+'">'+label+'</button>').join('')+'</div>'+
 '<div class="motifs">'+[1,6,2,7,3,8,4,9,5,10].filter(v=>guided?grade(v)===1:!filter||grade(v)===filter).map(v=>{
 const q=simple(t);q[j]=v
 const learnt=s.parts[t][j].includes(grade(v))
 return '<button class="'+(p[j]===v?'lit':'')+'" data-pattern="'+v+'" aria-label="'+partName(t,j,v)+' '+row[j]+(learnt?'':' locked')+'"><i>'+roman[grade(v)-1]+'</i>'+image(sample(t,q),j)+'<span>'+partName(t,j,v)+(learnt?'':' · Locked')+'</span></button>'}).join('')+'</div>'
 list.innerHTML+=(stock&&item?.parts?'<p>'+parts.map((v,i)=>slots[item.type][i]+' — '+partName(item.type,i,v)).join(' · ')+'</p>':'')+(stats?
 '<div class="eyebrow">'+(stock?'Appraisal':'Smithing '+l+' / Difficulty '+d.d)+'<span>'+(stock?item.quality:l<d.d?'Locked':'Max · '+ranks[normal]+' · '+value(t,d.tier,normal)+' silver')+'</span></div><div class="ratings">'+['Damage','Speed','Handling','Length','Weight','Balance'].map((n,i)=>'<div>'+n+' <b>'+Number((+stats[i]).toFixed(2))+'</b><div><div style="width:'+Math.min(100,100*stats[i]/[65,75,70,150,4,70][i])+'%"></div></div></div>').join('')+'</div>':'')
 if(demo&&!stock)list.insertAdjacentHTML('beforeend','<div class="eyebrow">Practice skill · '+l+'</div><div class="tierbar">'+[0,25,50].map(n=>'<button data-bonus="'+n+'" class="'+(n===practiceBonus?'lit':'')+'">'+(n?'+'+n:'Required')+'</button>').join('')+'</div>')
 list.scrollTop=old
 $('purchase').innerHTML='<div role="status">'+(msg||(!stock?(reason||2*count+' '+materials[d.mat]+' · '+count+' charcoal · '+forgeEnergy*count+' stamina · ~'+count*value(t,d.tier,normal)+' silver'):item?'After sale · '+(user.silver+(item.value||5))+' silver':'Choose Design to begin'))+'</div>'+
 (stock?item?'<div class="sale">'+(item.id&&item.type===0&&!demo?'<button id="commission">Commission</button>':'')+'<button id="sellA">Sell · '+(item.value||5)+' silver</button></div>':'<button id="newA">New design</button>':'<div class="quantity">'+[1,2,3,4,5].map(n=>'<button data-count="'+n+'" class="'+(n===count?'lit':'')+'">×'+n+'</button>').join('')+'<button id="makeA" '+(reason?'disabled':'')+'>Forge '+types[t]+' · '+seconds+'s</button></div>')+
 (demo?'<button id="refill">Replenish practice supplies & stamina</button>':'')
 if(guided){
 const left=p.filter(v=>!v).length
 list.querySelectorAll('.tierbar,.ratings').forEach(b=>b.hidden=true)
 if(stock){
 list.innerHTML='<p>Your piece is ready. Choose Commission to inspect it and select a finish.</p>'
 $('sellA')?.remove()
 }else{
 list.insertAdjacentHTML('afterbegin','<p>'+(left?'Select a '+row[j].toLowerCase()+' style below. The next part opens automatically.':'All four parts selected. Choose Forge Sword to begin heat treatment.')+'</p>')
 $('purchase').querySelector('.quantity').replaceWith($('makeA'))
 $('purchase').querySelector('[role]').textContent=left?(4-left)+' of 4 parts selected':'Ready · 2 wrought iron · 1 charcoal'
 }
 }
 stage.style.visibility=stock&&piece?'visible':'hidden'
 $('drawing')?.remove()
 if(stock)preview(piece||sample(t))
 else $('display').insertAdjacentHTML('beforeend','<div id="drawing">'+gradeBar(p.some(Boolean)?d.d:0)+(p.some(Boolean)?image(sample(t,p),-2):'')+'</div>')
 }
 root.addEventListener('click',e=>{
 const b=(e.target as HTMLElement).closest('button')
 if(!b||b.disabled||busy||b.closest('section'))return
 const a=b.dataset,s=player().shop
 msg=''
 if(b.id==='leave'||b.id==='toolsDone'){home();return}
 if(b.id==='stock'&&lesson.active&&!demo){inventory();return}
 if(b.id==='commission'){const item=s.items[idx];close();inspect(item);return}
 if(b.id==='toolsFamily'){tools=true;stock=false;batches=1}
 if(a.good!=null){stock=false;tools=true;good=+a.good;batches=1}
 if(a.batches)batches=+a.batches
 if(b.id==='makeTools'&&!busy&&!b.disabled){
 const q=toolQuote(s,good,batches)
 if(!q.make||(!demo&&$('shop').dataset.station!=='3'))return
 work(s,q.qty+' '+q.j.name,q.seconds,tone,()=>{
 msg=produce(s,good,batches,!demo&&lesson.active);persist();render()
 });return}
 if(b.id==='sellTools'){msg=sellGoods(player(),good,batches);persist();tone(740)}
 if(b.id==='blueprint'||b.id==='newA')stock=false
 if(['blueprint','newA','stock'].includes(b.id)||a.family!=null)tools=false
 if(b.id==='stock'){idx=0;stock=true}
 if(a.family!=null){t=+a.family;filter=j=0;stock=false}
 if(a.slot!=null){j=+a.slot;filter=0}
 if(a.count)count=+a.count
 if(a.bonus!=null)practiceBonus=+a.bonus
 if(a.pattern!=null){plans[t][j]=+a.pattern;const next=plans[t].indexOf(0);if(next>=0){j=next;filter=0}}
 if(a.tier!=null)filter=+a.tier
 if(a.stock!=null)idx=+a.stock
 if(b.id==='makeA'){
 if(b.disabled)return
 const d=design(t,plans[t]),seconds=time(t,d.tier)
 const ceiling=nominal(demo?d.d+practiceBonus:level(s),d.d)
 work(s,types[t],seconds*count,tone,release=>{
   reset()
   treatment(stage,count+' × '+types[t],ceiling,tone,result=>{
     const xp=s.xp
     for(let i=0;i<count;i++)forge(s,t,plans[t],player().signature,result.grade,result.factor)
     stock=!!result.factor
     idx=0
     msg=(stock?count+' × '+s.items[0].name+' · '+count*s.items[0].value+' silver':'Materials spent')+' · +'+(s.xp-xp)+' XP'
     persist()
     return msg
   },()=>{
     release()
     if(stock){plans.forEach(p=>p.fill(0));j=filter=0;count=1}
     reset();render();window.scrollTo(0,0)
   },lesson.active&&!demo)
   preview({...sample(t,plans[t]),...player().signature,wear:.65})
 },true);return}
 if(b.id==='sellA'&&s.items[idx]){
 const item=take(s,idx);player().silver+=item.value||5
 msg='Sold '+item.name+' · +'+(item.value||5)+' silver';idx=Math.max(0,Math.min(idx,s.items.length-1));tone(800);persist()}
 if(b.id==='refill'&&demo){s.stock.fill(24);s.stamina=100;msg='Practice supplies restored';persist()}
 if(a.pattern==null&&a.tier==null)$('catalog').scrollTop=0
 if(stock&&['makeA','stock'].includes(b.id)&&window.innerWidth<=800)window.scrollTo(0,0)
 if(a.family!=null||a.stock!=null||['stock','makeA','sellA','blueprint','newA'].includes(b.id))reset()
 render()})
 document.addEventListener('keydown',e=>{
 if(busy||root.hidden||document.querySelector('dialog[open]')||e.repeat||e.ctrlKey||e.altKey||e.metaKey)return
 if(e.key==='Escape')home()
 if(e.key.toLowerCase()==='i'&&!demo){e.preventDefault();inventory()}
 })
 return {open,close,image,refresh(){if(!root.hidden&&!demo&&!$('heat'))render()}}
}
