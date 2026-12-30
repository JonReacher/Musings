import {YARD,windLabel,windageLabel} from './scope.js'
import {intelCount,intelExit,intelLabel,searchLabel} from './intel.js'
import {dist,dist2,clamp,diff,bearing,PI,TAU} from './world.js'
import {sightAngles} from './handling.js'
import {activeRule,leaders,modes,groups,eye,groupOf,aimRay,acquire} from './sim.js'
import {KITS,ROLES,TOOLS,weaponFor,kitCode,scopeRadius} from './kits.js'
import {braced} from './arsenal.js'
import {contact} from './ballistics.js'
import {toolPreview} from './equipment.js'
import {MAX_HP,REVIVE_TIME,secondsLeft,up} from './combat.js'
import {smokeBlocks,smokeHaze} from './environment-smoke.js'
import {ALPHA,BRAVO,FOE,GOLD,goalColor} from './cartography.js'
import {currentStage,available,atGoal,goalStatus,goalTask,operationClock,reserveLabel,stageRule,placeLabel} from './operation-ui.js'
import {stagedLabel,fieldPins} from './orders.js'
import {padBindings} from './gamepad.js'
import {holdOrder} from './commands.js'
import {liveMask,guardMarker} from './sync.js'
import {clockText} from './menu.js'
import {visionNames,NIGHT,THERMAL} from './vision.js'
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
  const marked=target&&guardMarker(s,p.side,target.hit)
  const tint=marked?amber:'#bef4d6'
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
  if(marked)tag(c,x,y-r*.36,(target.hit.tagged?'TAGGED':'GUARD')+'  /  '+weaponFor(target.hit).name.toUpperCase(),amber,16)
  c.restore()
  tag(c,x,h-43,pad?'[LT]  ZOOM     [RT]  TAG     [B]  STOW':'[WHEEL]  ZOOM     [CLICK]  TAG     [B]  STOW',mint,16)
}
// All reticles share the sight line. Recoil changes eye relief at
// the edge of the glass, never the placement of the illuminated aiming mark.
function illuminated(c,width){
  c.lineWidth=width+2;c.strokeStyle='#3a0d00c9';c.stroke()
  c.shadowBlur=3;c.shadowColor='#ff321a';c.strokeStyle='#ff5534';c.lineWidth=width;c.stroke()
  c.shadowBlur=0;c.shadowColor='transparent'
}
function emitter(c,r){
  dot(c,0,0,2.1*r,'#ff210437')
  dot(c,0,0,r+.9,'#4e0b05c9')
  dot(c,0,0,r,'#ff4827')
  dot(c,0,0,r*.46,'#ffdeb0')
}
function etched(c,gun,r,blend,mil){
  const id=gun.slots.optic,acog=gun.sight.style==='chevron',elcan=id==='elcan'
  const mgo=id==='mgo',razor=id==='razor',atacr=id==='atacr',pmii=id==='pmii'
  const tree=pmii||atacr,precision=tree||id==='mk5'
  // Space precision hashes by the projected angle, keeping labels in
  // milliradians through zoom changes, render scaling and window resizes.
  const interval=mil>=12?1:mil>=5?2:mil>=2?5:mil>=1?10:20
  const ink='#050909',step=precision?mil*interval:r*.056
  const mark=(x,y,u,v)=>{c.moveTo(x*step,y*step);c.lineTo(u*step,v*step)}
  const etch=width=>{
    c.lineWidth=width+1.65;c.strokeStyle='#faffed87';c.stroke()
    c.lineWidth=width;c.strokeStyle=ink;c.stroke()
  }
  const label=(x,y,n)=>{
    if(precision)n*=interval
    c.font='bold '+font(clamp(r*.036,13,16),true);c.textBaseline='middle';c.textAlign='center'
    c.lineWidth=2.4;c.strokeStyle='#faffefc7';c.fillStyle=ink
    c.strokeText(n,x*step,y*step);c.fillText(n,x*step,y*step)
  }
  const litRing=(radius,from,to,width)=>{
    c.beginPath();c.arc(0,0,radius*step,from*PI,to*PI);illuminated(c,width)
  }
  const post=precision?9:razor?3.8:elcan?6:mgo?7:4
  const edge=r/step
  c.beginPath()
  for(const s of [-1,1]){
    mark(s*post,0,s*edge,0)
    if(precision||elcan||s>0)mark(0,s*10,0,s*edge)
  }
  etch(clamp(r*(precision?.009:.017),3.2,7))
  c.beginPath()
  const gap=razor?2:mgo?1.45:acog?1.15:atacr?1.1:.38
  for(const s of [-1,1]){
    mark(s*gap,0,s*post,0)
    if(precision||elcan||s>0)mark(0,s*gap,0,s*10)
  }
  etch(1.35)
  // Keep the short end of a variable-power combat optic uncluttered.
  c.globalAlpha=gun.sight.low===1?blend:1
  c.beginPath()
  if(precision){
    for(const s of [-1,1])for(let n=1;n<=16;n++){
      if(n/2<gap||n%2&&step<12)continue
      const tick=s*n/2,size=n%2?.13:n%4?.25:.4
      mark(tick,-size,tick,size);mark(-size,tick,size,tick)
    }
    if(tree)for(let n=2;n<=8;n++)for(const s of [-1,1]){
      if(step<9&&n%2)continue
      if(pmii&&!(n%2))mark(s*.55,n,s*n,n)
      for(let j=1;j<n;j++){
        const size=pmii&&!(n%2)?.23:j%2?.09:.15
        mark(s*j,n-size,s*j,n+size)
      }
    }
  }else if(elcan){
    // Specter-style cross with a separate stepped range scale.
    for(const s of [-1,1])for(let n=1;n<6;n++)mark(s*n,-.26,s*n,.26)
    for(let n=1;n<=8;n++){
      const size=n%2?.26:.51
      mark(-size,n,size,n)
    }
    mark(-9,6,-4,6)
    for(let n=0;n<5;n++)mark(-9+n,3.6+.36*n,-8.24+n,3.6+.36*n)
  }else if(razor){
    for(let n=3;n<9;n++)mark(-.36,n,.36,n)
  }else{
    // Chevron and machine-gun optics use a tapering ladder. The MGO
    // carries additional lateral references and a wider center opening.
    if(mgo)for(const s of [-1,1])for(let n=2;n<7;n++)mark(s*n,-.3,s*n,.3)
    for(let n=mgo?2:3;n<=8;n++){
      const y=mgo?n:2+(n-3)*1.28,end=(mgo?2.5:1.7)-n*(mgo?.225:.15)
      mark(-end,y,end,y)
      if(mgo)for(const side of [-1,1])mark(side*(end+.5),y,side*(end+.5),y+.24)
    }
  }
  etch(pmii?1.24:1.55)
  if(c.globalAlpha>.5){
    const small=step<9
    for(let n=small||acog||razor?4:2;n<=8;n+=small?4:2){
      const x=(tree?n+.78:mgo?3.4:acog?2.1:1.16)+(small?.6:0)
      label(x,acog?2+(n-3)*1.28:n,n)
    }
    if(elcan){label(-8.75,2.7,3);label(-4.6,4,7)}
    if(pmii&&!small)for(const s of [-1,1])for(const n of [4,8])label(s*n,-1,n)
  }
  c.globalAlpha=1
  if(acog){
    c.beginPath();mark(-.79,.58,0,.06);mark(0,.06,.79,.58);mark(0,.92,0,1.57)
    illuminated(c,clamp(step*.2,2.8,4.8))
    emitter(c,1.21)
  }else{
    if(mgo)litRing(.99,.66,2.34,clamp(step*.25,3.4,5))
    if(razor)litRing(1.52,.78,2.22,clamp(step*.25,3.8,6))
    if(atacr)for(let i=0;i<4;i++)litRing(.84,.5*i+.07,.5*i+.43,clamp(step*.17,2.5,4))
    emitter(c,elcan?2.54:precision?1.76:2.1)
  }
}
export function scopeSight(c,w,h,gun,view,pad,distance,limit=145){
  const x=w/2,y=h/2,r=scopeRadius(w,h),kick=view.recoil||0
  const glass=r*(.984-.019*kick)
  c.save();c.translate(x,y)
  c.beginPath();c.rect(-x,-y,w,h);c.moveTo(glass,0);c.arc(0,0,glass,0,TAU)
  c.fillStyle='#030705';c.fill('evenodd')
  const steel=c.createLinearGradient(0,-r,0,r)
  for(const [t,col] of [[0,'#4c5853'],[.26,'#17211f'],[.6,'#0a1110'],[1,'#313937']])steel.addColorStop(t,col)
  for(const [radius,width,color] of [[r+1,3,steel],[r-2,1,'#40565166'],[glass-1,2,steel]]){
    c.beginPath();c.arc(0,0,radius,0,TAU);c.strokeStyle=color;c.lineWidth=width;c.stroke()
  }
  c.beginPath();c.arc(0,0,glass,0,TAU);c.clip()
  const rim=c.createRadialGradient(0,-kick*r*.065,r*.46,0,0,glass)
  for(const [t,col] of [[0,'#071f2200'],[.54,'#06182116'],[.84,'#0621204b'],[.96,'#010b0da7'],[1,'#030808fe']])rim.addColorStop(t,col)
  rect(c,-r,-r,2*r,2*r,rim)
  c.beginPath();c.arc(0,0,glass-5,1.14*PI,1.69*PI);c.strokeStyle='#bbfaff24';c.lineWidth=1.5;c.stroke()
  if(gun.sight.flip)reflex(c,0,0,h,gun,true)
  else etched(c,gun,r,view.powerBlend,h*.0005/Math.tan(view.camera.fov*PI/360))
  const sim=view.sim,p=view.p??sim?.players[view.side],d=p?.dial
  const yards=sim?.desert,unit=yards?' YD':' M'
  const yRead=r*(pad&&h<610?-.61:.61)
  const range=distance>=limit?limit+'+ M':Math.round(distance/(yards?YARD:1))+unit
  const power=(gun.sight.flip?gun.power:view.power)+'×',hint=gun.sight.low?(pad?'LT + VIEW':r<240?'N':'N / WHEEL'):''
  const sz=clamp(r/15,10,15)
  const label=power+'   /   '+range
  const turret='ZERO '+(d?.zero??gun.zero)+unit+'  /  '+windageLabel(d)+' MIL'
  const dialSize=Math.min(sz-1,r*.089)
  text(c,0,-yRead,turret,white,dialSize,'center',true,true)
  if(sim?.wind?.mph)text(c,0,-yRead+Math.sign(yRead)*dialSize*1.55,'WIND '+windLabel(sim.wind,p.yaw),mint,dialSize,'center',true,true)
  c.font=font(sz,true)
  const labelW=c.measureText(label).width+20,keyW=hint?c.measureText(hint).width+15:0,start=-(labelW+keyW)/2
  rect(c,start,yRead-13,labelW,26,'#061411ed')
  text(c,start+labelW/2,yRead,label,mint,sz,'center',true)
  if(hint){
    rect(c,start+labelW,yRead-13,keyW,26,'#c6dccfed')
    text(c,start+labelW+keyW/2,yRead,hint,'#0b1612',sz,'center',true)
  }
  c.restore()
}
// Query the same cover, terrain and bodies as the shot. Reuse the result
// for the range display and let the beam disappear when it hits only sky.
function sightDistance(s,p,input){
  const from={x:p.x,z:p.z,y:s.world.height(p.x,p.z)+eye(p)}
  const limit=s.world.sight,reach=limit*Math.cos(input.pitch)
  const to={x:p.x+Math.sin(input.yaw)*reach,z:p.z-Math.cos(input.yaw)*reach,y:from.y+Math.sin(input.pitch)*limit}
  return Math.min(1,contact(s.world,from,to,s.units,0,false,p).t)*limit
}
export function railLight(c,x,y,view,gun,distance){
  if(distance>=60||view.vision===THERMAL)return
  const night=view.vision===NIGHT
  if(gun.light&&distance<23&&!view.env?.night){
    const reach=clamp(1-distance/23,0,1)
    const r=y*clamp(.53/Math.tan(view.camera.fov*PI/360),.55,2)
    const beam=c.createRadialGradient(x,y,0,x,y,r)
    for(const [t,col] of [[0,'#fffbd6b0'],[.26,'#fffbd670'],[.37,'#fcf7d638'],[.57,'#e9eef31e'],[.94,'#f1f4ff08'],[1,'#f1f4ff00']])
      beam.addColorStop(t,night?'#aaff92'+col.slice(-2):col)
    c.globalAlpha=(night?.78:.43)*reach
    rect(c,x-r,y-r,2*r,2*r,beam)
    c.globalAlpha=1
  }
  if(gun.laser&&view.aim<.92){
    const size=1.7+1.8*clamp(1-distance/20,0,1)
    c.save()
    c.globalAlpha=Math.min(1,(60-distance)/16)*(1-view.aim)
    const color=night?'#9fff83':gun.laser
    c.shadowBlur=night?13:8;c.shadowColor=color
    dot(c,x,y,size*2,color+'74');dot(c,x,y,size,color)
    dot(c,x,y,1.05,'#fffcd6')
    c.restore()
  }
}
export function reflex(c,mx,my,h,gun,magnified=false){
  const ring=gun.sight.style==='ring',split=gun.slots.optic==='romeo'
  c.save();c.translate(mx,my)
  if(ring){
    const r=clamp(h*.019,11,22)*(magnified?2.15:1)
    c.beginPath()
    if(!split)c.arc(0,0,r,0,TAU)
    for(let n=0;n<4;n++){
      c.rotate(PI/2)
      if(split){
        c.moveTo(Math.cos(.13)*r,Math.sin(.13)*r)
        c.arc(0,0,r,.13,PI/2-.13)
      }else{
        c.moveTo(r-1.6,0);c.lineTo(r+(magnified?7:4),0)
      }
    }
    illuminated(c,magnified?1.95:1.45)
    if(split)for(const y of [.42,.7])dot(c,0,r*y,1.04,'#ff5f38')
  }
  // The physical dot can shrink below one pixel at a low render scale.
  // Draw its central light on the full-DPI canvas only while inside the lens.
  emitter(c,(ring?1.63:2.05)*(magnified?1.38:1))
  c.restore()
}
export function crosshair(c,x,y,gun,p,view,laser){
  const spread=(p.aim?gun.ads:gun.spread)*(p.crouch?.64:1)*braced(gun,p)*(p.moving>2?gun.motionSpread:1)
  const projected=y*Math.tan(spread+(gun.pattern||0))/Math.tan(view.camera.fov*PI/360)
  const gap=clamp(2.25+projected,gun.pellets?17:4.5,gun.pellets?48:21)+view.kick*11
  c.save();c.translate(x,y);c.globalAlpha=1-view.aim
  c.beginPath()
  for(let i=0;i<4;i++){
    c.rotate(PI/2)
    if(gun.pellets){
      c.moveTo(gap*Math.cos(.48),-gap*Math.sin(.48))
      c.arc(0,0,gap,-.48,.48)
    }else{
      c.moveTo(gap,0);c.lineTo(gap+8,0)
    }
  }
  c.lineWidth=3;c.strokeStyle='#07100e90';c.stroke()
  c.lineWidth=1.4;c.strokeStyle=white;c.stroke()
  if(!laser||view.vision===THERMAL)dot(c,0,0,1.4,white)
  c.restore()
}
function weaponPanel(c,right,h,compact,p,kit,gun,tool,pad,col,view,corner){
  const width=compact?218:248,l=right-width,r=right-12,x=l+12
  // Compensate for the extra scale applied to fit both cards in portrait.
  const body=corner<.9?16:14
  const low=p.ammo<=Math.ceil(gun.mag*.25),other=weaponFor(p,true)
  const ink='#b0bbb658',ammo=low?FOE:white
  const base=c.createLinearGradient(l,0,right,0)
  base.addColorStop(0,'#0d1918c7');base.addColorStop(1,'#06110fdb')
  rect(c,l,h-201,width,134,base)
  rect(c,l,h-201,3,62,col)
  const fit=(left,y,str,color,size,space)=>{
    c.fillStyle=color;c.font=font(size);c.textBaseline='middle';c.textAlign='left'
    c.fillText(str,left,y,space)
  }
  const role=compact?kitCode(p):ROLES[kit.role].name.toUpperCase()
  const mode=gun.mode.toUpperCase()+' · '+gun.caliber.toUpperCase()
  const suppressed=gun.suppressed?'SUPPRESSED':''
  text(c,r,h-186,suppressed,light,body-1,'right')
  const headerSpace=r-x-c.measureText(suppressed).width-6,header=role+' / '+mode
  c.font=font(body)
  fit(x,h-186,c.measureText(header).width>headerSpace?mode:header,col,body,headerSpace)
  const reserve='/ '+p.reserve
  text(c,r,h-154,reserve,light,18,'right')
  const magX=r-c.measureText(reserve).width-5
  const count=String(p.ammo).padStart(2,'0')
  text(c,magX,h-161,count,ammo,39,'right')
  fit(x,h-162,gun.name.toUpperCase(),white,22,magX-x-c.measureText(count).width-9)
  rect(c,x,h-142,r-x,2,ink)
  const progress=p.reload?1-p.reload/gun.reload:p.ammo/gun.mag
  rect(c,x,h-142,(r-x)*clamp(progress,0,1),2,p.reload?GOLD:low?FOE:col)
  const accessory=braced(gun,p)<1?'BRACED':gun.light&&gun.laser?'LIGHT + LASER':gun.laser?'LASER':gun.light?'LIGHT':''
  text(c,r,h-129,accessory,mint,body-1,'right')
  const room=r-x-c.measureText(accessory).width-6
  const power=gun.power>1?' · '+view.power+'×':''
  const hint=gun.sight.flip&&!pad&&!view.scoped&&view.aim>.95?' [N]':''
  const sight=gun.sight.name.toUpperCase()+power+hint
  c.font=font(body)
  const status=p.reload?'RELOADING':low&&!tool?p.reserve?'RELOAD  ['+(pad?'X':'R')+']':'NO RESERVE':
    c.measureText(sight).width>room?sight.slice(sight.indexOf(' ')+1):sight
  fit(x,h-129,status,p.reload?GOLD:low&&!tool?FOE:light,body,room)
  rect(c,l,h-117,width,50,'#14282491')
  const row=(y,key,label,value,color)=>{
    const keyW=pad?46:23
    rect(c,x,y-8,keyW,16,'#a6c5b626')
    text(c,x+keyW/2,y,key,white,corner<.9?15:12,'center',corner>=.9)
    text(c,r,y,value,color,compact?body:13,'right',!compact)
    fit(x+keyW+7,y,label,color,body,r-x-keyW-13-c.measureText(value).width)
  }
  row(h-104,tool?'—':pad?'LT + Y':'Y',(tool?'':compact?'SWAP ':'SWAP   ')+other.name.toUpperCase(),
    p.stowed+'/'+p.spare,tool?light:p.stowed||p.spare?white:FOE)
  row(h-80,tool?pad?'B':'X':pad?'HOLD X':'X',TOOLS[kit.tool].name.toUpperCase(),
    (p.toolCool>0?p.toolCool.toFixed(1)+'s  ':'')+'×'+p.charges,tool?GOLD:p.charges?col:light)
  const stance=p.vault?'VAULT':p.melee?'KNIFE':p.crouch?'CROUCH':p.sprinting?'SPRINT':p.moving>.5?'WALK':'STAND'
  text(c,right,h-51,stance+'  ·  '+Math.round(p.hp)+' HP',p.hp>20?white:FOE,16,'right',false,true)
  for(let j=0;j<10;j++)rect(c,right-141+j*14.4,h-35,12.5,4,p.hp>j*MAX_HP/10?p.hp>20?col:FOE:ink)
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
function pairCard(c,x,y,j,o,a,b,focused,accent,compact,time,direct,assignments,op){
  const w=compact?212:254
  const active=o.paused?'PAUSED':o.mode==='recon'&&o.reconUntil?'RECON · '+Math.ceil(o.reconUntil-time)+' S':
    o.assault&&o.mode==='move'?'ASSAULT':o.mode==='move'&&o.points.length>1?'ROUTE ×'+o.points.length:modes[o.mode].toUpperCase()
  const lbl=o.ready?'STAND BY':o.staged?'WAIT · '+stagedLabel(o.staged).toUpperCase():active+(o.draft.length?' · '+o.draft.length+' PLANNED':'')
  const state=a.rescue!=null||b.rescue!=null?'MEDIC OUT':o.mode==='suppress'?'FIRING · '+Math.max(0,Math.ceil(o.until-time))+' S':
    o.mode==='focus'?'TARGET ONLY':activeRule(o).toUpperCase()
  rect(c,x,y,w,58,focused?'#0c1919c9':'#0b1513a3')
  rect(c,x,y,3,58,focused?accent:'#a3b0a96d')
  text(c,x+14,y+13,(direct?(j?'→ ':'← '):'')+'0'+(j+1),focused?accent:light,12,'left',true)
  if(a.waiting&&b.waiting){
    text(c,x+w-10,y+13,reserveLabel(op).toUpperCase(),light,14,'right')
    const role=u=>u.name.toUpperCase()+' · '+kitCode(u)
    text(c,x+14,y+37,op.support?role(a)+'     '+role(b):'NO SECOND PAIR',op.support?accent:light,14)
    return
  }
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
function drawGuardIDs(c,s,side,project,w,h,vision){
  const used=[]
  const p=s.players[side],world=s.world
  for(const u of s.guards){
    const id=guardMarker(s,side,u)
    if(!id)continue
    const danger=s.execution?.id===u.id
    // Preserve the assignment on the map. Avoid tracking a moving enemy
    // through smoke in the field, except for thermal and rescue warnings.
    if(!danger&&vision!==THERMAL&&world.smoke?.length&&
      smokeBlocks(world.smoke,world.smokeWind,p,u,up(p),up(u)-.1))continue
    const v=project(u,eye(u)+.46)
    if(!v||v.x<0||v.x>w||v.y<0||v.y>h)continue
    if(!id.number){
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
  if(!guardMarker(sim,side,sim.units[guardId]))return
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
  const seconds=input.yHeld??input.upHeld??input.downHeld??input.xHeld??input.clearHold
  if(seconds!=null&&seconds>=.08){
    const switching=input.yHeld!=null,optic=input.upHeld!=null
    const caption=input.xHeld!=null?'X   /   RELEASE TO RELOAD   ·   HOLD FOR KIT':
      switching?'Y   /   RELEASE TO SWITCH   ·   HOLD TO EXECUTE':
      optic?'↑   /   RELEASE FOR FIRE RULE   ·   HOLD FOR OPTICS':
      input.downHeld!=null?'↓   /   TAP TO '+(holdOrder(sim,side,group)==='follow'?'REGROUP':'HOLD POSITION')+'   ·   HOLD FOR VISION':'LS   /   HOLD TO CLEAR IDs'
    tag(c,mx,h-83,caption,white,16)
    rect(c,mx-111,h-67,222,4,dark)
    const duration=input.xHeld!=null?.45:input.clearHold!=null?.55:.5
    rect(c,mx-111,h-67,222*clamp(seconds/duration,0,1),4,accent)
    return
  }
  const order=input.quick()
  const identified=order.point?.id!=null&&guardMarker(sim,side,sim.units[order.point.id])
  const narrow=mx<425
  const y=identified&&view.aim<.5?Math.min(h/2+126,h-89):h-89
  const recipient=groups[group].toUpperCase()
  const action=(order.reason||order.label).toUpperCase()
  const tint=order.reason?light:order.id==='focus'&&identified?FOE:order.id==='help'?GOLD:accent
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
  if(mx>=565&&!aiming)hints.push([markKey,'Mark'],['Hold ↑','Binos'])
  if(mx>=650&&!aiming&&!staged)hints.push(['Hold ↓','Vision'])
  hints.push(['View','Map'])
  if(!aiming)hints.push(staged?['Hold Y','Execute · '+staged]:['Y','Switch'])
  if(narrow&&armed&&aiming)hints.shift()
  fieldHints(c,mx,h,hints)
}
function fieldHints(c,mx,h,hints){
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
  return used
}

// The operation occupies the same corner as classic orders. Limit the
// title width instead of pushing a countdown off screen on a long name.
function fitTitle(c,x,y,title,width,color,size){
  c.font=font(size)
  if(c.measureText(title).width>width){
    let lo=0,hi=title.length
    while(hi-lo>1){
      const n=(lo+hi)>>1
      if(c.measureText(title.slice(0,n)+'…').width>width)hi=n
      else lo=n
    }
    title=title.slice(0,lo)+'…'
  }
  text(c,x,y,title,color,size)
}
function operationBox(sim,w,h,left){
  const width=Math.min(312,Math.max(190,w*(w<800?.53:.34)))
  const row=h<535?26:h<640?35:40
  return {left,top:16,width,row,height:51+row*currentStage(sim.operation).goals.length}
}
function operationReadout(c,sim,side,pad,box){
  const {left,top,width,row,height}=box,right=left+width-10
  const op=sim.operation,stage=currentStage(op),p=sim.players[side]
  const urgent=op.limit&&op.limit-sim.time<=30
  rect(c,left,top,width,height,'#071412d4')
  rect(c,left,top,3,49,ALPHA)
  text(c,left+12,top+13,'STAGE '+(op.stage+1)+' / '+op.stages.length,ALPHA,13,'left',true)
  text(c,right,top+13,operationClock(sim)+(op.limit?' LEFT':''),urgent?FOE:op.limit?GOLD:light,13,'right',true)
  const rule=stage.goals.length===1?'':stageRule(stage).toUpperCase()
  text(c,right,top+34,rule,GOLD,14,'right')
  fitTitle(c,left+12,top+34,stage.name.toUpperCase(),width-30-c.measureText(rule).width,white,19)
  for(const [i,g] of stage.goals.entries()){
    const y=top+50+row*i,color=goalColor(g)
    const nameY=y+(row===26?13:row*.29),state=goalStatus(g,sim,side).toUpperCase()
    rect(c,left+9,y,width-18,1,'#bfe5d534')
    rect(c,left+10,y+row/2-10,21,20,color)
    text(c,left+20.5,y+row/2,g.code,'#081816',17,'center')
    text(c,right,nameY,state,color,15,'right')
    fitTitle(c,left+40,nameY,g.name,width-58-c.measureText(state).width,available(g)?white:light,row===40?17:15)
    if(row!==26){
      const action=(g.optional?'BONUS   /   ':'')+goalTask(g,sim,side,pad).toUpperCase()
      const distance=g.kind==='survive'||g.done?'':Math.round(dist(p,g))+' M'
      text(c,right,y+row*.72,distance,light,12,'right',true)
      fitTitle(c,left+40,y+row*.72,action,width-55-c.measureText(distance).width,color,14)
    }
    if(g.elapsed>0||g.done)rect(c,left+10,y+row-2,(width-20)*clamp(g.done?1:g.elapsed/g.seconds,0,1),2,color)
  }
}

// Display each active objective, including a separate bearing for a
// teammate's task. Never displace the actual point to separate two tags.
function operationPins(c,sim,p,input,view,project,w,h,box,waypoints){
  if(view.scoped||p.zoom||h<355)return
  const used=[
    {x:box.left+box.width/2,y:box.top+box.height/2,half:box.width/2,high:box.height/2},
    {x:w/2,y:h/2,half:view.aim>.5?120:41,high:view.aim>.5?120:52},
    {x:w/2,y:h/2+88,half:174,high:24},
    {x:146,y:h-116,half:152,high:104},{x:w-146,y:h-110,half:152,high:102}
  ]
  for(const {x,y,half} of waypoints??[])used.push({x,y,half,high:11})
  for(const u of sim.friendlies){
    if(u===p||u.dead||dist2(p,u)>86**2)continue
    const v=project(u,u.hp?eye(u)+.5:.87)
    if(v)used.push({x:v.x,y:v.y-6,half:35,high:15})
  }
  const frame={left:16,right:w-16,top:86,bottom:h-84},marks=[]
  for(const g of currentStage(sim.operation).goals){
    if(!available(g)||g.kind==='survive')continue
    const d=dist(p,g)
    if(atGoal(sim,g,p))continue
    const v=project(g,d<12?1.66:3.1)
    const x=v?v.x:diff(bearing(p,g),input.yaw)>0?w:0,y=v?v.y:h/2
    const off=!v||x<=0||x>=w||y<=0||y>=h
    if(!off&&view.aim>.7&&Math.hypot(x-w/2,y-h/2)<145)continue
    const caption=g.code+' · '+Math.round(d)+' M'
    // Two targets on the same bearing can have different elevations.
    // Reserve both diamonds before placing a caption over either one.
    const pinned=!off&&Math.hypot(x-w/2,y-h/2)>30
    if(pinned)used.push({x,y,half:8,high:8})
    marks.push({caption,color:goalColor(g),off,pinned,x,y})
  }
  for(const mark of marks){
    const {caption,color,pinned,x,y}=mark
    c.font=font(16)
    const half=c.measureText(caption).width/2+10
    const tag=mark.tag=placeLabel(x,y-30,half,12,used,frame)
    if(pinned){
      if(tag)line(c,x,y,tag.x,tag.y,color,1.4)
      diamond(c,x,y,5.2,color)
    }
  }
  for(const {tag,caption,color,off,x,y} of marks)if(tag){
    rect(c,tag.x-tag.half,tag.y-12,tag.half*2,24,'#071412e8')
    text(c,tag.x,tag.y,caption,color,16,'center')
    if(off){
      const horizontal=x<=0||x>=w,dx=horizontal?(x<=0?-1:1):0,dy=horizontal?0:y<=0?-1:1
      const u=tag.x+dx*(tag.half+3),v=tag.y+dy*15
      line(c,u+dy*6,v+dx*6,u+dx*6,v+dy*6,color,2.5)
      line(c,u-dy*6,v-dx*6,u+dx*6,v+dy*6,color,2.5)
    }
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
    const left=compact?18:32,right=w-left,box=s.operation&&operationBox(s,w,h,left)
    const p=s.players[side],c=this.ctx,col=side?BRAVO:ALPHA
    const kit=KITS[p.kit],gun=weaponFor(p),tool=input.tool&&p.hp>0&&!p.zoom
    if(canvas.width!==Math.round(W*pr)||canvas.height!==Math.round(H*pr)){canvas.width=Math.round(W*pr);canvas.height=Math.round(H*pr)}
    c.setTransform(scale*pr,0,0,scale*pr,0,0);c.clearRect(0,0,w,h)
    this.advance(dt)
    if(s.world.smoke?.length){
      const haze=smokeHaze(s.world.smoke,s.world.smokeWind,view.camera.position)
      if(haze>.01){
        c.globalAlpha=haze*(view.vision===THERMAL?.13:.69)
        rect(c,0,0,w,h,view.vision===THERMAL?'#808080':view.vision===NIGHT?'#53774b':s.night?'#454349':'#9e9484')
        c.globalAlpha=1
      }
    }
    view.feedback.draw(c,w,h,view.feedbackTime,settings,view.vision)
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
      const raised=p.hp>0&&!tool&&!p.zoom&&!p.melee&&!p.vault&&!treating&&!p.reload&&!p.sprinting
      const rail=raised&&(gun.light||gun.laser)
      const range=rail||view.scoped?sightDistance(s,p,sightAngles(p,input)):s.world.sight
      if(rail)railLight(c,mx,my,view,gun,range)
      const waypoints=view.aim<.55&&!tool?drawWaypoints(c,s,project,side,group,w,h):null
      if(box)operationPins(c,s,p,input,view,project,w,h,box,waypoints)
      else if(s.territory){
        if(distance>objective.radius)mark(objective,'ZONE · '+Math.ceil(distance-objective.radius)+' M',GOLD,3.4,true)
      }else if(distance>3.35)mark(objective,(objective.code?objective.code+'  ·  ':'')+Math.round(distance)+' M',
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
      if(s.battlefield&&!view.scoped)for(const u of s.battlefield.teams[0]){
        if(!u.hp||dist2(u,p)>80**2)continue
        const a=project(u,eye(u)+.35)
        if(a&&a.y>50&&a.y<h-60&&s.world.visible(p,u,eye(p),eye(u)))chevron(c,a.x,a.y,4,ALPHA)
      }
      drawGuardIDs(c,s,side,project,w,h,view.vision)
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
      if(p.hp>0&&!tool&&!p.zoom&&!p.melee&&!p.vault&&!treating&&view.aim<.9&&!view.scoped)
        crosshair(c,mx,my,gun,p,view,raised&&gun.laser&&range<54)
      if(view.scoped)scopeSight(c,w,h,gun,view,pad,range,s.world.sight)
      else if(raised&&view.aim>.95&&view.gun.userData.red?.visible)reflex(c,mx,my,h,gun)
      if(p.zoom)binoculars(c,w,h,s,p,input,pad)
      if(tool)toolSight(c,this.app,p,mx,my,h,scale)
      if(this.hit>0&&!p.zoom){
        c.globalAlpha=clamp(this.hit*5,0,1)
        for(const x of [-1,1])for(const y of [-1,1])line(c,mx+x*6,my+y*6,mx+x*12,my+y*12,this.kill?FOE:white,2.5)
        c.globalAlpha=1
      }
    }
    // Compass and objective status.
    const alerted=s.alertUntil>s.time
    const obs=alerted?'IN CONTACT':s.danger>.12?'SUSPICIOUS':p.hidden?'CONCEALED':s.seen?'ALL CLEAR':'UNDETECTED'
    const tint=alerted?FOE:s.danger>.12?GOLD:mint
    if(!wheel&&w>800)compass(c,mx,34,input.yaw,clamp(w-685,190,485))
    if(!wheel&&w>800&&Math.abs(dir)<.95&&objective.kind!=='survive'&&(!s.territory||distance>objective.radius))
      diamond(c,mx+dir*180/PI*3.8,59,4.2,box?goalColor(objective):s.saved?ALPHA:GOLD)
    if(!wheel&&s.execution){
      const {pinned,remaining}=s.execution
      const label=pinned?'GUARD PINNED   /   COUNTDOWN PAUSED':'PRISONER IN DANGER'
      tag(c,mx,w>800?88:53,label+'   /   '+Math.ceil(remaining-1e-8)+' s',pinned?GOLD:FOE,21)
    }
    if(!wheel&&box)operationReadout(c,s,side,pad,box)
    if(!wheel&&!box&&!s.territory){
      const objectiveTitle=s.intel?
        (s.saved?intelExit(s):intelLabel(s,objective,'  /  ')).toUpperCase():s.saved?'ESCORT TO EXTRACTION':s.map.teamRescue?'FREE THE SCOUT':'FREE THE PRISONER'
      diamond(c,left+10,39,7,s.saved?ALPHA:GOLD)
      text(c,left+32,39,objectiveTitle,white,22,'left',false,true)
      const status=(s.intel?intelCount(s)+'/'+s.intel.length+' INTEL   /   ':'')+clockText(s.time)+'   /   '+Math.round(distance)+' M'+(!s.intel&&s.map.teamRescue&&!s.saved?'   /   2 NEEDED':'')
      text(c,left+32,64,status,light,13,'left',true,true)
      if(objective.search&&distance>3.35)
        text(c,left+32,84,searchLabel(s,objective).toUpperCase(),GOLD,14,'left',false,true)
    }
    if(!wheel){
      if(s.territory){
        const inside=distance<=objective.radius
        const state=!p.hp?'OUT OF ACTION':inside?'INSIDE ZONE':Math.ceil(distance-objective.radius)+' M TO ZONE'
        text(c,right,36,state,!p.hp?FOE:inside?mint:GOLD,19,'right',false,true)
        text(c,right,56,clockText(s.time),light,14,'right',true,true)
      }else{
        text(c,right,36,obs,tint,20,'right',false,true)
        const d=clamp(s.danger,0,1)
        for(let j=0;j<12;j++)rect(c,right-9*(j+1),56,7,3,d*12>j?tint:'#f8f9de55')
      }
      if(settings.fps)text(c,right,78,view.fps+' FPS   '+(view.renderer.software?'CPU  ':'WebGL 2  ')+view.renderer.domElement.width+' × '+view.renderer.domElement.height,white,12,'right',true,true)
      if(view.vision)text(c,right,settings.fps?99:78,visionNames[view.vision].toUpperCase(),view.vision===NIGHT?'#b3ffb1':white,14,'right',true,true)
      if(p.hp&&!p.zoom&&s.sync[side].targets.length)syncBanner(c,s.sync[side],mx,pad,s.execution,tool)
      if(p.hp>0&&!tool&&!p.zoom&&!p.vault&&!p.melee){
        const interaction=s.nextInteraction(side)
        const zone=box&&currentStage(s.operation).goals.find(g=>available(g)&&atGoal(s,g,p))
        const command=['busy','needHelp'].includes(interaction?.action)?'':pad?'[A]  ':'[E]  '
        if(treating)reviveBar(c,mx,my+87,treating,'REVIVING '+treating.name.toUpperCase())
        else if(knife)tag(c,mx,my+81,(pad?'[ PRESS RS ]':'[V]')+'  SILENT TAKEDOWN',mint,20)
        else if(interaction?.action==='revive')tag(c,mx,my+81,'HOLD '+command+interaction.label.toUpperCase()+'  ·  '+REVIVE_TIME+' s',GOLD,19)
        else if(interaction)tag(c,mx,my+81,command+interaction.label.toUpperCase(),GOLD,21)
        else if(s.world.vaultPath(p,input.yaw))tag(c,mx,my+81,(pad?'[A]':'[SPACE]')+'  VAULT',white,18)
        else if(zone)tag(c,mx,my+81,zone.code+'  /  '+goalStatus(zone,s,side).toUpperCase(),goalColor(zone),18)
        else if(!box&&s.progress>0)tag(c,mx,my+81,'EXTRACTING  '+Math.min(100,Math.round(s.progress*66.67))+'%',mint,21)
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
    // Keep both corner readouts separated on narrow portrait displays.
    const corner=clamp((w-2*left-8)/430,.7,1)
    if(!wheel||w>1220){
      c.save();c.translate(left*(1-corner),h*(1-corner));c.scale(corner,corner)
      const squad=s.squads[side],orders=s.teams[side]
      const commands=pad&&!wheel&&!tool&&!p.zoom&&p.hp>0&&!this.app.waiting&&!input.aiming()
      const title=!group&&s.operation&&squad.some(u=>u.waiting)?'All active':groups[group]
      const heading=(commands&&compact?'':p.name.toUpperCase()+' / ')+title.toUpperCase()
      text(c,left,h-167,heading,col,18,'left',false,true)
      if(commands){
        const verb=holdOrder(s,side,group)==='follow'?'REGROUP':'HOLD'
        const up='↑ FIRE RULE'
        text(c,left+(compact?212:254),h-167,up+'   ↓ '+verb,white,compact?13:14,'right',false,true)
        const select=settings.cyclePairs?'← →   CYCLE PAIRS':group?'SAME SIDE AGAIN FOR ALL':'← →   SELECT PAIR'
        text(c,left+3,h-15,select,light,13,'left',true,true)
      }
      if(!tool&&!wheel&&input.aiming()&&gun.power>1){
        const legend=view.scoped?'↑ ↓ ZERO   ← → WINDAGE':(p.dial?.zero??gun.zero)+' M   '+windageLabel(p.dial)+' MIL'
        text(c,left+3,h-15,legend,light,13,'left',true,true)
      }
      for(let j=0;j<2;j++)pairCard(c,left,h-150+j*62,j,orders[j],squad[2*j],squad[2*j+1],group===0||group===j+1,col,compact,s.time,commands&&!settings.cyclePairs,s.sync[side].assignments,s.operation)
      if(net?.connected){
        const other=s.players[1-side]
        const state=other.dead?'KIA':other.hp>0?Math.round(dist(p,other))+' M':'DOWN '+secondsLeft(other)+'s'
        text(c,left,h-194,leaders[1-side].toUpperCase()+' · '+kitCode(other)+' · '+state+(net.latency?'   '+net.latency+' MS':''),other.hp?side?ALPHA:BRAVO:FOE,14,'left',true,true)
      }
      this.log.forEach((entry,j)=>{
        const y=h-(net?.connected?224:196)-(this.log.length-1-j)*23
        if(box&&y<box.top+box.height+12)return
        c.globalAlpha=clamp(entry.life*2,0,1)
        text(c,left,y,entry.text,white,18,'left',false,true)
      })
      c.restore()
    }
    if(wheel||p.zoom||p.hp<=0)return
    c.save();c.translate(right*(1-corner),h*(1-corner));c.scale(corner,corner)
    weaponPanel(c,right,h,compact,p,kit,gun,tool,pad,col,view,corner)
    c.restore()
    if(tool)return
    if(pad&&w>680&&!knife&&!p.melee&&!p.vault&&!treating&&!this.app.waiting)padOrders(c,this.app,mx,h,col)
    else if(!pad&&w>835){
      if(input.aiming()){
        const point=this.app.target()
        if(point.id!=null)idHint(c,mx,h-60,'Z',this.app,point.id)
      }else if(view.aim<.4){
        const hints=[['Q','Orders'],['Tab','Map'],['RMB + Z','ID'],['Z','Switch']]
        if(!compact)hints.push(['F','Mark'],['B','Binos'])
        if(w>=1170)hints.push(['O','Vision'])
        fieldHints(c,mx,h,hints)
      }
    }
  }
}
