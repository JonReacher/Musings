import {localEvent} from '../forces/garrison.js'
import {at,clamp,dist2,rng} from '../world.js'
import {up} from '../combat.js'
import {blastStress} from '../suppression.js'
import {placeSite,battlefieldSites} from '../environment-sites.js'
import {signal} from './front.js'

export function startBarrage(s){
  const b=s.battlefield
  s.world.craters=b.craters=[]
  b.batteries=(b.config.barrages||[]).map((config,region)=>({
    config,region,next:config.delay,remaining:0,random:rng(b.seed+34577*(region+1),!!s.operation)}))
  b.pending=[];b.shellPool=[]
  b.sanctuaries=s.forces?[at(s.map,'alpha'),at(s.map,'bravo'),at(s.map,'extract'),
    ...s.forces.fields.flatMap(p=>p.spec.gates)]:s.territory?[at(s.map,'alpha'),at(s.map,'bravo'),
    ...b.config.territory.sides.flatMap(side=>side.spawns)]:['alpha','bravo','extract'].map(k=>at(s.map,k))
  b.stats.impacts={mortar:0,artillery:0,smoke:0,flare:0,distant:0}
}

// Also callable by host-side mission triggers. Never enqueue duplicate salvos.
export function callBarrage(s,region){
  const a=s.battlefield?.batteries[region]
  if(!a||a.remaining||s.status!=='live')return false
  a.remaining=a.config.rounds
  a.next=s.time
  return true
}

function locate(s,a){
  const {config:r,random}=a,b=s.battlefield
  const edge=s.world.bound-1
  for(let i=0;i<10;i++){
    const angle=random()*Math.PI*2,d=r.spread*Math.sqrt(random())
    const x=clamp(r.x+d*Math.cos(angle),-edge,edge),z=clamp(r.z+d*Math.sin(angle),-edge,edge)
    const p={x,z,y:s.world.height(x,z)+.12}
    if(!r.cosmetic){
      if(s.world.roomAt(x,z)||s.world.blocked(x,z,.12))continue
      if(r.kind!=='flare'&&(b.sanctuaries.some(q=>dist2(q,p)<(r.radius+5)**2)||
         s.prisoner&&dist2(p,s.prisoner)<(r.radius+3)**2))continue
    }
    return p
  }
}

function announce(s,round,remaining){
  const {kind,cosmetic,radius}=round.config
  signal(s,remaining?'barrage.incoming':'barrage.impact',{...round.p,
    kind,cosmetic,radius,region:round.region,remaining})
}

function resolve(s,round){
  const b=s.battlefield,{p,config:r}=round,{kind,radius,duration}=r
  b.stats.impacts[kind]++
  announce(s,round,0)
  if(r.cosmetic||kind==='distant')return
  if(kind==='flare'||kind==='smoke'){
    placeSite(s.environmentFx,'environment.'+kind,{...p,radius,duration,scale:Math.min(1.6,b.director?.environment??1),y:p.y+(kind==='flare'?2:0)})
    return
  }
  if(s.forces)localEvent(s,p,'blast')
  const heavy=kind==='artillery'
  battlefieldSites(s,{type:'blast',kind:heavy?'heavyrocket':'grenade',...p})
  if(b.craters.length===12)b.craters.shift()
  b.craters.push({x:p.x,z:p.z,radius:Math.max(1,radius*.55),until:s.time+duration})
  // Smoke affects perception. Blast fragments instead use solid line of sight.
  for(const u of s.combatants){
    if(!u.hp||s.world.roomAt(u.x,u.z))continue
    const d2=dist2(u,p)
    if(d2>radius*radius*2.25||s.world.trace(p,u,p.y,up(u)-.3,0,false,true)<=1)continue
    blastStress(u,p,1.8)
    const falloff=1-Math.sqrt(d2)/radius
    if(falloff<=0)continue
    const damage=Math.ceil(falloff*(heavy?74:48)*(u.side<2&&!s.territory?.45:1))
    s.damage({battle:true,side:2,...p},u,damage,false,'blast')
  }
  if(heavy)for(const v of b.vehicles){
    if(!v.active||!v.hp||v.kind==='heli'||dist2(p,v)>(radius*.72)**2)continue
    if(s.world.trace(p,v,p.y,v.y+1,0,false,true,null,null,v)>1)b.hitVehicle(v,1)
  }
}

export function advanceBarrage(s){
  const b=s.battlefield,t=s.time,d=b.director
  for(let i=b.craters.length-1;i>=0;i--)if(t>=b.craters[i].until)b.craters.splice(i,1)
  for(let i=b.pending.length-1;i>=0;i--){
    const round=b.pending[i]
    if(t<round.due)continue
    resolve(s,round)
    b.pending.splice(i,1);b.shellPool.push(round)
  }
  let budget=2
  for(const a of b.batteries){
    if(t<a.next||!budget||b.pending.length>=16)continue
    const pace=(a.config.cosmetic?d?.ambient:d?.artillery)??1
    if(!pace)continue
    if(!a.remaining)callBarrage(s,a.region)
    const r=a.config,p=locate(s,a)
    if(p){
      const round=b.shellPool.pop()||{}
      Object.assign(round,{p,region:a.region,config:r,due:t+.7})
      announce(s,round,.7)
      b.pending.push(round)
    }
    budget--
    if(--a.remaining)a.next=t+r.spacingMs/1000
    else a.next=r.interval?t+r.interval*(.85+a.random()*.3)/pace:Infinity
  }
}
