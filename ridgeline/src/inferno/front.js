import {observe,reassess,defensive,fireMark,boundGoal} from '../response.js'
import {recentLoss,unsafeEntry} from '../investigation.js'
import {createDeployment,service} from '../forces/deployment.js'
import {assemble,advanceField,prepareField} from '../forces/territorial.js'
import {advanceGarrison,investigation,prepareGarrison,searchSector} from '../forces/garrison.js'
import {slots as forceSlots} from '../forces/format.js'
import {ENEMY_RANGE,inRange} from '../engagement.js'
import {muster,advanceEntries,marchGoal} from './entry.js'
import {bearing,clamp,dist2,edgeDist,pos,rng} from '../world.js'
import {targetConfidence,sighting} from '../exposure.js'
import {MAX_HP} from '../combat.js'
import {ARMORY} from '../arsenal.js'
import {WEAPONS,equipGuard} from '../kits.js'
import {coverSpot} from '../tactics.js'
import {clearMine} from '../equipment.js'
import {CONTACT_RANGE,seekCover,advanceSection} from './assault.js'

const SIZE=4
export const faction=u=>u.side===2?1:0
export function signal(sim,event,data={}){
  sim.emit('battle',{event,time:sim.time,...data})
}
const sections=[['ak47','svd','aks','rpk'],['ak74','svd','aks','pkm']]
// Keep limited marksman slots stable across reinforcements and reconnects.
const citySection=[WEAPONS.carbine,ARMORY.mk12,WEAPONS.pdw,WEAPONS.lmg]
function equip(u,i,territory){
  if(i===1&&!u.marksman)i=0
  if(u.side===2&&!territory)return equipGuard(u,ARMORY[sections[u.group.index%2][i]])
  if(u.side!==2)u.name='Ranger'
  u.primary=territory?citySection[i]:i===3?WEAPONS.lmg:WEAPONS.carbine
  u.kit=u.primary.role
  u.ammo=u.primary.mag;u.reserve=u.primary.reserve
}

// The same fixed sections, pairs, ranks, kit assignment and perception
// cells serve legacy fronts and independently owned deployment groups.
function section(sim,add,f,j,count,base,slots,force){
  const b=sim.battlefield
  const group={f,index:j,point:j%3,units:[],change:6+b.random()*4,contact:null}
  if(force){
    group.force=force
    if(force.front){
      group.point=force.front.sections.length%force.front.points.length
      force.front.sections.push(group)
    }
  }
  else if(sim.territory)group.point=b.sectors[j%b.sectors.length]
  if(b.longApproach){group.leader=-1;group.order='advance';group.pressing=false}
  b.groups[f].push(group)
  for(let i=0;i<count;i++){
    const u=add(f?'guard':'auxiliary',f?2:4,-1,base,f?Math.PI:0)
    u.battle=true;u.group=group;u.rank=i;u.returnAt=0
    u.marksman=i===1&&sim.world.bound>=80&&j%3===0&&j/3<Math.min(2,Math.floor(slots/8))
    u.dead=u.waiting=true;u.hp=0
    if(force){u.force=force;force.units.push(u)}
    b.units.push(u);b.teams[f].push(u);group.units.push(u)
    b.targets[1-f].push(u);sim.combatants.push(u)
    equip(u,i,force?force.spec.policy==='territorial':sim.territory)
  }
  return group
}

function startForces(sim,add,debug){
  const b=sim.battlefield
  b.longApproach=true
  b.arrival=[-Infinity,-Infinity]
  b.lanes=(b.config.vehicles??[]).filter(v=>v.kind==='tank'||v.kind==='apc')
  if(sim.territory)b.sectors=b.points.map((p,i)=>i).filter(i=>dist2(b.points[i],b.config.territory)<b.config.territory.radius**2)
  const d=sim.forces=createDeployment(sim.map.forces,debug)
  const buildings=new Map(sim.map.items.filter(o=>o.forceId).map(o=>[o.forceId,o]))
  for(const pool of d.groups){
    const {spec:g,f}=pool
    if(g.policy==='garrison')prepareGarrison(sim,pool,add,buildings)
    else prepareField(sim,pool)
    const n=forceSlots(g)-pool.units.length
    for(let i=0;i<n;i+=SIZE)
      section(sim,add,f,b.groups[f].length,Math.min(SIZE,n-i),g.area,n,pool)
  }
  for(const pool of d.fields)assemble(sim,pool,activate)
}

export function startBattle(sim,add,seed,debug=false){
  const config=sim.map.battlefield??{points:[],bases:[],waveSeconds:0}
  const b=sim.battlefield={config,seed,random:rng(seed,!!sim.operation),units:[],teams:[[],[]],groups:[[],[]],
    targets:[sim.guards,[...sim.friendlies]],nextWave:[config.waveSeconds,config.waveSeconds],
    points:config.points.map(p=>({...p,owner:-1,pressure:0,count:[0,0]})),
    stats:{shots:[0,0],losses:[0,0],waves:[0,0]},cells:new Map(),nextPlan:0,cursor:0}
  if(sim.map.forces)return startForces(sim,add,debug)
  const sides=config.territory?.sides
  if(sides){
    const zone=config.territory
    // A city deeper than rifle contact range has room for a rear echelon.
    // Compact control maps can have a single exposed gate beside the ring.
    b.longApproach=zone.radius>CONTACT_RANGE
    b.sectors=b.points.map((p,i)=>i).filter(i=>dist2(b.points[i],zone)<zone.radius**2)
    b.lanes=(config.vehicles??[]).filter(v=>v.kind==='tank'||v.kind==='apc')
    b.nextWave=sides.map(side=>side.interval)
    b.openingRetry=[2,2];b.arrival=[-Infinity,-Infinity]
  }
  // Stable slots for the renderer, reconnects and targeting. Each group
  // alternates two pairs laying down fire and crossing the open ground.
  for(const f of [0,1]){
    const slots=sides?sides[f].cap:config.squads*SIZE
    for(let j=0;j*SIZE<slots;j++){
      const group=section(sim,add,f,j,Math.min(SIZE,slots-j*SIZE),config.bases[f],slots)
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
      if(!q||unsafeEntry(sim,q)||sim.combatants.some(v=>v.hp&&dist2(v,q)<1.1)||!world.nav.reachable(q,b.points[point]))continue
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
function activate(sim,u,q,source,opening){
  const {battlefield:b}=sim,{f}=u.group,pool=u.force
  let goal
  if(source){
    if(pool.front){
      const destination=pool.front.points[source.destination]
      u.group.point=source.destination
      u.approach=opening&&sim.time===0?[]:[source.gate,...source.via]
      u.base=source.gate;u.watch=pool.spec.area
      u.source=(opening&&sim.time===0?'start-':'gate-')+(source.index+1)
      goal=post(sim,u,destination)
      if(!opening&&!pool.inWave){
        b.stats.waves[f]++;b.arrival[f]=sim.time
        if(sim.territory&&!sim.notebook)sim.message((f?'Enemy':'Friendly')+' reinforcements arriving')
      }
    }else{
      goal=investigation(sim,u,source.exit,source.alert)??source.exit
      u.searchAt=0;u.departed=sim.time;u.reported=source.reported;u.searchUntil=source.until
      u.approach=source.via;u.base=source.exit
      u.source=source.building;u.watch=source.alert
    }
    u.march=0;u.lastAdvance=sim.time;u.lastPosition=q
    if(sim.territory&&!sim.territory.reason){
      sim.territory.deployed[f]++
      if(opening)sim.territory.starting[f]++
      else if(pool.front)sim.territory.reserves[f]--
    }
  }
  const point=u.group.point,yaw=bearing(q,u.approach?.[0]??goal??b.points[point])
  sim.incoming?.delete(u)
  u.life=(u.life||0)+1;u.tracks=null;u.focusedBy=null
  Object.assign(u,q,{hp:MAX_HP,dead:false,waiting:false,yaw,heading:yaw,home:q,previous:null,
    moving:0,stress:0,injuryTime:0,blastTime:0,pinTime:0,suppression:0,pressureHold:0,pressureTime:0,
    hit:0,flash:0,aim:false,aimTarget:null,threat:null,target:null,last:null,
    suspected:null,heardUntil:0,lastSeen:null,report:null,planUntil:0,areaFire:null,bound:null,
    alert:0,known:0,tagged:0,marks:null,firedUntil:0,phase:'advance',path:[],routeTime:0,coverAfter:0,
    shelter:null,prone:false,crouch:false,sprinting:false,failed:false,returning:false,settle:0,
    reload:0,burst:0,cool:.3+b.random(),thinkAt:0,retreat:0,
    goal:goal??(sim.territory?post(sim,u,b.points[point]):position(sim,b.points[point],u.rank,f,b.random))})
  equip(u,u.rank,u.force?u.force.spec.policy==='territorial':sim.territory)
}
function position(sim,p,i,f,random){
  const spread=p.radius*.65
  for(let n=0;n<6;n++){
    const x=n?random()*2-1:(i-1.5)*.55
    const q=sim.world.safe(pos(p.x+x*spread,p.z+(f?-1:1)*spread*(random()-.36)))
    if(q&&(!f||!recentLoss(sim,q)))return q
  }
  return p
}

export function reinforce(sim,f,start,preferred){
  const b=sim.battlefield
  if(sim.territory||sim.forces)return 0
  const d=b.director
  const slots=d?Math.ceil(b.groups[f].length*d.infantry)*SIZE-b.teams[f].filter(u=>u.hp).length:SIZE
  if(d?.reinforcements===0||slots<=0)return 0
  let best,score=-Infinity
  for(const g of b.groups[f]){
    const n=g.units.filter(u=>!u.hp&&sim.time>=u.returnAt).length
    if(!n)continue
    const p=b.points[g.point],priority=n+(p.contacts?.[f]??0)+(g.point===preferred?8:0)+b.random()
    if(priority>score){score=priority;best=g}
  }
  if(!best)return 0
  if(preferred!=null&&best.units.every(u=>!u.hp))best.point=preferred
  return deploy(sim,best,start||b.config.bases[f],false,slots)
}

// A sector is a tactical destination inside the larger victory circle.
// Prefer courtyards and building edges, leaving room on the armored lanes.
function post(sim,u,p,defending=false){
  const {world,battlefield:b}=sim,zone=u.force?.spec.area??b.config.territory
  // Both pairs go to the front. The second covers the near edge, then
  // follows the lead across the position once the section has a foothold.
  const base=u.base??b.config.bases[u.group.f],length=Math.hypot(base.x-p.x,base.z-p.z)||1
  const guard=(u.rank>>1)===(u.group.index+Math.floor(sim.time/67))%2
  const depth=(u.rank>=2 ? .94 : .36)-(u.group.pressing ? .6 : 0)
  const setback=b.longApproach?p.radius*depth:Math.max(0,zone.radius-35)*(guard ? .79 : .27)
  const allies=b.longApproach?b.teams[u.group.f]:u.group.units
  let best=p,fallback=p
  for(let i=0;i<5;i++){
    const angle=b.random()*Math.PI*2,r=(.23+b.random()*.88)*p.radius*(b.longApproach?.67:1)
    const q=pos(p.x+Math.cos(angle)*r+(base.x-p.x)*setback/length,
      p.z+Math.sin(angle)*r+(base.z-p.z)*setback/length)
    if(u.side===2&&recentLoss(sim,q)||dist2(q,zone)>(zone.radius-.6)**2||world.blocked(q.x,q.z,.46)||
      b.lanes.some(v=>edgeDist(v.from,v.to,q.x,q.z)<3)||
      allies.some(a=>a!==u&&a.hp&&a.goal&&dist2(a.goal,q)<2.25)||!world.nav.reachable(p,q))continue
    // A protected corner that cannot see the street can strand a whole
    // pair indoors. Keep the first clear firing lane as a fallback.
    if(b.longApproach){
      fallback=q
      if(!world.visible(q,p,1.05,1.1))continue
      if(best===p)best=q
      if(world.blocked(q.x,q.z,1.8))return q
    }else{
      best=q
      if(!defending||world.blocked(q.x,q.z,1.8))break
    }
  }
  return best===p?fallback:best
}

function cityOrders(sim,g,living){
  const {time,battlefield:b,territory:t}=sim,{f}=g,zone=g.force?.spec.area??b.config.territory
  const {points,sectors}=g.force?.front??b,sections=g.force?.front.sections??b.groups[f]
  const leader=t?.leader??-1
  const guard=leader===f,contest=leader===1-f
  // All sections learn of a transfer together, but stagger their path
  // requests. The last push changes destinations and movement, never stats.
  if(g.leader!==leader){
    g.leader=leader
    g.change=time+b.random()
  }
  if(time<g.change)return
  const previous=g.order
  const regroup=living.length===1||living.every(u=>u.stress>0)
  g.order=contest?'contest':guard?'defend':regroup?'regroup':'advance'
  g.change=time+(guard?12:contest?4:7)+b.random()*4
  let best=-Infinity,point=g.point
  for(const i of sectors){
    const p=points[i],friendly=p.count[f],enemy=p.contacts[f]
    const assigned=sections.filter(o=>o!==g&&o.point===i&&o.units.some(u=>u.hp)).length
    const need=regroup&&assigned?3:0
    const contact=enemy?Math.min(4,2+enemy-friendly*.5):0
    // The defending side preserves its anchor. A depleted section joins
    // another element. Attackers alternate direct pressure and flanking.
    const flank=contest&&g.index%2&&enemy===0
    const stay=guard?4:b.longApproach?3:1.5
    const score=need+(flank?4:contact)+(i===g.point?stay:0)-assigned*2.5+b.random()*2
    if(score>best){best=score;point=i}
  }
  if(b.longApproach){
    const same=point===g.point
    const settled=living.some(u=>time-u.lastAdvance>6&&dist2(u,u.goal)<1)
    const pressing=!guard&&!regroup&&(points[point].owner===f||same&&(settled||g.pressing))
    // Don't roll a new street corner every time the planner wakes up.
    if(same&&previous===g.order&&pressing===g.pressing&&!living.some(u=>u.failed))return
    g.pressing=pressing
  }
  g.point=point
  for(const u of living){
    if(guard&&dist2(u,zone)<(zone.radius-2)**2&&dist2(u,points[point])<points[point].radius**2&&
      !u.stress&&!b.lanes.some(v=>edgeDist(v.from,v.to,u.x,u.z)<3))
      u.goal=pos(u.x,u.z)
    else u.goal=post(sim,u,points[point],guard||regroup)
    if(!(u.approach??zone.sides[f].route)[u.march])u.routeTime=0
  }
}

function orders(sim,g){
  const {battlefield:b,time}=sim,{f}=g
  const here=b.points[g.point],living=g.units.filter(u=>u.hp)
  if(!living.length)return
  if(g.force||sim.territory)return cityOrders(sim,g,living)
  const stressed=living.filter(u=>u.stress>0).length
  if(living.length===1&&here.contacts[f]>1||stressed>=3){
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
    const need=(p.contacts[f]?3:0)+(p.owner===f?0:2)+Math.min(2,p.contacts[f]-p.count[f])+
      (i===g.point?2:0)-assigned*3+b.random()*2
    if(need>score){score=need;point=i}
  }
  g.point=point
  for(const u of living){
    u.goal=position(sim,b.points[point],u.rank,f,b.random)
    u.routeTime=0
  }
}

function survey(sim,points,notify=false){
  for(const [i,p] of points.entries()){
    // Occupation decides ownership. Section orders use the number of
    // distinct, recent visual reports in a sector, never its hidden roster.
    const contacts=p.contacts??=[0,0]
    for(const f of [0,1]){
      const seen=new Set()
      for(const g of sim.battlefield.groups[f]){
        if(g.until>sim.time&&dist2(g.last,p)<=p.radius**2)seen.add(g.contact)
      }
      contacts[f]=seen.size
    }
    p.count.fill(0)
    for(const u of sim.combatants)if(u.hp&&dist2(u,p)<=p.radius**2)p.count[faction(u)]++
    p.pressure=clamp(p.pressure+clamp(p.count[0]-p.count[1],-3,3)*.06,-1,1)
    const owner=Math.abs(p.pressure)===1?+(p.pressure<0):p.owner
    if(owner!==p.owner){
      if(notify)signal(sim,'position.taken',{f:owner,previous:p.owner,point:i,x:p.x,z:p.z})
      p.owner=owner
    }
  }
}
function plan(sim){
  const {battlefield:b,time}=sim
  b.nextPlan=time+.5
  survey(sim,b.points,true)
  if(sim.forces){
    for(const {front} of sim.forces.fields){
      survey(sim,front.points)
      for(const group of front.sections)orders(sim,group)
    }
    return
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
// The nine-cell search must span the longest acquisition distance.
const cell=(x,z)=>Math.floor(x/ENEMY_RANGE)+256*Math.floor(z/ENEMY_RANGE)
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
  let best=Infinity,target,confidence=0
  for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){
    const list=b.cells.get(center+i+256*j)
    if(!list)continue
    for(const v of list){
      if(!v.hp||faction(v)===g.f)continue
      const d=dist2(u,v)
      // Keep scripted pauses between the two armies. Players can still
      // be seen, and Rangers under attack can acquire a distant shooter.
      const range=v.battle&&(!u.force||u.force.spec.director)&&b.director?.phase==='lull'?11:v.hidden?14:ENEMY_RANGE
      if(d>range*range||!inRange(sim,u,v,d))continue
      const score=d*(v.id===u.target?.6:v.id===g.contact?.8:1)
      if(score>=best)continue
      const contrast=targetConfidence(world,u,v)
      if(!contrast||score/contrast>=best)continue
      best=score/contrast;target=v;confidence=contrast
    }
  }
  u.target=target?.id??null;u.confidence=confidence
  if(target){
    g.contact=target.id;g.last=sighting(target,confidence);g.until=time+1.8
    u.phase='engage'
    if(u.side===2)observe(sim,u,g.last)
    else u.last=g.last
  }else u.phase='advance'
  if(u.side===2&&u.shelter&&recentLoss(sim,u.shelter.peek??u.shelter.spot)){
    u.shelter=null;u.routeTime=0
  }
  if(u.force?.spec.policy==='garrison')searchSector(sim,u,target&&g.last)
  else if(u.side===2&&recentLoss(sim,u.goal)){
    const p=(u.force?.front??b).points[g.point]
    u.goal=sim.territory||u.force?post(sim,u,p):position(sim,p,u.rank,g.f,b.random)
    u.routeTime=0
  }
  if(u.side===2)reassess(sim,u)
  if(b.longApproach)seekCover(sim,u,target)
  else if(!u.shelter&&(u.stress||defensive(sim,u))&&u.threat&&time>=u.coverAfter&&b.coverBudget){
    b.coverBudget--
    u.coverAfter=time+4
    const spot=coverSpot(sim,u,u.threat,6,[],true)
    if(spot){u.shelter={spot,danger:u.threat,until:time+2.7};u.routeTime=0}
  }
}

function advance(sim,u,dt){
  const {time,battlefield:b}=sim,g=u.group,target=sim.units[u.target],p=b.points[g.point]
  if(!u.ammo&&!u.reserve){
    if(dist2(u,u.base??b.config.bases[g.f])<36)u.reserve=u.primary.reserve
    else u.retreat=time+1
  }
  const retreat=time<u.retreat
  if((u.force||sim.territory)&&retreat!==u.returning){
    u.routeTime=0
    u.returning=retreat
  }
  if(!b.longApproach&&time>=u.shelter?.until){
    u.shelter=null
    if(sim.territory)u.routeTime=0
  }
  if(!retreat&&(sim.mines.length||u.clearing)&&clearMine(sim,u,dt)){
    u.sprinting=false
    return
  }
  if(b.longApproach)return advanceSection(sim,u,dt)
  const move=!retreat&&boundGoal(sim,u)
  const goal=retreat?b.config.bases[g.f]:u.shelter?.spot||move||(sim.territory?marchGoal(sim,u):u.goal)
  const hold=dist2(u,goal)<1.6
  const urgent=g.order==='contest'&&sim.territory.held>=b.config.territory.hold/2
  const pairCover=Math.floor(time/3+g.index)%2===(u.rank>>1)
  const covering=target?.hp&&(hold||dist2(u,u.last??g.last)<11**2||(urgent?pairCover&&u.rank%2:u.stress||pairCover))
  u.crouch=!!(hold||!retreat&&(u.stress||defensive(sim,u)))
  if(!retreat&&!move&&!u.shelter&&covering&&sim.engage(u,target,dt,true))return
  const mark=fireMark(sim,u)??(g.until>time&&u.rank===3&&!(time<u.planUntil)?g.last:null)
  if(!target&&!retreat&&!u.shelter&&mark&&sim.engage(u,null,dt,true,mark))return
  u.aim=false;u.aimTarget=null
  if(!hold){
    if(sim.territory&&u.failed&&u.routeTime>0)return
    if(!u.routeTime||!u.path.length){
      if(!b.navBudget)return
      b.navBudget--
    }
    sim.steer(u,goal,retreat?3.7:u.stress?1.35:2.95,dt,.85)
  }else if(p.owner===g.f)u.phase='defend'
}

export function advanceBattle(sim,dt){
  const {battlefield:b,time}=sim
  if(sim.forces){
    const d=sim.forces
    if(!(time<d.nextCheck)){
      for(const pool of d.locals)advanceGarrison(sim,pool)
      for(const pool of d.fields)advanceField(sim,pool)
      d.nextCheck=time+.1
    }
    service(sim,activate)
  }else if(sim.territory&&!sim.territory.reason)advanceEntries(sim,activate)
  if(time>=b.nextPlan)plan(sim)
  if(!b.indexAt||time>=b.indexAt)index(sim,b)
  b.coverBudget=1;b.navBudget=3
  let budget=5
  for(let n=0;n<b.units.length;n++){
    const u=b.units[b.cursor++%b.units.length]
    if(!u.hp)continue
    if(budget&&time>=u.thinkAt){choose(sim,u);budget--}
    u.prone=!!(u.suppression>=.9&&u.crouch&&(u.target!=null||defensive(sim,u))&&u.retreat<=time&&!u.sprinting&&!u.shelter&&sim.world.crawlClear(u.x,u.z,u.yaw))
    advance(sim,u,dt)
    if(!u.crouch||u.sprinting)u.prone=false
  }
  if(b.units.length)b.cursor=(b.cursor+5)%b.units.length
}

// Commit a live section for a short push. Stress, retreat and path budgets
// still take precedence over the new destination.
export function redirect(sim,f,point){
  const {battlefield:b,time}=sim
  let group,best=0
  for(const g of b.groups[f]){
    if(g.force)continue
    const ready=g.units.filter(u=>u.hp&&u.retreat<=time).length
    const score=ready*(g.point===point?1:2)
    if(score>best){best=score;group=g}
  }
  if(!group||sim.territory&&!b.sectors.includes(point))return false
  if(b.longApproach)group.pressing=false
  group.point=point;group.change=time+14
  for(const u of group.units)if(u.hp){
    u.goal=sim.territory?post(sim,u,b.points[point]):position(sim,b.points[point],u.rank,f,b.random)
    u.routeTime=0
  }
  return true
}
