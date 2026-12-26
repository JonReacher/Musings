import {World, at, actors, clamp, lerp, height, pos, round, point, bearing, dist, dist2, diff, rng, PI} from './world.js'

import {issue} from './commands.js'
export const leaders=['Alpha','Bravo']
export const names=[['Vega','Pike','Sato','Reed'],['Vale','Knox','Moss','Dunn']]
export const groups=['All four','Pair 1','Pair 2']
export const modes={follow:'Follow',hold:'Hold',move:'Move',watch:'Watch',suppress:'Suppress',focus:'Focus'}
export const roes={hold:'Hold fire',return:'Return fire',free:'Weapons free',sync:'On my shot'}
export const formations={wedge:'Wedge',line:'Line',column:'Column'}
export const RELOAD=2.15, EXFIL=4.8
export const eye=u=>u.hp<=0?.46:u.crouch?1.05:1.62
export const base=u=>height(u.x,u.z)
export const up=u=>base(u)+eye(u)
export const cycle=(choices,value)=>choices[(choices.indexOf(value)+1)%choices.length]
export const neutral=()=>({x:0,z:0,yaw:0,pitch:0,aim:false,sprint:false,fire:false,crouch:false})
export const groupOf=(unit)=>Math.floor(unit.slot/2)
const pairsFor=g=>g===0?[0,1]:[g-1]
export const orders=()=>({mode:'follow',roe:'return',formation:'wedge',spacing:1,sneak:false,staged:null,ready:false,points:[],mark:null,until:0})
export const LEVELS={scout:'Scout',regular:'Regular',veteran:'Veteran'}
export const sanitizePoint=p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.z)?pos(clamp(p.x,-79,79),clamp(p.z,-79,79)):null
export const VITALS={scout:[.75,.65,.75],regular:[1,1,1],veteran:[1.22,1.4,1.35]}

function unit(id,role,side,slot,p,yaw){
  return {id,role,side,slot,x:p.x,z:p.z,yaw,pitch:0,hp:100,ammo:30,reserve:150,
    reload:0,cool:0,flash:0,hit:0,hurtAngle:0,crouch:false,moving:0,aim:false,sprinting:false,down:0,revive:0,
    alert:0,stress:0,noticed:0,known:0,firedUntil:0,target:null,phase:'idle',last:null,home:pos(p.x,p.z),heading:yaw,patrol:p.to||null,patrolOut:true,
    path:[],routeTime:0,look:0,focus:0,wait:0,step:0}
}
// Shared deterministic movement is also used for guest-side input prediction.
export function movePlayer(world,p,i,dt){
  p.yaw=i.yaw;p.pitch=i.pitch;p.crouch=i.crouch;p.aim=i.aim
  const l=Math.max(1,Math.hypot(i.x,i.z))
  p.sprinting=i.sprint&&!p.crouch&&!p.aim&&!i.fire&&i.z>0
  const speed=(p.crouch?(i.aim?1.35:2.25):p.sprinting?6.4:i.aim?2.25:3.95)
  const s=Math.sin(p.yaw),c=Math.cos(p.yaw)
  const x=p.x,z=p.z
  world.move(p,(s*i.z+c*i.x)*speed*dt/l,(-c*i.z+s*i.x)*speed*dt/l)
  p.moving=Math.hypot(p.x-x,p.z-z)/dt
}
export function aimRay(world,p,yaw=p.yaw,pitch=p.pitch,range=130) {
  const a=point(p,yaw,range)
  const ya=up(p),yb=ya+Math.tan(pitch)*range
  let t=Math.min(world.trace(p,a,ya,yb,0,true),1)
  for(let u=1/range;u<t;u+=1/range){
    if(lerp(ya,yb,u)<=height(lerp(p.x,a.x,u),lerp(p.z,a.z,u))){t=u;break}
  }
  return {x:lerp(p.x,a.x,t),z:lerp(p.z,a.z,t),y:lerp(ya,yb,t),range:range*t}
}
export function acquire(sim,p,yaw=p.yaw,pitch=p.pitch,extra=0) {
  const s=Math.sin(yaw), c=Math.cos(yaw),sy=Math.tan(pitch),y0=up(p)
  let min=145,hit=null,head=false
  for(const g of sim.guards){
    if(g.hp<=0)continue
    const x=g.x-p.x,z=g.z-p.z,d=x*s-z*c
    if(d<.12||d>min||Math.abs(x*c+z*s)>(.39+extra))continue
    const y=y0+sy*d-base(g)
    if(y<-.04-extra||y>eye(g)+.26+extra)continue
    if(!sim.world.visible(p,g,eye(p),y))continue
    min=d;hit=g;head=y>eye(g)-.22
  }
  return hit?{hit,head,d:min}:null
}
export function lookPoint(sim,p,yaw=p.yaw,pitch=p.pitch){
  const found=acquire(sim,p,yaw,pitch,.43)
  if(found)return {...pos(found.hit.x,found.hit.z),id:found.hit.id}
  const r=aimRay(sim.world,p,yaw,pitch,95)
  return pos(clamp(r.x,-79,79),clamp(r.z,-79,79))
}
const offset=(p,rgt,back,h)=>pos(p.x+Math.cos(h)*rgt-Math.sin(h)*back,p.z+Math.sin(h)*rgt+Math.cos(h)*back)
function formationPoint(p,j,f,advance=false) {
  const sign=j%2===0?-1:1,idx=j<2?1:2
  if(f==='column')return offset(p,sign*.44,1.95*(j+1),p.yaw)
  if(f==='line')return offset(p,sign*(idx===1?2.6:5.2),1,p.yaw)
  return offset(p,(idx===1?-1:1)*(j%2===0?2.2:4.1),advance?sign*.92:j%2===0?2.4:4.8,p.yaw)
}

export class Mission {
  constructor(map,{coop=false,difficulty='regular'}={}){
    this.world=new World(map);this.map=map;this.coop=coop;this.difficulty=Object.hasOwn(LEVELS,difficulty)?difficulty:'regular'
    this.dials=VITALS[this.difficulty]
    this.time=0;this.status='live';this.random=rng(map.seed+713)
    this.players=[];this.squads=[[],[]];this.guards=[];this.units=[];this.teams=[[orders(),orders()],[orders(),orders()]]
    this.inputs=[neutral(),neutral()];this.pings=[null,null];this.lastFire=[-100,-100]
    this.stats={shots:0,hits:0,neutralized:0,alarms:0,revives:0,commands:0}
    this.events=[];this.alertUntil=0;this.danger=0;this.noise=0;this.seen=false
    this.extract=at(map,'extract');this.saved=false;this.escort=null;this.progress=0
    const add=(...args)=>{const u=unit(this.units.length,...args);this.units.push(u);return u}
    for(let side=0;side<(coop?2:1);side++){
      const start=at(map,side===0?'alpha':'bravo')
      const leader=add('leader',side,-1,start,bearing(start,at(map,'prisoner')))
      this.inputs[side].yaw=leader.yaw;this.inputs[side].pitch=-.115;leader.pitch=-.115
      this.players.push(leader)
      for(let j=0;j<4;j++){
        let p=j%2===0?offset(leader,j===0?-3.2:3.2,-4.45,leader.yaw):formationPoint(leader,j,'wedge')
        this.squads[side].push(add('ally',side,j,this.world.safe(p)||start,leader.yaw))
      }
    }
    // Plan the initial patrols while loading. Otherwise a dense editor map
    // can ask for 20 long paths in the first live simulation tick.
    this.firstPatrols=[]
    for(const o of map.items.filter(o=>actors.includes(o.k))){
      const g=add('guard',2,-1,o,o.to?bearing(o,o.to):o.r*PI/2)
      g.cool=this.random()*.4;g.focus=this.random()*10
      if(g.patrol)this.firstPatrols[g.id]=this.world.nav.path(g,g.patrol)
      this.guards.push(g)
    }
    this.prisoner=add('vip',3,-1,at(map,'prisoner'),PI)
    this.prisoner.crouch=true
    this.friendlies=this.units.filter(u=>u.side<2)
    this.friendsWithVip=[...this.friendlies,this.prisoner]
    this.clock=0
    for(const a of this.friendlies)if(a.slot===0||a.slot===2)a.crouch=a.startLow=true
  }
  emit(type,data={}){this.events.push({type,...data});if(this.events.length>160)this.events.shift()}
  message(text,side=-1){this.emit('msg',{text,side})}
  objective(){return this.saved?this.extract:this.prisoner}
  nextInteraction(side){
    const p=this.players[side]
    if(!p||p.hp<=0)return null
    const close=u=>dist2(p,u)<3.35**2&&this.world.visible(p,u,eye(p),.7)
    const other=this.friendlies.find(u=>u.hp<=0&&close(u))
    if(other)return {action:'revive',u:other,label:'Revive '+(other.role==='leader'?leaders[other.side]+' lead':names[other.side][other.slot])}
    const v=this.prisoner
    if(close(v))return {action:'vip',u:v,label:!this.saved?'Free prisoner':this.escort===side?'Ask prisoner to wait':'Lead prisoner'}
    return null
  }
  interact(side){
    const action=this.nextInteraction(side)
    if(!action){this.message('Move closer to a casualty or the prisoner',side);return}
    if(action.action==='revive'){this.revive(action.u);return}
    if(!this.saved){
      this.saved=true;this.escort=side;this.prisoner.crouch=false
      this.message('Prisoner free  /  Reach extraction together')
      this.emit('rescue',{side})
    }else{
      this.escort=this.escort===side?null:side
      this.message(this.escort===null?'Prisoner waiting here':'Prisoner following '+leaders[side])
    }
    this.prisoner.routeTime=0
  }
  revive(u){
    u.hp=65;u.hit=0;u.down=0;u.cool=.55;u.revive=0;this.stats.revives++
    this.message((u.role==='leader'?leaders[u.side]+' lead':names[u.side][u.slot])+' back on their feet')
    this.emit('revive',{id:u.id})
  }
  reload(side){
    const p=this.players[side]
    if(!p||p.hp<=0||p.reload>0||p.ammo===30||p.reserve===0)return
    p.reload=RELOAD
    this.emit('reload',{id:p.id})
  }
  ping(side,p,kind='mark'){
    const loc=sanitizePoint(p),leader=this.players[side]
    if(!loc||!leader||leader.hp<=0)return
    let g=this.units[p.id]
    const valid=g&&g.role==='guard'&&g.hp>0&&dist2(g,p)<9&&this.world.visible(leader,g,eye(leader))
    if(valid)g.known=14
    this.pings[side]={...loc,kind,life:12,id:valid?g.id:null}
    this.emit('ping',{side,enemy:!!valid});this.message(leaders[side]+(kind==='danger'?' marked danger':kind==='rally'?' set a rally point':valid?' marked a guard':' marked a position'))
  }
  // Pairs keep independent fire rules, routes and watch sectors.
  order(...args){return issue(this,...args)}
  soundAt(p,r){
    for(const g of this.guards){
      if(g.hp<=0||dist2(g,p)>r*r||g.phase==='engage')continue
      if(g.phase!=='search'||dist2(p,g.last||p)>16){
        g.last=pos(p.x,p.z);g.routeTime=0;g.phase='search'
      }
      g.look=Math.max(g.look,5);g.alert=Math.max(g.alert,.32)
    }
  }
  damage(from,u,amount){
    if(u.hp<=0||this.status!=='live')return
    u.hp=Math.max(0,u.hp-amount);u.hit=.55;u.hurtAngle=bearing(u,from)
    if(u.side===2){
      u.known=4.5
      if(u.hp>0)this.alarm(u,from)
    }
    this.emit('damage',{id:u.id,by:from.id,down:u.hp===0})
    if(u.hp===0){
      u.moving=0;u.path=[];u.target=null;u.reload=0;u.sprinting=false;u.flash=0
      if(u.side===2){this.stats.neutralized++;return}
      if(u.role==='leader')this.message(leaders[u.side]+' lead down  /  Medic responding')
      else this.message(names[u.side][u.slot]+' down  /  Move close to revive',u.side)
    }
  }
  shoot(side){
    const p=this.players[side]
    if(!p||p.hp<=0||p.cool>0||p.reload>0)return
    if(!p.ammo){this.reload(side);return}
    p.ammo--;p.cool=.128;p.flash=.065;p.sprinting=false
    for(const o of this.teams[side])if(o.roe==='sync')o.roe='free'
    this.stats.shots++;this.noise=1
    const spread=(p.aim?.00125:.006)*(p.crouch?.64:1)*(p.moving>2?2.15:1)
    const yaw=p.yaw+(this.random()-.5)*spread*2,pitch=p.pitch+(this.random()-.5)*spread*2
    const found=acquire(this,p,yaw,pitch)
    const end=found?{x:found.hit.x,z:found.hit.z,y:up(p)+Math.tan(pitch)*found.d}:aimRay(this.world,p,yaw,pitch)
    this.emit('shot',{id:p.id,end,hit:!!found})
    if(found){
      this.stats.hits++
      this.damage(p,found.hit,found.head?120:68)
    }
    this.soundAt(p,12);this.soundAt(end,6)
    if(p.ammo===0&&p.reserve>0)this.reload(side)
  }
  alarm(g,u){
    if(g.hp<=0)return
    if(this.alertUntil<=this.time){this.stats.alarms++;this.emit('alarm')}
    this.seen=true
    this.alertUntil=this.time+9
    const fresh=g.phase!=='engage'
    if(fresh)g.cool=Math.max(g.cool,.58/this.dials[1])
    g.phase='engage';g.target=u.id;g.alert=1;g.look=5.8;g.last=pos(u.x,u.z)
    // A callout reports a last sighting. Nearby patrols investigate. Sentries
    // cover their assigned posts instead of chasing a live position through walls.
    if(!fresh)return
    for(const h of this.guards){
      if(h!==g&&h.hp>0&&h.phase!=='engage'&&dist2(h,g)<22*22){
        if(h.phase!=='search')h.routeTime=0
        h.phase='search';h.last=g.last;h.alert=Math.max(h.alert,.5);h.look=7.5
      }
    }
  }
  fireAI(u,v,pointTarget=null){
    const guard=u.side===2
    const mark=pointTarget||v
    const d=dist(u,mark)
    const steady=u.moving<.35
    const accuracy=guard?clamp((.8-d*.011)*(u.stress>0?.46:1)*this.dials[1],.09,.9)
      :clamp(.79-.012*d,.18,.78)
    const hit=!!v&&this.random()<accuracy*(steady?1:guard?.8:.56)*(v.crouch?.78:1)*(v.sprinting?.81:1)
    const end={x:mark.x,z:mark.z,y:v?up(v)-.32:base(mark)+1.1}
    if(!hit){end.x+=this.random()*2-1;end.z+=this.random()*2-1;end.y+=this.random()*.86-.2}
    const t=this.world.trace(u,end,up(u),end.y,0,true)
    if(t<1){end.x=lerp(u.x,end.x,t);end.z=lerp(u.z,end.z,t);end.y=lerp(up(u),end.y,t)}
    u.cool=guard?(.45+this.random()*.48)/this.dials[1]:(.49+this.random()*.42)
    u.yaw=bearing(u,mark);u.flash=.085
    this.emit('shot',{id:u.id,end,hit})
    if(guard){this.lastFire[0]=this.time;this.lastFire[1]=this.time;u.known=Math.max(u.known,2.6);u.firedUntil=this.time+5}
    if(!guard)for(const g of this.guards)if(g.hp>0&&dist2(g,end)<36)g.stress=1.4
    this.soundAt(u,guard?24:11)
    if(hit&&t>1)this.damage(u,v,guard?Math.round(28*this.dials[2]):48)
  }
  steer(u,p,speed,dt,tolerance=.35,turn=true){
    const d=dist(u,p)
    if(d<tolerance&&(d<.65||this.world.clear(u,p,.18))){u.path.length=0;return true}
    if(u.routeTime<=0||!u.path.length){
      if(u.routeTime>0&&!u.path.length&&u.failed)return false
      // A sound or alarm may have changed the target before the first step.
      // Draw the seeded replan interval here, in the original simulation order.
      const prepared=this.firstPatrols?.[u.id]
      u.path=prepared&&p===u.patrol&&u.x===u.home.x&&u.z===u.home.z?prepared:this.world.nav.path(u,p)
      u.routeTime=.5+this.random()*.38;u.failed=!u.path.length
      if(u.failed)return false
    }
    let next=u.path[0]
    while(next&&dist2(next,u)<.22**2){u.path.shift();next=u.path[0]}
    if(!next)return d<tolerance+.3
    const yaw=bearing(u,next)
    if(turn)u.yaw+=diff(yaw,u.yaw)*Math.min(1,dt*9)
    const step=Math.min(dist(u,next),speed*dt),x=u.x,z=u.z
    this.world.move(u,Math.sin(yaw)*step,-Math.cos(yaw)*step)
    u.moving=Math.hypot(u.x-x,u.z-z)/dt
    if(u.moving<.035)u.routeTime=0
    return false
  }
  // Sight is directional and slower to acquire on a crouched or concealed squad.
  perceive(g,dt){
    let who=null,best=-1
    const known=g.phase==='engage'||g.phase==='search'
    for(const u of this.friendlies){
      if(u.hp<=0)continue
      const d2=dist2(g,u)
      if(d2>52**2)continue
      const d=Math.sqrt(d2)
      const radius=(u.crouch?20:32)*(known?1.24:1)*(u.sprinting?1.25:1)*this.dials[0]*(u.hidden?(u.crouch?.4:.68):1)
      if(d>radius||d>3.4&&Math.abs(diff(bearing(g,u),g.yaw))>(known?1.42:.91))continue
      if(!this.world.visible(g,u,eye(g),eye(u)-.15))continue
      const rating=(1.45-d/radius)*(u.crouch?.67:1)*(u.sprinting?1.5:1)*(u.hidden?.52:1)+(g.target===u.id?.23:0)
      if(rating>best){best=rating;who=u}
    }
    if(who){
      g.alert=clamp(g.alert+dt*best*this.dials[0]*(g.stress>0?.55:1),0,1)
      g.noticed=.23
      if(g.alert>=1||dist2(g,who)<2.8**2||g.phase==='engage')this.alarm(g,who)
      else if(g.alert>.4)g.yaw+=diff(bearing(g,who),g.yaw)*.35
    }else{
      g.alert=clamp(g.alert-dt*(g.look>0?.095:.31),0,1)
      if(g.phase==='engage'&&g.noticed<=0){g.phase='search';g.target=null;g.routeTime=0}
    }
  }
  guardAI(g,dt){
    const target=this.units[g.target]
    if(g.phase==='engage'&&target&&target.hp>0&&g.noticed>0){
      g.yaw+=diff(bearing(g,target),g.yaw)*Math.min(1,dt*11)
      if(g.cool<=0&&this.world.visible(g,target,eye(g),eye(target)-.2))this.fireAI(g,target)
    }else if(g.look>0&&g.last){
      g.phase='search'
      if(g.patrol||dist2(g.last,g.home)<9**2){
        const there=this.steer(g,g.last,g.stress>0?1.1:2.65,dt,2)
        if(there)g.yaw+=dt*1.2
      }else{
        const dir=bearing(g,g.last)+Math.sin(this.time*1.8+g.focus)*.38
        g.yaw+=diff(dir,g.yaw)*Math.min(1,dt*6)
      }
    }else{
      g.phase='idle';g.target=null
      const p=g.patrol&&g.patrolOut?g.patrol:g.home
      if(g.wait<=0&&this.steer(g,p,1.34,dt,.52)){
        if(g.patrol){g.patrolOut=!g.patrolOut;g.wait=2.6+this.random()*2;g.routeTime=0}
        else{const angle=g.heading+Math.sin(this.time*.55+g.focus)*.49;g.yaw+=diff(angle,g.yaw)*Math.min(1,dt*3)}
      }
      if(g.wait>0)g.yaw+=Math.sin(this.time*2)*dt*.56
    }
  }
  squadTarget(a,o){
    if(o.mode==='focus'){
      const g=this.units[o.target]
      return g?.hp>0&&dist2(a,g)<60**2&&this.world.visible(a,g,eye(a),eye(g)-.2)?g:null
    }
    if(o.mode!=='suppress'&&(o.roe==='hold'||o.roe==='sync'||o.roe==='return'&&this.time-this.lastFire[a.side]>7))return null
    let best=Infinity,which=null
    for(const g of this.guards){
      if(g.hp<=0)continue
      let d=dist2(a,g)
      const direct=o.mode==='suppress'||o.mode==='watch'
      if(d>(direct||g.known>5?52:38)**2||o.mode==='watch'&&Math.abs(diff(bearing(a,g),bearing(a,o.mark)))>1.02||o.mode==='suppress'&&dist2(g,o.mark)>9**2)continue
      if(o.mode!=='suppress'&&o.roe==='return'&&g.phase!=='engage'&&g.firedUntil<this.time)continue
      if(!direct&&d>10**2&&g.phase!=='engage'&&g.known<=0&&Math.abs(diff(bearing(a,g),a.yaw))>1.88)continue
      if(g.phase==='engage')d*=.65
      if(g.known>5)d*=.4
      if(d>=best||!this.world.visible(a,g,eye(a),eye(g)-.22))continue
      best=d;which=g
    }
    return which
  }
  squadAI(side,dt,think){
    const p=this.players[side],squad=this.squads[side]
    let medic=null
    if(p.hp<=0)for(const a of squad)if(a.hp>0&&(!medic||dist2(a,p)<dist2(medic,p)))medic=a
    for(let k=0;k<2;k++){
      const o=this.teams[side][k]
      if(o.mode==='suppress'&&this.time>=o.until){o.mode='hold';o.mark=null}
      if(o.mode==='focus'&&!this.units[o.target]?.hp){o.mode='hold';o.mark=null;this.message('Target down  /  Holding fire',side)}
      let arrived=true,live=0
      for(let j=k*2;j<=k*2+1;j++){
        const a=squad[j]
        if(a.hp<=0)continue
        if(a.startLow&&dist2(a,a.home)>.35)a.startLow=false
        a.crouch=!!(o.sneak||p.crouch||a.startLow)
        if(a===medic){
          if(this.steer(a,p,4.5,dt,1.6)&&this.world.visible(a,p,eye(a),.6)){
            a.crouch=true;p.revive+=dt
            if(p.revive>3.4)this.revive(p)
          }else p.revive=0
          continue
        }
        if(a.rescue!=null){
          const v=this.units[a.rescue]
          if(!v||v.hp>0)a.rescue=null
          else{
            if(this.steer(a,v,4.45,dt,1.35)&&this.world.visible(a,v,eye(a),.55)){
              a.crouch=true;a.medTime+=dt
              if(a.medTime>=2.25){this.revive(v);a.rescue=null}
            }else a.medTime=0
            continue
          }
        }
        live++
        if(think){
          const v=this.squadTarget(a,o)
          if(v&&v.id!==a.target){
            const ready=o.mode==='watch'||o.mode==='focus'||o.mode==='suppress'
            a.cool=Math.max(a.cool,ready?.22:.43+this.random()*.32)
          }
          a.target=v?v.id:null
        }
        const target=this.units[a.target],combat=target&&target.hp>0
        const face=combat?target:o.mode==='watch'||o.mode==='suppress'?o.mark:null
        const speed=a.crouch?2.65:4.35
        if(o.mode==='follow'){
          const q=!o.deployed&&o.formation==='wedge'&&o.spacing===1&&dist2(p,p.home)<.75?a.home:formationPoint(p,j,o.formation)
          if(q!==a.home)o.deployed=true
          const dest=this.world.safe(pos(lerp(p.x,q.x,o.spacing),lerp(p.z,q.z,o.spacing)))||p
          this.steer(a,dest,dist(a,p)>8&&!a.crouch?6.85:speed,dt,.68,!combat)
          if(!combat&&a.moving<.1)a.yaw+=diff(p.yaw+(j<2?-1:1)*(j%2===0?.31:1.02),a.yaw)*Math.min(1,dt*4)
        }else if(o.mode==='move'){
          const goal=o.points[0]
          if(goal){
            const mult=o.cover?.43:o.spacing
            const dest=this.world.safe(pos(goal.x+(j%2===0?-1.18:1.18)*mult,goal.z+(k===0?-.88:.88)*mult))||goal
            if(!this.steer(a,dest,speed,dt,.55,!combat))arrived=false
          }
        }
        if(o.mode==='focus'&&!combat&&o.mark)a.yaw+=diff(bearing(a,o.mark),a.yaw)*Math.min(1,dt*7)
        if(face){
          a.yaw+=diff(bearing(a,face),a.yaw)*Math.min(1,dt*11)
          if(a.cool<=0&&Math.abs(diff(bearing(a,face),a.yaw))<.17){
            if(combat&&this.world.visible(a,target,eye(a),eye(target)-.22))this.fireAI(a,target)
            else if(o.mode==='suppress')this.fireAI(a,null,o.mark)
          }
        }
      }
      if(live&&arrived&&o.mode==='move'){
        o.points.shift()
        if(!o.points.length){o.mode='hold';this.emit('arrive',{side,group:k+1});this.message('Pair '+(k+1)+' in position',side)}
        for(const a of squad)if(groupOf(a)===k)a.routeTime=0
      }
    }
  }
  step(dt){
    if(this.status!=='live')return
    this.time+=dt;this.clock+=dt;this.noise=Math.max(0,this.noise-dt*2.3)
    const think=this.clock>=.12,interval=this.clock
    if(think)this.clock=0
    for(const u of this.units){
      u.moving=0
      // Direct fields avoid dynamic property lookups across every unit at 30 Hz.
      if(u.cool>0)u.cool=Math.max(0,u.cool-dt)
      if(u.hit>0)u.hit=Math.max(0,u.hit-dt)
      if(u.flash>0)u.flash=Math.max(0,u.flash-dt)
      if(u.wait>0)u.wait=Math.max(0,u.wait-dt)
      if(u.look>0)u.look=Math.max(0,u.look-dt)
      if(u.noticed>0)u.noticed=Math.max(0,u.noticed-dt)
      if(u.stress>0)u.stress=Math.max(0,u.stress-dt)
      if(u.known>0)u.known=Math.max(0,u.known-dt)
      if(u.routeTime>0)u.routeTime=Math.max(0,u.routeTime-dt)
      if(u.hp<=0)u.down+=dt
    }
    for(const p of this.players){
      const i=this.inputs[p.side]
      if(p.hp<=0)continue
      movePlayer(this.world,p,i,dt)
      if(p.reload>0){
        p.reload=Math.max(0,p.reload-dt)
        if(!p.reload){const n=Math.min(30-p.ammo,p.reserve);p.ammo+=n;p.reserve-=n}
      }
      if(i.fire)this.shoot(p.side)
      if(think&&p.sprinting&&p.moving>0)this.soundAt(p,11)
    }
    for(const p of this.players)this.squadAI(p.side,dt,think)
    if(think)for(const u of this.friendlies)u.hidden=this.world.brush(u)
    this.danger=0
    for(const g of this.guards){
      if(g.hp<=0)continue
      if(think)this.perceive(g,interval)
      this.guardAI(g,dt)
      this.danger=Math.max(this.danger,g.alert)
    }
    this.firstPatrols=null
    this.pings.forEach((p,i)=>{if(p&&(p.life-=dt)<=0)this.pings[i]=null})
    if(this.saved){
      const v=this.prisoner
      let lead=this.players[this.escort]
      if(lead&&lead.hp<=0){
        lead=this.players.find(p=>p.hp>0&&dist2(v,p)<100)||lead
        this.escort=lead.side
      }
      if(lead){
        v.crouch=lead.crouch
        this.steer(v,lead,v.crouch?2.58:5.35,dt,1.9)
      }else v.crouch=true
      const inZone=dist(v,this.extract)<EXFIL&&this.players.some(p=>p.hp>0&&dist(p,this.extract)<EXFIL)
      this.progress=inZone?this.progress+dt:0
      if(this.progress>=1.5)this.status='won'
    }
    if(this.players.every(p=>p.hp<=0&&(p.down>23||!this.squads[p.side].some(a=>a.hp>0))))this.status='lost'
  }
}
