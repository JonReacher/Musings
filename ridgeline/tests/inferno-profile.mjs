// Node host simulation only. Exercise the same deployment and 30 Hz loop as play.
import {infernoMap} from '../src/inferno/map.js'
import {Mission} from '../src/sim.js'
import {deploymentWorld} from '../src/world.js'
for(const squads of [3,8])for(const battleSeed of [7,12,41]){
  const source=infernoMap()
  source.battlefield.squads=squads
  const world=deploymentWorld(source)
  const sim=new Mission(world.map,{world,battleSeed}),b=sim.battlefield
  let peak=0
  const times=[]
  for(let tick=0;tick<3600&&sim.status==='live';tick++){
    const start=performance.now()
    sim.step(1/30)
    times.push(performance.now()-start)
    peak=Math.max(peak,sim.rounds.length)
    sim.events.length=0
  }
  times.sort((a,b)=>a-b)
  const mean=times.reduce((a,b)=>a+b)/times.length,p95=times[Math.floor(.95*times.length)]
  console.log(JSON.stringify({battleSeed,squads,seconds:Math.round(sim.time),status:sim.status,
    ...b.stats,owners:b.points.map(p=>p.owner),leaderShots:sim.stats.shots,peak,mean,p95}))
}
