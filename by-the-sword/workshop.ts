import {fenRoute,seasonNews} from './season-news'
import {embargo,metalChange,seasonName} from './seasons'
import {masterControl} from './specialist-book'
import {salvageQuote} from "./salvage"
import {refinery,furnaceFrame,smelting} from './furnace'
import {refiningQuote} from './refining'
import { benchPrice, post } from './cashbook'
import { firstWeapon, guidedLesson, learning, daggerWait, nextLesson, nextTool, sellStock, trainingStep, type Lesson } from './apprenticeship'
import {firstMorning,aside,apprenticeTask,supplyTrip,apprenticePage,benchGuide,bladeLessonsReady,lessonName,workshopTask} from './apprentice-ui'
import {stages} from './workpiece'
import {goodsIcon, inventoryCount, sellGoods, toolStock} from './toolGoods'
import {marketBook} from './market-book'
import {setBook} from './set-book'
import {reserved} from './sets'
import {successionPage, type Selection} from './succession-ui'
import {accountBook} from './account-book'
import {billets,bundles,fenIron} from './billets'
import {acceptCommission,forgeJob,releaseBrief,offers as briefs,courtProof,evaluatePatron,introductionFor} from './career'
import {commissionBoard, title, client} from './commission-board'
import {customerNote} from './customer-book'
import {loadBuyerPortraits} from './buyer-portraits'
import {groups} from './commission-work'
import {confirmAction} from './pad-dialog'
import {journeyState} from './atlas/roads'
import {consignmentBook,stallNote} from './consignment-book'
import {stalls,stallLimit,repairs,merchantSales} from './consignment'
import {cashPrice,knifeType,need,shortBlade} from './craft'
import {mapEntry,openMap} from './regional-map'
import {converse,loadPortrait,patronPortrait} from './conversation'
import {stock} from './gifts'
import {partName} from './partNames'
import {wrenVisit,tradeNote} from './contact-ui'
import {dated} from './patrol'
import {patronTerms} from './job-terms'
import {causeLabel,readPatrol} from './patrol-ui'
import {disputedSale} from './incident'
import {incidentLabel,readIncident} from './incident-ui'
import {contacts,testLabel} from './assessment'
import {sword,style} from './sword'
import {best,market} from './exhibits'
import {goal,offers,nextVisitor,refreshment,snacks} from './shift'
import {supplyIcon} from './atelier'
import {supplyShop} from './supply-shop'
import {localStock, supplies, supplyQuantity, wroughtCost, forageOffer, forageMinutes} from './supplies'
import {paper} from './broadside'
import {roll,record,lots,tally} from './craft'
import {ledger} from './ledger'
import {payout,redeemFavor,stake} from './venture'
import {assistants, courier, employed, trainer, worker as assistantState} from './assistants'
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
import {materials as mat,forgeCost,types,tiers,perks,level,points,limit,ready,skill,stamina,salvageMetal,refiningCosts,canRefine,refine,smelt} from './smithy'

const knifeLevel=need(knifeType,1)
const panelNames: Record<number,string> = {5:'Inventory',6:'Perks',7:'Production',8:'Village orders',13:'Recipe book',14:'Accounts'}
for(const station of stations){
 if(station.panel!==null)panelNames[station.panel]=station.id==='display'?'Finest stock':station.name
}

export function workshop(room:WorkshopDefinition,state,s,save,tone,inspect,edit,job,stored,enabled,studio){
const $=id=>document.getElementById(id)
const desk=$('desk'),shop=$('shop'),main=document.querySelector('main')
let tab=-1,station=-1,notice=''
let expanded=false, openingStep=''
const available=()=>!shop.inert&&!shop.hidden&&!document.querySelector('dialog[open]:not(#working),#working.dawn')
const fp=firstPerson(room,$('world'),open,available,()=>expanded,closeDesk,enabled,sword,style,()=>s,save)
const equipped=(i:number)=>!!room.equipment[stations[i].id]
function go(i){
 if(equipped(i))fp.go(i)
 else open(-1,stations[i].name+' is unavailable in this workshop.')
}
function closeDesk(){
 selected.clear()
 const reading=expanded
 station=tab=-1;expanded=false;shop.classList.remove('reading');fp.pause()
 if(reading)queueMicrotask(()=>fp.restoreMouse())
}
$('log').onclick=()=>expanded?closeDesk():open()
$('bag').onclick=()=>open(5)
$('skills').onclick=()=>open(6)
const visibility=new MutationObserver(()=>{if(shop.hidden)fp.set(false)})
visibility.observe(shop,{attributes:true,attributeFilter:['hidden']})
const buttons=new Map()
function action(text,fn,ok=true,id='',cls='action'){
 const key='act'+buttons.size;buttons.set(key,fn)
 return `<button data-act="${key}" ${id?'id="'+id+'"':''} class="${cls}" ${ok?'':'disabled'}>${text}</button>`}
const link=(text,fn,id='')=>action(text,fn,true,id,'link')
// A route selects a station action. Paid work and passed sections stay in the career.
let practice:Lesson|undefined, reworkId:number|undefined
function study(key:Lesson){
 practice=key
 reworkId=undefined
 go(3)
}
function visitWheel(id:number){
 studio.close()
 if(shop.hidden)home()
 practice=undefined
 reworkId=id
 go(3)
}

let succession:Selection|undefined
function open(i=-1,message='',selection?:Selection){
 selected.clear();focusedItem=0
 succession=selection
 if(i!==3){practice=undefined;reworkId=undefined}
 $('orderCue')?.remove();fp.pause();expanded=true;shop.classList.add('reading')
 if(i===0 && station!==0)recipeIndex=next()[2]==='ref2'?2:next()[2]==='ref1'?1:0
 if(stations.some(place=>place.panel===i))station=i
 tab=i;notice=message;render();desk.scrollTop=0}
// Match the prompt shown before the action, even when its result changes the next route.
function follow(step:string,msg:string){
 if(!step || openingStep!==step)return false
 studio.close()
 home(true,msg)
 return true
}
function commit(msg,step=''){
 if(!msg)return
 const lesson=trainingStep(s,step)
 save();tone(330+level(s)*2)
 if(lesson){home();arrive();return}
 if(!follow(step,msg)){notice=msg;render();desk.scrollTop=0}
 aside(s,save)
}
function bag(){
 return '<div class="bag">'+mat.map((m,i)=>`<div>${supplyIcon(i)}<div><b>${s.stock[i]}</b> ${m}<div class="by">${tally(lots(s)[i])}</div></div></div>`).join('')+'</div>'+billets.filter(b=>bundles(s,b.id)).map(b=>'<p>'+b.name+' billets · '+bundles(s,b.id)+'</p>').join('')}
function plannedCost(){
 const order=(learning(s)||s.independent)&&!state.active?{type:level(s)<10?knifeType:3}:job()
 const type=order?.type??0
 const tier=Math.max(order?.tier??1,(order?.material??4)-3)
 return forgeCost(type,tier,billets.some(b=>bundles(s,b.id)>0))
}
function next(): [number,string,string?] {
 const task=apprenticeTask(state) ?? workshopTask(s)
 if(task)return task
 if(s.pending?.length)return [3,'Open the Forge to resume your unfinished work. Materials are already paid.']
 if(state.active&&s.items.some(a=>a.id&&!reserved(s,a.id)&&evaluatePatron(job(),a,s.day).accepted))return [5,'Choose Inspect beside the finished piece to deliver.']
 const a=s.apprentice
 if(s.independent){
   if(!state.silver&&toolStock(s).length)return [5,'Sell a batch from Inventory to pay for more ore.']
   if(ready(s)&&!state.signature)return [3,'Choose your mark and trace it at the Forge.','mark']
   if(level(s)<knifeLevel&&s.stock[2])
     return s.stamina<8?[4,'Sleep to recover stamina.','rest']:[3,'Use Forge → Tools. Nails train to Smithing 10, horseshoes to 25. Sell either batch in Inventory.','nails']
   if(level(s)<knifeLevel)return forageOffer(state).allowed?
     [2,'Go foraging for tool supplies.','forage']:[2,'Buy ore for tools or wait for the weekly restock.','ore']
 }
 if(forageOffer(state).allowed)
   return [2,'Go foraging at Trade for the missing supplies for a short blade.','forage']
 if(learning(s)&&!state.active){
   if(a.edwin==='accepted'&&s.shift.goods[1]>=4)return [-1,'Edwin’s shoes are ready. Hand them over here or keep working for stock.']
   const shoes=a.edwin==='accepted'
   if(shoes&&(s.stock[2]<2||s.stamina<11)){
     if(s.stamina<11)return [4,'Rest to recover stamina.','rest']
     return [2,'Buy ore at Trade. Four horseshoes take two ore.']
   }
   if(shoes)
     return [3,'Choose Tools → Horseshoes. Two ore make four shoes. Sell from Inventory or save them for Edwin.']
   if(a.first&&!a.sale&&s.items.some(item=>shortBlade(item.type)&&item.id&&!reserved(s,item.id)&&item.quality!=='Rough'))
     return [5,'Sell a marked knife or dagger of Common quality or better from Inventory to get your work seen.']
   if(a.invitation===0)return [-1,'Read the terms above. Your five days start when you accept.']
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
 if(!s.independent&&(!s.practice||(level(s)<5&&s.stock[2])))return [3,'Choose Forge → Tools and make nails. Reach Smithing 5 to choose your mark. You can sell nails later in Production.','nails']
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
function masterCue(deskView:boolean){
 if(s.independent||s.apprentice?.training&&!workshopTask(s))return ''
 const task=next()
 const trip=supplyTrip(state,task)
 if(!firstWeapon(s)&&s.apprentice?.morning!=='forge'&&!trip)return ''
 const a=s.apprentice
 const [i,text,step]=task
 const route=trip?map:step==='lesson'?()=>study(nextLesson(s)!):
   i<0||i>=5?()=>open(i):()=>go(i)
 const label=trip?'Travel for supplies':
   (i<0||i>=5?'Open ':'Walk to ')+panelNames[i]
 const here=deskView&&i===tab&&!trip
 const progress=firstWeapon(s)?'<div class="goalLine">'+(level(s)>=10?'Dagger · Smithing 10 ✓':'Knife · Smithing '+(level(s)>=knifeLevel?knifeLevel+' ✓':level(s)+'/'+knifeLevel))+
   ' · Lessons '+stages.filter(stage=>a[stage]).length+'/3'+
   (a.nellVisit==null?'':a.nellVisit?' · Nell paid ✓':' · Buy from Nell')+
   (s.pending.length?' · Materials paid':' · '+s.stock[4]+' bars · '+s.stock[1]+' charcoal')+'</div>':''
 return '<div class="masterCue" id="'+(deskView?'deskCue':'trainingCue')+'">'+
   '<img class="masterFace" alt=""><div role="status"><b>Master Blacksmith</b> '+(trip||text)+progress+'</div>'+
   (here?'':action(label+' →',route,true,deskView?'deskRoute':'masterRoute','masterRoute'))+'</div>'
}
function askMaster(){
 const [i,text,step]=next()
 const trip=supplyTrip(state,[i,text,step])
 if(trip)return converse({
   speaker:'Master Blacksmith',portrait:'master',place:'River Gate · Smithy',heading:'Trading for supplies',
   message:trip,terms:['Take silver. Buy everything you need in one basket per visit.'],
   action:'Travel for supplies',back:'Back to journal',confirm:map,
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
     i===2?'The merchant can supply two swords a week. Need more? Take the road to Wulfhamstead and ask Nell for supplies.':
     i===8?'Osric needs nails for the mill. Fill his order and he’ll put in a word at the stable.':
     i===4?'Leave the fire to me. I’d rather have you back in the morning with all your fingers.':
     step==='sellBatch'?'Those spares on the rack will pay for the iron. Leave the horse his shoes if you can.':
     i===5&&!state.active&&!s.apprentice.sale?'Sell a sound dagger from stock. Your mark goes with it, and so does your name.':
     s.apprentice.invitation===0?'Get a deposit. Last time he paid me in flour. I was shaking it out of my apron till Easter.':
     s.apprentice.edwin==='accepted'?'One horse. Four shoes. He’ll count them, mind.':
     state.active?'You’ve got the order book. Read their words again before you spend the iron.':
     invitation?'There’s a letter for you. Clean hands this time.':
     knife? (knife.results?.grind?.score>=75?'See that line of light along number '+knife.id+'? Right to the point. Your wrist’s learning.':
       'Tip number '+knife.id+' to the light. Where the line breaks, ease off the wheel a little sooner.'):
     s.apprentice.accepted?'The book’s on your side now. I’ll be here if you need me.':
     s.apprentice.sale?'Word gets round. Quicker than you’d think, slower than you’d like.':
     step==='nails'?'Make nails at Tools. Each batch takes one ore. Sell the spares there and keep two ore for shoes.':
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
 const speak='Speak to '+j?.client
 converse({
   speaker:'Master Blacksmith',portrait:'master',place:'River Gate · Smithy',message,
   heading:invitation?j.title:'Next step',
   terms:[invitation?speak+' to hear the request.':text],
   action:invitation?speak:i<0?'Back to journal':(i>=5?'Open ':'Walk to ')+panelNames[i],back:i<0?undefined:'Back to journal',
   confirm(){
     if(invitation)$('brief'+j.index)?.click()
     else if(i<0)return
     else if(i>=5)open(i)
     else go(i)
   },
 },$('askMaster'))
}
function independentPage(){
 const available=[...briefs(state),...offers(s)].filter(j=>!j.due)
 const sale=(s.apprentice??s.independent).sale
 const supply=localStock(s)
 const trade=forageOffer(state).allowed?'Short of supplies? Go foraging at Trade.':
   !supply.metal?'Local metal returns on day '+((supply.week+1)*7+1)+'. You can also trade on the road.':
   'Restock at Trade · '+supply.metal+' metal '+(supply.metal===1?'lot':'lots')+' left this week.'
 const work=level(s)<knifeLevel?'Take tool orders in Commissions or sell spare batches in Inventory. Choose your mark at Smithing 5. Knives open at 7, daggers at 10 and swords at 12.':
   !state.signature?'Choose your mark at the Forge to sign your work.':
   sale?.renown===0?types[sale.type??3]+' #'+sale.id+' carried your mark. Renown was at its limit.':
   sale?types[sale.type??3]+' #'+sale.id+' earned one renown at River Gate on day '+sale.day+'.':
   'Osric needs a knife. Your first public sale of a marked Common or better knife or dagger earns one renown.'
 const leads=level(s)<12?'Sword work · Reach Smithing 12.':''
 return '<small>River Gate · Day '+s.day+' · '+seasonName(s.day)+'</small><p>'+work+'</p><div class="by">'+trade+'</div>'+
   action('Commissions · '+available.length+' available',commissions,true,'reviewOffers')+
   customerNote(state)+
   (s.seasons?.length || s.blackfen ? '<p class="realmNews">'+seasonNews(s)+'</p>' : '')+
   (leads?'<p>'+leads+'</p>':'')
}
function guidance(){
 const [i,text,step]=next()
 const opening=!s.independent&&state.count===0&&(!state.signature||level(s)<knifeLevel)
 openingStep=opening?(step??''):''
 const route=i>=5?()=>open(i):()=>go(i)
 const warning=tab<0&&disputedSale(state)?
   action(incidentLabel(state.incident),()=>readIncident(state,$('millNote'),save,stored),true,'millNote'):''
 const independent=s.independent&&!s.pending.length
 if(independent&&tab>=0)return ''
 const brief=tab<0?warning+(independent?independentPage():learning(s)?customerNote(state):'')+patrons()+apprenticePage(state,action,commit,study):''
 if(independent)return brief
 const pending=s.pending?.[0]
 if(tab<0&&!pending&&!state.active&&patronPortrait(job()?.index))return brief
 const pupil=pending&&trainer(s,pending.id)
 if(pupil)return tab<0||tab===3?'<p>'+pupil.name+' is training on #'+pending.id+' · '+pending.stage+'</p>'+
   action('Check staff queue',()=>open(7),true,'checkTraining'):''
 const resume=pending?(tab===3?'':action('Walk to Forge · Resume '+pending.stage+' · '+s.pending.length+' × '+types[pending.type],()=>go(3),equipped(3)&&studio.canResume(), 'resume','primary'))+
 action('Scrap unfinished work · materials spent',()=>confirmAction('Discard unfinished work? All committed materials will be lost.',()=>{studio.scrap();commit('Work scrapped')}),true,'scrap')+
 (studio.canResume()?'':action('Rest to recover stamina',()=>go(4))):''
 if((firstWeapon(s)||s.apprentice?.morning==='forge')&&!pending)return tab<0?brief:''
 if(tab>=0&&tab!==i)return ''
 const guided=!!s.apprentice?.training
 const button=(!guided&&i===3)||i<0?'':action((i>=5?'Open ':'Walk to ')+panelNames[i]+' →',route,i>=5||equipped(i),'next')
 const hint='<p>'+text+(!guided&&i===3&&tab<0&&!pending?' Walk to the Forge to begin.':'')+'</p>'+(pending?resume:tab===i?'':button)
 if(tab>=0)return hint
 const stepCard='<small>Next step</small>'+hint
 if(guided)return stepCard
 if(learning(s)&&!pending)return brief+'<hr>'+stepCard
 return notice||pending||(!state.count&&s.xp>0)?stepCard+'<hr>'+brief:brief+'<hr>'+stepCard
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
function patrons(){
 const proof=courtProof(state)
 const progress=state.count>=4&&!state.royal?'<p>Court · '+proof.excellent+'/3 distinct Masterwork briefs · '+state.skill+'/15 guild points · '+(proof.referral?'Regional referral earned':'Earn a recommendation with 4 personal trust and 6 standing in that region.')+'</p>':''
 const last=state.archive[0]
 const previous=state.count>2&&last?.verdict?'<p>'+last.client+' · '+last.verdict+'</p>':''
 return previous+progress+briefs(state).filter(j=>!s.independent||j.due).map(j=>{
 const active=!!j.due
 const heading='<small class="briefTitle">'+j.client+' · '+j.title+'</small>'+
   (j.cause?link(causeLabel,()=>readPatrol(state,$('duelCause')),'duelCause'):'')
 if(patronPortrait(j.index)&&!active){
   const referral=introductionFor(state,j.index)
   const meet=()=>meetPatron(j,$('brief'+j.index),()=>{
     commit('Accepted · '+j.title)
     desk.querySelector<HTMLButtonElement>('.leafTitle')?.focus()
   },msg=>open(-1,msg))
   return (referral?'<p class="request">'+referral+'</p>':'')+heading+action('Speak to '+j.client,meet,true,'brief'+j.index)
 }
 const witness=j.witnessId?'Recognized your mark on '+types[j.witnessType??3].toLowerCase()+' #'+j.witnessId+'<br>':''
 const accept=()=>{if(acceptCommission(state,j.index)){
   commit('Accepted · '+j.title)
 }}
 const rider=active&&courier(s,j.orderId)
 if(rider)return heading+'<p>On the road with '+rider.name+' · See Assistants</p>'
 const button=active?(j.index>=2&&!groups(s).some(g=>g[0].commission?.orderId===j.orderId)?action('Release brief',()=>{
   if(releaseBrief(state,j))commit('Brief released. Your stock is unchanged.')
 },true,j===state.active?'releaseBrief':'releaseBrief'+j.index,'link'):''):action('Accept · '+j.client,accept,true,'brief'+j.index)
 return heading+'<p class="request">“'+j.brief+'”</p><div class="by">'+patronTerms(j,s.day).join('<br>')+
   '<br>'+witness+'Personal trust '+(state.trust?.[j.patronId]??0)+'</div>'+button
 }).join('<hr>')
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
 return '<div class="waypoints">'+visits.join('')+'</div>'+mapEntry(state,action,save,render,()=>go(2))+patrolNote()+tradeNote(state)+
 (stalls(state).length||merchantSales(state).length?stallButton():'')+
 '<div class="milestone">'+goal(s)+'<br>Renown '+s.shift.rep+' · '+(learning(s)?'River Gate':level(s)<30?(s.independent?'Bulk orders at Smithing 30':'Visitors at Smithing 30'):nextVisitor(s))+'</div>'}
function worker(){return '<div class="by">Smithing '+level(s)+' · '+s.stamina+' stamina</div>'}
const run=(label,n,fn)=>work(s,label,n,tone,fn)
const book=ledger(state,action,commit,open,fp.sleep,()=>go(3),showAssistants)
function welcomeVisitor(){
 if(!available()||busy||s.pending?.length||level(s)<30||document.hidden)return
 const x=s.shift
 const person=offers(s).find(o=>!o.due&&!o.seen)
 if(!person||x.visitDay===s.day)return
 fp.pause()
 const dialog=document.createElement('dialog')
 dialog.id='visitor'
 const handlers={}
 const choice=(label,fn,ok,id)=>{handlers[id]=fn;return '<button id="'+id+'" class="'+(id.startsWith('accept')?'primary':'sub')+'">'+label+'</button>'}
 dialog.innerHTML='<small>A VISITOR AT THE SMITHY</small><br>'+book.orders(person,choice)+'<button id="later" class="sub">Review later in the journal</button>'
 loadBuyerPortraits(dialog)
 document.body.append(dialog)
 dialog.onclose=()=>dialog.remove()
 dialog.onclick=e=>{
 const id=(e.target as HTMLElement).id
 if(id==='later'||handlers[id]){
 dialog.close();dialog.remove()
 if(handlers[id]){open(8);handlers[id]()}
 }}
 dialog.showModal()
 person.seen=true;x.visitDay=s.day;save();tone(580)
}
function refreshments(){
 return '<p>One serving of each per day. Stamina stops at 120.</p>'+snacks.map((f,i)=>{
 const taken=s.shift.meals?.[i]===s.day
 return action(f.name+' · '+f.price+' silver<div class="by">'+(taken?'Back tomorrow':'+'+f.gain+' stamina')+'</div>',()=>commit(refreshment(state,i)),!taken&&s.stamina<120&&state.silver>=f.price,'meal'+i)
 }).join('')+action('Return to work',closeDesk)
}
function exhibit(){
 return setsButton()+[false,true].map(small=>'<small>'+(small?'Short blades':'Wall rack')+'</small>'+(best(s.items,small).map(a=>'<p class="stockLine">'+studio.image(a)+a.name+' · #'+a.id+' · '+a.value+' silver</p>').join('')||'<p>Space for five pieces.</p>')).join('<hr>')+action('Inspect stock',()=>studio.browse())
}
function hud(){
 $('log').title='Journal · J / Y · Day '+s.day+' · '+clock(s)
 $('bag').title='Inventory · X · '+inventoryCount(s)+' in stock'
 if($('deskTime'))$('deskTime').textContent='D'+s.day+' · '+clock(s).slice(0,5)
}
const clockTimer=setInterval(()=>{
 if(!state.loading)welcomeVisitor()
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
     render()
     return stored()
   })
 },true,'openMarkets')
}
function trade(){
 const stock=localStock(s), local=billets[0]
 const reset=(stock.week+1)*7+1
 const trip=s.independent?'Wulfhamstead has weekly limits. Brackenford also sells basic supplies.':'Select Wulfhamstead on the map, then Buy supplies at Nell’s stall.'
 const road=action('Travel for supplies →<div class="by">'+trip+'</div>',map,true,'tradeMap')
 const low=!stock.metal||!stock.fuel
 const recovery=forageOffer(state)
 const found=[recovery.iron&&recovery.iron+' iron ore',recovery.coal&&recovery.coal+' charcoal'].filter(Boolean).join(' + ')
 const war=embargo(s)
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
 return marketsButton()+(s.independent?'<p class="realmNews">'+seasonNews(s)+'</p>':'')+fen+'<small>Acworth · Restock day '+reset+'</small>'+
 (low?'<p><b>Master Blacksmith</b> · Acworth is out of '+(!stock.metal&&!stock.fuel?'metal and fuel':!stock.metal?'metal':'fuel')+'. '+(s.independent?'Check Regional markets before you travel.':'Take silver to Nell in Wulfhamstead. Buy everything in one visit.')+'</p>'+road:'')+
 '<p>'+(metalChange(s,'Acworth')?'':'Two swords a week · ')+stock.metal+(stock.metal===1?' metal lot and ':' metal lots and ')+stock.fuel+' charcoal available. Each ore, worn dagger or billet uses one metal lot. Each bundle of hardwood counts as three charcoal.</p>'+
 supplies.map(good=>{
   const hint=good.id==='dagger'?'Smelt with 1 charcoal':good.id==='ore'?'Refine with 2 charcoal':''
   return purchase(good,'buy'+(good.material??'-dagger'),hint?hint+' → 2 wrought iron · '+wroughtCost+' silver total':'')
 }).join('')+
 purchase(local,'buy-'+local.id,'Replaces two bars')+
 '<hr><small>Further afield</small>'+(low?'':road)+
 action('Go foraging · '+forecast(s,forageMinutes)+'<div class="by">'+
   (recovery.allowed?'Gather '+found+(s.independent&&level(s)<10?' for practice':' for a short blade'):'For when you cannot afford supplies for a short blade.')+'</div>',()=>{
     if(forage(state))commit('Gathered '+found)
 },recovery.allowed,'forage')+
 '<hr><small>Workshop</small>'+
 action('Sell from stock →',()=>studio.browse(),true,'tradeStudio')+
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
 const atForge=station===3||studio.inForge()
 fp.pause()
 commissionBoard(state,{
   atForge,
   meetPatron,
   showSets(){
     studio.close()
     home()
     open(5)
     setBook(state,studio,commit,stored,visitWheel)
   },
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
     if(studio.inForge())return studio.openForge(job?.id<2?job.id:-1)
     studio.close()
     home()
     if(atForge)return open(3)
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
$('commissions').onclick=commissions
function forgePanel(){
 const selected=forgeJob(state)
 if(s.apprentice?.morning==='forge'||s.apprentice?.training==='nails')
   return action('Open Forge · Tools → Nails',()=>studio.openForge(0),true,'openTools','primary')
 if(s.apprentice?.training==='tools')
   return action('Tools · Nails & horseshoes',()=>studio.openForge(nextTool(s)),true,'openTools','primary')
 const guided=guidedLesson(s)
 const step=next()[2]
 const lesson=guided??practice??(step==='lesson'?nextLesson(s):undefined)
 const train=lesson&&!s.pending.length?action('Open Forge · '+lessonName[lesson]+' on scrap',()=>{
   // Guided lessons share the Forge. Leave a replay at this desk.
   if(guided)closeDesk()
   studio.openForge()
   studio.lesson(lesson)
 },true,'forgeLesson','primary'):''
 if(guided)return train
 const rework=s.items.find(item=>item.id&&item.id===reworkId)
 const wheel=rework?action('Open Forge · Rework #'+rework.id,()=>studio.openForge(-1,rework.id),true,'forgeRework','primary'):''
 const openLabel=s.pending.length?'Open Forge · Unfinished '+types[s.pending[0].type]+' #'+s.pending[0].id:'Open forge →'
 const gallery=wheel+train+action(openLabel,()=>studio.openForge(selected?.id<2?selected.id:-1),true,'forgeStudio','primary')
 const tools=action('Tools · Nails & horseshoes',()=>studio.openForge(step==='shoes'?1:0),true,'openTools')
 const mark=ready(s)&&!state.signature?action('Choose your mark',edit,true,'stamp','primary'):''
 if(firstWeapon(s)&&(step==='nails'||step==='shoes'))return tools+mark+gallery+
   '<p>Nails stop giving XP at Smithing 10. Horseshoes train to 25. Knives start at 7, daggers at 10, swords at 12.</p>'
 if(s.independent&&!ready(s))return tools+gallery+'<p>Reach Smithing 5 to sign your work. Nails train to 10, horseshoes to 25.</p>'
 if(!ready(s))return gallery+tools+'<p>Make nails and reach Smithing 5 to sign your mark. Knives at 7, daggers at 10.</p>'
 return mark+gallery+tools}
function rest(){return book.bed()}
function setsButton(){
 return action('Matched sets · '+(s.sets?.length??0),()=>setBook(state,studio,commit,stored,visitWheel),true,'manageSets')
}
function openStalls(item?,page?) {
 const book=consignmentBook(state,()=>{save();render();return stored()},
   item?{id:item.id,town:'Acworth',ask:'Fair'}:undefined,
   visit=>openMap(state,save,render,()=>go(2),visit),page)
 book.addEventListener('close',()=>$('openStalls')?.focus({preventScroll:true}))
}
function stallButton(){
 if(!state.customers)return ''
 const n=stalls(state).length
 const page=repairs(state).length?'Receipts':n?'Stalls':!s.items.length&&merchantSales(state).length?'Receipts':'Stock'
 return action('Consignments · '+n+' / '+stallLimit+'<div class="by">'+stallNote(state)+'</div>',()=>openStalls(undefined,page),true,'openStalls')
}
function pack(){
 const tools=toolStock(s).map(({i,stock,sale,name,count,grades})=>
   '<div class="stockLine toolLot">'+goodsIcon(i)+'<div><b>'+name+' × '+stock+'</b><div class="by">'+grades+'</div></div></div>'+
   '<div class="row">'+action('Sell '+count+' · '+sale+' silver',()=>commit(sellGoods(state,i,1)),!!sale,'sellBatch'+i,'link')+
   link('Make more →',()=>go(3))+'</div><hr>').join('')
 return spread(['Stock',tools+(action('Browse stock in 3D →',()=>studio.browse(),true,'stockStudio','primary'))+stallButton()+setsButton()+(s.items.map((a,i)=>'<p class="stockLine">'+(studio.image(a))+(a.honor?.name??a.name)+' · Tier '+a.tier+(a.id&&a.parts?' · #'+a.id+' <b class="testStatus">'+testLabel(a)+'</b>':'')+(a.id===s.equipped?' · Equipped':'')+'</p><div class="row">'+
 (a.id&&a.parts&&equipped(9)?link(contacts(a)===3?'Practice':contacts(a)?'Continue test':'Test',()=>fp.go(9,a.id),'testPiece'+a.id):'')+
 (reserved(s,a.id)?'<span>Reserved · '+reserved(s,a.id).name+'</span>':
 masterControl(s,a,action,commit)+
 (!a.returnDeal&&a.id&&(a.type===0||shortBlade(a.type))?link('Inspect',()=>inspect(a),'inspect'+i):'')+
 (a.id?link(a.id===s.equipped?'Unequip':'Equip',()=>{if(reserved(s,a.id))return;s.equipped=s.equipped===a.id?null:a.id;commit('Loadout updated')}):'')+
 (a.returnDeal?'<span>Heirloom · Keep or pair</span>':(a.id&&state.customers?link('Sell →',()=>openStalls(a),'sell'+i):
 link('Cash · '+cashPrice(a),()=>{if(s.items[i]===a)commit(sellStock(state,i))},'cash'+i))+link('Smelt →',()=>go(1))))+'</div><hr>').join('')||'<p>No weapons in stock.</p>')],['Supplies',bag()+marketsButton()])}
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
 init(s);hud();if(!shop.hidden)fp.exhibit(s.items)
 shop.dataset.station=String(tab)
 $('meters').innerHTML='<span>'+state.silver+' silver</span><span>Reputation '+s.shift.rep+'/'+fullStanding+'</span>'
 const header='<div id="funds"><b id="balance">'+state.silver+' silver</b><span class="energy">'+s.stamina+' stamina</span><strong>Guild Ledger</strong><span class="deskSkill">Smithing '+level(s)+' · '+s.xp+' XP</span><span id="deskTime">D'+s.day+' · '+clock(s).slice(0,5)+'</span>'+action('× Close',closeDesk,true,'shut','link')+'</div>'
 const categories = new Map([[-1,'Overview'],[5,'Inventory'],[6,'Perks'],[8,offers(s).length?'Orders · '+offers(s).length:'Orders'],[7,'Staff'],[14,panelNames[14]],[13,panelNames[13]]])
 if(station>=0)categories.set(station,panelNames[station])
 const nav='<div class="deskNav"><div class="categoryBar" role="group" aria-label="Journal categories">'+
   Array.from(categories,([id,label])=>action(label,()=>open(id),true,id===8?'orders':id===7?'staff':id===13?'recipeBook':id===14?'accounts':'',id===tab?'lit':'')).join('')+
   '</div>'+(state.signature?link('Mark',edit,'editMark'):'')+'</div>'
 const top='<h1>'+panelNames[tab]+'</h1>'
 const guide=tab<0&&(s.independent||s.apprentice&&!s.apprentice.morning)?link('From ore to sale',()=>benchGuide(state,$('benchGuide')),'benchGuide'):''
 const advice=tab>=13?'':'<div id="advice">'+guidance()+(tab<0?link('Ask the master',askMaster,'askMaster')+guide+wrenVisit(state,action,commit):'')+'</div>'
 const salvage=tab===1?smelting(s,[...selected],focusedItem,studio.image,action,beginSmelt):undefined
 const stationPage=tab===0?refinePage():salvage?.html
 const page=stationPage?'':tab<0?spread([state.succession?'Eadric · River Gate':s.independent?'Independent smith':learning(s)&&!job()?'Apprenticeship':'Commission',advice],['Walk to',landing()]):
   advice+(!s.apprentice?.morning&&!s.apprentice?.training&&tab<=3&&(tab===3?s.stamina<plannedCost().energy:stamina(s)<forgeCost(3,1).energy)?action('Low stamina · Walk to rest',()=>go(4)):'')+
   [null,null,trade,forgePanel,rest,pack,perksPanel,book.staff,book.orders,()=>'<img style="width:100%" src="'+paper+'" alt="Ye Smith’s Calling · A guide to the trade">',()=>'<img style="width:100%" src="'+market+'" alt="Market rates by quality in silver">',refreshments,exhibit,()=>recipeBook(s,supplyIcon),accountsPage][tab]()
 const content=tab<0?page:tab<=3?spread([panelNames[tab],page],tab===2?['Stable & supplies',stablePage()]:['Supplies',bag()]):top+page
 const strip='<div class="resources">'+mat.map((name,i)=>'<span title="'+name+' · '+tally(lots(s)[i])+'">'+supplyIcon(i)+s.stock[i]+'</span>').join('')+'</div>'
 $('purse')?.remove()
 const cue=masterCue(false)
 if(cue)shop.insertAdjacentHTML('beforeend','<div id="purse">'+cue+'</div>')
 const corners='<div class="bindings" aria-hidden="true"><i></i><i></i><i></i><i></i></div>'
 desk.innerHTML=stationPage?furnaceFrame(s,panelNames[tab],stationPage,action,()=>open(),closeDesk,notice):corners+header+strip+nav+'<div class="scrollDesk">'+
 (stored()?'':'<p>Session only · Storage unavailable</p>')+masterCue(true)+(notice?'<div role="status" id="notice">'+notice+'</div>':'')+content+'</div>'
 if(salvage)bindSmelt(salvage.preview)
 if(cue)desk.querySelector('.process')?.insertAdjacentHTML('beforeend',masterCue(true))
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
function home(reset=false,message=''){
 const wasHidden=shop.hidden,previousTab=tab
 shop.hidden=false;main.hidden=true;notice=''
 closeDesk();fp.set(true)
 if(s.apprentice?.morning||s.apprentice?.training)return render()
 if(reset)return open(-1,message)
 if(wasHidden&&previousTab>=0)open(previousTab)
 else render()
}
function dispose(){
 clearInterval(clockTimer)
 visibility.disconnect()
 $('log').onclick=null
 shop.querySelectorAll('button[data-act]').forEach(button=>button.onclick=null)
 buttons.clear()
 fp.dispose()
}
function map(){
 if(!available()||busy)return
 if(!expanded||tab!==-1)open()
 $('regionalMap').click()
}
function arrive(){
 const {current,underway}=journeyState(state.travel)
 if(underway||current!=='Acworth')return map()
 const a=s.apprentice
 if(!a?.morning&&!a?.training)return aside(s,save)
 closeDesk()
 firstMorning(state,save,render,arrive)
}
return Object.assign(home,{arrive,aside:()=>aside(s,save),follow,visitWheel,dispose,map,pad:fp.pad,ready:fp.ready,listen:fp.listen,inventory:()=>open(5)})
}
