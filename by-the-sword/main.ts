import { restoreDiscovery } from './discovery'
import {commissionNotices} from './commission-notices'
import { recordMilestones, restoreProgress } from './milestones'
import { init as initShift } from './shift'
import { pruneOffers, restoreMail } from './commission-arrivals'
import { restoreCustomers } from './customers'
import { requirements } from './customer-trade'
import { invite } from './apprenticeship'
import { blankCareer, newCareer } from './new-career'
import {commissionDemo, storage, careerKey} from './storage'
import {titleScreen} from './title-screen'
import {soundEnabled as enabled, toggleSound} from './soundtrack'
import {effectContext, stopForgeSound} from './forge-audio'
import {comparison} from './specs-ui'
import {echoLabel} from './echo-book'
import {storyOf} from './echo-witness'
import {contestFor,contestReport} from './contests'
import {archiveBook,firstPage} from './archive-book'
import {ownershipPanel} from './ownership-ui'
import {reserved} from './sets'
import {appearance,evidence,naming,restoreSerials} from './provenance'
import {offerReplay} from './commission-fights'
import {controller, type PadView} from './controller'
import {edgeReply} from './grind-ui'
import {forgeBlade} from './forge-blade'
import {bindForgeViewer} from './forge-view'
import {startMenu, setupStart} from './start-menu'
import '@fontsource/cinzel/latin-600.css'
import '@fontsource/eb-garamond/latin-400.css'
import './style.css'
import './forge-view.css'
import * as T from 'three'
import {sword,sun,names,emblems,style,displayTool} from './sword'
const $=(id)=>document.getElementById(id) as any
// Focus can move to another button (even in the atlas shadow root) before
// keyup. Stop repeat before either a shortcut or native activation can fire.
document.addEventListener('keydown', e => {
  if (!e.repeat || !['Enter', ' ', 'Escape'].includes(e.key)) return
  const target = e.composedPath()[0]
  if (target instanceof HTMLElement && (target.isContentEditable || target.matches('input, textarea, select'))) return
  e.preventDefault()
  e.stopPropagation()
}, {capture: true})
const canvas=$('scene'), panel=$('panel'),D=document.querySelector('dialog'),article=document.querySelector('article')
const scene=new T.Scene(),camera=new T.OrthographicCamera(-6,6,4,-4,.1,10000)
camera.position.z=5000;scene.add(sword)
let renderer:T.WebGLRenderer
let zoom=1,roll=.095,yaw=0,w,h,angle,scale,anchor=0,panX=0,panY=0
let previewFamily=0
const heatCenter=new T.Vector3(), heatSize=new T.Vector3(), offset=new T.Vector3()
const fingers=new Map()
let queued=false
function paint(){
 // Opening a view can reset, resize and style the same sword in one turn.
 // Flush before the browser paints, including during a controller frame.
 if(queued)return
 queued=true
 queueMicrotask(drawWeapon)
}
function drawWeapon(){
 queued=false
 const percent=Math.round(zoom*100)+'%'
 if($('zoom').textContent!==percent)$('zoom').textContent=percent
 if(canvas.inert||!w||!h||canvas.checkVisibility?.({visibilityProperty:true})===false)return
 sword.rotation.set(roll,yaw,angle,'ZYX')
 sword.scale.setScalar(scale*zoom)
 offset.set(anchor,0,0)
 if($('heat'))offset.add(heatCenter)
 offset.applyQuaternion(sword.quaternion).multiplyScalar(-scale*zoom)
 sword.position.set(offset.x+panX,offset.y+panY+h*.015,0)
 renderer.render(scene,camera)
}
const padView:PadView=({rx,ry,lx,ly,rt,lt,xHeld,dt},context)=>{
 const heat=context==='heat'
 if(!heat&&(context==='viewer'||xHeld)&&(lt||rt))magnify(Math.exp((rt-lt)*dt*1.4))
 const [x,y]=!heat&&xHeld&&zoom>1?[lx,ly]:[0,0]
 if(!rx&&!ry&&!x&&!y)return
 if(heat&&xHeld&&zoom>1){panX+=rx*dt*360;panY-=ry*dt*360}
 else{roll+=ry*dt*2.4;yaw+=rx*dt*2.4}
 if(zoom>1){panX+=x*dt*360;panY-=y*dt*360}
 paint()
}
function focusPart(x,z){
zoom=z;anchor=x;panX=panY=yaw=0;roll=.095;paint()}
function reset(){sun.value=0;$('light').value=0;focusPart(0,1)}
function resize(){
if(canvas.inert||!canvas.clientWidth||!canvas.clientHeight)return
const changed=w!==canvas.clientWidth||h!==canvas.clientHeight
w=canvas.clientWidth;h=canvas.clientHeight
const gallery=!$('atelier').hidden&&!$('heat')
const wide=gallery&&[1,2,4].includes(previewFamily)
const rise=gallery?Math.max(0,h-(wide?185:155))*(wide?.43:.72):h*.59
const span=wide?Math.min(w*.78,Math.max(h-110,80)*2.35):w*.83
angle=-Math.atan2(rise,span)
scale=Math.hypot(rise,span)/10
if($('heat')){
 const {x,y}=heatSize, c=Math.cos(angle), s=Math.abs(Math.sin(angle))
 scale=.85*Math.min(w/(x*c+y*s),h/(x*s+y*c))
}
if(changed)renderer.setSize(w,h,false)
Object.assign(camera,{left:-w/2,right:w/2,top:h/2,bottom:-h/2});camera.updateProjectionMatrix()
paint()}
new ResizeObserver(resize).observe(canvas)
function magnify(factor,x=w/2,y=h*.485){
const z=Math.max(1,Math.min(10,zoom*factor))
panX=(panX-x+w/2)*z/zoom+x-w/2
panY=(panY+y-h*.485)*z/zoom-y+h*.485
zoom=z
if(z===1)anchor=panX=panY=0
paint()}
$('minus').onclick=()=>magnify(.8);$('plus').onclick=()=>magnify(1.25)
$('reset').onclick=reset
$('blade').onclick=()=>focusPart(1.1,2.55)
$('hilt').onclick=()=>{
const z=Math.min(2.4,(h-165)/scale/3.38,w/scale/4.35)
focusPart(-3.21,z);panY=.39*scale*z;paint()}
$('seal').onclick=()=>focusPart(-4.7,Math.min(7,h/scale*.88))
$('light').oninput=e=>{sun.value=e.target.value*.016;paint()}
canvas.onwheel=e=>{e.preventDefault();magnify(Math.exp(-e.deltaY*.0016),e.offsetX,e.offsetY)}
canvas.ondblclick=e=>zoom>1?reset():magnify(3,e.offsetX,e.offsetY)
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);fingers.set(e.pointerId,e)}
canvas.onlostpointercapture=e=>fingers.delete(e.pointerId)
canvas.onpointermove=e=>{
const last=fingers.get(e.pointerId);if(!last)return
fingers.set(e.pointerId,e)
const dx=e.clientX-last.clientX,dy=e.clientY-last.clientY
if(fingers.size===2){
const other=[...fingers.values()].find(a=>a!==e)
const dist=a=>Math.max(1,Math.hypot(a.clientX-other.clientX,a.clientY-other.clientY))
return magnify(dist(e)/dist(last),(other.offsetX+e.offsetX)/2,(other.offsetY+e.offsetY)/2)
}else if(zoom>1&&!e.shiftKey){panX+=dx;panY-=dy}
else{roll+=dy*.014;yaw+=dx*.008}
paint()}
canvas.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();yaw+=e.key==='ArrowRight'?.15:e.key==='ArrowLeft'?-.15:0;roll+=e.key==='ArrowUp'?.15:e.key==='ArrowDown'?-.15:0;paint()}}
function tone(f=470){
if(!enabled||$('shop').inert||!window.AudioContext)return
const audio=effectContext()
let a=audio.createOscillator(),g=audio.createGain()
a.frequency.value=f;a.connect(g);g.connect(audio.destination)
g.gain.value=.05;g.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+.7)
a.start();a.stop(audio.currentTime+.71)}
function volume(){
$('sound').setAttribute('aria-pressed',String(enabled))
$('sound').innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none"><path d="M3 9H7L12 4V20L7 15H3Z '+(enabled?'M15 8Q19 12 15 16M18 4Q26 12 18 20':'M16 9L22 15M22 9L16 15')+'"/></svg>'}
volume();$('sound').onclick=()=>{toggleSound();if(!enabled)stopForgeSound();volume();tone()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopForgeSound()})
const gradients=['#697580,#f6fcff,#919fa8','#223241,#9aafcd,#364962','#817463,#efe8d5,#80796c']
function icon(i){if(!emblems[i])return '';return '<svg width="41" height="41" viewBox="0 0 100 100"><path fill="none" stroke="currentColor" stroke-width="4" d="M'+emblems[i].join(' L')+'"/></svg>'}
import {settleGifts} from './gifts'
import {dated} from './patrol'
import {causeLabel,readPatrol} from './patrol-ui'
import {disputedSale} from './incident'
import {incidentLabel,readIncident} from './incident-ui'
import {courier} from './assistants'
import {saveVersion,finishes,finishBonus,commission,jobById,selectJob,deliver,recordCommissionWork,fitReport,evaluatePatron,rankAt,ranks,type Career,type Signature} from './career'
let notices:ReturnType<typeof commissionNotices>
let state:Career
let stored=true
function readCareer():Career|undefined {
 try {
   const current=storage.getItem(careerKey)
   if(current){
     const data=JSON.parse(current)
     if(!data.version&&!storage.getItem('makers-before-09'))storage.setItem('makers-before-09',current)
     return data
   }
   const archive=JSON.parse(storage.getItem('makers-v1')||'[]').map(({m,f,initials})=>({m,f,initials:initials||''}))
   if(archive.length)return {...blankCareer(),archive}
 }catch{stored=false}
}
let visibleSince:number|null=null
function measure(){
 const now=performance.now()
 if(visibleSince!=null)state.playMs=(state.playMs??0)+now-visibleSince
 visibleSince=document.hidden?null:now
}
function save(){
 measure()
 if($('careerSilver'))$('careerSilver').textContent=state.silver+' silver'
 if(state.shop?.shift){
   settleGifts(state)
   recordCommissionWork(state)
   pruneOffers(state)
   invite(state)
   recordMilestones(state)
   notices?.refresh()
   room?.news()
   if(state.shop.pending.some(p=>p.type===0))state.firstSwordMs??=state.playMs
 }
 persistCareer()
 return stored
}
function persistCareer(){
 state.version=saveVersion
 try{storage.setItem(careerKey,JSON.stringify(state));stored=true}catch{stored=false}
}
const rank=()=>rankAt(state.skill)
const job=()=>commission(state)
const itemLabel=(d)=>Number.isSafeInteger(d.id)&&d.id>0?'#'+d.id:'ID unrecorded'
const label=(d:Signature)=>(names[d.m]??'Unrecorded mark')+(d.initials?' · '+d.initials:'')
function dress(item){
 const d=appearance(item)
 style(d.f,d.m,d.initials,d.wear,d.parts,d.type,d.values,d.treatment)
}
function show(d){dress(d);paint()}
function modal(html,kind=''){article.className=kind;article.innerHTML=html;D.showModal()}
$('close').onclick=()=>D.close()
$('bench').insertAdjacentHTML('afterend',`
 <button id="commissions" aria-haspopup="dialog">Commissions</button>
 <button id="assistants" aria-haspopup="dialog">Assistants</button>`)
$('hint').textContent='RS · Rotate'
$('log').textContent='Journal'
$('log').title='Journal · J / Y'
$('bench').parentElement.append($('log'))
$('log').insertAdjacentHTML('afterend','<button id="bag" title="Inventory · X">Inventory</button><button id="skills">Perks</button>')
$('bench').parentElement.append($('help'))
$('help').textContent='Menu'
$('help').removeAttribute('aria-label')
$('help').title='Menu (P)'
$('help').onclick=()=>{
 if(document.pointerLockElement)document.exitPointerLock()
 modal(startMenu)
 setupStart(D,lookSpeed,value=>lookSpeed=value,()=>enabled)
}
function status(){
 const r=rank(),next=ranks[r+1]
 return `<button id="career"><span>${ranks[r].name} ›</span><span id="careerSilver">${state.silver} silver</span></button>
 <div class="track"><div style="width:${next?100*(state.skill-ranks[r].skill)/(next.skill-ranks[r].skill):100}%"></div></div>
 <div class="by stats">${state.skill} guild points · ${next?next.skill-state.skill+' to '+next.name:'All marks unlocked'}</div>
 ${stored?'':'<p>Storage unavailable. Progress lasts for this session only.</p>'}`
}
function roadmap(){
 modal('<small>GUILD REGISTER</small><h2>Mark progression</h2><p>'+state.skill+' guild points · '+state.count+' delivered · '+state.silver+' silver</p>'+ranks.map((r,i)=>`
 <div class="tier ${i>rank()?'locked':''}"><div class="label">${r.name}<span>${r.skill} guild points · ${i?i+' letter'+(i>1?'s':''):'No letters'}</span></div>
 <div class="row">${r.marks.map(m=>icon(m)).join('')}</div></div>`).join('')+'<p>New briefs earn one point or two with the trial. Repeated work needs excellence after two deliveries. Review your standing in Perks.</p>')
}
function connect(){ $('career').onclick=roadmap }
function work(){
 if(!current)return home()
 if(!state.signature)return home()
 const j=job()
 const result=j && evaluatePatron(j,{...current,f:state.finish},shopState.day)
 if(!state.active||courier(shopState,state.active.orderId)||!result?.accepted){
 panel.innerHTML=status()+'<h1>'+current.name+'</h1>'+comparison(current)+'<p>'+(!state.active?'Keep this for a later commission or sell it from Inventory.':fitReport(j,current,shopState.day))+'</p><button class="primary" id="keepPiece">Keep in stock</button>'
 $('keepPiece').onclick=home;connect();show(current);return}
 panel.innerHTML=status()+`<small>${current.quality.toUpperCase()} · COMMISSION &nbsp; ${String(state.count+1).padStart(2,'0')}</small><h1>${j.title}</h1>
 <p>“${j.brief}”</p><div class="by">${j.client} · Due day ${j.due} · Deliver #${current.id} here.<br>
 ${j.deposit ? j.deposit+' deposit received · ' : ''}${j.fee-j.deposit} fee + ${current.value || 0} stock${result.bonus ? ' + '+result.bonus+' finish' : ''} = ${result.paid} silver</div>
 ${comparison(current)}
 ${current.type===0?'<div class="by">'+(naming(state,j,current).reason||'Eligible for a sword name on delivery.')+'</div>':''}
 ${result.mismatch?'<div class="by">'+result.mismatch+' No referral.</div>':''}
 <div class="label">Finish<span>${finishes[state.finish]}</span></div><div class="row">${gradients.map((g,i)=>`<button title="${finishes[i]}" aria-pressed="${i===state.finish}" class="metal choice ${i===state.finish?'selected':''}" style="background:linear-gradient(130deg,${g})"></button>`).join('')}</div>
 <div class="by">${fitReport(j,current,shopState.day)}${result.late||result.bonus||!finishes[j.finish]?'':' · Optional +'+finishBonus+' silver for '+finishes[j.finish]}</div>
 <button id="edit">${icon(current.m)}<span>${label(current)}</span><span>Keep in stock ›</span></button>
 <button class="primary" id="deliver">Deliver · ${result.paid} silver</button>
 <button id="guildTrial" class="sub">Guild trial · +1 bonus guild point</button>`
 connect()
 panel.querySelectorAll('.metal').forEach((b,i)=>b.onclick=()=>{state.finish=i;current.f=i;save();tone();work();panel.querySelectorAll('.metal')[i].focus()})
 $('edit').onclick=home
 $('deliver').onclick=()=>complete(false)
 $('guildTrial').onclick=start
 show({...current,f:state.finish})
}
function edit(done:()=>void=home){
 current=null;view();reset()
 let draft={...(state.signature||{m:16,initials:''})}
 const r=rank(),allowed=ranks.slice(0,r+1).flatMap(t=>t.marks)
 panel.innerHTML=status()+`<small>SMITH’S SIGNATURE</small><h1>${state.signature?'Change your mark':'Make Your Mark'}</h1>
 <p>${state.signature?'Your new mark will appear on future pieces. Your collection keeps its original seals.':'Every piece you deliver will carry this mark. You can change it as your skill grows.'}</p>
 <div class="label">Symbol<span id="symbol"></span></div>
 <div class="marks ${r===0?'starter':''}">${allowed.map(m=>`<button title="${names[m]}" class="choice">${icon(m)}</button>`).join('')}</div>
 ${r?`<label class="label">Initials · up to ${r}<input id="letters" maxlength="${r}" placeholder="${'ABC'.slice(0,r)}" autocomplete="off"></label>`:'<div class="by bonus">Lettering unlocks at Journeyman · 3 guild points</div>'}
 <button class="primary" id="sign">${state.signature?'Update':'Set'} maker’s mark</button>
 <button class="sub" id="cancel">${state.signature?'Keep current mark':'View skill unlocks'}</button>`
 connect()
 function preview(){
 $('symbol').textContent=names[draft.m]
 panel.querySelectorAll('.choice').forEach((b,i)=>{b.classList.toggle('selected',allowed[i]===draft.m);b.setAttribute('aria-pressed',String(allowed[i]===draft.m))})
 show({...draft,f:0,wear:Math.max(0,1-level(shopState)/28)})}
 panel.querySelectorAll('.choice').forEach((b,i)=>b.onclick=()=>{draft.m=allowed[i];tone();preview();$('seal').click()})
 if(r){
 $('letters').value=draft.initials
 $('letters').oninput=e=>{draft.initials=e.target.value.toUpperCase().replace(/[^A-Z]/g,'').slice(0,r);e.target.value=draft.initials;preview();$('seal').click()}}
 $('sign').onclick=()=>inscribe(draft,done)
 $('cancel').onclick=state.signature?()=>{reset();work()}:roadmap
 preview()
}
function incidentButton(piece,announce=false){
 if(!state.incident||disputedSale(state)!==piece)return
 const button=document.createElement('button')
 button.id='millKnife'
 button.className='sub'
 button.textContent=incidentLabel(state.incident)
 const open=()=>readIncident(state,button,save,()=>stored)
 button.onclick=open
 panel.insertBefore(button,$('back'))
 if(announce)open()
}
const bookmark=firstPage()
$('library').onclick=()=>{
 const news=echoLabel(state)
 modal('<small>WORKSHOP ARCHIVE</small><h2>Collection</h2>'+(news?'<button id="archiveEchoes">'+news+'</button>':'')+'<section id="collectionShelf"></section>','archive')
 if($('archiveEchoes'))$('archiveEchoes').onclick=()=>{
   D.close()
   room.echoes(undefined,()=>$('library').click())
 }
 archiveBook(article,state,bookmark,icon,d=>{
 D.close();current=null;view();reset()
 show(d)
 panel.innerHTML=`<small>COLLECTION · ${itemLabel(d)}</small><h1>${d.title||'Prototype'}</h1><p class="originalClient">${d.client||'From your original workshop'}</p><div class="by">${d.quality||''}</div>${d.setPrice?`<p>Set ${d.setMembers} sold together · ${d.setPrice} silver total</p>`:''}${evidence(d)}${d.unnamed?'<p>Unnamed · '+d.unnamed+'</p>':''}${comparison(d)}
 <div class="divider"></div><p>${finishes[d.f]??'Finish unrecorded'} · ${label(d)}</p>${d.paid?`<p>${d.paid} silver · +${d.gain} guild points${d.standing==null?(d.trustGain?' · +'+d.trustGain+' personal trust':''):`<br>${d.trustGain==null?'':'+'+d.trustGain+' trust · '}+${d.standing} standing in ${d.regionId}${d.referral?' · Referral':''}`}</p>`:''}
 <button class="primary" id="back">Return to workshop</button>`
 panel.scrollTop=0
 ownershipPanel(panel,state,d,()=>{save();return stored})
 const contest=contestFor(state,d)
 const letters=storyOf(state,d)
 if(letters.length||contest&&contestReport(contest)||state.patrol?.standing!=null&&state.patrol.itemId===d.id){
   const read=document.createElement('button')
   read.id='pieceEchoes'
   read.textContent='Echoes of the Forge · #'+d.id
   read.onclick=()=>room.echoes(d.id,()=>show(d))
   panel.insertBefore(read,$('back'))
 }
 if(d.agreement){
   const {day,terms}=d.agreement
   const from=terms.evidence
   const note=document.createElement('div')
   note.className='by'
   note.textContent='Accepted day '+day+' · '+(terms.copy?'Match '+(terms.copy.name??'sword')+' #'+from.itemId+' · ':'')+requirements(terms)+
     (from?' · After #'+from.itemId+' · '+from.dealId:'')
   panel.insertBefore(note,panel.querySelector('.divider'))
 }
 if(state.patrol?.standing!=null&&(d.cause===state.patrol.id||d.orderId===state.patrol.orderId)){
   const source=document.createElement('button')
   source.textContent=d.cause?causeLabel:'Read patrol report'
   source.onclick=()=>readPatrol(state,source)
   panel.insertBefore(source,$('back'))
 }
 incidentButton(d)
 offerReplay(panel, d, D, article, ()=>enabled)
 const shelf=document.createElement('button')
 shelf.id='returnToCollection'
 shelf.textContent='Back to collection'
 shelf.onclick=()=>$('library').click()
 panel.append(shelf)
 $('back').onclick=$('bench').onclick})
 D.scrollTop=0
}
function complete(trial:boolean){
 const old=rank(),j=job()
 if(!state.active||courier(shopState,state.active.orderId)||!current||reserved(shopState,current.id)||!shopState.items.includes(current)||!evaluatePatron(state.active,current,shopState.day).accepted)return
 const next=deliver(state,trial,current)
 Object.assign(state,next);measure();if(current.type===0)state.firstSwordDeliveryMs??=state.playMs;current=null;save();tone(780)
 const d=next.archive[0]
 reset();show(d)
 const edge=j.index===2?'':edgeReply(d.results?.grind)
 panel.innerHTML=status()+`<small>COMMISSION DELIVERED</small><h1>${j.title}</h1><p>“${d.verdict}${edge}”</p><div class="by">— ${j.client}</div>
 ${d.setPrice?`<p>Set ${d.setMembers} sold together · ${d.setPrice} silver total</p>`:''}${evidence(d)}${d.unnamed?'<div class="by">Unnamed · '+d.unnamed+'</div>':''}
 <div class="divider"></div><p>+${d.paid} silver &nbsp; · &nbsp; +${d.gain} guild points<br>${d.trustGain==null?'':'+'+d.trustGain+' trust · '}+${d.standing} standing in ${d.regionId}${d.referral?' · Referral':''}</p>
 ${old<rank()?`<button class="promotion" id="upgrade">Promoted to ${ranks[rank()].name}<br><span>${ranks[rank()].marks.length} new symbols · ${rank()} initial${rank()>1?'s':''} ›</span></button>`:''}
 <button class="primary" id="back">Return to workshop →</button>`
 connect();if($('upgrade'))$('upgrade').onclick=()=>edit()
 $('back').onclick=work
 if(state.patrol && state.patrol.orderId===d.orderId){
   $('back').insertAdjacentHTML('beforebegin','<p>Patrol report due in the journal · '+dated(state.patrol.due)+'</p>')
 }
 offerReplay(panel, d, D, article, ()=>enabled, 'delivery')
 incidentButton(d,true)
}
function inscribe(draft:Signature,done:()=>void){
let pts=emblems[draft.m],step=0
modal('<small>YOUR SIGNATURE</small><h2>'+names[draft.m]+'</h2><p>Trace the gold points in order, returning to the start. Drag or tap each point.</p><svg id="trace" viewBox="0 0 100 100"></svg><button class="primary" id="step"></button>')
let svg=$('trace')
function draw(){
svg.innerHTML='<circle cx="50" cy="50" r="48" stroke="#977443" fill="#101617"/><path stroke="#73634a" stroke-dasharray="2 2" fill="none" d="M'+pts.join(' L')+'"/>'+(step?'<path stroke="#fbd489" stroke-width="2" fill="none" d="M'+pts.slice(0,step).join(' L')+'"/>':'')+pts.slice(0,-1).map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="1.5" fill="#b9a681"/>').join('')+'<circle cx="'+pts[step][0]+'" cy="'+pts[step][1]+'" r="5" fill="#f4c77d"/><text x="'+pts[step][0]+'" y="'+(pts[step][1]+2)+'" text-anchor="middle" fill="#101010" font-size="7">'+(step+1)+'</text>'
$('step').textContent='Trace point '+(step+1)+' of '+pts.length}
function hit(){
tone(350+step*45)
if(++step<pts.length)return draw()
state.signature={...draft};save();D.close();reset()
done()}
$('step').onclick=hit
svg.onpointerdown=e=>{svg.setPointerCapture(e.pointerId);check(e)}
svg.onpointermove=e=>{if(e.buttons)check(e)}
function check(e){if(step>=pts.length)return;let r=svg.getBoundingClientRect(),[x,y]=pts[step];if(Math.hypot((e.clientX-r.left)*100/r.width-x,(e.clientY-r.top)*100/r.height-y)<8)hit()}
draw()}
function start(){
const draft={...current,f:state.finish};reset();const trial=[draft,{...draft,m:(draft.m+1)%names.length},{...draft,f:(draft.f+1)%3}]
for(let i=2;i;i--){let j=Math.floor(Math.random()*(i+1));[trial[i],trial[j]]=[trial[j],trial[i]]}
panel.innerHTML='<small>GUILD TRIAL</small><h1>Find your work</h1><p>Compare all three pieces. Look closely at the finish and your seal.</p><div class="row">'+['I','II','III'].map(n=>'<button class="choice">'+n+'</button>').join('')+'</div><p id="note" role="status"></p><button class="primary" id="pick">Identify & deliver</button><button class="sub" id="leave">Return to workshop</button>'
let buttons=panel.querySelectorAll('.choice'),chosen
buttons.forEach((b,i)=>b.onclick=()=>{chosen=i;buttons.forEach(a=>a.classList.toggle('selected',a===b));show(trial[i]);$('note').textContent=''})
$('leave').onclick=$('bench').onclick
buttons[0].click()
$('pick').onclick=()=>{
if(trial[chosen]!==draft){tone(170);$('note').textContent='Look again. The '+(trial[chosen].m===draft.m?'finish':'mark')+' is different.';return}
complete(true)}}
import {atelier} from './atelier'
import {portraits} from './portraits'
import {fresh,level} from './smithy'
import {workshop} from './workshop'
import {apprenticeSpawn,riverGate} from './riverGate'
import './menus.css'
import './guild.css'
import './workshop-ui.css'
import './commission-fights.css'
let shopState:import("./smithy").Shop
let studio:ReturnType<typeof atelier>,room:ReturnType<typeof workshop>
let current=null
function view(){
 studio.close()
 $('shop').hidden=true;document.querySelector('main').hidden=false
 resize()
}
function inspect(piece){
 if(reserved(shopState,piece.id))return home()
 const job=jobById(state,piece.commission?.orderId)
 if(job?.index!=null&&job!==state.active){selectJob(state,job);save()}
 current=piece;state.finish=piece.f||0;view();reset();work()
}
function home(){
 studio.close();current=null;room()
 if(shopState.apprentice?.morning==='pay'||shopState.apprentice?.training==='fuel')room.arrive()
}
function openCareer(career:Career=newCareer()){
state=career
shopState=state.shop??=fresh()
renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
renderer.setPixelRatio(Math.min(devicePixelRatio,2))
bindForgeViewer(renderer,forgeBlade)
restoreCustomers(state)
restoreProgress(state)
restoreSerials(state)
initShift(shopState)
restoreDiscovery(state)
restoreMail(state)
// Correct the old title on saved letters and receipts without recreating their terms or promises.
for(const record of [state.active,...(state.otherBriefs??[]),...state.archive]){
 if(record?.patronId==='mara'&&record.client==='Captain Mara')record.client='Lady Mara'
}
if((state.version??0)<14){
 if(state.count>=8&&state.skill>=15&&(shopState.shift?.rep??0)>=20)state.legacyCourt=true
 // Older builds attached the current letter automatically, without acceptance.
 for(const piece of [...shopState.pending,...shopState.items])if(piece.commission?.orderId?.startsWith('letter-'))delete piece.commission
}
studio=atelier(state,save,d=>{
 previewFamily=d.type
 if(d.tool!=null)displayTool(d.tool)
 else dress(d)
 if($('heat')){
   // Slot zero is the bare blade or forged head. The next style() rebuilds
   // the assembled model for Stock. Rotate and zoom about the steel itself.
   sword.position.set(0,0,0);sword.rotation.set(0,0,0);sword.scale.setScalar(1)
   sword.updateMatrixWorld(true)
   const box=new T.Box3()
   for(const part of sword.children){
     if(part.userData.slot!==0)part.visible=false
     if(part.visible)box.expandByObject(part,true)
   }
   box.getCenter(heatCenter);box.getSize(heatSize)
 }
 resize()
},portraits(renderer,scene),home,(root,item)=>room.inventoryActions(root,item),tone,reset,edit,()=>room.aside(),id=>room.visitWheel(id))
const opening=shopState.apprentice?.morning||shopState.apprentice?.training
const location=opening?{...riverGate,spawn:apprenticeSpawn}:riverGate
notices=commissionNotices(state,persistCareer)
room=workshop(location,state,shopState,save,tone,inspect,edit,job,()=>stored,()=>enabled,studio,notices)
window.addEventListener('pagehide',event=>{if(!event.persisted)room.dispose()})
document.body.classList.add('inGame')
room()
notices.refresh()
}
function startClock(){
 visibleSince=document.hidden?null:performance.now()
 document.addEventListener('visibilitychange',measure)
}
let lookSpeed=1
const resume=readCareer()
const restoring=history.state?.restoreCareer
if(restoring){
 const {restoreCareer,...rest}=history.state
 history.replaceState(rest,'')
}
if(commissionDemo||restoring||new URLSearchParams(location.search).get('career')==='1'){
 openCareer(resume)
 startClock()
 room.arrive()
 if(!resume && stored && state.customers)persistCareer()
}else{
 titleScreen(resume, async career=>{
   openCareer(career)
   await room.ready()
   // Keep the previous save until the new, named or imported career has rendered.
   if(!career||career!==resume){
     persistCareer()
     if(!stored)room()
   }
 },()=>{
   startClock()
   room.listen()
   room.arrive()
 })
}
controller(()=>room,padView,()=>lookSpeed)
