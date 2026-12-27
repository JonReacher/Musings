import {$,ico,key,logo,esc} from './ui.js'
import {Chart,ALPHA,BRAVO,FOE,GOLD} from './cartography.js'
import {MAX_HP} from './combat.js'
import {KITS,TOOLS,VEHICLES,kitCode,kitName} from './kits.js'
import {modes,leaders,roes,groups,groupOf,lookPoint,activeRule} from './sim.js'
import {dist,dist2,pos,bearing,clamp,PI} from './world.js'
import {actions,unavailable,MAX_STOPS,routeRule,stagedLabel,sameRoute,selectedPairs,squadRoutes,canChangeStop} from './orders.js'
import {livePairs} from './commands.js'
import {flankPoint,waypoint} from './tactics.js'
import {groupButtons,dial,selectSector} from './wheel.js'

import {wheelDirection} from './gamepad.js'
import {RECON_SECONDS} from './recon.js'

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
const mapScale=960/160,px=v=>(v+80)*mapScale
export function gridRef(p){
  return String.fromCharCode(65+clamp(Math.floor((p.x+80)/20),0,7))+(clamp(Math.floor((p.z+80)/20),0,7)+1)
}
export function stickMove(p,x,z,dt){
  const d=Math.min(1,Math.hypot(x,z))
  const speed=dt*(23+55*d)
  return pos(clamp(p.x+x*speed,-79,79),clamp(p.z+z*speed,-79,79))
}
function equipment(u){
  const kit=KITS[u.kit]
  return `${kitName(kit)} · ${TOOLS[kit.tool].name} ×${u.charges}`
}
function unitNames(sim,side,k){
  return sim.squads[side].slice(k*2,k*2+2).map(u=>{
    const {name,hp,dead,slot}=u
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
    ${lead.hp<=0?'<span class="red">Leader down</span>':sim.teams[other].map((o,k)=>`<span>${k+1} · ${o.ready?'Stand by':o.staged?'Staged':modes[o.mode]}</span>`).join('')}
  </div>`
}
function routeLine(c,route,color){
  c.beginPath()
  for(const q of route)c.lineTo(px(q.x),px(q.z))
  c.strokeStyle=color;c.lineWidth=2.7;c.setLineDash([9,7]);c.stroke();c.setLineDash([])
}
function labelHeight(cursor,sim,x,w,top,bottom){
  // Leave the prisoner and extraction text legible when aiming at the village.
  const z=px(cursor.z)
  const occupied=[
    [px(sim.prisoner.x),px(sim.prisoner.z)+(px(sim.prisoner.z)<44?32:-29)],
    [px(sim.extract.x),px(sim.extract.z)+(px(sim.extract.z)>900?-48:47)]
  ]
  for(const o of sim.teams)for(const {points} of squadRoutes(o)){
    for(const p of points)occupied.push([px(p.x),px(p.z)])
  }
  for(const p of sim.reports)occupied.push([px(p.x),px(p.z)])
  for(const p of sim.friendlies)occupied.push([px(p.x),px(p.z)])
  for(const offset of [43,-43,72,-72,101,-101]){
    const y=z+offset
    if(y>=top+21&&y<=bottom-21&&occupied.every(([u,v])=>Math.abs(x-u)>w/2+28||Math.abs(y-v)>29))return y
  }
  return z+(z>bottom-70?-43:43)
}
function fan(c,origin,mark,color){
  const angle=bearing(origin,mark)-Math.PI*.5
  const x=px(origin.x),z=px(origin.z),r=108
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
  const goal=routeEdit(tool)?waypoint(sim.world,dest):sim.world.safe(dest)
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
function ordersPanel(sim,side,group){
  return sim.teams[side].map((o,k)=>`<button class="tm-pair ${!group||group===k+1?'tm-current':''}" data-do="map-group" data-group="${k+1}" aria-label="Select pair ${k+1}">
    <span class="tm-number">0${k+1}</span>
    <span class="tm-members">${unitNames(sim,side,k)}</span>
    <span class="tm-mode">${pairPlan(o,sim.time)}</span>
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
      this.currentSim=sim;this.cursor=lookPoint(sim,sim.players[side],app.input.yaw,app.input.pitch)
    }
    this.page=0;this.slot=0;this.axis=-1;this.waitCenter=false;this.cancelFlick()
    this.zoom=1;this.focus=pos(0,0)
    this.pointerInside=false;this.preview=[null,null];this.timer=0
    $('#screen').innerHTML=`
      <header class="bar tm-header">
        <div class="bar-title"><span class="orange">${logo}</span><h1>Tactical map</h1><span class="muted bar-sub">${esc(sim.map.name)}</span></div>
        <span class="tm-receipt" role="status"></span>
        <div class="row"><span class="tm-live mono"></span>
        <button data-do="map-resume" class="btn slim"><kbd id="tm-back-key"></kbd> Close map</button></div>
      </header>
      <div class="tm-layout">
        <section class="tm-map">
          <div class="tm-heading"><div class="tm-objective"></div><span class="tm-grid mono"></span>
            <button class="tm-zoom hint" data-do="map-zoom"></button>
          </div>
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
    this.chart=new Chart(canvas,sim.map)
    this.cursorLabel=$('.tm-grid')
    this.receipt=$('.tm-receipt');this.receiptTime=0
    this.summary=$('.tm-orders');this.ally=$('.tm-partner')
    this.plan=$('.tm-plan');this.objective=$('.tm-objective');this.live=$('.tm-live')
    this.detail=$('.tm-detail');this.keys=$('.tm-keys');this.dial=$('.tm-dial')
    this.cache={}
    canvas.addEventListener('pointermove',e=>{
      this.pointerInside=true;this.pointOnMap(e)
    })
    canvas.addEventListener('pointerleave',()=>{this.pointerInside=false})
    canvas.addEventListener('pointerdown',e=>{
      e.preventDefault()
      this.pointerInside=true;this.pointOnMap(e)
      if(e.button===2||e.button===1){app.order('mark',this.cursor);return}
      if(e.button!==0)return
      const group=this.pickPair(e.shiftKey)
      if(group>=0){app.setGroup(group);return}
      this.issue(e.shiftKey?'route':this.tool==='recon'?'recon':'route')
    })
    this.dial.addEventListener('pointermove',e=>{
      const node=e.target.closest('[data-slot]')
      if(node&&e.pointerType==='mouse')this.select(+node.dataset.slot,false)
    })
    this.paintWheel();this.update()
  }
  update(){
    const app=this.app
    if(app.screen!=='map'||!this.chart)return
    $('.tm-groups').innerHTML=groupButtons(app,'map')
    $('.tm-hints').innerHTML=hints(app.pad?
      [['RS','Cursor'],['LT','Fine'],['X','Waypoint'],['Press RS','Undo']]:
      [['Click','Plot stop'],['Shift + click','Waypoint'],['Right click','Mark']])
    $('.tm-pad-pair').innerHTML=app.pad?(app.settings.cyclePairs?key('← →')+' Cycle pairs':'Repeat for all'):''
    $('.tm-next').innerHTML=key(app.pad?'Y':'Q')+' Next menu'
    this.zoomLabel()
    $('#tm-back-key').textContent=app.pad?'B':'Tab'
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
    const p=this.chart.fromEvent(e)
    this.aim(pos(this.focus.x+p.x/this.zoom,this.focus.z+p.z/this.zoom))
  }
  zoomLabel(){
    const button=$('.tm-zoom')
    button.innerHTML=key(this.app.pad?'RT':'Z')+(this.zoom===1?' Zoom in':' Zoom out')
    button.setAttribute('aria-pressed',String(this.zoom>1))
  }
  toggleZoom(){
    this.zoom=this.zoom===1?2:1
    this.focus=this.zoom===1?pos(0,0):pos(clamp(this.cursor.x,-40,40),clamp(this.cursor.z,-40,40))
    this.zoomLabel();this.app.sound.tick();this.frame(.1)
  }
  aim(p){
    if(this.cursor.x!==p.x||this.cursor.z!==p.z)this.moved=true
    this.cursor=nearestGuard(this.app.sim,p)
    // In the close view keep a generous margin for the cursor and its
    // label. Analog precision stays constant in screen pixels per second.
    if(this.zoom>1&&this.app.pad)for(const axis of ['x','z']){
      this.focus[axis]=clamp(clamp(this.focus[axis],p[axis]-25,p[axis]+25),-40,40)
    }
    if(this.chart)this.cursorLabel.textContent=gridRef(p)+'  /  '+Math.round(dist(this.app.sim.players[this.app.side],p))+' m'
  }
  cancelFlick(){this.holding=false;this.flick=false}
  pad([x,y,h,v],b,press,off,direction,dt,blockLeft,blockRight){
    // The open dial is latched by default. LB is an optional hold / release
    // shortcut. It must never send a highlighted item left over from a tap.
    if(press(7))this.toggleZoom()
    if(!blockRight&&(h||v))this.aim(stickMove(this.cursor,h,v,dt*(b[6]?.16:1)/this.zoom))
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
    return friendlyIcon(this.app.sim,this.app.side,this.cursor)
  }
  problem(id,pairs){
    const {sim,side,group}=this.app
    if(!sim.players[side].hp)return 'Wait for a revive.'
    if(id==='go')return sim.teams.some(team=>team.some(o=>o.staged))?'':'Stage an order first.'
    if(id==='clear')return selectedPairs(sim.teams[side],group).some(o=>o.ready||o.staged)?'':'Nothing on standby.'
    if(!pairs.length)return 'No soldier available. Select another pair.'
    return unavailable(id==='stage'?'moveRoute':id,pairs,routeEdit(id)?waypoint(sim.world,this.cursor):null)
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
    else app.order(id,routeEdit(id)?this.cursor:null)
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
    const changing=routeEdit(id)&&pairs.length&&pairs.every(o=>canChangeStop(o,id,waypoint(sim.world,this.cursor)))
    let verb=why?'Locked':choice.verb
    if(!why&&changing)verb='Change'
    if(!why&&id==='moveRoute'&&ready)verb=ready===pairs.length?'Stage':'Split'
    const heading=commandName(id)
    const confirm=pad?this.flick?'LB':'A':'Enter'
    this.html('center',`<button class="tm-${confirm.toLowerCase()}" data-do="map-confirm" aria-label="${esc(verb+' · '+heading)}" ${why?'disabled':''}>
      <small>${groups[group]}</small>${why?ico('lock',26):key(confirm)}<strong>${this.flick&&!why?'Release':verb}</strong></button>`)
    let hint=why||choice.help
    if(!why&&changing)hint=id==='recon'?'Turn the last waypoint into a recon point. Keep its place in the route.':
      'Turn the last recon point into a regular waypoint. The pair will pass through.'
    if(!why&&id==='moveRoute'){
      if(ready)hint=ready===pairs.length?'On standby. This route will wait for Execute.':'Split orders. Only the pair on standby will wait.'
      else if(pairs.some(o=>o.staged?.points))hint='Start this draft now. It replaces the staged route for this selection.'
    }
    this.html('detail',`<strong class="${why?'muted':''}">${heading}</strong><span>${hint}</span>`)
    this.html('keys',hints(pad?[
      ['LS','Select'],['↑ ↓','Step'],['A',why?'Confirm':verb],
      ['RB','Stage route'],...this.app.settings.toggle?[]:[['LB',this.flick?'Release':'Flick LS']]
    ]:[['Arrows','Select'],['Enter','Confirm'],['V','Stage route'],['R','Move route']]))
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
    const objective=sim.release?sim.releaseLabel():!sim.saved?(sim.map.teamRescue?'Free the scout':'Free the prisoner'):sim.escort===null?'Collect prisoner':'Reach extraction'
    const distance=Math.round(dist(player,sim.saved&&sim.escort===null?sim.prisoner:sim.objective()))
    const guards=sim.reports.filter(r=>r.kind==='guard').length
    // Planning runs in real time. Keep the scout's warning visible while
    // a route is being drawn, even if a command receipt fills the header.
    const risk=sim.execution
    if(risk){
      const warning=risk.pinned?'Guard pinned':sim.map.teamRescue?'Scout at risk':'Prisoner at risk'
      this.html('objective',`${ico('target',19)}<strong><span class="${risk.pinned?'orange':'red'}">${warning} · ${Math.ceil(risk.remaining-1e-8)} s</span></strong>`)
    }else this.html('objective',`${ico(sim.saved&&sim.escort!==null?'flag':'target',19)}<strong>${objective} · ${distance} m</strong>${sim.reports.length?`<span class="tm-intel">${ico('eye',17)} ${guards} seen</span>`:''}`)
    this.html('live',!player.hp?'<b class="red">Leader down</b>':sim.alertUntil>sim.time?'<b class="red">Contact</b>':'Live')
    this.describe(sim,side,group,pad,pairs)
    this.drawChart(sim,side,group,pad,pairs)
  }
  drawChart(sim,side,group,pad,pairs){
    const c=this.chart.ctx,z=this.zoom
    const left=px(this.focus.x)-480/z,top=px(this.focus.z)-480/z
    c.save()
    c.setTransform(z,0,0,z,-left*z,-top*z)
    this.drawView(sim,side,group,pad,pairs,left,top)
    c.restore()
  }
  drawView(sim,side,group,pad,pairs,left,top){
    const cursor=this.cursor,tool=this.tool
    this.chart.draw({sim,side,group,cursor})
    const c=this.chart.ctx
    const selected=this.pickPair(this.app.input.keys.has('ShiftLeft')||this.app.input.keys.has('ShiftRight'))
    const blocked=[]
    const plot=routeEdit(tool)||this.pointerInside&&!pad
    for(let i=0;i<sim.players.length;i++)for(let k=0;k<2;k++){
      const o=sim.teams[i][k],u=sim.squads[i].find(a=>groupOf(a)===k&&a.hp>0)
      if(!u)continue
      if(o.mode==='watch'&&o.mark)fan(c,u,o.mark,i?BRAVO:ALPHA)
      if(i!==side||group&&group!==k+1||!plot||selected>=0)continue
      const key=[Math.round(cursor.x*4),Math.round(cursor.z*4),Math.round(u.x),Math.round(u.z),o.draft.length,o.draft.at(-1)?.x,o.draft.at(-1)?.z].join('/')
      if(this.preview[k]?.key!==key)this.preview[k]={key,path:previewRoute(sim,side,k,cursor,'route')}
      if(!this.preview[k].path.length)blocked.push(k+1)
      routeLine(c,this.preview[k].path,GOLD)
    }
    if(!sim.players[side].hp||!this.pointerInside&&!pad)return
    let report=null,best=4*4
    for(const r of sim.reports){
      const d=dist2(cursor,r)
      if(d<best){report=r;best=d}
    }
    const soldier=soldierAt(sim,side,cursor)||(sim.coop&&soldierAt(sim,1-side,cursor))
    const mine=sim.mines.find(m=>dist2(m,cursor)<1.55**2)
    const vehicle=sim.vehicles.find(t=>cursor.x>=t.left&&cursor.x<=t.right&&cursor.z>=t.top&&cursor.z<=t.bottom)
    if(!plot&&!report&&!soldier&&!mine&&!vehicle)return
    const label=tool==='recon'?'Recon point':'Waypoint'
    let text=selected>=0?'Select '+groups[selected]:groups[group]+' · '+label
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
    if(soldier&&(selected>=0||!report)){
      text=(selected>=0?'Select '+groups[selected]+'  /  ':'')+soldier.name+' · '+equipment(soldier)
      color=soldier.side?BRAVO:ALPHA
    }else if(report){
      const age=Math.max(0,Math.floor(sim.time-report.time))
      const kind=report.kind==='scout'&&!sim.map.teamRescue?'prisoner':report.kind
      text=(report.side?'B':'A')+report.group+' · '+kind+' · '+(age?age+'s ago':'In sight')
      color=report.kind==='guard'?FOE:ALPHA
    }else if(mine){
      text=leaders[sim.units[mine.owner].side]+' mine · '+(mine.arm?'Arming':'Armed')+' · '+TOOLS.mine.radius+' m blast'
      color=GOLD
    }else if(vehicle){
      const spec=VEHICLES[vehicle.k]
      text=spec.name+' · '+(!vehicle.integrity?'Disabled · Cover':vehicle.integrity<spec.integrity?'Damaged':'AT target')
      color=GOLD
    }
    text=text.toUpperCase()
    const size=this.zoom>1?16:22,span=960/this.zoom
    c.font='600 '+size+'px Condensed';c.textAlign='center';c.textBaseline='middle'
    const w=Math.min(span-8,c.measureText(text).width+size),x=clamp(px(cursor.x),left+w/2+4,left+span-w/2-4)
    const y=labelHeight(cursor,sim,x,w,top,top+span)
    c.fillStyle='#0b1514ea';c.fillRect(x-w*.5,y-size*.73,w,size*1.46)
    c.fillStyle=color
    c.fillText(text,x,y,w-size)
  }
  html(slot,html){
    if(this.cache[slot]===html)return
    this[slot].innerHTML=html;this.cache[slot]=html
  }
}
