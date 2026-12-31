import {bearing,clamp,dist,dist2,eyes,point} from './world.js'
import {up,KNIFE_TIME} from './combat.js'
import {weaponFor} from './kits.js'
import {braced} from './arsenal.js'
import {emittingHull} from './inferno/hulls.js'
import {budgets} from './effect-catalog.js'

// The direct sound, mechanical action and reflected sound have different
// perspectives. Never pitch a first-person shot to stand in for another gun.
const rifles={
  carbine:{level:1,action:1,echo:.18,brass:.065},
  lmg:{level:1.08,action:.81,echo:.21,brass:.071},
  sniper:{level:1.21,action:.92,echo:.27,brass:.088},
  pdw:{level:.94,action:1.23,echo:.135,brass:.044}
}
// Base rate, secondary layer and its gain. Combine a close report with a
// different transient or pressure wave before the outdoor reflections.
const signatures={
  carbine:[1,'lmg',.32],mk18:[1.07,'kalash',.42],hk416:[.98,'lmg',.42],m16:[1.02,'sniper',.34],
  scar:[.91,'heavy',.59],m7:[.94,'heavy',.53],bren:[1.09,'lmg',.34],aug:[1.04,'kalash',.32],
  lmg:[1,'carbine',.25],m240:[.87,'heavy',.56],mk46:[1.09,'carbine',.32],mk48:[.93,'heavy',.48],
  m27:[1.07,'carbine',.41],m250:[.95,'heavy',.46],mg5:[.91,'kalash',.46],negev:[.96,'sniper',.43],
  sniper:[1,'heavy',.46],mk22:[.94,'heavy',.57],l115:[.89,'heavy',.54],mk12:[1.16,'carbine',.51],
  m110:[1.06,'lmg',.51],mk20:[1.09,'heavy',.46],ebr:[1.04,'lmg',.43],m107:[.82,'sniper',.67],
  pdw:[1,'carbine',.34],mp5:[.94,'pistol',.43],sd:[.9,'pistolCan',.36],ump:[.82,'lmg',.41],
  p90:[1.13,'carbine',.4],apc:[1.05,'pistol',.37],m1014:[.98,'heavy',.51],rattler:[.86,'lmg',.42],
  m17:[1,'carbine',.26],g19:[1.08,'pdw',.32],m9:[.97,'kalash',.28],
  mk23:[.82,'lmg',.38],five:[1.18,'pdw',.33],p226:[.94,'carbine',.34],
  ak47:[.88,'lmg',.45],ak74:[1.03,'carbine',.3],aks:[1.14,'pistol',.33],
  rpk:[.98,'lmg',.41],pkm:[.9,'kalash',.5],svd:[.96,'kalash',.4]
}
// Mix the filtered muzzle pressure separately from the short gas release.
// Keep the Barrett's original QDL recording and balance.
const suppressors={
  pistol:{body:.56,hz:7900,echo:.29},
  compact:{body:.42,hz:2180,gas:.24,rate:1.09,echo:.28},
  subsonic:{body:.34,hz:1100,gas:.17,rate:.96,echo:.14},
  rifle:{body:.43,hz:2750,gas:.31,rate:1,echo:.33},
  large:{body:.49,hz:2900,gas:.34,rate:.87,echo:.36},
  magnum:{body:.52,hz:3150,gas:.39,rate:.76,echo:.4},
  qdl:{body:.23,hz:1580,gas:.47,rate:1,echo:.23,cue:'qdl'}
}
function suppressedMix(w){
  if(w.pistol)return suppressors.pistol
  if(w.speed<airSpeed)return suppressors.subsonic
  if(w.id==='m107')return suppressors.qdl
  if(w.voice==='pdw')return suppressors.compact
  if(w.mode==='bolt')return suppressors.magnum
  if(w.caliber==='7.62 NATO'||w.caliber==='6.8×51')return suppressors.large
  return suppressors.rifle
}
function actionRate(w){
  return rifles[w.voice].action*Math.sqrt(signatures[w.id]?.[0]||1)
}
function motor(w){
  return w.pistol?'pistol':w.pellets?'shotgun':w.id==='m107'?'heavy':w.voice
}
const launches={rocket:.98,heavyrocket:1.13,grenade:1.06}
const surfaces={stone:.33,metal:.31,wood:.38,dirt:.3,glass:.29}
const blasts={
  grenade:{level:.81,rate:1.4,grit:.45},
  mine:{level:.86,rate:1.22,grit:.36},
  rocket:{level:.98,rate:1.04,grit:.18},
  heavyrocket:{level:1.09,rate:.86,grit:.23},
  truck:{level:1.05,rate:1.04,hull:true},
  armor:{level:1.14,rate:.89,hull:true}
}
const vary=(v=1,spread=.028)=>v*(1+spread*(2*Math.random()-1))
const airSpeed=343

// Snapshot the source position. A delayed shot should not follow its owner.
// Shots crossing solid geometry lose their high end and much of their level.
export function spatial(world,p,pos,occlude=false,source=pos){
  const at={x:pos.x,z:pos.z},dy=pos.y??up(pos),ear=up(p)
  const listener=p.lean?eyes(p):p
  const distance=Math.hypot(dist(at,listener),dy-ear)
  const angle=bearing(listener,at)-p.yaw
  const blocked=occlude&&distance>1&&world.trace(listener,at,ear,dy,0,false,true,null,emittingHull(world,source))<=1
  const cutoff=blocked?1250:18500/(1+.024*distance)*(1-.46*Math.max(0,-Math.cos(angle)))
  return {at,distance,pan:Math.sin(angle),delay:distance/airSpeed,cutoff,blocked}
}

// Local handling follows the visible magazine and hand, including slow
// time, cancelled reloads and guest snapshot corrections. Phase, sound,
// volume, stereo position, optional motor cue. The mag seats at 71%.
const magazine=[
  [.26,'remove',.33,-.13,'remove'],[.4,'cloth',.13,-.29],
  [.585,'shift',.12,-.23],[.71,'seat',.41,-.08,'seat']
]
const belt=[
  [.18,'rack',.21,.07,'bolt'],[.28,'boxOut',.37,-.15,'remove'],
  [.37,'links',.18,-.28],[.47,'cloth',.18,-.24],[.57,'links',.24,-.2],
  [.71,'boxIn',.38,-.1,'seat'],[.823,'lock',.33,.08,'bolt']
]
const shell=[[.2,'shift',.105,-.2],[.71,'shell',.38,-.08,'shell']]
const knife=[
  [.21,'swipe',.36,.09],[.48,'stab',.62,.03,'stab'],[.736,'cloth',.14,.19]
]
const cycle=[
  [.32,'rack',.34,.21,'bolt'],[.67,'lock',.37,.18,'bolt']
]

export class WeaponFeedback {
  constructor(app){this.app=app;this.sound=app.sound;this.reset()}
  reset(){
    this.hand=null;this.cycling=null;this.room=null
    this.shots=new WeakMap()
    this.sound.stopWeapons()
  }
  pulse(name,amount=1,source){
    if(this.app.screen==='game'||this.app.screen==='range')this.app.input.rumble(name,amount,source)
  }
  ready(kind,on){
    const heavy=kind==='heavyrocket'||kind==='rocket'
    const pan=kind==='mine'||kind==='medkit'?-.14:.1
    this.sound.cue(on?'shift':'cloth',on?.16:.095,{rate:vary(heavy?.83:1.1),pan})
  }
  optic(low){
    this.sound.cue('shift',.064,{rate:vary(1.48),pan:-.12})
    this.sound.cue('dry',.119,{delay:.039,rate:vary(low?.94:1.26),pan:-.07})
    this.pulse('select',.6)
  }
  dry(p){
    if(p?.hp>0&&!p.ammo&&!p.reserve&&!p.cool&&!p.reload&&!p.vault&&!p.melee&&!p.zoom&&!this.app.waiting){
      this.sound.cue('dry',.28,{rate:vary(actionRate(weaponFor(p))),pan:.1,priority:3})
      this.pulse('dry')
    }
  }
  // Trace the nearby walls and rock faces only on a shot and reuse the result
  // until the listener changes position or stance. No per-frame ray fan.
  reflect(p,source,delay,level,rate,room){
    const world=this.app.sim.world,y=source.y??up(p)
    if(!this.room||this.room.interior!==room||dist2(this.room,source)>2.25||Math.abs(y-this.room.y)>.35){
      const returns=[]
      for(let i=0;i<8;i++){
        const yaw=i*Math.PI/4,surface={}
        const t=world.trace(source,point(source,yaw,28),y,y,0,false,false,surface)
        if(t<=0||t>1||surface.material==='dirt')continue
        const d=t*28
        returns.push({at:point(source,yaw,d),d,wood:surface.material==='wood'})
      }
      this.room={x:source.x,z:source.z,y,interior:room,returns:returns.sort((a,b)=>a.d-b.d)}
    }
    const walls=this.room.returns,first=walls[0]
    if(!first)return
    const other=walls.find(w=>dist2(w.at,first.at)>(w.d*.95)**2)
    for(const r of [first,other])if(r){
      const pan=Math.sin(bearing(p,r.at)-p.yaw)
      this.sound.cue('report',level*(r.wood?.11:.2)/(1+r.d*.11),{
        delay:delay+2*r.d/airSpeed,rate:vary(rate,.047),pan,at:r.at,cutoff:r.wood?3200:7200})
    }
  }
  echo(level,rate,loc){
    let {room}=loc
    // The muzzle's enclosure governs the tail. The mixer separately filters
    // exterior sources when the listener enters a building. A zero low-pass
    // would silence even an unobstructed outdoor return.
    if(room===undefined){
      const {sim,side}=this.app,p=sim.players[side],source=loc.at||(p.lean?eyes(p):p)
      room=sim.world.roomAt?.(source.x,source.z)
    }
    const canvas=room?.k==='tent',hard=room&&!canvas
    const width=hard?.65:.34
    const cutoff=Math.min(loc.cutoff??19000,loc.blocked?2300:hard?6200:canvas?4100:10500)
    this.sound.cue(hard?'indoor':'valley',level*(canvas?.46:1),{rate:vary(rate,.052),
      delay:loc.delay+vary(hard?.021:.052,.27),pan:(loc.pan||0)*width,width,at:loc.at,cutoff,priority:0})
  }
  report(w,level,loc,local,can){
    const [pitch,layer,mix]=signatures[w.id]||[1]
    const base=w.pistol?w.suppressed?'pistolCan':'pistol':w.pellets?'shotgun':
      w.id==='m107'?'heavy':w.role==='guard'&&!w.belt&&w.mode==='auto'?'kalash':w.voice
    const priority=local?4:2,cutoff=loc.cutoff||19000
    if(can){
      const band=limit=>Math.min(cutoff,limit*Math.sqrt(cutoff/19000))
      this.sound.cue(base,level*can.body,{...loc,priority,rate:vary(pitch,.019),cutoff:band(can.hz)})
      if(can.gas)this.sound.cue(can.cue||'baffle',level*can.gas,{...loc,priority,
        rate:vary(pitch*can.rate),cutoff:band(w.speed<airSpeed?3950:8800)})
    }else{
      this.sound.cue(base,level,{...loc,priority,rate:vary(pitch,.018)})
      // At long range combine only the dominant reports and echoes.
      if(layer&&(local||loc.distance<42&&!loc.blocked))
        this.sound.cue(layer,level*mix,{...loc,priority:local?2:1,rate:vary(Math.sqrt(pitch),.052),delay:loc.delay+.003})
    }
  }
  shot(p,u,event){
    const w=weaponFor(u),t=rifles[w.voice],local=u===p,bolt=w.mode==='bolt'
    const rate=actionRate(w),can=w.suppressed?suppressedMix(w):null,reflection=can?.echo??1
    const level=t.level*(w.flash>1?1.09:w.pistol?.92:1)
    if(local){
      this.pulse(motor(w),Math.min(1,.35+w.kick*.61)*braced(w,p))
      if(bolt)this.cycling={actor:p,time:0,gun:w}
    }
    const previous=this.shots.get(u),shot={gun:w,pellets:0,hits:w.pellets?new Set():null}
    this.shots.set(u,shot)
    if(!this.sound.weaponsAudible)return
    const now=this.sound.ctx.currentTime
    const rapid=previous?.time!=null&&previous.gun===w&&now-previous.time<Math.min(.21,w.cool*2)
    // If a slow render delivered two rounds together, don't sum both
    // transients on the same audio sample. The first shot is always immediate.
    const wait=rapid?clamp(previous.time+w.cool-now,0,.15):0
    const index=rapid?previous.index+1:0
    shot.time=now+wait;shot.index=index
    // Preserve nearby reports, incoming snaps and local weapon handling in
    // a dense firefight. Thin distant tails as the mixer fills.
    const busy=clamp(2*(this.sound.voices?.size??0)/budgets.voices-1,0,1)
    if(!local){
      const muzzle=event.start||u,loc=spatial(this.app.sim.world,p,muzzle,true),d=loc.distance
      // A shot aimed towards you has more bite than the same rifle heard
      // from behind the firing line. Use its bearing at discharge.
      const forward=.5+.5*Math.cos(bearing(muzzle,p)-(event.yaw??u.yaw))
      const gain=(.52+.21*forward)*level/(1+(w.suppressed?.124:.066)*d)
      if(!loc.blocked)loc.cutoff*=.67+.33*forward
      loc.delay+=wait
      // At distance the sharp muzzle transient gives way to the reflected field.
      const far=clamp((d-10)/65,0,1)
      this.report(w,gain*(loc.blocked?.37:1)*(1-(.32+.28*busy)*far),loc,false,can)
      if(!rapid&&busy<.9)this.echo(gain*reflection*(1-busy)*(loc.blocked?.28:.34+.25*far),rate**.4,loc)
      return
    }
    this.report(w,level*(rapid?.93:1),{delay:wait,pan:.025},true,can)
    if(!bolt)this.sound.cue('cycle',w.belt?.2:w.pellets?.24:.135,{delay:wait+.038/rate,rate:vary(rate),pan:.17,priority:2})
    if(w.belt&&index%3===0)this.sound.cue('links',.079,{delay:wait+.048,pan:-.26,rate:vary(1.23)})
    // Earth damps the ring. The P90 drops cases straight down.
    const world=this.app.sim.world,source=event.start||(p.lean?eyes(p):p),room=world.roomAt?.(source.x,source.z)
    if(w.voice!=='pdw'||w.pistol||index%2===0){
      const path=room&&room.k!=='tent'||world.roadDistance(source.x,source.z)<1.9
      const fall=Math.sqrt(2*(p.crouch?.9:1.48)/9.81)
      this.sound.cue('brass',t.brass*(path?1:.54),{delay:wait+vary(fall,.12)+(bolt?.32*w.cool:.04),
        pan:vary(w.id==='p90'?.09:.61,.26),cutoff:w.pellets?1900:path?14700:4400,rate:vary(rate,.085),priority:0})
    }
    if(!rapid||index%3===0)this.reflect(p,source,wait,level*reflection,rate**.55,room)
    if(!rapid||busy<.7)this.echo(t.echo*reflection*(rapid?.48:1)*(1-.6*busy),bolt?.78:rate**.52,{delay:wait,room})
  }
  tool(p,u,kind){
    const local=p===u,loc=local?{delay:0,pan:.05,distance:0}:spatial(this.app.sim.world,p,u,true)
    const gain=local?1:(loc.blocked?.26:.72)/(1+.062*loc.distance)
    if(Object.hasOwn(launches,kind)){
      const level=launches[kind]*gain
      this.sound.cue(kind,level,{...loc,rate:vary(),priority:local?4:2})
      this.echo(.19*level,kind==='heavyrocket'?.76:1,loc)
      if(local)this.pulse(kind)
    }else if(kind==='mine'){
      this.sound.cue('place',.43*gain,{...loc,rate:vary()})
      if(local)this.pulse('place')
    }else if(kind==='scanner'){
      if(local)this.sound.tick(true)
    }else if(loc.distance<10)this.sound.cue(kind==='ammo'?'boxOut':'cloth',.26*gain,{...loc,rate:vary()})
  }
  blast(p,e){
    const t=blasts[e.kind],loc=spatial(this.app.sim.world,p,e,true),d=loc.distance
    const gain=t.level*(loc.blocked?.56:1)/(1+d*.032)
    this.sound.cue(t.hull?'wreck':'pressure',gain,{...loc,rate:vary(t.rate),priority:3})
    if(t.grit)this.sound.cue('fragment',gain*t.grit,{...loc,rate:vary(t.rate*.82),delay:loc.delay+.016})
    if(e.kind==='mine')this.sound.cue('dirt',gain*.46,{...loc,rate:.68})
    this.echo(.26*gain,.73,loc)
    if(d<34)this.pulse('blast',t.level*(1-d/34)*(loc.blocked?.45:1),loc)
  }
  event(e){
    const {sim,side}=this.app,p=sim.players[side],u=sim.units[e.id]
    if(e.type==='shot'&&u)this.shot(p,u,e)
    if(e.type==='tool'&&u)this.tool(p,u,e.kind)
    if(e.type==='canister'){
      const loc=spatial(sim.world,p,e,true)
      const volume=(loc.blocked?.17:.39)/(1+loc.distance*.09)
      this.sound.cue('place',volume,{...loc,rate:.77})
      this.sound.cue('cloth',volume,{...loc,rate:.55,delay:loc.delay+.02})
    }
    if(e.type==='cookoff')this.blast(p,{...e,kind:'grenade'})
    if(e.type==='blast'&&Object.hasOwn(blasts,e.kind))this.blast(p,e)
    if(e.type==='armed'&&dist(p,e)<7){
      const loc=spatial(sim.world,p,e)
      this.sound.cue('arm',.29/(1+.38*loc.distance),loc)
      if(u===p&&loc.distance<3.6)this.pulse('arm')
    }
    if(e.type==='pass'&&u===p&&e.side===side){
      const loc=spatial(sim.world,p,e),proximity=clamp(1-loc.distance/2.8,0,1)
      this.sound.cue('pass',.12+.38*proximity,{...loc,rate:vary(1,.08),priority:3})
      if(proximity>.62)this.pulse('pass',proximity,loc)
    }
    if(e.type==='impact'&&e.solid){
      const loc=spatial(sim.world,p,e.end)
      if(loc.distance>54)return
      const key=typeof e.material==='string'&&Object.hasOwn(surfaces,e.material)?e.material:'dirt'
      const shot=this.shots.get(u),w=shot?.gun
      const pellet=w?.pellets?shot.pellets++:0
      // A spread is one burst of debris. Avoid stacking eight synchronized
      // impacts and losing all the distinct material transients to clipping.
      if(pellet>=4)return
      const force=pellet?.33:w?.pistol?.73:w?.voice==='sniper'?1.21:1
      this.sound.cue(key,surfaces[key]*force/(1+.14*loc.distance),{...loc,delay:loc.delay+pellet*.008,
        rate:vary(w?.pistol?1.12:w?.voice==='sniper'?.88:1,.078)})
    }
    if(e.type==='swap'&&u===p){
      this.hand=this.cycling=null
      this.pulse('swap')
      this.sound.cue('cloth',.15,{pan:-.14,rate:vary()})
      this.sound.cue('shift',.21,{delay:.07,pan:.1,rate:vary(p.drawn?1.19:.92)})
    }
    if(e.type==='reload'&&u){
      const gun=weaponFor(u)
      if(u===p){
        this.cycling=null
        this.hand={actor:p,action:'reload',phase:0}
        this.sound.cue('cloth',gun.pellets?.07:.13,{pan:-.09,rate:vary(actionRate(gun))})
      }else if(dist(u,p)<12){
        const loc=spatial(sim.world,p,u,true)
        this.sound.cue(gun.belt?'boxOut':gun.pellets?'shell':'remove',.22/(1+.36*loc.distance),
          {...loc,delay:loc.delay+gun.reload*(gun.pellets?.71:.26),rate:vary(actionRate(gun))})
      }
    }
    if(e.type==='damage'&&u){
      // A single shell may register several hits on one actor in a frame.
      // Keep one body impact per recipient and still signal a later down.
      const hits=e.cause==='shot'&&this.shots.get(sim.units[e.by])?.hits
      if(hits){
        if(hits.has(u)){
          if(u===p&&e.down)this.pulse('down')
          return
        }
        hits.add(u)
      }
      if(e.cause==='knife'){
        if(e.by===p.id){
          this.hand={actor:p,action:'knife',phase:0}
          this.sound.cue('draw',.24,{pan:.15,rate:vary(),priority:3})
          this.pulse('draw')
        }else if(dist(u,p)<6){
          const loc=spatial(sim.world,p,u,true)
          this.sound.cue('stab',.3/(1+loc.distance),{...loc,delay:loc.delay+.48*KNIFE_TIME})
        }
      }else if(u===p){
        const pan=Number.isFinite(e.angle)?Math.sin(e.angle-p.yaw):0
        this.pulse(e.down?'down':'wound',1,{pan})
        this.sound.cue('vest',e.down?.94:.79,{pan:pan*.34,rate:vary(e.down?.78:1),priority:4})
      }else if(e.cause!=='blast'){
        const loc=spatial(sim.world,p,u)
        const gain=.48/(1+.17*loc.distance)
        if(loc.distance<32||e.by===p.id)this.sound.cue('vest',e.by===p.id?Math.max(.13,gain):gain,{...loc,rate:vary()})
      }
    }
  }
  frame(p,dt){
    const w=weaponFor(p)
    if(this.cycling&&(this.cycling.actor!==p||this.cycling.gun!==w||!p.hp||p.reload||p.melee))this.cycling=null
    const action=!p.hp?null:p.melee?'knife':p.reload?'reload':this.cycling?'cycle':null
    if(!action){this.hand=null;return}
    const phase=action==='knife'?1-p.melee/KNIFE_TIME:action==='reload'?1-p.reload/w.reload:
      (this.cycling.time+=dt)/w.cool
    const steps=action==='knife'?knife:action==='cycle'?cycle:w.belt?belt:w.pellets?shell:magazine
    const rate=action==='knife'?1:actionRate(w)*(w.slots.feed==='fast'?1.14:1)
    // A handoff may find a soldier already halfway through the animation.
    // A backwards network correction must never replay a latch or bolt.
    if(this.hand?.actor!==p||this.hand.action!==action)
      this.hand={actor:p,action,phase:action==='cycle'?0:phase}
    const prior=this.hand.phase
    if(action==='reload'&&w.mode==='bolt'&&!p.ammo&&prior<.15&&phase>=.15){
      this.sound.cue('rack',.32,{pan:.21,rate:vary(rate),priority:3})
      this.pulse('bolt')
    }
    for(const [at,name,level,pan,motor] of steps)if(prior<at&&phase>=at){
      this.sound.cue(name,level,{pan,rate:vary(rate),priority:3})
      if(motor)this.pulse(motor,rate>1?.7:rate<1?1:.86)
    }
    if(action==='reload'&&!w.belt&&prior<.85&&phase>=.85){
      if(!p.ammo){
        this.sound.cue('lock',.33,{pan:.12,rate:vary(rate),priority:3})
        this.pulse('bolt')
      }else this.sound.cue('cloth',.09,{pan:-.1,rate:vary(rate)})
    }
    this.hand.phase=Math.max(prior,phase)
    if(action==='cycle'&&phase>=1)this.cycling=null
  }
}
