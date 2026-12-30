// Node host simulation only. Exercise the same deployment and 30 Hz loop as play.
import {infernoMap} from '../src/inferno/map.js'
import {Mission} from '../src/sim.js'
import {deploymentWorld} from '../src/world.js'
// Exercise two extra, independently validated tank approaches on the east
// road without changing the published map or a player's stored missions.
const armor=process.argv.includes('--armor')
for(const squads of armor?[8]:[3,8])for(const battleSeed of [7,12,41]){
  const source=infernoMap(armor?'inferno':'frontline')
  if(armor)for(const [f,from,to] of [[0,29,16],[1,-20,-7]]){
    source.battlefield.vehicles.push({kind:'tank',f,from:{x:39,z:from},to:{x:39,z:to},delay:0,respawn:32})
  }
  source.battlefield.squads=squads
  const world=deploymentWorld(source)
  const sim=new Mission(world.map,{world,battleSeed}),b=sim.battlefield
  let peak=0,tanks=0
  const times=[]
  for(let tick=0;tick<3600&&sim.status==='live';tick++){
    const start=performance.now()
    sim.step(1/30)
    times.push(performance.now()-start)
    tanks=Math.max(tanks,b.vehicles.filter(v=>v.kind==='tank'&&v.hp&&v.active).length)
    peak=Math.max(peak,sim.rounds.length)
    sim.events.length=0
  }
  times.sort((a,b)=>a-b)
  const mean=times.reduce((a,b)=>a+b)/times.length,p95=times[Math.floor(.95*times.length)]
  console.log(JSON.stringify({battleSeed,squads,tanks,seconds:Math.round(sim.time),status:sim.status,
    ...b.stats,owners:b.points.map(p=>p.owner),leaderShots:sim.stats.shots,peak,mean,p95}))
}
