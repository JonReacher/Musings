import {ledger,queue} from './ledger'
import {busy,work,advance,clock,init,duration} from './shift'
import {firstPerson} from './first'
import {stations} from './training'
import {materials as mat,types,slots,patterns,perks,level,points,limit,ready,skill,stamina,cost,recipes,refine,smelt,forge,design,spend,take} from './smithy'
export function workshop(state,s,save,tone,inspect,edit,job,stored,enabled,lesson,endLesson,studio){
const $=id=>document.getElementById(id)
const desk=$('desk'),shop=$('shop'),main=document.querySelector('main')
let tab=-1,t=0,p=[1,1,1,1],notice=''
let expanded=false
const available=()=>!shop.hidden&&!document.querySelector('dialog').open
const fp=firstPerson($('world'),open,available,()=>expanded,closeDesk,enabled)
function go(i){fp.go(i)}
function closeDesk(){expanded=false;shop.classList.remove('reading');fp.pause()}
$('log').onclick=()=>expanded?closeDesk():open()
new MutationObserver(()=>{if(shop.hidden)fp.set(false)}).observe(shop,{attributes:true,attributeFilter:['hidden']})
function routeLesson(){
 if(!lesson.task)return
 const i=lesson.task[0]
 if(i===5)open(5)
 else go(i)}
function teach(){
 const note=$('lesson')
 note.hidden=!lesson.active
 desk.querySelectorAll('.target').forEach(e=>e.classList.remove('target'))
 if(!lesson.active)return
 if(!lesson.task){
 const done='<small>TRAINING COMPLETE</small><p>You delivered Last Crossing, bought supplies and rested. Your practice balance is '+state.silver+' silver.</p><button class="primary finishLesson">Return to career</button>'
 note.innerHTML=done
 $('advice').innerHTML=done
 document.querySelectorAll('.finishLesson').forEach(b=>b.onclick=endLesson)
 return}
 const [i,id,title,detail]=lesson.task
 const place=i===5?'Inventory':stations[i]
 const heading='<small>FIRST SHIFT · '+(lesson.stage+1)+' / '+lesson.total+'</small>'
 const route='<button class="route">'+(i===5?'Open ':'Walk to ')+place+' →</button>'
 note.innerHTML=heading+'<strong>'+title+'</strong>'+route
 $('advice').innerHTML=heading+'<p>'+(tab===i?detail:'Next, '+title.toLowerCase()+'.')+'</p>'+(tab===i?'':route)
 document.querySelectorAll('.route').forEach(b=>b.onclick=routeLesson)
 // Keep the live menus and their costs, but only spend practice stock on this lesson.
 desk.querySelectorAll('.action,.primary,select,.row button').forEach(b=>{
 if(b.id!==id&&!b.closest('.deskNav')&&!b.id.startsWith('visit'))b.disabled=true})
 if(tab===i&&$(id)){
 $(id).classList.add('target')
 if((id==='stamp'||id==='craft')&&$('designInfo'))$('designInfo').open=false
 }
}
const buttons=new Map()
function action(text,fn,ok=true,id='',cls='action'){
 const key='act'+buttons.size;buttons.set(key,fn)
 return `<button data-act="${key}" ${id?'id="'+id+'"':''} class="${cls}" ${ok?'':'disabled'}>${text}</button>`}
const link=(text,fn,id='')=>action(text,fn,true,id,'link')
function open(i=-1){
 fp.pause();expanded=true;shop.classList.add('reading')
 tab=i;notice='';render();desk.scrollTop=0}
function commit(msg){
 if(!msg)return
 notice=msg;save();tone(330+level(s)*2);render();desk.scrollTop=0}
function bag(){
 return '<hr><small>SUPPLIES</small><div class="bag">'+mat.map((m,i)=>`<span><b>${s.stock[i]}</b> ${m}</span>`).join('')+'</div>'}
function next(){
 if(s.stamina<10)return [4,'Rest at the cot to recover stamina.']
 if(!s.stock[1])return s.stock[0]>=2?[0,'Refine hardwood into charcoal.']:[2,'Collect hardwood from the trading counter.']
 if(!s.practice&&!s.stock[2])return [2,'Collect ore at the counter for your practice batch.']
 if(!s.practice)return [3,'Make a batch of nails at the anvil.']
 if(!ready(s)||s.stock[4]<2){
 if(s.items.length)return [1,'Smelt a spare weapon for metal and designs.']
 if(!s.stock[2]&&s.stock[3]<2)return [2,'Collect iron ore at the counter.']
 return [0,'Refine ore and crude iron for more practice.']}
 return s.stamina<30?[4,'Rest before starting a new piece.']:[3,'Forge at the anvil. Your designs are available.']}
function guide(){
 const [i,text]=next()
 return '<p>'+text+'</p>'+action('Walk to '+stations[i]+' →',()=>go(i),true,'next')}
function landing(){
 const j=job()
 return (lesson.active?'':action('Village orders · '+s.shift.orders.length,()=>open(8),true,'orders')+action('Production & staff',()=>open(7),true,'staff'))+'<small>RIVER GATE · DAY '+s.day+'</small><h1>The smithy</h1>'+
 (ready(s)?'<p>Commission · '+j.title+'</p><div class="by">'+j.client+' awaits a sword.</div>':'<p>Earn your place at the anvil before taking a commission.</p><div class="by">'+(s.practice?'✓':'◇')+' Make nails &nbsp; · &nbsp; '+Math.min(5,level(s))+' / 5 Smithing</div>')+
 '<hr><small>NEXT STEP</small>'+guide()+('<hr><small>WALK TO</small><div class="two">'+stations.map((n,i)=>action(n,()=>go(i),true,'visit'+i)).join('')+'</div>')+bag()}
function worker(){return '<div class="by">Smithing '+level(s)+' · '+s.stamina+' stamina</div>'}
const run=(label,n,fn)=>work(s,label,n,tone,fn)
const book=ledger(state,action,commit,open,run)
let last=performance.now(),checkpoint=0
function hud(){
 $('log').textContent='Day '+s.day+' · '+clock(s)+' · Journal'
 $('world').style.filter='brightness('+(s.shift.minute<360||s.shift.minute>=1260?.57:s.shift.minute>=1020?.8:1)+')'
 if($('deskTime'))$('deskTime').textContent='D'+s.day+' · '+clock(s).slice(0,5)
 if($('queue'))$('queue').textContent=queue(s)
}
setInterval(()=>{
 const now=performance.now(),dt=(now-last)/1000;last=now
 const x=init(s)
 if(state.loading||document.hidden||((busy!==s)&&!x.queue.length))return
 const count=x.queue.length,day=s.day
 advance(state,dt)
 if(day!==s.day||count!==x.queue.length||now-checkpoint>1000){
 checkpoint=now;save()
 if(shop.hidden&&(day!==s.day||count!==x.queue.length))studio.refresh()
 if(!shop.hidden&&(day!==s.day||count!==x.queue.length)){
 const scroll=desk.querySelector('.scrollDesk')?.scrollTop||0
 render();desk.querySelector('.scrollDesk').scrollTop=scroll
 }
 }
 hud()
},200)
window.addEventListener('pagehide',()=>{if(!state.loading&&s.shift?.queue.length)save()})
function refinery(){
 return worker()+(!lesson.active&&s.stock[1]&&!ready(s)?'<div class="by bonus">Next · Smelt a spare weapon for metal and XP.</div>':'')+recipes(s).map(([[a,n],[b,k],min],i)=>{
 const ok=skill(s)>=min&&s.stock[a]>=n&&(!i||s.stock[1])&&stamina(s)>=cost(s,10)
 return action(n+' '+mat[a]+' → '+k+' '+mat[b]+(i===7?' + crude iron':'')+'<div class="by">'+'In stock '+s.stock[a]+' · '+(skill(s)<min?'Requires Smithing '+min:(i?'1 charcoal · ':'')+cost(s,10)+' stamina')+'</div>',()=>run('Refining '+mat[b],duration(s,!i?2.5:i<4?3.5:5),()=>commit(refine(s,i))),ok,'ref'+i)
 }).join('')+bag()}
function smelter(){
 return worker()+(!lesson.active&&level(s)>=3&&!s.practice?'<div class="by bonus">Next · Walk to Forge and make nails.</div>':'')+'<p>Charcoal in stock · '+s.stock[1]+'<br>Recover metal for 1 charcoal and '+cost(s,16)+' stamina. Tier II or higher teaches a new design of that type while any remain.</p>'+
 (s.items.map((a,i)=>action(a.name+' · Tier '+a.tier+' → 2 '+mat[a.id?3+a.tier:Math.max(4,a.tier+2)],()=>run('Salvage · '+a.name,duration(s,3+a.tier*.55),()=>commit(smelt(s,i))),s.stock[1]&&stamina(s)>=cost(s,16),'smelt'+i)).join('')||'<p>No weapons. Look for salvage at Trade.</p>')+bag()}
function quote(cost){
 const n=state.silver-cost
 return n<0?(-n)+' silver short':n+' silver left'}
function trade(){
 return (!lesson.active&&!s.shift.tools?action('Improve bench · 45 silver · 10% faster',()=>{state.silver-=45;s.shift.tools=true;commit('Bench improved')},state.silver>=45):'')+(lesson.active?'':action('Sell from stock →',()=>studio.open(false,true),true,'tradeStudio'))+action('Collect salvage · Free daily',()=>{
 const type=(s.day-1)%types.length,tier=Math.min(5,2+Math.floor(level(s)/20))
 s.items.push({type,tier,name:'Salvaged '+types[type]});s.stock[0]+=4;s.stock[2]+=2;s.lootDay=s.day
 commit('+4 hardwood · +2 ore · '+types[type])},s.lootDay!==s.day,'loot')+
 [0,2,1].map(i=>{
 const price=[3,5,4][i]
 return action('Buy 4 '+mat[i]+' · '+price+' silver<div class="by">'+s.stock[i]+' in stock · '+quote(price)+'</div>',()=>{
 state.silver-=price;if(!lesson.active)advance(state,1);s.stock[i]+=4;commit('Bought 4 '+mat[i]+' · −'+price+' silver')},state.silver>=price,'buy'+i)
 }).join('')+
 (!s.helper?action('Hire Mira · 30 silver<div class="by">'+quote(30)+'</div>',()=>{state.silver-=30;s.helper=true;commit('Mira hired · Open Production to assign work')},state.silver>=30,'hire'):'<p>Mira · '+s.energy+' stamina</p>')+bag()}
function forgePanel(){
 const gallery=lesson.active?'':action('Open 3D forge →',()=>studio.open(false),true,'forgeStudio','primary')
 const practice=(lesson.active?'':action('Batch production & staff',()=>open(7)))+action('Make & sell nails · 1 ore · 12 stamina',()=>run('Nails · 3 silver',duration(s,3),()=>{
 const msg=spend(s,12,18,true);if(!msg)return
 s.practice++;s.stock[2]--;state.silver+=3;commit(msg+' · Sold nails for 3 silver')}),s.stock[2]>0&&s.stamina>=12,'nails')
 if(!ready(s))return gallery+practice+'<p>Forging unlocks after one batch of nails and Smithing 5.</p>'+(next()[0]===3?'':guide())+bag()
 if(!lesson.active&&!state.signature)return action('Choose your mark',edit,true,'stamp','primary')+gallery+practice+bag()
 if(!lesson.active&&state.signature)return gallery+'<p>Choose a family, compare parts and forge directly into your stock.</p>'+practice+bag()
 const d=design(t,p),l=level(s)
 return gallery+'<details id="designInfo" open><summary>Design & ratings</summary><label class="label">Design</label><select id="kind">'+types.map((n,i)=>`<option ${t===i?'selected':''} value="${i}">${n}</option>`).join('')+'</select><div class="two">'+slots[t].map((name,j)=>`<label>${name}<select data-slot="${j}">${s.parts[t][j].map(v=>`<option value="${v}" ${p[j]===v?'selected':''}>${patterns[v-1]} · ${v*10}</option>`).join('')}</select></label>`).join('')+'</div>'+
 '<p>Difficulty '+d.d+' · '+(l<d?'Rough quality':l>=50?'15% fine chance':'5% fine chance')+'</p><div class="bag">'+['Damage','Speed','Handling','Length','Weight','Balance'].map((n,i)=>'<span>'+n+' <b>'+d.stats[i]+'</b></span>').join('')+'</div>'+
 '</details><p>2 '+mat[d.mat]+' ('+s.stock[d.mat]+') · 1 charcoal ('+s.stock[1]+') · 30 stamina</p>'+
 (!state.signature?action('Choose your mark',edit,true,'stamp','primary'):action('Forge '+types[t],()=>run(types[t],duration(s,5),()=>{
 const msg=forge(s,t,p,state.signature);if(!msg)return
 commit(msg+' · '+s.items[0].name);if(!t)inspect(s.items[0]);else{tab=5;render();desk.scrollTop=0}
 }),s.stamina>=30&&s.stock[1]&&s.stock[d.mat]>=2,'craft','primary'))+
 (s.stock[d.mat]<2||!s.stock[1]?'<p>Visit Refine or Smelt for supplies.</p>':'')+
 '<hr>'+practice}
function rest(){
 if(!lesson.active)return book.bed()
 return '<p>Sleep until morning. Restore both workers to 100 stamina and refresh salvage.</p>'+action('Rest until day '+(s.day+1),()=>{s.day++;s.stamina=s.energy=100;commit('A new day · Stamina restored')},true,'sleep','primary')+bag()}
function pack(){
 return (lesson.active?'':action(s.shift.goods[0]+' nails · '+s.shift.goods[1]+' horseshoes →',()=>open(7)))+ (lesson.active?'':action('Browse stock in 3D →',()=>studio.open(false,true),true,'stockStudio','primary'))+(s.items.map((a,i)=>'<p class="stockLine">'+(lesson.active?'':studio.image(a))+a.name+' · Tier '+a.tier+(a.id===s.equipped?' · Equipped':'')+'</p><div class="row">'+
 (a.id&&!a.type?link('Inspect',()=>inspect(a),'inspect'+i):'')+
 (a.id?link(a.id===s.equipped?'Unequip':'Equip',()=>{s.equipped=s.equipped===a.id?null:a.id;commit('Loadout updated')}):'')+
 link('Sell · '+(a.value||5),()=>{take(s,i);state.silver+=a.value||5;commit('Sold '+a.name)},'sell'+i)+link('Smelt →',()=>go(1))+'</div><hr>').join('')||'<p>No weapons in stock.</p>')+bag()}
function training(){
 return '<p>Endurance '+s.end+' · +'+(s.end*10)+'% XP<br>Learning limit '+limit(s)+' · '+s.xp+' XP</p>'+
 action('Raise Endurance · '+points(s)+' points',()=>{s.end++;commit('Learning limit raised')},points(s)>0,'raise')+
 '<div class="by">Earn a point every 15 levels. Perks unlock automatically.</div>'+
 perks.map(([v,n,d])=>'<p>'+(level(s)>=v?'✓ ':'')+v+' · '+n+'</p><div class="by">'+d+'</div>').join('')+
 (s.helper?'<p>Mira · Smithing '+Math.floor(s.helperXP/10)+' · '+s.energy+' stamina</p>':'')}
function render(){
 buttons.clear()
 init(s);hud()
 shop.dataset.station=String(tab)
 $('meters').innerHTML=link('Smithing '+level(s)+' ›',()=>open(6),'skills')+'<span>Stamina <span class="bar"><div style="width:'+s.stamina+'%"></div></span>'+s.stamina+'</span><span>'+state.silver+' silver</span>'+link('Inventory ('+s.items.length+')',()=>open(5),'bag')
 const header='<div id="funds"><b id="balance">'+state.silver+' silver</b><span>'+s.stamina+' stamina</span><span id="deskTime">D'+s.day+' · '+clock(s).slice(0,5)+'</span>'+action('× Close',closeDesk,true,'shut','link')+'</div>'
 const top=tab<0?'':('<small>DAY '+s.day+' · SMITHING '+level(s)+' · '+s.xp+' XP</small><h1>'+[...stations,'Inventory','Perks','Production','Village orders'][tab]+'</h1>')
 const content=tab<0?landing():[refinery,smelter,trade,forgePanel,rest,pack,training,book.staff,book.orders][tab]()
 desk.innerHTML=header+'<div class="scrollDesk"><div class="row deskNav">'+link('Overview',()=>open())+link('Inventory',()=>open(5))+link('Perks',()=>open(6))+(state.signature&&!lesson.active?link('Mark',edit):'')+'</div><hr>'+top+
 (stored()?'':'<p>Session only · Storage unavailable</p>')+(notice?'<div role="status" id="notice">'+notice+'</div>':'')+'<div id="advice"></div>'+
 (tab>=0&&tab<=3&&(tab===3?s.stamina:stamina(s))<30?action('Low stamina · Walk to rest',()=>go(4)):'')+content+'</div>'
 document.querySelectorAll('#shop [data-act]').forEach(b=>b.onclick=buttons.get(b.dataset.act))
 if($('kind'))$('kind').onchange=e=>{t=+e.target.value;p=slots[t].map(()=>1);render()}
 desk.querySelectorAll('[data-slot]').forEach(b=>b.onchange=()=>{p[+b.dataset.slot]=+b.value;render()})
 teach()
}
function home(reset=false){
 const wasHidden=shop.hidden
 shop.hidden=false;main.hidden=true;notice=''
 closeDesk();fp.set(true)
 if(reset){tab=-1;t=0;p=[1,1,1,1]}
 if(wasHidden&&tab>=0&&!(lesson.active&&lesson.stage>=6))open(tab)
 else render()
}
return home
}
