import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {bearing,dist,point,pos} from '../ridgeline/src/world.js'
import {EXFIL,Mission,movePlayer,neutral} from '../ridgeline/src/sim.js'
import {SEARCH_SECONDS,updateIntel} from '../ridgeline/src/intel.js'
import {assetGroups} from './src/editing.js'
import {readMission} from './src/files.js'

const file=process.argv[2]??new URL('./examples/first-light-basin/first-light-basin.json',import.meta.url)
const source=readMission(readFileSync(file,'utf8'),{confirmedLarge:true})
// Count the garrison and intel within 110 m of Drevna, Karska and Veznik.
const towns=[pos(-270,270),pos(0,0),pos(276,-278)]
const counts=points=>towns.map(center=>points.filter(p=>dist(p,center)<110).length)
const classic=new Mission(source,{coop:true,selection:{index:0,seed:source.seed}})

function walk(world,player,target){
  let ticks=Math.ceil(dist(player,target)*10)+30
  while(dist(player,target)>.01){
    assert.ok(--ticks>0,'Stopped at '+[player.x,player.z]+' walking to '+[target.x,target.z])
    movePlayer(world,player,{...neutral(),yaw:bearing(player,target),z:Math.min(1,dist(player,target)*5)},1/30)
  }
}

test('Both squads can reach, enter and exit every doorway on foot',t=>{
  const {map,world,players}=classic
  const [,sealed]=assetGroups.find(([group])=>group==='Solid buildings')
  assert.deepEqual(map.items.filter(o=>sealed.includes(o.k)),[])
  assert.ok(map.rooms?.length)
  let doors=0
  for(const room of map.rooms){
    const label=room.k+' at '+[room.x,room.z]
    assert.ok(room.plan.doors.length,label)
    for(const {x,z,dx,dz} of room.plan.doors){
      // The navigation grid checks the route to Studio’s approach lane.
      // Walk the last five metres, cross the threshold, then turn back.
      const outside=pos(x+5*dx,z+5*dz),inside=pos(x-dx,z-dz)
      const door=label+' door '+[x,z]
      assert.ok(world.clear(outside,inside,.35),door)
      for(const start of players){
        assert.ok(world.nav.reachable(start,outside),start.name+' cannot reach '+door)
        const p={...start,...outside}
        walk(world,p,inside)
        assert.ok(world.roomAt(p.x,p.z)===room,door)
        walk(world,p,outside)
        assert.ok(world.roomAt(p.x,p.z)!==room,door)
      }
      doors++
    }
  }
  t.diagnostic(map.rooms.length+' buildings, '+doors+' doors traversed in both directions by both leaders')
})

for(const [i,op] of source.operations.entries())test(op.name+' · 20 active defenders and five indoor searches across three towns',()=>{
  const {world,map,guards,operation}=new Mission(source,{selection:{...source.deployment,index:i+1}})
  assert.equal(world.bound,500)
  assert.deepEqual(counts(guards.filter(g=>g.hp>0)),[6,7,7])
  const searches=operation.stages.flatMap(s=>s.goals).filter(g=>g.kind==='search'&&!g.optional)
  assert.deepEqual(counts(searches),[1,2,2])
  const desks=map.items.filter(o=>o.k==='desk')
  const rooms=new Set()
  for(const goal of searches){
    const room=world.roomAt(goal.x,goal.z)
    assert.ok(room&&desks.some(o=>world.roomAt(o.x,o.z)===room&&dist(o,goal)<3.35),goal.name)
    if(op.story)assert.ok(goal.intel?.text,goal.name)
    rooms.add(room)
  }
  assert.equal(rooms.size,5)
})

test('Classic · Alpha and Bravo walk to each indoor case, copy it together and extract',()=>{
  const {map,world,players,intel,guards,extract}=classic
  assert.deepEqual(counts(intel),[1,1,1])
  assert.deepEqual(counts(guards.filter(g=>g.hp>0)),[6,7,7])
  // Exercise movement and intel rules in isolation, without combat or AI updates.
  for(const g of guards)g.hp=0
  function approach(player,target){
    const path=world.nav.path(player,target)
    assert.ok(path.length,player.name+' has no path to '+[target.x,target.z])
    for(const p of path)walk(world,player,p)
    assert.ok(dist(player,target)<.02)
  }
  for(const site of intel){
    const desk=map.items[site.index],room=world.roomAt(site.x,site.z)
    assert.ok(room&&world.roomAt(desk.x,desk.z)===room,site.name)
    approach(players[0],site)
    approach(players[1],point(site,bearing(site,desk),.85))
    assert.ok(classic.nextInteraction(0)?.helper===players[1],site.name)
    classic.interact(0)
    for(let i=0;i<30*SEARCH_SECONDS;i++)updateIntel(classic,1/30,EXFIL)
    assert.ok(site.done,site.name)
  }
  for(const p of players)approach(p,extract)
  for(let i=0;i<45;i++)updateIntel(classic,1/30,EXFIL)
  assert.equal(classic.status,'won')
})
