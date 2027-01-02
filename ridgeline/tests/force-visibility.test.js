import test from 'node:test'
import assert from 'node:assert/strict'
import ashbrook from '../../ghost-studio/examples/forces/ashbrook.json' with {type:'json'}
import {bearing,eye,point,pos,rng} from '../src/world.js'
import {Mission} from '../src/sim.js'
import {exposed} from '../src/forces/access.js'
import slate from '../../ghost-studio/examples/forces/slate-junction.json' with {type:'json'}
import {supportProblem} from '../src/forces/deployment.js'
import {advanceMotor} from '../src/inferno/motor.js'
import {surfaceTrace} from '../src/collision.js'

// Independent, off-grid samples at the actual heights of feet, torso and
// head. This deliberately uses the unpadded collision surfaces, including
// small props that the admission screen refuses to use as concealment.
function visiblePixel(world,p,q){
  const from=pos(p.x+(p.leanX||0),p.z+(p.leanZ||0))
  const y=world.height(p.x,p.z)+eye(p),base=world.height(q.x,q.z)
  for(const x of [0,-.288,-.223,-.175,-.086,-.043,.032,.086,.144,.216,.272]){
    const to=point(q,bearing(p,q)+Math.PI/2,x)
    for(const h of [.08,.23,.36,.45,.63,.85,.96,1.11,1.22,1.36,1.47,1.55,1.68,1.74,1.82])
      if(surfaceTrace(world,from,to,y,base+h,true)>1)return true
  }
  return false
}

test('gaps between cover edges cannot conceal a shoulder from either commander',()=>{
  const sim=new Mission(ashbrook,{coop:true}),[a,b]=sim.players
  sim.world.prepareSurfaces()
  for(const [observer,q] of [
    [pos(-181.361,74.352),pos(-203.5,84.44)],
    [pos(-113.765,18.943),pos(-139.08,29.51)],
    [pos(-158.585,21.643),pos(-137.52,29.51)]
  ]){
    Object.assign(b,observer)
    assert(visiblePixel(sim.world,b,q))
    assert(exposed(sim,q,6,'infantry'))
    Object.assign(a,observer)
    b.dead=true
    assert(exposed(sim,q,6,'infantry'))
    b.dead=false
  }
})

test('sampled entrances retain both concealed and exposed approaches on the mixed map',()=>{
  const sim=new Mission(ashbrook),w=sim.world,p=sim.players[0]
  const bays=sim.forces.locals.flatMap(g=>g.sources.flatMap(s=>s.points)),random=rng(16)
  w.prepareSurfaces()
  let hidden=0,seen=0
  for(let i=0;i<960;i++){
    const q=bays[Math.floor(random()*bays.length)]
    Object.assign(p,point(q,random()*Math.PI*2,6+random()*32))
    if(w.blocked(p.x,p.z,.38))continue
    p.crouch=i%3===1
    p.leanX=i%4===3?.27:0
    if(exposed(sim,q,6,'infantry')){seen++;continue}
    hidden++
    assert(!visiblePixel(w,p,q),'Exposed bay '+JSON.stringify(q)+' on sample '+i)
  }
  assert(hidden>100&&seen>100)
})

// From here, the hills obscure the hulls but leave the top of each
// antenna visible through binoculars. The points come from the rendered
// turret meshes at each sloped entry, independent of the admission test.
test('a visible antenna delays support and the next screened attempt costs one credit',()=>{
  for(const [index,obs,tip,safe] of [
    [0,pos(29.15334,170.70006),{x:-46.44968,z:144.75259,y:15.83901},pos(78.36684,65.11222)],
    [1,pos(-54.36248,-85.82875),{x:46.64767,z:-135.42087,y:15.85516},pos(-92.05354,-169.81534)]
  ]){
    const sim=new Mission(slate,{coop:true}),w=sim.world,v=sim.battlefield.vehicles[index]
    const p=sim.players[index]
    sim.players[1-index].dead=true
    Object.assign(p,obs)
    w.prepareSurfaces()
    const y=w.height(p.x,p.z)+eye(p)
    assert(surfaceTrace(w,p,v.from,y,v.y+2,true)<=1)
    assert(surfaceTrace(w,p,tip,y,tip.y,true)>1)
    sim.battlefield.hitVehicle(v,2)
    sim.time=v.ready
    const before=v.pool.replacements
    assert.equal(supportProblem(sim,v,1),'observable')
    advanceMotor(sim,1/30)
    assert.equal(v.hp,0)
    assert.equal(v.pool.replacements,before)
    Object.assign(p,safe)
    sim.time=v.ready
    advanceMotor(sim,1/30)
    assert.equal(v.hp,2)
    assert.equal(v.pool.replacements,before-1)
    advanceMotor(sim,1/30)
    assert.equal(v.pool.replacements,before-1)
  }
})
