import {territoryStatus} from './inferno/strip.js'
import {padLayout,promptFor} from './bindings.js'
import {$,ico,key,logo,esc} from './ui.js'
import {Chart,CHART_SIZE,ALPHA,BRAVO,FOE,GOLD,goalColor} from './cartography.js'
import {currentStage,goalStatus,goalTask,goalHint,goalRadius,operationClock,reserveLabel,stageRule} from './operation-ui.js'
import {MAX_HP} from './combat.js'
import {KITS,TOOLS,VEHICLES,kitCode,kitName} from './kits.js'
import {modes,leaders,roes,groups,groupOf,lookPoint,activeRule} from './sim.js'
import {dist,dist2,pos,bearing,clamp,BOUND,fieldTypes} from './world.js'
import {actions,unavailable,MAX_STOPS,routeRule,stagedLabel,sameRoute,selectedPairs,squadRoutes,canChangeStop} from './orders.js'
import {livePairs} from './commands.js'
import {flankPoint,waypoint} from './tactics.js'
import {groupButtons,dial,selectSector} from './wheel.js'

import {wheelDirection} from './gamepad.js'
import {RECON_SECONDS} from './recon.js'
import {SEARCH_SECONDS,intelCount,intelExit,intelLabel,nearCase} from './intel.js'

export const planPages=[
  {label:'Movement',ids:['route','recon','moveRoute','undoPoint']},
  {label:'Engagement',ids:['free','sync','silent','return']},
  {label:'Coordination',ids:['go','stage','clear','clearDraft']}
]
const planText={
  route:{label:'Waypoint',verb:'Add stop',help:'Plot a stop. Set the travel fire rule in Engagement, then use Move route.'},
  recon:{verb:'Add recon',help:'Scan for '+RECON_SECONDS+' s en route or stay at the last stop. Report sightings and defend only.'},
  moveRoute:{verb:'Send',help:'Start the route with its travel rule. A final recon point stays on watch.'},
  undoPoint:{verb:'Undo',help:'Remove the last planned point. Staged routes stay intact.'},
  free:{verb:'Set rule',help:'Travel rule · Engage visible threats on the way. Recon stops defend only.'},
  sync:{verb:'Set rule',help:'Travel rule · Wait for your shot. ID guards in the field for assigned shots.'},
  silent:{verb:'Set rule',help:'Travel rule · Stay silent even under fire on the way. Recon stops defend only.'},
  return:{verb:'Set rule',help:'Travel rule · Fire back only after the enemy shoots. Recon stops defend only.'},
  go:{verb:'Execute',help:'Send all staged orders for both leaders together. Unstaged drafts stay put.'},
  stage:{label:'Stage route',verb:'Stage',help:'Save a copy of the stops and fire rule. Use Execute to send it later.'},
  clear:{label:'Unstage',verb:'Unstage',help:'Cancel standby for this selection. Keep the planned stops.'},
  clearDraft:{verb:'Clear',help:'Remove draft stops and the travel rule. Keep active and staged orders.'}
}
const travelKeys={free:'free',sync:'sync',silent:'hold',return:'return'}
const routeEdit=id=>id==='route'||id==='recon'
const ruleName=o=>roes[routeRule(o)]
const commandName=id=>planText[id].label||actions[id][0]
const countStops=n=>n+(n===1?' stop':' stops')
const groupName=(sim,side,group)=>!group&&sim.operation&&sim.squads[side].some(u=>u.waiting)?'All active':groups[group]
export function gridRef(p,bound=BOUND){
  const index=v=>clamp(Math.floor((v+bound)*4/bound),0,7)
  return String.fromCharCode(65+index(p.x))+(index(p.z)+1)
}
export function stickMove(p,x,z,dt,bound=BOUND){
  const d=Math.min(1,Math.hypot(x,z))
  const speed=dt*(23+55*d)*bound/BOUND
  return pos(clamp(p.x+x*speed,1-bound,bound-1),clamp(p.z+z*speed,1-bound,bound-1))
}
// On a kilometre map a checkpoint is only a few pixels wide. Use the same
// point for the preview and the order. Never give away a notebook location.
function routeCheckpoint(sim){
  if(!sim.operation||sim.notebook)return
  const {goals}=currentStage(sim.operation)
  const search=goals.find(g=>g.holdPoint&&!g.done)
  return search&&goals[search.after-1]
}
function snapSite(sim,p,id){
  if(id==='recon')return nearCase(sim,p,4)
  const post=id==='route'&&routeCheckpoint(sim)
  return post&&dist2(post,p)<7**2?post:null
}
const routeGoal=(sim,p,id)=>waypoint(sim.world,snapSite(sim,p,id)??p)
function equipment(u){
  const kit=KITS[u.kit]
  return `${kitName(kit)} · ${TOOLS[kit.tool].name} ×${u.charges}`
}
function unitNames(sim,side,k){
  if(k===1&&sim.operation?.support===0)return '<span class="tm-member muted">No second pair</span>'
  return sim.squads[side].slice(k*2,k*2+2).map(u=>{
    const {name,hp,dead,slot}=u
    if(u.waiting)return `<span class="tm-member muted">${esc(name)} <span class="tm-kit">${kitCode(u)}</span></span>`
    const percent=100*clamp(hp/MAX_HP,0,1)
    const color=percent<35?'low':percent<65?'mid':''
    const id=hp>0&&sim.sync[side].assignments[slot]
    return `<span class="tm-member ${color}" title="${equipment(u)}">${esc(name)}${id?`<b class="tm-id">${id}</b>`:''}
      <span class="tm-kit">${kitCode(u)}${hp>0?'·'+u.charges:''}</span>
      <span class="tm-hp" aria-label="${hp} health"><i style="width:${percent}%"></i></span>${dead?'KIA':hp<=0?ico('med',13):''}</span>`
  }).join('')
}
function partnerPanel(sim,side){
  if(sim.players.length<2)return ''
  const other=1-side
  const lead=sim.players[other]
  return `<div class="tm-other ${other?'sky':'sea'}">
    ${ico('radio',19)} <b title="${equipment(lead)}">${leaders[other]} · ${kitCode(lead)}</b>
    ${lead.hp<=0?'<span class="red">Leader down</span>':sim.teams[other].map((o,k)=>`<span>${k+1} · ${sim.squads[other][2*k].waiting?reserveLabel(sim.operation):o.ready?'Stand by':o.staged?'Staged':modes[o.mode]}</span>`).join('')}
  </div>`
}
function routeLine(c,px,route,color,scale){
  c.beginPath()
  for(const q of route)c.lineTo(px(q.x),px(q.z))
  c.strokeStyle=color;c.lineWidth=2.7*scale;c.setLineDash([9*scale,7*scale]);c.stroke();c.setLineDash([])
}
function labelHeight(px,cursor,sim,x,w,top,bottom,scale,room,labels){
  const z=px(cursor.z),occupied=[]
  if(sim.operation){
    if(!sim.notebook)for(const g of currentStage(sim.operation).goals)occupied.push([px(g.x),px(g.z)])
  }else if(sim.territory){
    const zone=sim.map.battlefield.territory
    occupied.push([px(zone.x),px(zone.z)])
  }else if(sim.intel){
    for(const site of sim.intel)occupied.push([px(site.x),px(site.z)])
    occupied.push([px(sim.extract.x),px(sim.extract.z)])
  }else{
    const at=px(sim.prisoner.z),exit=px(sim.extract.z)
    occupied.push([px(sim.prisoner.x),at+(at<44?32:-29)],[px(sim.extract.x),exit+(exit>900?-48:47)])
  }
  for(const o of sim.teams)for(const {points} of squadRoutes(o)){
    for(const p of points)occupied.push([px(p.x),px(p.z)])
  }
  for(const p of sim.reports)if(p.kind!=='guard')occupied.push([px(p.x),px(p.z)])
  for(const p of sim.friendlies)if(!p.waiting)occupied.push([px(p.x),px(p.z)])
  const offsets=room&&scale<1?[101,-101,136,-136,72,-72]:[43,-43,72,-72,101,-101]
  for(const offset of offsets){
    const y=z+offset*scale
    if(labels?.some(box=>Math.abs(x-box.x*scale)<w/2+box.half*scale&&Math.abs(y-box.y*scale)<(22+box.high)*scale))continue
    if(y>=top+21*scale&&y<=bottom-21*scale&&occupied.every(([u,v])=>Math.abs(x-u)>w/2+28*scale||Math.abs(y-v)>29*scale))return y
  }
  return z+(z>bottom-70*scale?-43:43)*scale
}
function fan(c,{X:px,S},origin,mark,color){
  const angle=bearing(origin,mark)-Math.PI*.5
  const x=px(origin.x),z=px(origin.z),r=18*S
  c.save()
  c.strokeStyle=color;c.lineWidth=1.9
  c.beginPath();c.moveTo(x,z);c.arc(x,z,r,angle-1.02,angle+1.02);c.closePath()
  const gradient=c.createRadialGradient(x,z,0,x,z,r)
  gradient.addColorStop(0,color+'56');gradient.addColorStop(1,color+'05')
  c.fillStyle=gradient;c.fill();c.globalAlpha=.55;c.stroke()
  c.restore()
}
export function nearestGuard(sim,p){
  let guard=null,range=2.6**2
  for(const g of sim.guards){
    if(g.hp<=0||g.known<=0)continue
    const d=dist2(g,p)
    if(d<range){guard=g;range=d}
  }
  return guard?{...p,id:guard.id}:p
}
function soldierAt(sim,side,p){
  let nearest=1.62**2,soldier=null
  for(const u of sim.squads[side]){
    if(u.dead)continue
    const d=dist2(u,p)
    if(d<nearest){nearest=d;soldier=u}
  }
  if(!soldier&&dist2(sim.players[side],p)<2.1**2)soldier=sim.players[side]
  return soldier
}
export function friendlyIcon(sim,side,p){
  const u=soldierAt(sim,side,p)
  return u?u.role==='leader'?0:groupOf(u)+1:-1
}
export function previewRoute(sim,side,k,dest,tool){
  const o=sim.teams[side][k]
  const first=sim.squads[side].find(a=>groupOf(a)===k&&a.hp>0)
  if(!first)return []
  if(routeEdit(tool)&&o.draft.length>=MAX_STOPS)return []
  const from=routeEdit(tool)&&o.draft.length?o.draft.at(-1):pos(first.x,first.z)
  const goal=routeEdit(tool)?routeGoal(sim,dest,tool):sim.world.safe(dest)
  if(!goal)return []
  if(routeEdit(tool)&&o.draft.length&&dist2(from,goal)<.25)return []
  let waypoints=[]
  if(tool==='flankL'||tool==='flankR'){
    const via=flankPoint(sim.world,from,goal,tool==='flankR')
    if(via)waypoints=[via]
  }
  const route=[from]
  for(const stop of [...waypoints,goal]){
    const path=sim.world.nav.path(route.at(-1),stop)
    if(!path.length)return []
    route.push(...path)
  }
  return route
}

// The immediate field order, an editable route and a frozen standby order
// can coexist. Show which plan a change affects before the player commits.
function pairPlan(o,time){
  const live=o.mode==='recon'?'Recon'+(o.reconUntil?' '+Math.max(0,Math.ceil(o.reconUntil-time))+'s':''):
    o.mode==='move'?(o.paused?'Paused':'Moving')+' · '+countStops(o.points.length):modes[o.mode]
  const draft=o.draft.length?countStops(o.draft.length)+(o.draft.some(p=>p.recon)?' · Recon':''):'Draft'
  const staged=o.staged
  if(staged){
    const saved=staged.points?countStops(staged.points.length)+' · '+roes[staged.roe]:stagedLabel(staged)
    const fresh=staged.points&&sameRoute(o.draft,staged.points)&&routeRule(o)===staged.roe
    return '<span class="orange">Staged · '+saved+'</span>'+(!fresh&&(o.draft.length||o.draftRoe)?' <i>Draft changed</i>':'')
  }
  if(o.draft.length||o.draftRoe)return (o.ready?'Standby · ':'')+draft+' · '+ruleName(o)
  return (o.ready?'Standby':live)+' · '+activeRule(o)
}
function pairStatus(sim,side,k,o){
  if(sim.squads[side][k*2].waiting)return reserveLabel(sim.operation)
  const site=sim.intel?.find(s=>s.search?.side===side&&s.search.pair===k)
  if(!site)return pairPlan(o,sim.time)
  if(site.search.blocked)return '<span class="red">'+site.code+' · Exposed</span>'
  return '<span class="sea">'+site.file+' · '+Math.floor(site.search.elapsed/SEARCH_SECONDS*100)+'%</span>'
}
function ordersPanel(sim,side,group){
  return sim.teams[side].map((o,k)=>`<button class="tm-pair ${!group||group===k+1?'tm-current':''}" data-do="map-group" data-group="${k+1}" aria-label="Select pair ${k+1}">
    <span class="tm-number">0${k+1}</span>
    <span class="tm-members">${unitNames(sim,side,k)}</span>
    <span class="tm-mode">${pairStatus(sim,side,k,o)}</span>
  </button>`).join('')
}
function hints(entries){
  return entries.map(([shortcut,label])=>`<span class="hint tm-${shortcut.toLowerCase().replace(/[^a-z]/g,"")}">${key(shortcut)} ${label}</span>`).join('')
}
function shared(pairs,fn,mixed='Mixed'){
  const values=pairs.map(fn)
  return values.every(n=>n===values[0])?values[0]:mixed
}

export class MapUI{
  constructor(app){this.app=app;this.cursor=pos(0,0)}
  get ids(){return planPages[this.page].ids}
  get tool(){return this.ids[this.slot]}
  show(){
    const app=this.app,{sim,side}=app
    if(this.currentSim!==sim){
      const {yaw,pitch}=app.input.sight()
      this.currentSim=sim;this.cursor=lookPoint(sim,sim.players[side],yaw,pitch)
    }
    this.page=0;this.slot=0;this.axis=-1;this.waitCenter=false;this.cancelFlick()
    this.zoom=1;this.focus=pos(0,0);this.pan=null
    this.pointerInside=false;this.preview=[null,null];this.timer=0
    $('#screen').innerHTML=`
      <header class="bar tm-header">
        <div class="bar-title"><span class="orange">${logo}</span><h1>Tactical map</h1><span class="muted bar-sub">${esc(sim.map.name)}</span></div>
        <span class="tm-receipt" role="status"></span>
        <div class="row"><span class="tm-live mono"></span>
        <button data-do="map-resume" class="btn slim"><kbd id="tm-back-key"></kbd> Close map</button></div>
      </header>
      <div class="tm-layout">
        <section class="tm-map${sim.intel?' tm-village':sim.operation&&!sim.notebook?' tm-operation':''}">
          <div class="tm-heading"><div class="tm-objective"></div><span class="tm-grid mono"></span>
            <button class="tm-zoom hint" data-do="map-zoom"></button>
          </div>
          ${sim.operation&&!sim.notebook?`<aside class="tm-rail">
            <div class="tm-locate">${ico('target',17)} Locate objective</div>
            <div class="tm-goals" role="group" aria-label="Current objectives. Select one to locate it."></div>
          </aside>`:''}
          <div class="tm-surface"><div class="chart-wrap tm-chart">
            <canvas id="tm-canvas" aria-label="Live tactical map. Select a route point or a pair."></canvas>
          </div></div>
          <div class="tm-hints"></div>
          <div class="tm-orders"></div>
          <div class="tm-partner"></div>
        </section>
        <section class="tm-control" aria-label="Plan squad orders">
          <div class="tm-groupbar"><div class="tm-groups"></div><span class="tm-pad-pair hint"></span></div>
          <div class="tm-pages rw-pages" role="group" aria-label="Planning menus">
            ${planPages.map((p,i)=>`<button data-do="map-page" data-page="${i}">${p.label}</button>`).join('')}
            <button class="tm-next" data-do="map-next"></button>
          </div>
          <div class="tm-plan"></div>
          <div class="tm-dial"></div>
          <div class="tm-detail" aria-live="polite"></div>
          <div class="tm-keys"></div>
        </section>
      </div>`
    const canvas=$('#tm-canvas')
    this.chart=new Chart(canvas,sim.map,true)
    this.cursorLabel=$('.tm-grid')
    this.receipt=$('.tm-receipt');this.receiptTime=0
    this.summary=$('.tm-orders');this.ally=$('.tm-partner')
    this.goals=$('.tm-goals');this.stage=null
    this.plan=$('.tm-plan');this.objective=$('.tm-objective');this.live=$('.tm-live')
    this.detail=$('.tm-detail');this.keys=$('.tm-keys');this.dial=$('.tm-dial')
    this.cache={}
    canvas.addEventListener('pointermove',e=>{
      if(this.pan&&(this.pan.id==null||this.pan.id===e.pointerId)){
        const {x,y,focus}=this.pan,dx=x-e.clientX,dy=y-e.clientY
        this.pan.drag||=Math.hypot(dx,dy)>4
        if(this.pan.drag){
          const b=this.chart.bound,max=b*(1-1/this.zoom)
          const step=2*b/(canvas.getBoundingClientRect().width*this.zoom)
          this.focus=pos(clamp(focus.x+dx*step,-max,max),clamp(focus.z+dy*step,-max,max))
          this.moved=true
        }
      }
      this.pointerInside=true;this.pointOnMap(e)
    })
    canvas.addEventListener('pointerleave',()=>{this.pointerInside=false})
    canvas.addEventListener('lostpointercapture',e=>{if(this.pan?.id===e.pointerId)this.pan=null})
    canvas.addEventListener('pointerdown',e=>{
      e.preventDefault()
      app.input.device(false)
      this.pointerInside=true;this.pointOnMap(e)
      app.input.pointerDown(e)
    })
    canvas.addEventListener('pointerup',e=>app.input.up(e))
    canvas.addEventListener('pointercancel',()=>{this.pan=null;app.input.router.reset();app.input.physical.clear()})
    this.dial.addEventListener('pointermove',e=>{
      const node=e.target.closest('[data-slot]')
      if(node&&e.pointerType==='mouse')this.select(+node.dataset.slot,false)
    })
    this.paintWheel();this.update()
  }
  panInput(down,e,tap){
    const {app}=this,sim=app.sim
    if(!down){
      if(this.pan&&!this.pan.drag)app.order('mark',this.cursor)
      this.pan=null
      return
    }
    // A key held over the map drags from the current pointer, just like
    // a mouse button. Tap actions are resolved after pointer release.
    if(!tap&&this.pointerInside&&(sim.intel||sim.operation||this.chart.wide)&&this.zoom>1){
      const id=e?.pointerId
      this.pan={id,x:this.pointerX,y:this.pointerY,focus:this.focus}
      if(id!=null)e.target.setPointerCapture(id)
    }else app.order('mark',this.cursor)
  }
  pointerAction(){
    const group=this.pickPair(false)
    if(group>=0)this.app.setGroup(group)
    else this.issue(this.tool==='recon'?'recon':'route')
  }
  update(){
    const app=this.app
    if(app.screen!=='map'||!this.chart)return
    $('.tm-groups').innerHTML=groupButtons(app,'map')
    this.wholeLabel=app.sim.operation&&$('.tm-groups [data-group="0"] span')
    $('.tm-pad-pair').innerHTML=app.pad?(app.settings.cyclePairs?key(promptFor(app.settings,'pair1 pair2',true,'← →'))+' Cycle pairs':'Repeat for all'):''
    $('.tm-next').innerHTML=key(app.input.label('mapNext'))+' Next menu'
    this.zoomLabel()
    $('#tm-back-key').textContent=app.input.label(app.pad?'mapClose':'map')
    this.frame(.1)
  }
  paintWheel(){
    for(const button of document.querySelectorAll('.tm-pages [data-page]')){
      const current=+button.dataset.page===this.page
      button.classList.toggle('current',current)
      button.setAttribute('aria-pressed',String(current))
    }
    this.dial.innerHTML=dial(this.ids,{planning:planText,selection:this.slot})
    this.center=this.dial.querySelector('.rw-center')
    this.sectors=[...this.dial.querySelectorAll('.rw-sector')]
    this.cache.center=null
    selectSector(this.dial,this.slot)
  }
  action(id,b){
    switch(id){
      case 'map-group':this.app.setGroup(+b.dataset.group);break
      case 'map-resume':this.app.toggleMap();break
      case 'map-page':this.nextPage(+b.dataset.page);break
      case 'map-next':this.nextPage();break
      case 'map-zoom':this.toggleZoom();break
      case 'map-goal':this.locateGoal(+b.dataset.goal);break
      case 'map-confirm':this.issue();break
      case 'map-order':this.select(+b.dataset.slot,false);this.issue();break
    }
  }
  nextPage(page=(this.page+1)%planPages.length){
    this.cancelFlick()
    this.waitCenter||=this.axis>=0
    this.page=page;this.slot=0
    const {sim,side,group}=this.app,pairs=livePairs(sim,side,group)
    if(page===1&&pairs.length)this.slot=Math.max(0,this.ids.findIndex(id=>travelKeys[id]===routeRule(pairs[0])))
    if(page===2&&!sim.teams.some(team=>team.some(o=>o.staged)))this.slot=1
    this.paintWheel();this.app.sound.tick();this.frame(.1)
  }
  select(slot,rumble=true){
    if(!this.ids[slot]||slot===this.slot)return
    this.slot=slot;this.app.sound.tick()
    if(rumble)this.app.input.rumble()
    selectSector(this.dial,slot)
    this.frame(.1)
  }
  cycle(delta){this.select((this.slot+delta+4)%4)}
  pointOnMap(e){
    this.pointerX=e.clientX;this.pointerY=e.clientY
    this.aim(this.chart.fromEvent(e,undefined,this.focus,this.zoom))
  }
  get nextZoom(){
    const {terrain,wide,bound}=this.chart
    const levels=wide&&bound>500?[4,12,24]:wide&&bound>336?[3,6,12]:wide||terrain.arid?[3,6]:[2]
    return levels.find(z=>z>this.zoom)??1
  }
  zoomLabel(){
    const button=$('.tm-zoom'),large=this.chart.terrain.arid||this.chart.wide||!!this.app.sim.operation
    const action=large?(this.nextZoom===1?'Overview':'Zoom '+this.nextZoom+'×'):this.zoom===1?'Zoom in':'Zoom out'
    const {settings,input,pad}=this.app
    const hint=(id,original)=>promptFor(settings,id,pad,original)
    button.innerHTML=key(input.label('mapZoom'))+' '+action
    button.setAttribute('aria-pressed',String(this.zoom>1))
    $('.tm-hints').innerHTML=hints(this.app.pad?
      [[padLayout(settings).cursor,'Cursor'],[hint('mapFine','LT'),'Fine'],[hint('mapRoute','X'),'Waypoint'],[hint('mapUndo','Press RS'),'Undo']]:
      [[hint('mapPoint','Click'),'Plot stop'],[hint('mapRoute','Shift + click'),'Waypoint'],
        large&&this.zoom>1?[hint('mapPan','Right drag'),'Pan']:[hint('mapPan','Right click'),'Mark']])
  }
  toggleZoom(){
    this.pan=null
    // A hidden mouse cursor must still point to the same case if the
    // player zooms with Z and clicks without moving the mouse first.
    const anchor=(this.chart.terrain.arid||this.chart.wide||this.app.sim.operation)&&this.pointerInside&&!this.app.pad
    const offset=axis=>anchor?(this.cursor[axis]-this.focus[axis])*this.zoom:0
    const dx=offset('x'),dz=offset('z')
    this.zoom=this.nextZoom
    const max=this.chart.bound*(1-1/this.zoom),edge=this.chart.bound-1
    this.focus=pos(clamp(this.cursor.x-dx/this.zoom,-max,max),clamp(this.cursor.z-dz/this.zoom,-max,max))
    if(anchor)this.aim(pos(clamp(this.focus.x+dx/this.zoom,-edge,edge),clamp(this.focus.z+dz/this.zoom,-edge,edge)))
    this.zoomLabel();this.app.sound.tick();this.frame(.1)
  }
  // Centre the selected pin without issuing an order or moving a soldier.
  // Keep close views usable on a large field and clamp at the map edges.
  locateGoal(index){
    const {sim}=this.app
    const g=sim.operation&&currentStage(sim.operation).goals[index]
    if(!g||sim.notebook)return
    const {bound}=this.chart
    this.pan=null;this.pointerInside=false
    while(this.nextZoom>1&&bound*2/this.zoom>116)this.zoom=this.nextZoom
    const max=bound*(1-1/this.zoom)
    this.focus=pos(clamp(g.x,-max,max),clamp(g.z,-max,max))
    this.aim(pos(g.x,g.z))
    this.zoomLabel();this.app.sound.tick();this.frame(.1)
  }
  aim(p){
    if(this.cursor.x!==p.x||this.cursor.z!==p.z)this.moved=true
    this.cursor=nearestGuard(this.app.sim,p)
    // In the close view keep a generous margin for the cursor and its
    // label. Analog precision stays constant in screen pixels per second.
    if(this.zoom>1&&this.app.pad)for(const axis of ['x','z']){
      const half=this.chart.bound/this.zoom,margin=half*.625,edge=this.chart.bound-half
      this.focus[axis]=clamp(clamp(this.focus[axis],p[axis]-margin,p[axis]+margin),-edge,edge)
    }
    if(this.chart)this.cursorLabel.textContent=gridRef(p,this.chart.bound)+'  /  '+Math.round(dist(this.app.sim.players[this.app.side],p))+' m'
  }
  cancelFlick(){this.holding=false;this.flick=false}
  pad([x,y,h,v],b,press,off,direction,dt,blockLeft,blockRight){
    // The open dial is latched by default. LB is an optional hold / release
    // shortcut. It must never send a highlighted item left over from a tap.
    if(press(7))this.toggleZoom()
    if(!blockRight&&(h||v))this.aim(stickMove(this.cursor,h,v,dt*(b[6]?.16:1)/this.zoom,this.chart.bound))
    if(press(3)){
      this.waitCenter||=Math.hypot(x,y)>.2
      this.nextPage();return
    }
    if(press(4)&&!this.app.settings.toggle){this.holding=true;this.flick=false}
    if(Math.hypot(x,y)<.2)this.waitCenter=false
    const previous=this.axis
    this.axis=blockLeft||this.waitCenter?-1:wheelDirection(x,y,this.axis,4)
    if(this.axis>=0&&this.axis!==previous){
      this.flick=this.holding
      if(this.axis===this.slot&&this.flick)this.frame(.1)
      else this.select(this.axis)
    }
    if(direction===12||direction===13){
      this.waitCenter||=this.axis>=0;this.flick=this.holding
      this.cycle(direction===12?-1:1)
    }
    if(press(5))this.issue('stage')
    else if(press(11))this.issue('undoPoint')
    else if(press(2))this.issue('route')
    else if(press(0)||off(4)&&this.flick)this.issue()
    if(off(4))this.cancelFlick()
  }
  pickPair(add){
    if(add||this.app.pad||!this.pointerInside||this.cursor.id!=null)return -1
    if(snapSite(this.app.sim,this.cursor,this.tool))return -1
    return friendlyIcon(this.app.sim,this.app.side,this.cursor)
  }
  problem(id,pairs){
    const {sim,side,group}=this.app
    if(!sim.players[side].hp)return 'Wait for a revive.'
    if(id==='go')return sim.teams.some(team=>team.some(o=>o.staged))?'':'Stage an order first.'
    if(id==='clear')return selectedPairs(sim.teams[side],group).some(o=>o.ready||o.staged)?'':'Nothing on standby.'
    if(!pairs.length)return 'No soldier available. Select another pair.'
    return unavailable(id==='stage'?'moveRoute':id,pairs,routeEdit(id)?routeGoal(sim,this.cursor,id):null)
  }
  issue(id=this.tool){
    this.cancelFlick()
    const app=this.app,{sim,side,group}=app
    if(app.waiting)return
    const pairs=livePairs(sim,side,group)
    const why=this.problem(id,pairs)
    if(why){this.feedback(why);this.frame(.1);return}
    if(Object.hasOwn(travelKeys,id))app.command('planRoe',group,travelKeys[id])
    else if(id==='stage')app.order('moveRoute',null,false,true)
    else{
      const post=id==='route'&&snapSite(sim,this.cursor,id)
      app.order(id,post?pos(post.x,post.z):routeEdit(id)?this.cursor:null)
    }
    if(id==='moveRoute'&&this.tool===id&&!pairs.some(o=>o.ready)){
      this.waitCenter||=this.axis>=0
      this.slot=0;selectSector(this.dial,0)
    }
    this.frame(.1)
  }
  feedback(message){
    this.receipt.textContent=message
    this.receiptTime=2.7
  }
  describe(sim,side,group,pad,pairs){
    const staged=sim.teams.flat().filter(o=>o.staged).length
    const travel=pairs.length?shared(pairs,ruleName):'Unavailable'
    const steps=pairs.length?shared(pairs,o=>countStops(o.draft.length)+(o.draft.some(p=>p.recon)?' · '+o.draft.filter(p=>p.recon).length+' recon':''),'Split routes'):'—'
    this.html('plan',`<span>${ico('route',18)} ${steps}</span><span>Travel <b>${travel}</b></span><span class="${staged?'orange':''}">${staged} staged</span>`)
    const id=this.tool,choice=planText[id]
    for(const [i,node] of this.sectors.entries()){
      const cmd=this.ids[i],disabled=!!this.problem(cmd,pairs)
      if(node.getAttribute('aria-disabled')!==String(disabled))node.setAttribute('aria-disabled',String(disabled))
      node.classList.toggle('tm-applied',this.page===1&&pairs.some(o=>routeRule(o)===travelKeys[cmd]))
    }
    const ready=pairs.filter(o=>o.ready).length
    const why=this.problem(id,pairs)
    const changing=routeEdit(id)&&pairs.length&&pairs.every(o=>canChangeStop(o,id,routeGoal(sim,this.cursor,id)))
    let verb=why?'Locked':choice.verb
    if(!why&&changing)verb='Change'
    if(!why&&id==='moveRoute'&&ready)verb=ready===pairs.length?'Stage':'Split'
    const heading=commandName(id)
    const label=(id,original)=>promptFor(this.app.settings,id,pad,original)
    const select=padLayout(this.app.settings).select
    const confirm=this.flick?label('mapFlick',pad?'LB':'—'):label('mapConfirm',pad?'A':'Enter')
    this.html('center',`<button class="tm-${confirm.toLowerCase().replace(/[^a-z]/g,'')}" data-do="map-confirm" aria-label="${esc(verb+' · '+heading)}" ${why?'disabled':''}>
      <small>${groupName(sim,side,group)}</small>${why?ico('lock',26):key(confirm)}<strong>${this.flick&&!why?'Release':verb}</strong></button>`)
    let hint=why||choice.help
    if(!why&&changing)hint=id==='recon'?'Turn the last waypoint into a recon point. Keep its place in the route.':
      'Turn the last recon point into a regular waypoint. The pair will pass through.'
    if(!why&&sim.intel&&!sim.saved&&id==='recon'){
      const site=snapSite(sim,this.cursor,id)
      hint=site?'End the route here. Two soldiers copy the '+site.file.toLowerCase()+' in '+SEARCH_SECONDS+' s. Cover the pair.':
        'End a route on a gold case to send two soldiers to copy it. Other recon stops report sightings.'
      if(site?.search)hint=site.search.blocked?'The case is exposed. Clear or suppress the guard to resume copying.':
        'Copy in progress. Keep the case covered until the marker turns green.'
      else if(site&&![0,1].some(k=>(!group||k+1===group)&&sim.squads[side].slice(k*2,k*2+2).every(a=>a.hp>0)))
        hint='Copying needs two soldiers in the same pair. Revive a casualty, switch pairs or go with a teammate.'
    }
    if(!why&&!changing&&sim.intel&&!sim.saved&&id==='route')
      hint=(pad?'Select Recon point':'Press '+label('mapRight','→')+' for Recon')+' on a gold case to send a pair to copy it. Use Move route to start.'
    const post=routeCheckpoint(sim)
    if(!why&&!changing&&post&&id==='route')
      hint='Select a pair, plot a stop on '+post.code+' and '+(pad?'use Move route':'press '+label('mapMove','R'))+'. Leave them there until the search ends.'
    if(!why&&id==='moveRoute'){
      if(ready)hint=ready===pairs.length?'On standby. This route will wait for Execute.':'Split orders. Only the pair on standby will wait.'
      else if(pairs.some(o=>o.staged?.points))hint='Start this draft now. It replaces the staged route for this selection.'
    }
    this.html('detail',`<strong class="${why?'muted':''}">${heading}</strong><span>${hint}</span>`)
    this.html('keys',hints(pad?[
      [select,'Select'],[label('mapPrevItem mapNextItem','↑ ↓'),'Step'],[label('mapConfirm','A'),why?'Confirm':verb],
      [label('mapStage','RB'),'Stage route'],...this.app.settings.toggle?[]:[[label('mapFlick','LB'),this.flick?'Release':'Flick '+select]]
    ]:[[label('mapUp mapDown mapLeft mapRight','Arrows'),'Select'],[confirm,'Confirm'],[label('mapStage','V'),'Stage route'],[label('mapMove','R'),'Move route']]))
  }
  operationPanel(sim,side,pad){
    const op=sim.operation,stage=currentStage(op),player=sim.players[side]
    // The second pair can arrive while the map is still open.
    const all=groupName(sim,side,0)
    if(this.wholeLabel&&this.wholeLabel.textContent!==all)this.wholeLabel.textContent=all
    const urgent=op.limit&&op.limit-sim.time<=30
    this.html('objective',`<b class="tm-stage">${op.stage+1}/${op.stages.length}</b>
      <strong title="${esc(stage.name)}">${esc(stage.name)}</strong>
      <span class="tm-rule">${stageRule(stage)}</span>
      <span class="mono ${urgent?'red':''}">${operationClock(sim)}${op.limit?' left':''}</span>`)
    // Keep button identity stable as distances, progress and timers change.
    if(this.stage!==stage){
      this.stage=stage
      this.goals.innerHTML=stage.goals.map((g,i)=>`<button data-do="map-goal" data-goal="${i}">
        <b>${g.code}</b><strong>${esc(g.name)}</strong><span></span><small></small><em></em><i></i>
      </button>`).join('')
    }
    for(const [i,g] of stage.goals.entries()){
      const node=this.goals.children[i]
      const status=goalStatus(g,sim,side)
      const range=g.kind==='survive'||g.done?'':Math.round(dist(player,g))+' m'
      const task=(g.optional?'Bonus · ':'')+goalTask(g,sim,side,pad,this.app.input.label('interact',pad))
      const title='Locate '+g.code+' · '+g.name+' — '+goalHint(g,sim,side,pad,this.app.input.label('interact',pad))
      if(node.title!==title)node.title=title
      const [,,counter,action,distance,bar]=node.children
      if(counter.textContent!==status)counter.textContent=status
      if(action.textContent!==task)action.textContent=task
      if(distance.textContent!==range)distance.textContent=range
      node.style.setProperty('--goal',goalColor(g))
      bar.style.transform='scaleX('+clamp(g.done?1:g.elapsed/g.seconds,0,1).toFixed(3)+')'
    }
  }
  frame(dt){
    if(!this.chart||!this.app.sim||this.app.screen!=='map')return
    if(this.receiptTime>0&&(this.receiptTime-=dt)<=0)this.receipt.textContent=''
    this.timer+=dt
    if(this.timer<1/15&&!this.moved)return
    this.moved=false
    this.timer=0
    const {sim,side,group,pad}=this.app
    const player=sim.players[side],pairs=livePairs(sim,side,group)
    this.aim(pos(this.cursor.x,this.cursor.z))
    this.html('summary',ordersPanel(sim,side,group))
    this.html('ally',partnerPanel(sim,side))
    if(sim.notebook)this.html('objective','<strong>'+esc(sim.operation.name)+'</strong> <span class="mono">'+operationClock(sim)+'</span>')
    else if(sim.operation)this.operationPanel(sim,side,pad)
    else this.classicPanel(sim,side,player)
    this.html('live',!player.hp?'<b class="red">Leader down</b>':sim.alertUntil>sim.time?'<b class="red">Contact</b>':'Live')
    this.describe(sim,side,group,pad,pairs)
    this.drawChart(sim,side,group,pad,pairs)
  }
  classicPanel(sim,side,player){
    if(sim.territory){
      const {leader,counts}=sim.territory,color=leader<0?'orange':leader?'red':'sea'
      this.html('objective',`${ico('target',19)}<strong><span class="${color}">${territoryStatus(sim)}</span>
        &nbsp; <span class="sea">${counts[0]}</span> / <span class="red">${counts[1]}</span></strong>`)
      return
    }
    const target=sim.objective(side)
    const objective=sim.intel?sim.saved?intelExit(sim):intelCount(sim)+'/'+sim.intel.length+' · '+intelLabel(sim,target):
      sim.release?sim.releaseLabel():!sim.saved?(sim.map.teamRescue?'Free the scout':'Free the prisoner'):sim.escort===null?'Collect prisoner':'Reach extraction'
    const distance=Math.round(dist(player,!sim.intel&&sim.saved&&sim.escort===null?sim.prisoner:target))
    const guards=sim.reports.filter(r=>r.kind==='guard').length
    // Planning runs in real time. Keep the scout's warning visible while
    // a route is being drawn, even if a command receipt fills the header.
    const risk=sim.execution
    if(risk){
      const warning=risk.pinned?'Guard pinned':sim.map.teamRescue?'Scout at risk':'Prisoner at risk'
      this.html('objective',`${ico('target',19)}<strong><span class="${risk.pinned?'orange':'red'}">${warning} · ${Math.ceil(risk.remaining-1e-8)} s</span></strong>`)
    }else{
      const symbol=sim.saved&&(sim.intel||sim.escort!==null)?'flag':'target'
      const seen=(sim.intel?guards:sim.reports.length)?`<span class="tm-intel">${ico('eye',17)} ${guards} seen</span>`:''
      this.html('objective',`${ico(symbol,19)}<strong>${objective} · ${distance}&nbsp;m</strong>${seen}`)
    }
  }
  drawChart(sim,side,group,pad,pairs){
    const {ctx:c,X:px}=this.chart,z=this.zoom,half=CHART_SIZE/(2*z)
    const left=px(this.focus.x)-half,top=px(this.focus.z)-half
    c.save()
    c.setTransform(z,0,0,z,-left*z,-top*z)
    this.drawView(sim,side,group,pad,pairs,left,top)
    c.restore()
  }
  drawView(sim,side,group,pad,pairs,left,top){
    const {physical,router}=this.app.input
    const shift=!pad&&router.lookup('Mouse0','map',physical).some(b=>b.action.id==='mapRoute')
    const tool=shift?'route':this.tool
    const site=snapSite(sim,this.cursor,tool),cursor=site??this.cursor
    const {ctx:c,X:px}=this.chart,scale=sim.intel||sim.operation||this.chart.wide?1/this.zoom:1
    this.chart.draw({sim,side,group,cursor,zoom:this.zoom})
    const selected=this.pickPair(shift)
    const blocked=[]
    const plot=routeEdit(tool)||this.pointerInside&&!pad
    for(let i=0;i<sim.players.length;i++)for(let k=0;k<2;k++){
      const o=sim.teams[i][k],u=sim.squads[i].find(a=>groupOf(a)===k&&a.hp>0)
      if(!u)continue
      if(o.mode==='watch'&&o.mark)fan(c,this.chart,u,o.mark,i?BRAVO:ALPHA)
      if(i!==side||group&&group!==k+1||!plot||selected>=0)continue
      const key=[site?.code,Math.round(cursor.x*4),Math.round(cursor.z*4),Math.round(u.x),Math.round(u.z),o.draft.length,o.draft.at(-1)?.x,o.draft.at(-1)?.z].join('/')
      if(this.preview[k]?.key!==key)this.preview[k]={key,path:previewRoute(sim,side,k,cursor,tool==='recon'?'recon':'route')}
      if(!this.preview[k].path.length)blocked.push(k+1)
      routeLine(c,px,this.preview[k].path,GOLD,scale)
    }
    if(!sim.players[side].hp||!this.pointerInside&&!pad)return
    let report=null,best=4*4
    for(const r of sim.reports){
      if(r.kind==='guard')continue
      const d=dist2(cursor,r)
      if(d<best){report=r;best=d}
    }
    const soldier=soldierAt(sim,side,cursor)||(sim.coop&&soldierAt(sim,1-side,cursor))
    const mine=sim.mines.find(m=>dist2(m,cursor)<1.55**2)
    const vehicle=sim.vehicles.find(t=>cursor.x>=t.left&&cursor.x<=t.right&&cursor.z>=t.top&&cursor.z<=t.bottom)
    let goal=null
    if(sim.operation&&!sim.notebook){
      const reach=16/(this.chart.S*this.zoom)
      for(const g of currentStage(sim.operation).goals){
        const d=dist2(g,cursor)
        if(d<=Math.max(reach,goalRadius(g))**2&&(!goal||d<dist2(goal,cursor)))goal=g
      }
    }
    if(!plot&&!report&&!soldier&&!mine&&!vehicle&&!goal)return
    const label=tool==='recon'?'Recon point':'Waypoint'
    let text=selected>=0?'Select '+groups[selected]:groupName(sim,side,group)+' · '+label
    const room=sim.world.roomAt(cursor.x,cursor.z)
    if(room&&selected<0){
      const name=room.plan.address?'Casa '+room.plan.address:room.plan.sign||fieldTypes[room.k][0]
      text=name+' · '+(this.zoom>1?text:'Zoom for doors')
    }
    let color=selected>=0?(side?BRAVO:ALPHA):GOLD
    if(blocked.length){
      const full=blocked.every(k=>sim.teams[side][k-1].draft.length>=MAX_STOPS)
      const goal=waypoint(sim.world,cursor)
      const duplicate=blocked.every(k=>{const p=sim.teams[side][k-1].draft.at(-1);return p&&goal&&dist2(goal,p)<.25})
      const changing=blocked.every(k=>canChangeStop(sim.teams[side][k-1],tool,goal))
      color=duplicate?ALPHA:FOE
      text=(blocked.length===1?'Pair '+blocked[0]+' · ':'')+(changing?'Set '+label:duplicate?'Stop plotted':full?'Route full':'No route')
    }
    if(!pairs.length&&selected<0)text='No soldier available'
    if(site&&tool==='recon'&&!blocked.length&&pairs.length){
      text=site.code+' · '+site.file+' · '+(site.search?site.search.blocked?'Exposed':'Copying':'Final recon')
      if(site.search?.blocked)color=FOE
    }else if(goal&&selected<0&&!blocked.length){
      text=goal.code+' · '+goalHint(goal,sim,side,pad,this.app.input.label('interact',pad))
      color=goalColor(goal)
    }else if(soldier&&(selected>=0||!report)){
      text=(selected>=0?'Select '+groups[selected]+'  /  ':'')+soldier.name+' · '+equipment(soldier)
      color=soldier.side?BRAVO:ALPHA
    }else if(report){
      const age=Math.max(0,Math.floor(sim.time-report.time))
      const kind=report.kind==='scout'&&!sim.map.teamRescue?'prisoner':report.kind
      text=(report.side?'B':'A')+report.group+' · '+kind+' · '+(age?age+'s ago':'In sight')
      color=ALPHA
    }else if(mine){
      text=leaders[sim.units[mine.owner].side]+' mine · '+(mine.arm?'Arming':'Armed')+' · '+TOOLS.mine.radius+' m blast'
      color=GOLD
    }else if(vehicle){
      const spec=VEHICLES[vehicle.k]
      text=spec.name+' · '+(!vehicle.integrity?'Disabled · Cover':vehicle.integrity<spec.integrity?'Damaged':'AT target')
      color=GOLD
    }
    if(sim.territory&&!sim.notebook&&!blocked.length&&selected<0&&!soldier&&!report&&!mine&&!vehicle&&pairs.length){
      const zone=sim.map.battlefield.territory
      text+=' · '+(dist2(cursor,zone)<=zone.radius**2?'Inside zone':'Outside zone')
    }
    text=text.toUpperCase()
    const size=sim.intel||sim.operation||this.chart.wide?25*scale:this.zoom>1?16:22,span=CHART_SIZE/this.zoom
    c.font='600 '+size+'px Condensed';c.textAlign='center';c.textBaseline='middle'
    const w=Math.min(span-8,c.measureText(text).width+size),x=clamp(px(cursor.x),left+w/2+4,left+span-w/2-4)
    const y=labelHeight(px,cursor,sim,x,w,top,top+span,scale,room,this.chart.goalLabels)
    c.fillStyle='#0b1514ea';c.fillRect(x-w*.5,y-size*.73,w,size*1.46)
    c.fillStyle=color
    c.fillText(text,x,y,w-size)
  }
  html(slot,html){
    if(this.cache[slot]===html)return
    this[slot].innerHTML=html;this.cache[slot]=html
  }
}
