import {estateDisplay} from './estate-display'
import {houseBook} from './house-book'
import {accessHouse,notice as houseNotice,readyHouse} from './estates'
import type {Kingdom} from './atlas/roads'
import {staffNotice} from './guild-staff'
import {echoBook,echoLabel} from './echo-book'
import {newsCount} from './echo-stories'
import {proofHearth} from './metallurgy-book'
import {commerceNotice} from './commerce'
import {partName} from './partNames'
import {exchangeBook} from './exchange-book'
import {incoming} from './commission-notices'
import {fenRoute,seasonNews} from './season-news'
import {embargo,metalChange,seasonName} from './seasons'
import {masterControl} from './specialist-book'
import {salvageQuote} from "./salvage"
import {refinery,furnaceFrame,smelting} from './furnace'
import {refiningQuote} from './refining'
import { benchPrice, post } from './cashbook'
import { firstWeapon, guidedLesson, learning, daggerWait, nextLesson, nextTool, trainingStep, type Lesson } from './apprenticeship'
import {firstMorning,aside,apprenticeTask,supplyTrip,lessonLinks,benchGuide,bladeLessonsReady,lessonName,workshopTask} from './apprentice-ui'
import {stages} from './workpiece'
import { goodsIcon, inventoryCount, promisedTools, toolStock } from './toolGoods'
import {marketBook} from './market-book'
import {setBook} from './set-book'
import {reserved} from './sets'
import {successionPage, type Selection} from './succession-ui'
import {accountBook} from './account-book'
import {billets,bundles,fenIron} from './billets'
import { acceptCommission, forgeJob, offers as briefs, evaluatePatron } from './career'
import {commissionBoard, title, client} from './commission-board'
import {customerNote} from './customer-book'
import {buyerPortrait,loadBuyerPortraits} from './buyer-portraits'
import {journeyState} from './atlas/roads'
import {consignmentBook,stallNote} from './consignment-book'
import {stalls,stallLimit,repairs,merchantSales} from './consignment'
import { knifeType, need, shortBlade } from './craft'
import {openMap} from './regional-map'
import {converse,loadPortrait,patronPortrait} from './conversation'
import {stock} from './gifts'
import {wrenVisit,tradeNote} from './contact-ui'
import {dated} from './patrol'
import {patronTerms} from './job-terms'
import { readPatrol } from './patrol-ui'
import {disputedSale} from './incident'
import { incidentLabel } from './incident-ui'
import {contacts,testLabel} from './assessment'
import {sword,style,names} from './sword'
import {best,market} from './exhibits'
import { goal, jobs, offers, refreshment, snacks } from './shift'
import {supplyIcon} from './atelier'
import {supplyShop} from './supply-shop'
import {localStock, supplies, supplyQuantity, forageOffer, forageMinutes} from './supplies'
import {paper} from './broadside'
import {roll,record,lots,tally} from './craft'
import {ledger} from './ledger'
import {payout,redeemFavor,stake} from './venture'
import { assistants, employed, worker as assistantState } from './assistants'
import {buyTransport, horseLoad, stable, stablePrices, wagonLoad} from './trade-trips'
import {assistantRoster} from './assistant-roster'
import {busy,work,localQuote,forage,advanceWork,forecast,clock,init,duration,type LocalGood} from './shift'
import {firstPerson} from './first'
import {emblem,spread} from './journal'
import {fullStanding,smithingXP,standingLimit,weeklyLimit} from './progression'
import {earnedThisWeek,river} from './transactions'
import {recipeBook} from './recipe-book'
import {stations} from './stations'
import type {WorkshopDefinition} from './room'
import {practice} from './identity'
import {identityBook} from './identity-book'
import {materials as mat,forgeCost,types,tiers,perks,level,points,limit,ready,salvageMetal,refiningCosts,canRefine,refine,smelt} from './smithy'

const knifeLevel=need(knifeType,1)
const panelNames: Record<number,string> = {5:'Inventory',6:'Perks',7:'Production',8:'Commissions',13:'Recipe book',14:'Accounts',15:'Professional identity'}
for(const station of stations){
 if(station.panel!==null)panelNames[station.panel]=station.id==='display'?'Finest stock':station.name
}

export function workshop(room:WorkshopDefinition,state,s,save,tone,inspect,edit,job,stored,enabled,studio,notices){
const $=id=>document.getElementById(id)
const desk=$('desk'),shop=$('shop'),main=document.querySelector('main')
let tab=-1,station=-1,notice=''
let expanded=false, buying=false
const available=()=>!shop.inert&&!shop.hidden&&!document.querySelector('dialog[open]:not(#working),#working.dawn')
const fp=firstPerson(room,$('world'),arrived,available,()=>expanded,closeDesk,enabled,sword,style,()=>s,save)
const equipped=(i:number)=>!!room.equipment[stations[i].id]
function go(i){
 if(equipped(i))fp.go(i)
 else open(-2,stations[i].name+' is unavailable in this workshop.')
}
function closeDesk(){
 selected.clear()
 const reading=expanded
 station=tab=-1;expanded=false;desk.replaceChildren();buttons.clear();shop.classList.remove('reading');fp.pause()
 if(reading)queueMicrotask(()=>fp.restoreMouse())
}
let recordPage=0
$('log').onclick=()=>{recordPage=0;expanded?closeDesk():open()}
$('bag').onclick=()=>inventory()
$('bench').onclick=()=>shop.hidden?studio.exit():expanded?closeDesk():open(-2)
$('commissions').onclick=()=>fp.go(2,undefined,commissions)
$('commissions').title='Walk to Trade · Commissions'
$('skills').onclick=()=>open(6)
const visibility=new MutationObserver(()=>{if(shop.hidden)fp.set(false)})
visibility.observe(shop,{attributes:true,attributeFilter:['hidden']})
const buttons=new Map<string,()=>void>()
function action(text,fn,ok=true,id='',cls='action'){
 const key='act'+buttons.size;buttons.set(key,fn)
 return `<button data-act="${key}" ${id?'id="'+id+'"':''} class="${cls}" ${ok?'':'disabled'}>${text}</button>`}
const link=(text,fn,id='')=>action(text,fn,true,id,'link')
// Only first-person arrival grants a station. Cancelling a walk also
// cancels its optional lesson, wheel or commission action.
function study(key:Lesson){fp.go(3,undefined,()=>studio.lesson(key))}
function visitWheel(id:number){
 studio.close()
 home()
 fp.go(3,undefined,()=>studio.rework(id))
}
function inventory(tool?:number){
 fp.pause()
 closeDesk()
 studio.browse(undefined,tool)
}
function enterForge(){
 const selected=forgeJob(state)
 const a=s.apprentice
 const tool=a?.morning==='forge'||a?.training==='nails'?0:
   a?.training==='tools'?nextTool(s):s.pending.length?-1:
   selected?.id<2?selected.id:level(s)<knifeLevel?(next()[2]==='shoes'?1:0):-1
 studio.openForge(tool)
 const guided=guidedLesson(s)
 if(guided)studio.lesson(guided)
}
function arrived(i:number,onArrival?:()=>void){
 if(i===-3)return map()
 if(i===5)return inventory()
 if(i===3){
   fp.pause()
   closeDesk()
   // XP and the signature are durable, including in pre-milestone saves.
   const start=()=>{enterForge();onArrival?.()}
   if(level(s)>=5&&!state.signature)return edit(start)
   return start()
 }
 if(i===2)buying=false
 if(i===0){
   const step=next()[2]
   recipeIndex=step==='ref2'?2:step==='ref1'?1:0
 }
 station=i
 open(i)
 onArrival?.()
}
let succession:Selection|undefined
function open(i=-1,message='',selection?:Selection){
 selected.clear();focusedItem=0
 succession=selection
 $('orderCue')?.remove();fp.pause();expanded=true;shop.classList.add('reading')
 tab=i;notice=message;render();desk.scrollTop=0}
function commit(msg,step=''){
 if(!msg)return
 const lesson=trainingStep(s,step)
 save();tone(330+level(s)*2)
 if(lesson){home();arrive();return}
 notice=msg;render();desk.scrollTop=0
 aside(s,save)
}
function bag(){
 return '<div class="bag">'+mat.map((m,i)=>`<div>${supplyIcon(i)}<div><b>${s.stock[i]}</b> ${m}<div class="by">${tally(lots(s)[i])}</div></div></div>`).join('')+'</div>'+billets.filter(b=>bundles(s,b.id)).map(b=>'<p>'+b.name+' billets · '+bundles(s,b.id)+'</p>').join('')}
function plannedCost(){
 const order=(learning(s)||s.independent)&&!state.active?{type:level(s)<10?knifeType:3}:job()
 const type=order?.type??0
 const tier=Math.max(order?.tier??1,(order?.material??4)-3)
 const cost=forgeCost(type,tier,billets.some(b=>bundles(s,b.id)>0))
 cost.energy-=practice(s,type)
 return cost
}
function next(): [number,string,string?] {
 const task=apprenticeTask(state) ?? workshopTask(s)
 if(task)return task
 if(s.pending?.length)return [3,'Open the Forge to resume your unfinished work. Materials are already paid.']
 if(state.active&&s.items.some(a=>a.id&&!reserved(s,a.id)&&evaluatePatron(job(),a,s.day).accepted))return [8,'Review the finish and deliver at Trade → Commissions.']
 const a=s.apprentice
 const signed=[promisedTools(s,0),promisedTools(s,1)].filter(Boolean)
 const filled=signed.find(o=>o.spare>=0)
 if(filled)return [8,'Deliver '+filled.count+' '+filled.name+' to '+filled.buyer+' in Commissions for '+filled.pay+' silver.']
 if(s.independent){
   const order=!state.active&&signed[0]
   if(order){
     const tool=jobs[order.i], need=order.buyer+' needs '+(-order.spare)+' more '+order.name+'. '
     if(s.stamina<tool.energy)return [4,need+'Recover stamina at Rest.','rest']
     if(s.stock[2]>=tool.ore)return [3,need+'Make them at Forge → Tools, then deliver in Commissions.']
     if(localQuote(state,supplies[0],tool.ore-s.stock[2]).allowed)return [2,need+'Buy iron ore at Trade for the next batch.','ore']
   }
   if(!state.silver&&toolStock(s).some(t=>t.sale&&(promisedTools(s,t.i)?.spare??t.stock)>=t.count))
     return [5,'Compare offers in Commissions before selling spare batches in Inventory.']
   if(ready(s)&&!state.signature)return [3,'Choose your mark and trace it at the Forge.','mark']
   if(level(s)<knifeLevel&&s.stock[2])
     return s.stamina<8?[4,'Sleep to recover stamina.','rest']:[3,'Use Forge → Tools. Nails train to Smithing 10, horseshoes to 25. Knives open at 7. Check Commissions before selling in Inventory.','nails']
   if(level(s)<knifeLevel)return forageOffer(state).allowed?
     [2,'Go foraging for tool supplies.','forage']:[2,'Buy ore for tools or wait for the weekly restock.','ore']
 }
 if(learning(s)&&!state.active&&a.invitation!=null)
   return [8,a.invitation==='shoes'?'Edwin is waiting. Accept or decline his horseshoes in Commissions.':
     a.invitation===0?'Read the offer at Trade. Your five days start when you accept.':'Read the new letter in Commissions. The deadline starts when you accept.']
 if(forageOffer(state).allowed)
   return [2,'Go foraging at Trade for the missing supplies for a short blade.','forage']
 if(learning(s)&&!state.active){
   const shoes=a.edwin==='accepted'
   if(shoes&&(s.stock[2]<2||s.stamina<11)){
     if(s.stamina<11)return [4,'Rest to recover stamina.','rest']
     return [2,'Buy ore at Trade. Four horseshoes take two ore.']
   }
   if(shoes)
     return [3,'Choose Tools → Horseshoes. Two ore make four shoes. Sell from Inventory or save them for Edwin.']
   if(a.first&&!a.sale&&s.items.some(item=>shortBlade(item.type)&&item.id&&!reserved(s,item.id)&&item.quality!=='Rough'))
     return [5,'Sell a marked knife or dagger of Common quality or better from Inventory to get your work seen.']
   const lesson=nextLesson(s)
   if(lesson&&bladeLessonsReady(s))
     return [3,'Open the Forge to practise '+lessonName[lesson].toLowerCase()+' with the master before spending iron.','lesson']
   if(a.sale&&a.second&&level(s)>=12)return [3,'Make for stock, practise a sword or take the day for trade.']
 }
 if(s.stamina<10)return [4,'Sleep at the cot to recover stamina.','rest']
 if(!s.stock[1])return s.stock[0]>=2?[0,'Turn two hardwood into charcoal at Refine.','ref0']:[2,'Buy hardwood or charcoal at Trade.']
 const plan=plannedCost()
 if(plan.mat===4&&s.stock[4]<plan.bars&&s.items.some(a=>!a.id))return s.stamina<16?[4,'Rest before smelting.','rest']:[1,'Smelt a worn weapon for metal and a chance to learn a design.','smelt']
 if(level(s)<knifeLevel&&!s.stock[2])return [2,'Buy iron ore at Trade for nail work.']
 if(!s.independent&&(!s.practice||(level(s)<5&&s.stock[2])))return [3,'Choose Forge → Tools and make nails. Reach Smithing 5 to choose your mark. You can sell nails later in Inventory.','nails']
 if(ready(s)&&!state.signature)return [3,'Choose your mark, then trace the points or use the step button.','mark']
 if(points(s)>0&&level(s)>=limit(s))return [6,'Raise Endurance to keep gaining Smithing XP.']
 if((state.active?.type===0||learning(s)&&s.apprentice.sale&&s.apprentice.second)&&level(s)<12){
   if(s.stock[2]<2)return [2,'Buy ore at Trade for horseshoes.']
   return s.stamina<11?[4,'Rest for horseshoe work.','rest']:[3,'Make horseshoes in Tools to reach Smithing 12.']
 }
 if(level(s)<knifeLevel||(plan.mat===4&&s.stock[4]<plan.bars)){
 if(ready(s)&&level(s)<knifeLevel&&s.stock[2])return [3,'Make nails at Tools to reach Smithing 7 for your first knife.','nails']
 if(s.stock[3]>=2)return [0,'Refine two crude iron into wrought iron.','ref2']
 if(s.stock[2])return [0,'Refine one iron ore into crude iron.','ref1']
 return [2,'Buy ore or a worn dagger at Trade.']}
 if(plan.mat>4&&s.stock[plan.mat]<plan.bars)return [0,'Check the recipe book. You need '+plan.bars+' '+mat[plan.mat]+' for this order.']
 if(s.stamina<plan.energy)return [4,'Rest before starting a piece. You need '+plan.energy+' stamina.','rest']
 if(learning(s)&&!state.active){
   if(daggerWait(s,state.travel))return [3,daggerWait(s,state.travel)]
   return [3,'Choose Knife'+(level(s)>=10?' or Dagger':'')+' and fit a Tier I blade, guard, grip and pommel. Finish two short blades and sell one of Common quality or better.']
 }
 if(s.independent&&!state.active)return [3,'Make a knife'+(level(s)>=10?' or dagger':'')+' for stock, or review offers in Commissions.']
 if(job()?.type===knifeType)return [3,'Choose Knife for the mill. Fit a blade, guard, grip and pommel.']
 return [3,job()?.type===3?'Choose Dagger for Market day. Choose a style for each part.':'Choose four sword parts. After hammering, quench in the gold band and finish grinding.']
}
// Routes walk or open a page. Purchases, work and sleep stay explicit.
function masterCue(){
 if(s.independent||s.apprentice?.training&&!workshopTask(s))return ''
 const task=next()
 const trip=supplyTrip(state,task)
 if(!firstWeapon(s)&&s.apprentice?.morning!=='forge'&&!trip)return ''
 const a=s.apprentice
 const [i,text,step]=task
 const route=trip?map:step==='lesson'?()=>study(nextLesson(s)!):
   i===8?()=>$('commissions').click():i===5?()=>inventory(step==='sellBatch'?0:step==='sellShoes'?1:undefined):i>=5?()=>open(i):()=>go(i)
 const label=trip?'Travel for supplies':
   i===8?'Walk to Trade':(i>=5?'Open ':'Walk to ')+panelNames[i]
 const progress=firstWeapon(s)?'<div class="goalLine">'+(level(s)>=10?'Dagger · Smithing 10 ✓':'Knife · Smithing '+(level(s)>=knifeLevel?knifeLevel+' ✓':level(s)+'/'+knifeLevel))+
   ' · Lessons '+stages.filter(stage=>a[stage]).length+'/3'+
   (a.nellVisit==null?'':a.nellVisit?' · Nell paid ✓':' · Buy from Nell')+
   (s.pending.length?' · Materials paid':' · '+s.stock[4]+' bars · '+s.stock[1]+' charcoal')+'</div>':''
 return '<div class="masterCue" id="trainingCue">'+
   '<img class="masterFace" alt=""><div role="status"><b>Master Blacksmith</b> '+(trip||text)+progress+'</div>'+
   action(label+' →',route,true,'masterRoute','masterRoute')+'</div>'
}
function askMaster(){
 const [i,text,step]=next()
 const trip=supplyTrip(state,[i,text,step])
 if(trip)return converse({
   speaker:'Master Blacksmith',portrait:'master',place:'River Gate · Smithy',heading:'Trading for supplies',
   message:trip,terms:['Take silver. Buy everything you need in one basket per visit.'],
   action:'Travel for supplies',back:'Back to workshop',confirm:map,
 },$('askMaster'))
 if(step==='lesson')return study(nextLesson(s)!)
 const j=job()
 const invitation=!s.independent&&!state.active&&!s.pending?.length&&patronPortrait(j?.index)
 const last=state.archive[0]
 const hammer=last?.results?.hammer
 const knife=stock(state).find(item=>shortBlade(item.type)&&item.parts?.length===4)
 let message='Watch the hammer rise between blows. You’ll soon find the rhythm.'
 if(s.apprentice){
   message=s.pending.length?({
     hammer:'Work from the guard to the point. Watch the band and let the hammer rise between blows.',
     quench:'Watch the colour and quench in gold. Outside the bronze band you’ll lose the piece.',
     grind:'Let the wheel do the cutting. Hold the bevel steady, then lift at fifty.',
   })[s.pending[0].stage]:
     s.apprentice.morning==='forge'?'Ten broad heads for Osric. You’ll find Nails under Tools at my anvil.':
     i===3&&s.apprentice.training==='nails'?'One ore left. Give me ten more nails, then you can put that hammer down.':
     i===3&&s.apprentice.training==='tools'?'The mill’s paid up. Fill the rack now. Ten nails to a batch, four shoes to a horse.':
     step==='mark'?'Put your mark on the pommel. When someone asks who made that blade, it’ll answer for you.':
     step==='ref1'?'Start with the ore and a charcoal. That gives you two lumps of crude iron. We’ll work them once more.':
     step==='ref2'?'One more charcoal and those two lumps will give you two wrought bars. Save a charcoal for the forge.':
     i===0?'Two pieces of hardwood. Let them char slowly. You’ll want fuel for the smelter and another charcoal for the forge.':
     i===1?'Smelt an old weapon with one charcoal. You’ll get two bars back. Mind which one you pick. It won’t be a weapon again.':
     i===2?'The merchant restocks every week. Need more? Take the road to Wulfhamstead and ask Nell for supplies.':
     i===8&&s.apprentice.invitation===0?'Get a deposit. Last time he paid me in flour. I was shaking it out of my apron till Easter.':
     i===8?'Check the order book before you sell from the rack. A promise is worth keeping.':
     i===4?'Leave the fire to me. I’d rather have you back in the morning with all your fingers.':
     step==='sellBatch'?'Those spares on the rack will pay for the iron. Leave the horse his shoes if you can.':
     i===5&&!state.active&&!s.apprentice.sale?'Sell a sound dagger from stock. Your mark goes with it, and so does your name.':
     s.apprentice.edwin==='accepted'?'One horse. Four shoes. He’ll count them, mind.':
     state.active?'You’ve got the order book. Read their words again before you spend the iron.':
     invitation?'There’s a letter for you. Clean hands this time.':
     knife? (knife.results?.grind?.score>=75?'See that line of light along number '+knife.id+'? Right to the point. Your wrist’s learning.':
       'Tip number '+knife.id+' to the light. Where the line breaks, ease off the wheel a little sooner.'):
     s.apprentice.accepted?'The book’s on your side now. I’ll be here if you need me.':
     s.apprentice.sale?'Word gets round. Quicker than you’d think, slower than you’d like.':
     step==='nails'?'Make nails at Tools. Each batch takes one ore. Sell the spares in Inventory and keep two ore for shoes.':
     !daggerWait(s,state.travel)?'Two wrought bars and one charcoal for a knife or dagger. Work each zone twice. Quench in gold, then grind all three sections. Watch which way each one drifts.':
     'Keep some iron by for the shoes. The mill can wait for another batch of nails. The horse can’t.'
 }else if(s.pending?.length){
   const stage=s.pending[0].stage
   if(stage==='quench')message='I lost my first sword watching my master to see if he was watching me. He was. Neither of us was watching the colour of the steel.'
   if(stage==='grind')message='Watch my wrist when the point comes round. See? I’m already lifting.'
 }else if(state.active?.index===0&&state.active.deposit){
   message='You got money out of Osric before you started? Here, sit on my stool. I’ll stand and learn.'
 }else if(invitation==='mara'){
   message='Lady Mara’s here. Wipe your hands before you take that letter. I’ve already put one thumbprint on it.'
 }else if(invitation==='iven'){
   message=last?.title==='Last Crossing'&&hammer?.reasons?.includes('even')
     ?'Straight from end to end. Well, that’s a nuisance. I had a lovely long lecture ready.'
     :'Let Iven finish. Last time I guessed what the watch wanted, I spent a week shortening spear shafts.'
 }else if(s.independent&&!knife){
   message=state.active?'Read their words again before you spend the iron. A man with a deposit in his pocket hears what he wants to hear.':
     level(s)<knifeLevel?'There’s always a loose hinge somewhere in this town. I keep a sack of nails by the door for just that reason.':
     'A good edge will fetch a fair price here. Take a look at the letters before you let it go.'
 }else if(!state.count&&!state.active&&!s.practice){
   message='Osric wants a knife? Get a deposit. Last time he paid me in flour. I was shaking it out of my apron till Easter.'
 }else if(knife){
   message=knife.results?.grind?.score>=75
     ? 'See that line of light along the edge of number '+knife.id+'? All the way to the point. Your wrist’s learning.'
     : 'Hold number '+knife.id+' by its '+partName(knife.type,1,knife.parts[1]).toLowerCase()+' guard. Tip it to the light. That’s how I look for a wobble.'
 }

 converse({
   speaker:'Master Blacksmith',portrait:'master',place:'River Gate · Smithy',message,
   heading:'Next step',terms:[text],action:'Back to workshop',confirm(){}
 },$('askMaster'))
}
function plain(value:unknown){return String(value).replaceAll('&','&amp;').replaceAll('<','&lt;')}
function workshopPage(){
 const guide=link('From ore to sale',()=>benchGuide(state,$('benchGuide')),'benchGuide')
 const help=link('Ask the master',askMaster,'askMaster')
 return spread(['Walk to',landing()],['Workshop',
   '<p>'+next()[1]+'</p>'+guide+help+
   action('Accounts',()=>open(14),true,'accounts')+
   (accessHouse(state)?action('Smithing house<div class="by">'+plain(houseNotice(state)||'Your workshop & land')+'</div>',()=>house(),true,'openHouse'):'')+
   action('Recipe book',()=>open(13),true,'recipeBook')+
   (state.signature?link('Change your mark',()=>edit(),'editMark'):'')+
   lessonLinks(s,action,study)])
}
function news(){
 if(!$('log'))return
 const offer=staffNotice(s)
 $('assistants').title=offer || 'Manage your staff'
 $('assistants').toggleAttribute('data-offer',!!offer)
 const {unread,replies}=newsCount(state)
 if(unread||replies)$('log').dataset.echo=unread?String(Math.min(unread,99)):'!'
 else delete $('log').dataset.echo
}
function echoes(only?:number,done?:()=>void) {
 const from=(document.activeElement as HTMLElement)?.id
 const post=expanded&&station===2&&tab===2&&!shop.hidden
 echoBook({
   state,save,picture:studio.image,
   walk(i,arrive){
     if(shop.hidden)studio.exit()
     if(available())fp.go(i,undefined,arrive)
   },
   done(){
     news()
     if(!shop.hidden&&expanded)render()
     studio.refresh()
     done?.()
     if(from)$(from)?.focus({preventScroll:true})
   }
 },undefined,post,only)
}
function house(town?:Kingdom,hall=false,back?:()=>void){
 const from=(document.activeElement as HTMLElement)?.id
 houseBook({
   state,save,tone,picture:studio.image,
   walk:()=>fp.go(2,undefined,()=>visitForge('Acworth')),
   done(){
     if(!shop.hidden)render()
     studio.refresh()
     if(from)$(from)?.focus({preventScroll:true})
     back?.()
   }
 },town,hall)
}
function visitForge(town:Kingdom,back?:()=>void){house(town,false,back)}
function records(){
 const label=echoLabel(state)
 const dispatch=houseNotice(state)
 const progress=s.apprentice??s.independent
 const sale=progress?.sale
 const receipts=new Map<string,string[]>()
 for(const p of state.archive)if(p.dealId && p.id){
   const list=receipts.get(p.dealId)??[]
   list.push('#'+p.id);receipts.set(p.dealId,list)
 }
 const grouped=new Set<string>()
 const history=[
   ...(state.customers?.buyers??[]).flatMap(b=>b.barter?[{day:b.barter.day,id:b.id,name:b.name,detail:'Exchanged #'+b.barter.weapon.id+' for a drawing'}]:[]),
   ...state.archive.flatMap(p=>{
     const ids=p.dealId && receipts.get(p.dealId)
     if(ids && grouped.has(p.dealId))return []
     if(ids)grouped.add(p.dealId)
     return [{day:p.day,id:p.patronId,name:p.client,detail:(p.title??p.name??'Delivered')+(ids?' · '+ids.join(', '):'')}]
   }),
   ...(s.shift.deliveries??[]).map(o=>({day:o.day,id:o.patronId,name:client(o),detail:title(o)+' · '+o.pay+' silver'})),
   ...(state.setSales??[]).map(p=>({day:p.day,id:p.quote.buyer,name:p.client,detail:p.quote.name})),
   ...(state.customers?.buyers??[]).flatMap(b=>[b.sale,...(b.repeats??[])].filter(Boolean).map(p=>({
     day:p.day,id:b.id,name:b.name,detail:types[p.type]+' #'+p.id+' · '+p.paid+' silver'
   })))
 ].sort((a,b)=>(b.day??0)-(a.day??0))
 const pages=Math.ceil(history.length/20)
 recordPage=Math.min(recordPage,Math.max(0,pages-1))
 const start=recordPage*20
 function turn(step:number) {
   recordPage+=step
   open(-1)
   const button=(id:string)=>document.querySelector<HTMLButtonElement>('#'+id+':enabled')
   const newer=button('logNewer'), older=button('logOlder')
   ;(step>0?older??newer:newer??older)?.focus()
 }
 const paging=pages>1?'<div class="recordPages">'+
   action('← Newer',()=>turn(-1),recordPage>0,'logNewer','link')+
   '<span>'+(recordPage+1)+' / '+pages+'</span>'+
   action('Older →',()=>turn(1),recordPage<pages-1,'logOlder','link')+'</div>':''
 const entries=history.slice(start,start+20).map(p=>'<p>'+buyerPortrait(p.id)+(p.day?'Day '+p.day+' · ':'')+plain(p.name??'Unrecorded')+' · '+plain(p.detail??'Delivered')+'</p>').join('')
 const warning=disputedSale(state)?'<p>'+plain(incidentLabel(state.incident))+' · See Collection</p>':''
 return spread(['My career','<div class="records">'+(label?action(label,()=>echoes(),true,'readEchoes'):'')+
   (dispatch&&accessHouse(state)?action('Smithing house · '+plain(dispatch),()=>house(),true,'houseNews'):'')+
   '<p>Day '+s.day+' · '+seasonName(s.day)+' · River Gate</p>'+
   '<p>'+s.handForged+' weapon'+(s.handForged===1?'':'s')+' forged by hand · '+state.count+' patron '+(state.count===1?'delivery':'deliveries')+' · '+state.skill+' guild point'+(state.skill===1?'':'s')+'</p>'+
   (state.contracts?.history.length?'<p>Supply contracts · '+state.contracts.history.filter(q=>q.outcome==='fulfilled').length+' fulfilled of '+state.contracts.history.length+' closed</p>':'')+
   (state.signature?'<p>Maker’s mark · '+plain(names[state.signature.m]??'Signed')+' '+plain(state.signature.initials)+'</p>':'')+
   (s.apprentice?.edwin==='delivered'?'<p>Edwin received four horseshoes for nine silver.</p>':'')+
   (state.demonstration?'<p>Showed Wren the draw of dagger #'+state.demonstration.itemId+'.</p>':'')+
   (state.succession?'<p>Eadric took over the forge · '+dated(state.succession.minute)+'</p>':'')+
   (state.milestones?.smithing100Ms!=null?'<p>Reached Smithing 100</p>':'')+
   (state.milestones?.renown100Ms!=null?'<p>Reached 100 renown at River Gate</p>':'')+
   stages.filter(key=>progress?.[key]).map(key=>'<p>Lesson completed · '+lessonName[key]+'</p>').join('')+
   [s.apprentice?.first,s.apprentice?.second].filter(Boolean).map(edge=>
     '<p>Practice blade #'+plain(edge.id)+' · Grinding '+plain(edge.grind)+'/100</p>').join('')+
   (sale?'<p>Day '+sale.day+' · First public sale · '+types[sale.type??3]+' #'+sale.id+'</p>':'')+
   warning+patrolNote()+tradeNote(state)+customerNote(state)+'</div>'],
   ['Customers & deliveries','<div class="records">'+paging+(entries||'<p>Your first delivery will be recorded here.</p>')+'</div>'])
}
function meetPatron(j,returnTo,accepted,stale,decline?:{label:string;choose:()=>void}){
 const day=s.day
 converse({
   speaker:j.client, portrait:patronPortrait(j.index)!, place:'River Gate · Commission', heading:j.title,
   message:j.brief, terms:patronTerms(j,day),
   action:'Accept brief', back:'Review later', option:decline,
   confirm(){
     const current=briefs(state).find(b=>b.index===j.index)
     const unchanged=day===s.day&&current&&!current.due&&current.orderId===j.orderId&&current.brief===j.brief
     if(unchanged&&acceptCommission(state,j.index))accepted()
     else stale('The offer has changed. Review the current terms.')
   },
 },returnTo)
 tone(580)
}
function patrolNote(){
 const report=state.patrol
 if(!report)return ''
 const when=dated(report.due)
 return report.standing==null?'<p>First Light · Patrol due '+when+'</p>':
   action('Patrol report · '+when,()=>readPatrol(state,$('patrolReport')),true,'patrolReport')
}
function landing(){
 const visits=stations.map(({id,name,visit},i)=>{
   if(!equipped(i))return ''
   return action(emblem(id)+(id==='knight'?'Yard · ':'')+name,()=>go(i),true,visit)
 })
 return '<div class="waypoints">'+visits.join('')+'</div>'+action('World map & gifts',map,true,'regionalMap')
}
const run=(label,n,fn)=>work(s,label,n,tone,fn)
const book=ledger(state,action,commit,open,fp.sleep,showAssistants)
function refreshments(){
 return '<p>One serving of each per day. Stamina stops at 120.</p>'+snacks.map((f,i)=>{
 const taken=s.shift.meals?.[i]===s.day
 return action(f.name+' · '+f.price+' silver<div class="by">'+(taken?'Back tomorrow':'+'+f.gain+' stamina')+'</div>',()=>commit(refreshment(state,i)),!taken&&s.stamina<120&&state.silver>=f.price,'meal'+i)
 }).join('')+action('Return to work',closeDesk)
}
function exhibit(){
 const ids=s.grounds?.display
 const wall=estateDisplay(state).wall ?? best(s.items,false)
 const table=best(ids?s.items.filter(p=>!ids.includes(p.id)):s.items,true)
 const rack=(items,empty)=>items.map(a=>'<p class="stockLine">'+studio.image(a)+(a.honor?.name??a.name)+' · #'+a.id+' · '+a.value+' silver</p>').join('')||'<p>'+empty+'</p>'
 return (ids?action('Hall of blades →',()=>house(undefined,true),true,'displayHall'):'')+
   '<small>'+(ids?'Private collection':'Wall rack')+'</small>'+rack(wall,ids?'Hang a piece in the Hall of blades.':'Space for five pieces.')+
   '<hr><small>Short blades</small>'+rack(table,'Space for five pieces.')+action('Inspect stock',()=>studio.browse())
}
function hud(){
 $('log').title='Journal · J / Y · Day '+s.day+' · '+clock(s)+($('log').dataset.echo?' · Echoes of the Forge':'')
 $('bag').title='Inventory · X · '+inventoryCount(s)+' in stock'
 if($('deskTime'))$('deskTime').textContent='D'+s.day+' · '+clock(s).slice(0,5)
}
const clockTimer=setInterval(()=>{
 notices.tick(!state.loading&&!document.hidden&&available()&&!expanded&&!busy&&!$('world').classList.contains('testing'))
 hud()
},500)
let recipeIndex=0
function atFurnace(id:number) {
 const travel=journeyState(state.travel)
 return expanded&&station===id&&tab===id&&!s.assistant&&!busy&&available()&&
   travel.current==='Acworth'&&!travel.underway
}
// Queue only the next firing. Each completed operation advances and saves the
// whole world before another starts. Reloading discards only unstarted work.
function fireBatch(id:number,count:number,step:string,unit:(index:number)=>{label:string,seconds:number,finish:()=>string}|undefined) {
 if(!atFurnace(id)||!Number.isSafeInteger(count)||count<1)return
 const results:string[]=[]
 function nextUnit(){
   if(!atFurnace(id))return
   const index=results.length
   const plan=unit(index)
   if(!plan)return commit('Stopped · '+index+' / '+count+' · '+results.join(' · '))
   run(plan.label+' · '+(index+1)+' / '+count,plan.seconds,()=>{
     if(!atFurnace(id))return
     const msg=plan.finish()
     if(!msg)return commit('Stopped · '+index+' / '+count+' · '+results.join(' · '))
     results.push(msg)
     advanceWork(state,id===0?30:45)
     if(results.length===count||s.apprentice?.asides?.length)
       return commit(results.length+' / '+count+' · '+results.join(' · '),step)
     save()
     if(id===0)render()
     if(!stored())return commit('Storage unavailable · Stopped after '+results.length+' / '+count+' · '+results.join(' · '),step)
     nextUnit()
   })
 }
 nextUnit()
}
function refinePage(){
 const i=recipeIndex
 return refinery(s,i,supplyIcon,action,index=>{
   recipeIndex=index
   notice=''
   render()
   $('ref'+index)?.focus()
 },count=>{
   if(!atFurnace(0)||i!==recipeIndex||count>refiningQuote(s,i).max)return
   fireBatch(0,count,'ref'+i,()=>{
     const recipe=refiningCosts(s)[i]
     if(!canRefine(s,recipe))return
     const {output:[b,k],min}=recipe
     return {label:'Refining '+mat[b],seconds:duration(s,!i?2.5:i<4?3.5:5),finish(){
       if(!canRefine(s,refiningCosts(s)[i]))return ''
       const q=roll(level(s),min).q
       const msg=refine(s,i)
       if(!msg)return ''
       record(s,b,k,q)
       return tally([q])+' · '+msg
     }}
   })
 },()=>{
   if(atFurnace(0))proofHearth(state,save,studio.image)?.addEventListener('close',()=>{render();$('openHearth')?.focus()})
 })
}
const selected=new Set<typeof s.items[number]>()
let focusedItem=0
function beginSmelt(items:typeof s.items){
 if(!atFurnace(1)||!salvageQuote(s,items).valid||items.some(item=>!selected.has(item)))return
 selected.clear();focusedItem=0
 fireBatch(1,items.length,'smelt',index=>{
   const item=items[index]
   if(!salvageQuote(s,[item]).valid)return
   return {label:'Salvage · '+types[item.type],seconds:duration(s,3+item.tier*.55),finish(){
     const msg=smelt(s,s.items.indexOf(item))
     if(msg)record(s,salvageMetal(item),2,roll(level(s),item.tier*5).q)
     return msg
   }}
 })
}
function bindSmelt(preview:(i:number)=>string){
 desk.querySelectorAll<HTMLInputElement>('[data-melt]').forEach(input=>{
   const i=Number(input.dataset.melt),item=s.items[i]
   input.onfocus=input.onmouseenter=()=>{
     focusedItem=i
     $('meltPreview').innerHTML=preview(i)
   }
   input.onchange=()=>{
     if(!atFurnace(1)||s.items[i]!==item)return
     if(input.checked&&salvageQuote(s,[...selected,item]).valid)selected.add(item)
     else selected.delete(item)
     focusedItem=i
     notice=''
     render()
     $('smelt'+i)?.focus()
   }
 })
}
function marketsButton(){
 if(!s.independent||!state.customers)return ''
 return action('Regional markets →<div class="by">Compare local sales and exports to Woolford</div>',()=>{
   marketBook(state,()=>{
     save()
     tone()
     render();studio.refresh()
     return stored()
   })
 },true,'openMarkets')
}
function trade(){
 const stock=localStock(s), local=billets[0]
 const reset=(stock.week+1)*7+1
 const trip=s.independent?'Wulfhamstead honours your seal. See Trading rights at the Craft exchange.':'Select Wulfhamstead on the map, then Buy supplies at Nell’s stall.'
 const road=action('Travel for supplies →<div class="by">'+trip+'</div>',map,true,'tradeMap')
 const low=!stock.metal||!stock.fuel
 const recovery=forageOffer(state)
 const found=[recovery.iron&&recovery.iron+' iron ore',recovery.coal&&recovery.coal+' charcoal'].filter(Boolean).join(' + ')
 const war=embargo(s)
 const report=commerceNotice(state)
 const fen=s.blackfen?(war?'<p id="fenDetour"><b>Blackfen iron</b> · '+fenRoute(s)+'</p>':
   purchase(fenIron,'buy-blackfen','Separate supply')):''
 function purchase(good:LocalGood,id:string,hint=''){
   const {price,available,minutes,allowed}=localQuote(state,good,1)
   const label='minutes' in good?good.name+' billet':supplyQuantity(good,1)
   const terms=available?available+' available · '+forecast(s,minutes):
     good===fenIron?fenRoute(s):'Sold out · Restock day '+reset
   return action(label+' · '+price+' silver →<div class="by">'+terms+(hint?'<br>'+hint:'')+'</div>',
     ()=>supplyShop(state,document.body,commit,{local:good}),allowed,id)
 }
 return (s.independent?'<p class="realmNews">'+seasonNews(s)+'</p>':'')+
 (report?'<p class="realmNews">'+report+'</p>':'')+fen+'<small>Acworth · Restock day '+reset+'</small>'+
 (low?'<p><b>Master Blacksmith</b> · Acworth is out of '+(!stock.metal&&!stock.fuel?'metal and fuel':!stock.metal?'metal':'fuel')+'. '+(s.independent?'Check Regional markets before you travel.':'Take silver to Nell in Wulfhamstead. Buy everything in one visit.')+'</p>'+road:'')+
 '<p>'+(stock.week===0 || metalChange(s,'Acworth')?'':'Two swords a week · ')+stock.metal+(stock.metal===1?' metal lot and ':' metal lots and ')+stock.fuel+' charcoal available. '+(s.independent?'The last metal lot costs one extra silver. ':'')+'Each ore, worn dagger or billet uses one metal lot. Each bundle of hardwood counts as three charcoal.</p>'+
 supplies.map(good=>{
   const hint=good.id==='dagger'?'Smelt with 1 charcoal':good.id==='ore'?'Refine with 2 charcoal':''
   return purchase(good,'buy'+(good.material??'-dagger'),hint?hint+' → 2 wrought iron':'')
 }).join('')+
 purchase(local,'buy-'+local.id,'Replaces two bars')+
 action('Craft exchange →<div class="by">Local offers · Blueprint archive · Trading rights'+(s.independent&&s.day>=8?' · Carters’ post':'')+'</div>',()=>{
   exchangeBook(state,save,undefined,readyHouse(state)?visitForge:undefined)?.addEventListener('close',()=>{render();$('openExchange')?.focus()})
 },true,'openExchange')+
 '<hr><small>Further afield</small>'+(low?'':road)+
 action('Go foraging · '+forecast(s,forageMinutes)+'<div class="by">'+
   (recovery.allowed?'Gather '+found+(s.independent&&level(s)<10?' for practice':' for a short blade'):'For when you cannot afford supplies for a short blade.')+'</div>',()=>{
     if(forage(state))commit('Gathered '+found)
 },recovery.allowed,'forage')+
 '<hr><small>Workshop</small>'+

 (!s.shift.tools?action('Improve bench · '+benchPrice+' silver · 10% faster routine work'+(s.independent?' · Master’s hammer':''),()=>{
   if(s.shift.tools||state.silver<benchPrice)return
   post(state,'investments',-benchPrice,'Improved bench')
   s.shift.tools=true
   commit('Bench improved')
 },state.silver>=benchPrice):'')
}
function stablePage(){
 const yard=stable(s)
 return '<div class="stableTeam"><b>Assistant trips</b><br>Horses free '+yard.freeHorses+'/'+yard.horses+' · Wagons free '+yard.freeWagons+'/'+yard.wagons+'</div>'+
 (['horse','wagon'] as const).map(kind=>{
   const price=stablePrices[kind], owned=kind==='horse'?yard.horses:yard.wagons
   const detail=kind==='horse'?'Required for every trip · '+horseLoad+' lots or 3 weapons each way':'Requires a horse · Carries '+wagonLoad+' lots each way'
   return action('Buy '+kind+' · '+price+' silver<div class="by">'+detail+(owned>=assistants.length?' · One per assistant owned':'')+'</div>',()=>{
     if(buyTransport(state,kind))commit('Bought a '+kind+' · −'+price+' silver')
   },state.silver>=price&&owned<assistants.length,'buy-'+kind)
 }).join('')+
 action('Manage assistants',showAssistants,true,'tradeAssistants')+woolTrade()+'<hr>'+bag()}
function woolTrade(){
 const book=s.financing, favor=book?.favor
 const report=book?{away:'Shipment on the road',profit:'Wool sold · '+payout+' silver returned',delay:'One day late · '+payout+' silver returned',loss:'Wool lost · '+stake+' silver spent'}[book.status]:''
 return '<section class="woolTrade"><h3>Nell’s wool shipment</h3><p>'+(report?'Week '+(book.week+1)+' · '+report+'<br>':'')+
   'Assistants → Trade trip → Wulfhamstead. Risk '+stake+' silver on the wool shipment once a week.</p>'+
   (!favor?'<p>First success earns one billet from Nell’s reserve.</p>':
   favor.spent?'<p>Nell’s favor · Earned day '+favor.earned+' · Collected day '+favor.spent+'</p>':
   action('Call in Nell’s favor · One Wulfhamstead billet<div class="by">Owed since day '+favor.earned+' · Free, once only</div>',()=>{
     if(redeemFavor(s))commit('Nell sent a Wulfhamstead billet · Favor fulfilled')
   },true,'redeemFavor'))+'</section>'
}
function showAssistants(){
 if(busy||studio.running()||document.querySelector('dialog[open]'))return
 fp.pause()
 assistantRoster(state,()=>{
   save()
   tone()
   render()
   studio.refresh()
   return stored()
 },person=>{
   studio.close()
   if(shop.hidden)home()
   book.select(person)
 })
}
$('assistants').onclick=showAssistants
function commissions(){
 if(busy||studio.running()||document.querySelector('dialog[open]'))return
 if(!expanded||tab!==2||station!==2)return
 const newVisits=offers(s).filter(o=>!o.seen&&!o.due&&!o.batches)
 if(newVisits.length){
   for(const o of newVisits)o.seen=true
   save()
 }
 fp.pause()
 commissionBoard(state,{
   meetPatron,
   showSets:()=>showSets(true),
   changed(){
     save()
     if(s.apprentice?.asides.length)requestAnimationFrame(()=>aside(s,save))
     if(!main.hidden)home()
     else {render();studio.refresh()}
     return stored()
   },
   inspect,
   test:equipped(9)?id=>{studio.close();home();fp.go(9,id)}:null,
   start(job,resume){
     closeDesk()
     const cue=document.createElement('div')
     cue.id='orderCue'
     cue.setAttribute('role','status')
     cue.textContent=(job?title(job):'Workshop stock')+' · Walk to the Forge to '+(resume?'resume':'begin')
     $('orderCue')?.remove()
     shop.append(cue)
     setTimeout(()=>cue.remove(),6500)
   }
 })
}
function rest(){return book.bed()}
function showSets(atTrade=false){
 setBook(state,studio,msg=>{commit(msg);studio.refresh()},stored,visitWheel,atTrade)
}
function sales(){
 return stallButton()+marketsButton()+action('Matched sets · '+(s.sets?.length??0),()=>showSets(),true,'manageSets')+
   wrenVisit(state,action,(msg)=>{commit(msg);studio.refresh()})
}
function openStalls(item?,page?) {
 const book=consignmentBook(state,()=>{save();render();studio.refresh();return stored()},
   item?{id:item.id,town:'Acworth',ask:'Fair'}:undefined,
   visit=>{studio.close();home();openMap(state,save,render,()=>go(2),visit,readyHouse(state)?visitForge:undefined)},page)
 book.addEventListener('close',()=>$('openStalls')?.focus({preventScroll:true}))
}
function stallButton(){
 if(!state.customers)return ''
 const n=stalls(state).length
 const page=repairs(state).length?'Receipts':n?'Stalls':!s.items.length&&merchantSales(state).length?'Receipts':'Stock'
 return action('Consignments · '+n+' / '+stallLimit+'<div class="by">'+stallNote(state)+'</div>',()=>openStalls(undefined,page),true,'openStalls')
}
function pack(){
 const mail=tab===2&&newsCount(state).replies?action(echoLabel(state),()=>echoes(),true,'postEchoes'):''
 const board=tab===2?action('Commissions →<div class="by">'+incoming(state).size+' awaiting reply · Deliveries & past orders</div>',commissions,true,'reviewOffers','primary'):''
 const tools=toolStock(s).map(({i,stock,name,grades})=>
   '<div class="stockLine toolLot">'+goodsIcon(i)+'<div><b>'+name+' × '+stock+'</b><div class="by">'+grades+'</div></div></div>'+
   link('Inspect in 3D',()=>inventory(i))+'<hr>').join('')
 return spread(['Finished goods',board+mail+action('Browse stock in 3D →',()=>inventory(),true,'stockStudio')+tools+
 (s.items.map((a,i)=>'<p class="stockLine">'+studio.image(a)+(a.honor?.name??a.name)+' · Tier '+a.tier+(a.id&&a.parts?' · #'+a.id+' <b class="testStatus">'+testLabel(a)+'</b>':'')+(a.id===s.equipped?' · Equipped':'')+'</p><div class="row">'+
 (a.id&&a.parts&&equipped(9)?link(contacts(a)===3?'Practice':contacts(a)?'Continue test':'Test',()=>fp.go(9,a.id),'testPiece'+a.id):'')+
 (reserved(s,a.id)?'<span>Reserved · '+reserved(s,a.id).name+'</span>':
 masterControl(s,a,action,commit)+
 (a.id?link(a.id===s.equipped?'Unequip':'Equip',()=>{if(reserved(s,a.id))return;s.equipped=s.equipped===a.id?null:a.id;commit('Loadout updated')}):'')+
 (a.returnDeal?'<span>Heirloom · Keep or pair</span>':''))+'</div><hr>').join('')||'<p>No weapons in stock.</p>')],['Supplies',bag()])
}
function perksPanel(){
 const opened=tiers.slice(1).flatMap((label,i)=>{
   const ms=state.milestones?.tierOpenedMs[i+2]
   if(ms==null)return []
   const minutes=Math.floor(ms/60000)
   return [label+' · '+Math.floor(minutes/60)+'h '+minutes%60+'m']
 })
 return spread(['Endurance','<p>'+goal(s)+'</p>'+'<p>Endurance '+s.end+' · +'+(s.end*10)+'% XP<br>Learning limit '+limit(s)+' · '+s.xp+' XP'+(level(s)<limit(s)?' · '+(smithingXP(level(s)+1)-s.xp)+' to next level':'')+'</p>'+
 action('Raise Endurance · '+points(s)+' points',()=>{s.end++;commit('Learning limit raised')},points(s)>0,'raise')+
 '<div class="by">Earn a point every 15 levels. Nails train to 10, horseshoes to 25. Finish all three stages yourself to train up to 50 levels past the design difficulty.</div>'+
 action('Maker’s mark · '+s.identity.overall+' overall recognition',()=>open(15),true,'identity')+
 '<p>River Gate renown '+s.shift.rep+'/100 · +'+earnedThisWeek(s,river)+'/'+weeklyLimit+' this week<br>'+
 s.handForged+' weapons by hand · Standing limit '+standingLimit(s.handForged,s.priorStanding)+
 '<br>First 10 open. Beyond that, allow '+Math.max(5,s.priorStanding??0)+' plus one per pair made by hand.</p>'+
 (opened.length?'<p>First customer offers · Play time<br>'+opened.join('<br>')+'</p>':'')],['Unlocks',
 perks.map(([v,n,d])=>'<p>'+(level(s)>=v?'✓ ':'')+v+' · '+n+'</p><div class="by">'+d+'</div>').join('')+
 employed(s).map(person=>{
   const w=assistantState(s,person)
   return '<p>'+person.name+' · Smithing '+Math.floor(w.xp/10)+' · '+w.energy+' stamina</p>'
 }).join('')])}
function accountsPage(){
 const review=(choice:Selection={},message='')=>open(14,message,choice)
 if(!succession)return accountBook(state,action,commit,()=>go(2),()=>review())
 const back=()=>{
   open(14)
   $('succession')?.focus()
 }
 return successionPage(state,succession,action,studio.image,review,back,()=>{
   save()
   render()
   return stored()
 })
}
function render(){
 buttons.clear()
 init(s);news();hud();if(!shop.hidden)fp.exhibit(s.items)
 shop.dataset.station=String(tab)
 $('meters').innerHTML='<span>'+state.silver+' silver</span><span>River Gate '+s.shift.rep+'/'+fullStanding+'</span>'
 const name=tab===-1?'Journal':tab===-2?'Workshop':panelNames[tab]
 const header='<div id="funds"><b id="balance">'+state.silver+' silver</b><span class="energy">'+s.stamina+' stamina</span><strong>'+name+'</strong><span class="deskSkill">Smithing '+level(s)+' · '+s.xp+' XP</span><span id="deskTime">D'+s.day+' · '+clock(s).slice(0,5)+'</span>'+action('× Close',closeDesk,true,'shut','link')+'</div>'
 const nav=tab!==2?'':'<div class="deskNav"><div class="categoryBar" role="group" aria-label="Trade">'+
   action('Inventory',()=>{buying=false;open(2)},true,'tradeInventory',buying?'':'lit')+
   action('Buy',()=>{buying=true;open(2)},true,'tradeBuy',buying?'lit':'')+
   action('Sell',()=>inventory(),true,'tradeStudio','')+'</div></div>'
 const salvage=tab===1?smelting(s,[...selected],focusedItem,studio.image,action,beginSmelt):undefined
 const stationPage=tab===0?refinePage():salvage?.html
 const pages={
   '-2':workshopPage,'-1':records,2:()=>buying?spread(['Buy',trade()],['Stable & supplies',stablePage()]):pack(),
   4:rest,5:pack,6:perksPanel,7:book.staff,
   9:()=>'<img style="width:100%" src="'+paper+'" alt="Ye Smith’s Calling · A guide to the trade">',
   10:()=>'<img style="width:100%" src="'+market+'" alt="Market rates by quality in silver">',
   11:refreshments,12:exhibit,13:()=>recipeBook(s,supplyIcon),14:accountsPage,
   15:()=>identityBook(state,action('Back to Perks',()=>open(6),true,'backToPerks'))
 }
 const content=expanded&&!stationPage?pages[tab]():''
 $('purse')?.remove()
 const cue=masterCue()
 if(cue)shop.insertAdjacentHTML('beforeend','<div id="purse">'+cue+'</div>')
 const corners='<div class="bindings" aria-hidden="true"><i></i><i></i><i></i><i></i></div>'
 desk.innerHTML=!expanded?'':stationPage?furnaceFrame(s,panelNames[tab],stationPage,action,closeDesk,notice):corners+header+nav+'<div class="scrollDesk">'+
 (stored()?'':'<p>Session only · Storage unavailable</p>')+(notice?'<div role="status" id="notice">'+notice+'</div>':'')+content+'</div>'
 if(salvage)bindSmelt(salvage.preview)

 desk.querySelectorAll('.processOptions button').forEach(b=>b.setAttribute('aria-pressed',String(b.classList.contains('chosen'))))
 shop.querySelectorAll<HTMLElement>('.masterCue').forEach(cue=>loadPortrait(cue,'master-teaching'))
 loadBuyerPortraits(desk)
 desk.querySelectorAll('.heirChoices button[id^=heir],.categoryBar button').forEach(b=>b.setAttribute('aria-pressed',String(b.classList.contains('lit'))))
 document.querySelectorAll<HTMLButtonElement>('#shop [data-act]').forEach(b=>b.onclick=buttons.get(b.dataset.act))
}
desk.addEventListener('focusin',e=>{
 const leaf=(e.target as HTMLElement).closest('.leaf')
 if(leaf)desk.querySelectorAll('.leafTitle').forEach(b=>b.setAttribute('aria-pressed',String(leaf.contains(b))))
})
desk.addEventListener('click',e=>{
 const title=(e.target as HTMLElement).closest('.leafTitle')
 if(!title)return
 const page=title.nextElementSibling!
 const item=page.querySelector<HTMLElement>('button:enabled') ?? (title as HTMLElement)
 title.scrollIntoView({block:'start'})
 item.focus({preventScroll:true})
 item.scrollIntoView({block:'nearest'})
})
function home(){
 shop.hidden=false;main.hidden=true;notice=''
 closeDesk();fp.set(true)
 render()
}
function inventoryActions(root:HTMLElement,item){
 buttons.clear()
 root.innerHTML=action('Equipment & supplies',()=>{studio.close();home();open(5)},true,'manageInventory')+
   sales()+(item?.id&&state.customers&&!reserved(s,item.id)&&!item.returnDeal?link('Compare bids',()=>openStalls(item),'sell'+s.items.indexOf(item)):'')
 root.querySelectorAll<HTMLButtonElement>('[data-act]').forEach(b=>b.onclick=buttons.get(b.dataset.act))
}
function dispose(){
 clearInterval(clockTimer)
 visibility.disconnect()
 $('log').onclick=null
 shop.querySelectorAll<HTMLButtonElement>('button[data-act]').forEach(button=>button.onclick=null)
 buttons.clear()
 fp.dispose()
}
function map(){
 if(!available()||busy)return
 closeDesk()
 fp.pause()
 openMap(state,save,render,()=>go(2),undefined,readyHouse(state)?visitForge:undefined)
}
function arrive(){
 const {current,underway}=journeyState(state.travel)
 if(underway||current!=='Acworth')return map()
 const a=s.apprentice
 if(!a?.morning&&!a?.training)return aside(s,save)
 closeDesk()
 firstMorning(state,save,render,arrive,()=>inventory(0))
}
return Object.assign(home,{arrive,echoes,news,aside:()=>aside(s,save),inventoryActions,visitWheel,dispose,map,pad:fp.pad,ready:fp.ready,listen:fp.listen,inventory})
}
