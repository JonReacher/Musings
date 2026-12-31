import {bearing,dist2,point,pos} from '../world.js'
import {eye} from '../combat.js'

// Check the whole approach from both commanders, even if one is looking
// away. Keep extra clearance for commanders arriving at driving speed.
function exposed(sim,q){
  const w=sim.world
  for(const p of sim.players){
    if(p.dead)continue
    const d=dist2(p,q)
    if(p.transport!=null&&d<(w.sight+7)**2||d<24**2)return true
    if(d>w.sight**2)continue
    const h=eye(p)
    if(w.visible(p,q,h,1.62)||w.visible(p,q,h,1.8)||w.visible(p,q,h,1.1)||w.visible(p,q,h,.4))return true
    // A pole can hide the centre ray while leaving both shoulders in view.
    const across=bearing(p,q)+Math.PI/2
    if(w.visible(p,point(q,across,.4),h,1.3)||w.visible(p,point(q,across,-.4),h,1.3))return true
  }
  return false
}

// A gate can use any walkable route to its destination. Retest every
// segment against current hulls before reusing an earlier path.
// A wreck across the path sends us back to A*. Never cache a rejection.
function accessible(world,routes,gate,goal){
  if(world.blocked(goal.x,goal.z,.41))return false
  const old=routes.get(gate)
  if(old?.goal===goal&&old.path.every((p,i,path)=>world.clear(i?path[i-1]:gate,p,.355)))return true
  const path=world.nav.path(gate,goal)
  if(!path.length)return false
  routes.set(gate,{goal,path})
  return true
}

// Rotate between authored entrances. Each group must be able to walk back
// to its gate and on to the first waypoint, even with a wreck in the road.
// A closed entrance can be tried again without spending a single soldier.
function* positions(sim,f,opening){
  const {world,battlefield:b,time}=sim,zone=b.config.territory,side=zone.sides[f]
  const gates=opening?side.starts:side.spawns
  // The designer can centre the circle on a building. Navigate to a
  // reachable interior position, not necessarily to the mathematical centre.
  const goals=!opening&&side.route.length?[side.route[0]]:b.points.filter(p=>dist2(p,zone)<zone.radius**2)
  const routes=b.entryRoutes??=new Map()
  const open=gates.filter(p=>!world.blocked(p.x,p.z,.41)&&goals.some(q=>accessible(world,routes,p,q)))
  if(!open.length)return
  const angle=b.random()*2*Math.PI
  const screened=b.longApproach&&time>0
  for(let ring=0;ring<=(screened&&!opening?3:6);ring++){
    const slots=ring*6||1
    for(let i=0;i<slots;i++){
      const a=angle+i*2*Math.PI/slots
      for(let j=0;j<open.length;j++){
        const p=open[(j+b.stats.waves[f])%open.length]
        const q=pos(p.x+ring*1.65*Math.cos(a),p.z+ring*1.65*Math.sin(a))
        if(!opening&&(dist2(q,zone)<=zone.radius**2||world.roomAt(q.x,q.z)))continue
        if(time>0&&!screened&&sim.players.some(v=>!v.dead&&dist2(v,q)<8**2))continue
        if(world.blocked(q.x,q.z,.41)||!world.clear(q,p,.36))continue
        if(sim.combatants.some(v=>!v.dead&&dist2(v,q)<1.15**2))continue
        if(screened&&exposed(sim,q))continue
        yield q
      }
    }
  }
}

export function muster(sim,f,opening,activate){
  const {battlefield:b,territory:t,time}=sim,side=b.config.territory.sides[f]
  const requested=opening?side.start-t.starting[f]:Math.min(side.wave,t.reserves[f])
  if(!requested)return
  // A wounded squad member can still be revived. Only a confirmed death
  // frees capacity for an independent rifleman, never an extra player life.
  const seats=f?0:sim.friendlies.reduce((n,u)=>n+!u.dead,0)
  const space=side.cap-seats-b.teams[f].reduce((n,u)=>n+(u.hp>0),0)
  const limit=Math.min(space,requested)
  if(limit<=0)return
  const ready=b.teams[f].filter(u=>!u.hp&&time+1e-8>=u.returnAt).slice(0,limit)
  if(!ready.length)return
  const places=[]
  for(const q of positions(sim,f,opening)){
    if(places.some(p=>dist2(p,q)<1.15**2))continue
    places.push(q)
    if(places.length===ready.length)break
  }
  const count=places.length
  ready.length=count
  if(b.longApproach){
    // Match the full wave left-to-right across the axis of advance. A
    // greedy choice can leave the last pair crossing the whole column.
    const base=b.config.bases[f],zone=b.config.territory
    const across=p=>p.x*(base.z-zone.z)-p.z*(base.x-zone.x)
    const lane=u=>across(b.points[u.group.point])
    places.sort((a,c)=>across(a)-across(c))
    ready.sort((a,c)=>lane(a)-lane(c))
  }
  for(const [i,q] of places.entries()){
    const u=ready[i]
    activate(sim,u,q)
    u.march=opening?side.route.length:0
    u.lastAdvance=time;u.lastPosition=q
  }
  t.deployed[f]+=count
  if(opening)t.starting[f]+=count
  else if(count){
    const first=ready[0]
    t.reserves[f]-=count
    b.stats.waves[f]++
    b.arrival[f]=time
    sim.emit('battle',{event:'infantry.wave',time,f,point:first.group.point,count,x:first.x,z:first.z})
    if(sim.notebook)return
    const name=f?'Enemy':'Friendly'
    sim.message(name+' reinforcements arriving · '+count)
    if(!t.reserves[f])sim.message(name+' reinforcement reserves exhausted')
  }
}

// The timetable stays anchored to mission start. A blocked or capped wave
// waits for the next opportunity. A phase change cannot replay an interval.
export function advanceEntries(sim,activate){
  const {battlefield:b,time,territory:t}=sim
  for(const f of [0,1]){
    const side=b.config.territory.sides[f]
    if(t.starting[f]<side.start&&time+1e-8>=b.openingRetry[f]){
      muster(sim,f,true,activate)
      b.openingRetry[f]=time+2
    }
    if(time+1e-8<b.nextWave[f])continue
    b.nextWave[f]+=side.interval
    if(t.starting[f]===side.start)muster(sim,f,false,activate)
  }
}

// A mobile hull may close a waypoint after the wave has left its gate.
// Bypass that waypoint after a sustained stall and let navigation replan
// from the soldier's actual location. Never relocate or credit a stalled unit.
export function marchGoal(sim,u){
  const {time,battlefield:b}=sim,route=b.config.territory.sides[u.group.f].route
  const stop=route[u.march]
  if(dist2(u,u.lastPosition)>2**2){
    u.lastPosition=pos(u.x,u.z)
    u.lastAdvance=time
  }
  if(!stop){
    const zone=b.config.territory
    if(time-u.lastAdvance>9&&dist2(u,zone)>zone.radius**2){
      const lane=(b.sectors.indexOf(u.group.point)+1+u.rank)%b.sectors.length
      u.goal=b.points[b.sectors[lane]]
      u.routeTime=0;u.lastAdvance=time
    }
    return u.goal
  }
  if(dist2(u,stop)<2**2||time-u.lastAdvance>8){
    u.march++;u.routeTime=0;u.lastAdvance=time
    return route[u.march]??u.goal
  }
  return stop
}
