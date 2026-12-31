import {groupOf} from './squad.js'
import transmissions from '../assets/radio-cues.json' with {type:'json'}
import {dist2} from './world.js'
import {hudLevels} from './hud-settings.js'
import {weaponFor} from './kits.js'
import {spatial} from './weapon-feedback.js'

const active=a=>a?.hp>0&&!a.dead&&!a.waiting
const rangers=['Vega','Sato','Reed','Pike']
const opponents=['Knox','Dunn','Moss','Vale']
const reach=34

// A single optional line underneath SquadRadio. Never reserve the command
// channel or modify the simulation. Pick the nearest useful voice from this
// frame only, so a burst, a pause or a reconnect cannot build a speech queue.
export class BattleVoices {
  constructor(sound){this.sound=sound;this.reset()}
  interrupt(){
    if(this.source)this.source.stop()
    if(this.caption)this.caption.hidden=true
    this.caption=this.source=this.actor=this.choice=null
  }
  reset(){
    this.interrupt()
    this.cooldown=new WeakMap()
    this.phrases=[{},{}]
    this.clock=this.next=this.nextRadio=this.scan=0
    this.owners=this.alive=null
    this.lastFaction=null
  }
  get now(){return this.sound.radio?.now??this.clock}
  event(e,sim,p){
    const now=this.now
    if(e.type==='battle'&&e.f===0&&sim.battlefield){
      const point=sim.battlefield.points[e.point]
      if(e.event==='position.taken'&&point)this.report(sim,point,'arrive',point.radius)
      if(e.event==='infantry.wave')this.report(sim,e,'moveHot',16)
      return
    }
    if(now<this.next||this.choice?.radio)return
    if(e.type!=='shot'&&e.type!=='reload'&&e.type!=='damage')return
    const a=sim.units[e.id]
    if(!active(a)||a===p||a.role==='leader'||a.role==='vip'||now<(this.cooldown.get(a)??0))return
    const d2=dist2(a,p)
    if(d2>reach**2)return
    const hostile=a.side===2,recent=this.phrases[+hostile]
    let key
    if(e.type==='damage'){
      if(e.down||e.cause!=='shot')return
      key='incoming'
    }else{
      const w=weaponFor(a)
      // Suppressed squad fire on a quiet approach should stay quiet.
      // Independent infantry are already fighting in the open.
      if(w.suppressed&&!a.battle&&!a.stress&&!(sim.alertUntil>sim.time))return
      if(e.type==='reload'){
        if(!a.aim&&a.phase!=='engage'&&!(a.stress>0||a.firedUntil>sim.time||sim.alertUntil>sim.time))return
        key='reload'
      }else{
        const order=a.role==='ally'&&sim.teams[a.side][groupOf(a)]
        key=order?.mode==='suppress'||a.aimTarget===-1||w.belt&&now>=(recent.suppress??0)?'suppress':'engage'
      }
    }
    // A threatened soldier or an answering voice can cut through the
    // nearer firing line. Spend at most one occlusion trace on the winner.
    if(now<(recent[key]??0))return
    const score=d2+(hostile===this.lastFaction?100:0)-(key==='incoming'?64:0)
    if(!this.choice||score<this.choice.score)this.choice={actor:a,key,score,hostile}
  }
  report(sim,at,key,radius){
    if(this.now<this.nextRadio)return
    let actor,near=radius**2
    for(const a of sim.battlefield.teams[0])if(active(a)){
      const d=dist2(a,at)
      if(d<=near){near=d;actor=a}
    }
    if(actor)this.choice={actor,key,radio:true}
  }
  // Bravo receives ownership and recycled infantry slots in snapshots.
  // Establish a silent baseline on join. Compare a bounded number
  // of slots four times per second.
  observe(sim){
    const b=sim.battlefield,team=b.teams[0]
    this.scan=this.now+.25
    if(!this.alive){
      this.alive=team.map(active)
      this.owners=b.points.map(p=>p.owner)
      return
    }
    for(let i=0;i<team.length;i++){
      const visible=active(team[i])
      if(visible&&!this.alive[i]&&this.now>=this.nextRadio)
        this.choice={actor:team[i],key:'moveHot',radio:true}
      this.alive[i]=visible
    }
    for(let i=0;i<b.points.length;i++){
      const point=b.points[i]
      if(point.owner===0&&this.owners[i]!==0)this.report(sim,point,'arrive',point.radius)
      this.owners[i]=point.owner
    }
  }
  frame(sim,p,dt=0){
    this.clock+=dt
    const s=this.sound,settings=s.app.settings,now=this.now
    if(sim.battlefield&&p.side===1&&now>=this.scan)this.observe(sim)
    if(!settings.voice||settings.radioBrief||s.speaker||now<s.voicing||this.actor&&!active(this.actor))
      return this.interrupt()
    const pick=this.choice
    this.choice=null
    if(!pick||!active(pick.actor)||s.radio?.pending?.size||now<this.next||now<s.captionEnd)return
    const {actor:a,key,hostile,radio}=pick
    const audible=s.audible&&settings.radioVolume>0
    const captions=hudLevels(settings,s.app.input?.reveal).captions
    if(!audible&&!captions)return
    const options={priority:1}
    let gain=.71
    if(!radio){
      const loc=spatial(sim.world,p,a,true)
      if(loc.distance>reach||loc.blocked&&loc.distance>12)return
      gain=(loc.blocked?.38:1.08)/(1+.083*loc.distance)
      Object.assign(options,loc,{rate:(hostile?.96:1.02)+((a.id%5)-2)*.017})
    }
    const name=a.role==='ally'?a.name:(hostile?opponents:rangers)[(a.id+Math.floor(a.id/4))%4]
    const id=radio?null:(hostile?'enemy.':'friendly.')+key
    const take=id&&(s.shouts?.[id]||(!audible&&s.shoutCues?.[id]))
    const cue=transmissions[name]?.[key]
    if(!take&&!cue)return
    // Use the embedded headset takes as a fallback during decode. Remove
    // the switch and squelch for a world shout, retain them for the net.
    const offset=take?take[0]:(cue[0]+(radio?0:60))/1000
    const duration=take?take[1]:(cue[1]-(radio?0:145))/1000
    if(take)options.shout=id
    // A suspended context can lag behind the caption clock.
    if(this.source)this.interrupt()
    if(audible){
      const source=s.line(offset,duration,gain,options)
      if(!source&&!captions)return
      this.source=source
      source?.addEventListener('ended',()=>{if(this.source===source)this.source=null},{once:true})
    }
    this.actor=a
    this.next=now+(radio?3.8:2.85)
    this.cooldown.set(a,now+9)
    if(radio)this.nextRadio=now+14
    else{
      this.lastFaction=hostile
      this.phrases[+hostile][key]=now+18
    }
    if(captions){
      const caption=this.caption=s.caption??=document.getElementById('radio-caption')
      caption.firstElementChild.textContent=radio?'Rangers · Radio':hostile?'Enemy':a.side===4?'Ranger':a.name
      caption.lastElementChild.textContent=take?take[2]:cue[2]
      caption.classList.toggle('urgent',!!hostile)
      caption.classList.toggle('simple',captions==='simple')
      caption.hidden=false
      s.captionEnd=now+Math.max(1.45,duration+.4)
    }
  }
}
