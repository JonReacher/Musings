import test from 'node:test'
import assert from 'node:assert/strict'
import {at,bearing,checkMission,dist,World} from '../ridgeline/src/world.js'
import {Mission,movePlayer,neutral} from '../ridgeline/src/sim.js'
import {validate} from './headless/validate.mjs'
import village from './examples/canal-village/canal-village.json' with {type:'json'}

test('Canal Village quadruples the map area and leaves ordinary flat maps empty',()=>{
  const result=validate(village)
  assert.deepEqual(result.issues,[])
  assert.ok(result.metrics.coop&&result.metrics.triangles>30000)
  assert.equal(village.items.length,4)
  assert.equal(village.landform.size**2,4*128**2)
  const other=structuredClone(village)
  delete other.landform.site
  const plain=new World(checkMission(other))
  assert.equal(plain.solids.length,0)
  assert.equal(plain.height(-20,0),0)
})

test('Canal Village walls stop movement and shots, and plank decks stand above the canal bed',()=>{
  const map=checkMission(village),w=new World(map)
  const p=at(map,'alpha'),east={x:12,z:p.z},north={x:p.x,z:20}
  assert.ok(w.clear(p,north,.35)&&w.trace(p,north,2.2,2.2)>1)
  assert.ok(!w.clear(p,east,.35)&&w.trace(p,east,2.2,2.2)<1)
  assert.equal(w.blocked(-10,-24),false)
  assert.equal(w.height(-10,-24),-1.68)
  assert.equal(w.blocked(-10,-15),false)
  assert.ok(Math.abs(w.meshGround(-10,-15))<.05)
  assert.ok(w.gridGround(-10,-15)<-1)
  assert.equal(w.blocked(-20,0),false)
  assert.equal(w.height(-20,0),-1.68)
  // Vertical sweeps should find actual geometry under the whole squad.
  const s=new Mission(map,{coop:true})
  for(const u of s.units){
    const h=w.height(u.x,u.z)
    assert.ok(Math.abs(w.trace(u,u,h+.5,h-.5)-.5)<.06,u.name)
  }
})

for(const [side,name] of ['Alpha','Bravo'].entries()){
  test('Canal Village · '+name+' crosses the village, frees the prisoner and extracts',()=>{
    const s=new Mission(checkMission(village),{coop:!!side})
    assert.equal(s.guards.length,0)
    assert.equal(s.jeeps.length,0)
    const player=s.players[side],world=s.world
    function tick(n){
      for(let i=0;i<n&&s.status==='live';i++)s.step(1/30)
    }
    function walk(goal){
      const path=world.nav.path(player,goal)
      assert.ok(path.length)
      for(const next of path){
        let limit=600
        while(dist(next,player)>.1&&s.status==='live'){
          assert.ok(--limit>0,'Blocked at '+[player.x,player.z]+' on approach to '+JSON.stringify(next))
          s.inputs[side]={...neutral(),yaw:bearing(player,next),z:1}
          const y=world.height(player.x,player.z)+player.lift
          tick(1)
          assert.ok(Math.abs(y-world.height(player.x,player.z)-player.lift)<.35,'Vertical step on route')
        }
      }
      s.inputs[side].z=0
    }
    walk(s.prisoner)
    tick(180)
    assert.equal(s.nextInteraction(side)?.action,'vip')
    s.interact(side)
    tick(90)
    assert.ok(s.saved)
    walk(s.extract)
    tick(450)
    assert.equal(s.status,'won')
  })
}

// Follow the actual simulation input path. Checking a navigation cell on
// either side of a door will not detect a thin sheet closing the doorway.
function walker(){
  const s=new Mission(checkMission(village)),p=s.players[0],w=s.world
  function place(x,z){
    Object.assign(p,{x,z,lift:0,fallSpeed:0,crouch:false,vault:null})
  }
  function walk(x,z){
    const goal={x,z}
    let budget=Math.ceil(30+dist(p,goal)*16)
    while(dist(p,goal)>.1){
      assert.ok(--budget>0,'Stuck at '+[p.x,p.z]+' on approach to '+[x,z])
      movePlayer(w,p,{...neutral(),yaw:bearing(p,goal),z:1},1/30)
    }
    return w.height(p.x,p.z)+p.lift
  }
  return {s,w,p,place,walk}
}

test('Canal Village · walk from Alpha to every district and the four outer corners',()=>{
  const {s,w,p,place,walk}=walker()
  const a=at(s.map,'alpha')
  for(const [x,z] of [[0,-85],[-110,-70],[-90,10],[89,-17],[-5,95],[91,19],
    [117,114],[-117,-111],[114,-110],[-116,95]]){
    place(a.x,a.z)
    const path=w.nav.path(p,{x,z})
    assert.ok(path.length,'Unreachable '+[x,z])
    for(const next of path)walk(next.x,next.z)
    assert.ok(dist(p,{x,z})<.15)
  }
})

test('Canal Village · cross the rail bridge on top and below, climb the gallery and run a pier',()=>{
  const {place,walk}=walker()
  place(51,19)
  assert.ok(Math.abs(walk(95,19)-4.25)<.02)
  assert.ok(walk(126,19)<.1)
  place(95,12)
  assert.ok(walk(95,19)<.1)
  assert.ok(walk(95,24)<.1)
  place(1.8,-2.7)
  assert.ok(walk(1.8,6)>1.6)
  place(12.9,22.78)
  assert.ok(walk(20,22.78)>1.6)
  place(-77,10)
  assert.ok(walk(-121,10)>.1)
})

test('Canal Village · formerly blocked water has both walking and vault exits',()=>{
  const {s,w,p,place,walk}=walker()
  place(-10,-24)
  assert.ok(walk(-10,-31)<-1.55)
  assert.ok(walk(-10,-40)>-.1)
  place(-10,-24)
  walk(-7.9,-24)
  assert.ok(s.vault(0,Math.PI/2))
  for(let i=0;i<30;i++)movePlayer(w,p,neutral(),1/30)
  assert.ok(walk(-5,-24)>-.1)
})

test('Canal Village · new openings in the centre admit both movement and shots',()=>{
  const {w,place,walk}=walker()
  for(const [x,z,u,v] of [[.78,-17.5,.78,-27],[-24.5,-4.75,-21.7,-4.75],[21.8,-.4,24,-.4],[-1.15,37,-1.15,44]]){
    place(x,z)
    assert.ok(w.trace({x,z},{x:u,z:v},1.45,1.45)>1,'Blocked sightline '+[x,z])
    walk(u,v)
  }
})
