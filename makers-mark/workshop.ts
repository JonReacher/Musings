import {toolQuote,sellGoods,goodsIcon,stockCount} from './toolGoods'
import {contacts,testLabel} from './assessment'
import {sword,style} from './sword'
import {best,market} from './exhibits'
import {goal,offers,nextVisitor,refreshment,snacks} from './shift'
import {resource} from './atelier'
import {paper} from './broadside'
import {roll,record,lots,tally} from './craft'
import {ledger,queue} from './ledger'
import {busy,work,advance,clock,init,duration} from './shift'
import {firstPerson} from './first'
import {stations} from './training'
import {materials as mat,forgeEnergy,types,perks,level,points,limit,ready,skill,stamina,cost,recipes,refine,smelt,take} from './smithy'
export function workshop(state,s,save,tone,inspect,edit,job,stored,enabled,lesson,endLesson,studio){
const $=id=>document.getElementById(id)
const desk=$('desk'),shop=$('shop'),main=document.querySelector('main')
let tab=-1,notice=''
let expanded=false
const available=()=>!shop.hidden&&!document.querySelector('dialog[open]:not(#working)')
const fp=firstPerson($('world'),open,available,()=>expanded,closeDesk,enabled,sword,style,()=>lesson.active?null:s,save)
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
 desk.querySelectorAll('.action,.primary').forEach(b=>b.hidden=true)
 const done='<small>TRAINING COMPLETE</small><p>You delivered Last Crossing, bought supplies and rested. Your practice balance is '+state.silver+' silver.</p><button class="primary finishLesson">Return to career</button>'
 note.innerHTML=done
 $('advice').innerHTML=done
 document.querySelectorAll('.finishLesson').forEach(b=>b.onclick=endLesson)
 return}
 const [i,id,title,detail]=lesson.task
 const place=i===5?'Inventory':stations[i]
 const heading='<small>FIRST SHIFT · '+(lesson.stage+1)+' / '+lesson.total+'</small><div class="steps" aria-hidden="true">'+Array.from({length:lesson.total},(_,n)=>'<i class="'+(n<lesson.stage?'done':n===lesson.stage?'now':'')+'"></i>').join('')+'</div>'
 const route='<button class="route">'+(i===5?'Open ':'Walk to ')+place+' →</button>'
 note.innerHTML=heading+'<strong>'+title+'</strong>'+route
 $('advice').innerHTML=heading+'<strong>'+title+'</strong>'+(tab===i?'<p>'+detail+'</p>':'')+(tab===i?'':route)
 document.querySelectorAll('.route').forEach(b=>b.onclick=routeLesson)
 // Keep the live menus and their costs, but only spend practice stock on this lesson.
 desk.querySelectorAll('.action,.primary,select,.row button').forEach(b=>{
 if(b.id!==id&&!b.closest('.deskNav')&&!b.id.startsWith('visit')){b.disabled=true;b.hidden=true}})
 if(tab===i)desk.querySelector('#'+id)?.classList.add('target')
}
const buttons=new Map()
function action(text,fn,ok=true,id='',cls='action'){
 const key='act'+buttons.size;buttons.set(key,fn)
 return `<button data-act="${key}" ${id?'id="'+id+'"':''} class="${cls}" ${ok?'':'disabled'}>${text}</button>`}
const link=(text,fn,id='')=>action(text,fn,true,id,'link')
let batch=1
function open(i=-1){
 batch=1
 fp.pause();expanded=true;shop.classList.add('reading')
 tab=i;notice='';render();desk.scrollTop=0}
function commit(msg){
 if(!msg)return
 notice=msg;save();tone(330+level(s)*2);render();desk.scrollTop=0}
function bag(){
 return '<hr><small>SUPPLIES</small><div class="bag">'+mat.map((m,i)=>`<span><b>${s.stock[i]}</b> ${m}<div class="by">${tally(lots(s)[i])}</div></span>`).join('')+'</div>'}
function next(){
 if(s.stamina<10)return [4,'Rest at the cot to recover stamina.']
 if(!s.stock[1])return s.stock[0]>=2?[0,'Refine hardwood into charcoal.']:[2,'Collect hardwood from the trading counter.']
 if(!s.practice&&!s.stock[2])return [2,'Collect ore at the counter for your practice batch.']
 if(!s.practice)return [3,'Choose Forge → Tools and make a batch of nails. Press I to sell them.']
 if(!ready(s)||s.stock[4]<2){
 if(s.items.length)return [1,'Smelt a spare weapon for metal and designs.']
 if(!s.stock[2]&&s.stock[3]<2)return [2,'Collect iron ore at the counter.']
 return [0,'Refine ore and crude iron for more practice.']}
 if(level(s)<10)return [0,'Refine supplies to reach Smithing 10 for your first dagger.']
 return s.stamina<forgeEnergy?[4,'Rest before starting a new piece.']:[3,'Visit the forge. Your highest available family depends on Smithing.']}
function guide(){
 const [i,text]=next()
 return '<p>'+text+'</p>'+action('Walk to '+stations[i]+' →',()=>go(i),true,'next')}
function landing(){
 const j=job()
 return (lesson.active?'':'<div class="milestone">'+goal(s)+'<br>Renown '+s.shift.rep+' · '+nextVisitor(s)+'</div>'+action(level(s)<30&&!offers(s).length?'Visitors arrive at Smithing 30':'Village orders · '+offers(s).length,()=>open(8),true,'orders')+action('Production & staff',()=>open(7),true,'staff'))+(lesson.active?'':'<div class="two">'+action('Guild poster',()=>go(5),true,'visitPoster')+action('Market rates',()=>go(6),true,'visitMarket')+action('Coffee & food',()=>go(7),true,'visitFood')+action('Display',()=>go(8),true,'visitDisplay')+'</div>'+action('Yard · Straw knight',()=>go(9),true,'visitKnight'))+'<small>RIVER GATE · DAY '+s.day+'</small><h1>The smithy</h1>'+
 (j.locked?'<p>Next patron at '+j.required+' renown</p>':ready(s)?'<p>Commission · '+j.title+'</p><div class="by">'+j.client+' awaits a sword · Smithing 100.</div>':'<p>Earn your place at the anvil before taking a commission.</p><div class="by">'+(s.practice?'✓':'◇')+' Make nails &nbsp; · &nbsp; '+Math.min(5,level(s))+' / 5 Smithing</div>')+
 (lesson.active?'':'<hr><small>NEXT STEP</small>'+guide())+('<hr><small>WALK TO</small><div class="two">'+stations.map((n,i)=>action(n,()=>go(i),true,'visit'+i)).join('')+'</div>')+bag()}
function worker(){return '<div class="by">Smithing '+level(s)+' · '+s.stamina+' stamina</div>'}
const run=(label,n,fn)=>work(s,label,n,tone,fn)
const book=ledger(state,action,commit,open,run,()=>go(3))
function welcomeVisitor(){
 if(!available()||busy||lesson.active||level(s)<30||document.hidden)return
 const x=s.shift
 const person=offers(s).find(o=>!o.due&&!o.seen)
 if(!person||x.visitDay===s.day)return
 fp.pause()
 const dialog=document.createElement('dialog')
 dialog.id='visitor'
 const handlers={}
 const choice=(label,fn,ok,id)=>{handlers[id]=fn;return '<button id="'+id+'" class="'+(id.startsWith('accept')?'primary':'sub')+'">'+label+'</button>'}
 dialog.innerHTML='<small>A VISITOR AT THE SMITHY</small><br>'+book.orders(person,choice)+'<button id="later" class="sub">Review later in the journal</button>'
 document.body.append(dialog)
 dialog.onclose=()=>dialog.remove()
 dialog.onclick=e=>{
 const id=e.target.id
 if(id==='later'||handlers[id]){
 dialog.close();dialog.remove()
 if(handlers[id]){open(8);handlers[id]()}
 }}
 dialog.showModal()
 person.seen=true;x.visitDay=s.day;save();tone(580)
}
function refreshments(){
 return '<p>One serving of each per day. Stamina stops at 100.</p>'+snacks.map((f,i)=>{
 const taken=s.shift.meals?.[i]===s.day
 return action(f.name+' · '+f.price+' silver<div class="by">'+(taken?'Back tomorrow':'+'+f.gain+' stamina')+'</div>',()=>commit(refreshment(state,i)),!taken&&s.stamina<100&&state.silver>=f.price,'meal'+i)
 }).join('')+action('Return to work',closeDesk)
}
function exhibit(){
 return [false,true].map(small=>'<small>'+(small?'Dagger table':'Wall rack')+'</small>'+(best(s.items,small).map(a=>'<p class="stockLine">'+studio.image(a)+a.name+' · #'+a.id+' · '+a.value+' silver</p>').join('')||'<p>Space for five pieces.</p>')).join('<hr>')+action('Inspect stock',()=>studio.open(false,true))
}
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
 if(!state.loading)welcomeVisitor()
 if(state.loading||document.querySelector('#working .dawn')||document.hidden||((busy!==s)&&!x.queue.length))return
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
function batches(){
 return lesson.active?'':'<small>Batch size</small><div class="row">'+Array.from({length:10},(_,i)=>action((batch===i+1?'◆':'')+(i+1),()=>{batch=i+1;render()},true,'batch'+(i+1),'link')).join('')+'</div>'
}
function refinery(){
 return worker()+batches()+recipes(s).map(([[a,n],[b,k],min],i)=>{
 const energy=cost(s,10)*batch,seconds=duration(s,!i?2.5:i<4?3.5:5)*batch
 const ok=skill(s)>=min&&s.stock[a]>=n*batch&&(!i||s.stock[1]>=batch)&&stamina(s)>=energy
 return action(n*batch+' '+mat[a]+' → '+k*batch+' '+mat[b]+(i===7?' + '+batch+' crude iron':'')+'<div class="by">'+(skill(s)<min?'Requires Smithing '+min:(i?batch+' charcoal · ':'')+energy+' stamina · '+seconds.toFixed(1)+'s')+'</div>',()=>run('Refining '+mat[b],seconds,()=>{
 const results=[],xp=s.xp
 for(let m=0;m<batch;m++){
 const q=roll(level(s),min).q
 if(!refine(s,i))break
 record(s,b,k,q);if(i===7)record(s,3,1,q);results.push(q)}
 commit(tally(results)+' · +'+(s.xp-xp)+' XP · '+k*results.length+' '+mat[b])
 }),ok,'ref'+i)
 }).join('')+bag()}
function smelter(){
 return worker()+batches()+(lesson.active?'':'<p>Choose the first piece. The batch consumes the listed pieces in order.</p>')+
 (s.items.map((a,i)=>{
 const list=s.items.slice(i,i+batch),seconds=list.reduce((v,item)=>v+duration(s,3+item.tier*.55),0),energy=cost(s,16)*batch
 return action(list.map(item=>item.name+(item.id?' #'+item.id:'')).join(' + ')+'<div class="by">'+batch+' charcoal · '+energy+' stamina · '+seconds.toFixed(1)+'s</div>',()=>run('Salvage · '+a.name,seconds,()=>{
 const grades=[],notes=[]
 for(const item of list){
 const q=roll(level(s),item.tier*5).q
 const msg=smelt(s,i);if(!msg)break
 grades.push(q);notes.push(msg);record(s,item.id?3+item.tier:Math.max(4,item.tier+2),2,q)}
 commit(tally(grades)+' · '+notes.join(' / '))
 }),list.length===batch&&s.stock[1]>=batch&&stamina(s)>=energy,'smelt'+i)}).join('')||'<p>No salvage. Visit Trade.</p>')+bag()}
function quote(cost){
 const n=state.silver-cost
 return n<0?(-n)+' silver short':n+' silver left'}
function trade(){
 return (!lesson.active&&!s.shift.tools?action('Improve bench · 45 silver · 10% faster routine work',()=>{state.silver-=45;s.shift.tools=true;commit('Bench improved')},state.silver>=45):'')+(lesson.active?'':action('Sell from stock →',()=>studio.open(false,true),true,'tradeStudio'))+action('Collect salvage · Free daily',()=>{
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
 if(lesson.active&&state.signature)return action('Open the forge · choose four parts',()=>studio.open(false),true,'craft','primary')
 const gallery=lesson.active?'':action('Open forge →',()=>studio.open(false),true,'forgeStudio','primary')
 const practice=action('Tools · Nails & horseshoes',()=>studio.open(false,false,0),true,'openTools')+(lesson.active?'':action('Production & staff',()=>open(7)))
 if(lesson.active&&lesson.stage===2)return practice
 if(!ready(s))return gallery+practice+'<p>Make nails and reach Smithing 5 to sign your mark. First dagger at 10.</p>'+bag()
 return (!state.signature?action('Choose your mark',edit,true,'stamp','primary'):'')+gallery+practice+bag()}
function rest(){
 if(!lesson.active)return book.bed()
 return '<p>Sleep until morning. Restore both workers to 100 stamina and refresh salvage.</p>'+action('Rest until day '+(s.day+1),()=>run('Until morning',3,()=>{s.day++;s.shift.minute=420;s.stamina=s.energy=100;commit('A new day · Stamina restored')}),true,'sleep','primary')+bag()}
function goods(){
 return s.shift.goods.map((stock,i)=>{
 if(!stock)return ''
 const {j,qty,sale,order}=toolQuote(s,i,1)
 const sell=action('Sell '+qty+' '+j.name.toLowerCase()+' · '+sale+' silver',
   ()=>commit(sellGoods(state,i,1)),!!sale,'sellBatch'+i)
 return '<div class="batchStock">'+goodsIcon(i)+'<div><b>'+stock+' '+j.name.toLowerCase()+'</b><div class="by">'+tally(lots(s)[9+i])+'</div></div></div>'+
   (order?'<p>'+order+'</p>':'')+sell
 }).join('')
}
function pack(){
 return goods()+(lesson.active?'':action('Manage batches & staff →',()=>open(7)))+ (lesson.active?'':action('Browse stock in 3D →',()=>studio.open(false,true),true,'stockStudio','primary'))+(s.items.map((a,i)=>'<p class="stockLine">'+(lesson.active?'':studio.image(a))+a.name+' · Tier '+a.tier+(a.id&&a.parts&&!lesson.active?' · #'+a.id+' <b class="testStatus">'+testLabel(a)+'</b>':'')+(a.id===s.equipped?' · Equipped':'')+'</p><div class="row">'+
 (a.id&&a.parts&&!lesson.active?link(contacts(a)===3?'Practice':contacts(a)?'Continue test':'Test',()=>fp.go(9,a.id),'testPiece'+a.id):'')+
 (a.id&&!a.type?link('Inspect',()=>inspect(a),'inspect'+i):'')+
 (a.id?link(a.id===s.equipped?'Unequip':'Equip',()=>{s.equipped=s.equipped===a.id?null:a.id;commit('Loadout updated')}):'')+
 link('Sell · '+(a.value||5),()=>{take(s,i);state.silver+=a.value||5;commit('Sold '+a.name)},'sell'+i)+link('Smelt →',()=>go(1))+'</div><hr>').join('')||'<p>No pieces on the rack.</p>')+bag()}
function training(){
 return '<p>'+goal(s)+'</p>'+'<p>Endurance '+s.end+' · +'+(s.end*10)+'% XP<br>Learning limit '+limit(s)+' · '+s.xp+' XP</p>'+
 action('Raise Endurance · '+points(s)+' points',()=>{s.end++;commit('Learning limit raised')},points(s)>0,'raise')+
 '<div class="by">Earn a point every 15 levels. Nails train to 10, horseshoes to 25. Forged designs train 50 levels past their requirement.</div>'+
 perks.map(([v,n,d])=>'<p>'+(level(s)>=v?'✓ ':'')+v+' · '+n+'</p><div class="by">'+d+'</div>').join('')+
 (s.helper?'<p>Mira · Smithing '+Math.floor(s.helperXP/10)+' · '+s.energy+' stamina</p>':'')}
function render(){
 buttons.clear()
 init(s);hud();if(!shop.hidden)fp.exhibit(s.items)
 shop.dataset.station=String(tab)
 $('meters').innerHTML=link('Smithing '+level(s)+' ›',()=>open(6),'skills')+'<span>Stamina <span class="bar"><div style="width:'+s.stamina+'%"></div></span>'+s.stamina+'</span><span>'+state.silver+' silver</span>'+link('Inventory ('+stockCount(s)+')',()=>open(5),'bag')
 const header='<div id="funds"><b id="balance">'+state.silver+' silver</b><span>'+s.stamina+' stamina</span><span id="deskTime">D'+s.day+' · '+clock(s).slice(0,5)+'</span>'+action('× Close',closeDesk,true,'shut','link')+'</div>'
 const top=tab<0?'':('<small>DAY '+s.day+' · SMITHING '+level(s)+' · '+s.xp+' XP</small><h1>'+[...stations,'Inventory','Perks','Production','Village orders','Guild poster','Market rates','Coffee & food','Finest stock'][tab]+'</h1>')
 const content=tab<0?landing():[refinery,smelter,trade,forgePanel,rest,pack,training,book.staff,book.orders,()=>'<img style="width:100%" src="'+paper+'" alt="Ye Smith’s Calling · A guide to the trade">',()=>'<img style="width:100%" src="'+market+'" alt="Market rates by quality in silver">',refreshments,exhibit][tab]()
 const strip='<div class="resources">'+mat.map((name,i)=>'<span title="'+name+' · '+tally(lots(s)[i])+'">'+resource(i)+s.stock[i]+'</span>').join('')+'</div>'
 $('purse')?.remove()
 shop.insertAdjacentHTML('beforeend','<div id="purse"><div class="milestone">'+(level(s)<30?'Visitors at Smithing 30 · '+level(s)+' / 30':goal(s))+'</div>'+strip+'</div>')
 desk.innerHTML=header+strip+'<div class="scrollDesk"><div class="row deskNav">'+link('Overview',()=>open())+link('Inventory',()=>open(5))+link('Perks',()=>open(6))+(state.signature&&!lesson.active?link('Mark',edit):'')+'</div><hr>'+top+
 (stored()?'':'<p>Session only · Storage unavailable</p>')+(notice?'<div role="status" id="notice">'+notice+'</div>':'')+'<div id="advice" aria-live="polite"></div>'+
 (tab>=0&&tab<=3&&(tab===3?s.stamina:stamina(s))<forgeEnergy?action('Low stamina · Walk to rest',()=>go(4)):'')+content+'</div>'
 document.querySelectorAll('#shop [data-act]').forEach(b=>b.onclick=buttons.get(b.dataset.act))
 teach()
}
function home(reset=false,inventory=false){
 const wasHidden=shop.hidden
 shop.hidden=false;main.hidden=true;notice=''
 closeDesk();fp.set(true)
 if(reset)tab=-1
 if(inventory)open(5)
 else if(wasHidden&&tab>=0&&!(lesson.active&&lesson.stage>=6))open(tab)
 else render()
}
return home
}
