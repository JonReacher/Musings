// Replay the samples using only normal movement, team orders and interaction.
// A passable route alone does not establish that the prisoner can follow it.
import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {bearing,checkMission,dist,pos,World} from '../ridgeline/src/world.js'
import {EXFIL,Mission,neutral} from '../ridgeline/src/sim.js'

// Cross outside the longer guard sight lines. A third value waits that
// many seconds in cover before setting out for the next waypoint.
playtest('switchback',[
  [[-52,55],[-60,38],[-66,4],[-57,-28],[-50,-51,2],[-42,-51],[-2,-48],[8,-42],[9,-33]],
  [[52,55,1],[64,35],[75,-3],[74,-35],[67,-49,1],[20,-46],[13,-43],[11,-33]]
],[[9,-33],[11,-41],[-2,-48],[-28,-45]])

const pass=[[-4,25],[1,16],[12,2],[10,-6],[4,-16],[4,-28]]
playtest('rimrock-pass',[
  [[-6,46],[-5,37],...pass],
  [[-2,43],[-3,35],...pass]
],[[4,-28],[3,-46],[3,-61],[4,-76],[4,-95],[-1,-105]])

playtest('pine-hollow',[
  [[0,32],[0,-4]],
  [[-7,40],[0,32],[0,-4]]
],[[0,-13],[0,-56]])

function playtest(file,approaches,escape){
  const map=checkMission(JSON.parse(readFileSync(new URL('./examples/'+file+'.json',import.meta.url),'utf8')))
  const dt=1/30

  test(map.name+' spawns both squads clear of cover and connects all patrols',()=>{
    const world=new World(map)
    for(const o of map.items)if(o.k==='patrol')assert.ok(world.nav.path(o,o.to).length)
    for(const difficulty of ['scout','regular','veteran']){
      const sim=new Mission(map,{difficulty,coop:true})
      for(const u of sim.friendlies)assert.equal(sim.world.blocked(u.x,u.z,.4),false)
      for(const p of sim.players)sim.order(p.side,0,'hold')
      for(let i=0;i<30*10;i++)sim.step(dt)
      assert.equal(sim.seen,false)
      assert.equal(sim.stats.shots,0)
    }
  })

  for(const [side,approach] of approaches.entries()){
    const team=side?'Bravo':'Alpha'
    test(map.name+' can be completed undetected from '+team+' on Regular',()=>{
      const sim=new Mission(map,{difficulty:'regular',coop:!!side})
      for(const player of sim.players){
        sim.order(player.side,0,'hold')
        sim.order(player.side,0,'silent')
      }
      const player=sim.players[side]
      function walk(goal,radius=.18){
        const route=sim.world.nav.path(player,goal)
        assert.ok(route.length)
        for(const node of route){
          let remaining=2400
          while(dist(player,node)>.15&&dist(player,goal)>radius&&sim.status==='live'){
            sim.inputs[side]={...neutral(),z:1,crouch:true,yaw:bearing(player,node)}
            sim.step(dt)
            if(--remaining===0)assert.fail('Stuck approaching '+JSON.stringify(node))
          }
        }
        sim.inputs[side].z=0
        assert.ok(sim.status==='won'||dist(player,goal)<Math.max(.22,radius))
      }
      for(const [x,z,wait=0] of approach){
        for(let i=0;i<30*wait;i++)sim.step(dt)
        walk(pos(x,z))
      }
      walk(sim.prisoner,2.2)
      assert.equal(sim.nextInteraction(side)?.action,'vip')
      sim.interact(side)
      for(const [x,z] of escape)walk(pos(x,z))
      walk(sim.extract,.2)
      for(let i=0;i<120&&sim.status==='live';i++)sim.step(dt)
      assert.equal(sim.status,'won')
      assert.ok(sim.saved&&dist(sim.prisoner,sim.extract)<EXFIL)
      assert.equal(sim.stats.alarms,0)
      assert.equal(sim.stats.shots,0)
    })
  }
}
