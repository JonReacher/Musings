import {intelCount,searchLabel} from './intel.js'
import {dist,dist2,clamp,diff,bearing,PI,TAU} from './world.js'
import {activeRule,leaders,modes,groups,eye,groupOf,aimRay,acquire} from './sim.js'
import {KITS,ROLES,TOOLS,weaponFor,kitCode,scopeRadius} from './kits.js'
import {toolPreview} from './equipment.js'
import {MAX_HP,REVIVE_TIME,secondsLeft} from './combat.js'
import {ALPHA,BRAVO,FOE,GOLD} from './cartography.js'
import {stagedLabel,fieldPins} from './orders.js'
import {padBindings} from './gamepad.js'
import {holdOrder} from './commands.js'
import {liveMask,visibleID} from './sync.js'
import {clockText} from './menu.js'
const white='#f6f5ee',light='#c8d0cb',mint='#97f4c9',dark='rgba(7,16,16,.77)',amber='#ffb75d'
const font=(size=14,mono=false)=>mono?size+'px Mono':('600 '+size+'px Condensed')
function text(c,x,y,t,color=white,size=15,align='left',mono=false,shadow=false){
  c.font=font(size,mono);c.fillStyle=color;c.textBaseline='middle';c.textAlign=align
  if(shadow){c.shadowColor='#000';c.shadowBlur=4;c.shadowOffsetY=1;c.lineWidth=2;c.strokeStyle='rgba(7,12,11,.44)';c.strokeText(t,x,y)}
  c.fillText(t,x,y);if(shadow){c.shadowBlur=0;c.shadowColor='transparent';c.shadowOffsetY=0}
}
function line(c,x,y,x2,y2,color=white,w=1){
  c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.stroke()
}
function rect(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function diamond(c,x,y,r,col,fill=true){
  c.save();c.translate(x,y);c.rotate(PI/4)
  if(fill)rect(c,-r,-r,2*r,2*r,'#0b181697')
  c.lineWidth=2;c.strokeStyle=col;c.strokeRect(-r,-r,r*2,r*2)
  if(fill)rect(c,-2.1,-2.1,4.2,4.2,col)
  c.restore()
}
function dot(c,x,y,r,color=white){c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=color;c.fill()}
function chevron(c,x,y,r,color){
  c.beginPath();c.moveTo(x-r,y-r*.56);c.lineTo(x,y+r*.08);c.lineTo(x+r,y-r*.56);c.lineTo(x,y+r*.73)
  c.closePath();c.lineWidth=1.6;c.strokeStyle='#091915cf';c.stroke();c.fillStyle=color;c.fill()
}
function tag(c,x,y,str,col=white,size=15,viewport=0){
  c.font=font(size);const w=c.measureText(str).width
  if(viewport)x=clamp(x,w/2+10,viewport-w/2-10)
  rect(c,x-w*.5-7,y-size*.5-4,w+14,size+8,dark)
  text(c,x,y,str,col,size,'center')
}
function reviveBar(c,x,y,patient,label){
  const t=clamp(patient.revive/REVIVE_TIME,0,1)
  rect(c,x-135,y-20,270,48,'#071613ed')
  text(c,x-121,y-3,label,mint,17)
  const left=Math.ceil((REVIVE_TIME-patient.revive)*10-1e-8)/10
  text(c,x+121,y-3,left.toFixed(1)+' s',white,14,'right',true)
  rect(c,x-120,y+12,240,6,'#66837877')
  rect(c,x-120,y+12,240*t,6,mint)
  for(let j=1;j<REVIVE_TIME;j++)rect(c,x-120+240*j/REVIVE_TIME,y+12,2,6,'#071613')
}
function binoculars(c,w,h,s,p,input,pad){
  const x=w/2,y=h/2,r=Math.min(w*.309,h*.43),dx=.54*r,a=Math.acos(dx/r)
  const target=acquire(s,p,input.yaw,input.pitch,.12)
  const range=target?.d??aimRay(s.world,p,input.yaw,input.pitch).range
  const tint=target?amber:'#bef4d6'
  c.save()
  const lens=()=>{
    c.moveTo(x,y-Math.sin(a)*r)
    c.arc(x+dx,y,r,a-PI,PI-a)
    c.arc(x-dx,y,r,a,TAU-a)
    c.closePath()
  }
  c.beginPath();c.rect(0,0,w,h);lens()
  c.fillStyle='#030908';c.fill('evenodd')
  c.beginPath();lens();c.strokeStyle='#8eab9666';c.lineWidth=3;c.stroke()
  c.clip()
  const shade=c.createRadialGradient(x,y,r*.42,x,y,r*1.58)
  shade.addColorStop(0,'#91ffa002');shade.addColorStop(.64,'#08292032');shade.addColorStop(1,'#04120ce0')
  rect(c,0,0,w,h,shade)
  for(const sign of [-1,1]){
    for(const [color,size] of [['#051514b8',3],[tint,1]]){
      line(c,x+sign*10,y,x+sign*r*.51,y,color,size)
      line(c,x,y+sign*10,x,y+sign*r*.19,color,size)
    }
    for(let j=1;j<=7;j++){
      const tick=x+sign*r*.065*j,t=j%2?4:8
      line(c,tick,y-t,tick,y+t,'#061712cf',3)
      line(c,tick,y-t,tick,y+t,tint,1)
    }
  }
  dot(c,x,y,2.3,'#091817');dot(c,x,y,1.35,tint)
  tag(c,x,y+r*.29,p.zoom+'×    /    '+Math.round(range)+' M',tint,18)
  if(target)tag(c,x,y-r*.36,target.hit.tagged?'TAGGED':'GUARD IN SIGHT',amber,16)
  c.restore()
  tag(c,x,h-43,pad?'[LT]  ZOOM     [RT]  TAG     [B]  STOW':'[WHEEL]  ZOOM     [CLICK]  TAG     [B]  STOW',mint,16)
}
function sniperSight(c,w,h,s,p,input){
  const x=w/2,y=h/2,r=scopeRadius(w,h)
  const range=acquire(s,p,input.yaw,input.pitch)?.d??aimRay(s.world,p,input.yaw,input.pitch,s.world.sight).range
  c.save()
  c.beginPath();c.rect(0,0,w,h);c.arc(x,y,r,0,TAU);c.fillStyle='#050807';c.fill('evenodd')
  c.beginPath();c.arc(x,y,r,0,TAU);c.clip()
  const rim=c.createRadialGradient(x,y,r*.68,x,y,r)
  rim.addColorStop(0,'#05100a00');rim.addColorStop(.91,'#05110a66');rim.addColorStop(1,'#111c19fa')
  rect(c,0,0,w,h,rim)
  const ink='#080d0df1'
  for(const dir of [-1,1]){
    line(c,x+dir*r,y,x+dir*r*.42,y,ink,4)
    line(c,x+dir*r*.42,y,x+dir*5,y,ink,1.25)
    line(c,x,y+dir*r,x,y+dir*5,ink,1.3)
    for(let n=1;n<=6;n++){
      const offset=dir*n*r*.053,len=n%2?3:6
      line(c,x+offset,y-len,x+offset,y+len,ink,1.4)
      line(c,x-len,y+offset,x+len,y+offset,ink,1.4)
    }
  }
  dot(c,x,y,2.5,ink);dot(c,x,y,1.55,'#ff6f40')
  tag(c,x,y+r*.59,range>=s.world.sight?s.world.sight+'+ M':Math.round(range)+' M',mint,15)
  c.restore()
}
function toolSight(c,app,p,mx,my,h,scale){
  const {view,sim,input,pad}=app,kit=KITS[p.kit]
  const preview=toolPreview(sim,p,input.yaw,input.pitch)
  const {path,reason,warning,label,range}=preview
  const accent=reason?light:warning?FOE:mint
  const project=q=>{
    const v=view.project(q.x,q.y,q.z)
    return v&&{x:v.x/scale,y:v.y/scale}
  }
  if(path){
    let last=null
    c.save();c.setLineDash([4,5])
    for(const q of path){
      const pt=project(q)
      if(last&&pt)line(c,last.x,last.y,pt.x,pt.y,accent,1.8)
      last=pt
    }
    c.restore()
  }
  if((path||kit.tool==='mine')&&range){
    const impact=project(preview)
    if(impact)diamond(c,impact.x,impact.y,7,accent)
  }
  for(const sign of [-1,1])for(const [t,size] of [['#051111b8',3.5],[accent,1.5]]){
    line(c,mx+sign*10,my,mx+sign*19,my,t,size)
    line(c,mx,my+sign*10,mx,my+sign*19,t,size)
  }
  dot(c,mx,my,1.8,accent)
  const reach=path?Math.round(range)+' m  /  '+preview.radius+' m blast':
    kit.tool==='mine'?preview.radius+' m blast':kit.tool==='scanner'?'Up to '+range+' m':preview.radius+' m radius'
  const hint=(reason||label+'  ·  '+reach).toUpperCase()
  tag(c,mx,my+61,hint,accent,17)
  if(warning)tag(c,mx,my+92,warning.toUpperCase(),FOE,17)
  if(preview.recipients){
    const list=preview.recipients
    const names=list.slice(0,4).join(' · ')+(list.length>4?'  +'+(list.length-4):'')
    tag(c,mx,my+92,names.toUpperCase(),white,16)
  }
  tag(c,mx,h-47,pad?'[ RT ]  USE    [ B ]  STOW':'[ CLICK ]  USE    [ X ]  STOW',white,16)
}
function stroke(c,x,y,r){
  c.lineWidth=1.2;c.strokeStyle=white;c.beginPath();c.arc(x,y,r,0,TAU);c.stroke()
}
const wind=['N','NE','E','SE','S','SW','W','NW']
function compass(c,x,y,yaw,width){
  const deg=yaw*180/PI,spacing=3.8
  const max=width/2
  c.save()
  for(let j=Math.floor((deg-max/spacing)/5)*5;j<=deg+max/spacing;j+=5){
    const dx=(j-deg)*spacing,a=(j+720)%360
    const long=a%15===0,dir=a%45===0
    c.globalAlpha=clamp(1.52-Math.abs(dx)/max*1.45,0,1)
    line(c,x+dx,y+19,x+dx,y+(long?10:15),'#121e1db0',3)
    line(c,x+dx,y+19,x+dx,y+(long?10:15),white,long?1.55:1)
    if(long)text(c,x+dx,y,dir?wind[a/45]:a,dir?white:'#dbe0d6',dir?18:12,'center',!dir,true)
  }
  c.restore()
  c.beginPath();c.moveTo(x,y+22);c.lineTo(x-5,y+29);c.lineTo(x+5,y+29);c.closePath();c.fillStyle=amber;c.fill()
}
function keyHint(c,x,y,key,str){
  const k=key.toUpperCase(),t=str.toUpperCase()
  c.font=font(12,true)
  const w=Math.max(c.measureText(k).width+12,22)
  c.fillStyle='#182621da';c.fillRect(x,y-10,w,20)
  c.strokeStyle='#b7c0b485';c.lineWidth=1;c.strokeRect(x+.5,y-9.5,w-1,19)
  text(c,x+w/2,y,k,white,12,'center',true)
  text(c,x+w+7,y,t,white,15,'left',false,true)
  return w+24+c.measureText(t).width
}
const redID='#ff625c'
function idBadge(c,x,y,number,r,ready=true){
  const bg='#1b090bf5'
  rect(c,x-r,y-r,r*2,r*2,bg)
  c.strokeStyle=redID;c.lineWidth=r>9?2:1.4
  if(!ready)c.setLineDash([4,3])
  c.strokeRect(x-r,y-r,r*2,r*2)
  if(!ready)c.setLineDash([])
  text(c,x,y+.4,String(number),redID,Math.round(r*1.94),'center')
}
function pairCard(c,x,y,j,o,a,b,focused,accent,compact,time,direct,assignments){
  const w=compact?212:254
  const active=o.paused?'PAUSED':o.mode==='recon'&&o.reconUntil?'RECON · '+Math.ceil(o.reconUntil-time)+' S':
    o.assault&&o.mode==='move'?'ASSAULT':o.mode==='move'&&o.points.length>1?'ROUTE ×'+o.points.length:modes[o.mode].toUpperCase()
  const lbl=o.ready?'STAND BY':o.staged?'WAIT · '+stagedLabel(o.staged).toUpperCase():active+(o.draft.length?' · '+o.draft.length+' PLANNED':'')
  const state=a.rescue!=null||b.rescue!=null?'MEDIC OUT':o.mode==='suppress'?'FIRING · '+Math.max(0,Math.ceil(o.until-time))+' S':
    o.mode==='focus'?'TARGET ONLY':activeRule(o).toUpperCase()
  rect(c,x,y,w,58,focused?'#0c1919c9':'#0b1513a3')
  rect(c,x,y,3,58,focused?accent:'#a3b0a96d')
  text(c,x+14,y+13,(direct?(j?'→ ':'← '):'')+'0'+(j+1),focused?accent:light,12,'left',true)
  const cols=compact?57:68
  for(const [ii,u] of [a,b].entries()){
    const xx=x+13+ii*cols
    const col=u.hp>0?u.hp>25?accent:GOLD:FOE
    const call=u.name.toUpperCase()+(u.dead?' ×':!u.hp?' '+secondsLeft(u)+'s':'')
    text(c,xx,y+29,call,u.dead?'#95a19d':u.hp?white:FOE,!u.hp||compact?12:15)
    if(u.hp&&assignments[u.slot])idBadge(c,xx+cols-(compact?17:21),y+28,assignments[u.slot],compact?7:8)
    text(c,xx,y+43,kitCode(u)+(u.hp?' '+u.charges:''),u.hp&&u.charges?accent:light,11,'left',true)
    rect(c,xx,y+52,cols-12,2,'#acb1aa53');rect(c,xx,y+52,(cols-12)*u.hp/MAX_HP,2,col)
    if(u.revive>0)rect(c,xx,y+52,(cols-12)*u.revive/REVIVE_TIME,2,mint)
  }
  text(c,x+w-10,y+13,lbl,o.staged||o.ready?GOLD:focused?white:light,14,'right')
  text(c,x+w-10,y+37,state,o.preSync!=null?redID:state==='WEAPONS FREE'?GOLD:light,compact?11.5:13,'right')
}

// Keep every digit clear of the head and reticle. Offset overlapping tags
// up the screen, with a short leader line back to the actual target.
function drawGuardIDs(c,s,side,project,w,h){
  const used=[]
  for(const u of s.guards){
    if(!u.hp)continue
    const id=visibleID(s,side,u),danger=s.execution?.id===u.id
    if(!id&&!danger&&!(u.known>0))continue
    const v=project(u,eye(u)+.46)
    if(!v||v.x<0||v.x>w||v.y<0||v.y>h)continue
    if(!id){
      c.globalAlpha=clamp(u.known,.25,1);diamond(c,v.x,v.y,5,FOE,false);c.globalAlpha=1
      if(danger)tag(c,v.x,v.y-23,'STOP GUARD',FOE)
      continue
    }
    const x=clamp(v.x,15,w-15)
    let y=v.y-19
    if(Math.abs(x-w/2)<30&&Math.abs(y-h/2)<38)y=h/2-38
    while(used.some(q=>Math.abs(x-q.x)<30&&Math.abs(y-q.y)<31))y-=32
    if(y<16)continue
    used.push({x,y})
    line(c,x,y+12,v.x,v.y,'#1a0809',4)
    line(c,x,y+12,v.x,v.y,redID,2)
    idBadge(c,x,y,id.number,12,id.ready)
    if(danger)tag(c,x,y-28,'STOP GUARD',FOE)
  }
}
function syncBanner(c,plan,mx,pad,danger,tool){
  const ready=plan.assignments.filter(Boolean),count=new Set(ready).size
  const action=tool?'STOW EQUIPMENT FOR SYNC SHOT':(pad?'[ RT ]':'[ LMB ]')+'   ON MY SHOT'
  const text=ready.length?action+'   /   '+ready.length+' READY   /   '+count+' OF '+plan.targets.length+' COVERED':
    'ON MY SHOT   /   NO CLEAR SHOT'
  tag(c,mx,(mx>400?88:53)+(danger?32:0),text,count<plan.targets.length?GOLD:white,mx>400?17:14)
}

function idHint(c,mx,y,button,app,guardId){
  const {sim,side,group}=app
  const mask=liveMask(sim,side,group)
  if(!mask)return
  const target=sim.sync[side].targets.find(t=>t.id===guardId)
  const action=!target?'ID TARGET':(target.mask&mask)===mask?'REMOVE ID '+target.number:'JOIN ID '+target.number
  tag(c,mx,y,'[ '+button+' ]   '+action,redID,18)
}

// Keep the sight clear for ordinary movement. Bring an identified task
// closer to the reticle, where a change of verb matters before committing.
function padOrders(c,app,mx,h,accent){
  const {sim,side,group,input,settings,view}=app
  const {quickKey,markKey}=padBindings(settings)
  const staged=sim.teams.reduce((n,team)=>n+team.filter(o=>o.staged).length,0)
  const aiming=input.aiming()
  // Show what a hold will do before it commits, without obscuring the sight.
  const seconds=input.yHeld??input.upHeld??input.xHeld??input.clearHold
  if(seconds!=null&&seconds>=.08){
    const switching=input.yHeld!=null,optic=input.upHeld!=null
    const caption=input.xHeld!=null?'X   /   RELEASE TO RELOAD   ·   HOLD FOR KIT':
      switching?'Y   /   RELEASE TO SWITCH   ·   HOLD TO EXECUTE':
      optic?'↑   /   RELEASE FOR FIRE RULE   ·   HOLD FOR OPTICS':'LS   /   HOLD TO CLEAR IDs'
    tag(c,mx,h-83,caption,white,16)
    rect(c,mx-111,h-67,222,4,dark)
    const duration=input.xHeld!=null?.45:switching||optic ? .5 : .55
    rect(c,mx-111,h-67,222*clamp(seconds/duration,0,1),4,accent)
    return
  }
  const order=input.quick()
  const identified=order.point?.id!=null&&sim.units[order.point.id]?.role==='guard'
  const narrow=mx<425
  const y=identified&&view.aim<.5?Math.min(h/2+126,h-89):h-89
  const recipient=groups[group].toUpperCase()
  const action=(order.reason||order.label).toUpperCase()
  const tint=order.reason?light:order.id==='focus'?FOE:order.id==='help'?GOLD:accent
  const range=order.reason||narrow?'':order.range+' M'
  c.font=font(13,true)
  const keyW=c.measureText(quickKey.toUpperCase()).width+15
  const distanceW=range?c.measureText(range).width+18:0
  c.font=font(16)
  const whoW=narrow?0:c.measureText(recipient).width+22
  c.font=font(19)
  const width=keyW+whoW+c.measureText(action).width+distanceW+31
  const x=mx-width/2
  rect(c,x,y-18,width,36,'#071514eb')
  rect(c,x,y-18,3,36,tint)
  rect(c,x+10,y-11,keyW,22,order.reason?'#34413d':tint)
  text(c,x+10+keyW/2,y,quickKey.toUpperCase(),order.reason?white:'#0b1817',13,'center',true)
  if(!narrow){
    text(c,x+keyW+whoW/2+10,y,recipient,accent,16,'center')
    line(c,x+keyW+whoW+10,y-8,x+keyW+whoW+10,y+8,'#bcc9c276')
  }
  text(c,x+keyW+whoW+20,y,action,order.reason?light:white,19)
  if(range)text(c,x+width-11,y,range,tint,13,'right',true)
  if(identified){
    idHint(c,mx,y+35,aiming?'PRESS LS':'HOLD LT + LS',app,order.point.id)
    if(staged&&y<h-115)tag(c,mx,h-42,'[ HOLD Y ]   EXECUTE · '+staged,GOLD)
    return
  }
  const armed=sim.sync[side].targets.some(t=>t.mask&(group||3))
  if(view.aim>.55&&!staged&&!armed)return
  const hints=[['LB','Orders']]
  if(armed&&aiming)hints.push(['Hold LS','Clear IDs'])
  else if(!narrow)hints.push(['LT + LS','ID'])
  if(!narrow&&mx>=565)hints.push([markKey,'Mark'],['Hold ↑','Optics'])
  hints.push(['View','Map'],staged?['Hold Y','Execute · '+staged]:['Y','Switch'])
  if(narrow&&armed&&aiming)hints.shift()
  let left=mx
  for(const [button,desc] of hints){
    c.font=font(12,true)
    const keyW=Math.max(c.measureText(button.toUpperCase()).width+12,22)
    c.font=font(15)
    left-=(keyW+24+c.measureText(desc.toUpperCase()).width)/2
  }
  for(const [button,desc] of hints)left+=keyHint(c,left+8,h-42,button,desc)
}
function arcAlert(c,x,y,direction,r,alpha){
  c.save();c.translate(x,y);c.rotate(direction);c.globalAlpha=alpha
  c.strokeStyle=FOE;c.lineWidth=4;c.beginPath();c.arc(0,0,r,-PI*.64,-PI*.36);c.stroke()
  c.restore()
}
function drawWaypoints(c,sim,project,side,group,w,h){
  const used=[]
  for(const {side:i} of sim.players)for(const track of fieldPins(sim.teams[i])){
    const {kind,points,first,pair,order}=track
    const col=i?BRAVO:ALPHA,draft=kind==='draft'||kind==='staged'
    const chosen=i===side&&(!pair||!group||pair===group)
    c.save()
    c.globalAlpha=chosen?.96:.62
    const id=(i?'B':'A')+(pair||'')
    const caption=order?id+' · '+stagedLabel(order).toUpperCase():''
    c.font=font(15)
    const half=order?c.measureText(caption).width/2+17:26
    for(let j=0;j<points.length;j++){
      const p=points[j],v=project(p,.23)
      if(!v||v.x<38||v.x>w-38||v.y<110||v.y>h-32)continue
      const x=clamp(v.x,half+6,w-half-6)
      let y=Math.min(v.y-26,h-136)
      if(Math.abs(x-w/2)<half+12&&Math.abs(y-h/2)<35)y=h/2-42
      while(used.some(q=>Math.abs(x-q.x)<half+q.half+5&&Math.abs(y-q.y)<26))y-=27
      if(y<80)continue
      used.push({x,y,half})
      if(draft)c.setLineDash([4,3])
      line(c,v.x,v.y,x,y,col,1.6)
      c.setLineDash([])
      dot(c,v.x,v.y,2.7,col)
      if(order){
        rect(c,x-half,y-11,2*half,22,'#101b18ed')
        for(const dx of [6,12])rect(c,x-half+dx,y-5,3,10,GOLD)
        text(c,x+6,y,caption,GOLD,15,'center')
        continue
      }
      rect(c,x-26,y-10,52,20,dark)
      text(c,x-11,y,id,col,13,'center',true)
      rect(c,x+3,y-10,23,20,draft?dark:col)
      c.strokeStyle=kind==='staged'||kind==='paused'?GOLD:col
      c.lineWidth=1.5;c.strokeRect(x+3,y-10,23,20)
      text(c,x+14.5,y,(p.recon?'R':'')+(first+j),draft?col:dark,16,'center')
    }
    c.restore()
  }
}
export class HUD {
  constructor(app,canvas){this.app=app;this.canvas=canvas;this.ctx=canvas.getContext('2d');this.reset()}
  reset(){this.hit=0;this.kill=false;this.alert=0;this.log=[];this.contextTimer=0}
  event(e){
    const {sim,side}=this.app
    if(e.type==='damage'&&e.by===sim.players[side].id){this.hit=.32;this.kill=e.down}
    if(e.type==='msg'&&(e.side===-1||e.side===side)){
      if(e.topic==='sync')this.log=this.log.filter(m=>m.topic!=='sync')
      if(this.log.at(-1)?.text===e.text)return
      this.log.push({text:e.text,topic:e.topic,life:3.5});this.log=this.log.slice(-3)
    }
  }
  advance(dt){
    this.hit=Math.max(0,this.hit-dt)
    this.log=this.log.filter(m=>(m.life-=dt)>0)
  }
  draw(dt){
    const {sim:s,input,net,side,view,settings,pad,group,radial}=this.app
    if(!s)return
    const W=innerWidth,H=innerHeight,canvas=this.canvas
    const scale=clamp(Math.min(W/1330,H/790),.84,1.45),pr=Math.min(1.45,devicePixelRatio)
    const w=W/scale,h=H/scale,mx=w/2,my=h/2,compact=w<1055
    const p=s.players[side],c=this.ctx,col=side?BRAVO:ALPHA
    const kit=KITS[p.kit],gun=weaponFor(p),tool=input.tool&&p.hp>0&&!p.zoom
    if(canvas.width!==Math.round(W*pr)||canvas.height!==Math.round(H*pr)){canvas.width=Math.round(W*pr);canvas.height=Math.round(H*pr)}
    c.setTransform(scale*pr,0,0,scale*pr,0,0);c.clearRect(0,0,w,h)
    this.advance(dt)
    // Vignettes keep fine white marks readable against the sky.
    const fade=c.createLinearGradient(0,0,0,115)
    fade.addColorStop(0,'#050c0c8e');fade.addColorStop(1,'#050c0c00');rect(c,0,0,w,115,fade)
    const lower=c.createLinearGradient(0,h,0,h-165)
    lower.addColorStop(0,'#070e0da3');lower.addColorStop(1,'#070e0d00');rect(c,0,h-165,w,165,lower)
    if(p.hit>.01||p.hp<=20){
      const edge=c.createRadialGradient(mx,my,my*.4,mx,my,w*.55)
      edge.addColorStop(0,'transparent');edge.addColorStop(1,`rgba(165,31,13,${Math.min(.87,p.hit*1.3+(p.hp<=20?.32:0))})`)
      rect(c,0,0,w,h,edge)
    }
    const wheel=radial?.active
    const treating=s.friendlies.find(u=>u.reviver===p.id)
    const knife=!wheel&&!this.app.waiting&&input.knife()
    const project=(o,offset)=>{const q=view.project(o.x,s.world.height(o.x,o.z)+offset,o.z);return q&&{x:q.x/scale,y:q.y/scale}}
    const objective=s.objective(side),distance=dist(p,objective)
    const dir=diff(bearing(p,objective),input.yaw)
    const mark=(o,caption,colour,top=2.15,offscreen=false)=>{
      const v=project(o,top),dd=diff(bearing(p,o),input.yaw)
      if(!v&&!offscreen)return
      let x=clamp(v?v.x:dd>0?w:0,60,w-60),y=clamp(v?v.y:my,105,h-140)
      if(!offscreen&&(!v||v.x!==x||v.y!==y))return
      if(view.aim>.7&&Math.hypot(x-mx,y-my)<145)return
      if(Math.abs(x-mx)<30&&Math.abs(y-my)<50)y=my-63
      diamond(c,x,y,7,colour);text(c,x,y-21,caption,colour,15,'center',false,true)
    }
    if(!wheel){
      if(view.aim<.55&&!tool)drawWaypoints(c,s,project,side,group,w,h)
      if(distance>3.35)mark(objective,(objective.code?objective.code+'  ·  ':'')+Math.round(distance)+' M',
        s.saved?ALPHA:GOLD,s.saved?2.35:s.intel&&distance<14?1.73:3.4,true)
      if(s.prisoner&&s.saved&&dist2(p,s.prisoner)>16)mark(s.prisoner,s.escort==null?'WAITING':'ESCORT',GOLD,2.4,true)
      for(const u of s.friendlies){
        if(u===p||u.dead||dist2(p,u)>86**2)continue
        const a=project(u,u.hp?eye(u)+.5:.87)
        if(!a||a.y<38||a.y>h-38||a.x<4||a.x>w-4)continue
        const d=dist(p,u),accent=u.side===0?ALPHA:BRAVO
        if(u.hp<=0){tag(c,a.x,a.y,'+  '+secondsLeft(u)+'s  ·  '+Math.round(d)+' M',FOE,15,w);continue}
        if(view.aim>.5&&Math.hypot(a.x-mx,a.y-my)<92)continue
        c.globalAlpha=u.side!==side||group===0||groupOf(u)===group-1?1:.54
        chevron(c,a.x,a.y,u.role==='leader'?10:7,accent)
        if(u.role==='leader'||d<9||Math.hypot(a.x-mx,a.y-my)<56){
          const call=u.role==='leader'?u.name+' · '+(net?.opponent||'LEAD'):u.name
          const label=call.toUpperCase()+' · '+kitCode(u)
          c.font=font(14)
          const margin=c.measureText(label).width*.5+7
          text(c,clamp(a.x,margin,w-margin),a.y-16,label,white,14,'center',false,true)
        }
        c.globalAlpha=1
      }
      drawGuardIDs(c,s,side,project,w,h)
      for(const mine of s.mines){
        if(dist2(p,mine)>20**2)continue
        const q=project(mine,.44)
        if(!q||q.y<72||q.y>h-145||Math.abs(q.x-mx)<50&&Math.abs(q.y-my)<50)continue
        const color=dist2(p,mine)<TOOLS.mine.radius**2?FOE:GOLD
        diamond(c,q.x,q.y,5,color)
        if(dist2(p,mine)<8**2)tag(c,q.x,q.y-19,mine.arm?'ARMING':'MINE',color,13,w)
      }
      for(const [j,ping] of s.pings.entries())if(ping&&ping.id===null)mark(ping,leaders[j].toUpperCase()+' · '+ping.kind.toUpperCase(),ping.kind==='danger'?FOE:j===0?ALPHA:BRAVO,1.65,true)
      if(s.prisoner&&!s.saved&&s.time<1.7&&distance<=3.35)mark(s.prisoner,'PRISONER',GOLD)
      if(p.hit>0)arcAlert(c,mx,my,diff(p.hurtAngle,input.yaw),84,clamp(p.hit*3,0,1))
      if(p.hp>0&&!tool&&!p.zoom&&!p.melee&&!p.vault&&!treating&&view.aim<.9&&!view.scoped){
        c.globalAlpha=1-view.aim
        const gap=5+view.kick*11+(p.moving>0?3:0)
        for(let i=0;i<4;i++){
          const x=Math.cos(i*PI/2),y=Math.sin(i*PI/2)
          for(const [thick,color] of [[3,'#07100e90'],[1.4,white]])line(c,mx+x*gap,my+y*gap,mx+x*(gap+8),my+y*(gap+8),color,thick)
        }
        dot(c,mx,my,1.4,white);c.globalAlpha=1
      }
      if(view.scoped)sniperSight(c,w,h,s,p,input)
      if(p.zoom)binoculars(c,w,h,s,p,input,pad)
      if(tool)toolSight(c,this.app,p,mx,my,h,scale)
      if(this.hit>0&&!p.zoom){
        c.globalAlpha=clamp(this.hit*5,0,1)
        for(const x of [-1,1])for(const y of [-1,1])line(c,mx+x*6,my+y*6,mx+x*12,my+y*12,this.kill?FOE:white,2.5)
        c.globalAlpha=1
      }
    }
    // Compass and objective status.
    const left=compact?18:32,right=w-left
    const alerted=s.alertUntil>s.time
    const obs=alerted?'IN CONTACT':s.danger>.12?'SUSPICIOUS':p.hidden?'CONCEALED':s.seen?'ALL CLEAR':'UNDETECTED'
    const tint=alerted?FOE:s.danger>.12?GOLD:mint
    if(!wheel&&w>800)compass(c,mx,34,input.yaw,clamp(w-685,190,485))
    if(!wheel&&w>800&&Math.abs(dir)<.95)diamond(c,mx+dir*180/PI*3.8,59,4.2,s.saved?ALPHA:GOLD)
    if(!wheel&&s.execution){
      const {pinned,remaining}=s.execution
      const label=pinned?'GUARD PINNED   /   COUNTDOWN PAUSED':'PRISONER IN DANGER'
      tag(c,mx,w>800?88:53,label+'   /   '+Math.ceil(remaining-1e-8)+' s',pinned?GOLD:FOE,21)
    }
    if(!wheel){
      const objectiveTitle=s.intel?
        (s.saved?'EXTRACT NORTH':objective.code+'  /  '+objective.name.toUpperCase()):s.saved?'ESCORT TO EXTRACTION':s.map.teamRescue?'FREE THE SCOUT':'FREE THE PRISONER'
      diamond(c,left+10,39,7,s.saved?ALPHA:GOLD)
      text(c,left+32,39,objectiveTitle,white,22,'left',false,true)
      const status=(s.intel?intelCount(s)+'/'+s.intel.length+' INTEL   /   ':'')+clockText(s.time)+'   /   '+Math.round(distance)+' M'+(s.map.teamRescue&&!s.saved?'   /   2 NEEDED':'')
      text(c,left+32,64,status,light,13,'left',true,true)
      if(objective.search&&distance>3.35)
        text(c,left+32,84,searchLabel(s,objective).toUpperCase(),GOLD,14,'left',false,true)
      text(c,right,36,obs,tint,20,'right',false,true)
      const d=clamp(s.danger,0,1)
      for(let j=0;j<12;j++)rect(c,right-9*(j+1),56,7,3,d*12>j?tint:'#f8f9de55')
      if(settings.fps)text(c,right,78,view.fps+' FPS   '+(view.renderer.software?'CPU  ':'WebGL 2  ')+view.renderer.domElement.width+' × '+view.renderer.domElement.height,white,12,'right',true,true)
      if(p.hp&&!p.zoom&&s.sync[side].targets.length)syncBanner(c,s.sync[side],mx,pad,s.execution,tool)
      if(p.hp>0&&!tool&&!p.zoom&&!p.vault&&!p.melee){
        const interaction=s.nextInteraction(side)
        const command=['busy','needHelp'].includes(interaction?.action)?'':pad?'[A]  ':'[E]  '
        if(treating)reviveBar(c,mx,my+87,treating,'REVIVING '+treating.name.toUpperCase())
        else if(knife)tag(c,mx,my+81,(pad?'[ PRESS RS ]':'[V]')+'  SILENT TAKEDOWN',mint,20)
        else if(interaction?.action==='revive')tag(c,mx,my+81,'HOLD '+command+interaction.label.toUpperCase()+'  ·  '+REVIVE_TIME+' s',GOLD,19)
        else if(interaction)tag(c,mx,my+81,command+interaction.label.toUpperCase(),GOLD,21)
        else if(s.world.vaultPath(p,input.yaw))tag(c,mx,my+81,(pad?'[A]':'[SPACE]')+'  VAULT',white,18)
        else if(s.progress>0)tag(c,mx,my+81,'EXTRACTING  '+Math.min(100,Math.round(s.progress*66.67))+'%',mint,21)
        else if(s.prisoner&&s.saved&&distance<5)tag(c,mx,my+81,'WAIT FOR PRISONER',GOLD,18)
        else if(s.prisoner&&s.saved&&s.escort===null)tag(c,mx,my+81,'PRISONER WAITING  /  RETURN TO ESCORT',GOLD,17)
        else if(Math.max(Math.abs(p.x),Math.abs(p.z))>s.world.bound-3)tag(c,mx,my+81,'EDGE OF OPERATION AREA',GOLD)
      }
      if(this.app.waiting)tag(c,mx,my-87,'WAITING FOR '+leaders[1-side].toUpperCase(),GOLD,20)
      else if(!input.locked&&!input.unlocked&&!pad)tag(c,mx,my+129,'CLICK TO ENABLE MOUSE LOOK',white,16)
      if(p.hp===0){
        rect(c,0,0,w,h,'#32121073')
        tag(c,mx,my-39,p.dead?'KILLED IN ACTION':'DOWNED   /   '+secondsLeft(p)+' s',FOE,35)
        if(p.revive>0)reviveBar(c,mx,my+12,p,'BEING REVIVED')
        else tag(c,mx,my+12,p.dead?(s.squads[side].some(a=>!a.dead)?'SQUAD NEEDS A MEDIC':'SQUAD ELIMINATED'):'AWAITING REVIVE',white,18)
        if(s.squads[side].some(a=>a.hp>0))tag(c,mx,my+70,(pad?'[Y]':'[Z]')+'  SWITCH SOLDIER',mint,19)
      }
    }
    if(!wheel||w>1220){
      const squad=s.squads[side],orders=s.teams[side]
      const commands=pad&&!wheel&&!tool&&!p.zoom&&p.hp>0&&!this.app.waiting
      const heading=(commands&&compact?'':p.name.toUpperCase()+' / ')+groups[group].toUpperCase()
      text(c,left,h-167,heading,col,18,'left',false,true)
      if(commands){
        const verb=holdOrder(s,side,group)==='follow'?'REGROUP':'HOLD'
        text(c,left+(compact?212:254),h-167,'↑ FIRE RULE   ↓ '+verb,white,compact?13:14,'right',false,true)
        const select=settings.cyclePairs?'← →   CYCLE PAIRS':group?'SAME SIDE AGAIN FOR ALL':'← →   SELECT PAIR'
        text(c,left+3,h-15,select,light,13,'left',true,true)
      }
      for(let j=0;j<2;j++)pairCard(c,left,h-150+j*62,j,orders[j],squad[2*j],squad[2*j+1],group===0||group===j+1,col,compact,s.time,commands&&!settings.cyclePairs,s.sync[side].assignments)
      if(net?.connected){
        const other=s.players[1-side]
        const state=other.dead?'KIA':other.hp>0?Math.round(dist(p,other))+' M':'DOWN '+secondsLeft(other)+'s'
        text(c,left,h-194,leaders[1-side].toUpperCase()+' · '+kitCode(other)+' · '+state+(net.latency?'   '+net.latency+' MS':''),other.hp?side?ALPHA:BRAVO:FOE,14,'left',true,true)
      }
      this.log.forEach((entry,j)=>{
        c.globalAlpha=clamp(entry.life*2,0,1)
        text(c,left,h-(net?.connected?224:196)-(this.log.length-1-j)*23,entry.text,white,18,'left',false,true)
      })
      c.globalAlpha=1
    }
    if(wheel||p.zoom||p.hp<=0)return
    const low=p.ammo<=Math.ceil(gun.mag*.25),ammo=low?FOE:white
    const equipment=TOOLS[kit.tool].name.toUpperCase()
    const cooldown=p.toolCool>0?'  '+p.toolCool.toFixed(1)+'s':''
    text(c,right,h-185,ROLES[kit.role].name.toUpperCase()+'  /  '+gun.name.toUpperCase(),white,16,'right',false,true)
    const shortcut=tool?'':pad?'[ HOLD X ]  ':'[ X ]  '
    text(c,right,h-162,shortcut+equipment+' ×'+p.charges+cooldown,tool?GOLD:p.charges?col:light,15,'right',false,true)
    text(c,right-58,h-92,String(p.ammo).padStart(2,'0'),ammo,52,'right',false,true)
    text(c,right,h-82,'/ '+p.reserve,light,23,'right',false,true)
    if(p.reload>0){
      text(c,right,h-138,'RELOADING',GOLD,16,'right',false,true)
      rect(c,right-130,h-125,130,3,'#b0bbb658');rect(c,right-130,h-125,130*(1-p.reload/gun.reload),3,GOLD)
    }else if(low&&!tool)text(c,right,h-134,p.reserve?'RELOAD  ['+(pad?'X':'R')+']':'NO RESERVE',FOE,16,'right',false,true)
    text(c,right,h-51,(p.vault?'VAULT':p.melee?'KNIFE':p.crouch?'CROUCH':p.sprinting?'SPRINT':p.moving>.5?'WALK':'STAND')+'  ·  '+Math.round(p.hp)+' HP',p.hp>20?white:FOE,16,'right',false,true)
    for(let j=0;j<10;j++)rect(c,right-141+j*14.4,h-35,12.5,4,p.hp>j*MAX_HP/10?p.hp>20?col:FOE:'#b0bbb658')
    if(tool)return
    if(pad&&w>680&&!knife&&!p.melee&&!p.vault&&!treating&&!this.app.waiting)padOrders(c,this.app,mx,h,col)
    else if(!pad&&w>835){
      if(input.aiming()){
        const point=this.app.target()
        if(point.id!=null)idHint(c,mx,h-60,'Z',this.app,point.id)
      }else if(view.aim<.4){
        let x=mx-(compact?184:266)
        const hints=[['Q','Orders'],['Tab','Map'],['RMB + Z','ID'],['Z','Switch']]
        if(!compact)hints.push(['F','Mark'],['B','Optics'])
        for(const [button,desc] of hints)x+=keyHint(c,x,h-42,button,desc)
      }
    }
  }
}
