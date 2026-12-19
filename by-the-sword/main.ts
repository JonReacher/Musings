import {controller} from './controller'
import {edgeReply} from './grind-ui'
import {graphicsKey,quality} from './optics'
import '@fontsource/cinzel/latin-600.css'
import '@fontsource/eb-garamond/latin-400.css'
import './style.css'
import * as T from 'three'
import {sword,sun,names,emblems,style} from './sword'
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
const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
renderer.setPixelRatio(Math.min(devicePixelRatio,2))
let zoom=1,roll=.095,yaw=0,w,h,angle,scale,anchor=0,panX=0,panY=0
let previewFamily=0
const fingers=new Map()
function paint(){
sword.rotation.set(roll,yaw,angle,'ZYX')
sword.scale.setScalar(scale*zoom)
const offset=new T.Vector3(anchor,0,0).applyQuaternion(sword.quaternion).multiplyScalar(-scale*zoom)
sword.position.set(offset.x+panX,offset.y+panY+h*.015,0)
renderer.render(scene,camera)
$('zoom').textContent=Math.round(zoom*100)+'%'
$('hint').textContent=zoom>1?'Drag to pan':'Drag to rotate'
}
function padView({rx,ry,lx,ly,rt,lt,xHeld,dt}, heat:boolean){
 if(!heat&&(lt||rt))magnify(Math.exp((rt-lt)*dt*1.4))
 const [x,y]=heat?[0,0]:[lx,ly]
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
if(!canvas.clientWidth)return
w=canvas.clientWidth;h=canvas.clientHeight
const gallery=!$('atelier').hidden&&!$('heat')
const wide=gallery&&[1,2,4].includes(previewFamily)
const rise=gallery?Math.max(0,h-(wide?185:155))*(wide?.43:.72):h*.59
const span=wide?Math.min(w*.78,Math.max(h-110,80)*2.35):w*.83
angle=-Math.atan2(rise,span)
scale=Math.hypot(rise,span)/10
renderer.setSize(w,h,false)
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
magnify(dist(e)/dist(last),(other.offsetX+e.offsetX)/2,(other.offsetY+e.offsetY)/2)
}else if(zoom>1&&!e.shiftKey){panX+=dx;panY-=dy}
else{roll+=dy*.014;yaw+=dx*.008}
paint()}
canvas.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();yaw+=e.key==='ArrowRight'?.15:e.key==='ArrowLeft'?-.15:0;roll+=e.key==='ArrowUp'?.15:e.key==='ArrowDown'?-.15:0;paint()}}
let audio,enabled=true
function tone(f=470){
if(!enabled||!window.AudioContext)return
audio??=new AudioContext()
let a=audio.createOscillator(),g=audio.createGain()
a.frequency.value=f;a.connect(g);g.connect(audio.destination)
g.gain.value=.05;g.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+.7)
a.start();a.stop(audio.currentTime+.71)}
function volume(){
$('sound').innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none"><path d="M3 9H7L12 4V20L7 15H3Z '+(enabled?'M15 8Q19 12 15 16M18 4Q26 12 18 20':'M16 9L22 15M22 9L16 15')+'"/></svg>'}
volume();$('sound').onclick=()=>{enabled=!enabled;volume();tone()}
let finishes=['Moonsteel','Midnight','River mist'],gradients=['#697580,#f6fcff,#919fa8','#223241,#9aafcd,#364962','#817463,#efe8d5,#80796c']
function icon(i){return '<svg width="41" height="41" viewBox="0 0 100 100"><path fill="none" stroke="currentColor" stroke-width="4" d="M'+emblems[i].join(' L')+'"/></svg>'}
import {settleGifts} from './gifts'
import {saveVersion,commission,deliver,recordCommissionWork,evaluatePatron,rankAt,ranks,type Career,type Signature} from './career'
const key='makers-career-v2'
let state:Career={signature:null,skill:0,silver:0,count:0,archive:[],finish:0,royal:false}
let stored=true
try{
 const current=localStorage.getItem(key)
 if(current){
 state=JSON.parse(current)
 if(!state.version&&!localStorage.getItem('makers-before-09'))localStorage.setItem('makers-before-09',current)
}
 else state.archive=JSON.parse(localStorage.getItem('makers-v1')||'[]').map(({m,f,initials})=>({m,f,initials:initials||''}))
}catch{stored=false}
let visibleSince=document.hidden?null:performance.now()
function measure(){
 const now=performance.now()
 if(visibleSince!=null)state.playMs=(state.playMs??0)+now-visibleSince
 visibleSince=document.hidden?null:now
}
document.addEventListener('visibilitychange',measure)
function save(){
 measure()
 if(state.shop?.shift){
   settleGifts(state)
   recordCommissionWork(state)
   if(state.shop.pending.some(p=>p.type===0))state.firstSwordMs??=state.playMs
 }
 state.version=saveVersion
 try{localStorage.setItem(key,JSON.stringify(state));stored=true}catch{stored=false}
}
const rank=()=>rankAt(state.skill)
const job=()=>commission(state)
const label=(d:Signature)=>names[d.m]+(d.initials?' · '+d.initials:'')
function show(d){style(d.f,d.m,d.initials,d.wear??(current?.wear||0),d.parts||current?.parts,d.type??current?.type??0);paint()}
function modal(html){article.innerHTML=html;D.showModal()}
$('close').onclick=()=>D.close()
$('bench').onclick=()=>home()
$('help').onclick=()=>{modal(`<small>WORKSHOP GUIDE</small>
<p><label>Workshop graphics <select id="graphics"><option value="auto">Automatic</option><option value="low">Performance</option><option value="medium">Balanced</option><option value="high">High</option></select></label> <span id="graphicsStatus"></span></p><p><label>Controller look speed <select id="lookSpeed"><option value="0.6">Slow</option><option value="1">Normal</option><option value="1.5">Fast</option></select></label></p>
<button class="sub" id="guideSound"></button>
<h2>Xbox controller</h2>
<p>Connect a standard controller, press a button and release it. Use LB and RB for categories, LT and RT for pages, parts or stock. Move with the D-pad or right stick. A selects, B returns. Scroll long lists with the left stick. Menu opens this guide.</p>
<p>On a keyboard use Q and E for categories, Z and C for the next layer and the arrow keys or WASD to move. Enter selects and Escape goes back. You can also click any heading or item.</p>
<p>Walk with the left stick and look with the right. Hold LT for precision or click the right stick to level the view. Cycle stations with LB and RB. A or RT uses the displayed station. D-pad up toggles labels. D-pad down opens your collection. X opens Inventory, Y the journal and View the map.</p>
<p>In Stock and inspection hold X to inspect. Rotate with the right stick, zoom with the triggers and pan a close-up with the left stick. During work follow the controls below the bench. At the knight use X, Y or RT to swing.</p>
<h2>Your first shift</h2><p>Walk in through the gap in the woven fence, or select a station to walk there. Use WASD to walk, move the mouse to look and press E near a station. Tap Alt to toggle the cursor. Click the workshop for continuous mouse capture and press Esc to release. On touchscreens use the left stick and swipe to look. J opens the journal with routes to every station. H hides labels. Accept Osric’s working knife in the journal. Make nails at Forge → Tools to train and choose your mark. Rest at the cot and visit Trade for daily salvage.</p>
<p>Trace your mark once. Each new commission bears it automatically. Choose Mark in the workshop to update it. Earlier pieces keep their original signatures.</p>
<p>Deliver for 1 guild point or pass the optional guild trial for 2. Match a patron’s preferred finish for 5 extra silver. Select your rank to see unlocks.</p>
<p>Drag to rotate, scroll or pinch to zoom, then drag to pan. Shift-drag or use the arrow keys on the sword to rotate a close-up.</p>
<p>At Forge, choose parts and start work. Resume unfinished pieces from the journal. Inspect or sell finished work in Stock. Progress is stored in this browser.</p>`)
 const sound=$('guideSound')
 const soundLabel=()=>sound.textContent='Workshop sound · '+(enabled?'On':'Off')
 soundLabel()
 sound.onclick=()=>{$('sound').click();soundLabel()}
 const speed=$('lookSpeed')
 speed.value=String(lookSpeed)
 speed.onchange=()=>{lookSpeed=Number(speed.value)}
 const select=$('graphics') as HTMLSelectElement
 select.value=quality()
 select.onchange=()=>{
 try{localStorage.setItem(graphicsKey,select.value);$('graphicsStatus').textContent='Applies on reload.'}
 catch{$('graphicsStatus').textContent='Storage unavailable.'}
 }
}
function status(){
 const r=rank(),next=ranks[r+1]
 return `<button id="career"><span>${ranks[r].name} ›</span><span>${state.silver} silver</span></button>
 <div class="track"><div style="width:${next?100*(state.skill-ranks[r].skill)/(next.skill-ranks[r].skill):100}%"></div></div>
 <div class="by stats">${state.skill} guild points · ${next?next.skill-state.skill+' to '+next.name:'All marks unlocked'}</div>
 ${stored?'':'<p>Storage unavailable. Progress lasts for this session only.</p>'}`
}
function roadmap(){
 modal('<small>GUILD REGISTER</small><h2>Mark progression</h2><p>'+state.skill+' guild points · '+state.count+' delivered · '+state.silver+' silver</p>'+ranks.map((r,i)=>`
 <div class="tier ${i>rank()?'locked':''}"><div class="label">${r.name}<span>${r.skill} guild points · ${i?i+' letter'+(i>1?'s':''):'No letters'}</span></div>
 <div class="row">${r.marks.map(m=>icon(m)).join('')}</div></div>`).join('')+'<p>New briefs earn one point or two with the trial. Repeated work needs excellence after two deliveries. Read court requirements in the journal.</p>')
}
function connect(){ $('career').onclick=roadmap }
function work(){
 if(!current)return home()
 if(!state.signature)return edit()
 const j=job()
 const result=evaluatePatron(j,{...current,f:state.finish},shopState.day)
 if(!state.active||!result.accepted){
 panel.innerHTML=status()+'<h1>'+current.name+'</h1><p>'+(!state.active?'Accept a brief in the journal first.':result.verdict)+'</p><button class="primary" id="keepPiece">Keep in stock</button>'
 $('keepPiece').onclick=home;connect();show(current);return}
 panel.innerHTML=status()+`<small>${current.quality.toUpperCase()} · COMMISSION &nbsp; ${String(state.count+1).padStart(2,'0')}</small><h1>${j.title}</h1>
 <p>“${j.brief}”</p><div class="by">— ${j.client}</div>
 <div class="label">Finish<span>${finishes[state.finish]}</span></div><div class="row">${gradients.map((g,i)=>`<button title="${finishes[i]}" aria-pressed="${i===state.finish}" class="metal choice ${i===state.finish?'selected':''}" style="background:linear-gradient(130deg,${g})"></button>`).join('')}</div>
 <div class="by">${result.checks.map(c=>c.key+' '+c.score).join(' · ')} · ${result.late?'Late · no premium':'+5 silver for '+finishes[j.finish]}</div>
 <button id="edit">${icon(current.m)}<span>${label(current)}</span><span>Keep in stock ›</span></button>
 <button class="primary" id="deliver">Deliver · ${result.paid} silver</button>
 <button id="trial" class="sub">Guild trial · +1 bonus guild point</button>`
 connect()
 panel.querySelectorAll('.metal').forEach((b,i)=>b.onclick=()=>{state.finish=i;current.f=i;save();tone();work();panel.querySelectorAll('.metal')[i].focus()})
 $('edit').onclick=home
 $('deliver').onclick=()=>complete(false)
 $('trial').onclick=start
 show({...current,f:state.finish})
}
function edit(){
 current=null;view();reset()
 let draft={...(state.signature||{m:16,initials:''})}
 const r=rank(),allowed=ranks.slice(0,r+1).flatMap(t=>t.marks)
 panel.innerHTML=status()+`<small>SMITH’S SIGNATURE</small><h1>${state.signature?'Change your mark':'Choose your mark'}</h1>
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
 $('sign').onclick=()=>inscribe(draft)
 $('cancel').onclick=state.signature?()=>{reset();work()}:roadmap
 preview()
}
$('library').onclick=()=>{
 const items=state.archive
 modal('<small>WORKSHOP ARCHIVE</small><h2>Collection</h2>'+(items.length?items.map((d,i)=>`<button class="entry">${icon(d.m)}<div>${d.title||'Prototype'} · #${items.length-i}<div class="by">${finishes[d.f]} · ${label(d)}</div></div></button>`).join(''):'<p>Deliver your first commission to display it here.</p>'))
 article.querySelectorAll<HTMLButtonElement>('.entry').forEach((b,i)=>b.onclick=()=>{
 D.close();current=null;view();reset()
 const d=items[i];show(d)
 panel.innerHTML=`<small>COLLECTION · #${items.length-i}</small><h1>${d.title||'Prototype'}</h1><p>${d.client||'From your original workshop'}</p><div class="by">${d.quality||''}</div>
 <div class="divider"></div><p>${finishes[d.f]} · ${label(d)}</p>${d.paid?`<p>${d.paid} silver · +${d.gain} guild points${d.standing==null?'':`<br>+${d.trustGain} trust · +${d.standing} standing in ${d.regionId}`}</p>`:''}
 <button class="primary" id="back">Return to workshop</button>`
 $('back').onclick=$('bench').onclick})
}
function complete(trial:boolean){
 const old=rank(),j=job()
 if(!state.active||!current||!shopState.items.includes(current))return
 const next=deliver(state,trial,current)
 Object.assign(state,next);measure();if(current.type===0)state.firstSwordDeliveryMs??=state.playMs;current=null;save();tone(780)
 const d=next.archive[0]
 reset();show(d)
 panel.innerHTML=status()+`<small>COMMISSION DELIVERED</small><h1>${j.title}</h1><p>“${d.verdict}${edgeReply(d.results?.grind)}”</p><div class="by">— ${j.client}</div>
 <div class="divider"></div><p>+${d.paid} silver &nbsp; · &nbsp; +${d.gain} guild points<br>+${d.trustGain} trust · +${d.standing} standing in ${d.regionId}</p>
 ${old<rank()?`<button class="promotion" id="upgrade">Promoted to ${ranks[rank()].name}<br><span>${ranks[rank()].marks.length} new symbols · ${rank()} initial${rank()>1?'s':''} ›</span></button>`:''}
 <button class="primary" id="back">Return to workshop →</button>`
 connect();if($('upgrade'))$('upgrade').onclick=edit
 $('back').onclick=work
}
function inscribe(draft:Signature){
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
if(!room.follow('mark','Your mark is ready'))work()}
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
import {portrait} from './sword'
import {fresh,level,migrate} from './smithy'
import {workshop} from './workshop'
import {riverGate} from './riverGate'
import './menus.css'
import './guild.css'
const shopState:import("./smithy").Shop=state.shop??=fresh()
let current=null
function view(){
 studio.close()
 $('shop').hidden=true;document.querySelector('main').hidden=false
 resize()
}
function inspect(piece){
 current=piece;state.finish=piece.f||0;view();reset();work()
}
migrate(shopState)
if((state.version??0)<14){
 if(state.count>=8&&state.skill>=15&&(shopState.shift?.rep??0)>=20)state.legacyCourt=true
 // Older builds attached the current letter automatically, without acceptance.
 for(const piece of [...shopState.pending,...shopState.items])if(piece.commission?.orderId?.startsWith('letter-'))delete piece.commission
}
const studio=atelier(state,save,d=>{
 previewFamily=d.type
 style(d.f||0,d.m??16,d.initials,d.wear||0,d.parts,d.type)
 resize()
},(d,i)=>portrait(renderer,scene,d,i),home,inspect,tone,reset,job,(step,msg)=>room.follow(step,msg))
const room=workshop(riverGate,state,shopState,save,tone,inspect,edit,job,()=>stored,()=>enabled,studio)
window.addEventListener('pagehide',event=>{if(!event.persisted)room.dispose()})
function home(){studio.close();current=null;room(!!shopState.pending.length)}
room(!!shopState.pending?.length || (!state.count && level(shopState)<30))
let lookSpeed=1
controller(room,padView,()=>lookSpeed)
