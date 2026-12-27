import {$,btn,ico,key,logo,esc} from './ui.js'
import {Chart,ALPHA,BRAVO,FOE,GOLD} from './cartography.js'
import {MAX_HP} from './combat.js'
import {modes,leaders,roes,groups,groupOf,lookPoint} from './sim.js'
import {dist,dist2,pos,bearing,clamp,PI} from './world.js'
import {actions,selectedPairs,unavailable,MAX_STOPS} from './orders.js'
import {flankPoint,waypoint} from './tactics.js'
import {groupButtons} from './wheel.js'

const tools=['move','route','watch','suppress','flankL','flankR','slip','push']
const mapScale=960/160,px=v=>(v+80)*mapScale
export function gridRef(p){
  return String.fromCharCode(65+clamp(Math.floor((p.x+80)/20),0,7))+(clamp(Math.floor((p.z+80)/20),0,7)+1)
}
export function stickMove(p,x,z,dt){
  const d=Math.min(1,Math.hypot(x,z))
  const speed=dt*(23+55*d)
  return pos(clamp(p.x+x*speed,-79,79),clamp(p.z+z*speed,-79,79))
}
function unitNames(sim,side,k){
  return sim.squads[side].slice(k*2,k*2+2).map(({name,hp,dead})=>{
    const percent=100*clamp(hp/MAX_HP,0,1)
    const color=percent<35?'low':percent<65?'mid':''
    return `<span class="tm-member ${color}">${name} <span class="tm-hp" aria-label="${hp} health"><i style="width:${percent}%"></i></span>${dead?'KIA':hp<=0?ico('med',13):''}</span>`
  }).join('')
}
function unitOrders(o){
  const plan=o.draft.length?' · '+o.draft.length+' planned':''
  if(o.ready)return `<span class="orange">Stand by${plan}</span>`
  if(o.staged)return `<span class="orange">${actions[o.staged.cmd][0]} · Staged</span>`
  const order=o.mode==='move'?(o.paused?'Paused':o.assault?'Assault':'Move')+' × '+o.points.length:modes[o.mode]
  return order+plan+' · '+roes[o.roe]
}
function ordersPanel(sim,side,group){
  return sim.teams[side].map((o,k)=>`<button class="tm-pair ${!group||group===k+1?'tm-current':''}" data-do="map-group" data-group="${k+1}" aria-label="Select pair ${k+1}">
    <span class="tm-number">${k+1}</span>
    <span class="tm-members">${unitNames(sim,side,k)}</span>
    <span class="tm-mode">${unitOrders(o)}</span>
  </button>`).join('')
}
function partnerPanel(sim,side){
  if(sim.players.length<2)return ''
  const other=1-side
  const lead=sim.players[other]
  return `<div class="tm-other ${other?'sky':'sea'}">
    ${ico('radio',19)} <b>${leaders[other]}</b>
    ${lead.hp<=0?'<span class="red">Leader down</span>':sim.teams[other].map((o,k)=>`<span>${k+1} · ${o.ready?'Stand by':o.staged?'Staged':modes[o.mode]}</span>`).join('')}
  </div>`
}
function orderBtn(id,which='map-now'){
  const [label,icon,desc]=actions[id]
  return btn(label,which,icon,'slim tm-order',`data-cmd="${id}" title="${esc(desc)}"`)
}
function mapHints(pad){
  const entries=pad?[['LS','Aim'],['A','Order'],['X','Add stop'],['Press LS','Move route'],['Y','Cycle']]:
    [['Click','Order'],['Shift + click','Add stop'],['R','Move route'],['Scroll','Cycle']]
  return entries.map(([k,v])=>`<span class="hint">${key(k)} ${v}</span>`).join('')
}
function routeLine(c,route,color){
  c.beginPath()
  for(const q of route)c.lineTo(px(q.x),px(q.z))
  c.strokeStyle=color;c.lineWidth=2.7;c.setLineDash([9,7]);c.stroke();c.setLineDash([])
}
function labelHeight(cursor,sim,x,w){
  // Leave the prisoner and extraction text legible when aiming at the village.
  const z=px(cursor.z)
  const occupied=[
    [px(sim.prisoner.x),px(sim.prisoner.z)+(px(sim.prisoner.z)<44?32:-29)],
    [px(sim.extract.x),px(sim.extract.z)+(px(sim.extract.z)>900?-48:47)]
  ]
  for(const offset of [43,-43,72,-72]){
    const y=z+offset
    if(y>=21&&y<=939&&occupied.every(([u,v])=>Math.abs(x-u)>w/2+64||Math.abs(y-v)>29))return y
  }
  return z+(z>890?-43:43)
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
function nearestGuard(sim,p){
  const g=sim.guards.find(g=>g.hp>0&&g.known>0&&dist2(g,p)<2.6**2)
  return g?{...p,id:g.id}:p
}
export function friendlyIcon(sim,side,p){
  let nearest=1.62**2,group=-1
  for(const u of sim.squads[side]){
    const d=dist2(u,p)
    if(d<nearest){nearest=d;group=groupOf(u)+1}
  }
  if(group<0&&dist2(sim.players[side],p)<2.1**2)group=0
  return group
}
export function previewRoute(sim,side,k,dest,tool){
  const o=sim.teams[side][k]
  const first=sim.squads[side].find(a=>groupOf(a)===k&&a.hp>0)
  if(!first)return []
  if(tool==='route'&&o.draft.length>=MAX_STOPS)return []
  const from=tool==='route'&&o.draft.length?o.draft.at(-1):pos(first.x,first.z)
  const goal=tool==='route'?waypoint(sim.world,dest):sim.world.safe(dest)
  if(!goal)return []
  if(tool==='route'&&o.draft.length&&dist2(from,goal)<.25)return []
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

export class MapUI{
  constructor(app){this.app=app;this.tool=0;this.cursor=pos(0,0);this.timer=0}
  show(){
    const app=this.app,{sim,side}=app
    if(this.currentSim!==sim){
      this.currentSim=sim;this.cursor=lookPoint(sim,sim.players[side])
    }
    const name=esc(sim.map.name)
    this.tool=0;this.pointerInside=false;this.preview=[null,null];this.timer=0
    $('#screen').innerHTML=`
      <header class="bar tm-header">
        <div class="bar-title"><span class="orange">${logo}</span><h1>Tactical map</h1><span class="muted bar-sub">${name}</span></div>
        <div class="row"><span class="tm-live mono"></span>
        <button data-do="map-resume" class="btn slim"><kbd id="tm-back-key">${app.pad?'View':'Tab'}</kbd> Close map</button></div>
      </header>
      <div class="tm-layout">
        <div class="tm-map">
          <div class="chart-wrap tm-chart">
            <canvas id="tm-canvas" aria-label="Live tactical map. Click a location to give the selected order."></canvas>
          </div>
          <div class="tm-hints"></div>
        </div>
        <div class="tm-control">
          <div class="tm-objective"></div>
          <div class="tm-title row between">
            <h3 class="${side?'sky':'sea'}">${leaders[side]} squad</h3>
            <span class="tm-pad-pair hint">${key('D-pad')} Switch pair</span>
            <span class="tm-grid mono"></span>
          </div>
          <div class="tm-groups"></div>
          <div class="tm-orders"></div>
          <div class="tm-quick">${['hold','follow','roe'].map(id=>orderBtn(id)).join('')}</div>
          <div class="tm-title row between">
            <h3>Map orders</h3>
            <button class="hint tm-wheel" data-do="map-wheel">${key(app.pad?'LB':'Q')} All orders ${ico('wheel',18)}</button>
          </div>
          <div class="tm-tools">${tools.map(id=>orderBtn(id,'map-tool')).join('')}</div>
          <div class="tm-description"></div>
          <div class="tm-routing">${['moveRoute','undoPoint','clearDraft','pauseRoute'].map(id=>orderBtn(id)).join('')}</div>
          <div class="tm-sync">
            <h3>Coordinate</h3>
            <div class="tm-sync-buttons">${['stage','go','clear'].map(id=>orderBtn(id)).join('')}</div>
            <div class="tm-plan"></div>
          </div>
          <div class="tm-partner"></div>
        </div>
      </div>`
    const canvas=$('#tm-canvas')
    this.chart=new Chart(canvas,sim.map)
    this.cursorLabel=$('.tm-grid')
    this.summary=$('.tm-orders')
    this.ally=$('.tm-partner')
    this.plan=$('.tm-plan')
    this.objective=$('.tm-objective')
    this.live=$('.tm-live')
    this.description=$('.tm-description')
    this.toolButtons=[...document.querySelectorAll('.tm-tools button')]
    this.routeButtons=[...document.querySelectorAll('.tm-routing button')]
    this.cache={}
    canvas.addEventListener('pointermove',e=>{
      if(app.radial.active)return
      this.pointerInside=true;this.aim(this.chart.fromEvent(e))
    })
    canvas.addEventListener('pointerleave',()=>{if(!app.radial.active)this.pointerInside=false})
    canvas.addEventListener('pointerdown',e=>{
      if(app.radial.active)return
      e.preventDefault()
      this.pointerInside=true;this.aim(this.chart.fromEvent(e))
      if(e.button===0)this.issue(e.shiftKey)
      else if(e.button===2||e.button===1)app.order('mark',this.cursor)
    })
    this.update()
  }
  update(){
    if(this.app.screen!=='map'||!this.chart)return
    const app=this.app
    $('.tm-groups').innerHTML=groupButtons(app,'map')
    $('.tm-hints').innerHTML=mapHints(app.pad)
    $('.tm-pad-pair').hidden=!app.pad
    $('#tm-back-key').textContent=app.pad?'View':'Tab'
    $('.tm-wheel kbd').textContent=app.pad?'LB':'Q'
    this.toolButtons.forEach((b,n)=>{
      b.classList.toggle('selected',n===this.tool)
      b.setAttribute('aria-pressed',String(n===this.tool))
    })
    this.description.textContent=actions[tools[this.tool]][2]
    this.frame(.1)
  }
  action(id,b){
    switch(id){
      case 'map-group':this.app.setGroup(+b.dataset.group);break
      case 'map-resume':this.app.toggleMap();break
      case 'map-wheel':this.app.radial.toggle('click');break
      case 'map-now':this.app.order(b.dataset.cmd,this.cursor);this.update();break
      case 'map-tool':
        this.tool=Math.max(0,tools.indexOf(b.dataset.cmd));this.update()
        break
    }
  }
  cycle(delta){
    this.tool=(this.tool+delta+tools.length)%tools.length
    this.app.sound.tick()
    this.update()
  }
  aim(p){
    this.cursor=nearestGuard(this.app.sim,p)
    if(this.chart)this.cursorLabel.textContent=gridRef(p)+'  /  '+Math.round(dist(this.app.sim.players[this.app.side],p))+' m'
  }
  move(axes,dt){
    const [x,z]=axes
    if(x||z)this.aim(stickMove(this.cursor,x,z,dt))
  }
  pickPair(add){
    if(add||this.tool!==0||this.app.pad||!this.pointerInside||this.cursor.id!=null)return -1
    return friendlyIcon(this.app.sim,this.app.side,this.cursor)
  }
  issue(add=false){
    if(this.app.radial.active)return
    const pair=this.pickPair(add)
    if(pair!==-1){this.app.setGroup(pair);return}
    const id=add?'route':tools[this.tool]
    this.app.order(id,this.cursor,add)
    this.frame(.1)
  }
  frame(dt){
    if(!this.chart||!this.app.sim||this.app.screen!=='map')return
    this.timer+=dt
    if(this.timer<1/15)return
    this.timer=0
    const {sim,side,group,pad}=this.app
    const alive=sim.players[side].hp>0
    this.aim(pos(this.cursor.x,this.cursor.z))
    this.html('summary',ordersPanel(sim,side,group))
    this.html('ally',partnerPanel(sim,side))
    const player=sim.players[side],goal=sim.objective()
    const objective=sim.release?sim.releaseLabel():!sim.saved?(sim.map.teamRescue?'Free scout with a teammate':'Free the prisoner'):sim.escort===null?'Collect the prisoner':'Reach extraction'
    const distance=Math.round(dist(player,sim.saved&&sim.escort===null?sim.prisoner:goal))
    this.html('objective',`${ico(sim.saved&&sim.escort!==null?'flag':'target',22)}<strong>${objective}</strong><b class="mono">${distance} m</b>`)
    this.html('live',!alive?'<b class="red">Leader down</b>':sim.alertUntil>sim.time?'<b class="red">Contact</b>':'Live')
    const pairs=sim.teams.slice(0,sim.players.length).flat()
    const chosen=selectedPairs(sim.teams[side],group)
    for(const b of this.routeButtons){
      const id=b.dataset.cmd,err=unavailable(id,chosen)
      b.disabled=!alive||!!err
      b.title=err||actions[id][2]
      if(id==='pauseRoute'){
        const text=b.querySelector('span'),label=chosen.some(o=>o.paused)?'Resume route':'Pause route'
        if(text.textContent!==label)text.textContent=label
      }
    }
    const primed=pairs.filter(o=>o.ready).length,count=pairs.filter(o=>o.staged).length
    this.html('plan',primed||count?`<span class="orange">${count} staged · ${primed} on standby</span> &nbsp; Execute starts staged orders only.`:
      chosen.some(o=>o.draft.length)?'Dashed lines show plans. Use Move route to start.':'Stand by stages your next order. Execute starts staged orders only.')
    const cursor=this.cursor
    this.chart.draw({sim,side,group,cursor})
    const c=this.chart.ctx
    const show=this.pointerInside||pad||this.app.radial.active
    const q=this.app.input.keys,append=q.has('ShiftLeft')||q.has('ShiftRight')
    const tool=append?'route':tools[this.tool]
    const selected=this.pickPair(append)
    const blocked=[]
    for(let i=0;i<sim.players.length;i++)for(let k=0;k<2;k++){
      const o=sim.teams[i][k],u=sim.squads[i].find(a=>groupOf(a)===k&&a.hp>0)
      if(!u)continue
      if(o.mode==='watch'&&o.mark)fan(c,u,o.mark,i?BRAVO:ALPHA)
      if(i!==side||group&&group!==k+1||!show||!alive||this.app.radial.active||selected>=0)continue
      if(tool==='watch'){fan(c,u,cursor,GOLD);continue}
      if(tool==='suppress'){
        c.beginPath();c.arc(px(cursor.x),px(cursor.z),mapScale*9,0,PI*2)
        c.lineWidth=2.5;c.strokeStyle=FOE;c.stroke()
        c.fillStyle=FOE+'25';c.fill()
        continue
      }
      const key=[tool,Math.round(cursor.x*2),Math.round(cursor.z*2),Math.round(u.x),Math.round(u.z),o.draft.length,o.draft.at(-1)?.x,o.draft.at(-1)?.z].join('/')
      if(this.preview[k]?.key!==key)this.preview[k]={key,path:previewRoute(sim,side,k,cursor,tool)}
      if(!this.preview[k].path.length)blocked.push(k+1)
      routeLine(c,this.preview[k].path,GOLD)
    }
    if(show&&alive&&!this.app.radial.active){
      let text=selected>=0?'Select '+groups[selected]:actions[tool][0]
      if(blocked.length){
        const pair=blocked.length===1?'Pair '+blocked[0]+' · ':''
        const full=tool==='route'&&blocked.every(k=>sim.teams[side][k-1].draft.length>=MAX_STOPS)
        text=pair+(full?'Route full':'No route')
      }
      text=text.toUpperCase()
      c.font='600 20px Condensed';c.textAlign='center';c.textBaseline='middle'
      const w=c.measureText(text).width+22,x=clamp(px(cursor.x),w/2+4,956-w/2)
      const y=labelHeight(cursor,sim,x,w)
      c.fillStyle='#0b1514ea';c.fillRect(x-w*.5,y-15,w,30)
      c.fillStyle=blocked.length?FOE:selected>=0?(side?BRAVO:ALPHA):GOLD;c.fillText(text,x,y)
    }
  }
  html(slot,html){
    if(this.cache[slot]===html)return
    this[slot].innerHTML=html;this.cache[slot]=html
  }
}
