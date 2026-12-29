import assert from 'node:assert/strict'
import test from 'node:test'
import {PerspectiveCamera} from 'three'
import {Plumes} from '../src/environment-plumes.js'
import {smokeCenter} from '../src/environment-smoke.js'
import {THERMAL} from '../src/vision.js'
import {budgets} from '../src/effect-catalog.js'

const site=(kind,props)=>({kind,seed:8307,x:0,y:0,z:-24,age:8,duration:30,scale:1,radius:3,...props})
function fixture(){
  const camera=new PerspectiveCamera(65,16/9,.055,420)
  camera.position.y=1.62;camera.updateMatrixWorld()
  let particles
  const view={camera,sim:{wind:{x:0,z:0},random:()=>assert.fail('simulation RNG')},
    settings:{combatEffects:1},effects:{puff(...args){particles.push(args)}}}
  const plumes=new Plumes(view)
  return {view,plumes,draw(...sites){
    particles=[]
    plumes.draw(sites)
    assert(particles.every(row=>row.every(Number.isFinite)&&row[3]>0&&row[5]>=0&&row[5]<=1))
    assert.equal(particles.length,plumes.count)
    return particles
  }}
}

test('rolling columns have repeatable motion, a hot base, transported soot and rising embers',()=>{
  const {draw,view}=fixture()
  for(const kind of ['structure','wreck']){
    const fire=site(kind,{normal:[0,0,1]})
    const a=draw(fire)
    assert.deepEqual(draw(fire),a)
    assert.notDeepEqual(draw({...fire,age:8.23}),a)
    assert.notDeepEqual(draw({...fire,seed:33}),a)
    assert(a.some(([,y,,r,c])=>r<.1&&y>1&&c>=0xff0000))
    assert(a.some(([,y,,r,c])=>r>.2&&y<2&&c>=0xff0000))
    const center=wind=>{
      view.sim.wind={x:wind,z:0}
      const smoke=draw(fire).filter(([,y,,,c])=>y>4&&c<0x600000)
      assert(smoke.length>=3)
      return smoke.reduce((sum,[x])=>sum+x,0)/smoke.length
    }
    assert(center(6)>center(-6)+3)
    view.sim.wind={x:0,z:0}
    assert(draw({...fire,age:.2}).every(([,y,,,c])=>c>0xff0000||y<4))
    assert(draw({...fire,z:-160}).length<a.length)
    assert.equal(draw({...fire,age:30}).length,0)
    assert.equal(draw({...fire,z:30}).length,0)
    assert.equal(draw({...fire,x:-500}).length,0)
  }
})

test('sight smoke follows the simulation through wind, comfort settings, sensors and fade',()=>{
  const {draw,view}=fixture(),screen=site('smoke')
  view.sim.wind={x:4,z:-5}
  const {x,y,z}=smokeCenter(screen,view.sim.wind)
  const particles=draw(screen)
  assert(particles.length>=8)
  for(const [index,c] of [x,y,z].entries())assert(Math.abs(particles[0][index]-c)<1e-5)
  view.settings.combatEffects=0
  assert.deepEqual(draw(site('structure'),site('dust'),site('wreck'),screen),particles)
  assert(draw({...screen,age:29})[0][5]<particles[0][5]/3)
  view.vision=THERMAL
  assert(draw(screen)[0][5]<particles[0][5]*.5)
  assert.equal(draw({...screen,age:30}).length,0)
})

test('drifting dust rides the wind and thins as the ground settles',()=>{
  const {draw,view}=fixture(),dust=site('dust',{age:2,duration:5})
  view.sim.wind={x:5,z:0}
  const cloud=draw(dust)
  assert(cloud.length>=5)
  view.sim.wind.x=-5
  assert(draw(dust)[0][0]<cloud[0][0]-3)
  assert(draw({...dust,age:4.8})[0][5]<cloud[0][5]*.3)
  view.vision=THERMAL
  assert.equal(draw(dust).length,0)
})

test('pooled selection prioritizes smoke without sorting the scene or exceeding fill and sprite budgets',()=>{
  const {draw,view,plumes}=fixture()
  const many=Array.from({length:120},(_,i)=>site('structure',{x:i%8-4,z:-26-i*.6,seed:i+1}))
  const smoke=site('smoke',{z:-113})
  const sites=[...many,smoke],before=JSON.stringify(sites)
  const pool=plumes.particles
  const crowded=draw(...sites)
  assert(crowded.some(row=>row[4]===0x73716f))
  assert(crowded.length<=budgets.plumes&&crowded.length>100)
  assert.equal(before,JSON.stringify(sites))
  assert.deepEqual(draw(...sites),crowded)
  const near=draw(...many.map(p=>({...p,z:-3})))
  const fill=near.reduce((sum,[,,z,r])=>sum+Math.min(.72,-r*view.camera.projectionMatrix.elements[5]/z)**2/view.camera.aspect,0)
  assert(fill>0&&fill<=3.0001)
  assert.equal(draw().length,0)
  assert.equal(plumes.particles,pool)
})

test('a close smoke screen leaves both adjacent columns connected to their ignition points',()=>{
  const {draw,view}=fixture()
  view.sim.wind={x:2,z:0}
  view.camera.fov=53
  view.camera.updateProjectionMatrix()
  view.camera.position.set(0,2,0)
  view.camera.lookAt(0,4,-18)
  view.camera.updateMatrixWorld()
  const smoke=site('smoke',{x:7,z:-14,seed:2,age:6.1})
  const wreck=site('wreck',{z:-18,seed:9,age:6.1})
  const wall=site('structure',{x:-8,z:-16,seed:8,age:6.1})
  const scene=draw(smoke,wreck,wall)
  for(const center of [0,-8]){
    const lower=scene.filter(([x,y,,r,c])=>Math.abs(x-center)<2&&c<0x800000&&y<5&&r>1)
    assert(lower.length>=2)
  }
})
