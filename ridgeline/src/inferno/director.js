import {dist2,rng} from '../world.js'
import {reinforce,signal} from './front.js'
import {callBarrage} from './barrage.js'

// Each duration is the minimum time in a phase plus a seeded 0–30%.
// Changes affect future orders. Active shots, vehicles and fire sites persist.
export const presets={
  restrained:{contact:28,lull:24,rally:15,surge:17,power:.65},
  frontline:{contact:36,lull:17,rally:11,surge:26,power:1},
  inferno:{contact:39,lull:13,rally:9,surge:34,power:1.42}
}
const phases={
  // Density, armor, reinforcement, bombardment, incidents, ambient activity, environment, audio.
  contact:[1,1,1,1,1,1,1,.88],
  lull:[.32,0,0,0,0,.16,.45,.38],
  rally:[.8,.46,1.25,.35,.6,.5,.72,.66],
  surge:[1,1.4,1.6,1.65,1.6,1.5,1.25,1]
}
const keys=['infantry','armor','reinforcements','artillery','events','ambient','environment','audio']
export function startDirector(sim){
  const b=sim.battlefield
  if(!b.config.preset)return
  b.director={random:rng(b.seed^0x5e77,!!sim.operation),nextCheck:0,nextAction:19,changes:0,lastRespite:-60}
  phase(sim,'contact')
}
function phase(sim,name){
  const {battlefield:b,time}=sim,d=b.director,settings=presets[b.config.preset]
  d.phase=name;d.since=time;d.changes++
  d.until=time+settings[name]*(1+.3*d.random())
  const tempo=settings.power
  for(const [i,key] of keys.entries()){
    const value=phases[name][i]
    d[key]=key==='audio'?value:Math.min(key==='infantry'?1:2,value*tempo)
  }
  if(name==='lull'){
    // Local security sections hold ground. The rest fall back or break
    // contact and return to their own line for ammunition.
    for(const u of b.units)if(u.hp&&!u.force){
      u.target=null;u.aim=false;u.aimTarget=null;u.routeTime=0
      if(!sim.territory&&(u.rank>0||u.stress))u.retreat=d.until
    }
    for(const g of b.groups.flat())if(!g.force)g.until=0
  }
  if(name==='rally'||name==='surge'){
    // A losing side stages first. Keep the cap and normal spawn checks.
    if(!sim.territory&&!sim.forces)for(const f of [0,1]){
      const lost=b.points.filter(p=>p.owner===1-f)
      const target=lost.length?b.points.indexOf(lost[Math.floor(d.random()*lost.length)]):undefined
      if(lost.length>=2){
        reinforce(sim,f,undefined,target)
        b.nextWave[f]=time
      }else b.nextWave[f]=Math.min(b.nextWave[f],time+4)
    }
    if(name==='surge'){
      const ready=b.batteries.filter(a=>a.config.interval&&['artillery','mortar'].includes(a.config.kind))
      if(ready.length)callBarrage(sim,ready[Math.floor(d.random()*ready.length)].region)
      if(!sim.forces)for(const v of b.vehicles)if(!v.hp&&v.kind!=='heli')v.ready=Math.min(v.ready,time+5*d.random())
    }
  }
  signal(sim,'director.phase',{phase:name,until:d.until})
}
export function advanceDirector(sim){
  const {battlefield:b,time}=sim,d=b.director
  if(!d||time<d.nextCheck)return
  d.nextCheck=time+.5
  const missionBusy=sim.release||sim.intel?.some(site=>site.search)
  const leaving=sim.saved||sim.intel?.every(site=>site.done)
  const wounded=sim.players.some(p=>p.hp<=18)||sim.friendlies.filter(u=>u.hp>0).length<=sim.friendlies.length*.6
  const vulnerable=!sim.operation&&!sim.territory&&(wounded||missionBusy||leaving)
  // Once either side is close to victory the next rally takes precedence
  // over the lull. It never accelerates a territorial reinforcement wave.
  const final=sim.territory&&!sim.territory.reason&&sim.territory.leader!==-1&&sim.territory.held>=b.config.territory.hold*.66
  if(d.phase==='lull'){
    for(const u of b.units)if(u.hp&&!u.force&&dist2(u,b.config.bases[u.group.f])<7**2)u.reserve=u.primary.reserve
    if(final||time>=d.until)phase(sim,'rally')
    return
  }
  if(vulnerable&&time-d.lastRespite>=42&&time-d.since>=3){
    d.lastRespite=time
    phase(sim,'lull')
    return
  }
  // In a contested sector a local reserve can stage a relief attack
  // between phase boundaries. The wave still consumes ordinary vacancies.
  if(!sim.territory&&!sim.forces&&d.events&&time>=d.nextAction&&!vulnerable){
    const candidates=b.points.filter(p=>p.count[0]+p.count[1]>0)
    if(candidates.length){
      const p=candidates[Math.floor(d.random()*candidates.length)],index=b.points.indexOf(p)
      const f=p.count[0]===p.count[1]?+(d.random()<.5):+(p.count[0]>p.count[1])
      if(reinforce(sim,f,undefined,index))signal(sim,'director.relief',{f,point:index,x:p.x,z:p.z})
    }
    d.nextAction=time+(15+d.random()*12)/d.events
  }
  if(time<d.until)return
  if(d.phase==='rally')phase(sim,vulnerable?'contact':'surge')
  else phase(sim,final?'rally':'lull')
}
