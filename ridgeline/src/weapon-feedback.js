import {bearing,clamp,dist,dist2,point} from './world.js'
import {up,KNIFE_TIME} from './combat.js'
import {weaponFor} from './kits.js'

// The direct sound, mechanical action and reflected sound have different
// perspectives. Never pitch a first-person shot to stand in for another gun.
const rifles={
  carbine:{level:1,action:1,echo:.18,brass:.065},
  lmg:{level:1.08,action:.81,echo:.21,brass:.071},
  sniper:{level:1.21,action:.92,echo:.27,brass:.088},
  pdw:{level:.86,action:1.23,echo:.105,brass:.044}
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
export function spatial(world,p,pos,occlude=false){
  const at={x:pos.x,z:pos.z},dy=pos.y??up(pos),ear=up(p)
  const distance=Math.hypot(dist(at,p),dy-ear)
  const angle=bearing(p,at)-p.yaw
  const blocked=occlude&&distance>1&&world.trace(p,at,ear,dy,0,false,true)<=1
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
    if(this.app.screen==='game')this.app.input.rumble(name,amount,source)
  }
  ready(kind,on){
    const heavy=kind==='heavyrocket'||kind==='rocket'
    const pan=kind==='mine'||kind==='medkit'?-.14:.1
    this.sound.cue(on?'shift':'cloth',on?.16:.095,{rate:vary(heavy?.83:1.1),pan})
  }
  dry(p){
    if(p?.hp>0&&!p.ammo&&!p.reserve&&!p.cool&&!p.reload&&!p.vault&&!p.melee&&!p.zoom&&!this.app.waiting){
      this.sound.cue('dry',.28,{rate:vary(rifles[weaponFor(p).id].action),pan:.1,priority:3})
      this.pulse('dry')
    }
  }
  // Trace the nearby walls and rock faces only on a shot and reuse the result
  // until the listener changes position or stance. No per-frame ray fan.
  reflect(p,delay,level,rate){
    const world=this.app.sim.world,y=up(p)
    if(!this.room||dist2(this.room,p)>2.25||Math.abs(y-this.room.y)>.35){
      const returns=[]
      for(let i=0;i<8;i++){
        const yaw=i*Math.PI/4,surface={}
        const t=world.trace(p,point(p,yaw,28),y,y,0,false,false,surface)
        if(t<=0||t>1||surface.material==='dirt')continue
        const d=t*28
        returns.push({at:point(p,yaw,d),d,wood:surface.material==='wood'})
      }
      this.room={x:p.x,z:p.z,y,returns:returns.sort((a,b)=>a.d-b.d)}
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
  echo(level,rate,delay,loc){
    this.sound.cue('valley',level,{rate:vary(rate,.052),delay:delay+vary(.052,.27),
      pan:(loc?.pan||0)*.34,width:.34,at:loc?.at,cutoff:loc?.blocked?2300:0,priority:0})
  }
  shot(p,u,event){
    const w=weaponFor(u),t=rifles[w.id],local=u===p
    if(local){
      this.pulse(w.id)
      if(w.id==='sniper')this.cycling={actor:p,time:0}
    }
    if(!this.sound.weaponsAudible)return
    const now=this.sound.ctx.currentTime,previous=this.shots.get(u)
    const rapid=previous&&now-previous.time<.21
    // If a slow render delivered two rounds together, don't sum both
    // transients on the same audio sample. The first shot is always immediate.
    const wait=rapid?clamp(previous.time+w.cool-now,0,.15):0
    const index=rapid?previous.index+1:0
    this.shots.set(u,{time:now+wait,index})
    if(!local){
      const muzzle=event.start||u,loc=spatial(this.app.sim.world,p,muzzle,true),d=loc.distance
      // A shot aimed towards you has more bite than the same rifle heard
      // from behind the firing line. Use its bearing at discharge.
      const forward=.5+.5*Math.cos(bearing(muzzle,p)-(event.yaw??u.yaw))
      const level=(.52+.21*forward)*t.level/(1+.066*d)
      if(!loc.blocked)loc.cutoff*=.67+.33*forward
      loc.delay+=wait
      // At distance the sharp muzzle transient gives way to the reflected field.
      const far=clamp((d-10)/65,0,1)
      this.sound.cue(w.id,level*(loc.blocked?.37:1)*(1-.32*far),{...loc,rate:vary(),priority:2})
      if(!rapid)this.echo(level*(loc.blocked?.28:.34+.25*far),t.action**.4,loc.delay,loc)
      return
    }
    this.sound.cue(w.id,t.level*(rapid?.93:1),{delay:wait,rate:vary(1,.018),pan:.025,priority:4})
    if(w.id!=='sniper')this.sound.cue('cycle',w.id==='lmg'?.2:.135,{delay:wait+.038/t.action,rate:vary(t.action),pan:.17,priority:2})
    if(w.id==='lmg'&&index%3===0)this.sound.cue('links',.079,{delay:wait+.048,pan:-.26,rate:vary(1.23)})
    // The casing lands on the right after ejection. Earth damps the ring.
    if(w.id!=='pdw'||index%2===0){
      const path=this.app.sim.world.roadDistance(p.x,p.z)<1.9
      const fall=Math.sqrt(2*(p.crouch?.9:1.48)/9.81)
      this.sound.cue('brass',t.brass*(path?1:.54),{delay:wait+vary(fall,.12)+(w.id==='sniper'?.37:.04),
        pan:vary(.61,.26),cutoff:path?14700:4400,rate:vary(t.action,.085),priority:0})
    }
    if(!rapid||index%3===0)this.reflect(p,wait,t.level,t.action**.55)
    this.echo(t.echo*(rapid?.48:1),w.id==='sniper'?.78:t.action**.52,wait)
  }
  tool(p,u,kind){
    const local=p===u,loc=local?{delay:0,pan:.05,distance:0}:spatial(this.app.sim.world,p,u,true)
    const gain=local?1:(loc.blocked?.26:.72)/(1+.062*loc.distance)
    if(Object.hasOwn(launches,kind)){
      const level=launches[kind]*gain
      this.sound.cue(kind,level,{...loc,rate:vary(),priority:local?4:2})
      this.echo(.19*level,kind==='heavyrocket'?.76:1,loc.delay,loc)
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
    this.echo(.26*gain,.73,loc.delay,loc)
    if(d<34)this.pulse('blast',t.level*(1-d/34)*(loc.blocked?.45:1),loc)
  }
  event(e){
    const {sim,side}=this.app,p=sim.players[side],u=sim.units[e.id]
    if(e.type==='shot'&&u)this.shot(p,u,e)
    if(e.type==='tool'&&u)this.tool(p,u,e.kind)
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
      this.sound.cue(key,surfaces[key]/(1+.14*loc.distance),{...loc,rate:vary(1,.078)})
    }
    if(e.type==='reload'&&u){
      if(u===p){
        this.cycling=null
        this.hand={actor:p,action:'reload',phase:0}
        this.sound.cue('cloth',.13,{pan:-.09,rate:vary(rifles[weaponFor(u).id].action)})
      }else if(dist(u,p)<12){
        const loc=spatial(sim.world,p,u,true)
        this.sound.cue(weaponFor(u).id==='lmg'?'boxOut':'remove',.22/(1+.36*loc.distance),
          {...loc,delay:loc.delay+weaponFor(u).reload*.26,rate:vary()})
      }
    }
    if(e.type==='damage'&&u){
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
    if(this.cycling&&(this.cycling.actor!==p||!p.hp||p.reload||p.melee))this.cycling=null
    const action=!p.hp?null:p.melee?'knife':p.reload?'reload':this.cycling?'cycle':null
    if(!action){this.hand=null;return}
    const phase=action==='knife'?1-p.melee/KNIFE_TIME:action==='reload'?1-p.reload/w.reload:
      (this.cycling.time+=dt)/w.cool
    const steps=action==='knife'?knife:action==='cycle'?cycle:w.id==='lmg'?belt:magazine
    const rate=action==='knife'?1:rifles[w.id].action
    // A handoff may find a soldier already halfway through the animation.
    // A backwards network correction must never replay a latch or bolt.
    if(this.hand?.actor!==p||this.hand.action!==action)
      this.hand={actor:p,action,phase:action==='cycle'?0:phase}
    const prior=this.hand.phase
    if(action==='reload'&&w.id==='sniper'&&!p.ammo&&prior<.15&&phase>=.15){
      this.sound.cue('rack',.32,{pan:.21,rate:vary(rate),priority:3})
      this.pulse('bolt')
    }
    for(const [at,name,level,pan,motor] of steps)if(prior<at&&phase>=at){
      this.sound.cue(name,level,{pan,rate:vary(rate),priority:3})
      if(motor)this.pulse(motor,rate>1?.7:rate<1?1:.86)
    }
    if(action==='reload'&&w.id!=='lmg'&&prior<.85&&phase>=.85){
      if(!p.ammo){
        this.sound.cue('lock',.33,{pan:.12,rate:vary(rate),priority:3})
        this.pulse('bolt')
      }else this.sound.cue('cloth',.09,{pan:-.1,rate:vary(rate)})
    }
    this.hand.phase=Math.max(prior,phase)
    if(action==='cycle'&&phase>=1)this.cycling=null
  }
}
