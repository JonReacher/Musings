import {groupOf} from './squad.js'
import {spots} from './engagement.js'
import {bearing,diff,dist2} from './world.js'
import {downed,eye,up} from './combat.js'
import {draftEdits} from './orders.js'
import {weaponFor} from './kits.js'

// Speech is local presentation. Read the same events and replicated state on
// both peers, without adding marks, alerting guards or consuming the AI's RNG.
const rank={action:1,arrival:2,order:3,aid:4,danger:5,down:6}
const replies={
  move:'move',moveRoute:'move',push:'move',slip:'move',hold:'hold',follow:'follow',
  flankL:'flankL',flankR:'flankR',cover:'cover',watch:'watch',stage:'stage',help:'help',
  silent:'silent',sync:'sync',free:'free',return:'return'
}
const pair=a=>1+groupOf(a)
const standing=a=>a?.hp>0&&!a.dead
const inGroup=(a,group)=>a.role==='ally'&&(!group||pair(a)===group)
const direction=(p,g)=>['front','right','rear','left'][(Math.round(diff(bearing(p,g),p.yaw)*2/Math.PI)+4)%4]
function atDoor(world,g){
  const room=world.roomAt(g.x,g.z,1)
  return room?.plan.doors.some(d=>dist2(g,d)<=Math.min(1,d.w/2)**2)
}

export class SquadRadio {
  constructor(sim,side){
    this.sim=sim;this.side=side
    this.pending=new Map()
    this.patients=new Map()
    this.last=new Map()
    this.contacts=new Map()
    this.suppression=[null,null]
    this.nextScan=0
    this.combatUntil=-Infinity
    this.lastSpeaker=null
    // Joining or unpausing in the middle of treatment isn't a new casualty.
    for(const u of sim.friendlies)if(downed(u))
      this.patients.set(u,{announced:u.revive>0,initial:true})
  }
  get squad(){return this.sim.squads[this.side]}
  get player(){return this.sim.players[this.side]}
  get fighting(){return this.now<this.combatUntil}
  recent(key,seconds){return this.now-(this.last.get(key)??-Infinity)<seconds}
  responder(group=0,condition=null){
    let other=null
    for(const a of this.squad)if(standing(a)&&inGroup(a,group)&&(!condition||condition(a))){
      if(a!==this.lastSpeaker)return a
      other=a
    }
    return other
  }
  offer(token,kind,key,actor,life,delay=0,details={}){
    if(!standing(actor)||this.brief&&rank[kind]<rank.aid)return
    this.pending.set(token,{token,kind,key,actor,ready:this.now+delay,expires:this.now+life,...details})
  }
  casualties(events){
    const {sim,side}=this
    // A first frame (or a guest snapshot) can already include the damage.
    // Only re-arm an existing patient for a genuinely fresh down event.
    for(const e of events)if(e.type==='damage'&&e.down){
      const u=sim.units[e.id],prior=this.patients.get(u)
      if(prior?.initial&&downed(u)&&!u.revive)this.patients.delete(u)
    }
    for(const u of sim.friendlies){
      let state=this.patients.get(u)
      if(!downed(u)){
        if(!state)continue
        this.patients.delete(u)
        this.pending.delete('down'+u.id);this.pending.delete('aid'+u.id)
        if(standing(u)&&u.side===side&&u.role==='ally'&&state.announced)
          this.offer('up','action','up',u,1.1,.08)
        continue
      }
      if(!state){
        this.patients.set(u,state={announced:false})
        if(u.side===side){
          const witness=this.responder(pair(u))||this.responder()
          this.offer('down'+u.id,'down','down'+u.name,witness,3.4,0,{patient:u})
        }
      }
      state.initial=false
      // The medic may be the player (including id zero) or a co-op partner.
      // Wait for continuous hands-on treatment, never a path or an assignment.
      const medic=sim.units[u.reviver]
      if(!standing(medic)||medic===u||medic.side>=2||u.revive<.18||
        u.side!==side&&medic.side!==side){
        state.medic=null
        continue
      }
      if(state.announced||state.medic===medic)continue
      state.medic=medic
      this.offer('aid'+u.id,'aid','revive'+u.name,medic,2.8,.02,{patient:u})
    }
  }
  order(e){
    if(e.silent||draftEdits.includes(e.cmd))return
    let group=e.group
    if(e.cmd==='go'&&e.executed){
      const mask=e.executed[this.side]
      if(!mask)return
      group=mask===3?0:mask
    }
    if(![0,1,2].includes(group))return
    // A correction supersedes the old instruction, including an unsent
    // "in position" from a pair that has just been sent somewhere else.
    for(const [id,c] of this.pending)if((c.cmd||c.key==='arrive')&&
      (!group||e.requested===0||!c.group||c.group===group))this.pending.delete(id)
    if(e.cmd==='clear')return
    const actor=e.cmd==='help'?this.squad.find(a=>a.id===e.actor||e.actor==null&&a.rescue!=null):this.responder(group)
    const tag='ack'+group+e.cmd
    if(!actor||!inGroup(actor,group)||this.recent(tag,1.8))return
    const key=replies[e.cmd]||(this.recent('copy',6)&&!this.recent('roger',3)?'roger':'copy')
    // A genuine burst is a better receipt for Suppress than an extra "copy".
    this.offer('order'+group,'order',key,actor,1.55,e.cmd==='suppress'?.65:.12,{group,cmd:e.cmd,tag})
  }
  canSee(a,g){
    return a.role==='ally'&&spots(this.sim,a,g)
  }
  // Reuse the team's actual recon spot, never a guard position from fog of
  // war. The truck line belongs to Pike and replaces his arrival report.
  truckContact(a){
    const {sim,side}=this
    if(a.name!=='Pike'||sim.teams[side][pair(a)-1].mode!=='recon')return false
    return sim.reports.some(report=>{
      if(report.kind!=='guard'||report.side!==side||report.group!==pair(a)||sim.time-report.time>.65)return false
      const g=sim.units[report.id]
      return standing(g)&&dist2(a,g)<60**2&&sim.world.visible(a,g,eye(a),eye(g)-.15)&&
        sim.vehicles.some((v,index)=>{
          if(v.k!=='truck'||dist2(g,v)>=4.5**2)return false
          // On a slope the tilted hull can block a ray to its own roof.
          // Look at the body and require this truck to be the first hit.
          const hit={}
          sim.world.trace(a,v,up(a),v.y+v.h*.5,0,false,false,hit)
          return hit.vehicle===index
        })
    })
  }
  danger(g,fired=false){
    const target=this.sim.units[g.target]
    const sighting=!fired&&!g.aim
    if(!standing(g)||!sighting&&(target?.side!==this.side||!standing(target)))return
    if(sighting&&(this.pending.size||this.recent('arrival',2)))return
    if(fired)this.combatUntil=this.now+4
    // Never turn a map-wide alarm, enemy tracking state, or a gunshot on
    // the far side of a wall into a directional contact report.
    if(this.now-(this.contacts.get(g)??-Infinity)<8){
      this.contacts.set(g,this.now)
      return
    }
    const key=direction(this.player,g)
    const door=key==='right'&&atDoor(this.sim.world,g)
    const witness=(door&&this.responder(0,a=>a.name==='Sato'&&this.canSee(a,g)))||this.responder(0,a=>this.canSee(a,g))
    if(!witness){
      if(fired&&target.role==='ally')this.incoming(target)
      return
    }
    if(this.recent('sector'+key,10)||this.recent('danger',2.8)){
      this.contacts.set(g,this.now)
      return
    }
    this.contacts.set(g,this.now)
    if(!sighting)this.combatUntil=this.now+4
    const earlier=this.pending.get('danger')
    if(earlier?.guard&&earlier.key!=='front')return
    // Leave enough room for one transmission already on air. The observer
    // must still see an immediate threat when the channel becomes free.
    this.offer('danger','danger',key,witness,1.8,0,{guard:g,fired,sighting})
  }
  incoming(a){
    if(!this.pending.has('danger')&&!this.recent('danger',10)&&!this.recent('down',1.4)&&!this.recent('incomingFire',5))
      this.offer('danger','danger','incoming',a,.9,.08)
    this.last.set('incomingFire',this.now)
  }
  shot(a){
    if(a?.role==='guard'){this.danger(a,true);return}
    if(a?.side!==this.side||a.role!=='ally'||!standing(a))return
    const group=pair(a),o=this.sim.teams[this.side][group-1]
    if(o.mode==='suppress'){
      // Key the first burst to the actual seven-second order. The command
      // wheel can stretch those seven seconds across much more wall time.
      if(this.suppression[group-1]===o.until)return
      this.suppression[group-1]=o.until
      if(this.recent('suppress',2)||this.pending.has('suppress')||
        this.recent('ack'+group+'suppress',6.9)||this.recent('ack0suppress',6.9))return
      for(const [token,c] of this.pending)if(c.cmd==='suppress'&&(!c.group||group===c.group))this.pending.delete(token)
      this.offer('suppress','order','suppress',a,.9,0,{group})
    }else if(this.sim.units[a.target]?.role==='guard'){
      if(!this.fighting&&!this.recent('engage',16)&&!weaponFor(a).suppressed)
        this.offer('engage','action','engage',a,.7,.14)
      this.combatUntil=this.now+4
    }
  }
  event(e){
    if(e.side!=null&&e.side!==-1&&e.side!==this.side)return
    const a=this.sim.units[e.id]
    switch(e.type){
      case 'order':this.order(e);break
      case 'arrive':
        if(!this.fighting&&!this.recent('arrive',6)&&!this.recent('order',2)&&
          (e.group===1||e.group===2)&&!this.sim.teams[this.side][e.group-1].points.length)
          this.offer('arrive','arrival','arrive',this.responder(e.group,a=>this.truckContact(a))||
            this.responder(e.group),1.1,.15,{group:e.group})
        break
      case 'rescue':
        this.offer('rescue','arrival','rescue',this.responder(0,u=>dist2(u,this.sim.prisoner)<16**2),1.6)
        break
      case 'damage':
        if(a?.side===this.side&&this.sim.units[e.by]?.role==='guard'){
          this.combatUntil=this.now+4
          if(!e.down)this.incoming(a.role==='ally'?a:this.responder(0,u=>dist2(a,u)<15**2))
        }
        break
      case 'shot':this.shot(a);break
      case 'reload':
        if(a?.side===this.side&&a.role==='ally'&&this.fighting&&!this.recent('reload',13)&&!this.pending.has('reload'))
          this.offer('reload','action','reload',a,.85,.08)
        break
      case 'tool':
        if(a?.side===this.side&&a.role==='ally'&&['grenade','rocket','heavyrocket'].includes(e.kind)&&!this.recent('tool',4))
          this.offer('tool','order',e.kind==='heavyrocket'?'rocket':e.kind,a,.65)
        break
    }
  }
  valid(c){
    const {actor:a,kind,key,group,patient,guard}=c
    if(this.now>c.expires||this.brief&&rank[kind]<rank.aid)return false
    if(kind==='aid')return standing(a)&&downed(patient)&&patient.reviver===a.id&&patient.revive>=.18
    if(kind==='down'&&(!standing(a)||a.role!=='ally'))c.actor=this.responder()
    if(!standing(c.actor)||!inGroup(c.actor,group))return false
    if(guard){
      const victim=this.sim.units[guard.target]
      if(!standing(guard)||!c.sighting&&(!standing(victim)||victim.side!==this.side||!c.fired&&!guard.aim)||!this.canSee(a,guard))return false
      c.key=direction(this.player,guard)
    }
    if(key==='sync'&&this.now>=c.ready&&this.sim.teams[this.side][pair(a)-1].roe!=='sync')return false
    if(key==='help'&&this.now>=c.ready&&(!downed(this.sim.units[a.rescue])||
      this.sim.friendlies.some(u=>u.reviver===a.id)))return false
    if(key==='reload'&&a.reload<=0&&this.now>=c.ready)return false
    if(key==='engage'&&!standing(this.sim.units[a.target]))return false
    if(key==='suppress'&&this.sim.teams[this.side][group-1].mode!=='suppress')return false
    if(key==='arrive'&&(this.fighting||!['hold','recon'].includes(this.sim.teams[this.side][group-1].mode)))return false
    return true
  }
  // Real time keeps speech at normal speed when the solo wheel slows play.
  // Expire short-lived observations even while someone else has the mic.
  step(events,now,free=true,brief=false){
    this.now=now;this.brief=brief
    this.casualties(events)
    for(const e of events)this.event(e)
    if(now>=this.nextScan){
      this.nextScan=now+.125
      for(const g of this.sim.guards)if(g.hp>0)this.danger(g)
    }
    let next
    for(const [id,c] of this.pending){
      if(!this.valid(c)||c.kind==='action'&&this.recent('speech',3.6)&&c.key!=='up'){
        this.pending.delete(id);continue
      }
      if(free&&now>=c.ready&&(!next||rank[c.kind]>rank[next.kind]))next=c
    }
    if(!next)return
    this.pending.delete(next.token)
    if(next.kind==='aid')this.patients.get(next.patient).announced=true
    if(next.kind==='down'&&this.pending.get('danger')?.key==='incoming')this.pending.delete('danger')
    if(next.guard){
      this.last.set('sector'+next.key,now)
      if(next.key==='right'&&next.actor.name==='Sato'&&atDoor(this.sim.world,next.guard))next.key='rightDoor'
    }
    if(next.key==='arrive'&&this.truckContact(next.actor))next.key='truck'
    for(const tag of ['speech',next.kind,next.token,next.key,next.tag])if(tag)this.last.set(tag,now)
    this.lastSpeaker=next.actor
    next.hot=this.fighting
    return next
  }
}
