import {muster,advanceEntries,marchGoal} from './entry.js'
import {bearing,clamp,dist2,pos,rng} from '../world.js'
import {eye,MAX_HP} from '../combat.js'
import {issueGuard} from '../arsenal.js'
import {WEAPONS} from '../kits.js'
import {coverSpot} from '../tactics.js'

const SIZE=4
export const faction=u=>u.side===2?1:0
export function signal(sim,event,data={}){
  sim.emit('battle',{event,time:sim.time,...data})
}
function equip(u,i){
  if(u.side===2)u.primary=issueGuard(i%4)
  else{
    u.name='Ranger'
    u.kit=i%4===3?'support':'rifleman'
    u.primary=u.kit==='support'?WEAPONS.lmg:WEAPONS.carbine
  }
  u.ammo=u.primary.mag;u.reserve=u.primary.reserve
}

export function startBattle(sim,add,seed){
  const config=sim.map.battlefield
  const b=sim.battlefield={config,seed,random:rng(seed),units:[],teams:[[],[]],groups:[[],[]],
    targets:[sim.guards,[...sim.friendlies]],nextWave:[config.waveSeconds,config.waveSeconds],
    points:config.points.map(p=>({...p,owner:-1,pressure:0,count:[0,0]})),
    stats:{shots:[0,0],losses:[0,0],waves:[0,0]},cells:new Map(),nextPlan:0,cursor:0}
  const sides=config.territory?.sides
  if(sides){
    b.nextWave=sides.map(side=>side.interval)
    b.openingRetry=[2,2];b.arrival=[-Infinity,-Infinity]
  }
  // Stable slots for the renderer, reconnects and targeting. Each group
  // alternates two pairs laying down fire and crossing the open ground.
  for(const f of [0,1]){
    const slots=sides?sides[f].cap:config.squads*SIZE
    for(let j=0;j*SIZE<slots;j++){
      const group={f,index:j,point:j%3,units:[],change:6+b.random()*4,contact:null}
      b.groups[f].push(group)
      for(let i=0;i<SIZE&&b.teams[f].length<slots;i++){
        const u=add(f?'guard':'auxiliary',f?2:4,-1,config.bases[f],f?Math.PI:0)
        u.battle=true;u.group=group;u.rank=i;u.returnAt=0
        u.dead=u.waiting=true;u.hp=0
        b.units.push(u);b.teams[f].push(u);group.units.push(u)
        b.targets[1-f].push(u);sim.combatants.push(u)
        equip(u,i)
      }
      if(sides)continue
      const p=b.points[group.point],base=config.bases[f]
      const start=pos(p.x+(base.x-p.x)*.32,p.z+(base.z-p.z)*.56)
      if(config.preset!=='restrained'||j<Math.ceil(config.squads*.65))deploy(sim,group,start,true)
    }
    if(sides)muster(sim,f,true,activate)
  }
}

// Avoid overlapping bodies, occupied reinforcement positions and isolated courtyards.
function deploy(sim,group,start,initial=false,slots=SIZE){
  const {world,battlefield:b}=sim,{f,point}=group
  let count=0
  for(const u of group.units){
    if(count>=slots)break
    if(u.hp||!initial&&u.returnAt>sim.time)continue
    for(let k=0;k<12;k++){
      const offset=(u.rank-1.5)*2.6
      const q=world.safe(pos(start.x+offset+(b.random()-.5)*(k+1),start.z+(b.random()-.5)*(5+k)))
      if(!q||sim.combatants.some(v=>v.hp&&dist2(v,q)<1.1)||!world.nav.reachable(q,b.points[point]))continue
      activate(sim,u,q)
      count++
      break
    }
  }
  if(count&&!initial){
    b.stats.waves[f]++
    signal(sim,'infantry.wave',{f,point,count,x:start.x,z:start.z})
  }
  return count
}
function activate(sim,u,q){
  const {battlefield:b,world}=sim,{f,point}=u.group
  const yaw=bearing(q,b.points[point])
  Object.assign(u,q,{hp:MAX_HP,dead:false,waiting:false,yaw,heading:yaw,home:q,previous:null,
    moving:0,stress:0,hit:0,flash:0,aim:false,aimTarget:null,threat:null,target:null,last:null,
    alert:0,known:0,tagged:0,firedUntil:0,phase:'advance',path:[],routeTime:0,coverAfter:0,
    shelter:null,crouch:false,reload:0,burst:0,cool:.3+b.random(),thinkAt:0,retreat:0,
    goal:position(world,b.points[point],u.rank,f,b.random)})
  equip(u,u.rank)
}
function position(world,p,i,f,random){
  const spread=p.radius*.65
  return world.safe(pos(p.x+(i-1.5)*spread*.55,p.z+(f?-1:1)*spread*(random()-.36)))||p
}

export function reinforce(sim,f,start,preferred){
  const b=sim.battlefield
  if(sim.territory)return 0
  const d=b.director
  const slots=d?Math.ceil(b.groups[f].length*d.infantry)*SIZE-b.teams[f].filter(u=>u.hp).length:SIZE
  if(d?.reinforcements===0||slots<=0)return 0
  let best,score=-Infinity
  for(const g of b.groups[f]){
    const n=g.units.filter(u=>!u.hp&&sim.time>=u.returnAt).length
    if(!n)continue
    const p=b.points[g.point],priority=n+p.count[1-f]+(g.point===preferred?8:0)+b.random()
    if(priority>score){score=priority;best=g}
  }
  if(!best)return 0
  if(preferred!=null&&best.units.every(u=>!u.hp))best.point=preferred
  return deploy(sim,best,start||b.config.bases[f],false,slots)
}

function orders(sim,g){
  const {battlefield:b,time,world}=sim,{f}=g
  const here=b.points[g.point],living=g.units.filter(u=>u.hp)
  if(!living.length)return
  const stressed=living.filter(u=>u.stress>0).length
  if(living.length===1&&here.count[1-f]>1||stressed>=3){
    for(const u of living)if(time>=u.retreat+8){
      u.retreat=time+3+b.random()*2
      u.routeTime=0
    }
  }
  if(time<g.change)return
  g.change=time+5+b.random()*6
  let point=g.point,score=-Infinity
  for(const [i,p] of b.points.entries()){
    // Prefer a contested point, leave a defending element behind and
    // penalize piling every group onto the same approach.
    const assigned=b.groups[f].filter(o=>o!==g&&o.point===i).length
    const need=(p.count[1-f]?3:0)+(p.owner===f?0:2)+Math.min(2,p.count[1-f]-p.count[f])+
      (i===g.point?2:0)-assigned*3+b.random()*2
    if(need>score){score=need;point=i}
  }
  g.point=point
  for(const u of living){
    u.goal=position(world,b.points[point],u.rank,f,b.random)
    u.routeTime=0
  }
}

function plan(sim){
  const {battlefield:b,time}=sim
  b.nextPlan=time+.5
  for(const [i,p] of b.points.entries()){
    p.count.fill(0)
    for(const u of sim.combatants)if(u.hp&&dist2(u,p)<=p.radius**2)p.count[faction(u)]++
    p.pressure=clamp(p.pressure+clamp(p.count[0]-p.count[1],-3,3)*.06,-1,1)
    const owner=Math.abs(p.pressure)===1?+(p.pressure<0):p.owner
    if(owner!==p.owner){
      signal(sim,'position.taken',{f:owner,previous:p.owner,point:i,x:p.x,z:p.z})
      p.owner=owner
    }
  }
  for(const f of [0,1]){
    for(const group of b.groups[f])orders(sim,group)
    if(!sim.territory&&time>=b.nextWave[f]&&b.director?.reinforcements!==0){
      // Send a second section on the exposed flank when a team
      // has lost its foothold. Do not raise the population cap.
      const count=reinforce(sim,f)
      if(count&&b.points.every(p=>p.owner===1-f)){
        const base=b.config.bases[f],p=b.points[b.random()<.5?0:2]
        reinforce(sim,f,pos((p.x+base.x)/2,(p.z+base.z*3)/4))
      }
      b.nextWave[f]=time+(count?b.config.waveSeconds*(.75+.5*b.random())/(b.director?.reinforcements??1):2)
    }
  }
}

// Rebuild a sparse grid at perception rate, never run a full visibility
// pass per frame. Targets remain subject to the engine's final shot trace.
const cell=(x,z)=>Math.floor(x/48)+256*Math.floor(z/48)
function index(sim,b){
  for(const list of b.cells.values())list.length=0
  for(const u of sim.combatants)if(u.hp){
    const id=cell(u.x,u.z)
    if(!b.cells.has(id))b.cells.set(id,[])
    b.cells.get(id).push(u)
  }
  b.indexAt=sim.time+.2
}
function choose(sim,u){
  const {world,battlefield:b,time}=sim,{group:g}=u
  const near=sim.players.some(p=>dist2(p,u)<80**2)
  u.thinkAt=time+(near?.26:.8)+b.random()*.2
  const center=cell(u.x,u.z)
  let best=Infinity,target
  for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){
    const list=b.cells.get(center+i+256*j)
    if(!list)continue
    for(const v of list){
      if(!v.hp||faction(v)===g.f)continue
      const d=dist2(u,v)
      const range=b.director?.phase==='lull'?11:v.side<2?(v.hidden?14:v.crouch?22:32):48
      if(d>range*range)continue
      const score=d*(v.id===u.target?.6:v.id===g.contact?.8:1)
      if(score>=best||!world.visible(u,v,eye(u),eye(v)-.32))continue
      best=score;target=v
    }
  }
  u.target=target?.id??null
  if(target){
    g.contact=target.id;g.last=pos(target.x,target.z);g.until=time+1.8
    u.phase='engage'
  }else u.phase='advance'
  if(u.stress&&u.threat&&time>=u.coverAfter&&b.coverBudget){
    b.coverBudget--
    u.coverAfter=time+4
    const spot=coverSpot(sim,u,u.threat,6)
    if(spot){u.shelter={spot,until:time+2.7};u.routeTime=0}
  }
}

function advance(sim,u,dt){
  const {time,battlefield:b}=sim,g=u.group,target=sim.units[u.target],p=b.points[g.point]
  if(!u.ammo&&!u.reserve){
    if(dist2(u,b.config.bases[g.f])<36)u.reserve=u.primary.reserve
    else u.retreat=time+1
  }
  const retreat=time<u.retreat
  if(time>=u.shelter?.until)u.shelter=null
  const goal=retreat?b.config.bases[g.f]:u.shelter?.spot||(sim.territory?marchGoal(sim,u):u.goal)
  const hold=dist2(u,goal)<1.6
  const covering=target?.hp&&(hold||u.stress||Math.floor(time/3+g.index)%2===(u.rank>>1)||dist2(u,target)<11**2)
  u.crouch=!!(hold||u.stress&&!retreat)
  if(!retreat&&!u.shelter&&covering&&sim.engage(u,target,dt,true))return
  if(!target&&!retreat&&!u.shelter&&g.until>time&&u.rank===3&&sim.engage(u,null,dt,true,g.last))return
  u.aim=false;u.aimTarget=null
  if(!hold){
    if(!u.routeTime||!u.path.length){
      if(!b.navBudget)return
      b.navBudget--
    }
    sim.steer(u,goal,retreat?3.7:u.stress?1.35:2.95,dt,.85)
  }else if(p.owner===g.f)u.phase='defend'
}

export function advanceBattle(sim,dt){
  const {battlefield:b,time}=sim
  if(sim.territory)advanceEntries(sim,activate)
  if(time>=b.nextPlan)plan(sim)
  if(!b.indexAt||time>=b.indexAt)index(sim,b)
  b.coverBudget=1;b.navBudget=3
  let budget=5
  for(let n=0;n<b.units.length;n++){
    const u=b.units[b.cursor++%b.units.length]
    if(!u.hp)continue
    if(budget&&time>=u.thinkAt){choose(sim,u);budget--}
    advance(sim,u,dt)
  }
  b.cursor=(b.cursor+5)%b.units.length
}

// Commit a live section for a short push. Stress, retreat and path budgets
// still take precedence over the new destination.
export function redirect(sim,f,point){
  const {battlefield:b,time,world}=sim
  let group,best=0
  for(const g of b.groups[f]){
    const ready=g.units.filter(u=>u.hp&&u.retreat<=time).length
    const score=ready*(g.point===point?1:2)
    if(score>best){best=score;group=g}
  }
  if(!group)return false
  group.point=point;group.change=time+14
  for(const u of group.units)if(u.hp){
    u.goal=position(world,b.points[point],u.rank,f,b.random)
    u.routeTime=0
  }
  return true
}
