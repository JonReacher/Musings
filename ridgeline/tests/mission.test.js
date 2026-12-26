import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Mission,neutral,up,acquire,lookPoint,EXFIL,RELOAD} from '../src/sim.js'
import {actors,bearing,checkMission,defaultMap,dist,emptyMap,item,pos,rng} from '../src/world.js'

const step=1/30
const firstLight=checkMission(defaultMap())
const quiet=()=>({...firstLight,items:firstLight.items.filter(o=>!actors.includes(o.k))})
function field(items=[],options={}){
  const map=emptyMap()
  map.items.push(...items)
  return new Mission(checkMission(map),options)
}
function run(s,seconds){for(let i=0;i<seconds*30&&s.status==='live';i++)s.step(step)}
function walk(s,side,goal,r=.18,crouch=true){
  const p=s.players[side]
  const path=s.world.nav.path(p,goal)
  assert.ok(path.length,'Should have an accessible route')
  for(const node of path){
    let remaining=2400
    while(dist(p,node)>.19&&dist(p,goal)>r&&s.status==='live'){
      s.inputs[side]={...neutral(),z:1,crouch,yaw:bearing(p,node)}
      s.step(step)
      assert.ok(--remaining>0,'Failed to reach waypoint '+JSON.stringify(node))
    }
  }
  s.inputs[side].z=0
  assert.ok(s.status==='won'||dist(p,goal)<Math.max(.22,r))
}

test('First Light remains solvable in full stealth without firing or teleporting',()=>{
  const s=new Mission(firstLight)
  s.order(0,0,'hold')
  s.order(0,0,'silent')
  s.inputs[0].crouch=true
  run(s,11.25)
  const approach=[[-48,35],[-54,14],[-52,-28],[-38,-49],[-12,-52],[0,-35],
    [1.5,-24],[4.5,-20.6],[4.6,-16.1]]
  for(const [x,z] of approach)walk(s,0,pos(x,z))
  walk(s,0,s.prisoner,3.2)
  assert.equal(s.nextInteraction(0)?.action,'vip')
  s.interact(0)
  assert.equal(s.saved,true)
  for(const [x,z] of approach.slice(0,-1).reverse())walk(s,0,pos(x,z))
  walk(s,0,s.extract)
  run(s,4)
  assert.equal(s.status,'won')
  assert.equal(s.stats.alarms,0)
  assert.equal(s.stats.shots,0)
  assert.equal(s.stats.neutralized,0)
  assert.equal(s.guards.length,13)
  assert.ok(s.friendlies.every(u=>u.hp===100))
  assert.ok(dist(s.prisoner,s.extract)<EXFIL)
})

test('Two leaders each get four soldiers. Bravo can rescue and hand over the escort to Alpha',()=>{
  const s=new Mission(quiet(),{coop:true})
  assert.deepEqual(s.squads.map(pair=>pair.length),[4,4])
  assert.equal(s.friendlies.length,10)
  for(let side=0;side<2;side++)s.order(side,0,'hold')
  walk(s,1,s.prisoner,1.7,false)
  s.interact(1)
  assert.equal(s.escort,1)
  s.interact(1)
  assert.equal(s.escort,null)
  const saved=pos(s.prisoner.x,s.prisoner.z)
  walk(s,1,s.extract)
  run(s,2)
  assert.equal(s.status,'live')
  assert.equal(dist(saved,s.prisoner),0)
  walk(s,0,s.prisoner,1.8,false)
  s.interact(0)
  assert.equal(s.escort,0)
  walk(s,0,s.extract,.19,false)
  run(s,4)
  assert.equal(s.status,'won')
  assert.ok(s.progress>=1.5)
})

test('No spawn detection for planning at any difficulty, even after a hold order',()=>{
  for(const coop of [false,true])for(const difficulty of ['scout','regular','veteran']){
    const s=new Mission(firstLight,{coop,difficulty})
    run(s,2)
    s.players.forEach(p=>s.order(p.side,0,'hold'))
    run(s,20)
    assert.equal(s.seen,false,difficulty)
    assert.equal(s.danger,0,difficulty)
    assert.equal(s.stats.shots,0)
    assert.ok(s.friendlies.every(a=>a.hp===100))
  }
})

test('Patrol cones, concealment and solid cover change detection, with recovery after contact',()=>{
  const sentry=item('guard',-9,41,2)
  const s=field([sentry]),hidden=field([sentry,item('bush',-9,56)]),blind=field([item('guard',-9,41,0)])
  const walled=field([sentry,item('cabin',-9,47)])
  for(const f of [s,hidden,blind,walled]){
    f.order(0,0,'hold')
    f.order(0,0,'silent')
    f.inputs[0].crouch=true
    run(f,4)
  }
  assert.equal(s.seen,true)
  assert.equal(hidden.players[0].hidden,true)
  // A guard may see an exposed teammate. Isolate the leader in brush.
  const guard=hidden.guards[0],p=hidden.players[0]
  assert.notEqual(guard.target,p.id)
  assert.equal(blind.seen,false)
  assert.equal(walled.seen,false)
  assert.equal(walled.world.visible(walled.players[0],walled.guards[0]),false)
  assert.equal(acquire(walled,walled.players[0],0,0),null)
  s.guards[0].hp=0
  run(s,10)
  assert.ok(s.alertUntil<s.time)
})

test('Hearing a sprint causes investigation. A silent pair never starts shooting',()=>{
  const s=field([item('guard',-9,46,0)])
  s.order(0,0,'silent')
  s.inputs[0]={...neutral(),yaw:0,z:1,sprint:true}
  run(s,.25)
  assert.equal(s.guards[0].phase,'search')
  s.inputs[0]=neutral()
  run(s,5)
  assert.equal(s.events.some(e=>e.type==='shot'&&s.units[e.id].role==='ally'),false)
})

test('Aimed shots, guard tags and reloads respect line of sight, head height and spare ammo',()=>{
  const s=field([item('guard',-9,30)])
  const p=s.players[0],g=s.guards[0]
  const yaw=bearing(p,g),pitch=Math.atan2(up(g)-up(p),dist(g,p))
  const target=lookPoint(s,p,yaw,pitch)
  assert.equal(target.id,g.id)
  assert.equal(acquire(s,p,yaw,pitch).head,true)
  s.order(0,0,'mark',target)
  assert.equal(s.pings[0].id,g.id)
  assert.ok(g.known>10)
  s.order(0,2,'sync')
  s.inputs[0]={...neutral(),aim:true,yaw,pitch,fire:true}
  s.step(step)
  assert.equal(s.teams[0][0].roe,'return')
  assert.equal(s.teams[0][1].roe,'free')
  assert.equal(p.ammo,29)
  assert.equal(g.hp,0)
  assert.equal(s.stats.hits,1)
  s.inputs[0].fire=false
  s.reload(0)
  assert.equal(p.reload,RELOAD)
  run(s,2.2)
  assert.equal(p.ammo,30)
  assert.equal(p.reserve,149)
  run(s,11)
  assert.equal(s.pings[0],null)
})

test('Squads keep independent plans until either leader gives Execute',()=>{
  const s=field([],{coop:true})
  const dest=pos(-14,40),second=pos(-27,39),other=pos(31,26)
  for(const side of [0,1])s.order(side,0,'hold')
  assert.equal(s.order(0,1,'stage'),true)
  s.order(0,1,'slip',dest)
  s.order(1,2,'stage')
  s.order(1,2,'flankR',other)
  run(s,2)
  assert.equal(s.teams[0][0].mode,'hold')
  assert.equal(s.teams[1][1].mode,'hold')
  assert.equal(s.teams[1][1].staged.cmd,'flankR')
  s.order(1,0,'go')
  const [a,b]=s.teams
  assert.equal(a[0].mode,'move')
  assert.equal(a[0].roe,'hold')
  assert.equal(a[0].sneak,true)
  assert.equal(a[1].mode,'hold')
  assert.equal(b[0].mode,'hold')
  assert.equal(b[1].points.length,2)
  assert.ok(b[1].points[0].x>23)
  s.order(0,1,'route',second)
  assert.equal(a[0].points.length,2)
  run(s,24)
  for(const [side,k,pos] of [[0,0,second],[1,1,other]]){
    assert.equal(s.teams[side][k].mode,'hold')
    assert.ok(s.squads[side].slice(2*k,2*k+2).every(u=>dist(u,pos)<2.2))
    assert.ok(s.squads[side].slice(2-2*k,4-2*k).every(u=>dist(u,u.home)<.1))
  }
})

test('Six-stop route cap, cancel and unsupported orders leave the active route intact',()=>{
  const s=field(),o=s.teams[0][0]
  for(let i=0;i<6;i++)assert.equal(s.order(0,1,'route',pos(-10,44-i*2)),true)
  assert.equal(s.order(0,1,'route',pos(-12,26)),false)
  s.order(0,1,'stage')
  s.order(0,1,'push',pos(23,38))
  s.order(0,1,'clear')
  s.order(0,0,'go')
  assert.equal(o.staged,null)
  assert.equal(o.points.length,6)
  assert.equal(s.order(0,-1,'hold'),false)
  assert.equal(s.order(0,1,'@movement'),false)
  assert.equal(s.order(0,1,'move',pos(NaN,Infinity)),false)
  assert.equal(s.order(0,1,'nonsense'),false)
  assert.equal(o.points.length,6)
})

test('Watch, focused fire and suppression use the chosen sector and stop when complete',()=>{
  const s=field([item('guard',-9,30),item('guard',-35,53,3)])
  const [front,left]=s.guards,a=s.squads[0][0],o=s.teams[0][0]
  s.order(0,0,'hold')
  s.order(0,1,'free')
  s.order(0,1,'watch',left)
  assert.equal(s.squadTarget(a,o),left)
  s.order(0,1,'focus',front)
  assert.equal(s.squadTarget(a,o),front)
  run(s,9)
  assert.equal(front.hp,0)
  assert.equal(left.hp,100)
  assert.equal(o.mode,'hold')
  assert.equal(o.roe,'hold')
  s.order(0,1,'suppress',pos(-5,43))
  run(s,7.2)
  assert.equal(o.mode,'hold')
  const shots=s.events.filter(e=>e.type==='shot'&&s.units[e.id].role==='ally').length
  assert.ok(shots>6)
  run(s,2)
  assert.equal(s.events.filter(e=>e.type==='shot'&&s.units[e.id].role==='ally').length,shots)
})

test('A medic can bring back a soldier and a leader. Losing every rescuer ends the mission',()=>{
  const s=field(),p=s.players[0],unit=s.squads[0][0]
  s.damage(p,unit,100)
  assert.equal(s.order(0,2,'help'),true)
  run(s,7)
  assert.equal(unit.hp,65)
  s.damage(unit,p,100)
  assert.equal(s.order(0,0,'free'),false)
  run(s,7)
  assert.equal(p.hp,65)
  assert.equal(s.stats.revives,2)
  for(const u of s.friendlies)s.damage(p,u,100)
  s.step(step)
  assert.equal(s.status,'lost')
})

test('Navigation around obstacles and formation spacing keep live actors on passable ground',()=>{
  const s=new Mission(quiet()),p=s.players[0]
  for(const formation of ['column','line','wedge']){
    s.order(0,0,formation)
    s.order(0,0,'spread')
    run(s,6)
    assert.ok(s.squads[0].every(a=>!s.world.blocked(a.x,a.z,.349)))
    const wide=s.squads[0].reduce((n,u)=>n+dist(u,p),0)
    s.order(0,0,'tight')
    run(s,6)
    assert.ok(s.squads[0].reduce((n,u)=>n+dist(u,p),0)<wide)
  }
  const random=rng(667)
  let a=p
  for(let j=0;j<50;j++){
    const b=s.world.safe(pos(random()*158-79,random()*158-79))
    const nodes=s.world.nav.path(a,b)
    assert.ok(nodes.length)
    for(const q of nodes){assert.ok(s.world.clear(a,q,.349));a=q}
  }
})
