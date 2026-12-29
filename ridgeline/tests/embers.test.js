import assert from 'node:assert/strict'
import test from 'node:test'
import {PerspectiveCamera} from 'three'
import {STREAK,particleLimit} from '../src/embers.js'
import {createFire,fuelHeight} from '../src/fire.js'
import {cameraAir} from '../src/atmosphere.js'
import {fireParticles} from '../src/fire-raster.js'
import {NIGHT,THERMAL} from '../src/vision.js'
import {item,World} from '../src/world.js'
import {planInteriors} from '../src/rooms.js'
import {theaterDefaults} from '../src/theater.js'

const town={...theaterDefaults,region:'europe',roads:'broken'}
const site=item('blaze',0,0,0,1.42)
const level=(items,detail='high')=>{
  const map={items,roads:[],seed:120,version:4,theater:{...town,detail}}
  planInteriors(map)
  const world=new World(map)
  return {map,world,night:true}
}

const cam=new PerspectiveCamera(69,16/9,.09,420)
cam.position.set(0,1.61,11)
cam.rotation.x=.32
cam.updateMatrixWorld()
function sparks(fire,t,wind,vision=0,h=540){
  fire.prepare(cam,h*16/9,h,t,null,vision,wind)
  assert(fire.count*12<=fire.particles.length)
  const out=[]
  for(let i=0;i<fire.count*12;i+=12){
    const p=fire.particles.subarray(i,i+12)
    assert(p.every(Number.isFinite))
    if(p[5]!==STREAK)continue
    assert(Math.hypot(p[2],p[3])<=h*.0491)
    assert(p[4]>0&&p[6]>0&&p[7]>1&&p[11]>0)
    out.push([...p])
  }
  return out
}

test('wind moves hot fragments in the street, with independent cooling, density and repeatable time',()=>{
  const basic=createFire(level([site],'basic')),high=createFire(level([site]))
  const left={x:-4,z:0},right={x:4,z:0}
  const f=sparks(high,3.48,left),b=sparks(basic,3.48,left)
  assert(b.length>3&&f.length>b.length*1.6)
  assert(f.some(p=>Math.abs(p[2])>3&&Math.abs(p[3])>1))
  assert(f.some(p=>p[0]<360)&&f.some(p=>p[0]>440))
  assert(f.every(p=>p[8]>p[9]&&p[9]>p[10]))
  assert(Math.max(...f.map(p=>p[10]))>Math.min(...f.map(p=>p[10]))*1.4)
  const meanDx=a=>a.reduce((sum,p)=>sum+p[2],0)/a.length
  assert(meanDx(f)<-1&&meanDx(sparks(high,3.48,right))>1)
  assert.notDeepEqual(f,sparks(high,3.61,left))
  assert.deepEqual(f,sparks(high,3.48,left))
  assert.deepEqual(sparks(high,3.48,right,THERMAL),[])
  const green=sparks(high,3.48,left,NIGHT)
  assert.equal(green.length,f.length)
  assert(green.every(p=>p[9]>p[8]&&p[9]>p[10]))
  assert.equal(high.particles.length,particleLimit(true)*12)
  assert.equal(basic.particles.length,particleLimit(false)*12)
  for(const fire of [basic,high]){
    const buffer=fire.particles
    for(let i=0;i<120;i++)sparks(fire,i*.061,{x:9*Math.sin(i),z:6*Math.cos(i)},0,i%2?270:1080)
    assert.equal(fire.particles,buffer)
    fire.dispose()
  }
})

test('a hot head, tapered tail and sensor aperture all respect foreground depth',()=>{
  const w=57,h=35,n=w*h,base=0xff020609,rgb=new Uint32Array(n).fill(base),depth=new Float32Array(n)
  const particles=Float32Array.of(28.5,17.5,28,-14,.25,STREAK,.68,2.9,1,.53,.08,30)
  const left=24*w+14,right=10*w+42,mid=17*w+28
  fireParticles({w,h,rgb,depth},{particles,count:1})
  assert((rgb[left]&255)>9&&(rgb[left]&255)<(rgb[mid]&255))
  assert((rgb[mid]&255)<(rgb[right]&255))
  assert.equal(rgb[19*w+31],base)
  const aperture=new Uint8Array(n).fill(255)
  aperture[right]=0
  rgb.fill(base);depth[left]=64;depth[mid]=.25
  const before=depth.slice()
  fireParticles({w,h,rgb,depth,vision:NIGHT,sensor:{aperture}},{particles,count:1})
  for(const i of [left,mid,right])assert.equal(rgb[i],base)
  assert.notEqual(rgb[16*w+30],base)
  assert.deepEqual(depth,before)
})

test('two sources in one damaged house share surviving sills through rotation and scale',()=>{
  for(const detail of ['basic','high'])for(const k of ['shopHit','terraceHit']){
    for(let r=0;r<4;r++)for(const s of [.5,1,2]){
      const x=-Math.sin(r*Math.PI/2),z=Math.cos(r*Math.PI/2)
      const house=item(k,0,0,r,s),fuel=item('blaze',x*3.6*s,z*3.6*s,r,1.55)
      const sim=level([house,fuel,{...fuel}],detail)
      const json=JSON.stringify(sim.map),fire=createFire(sim)
      assert.equal(fire.burning.size,2)
      assert.equal(fire.field.lights.length,4)
      assert.equal(fire.sites.flatMap(a=>a.sills??[]).length,2)
      for(const a of fire.sites[0].sills){
        assert(Math.abs(x*a.x+z*a.z-4.335*s)<1e-6)
        assert(house.plan.faces[0].sashes.includes(a.pane))
        assert(a.y>sim.world.meshGround(0,0)+2)
      }
      sparks(fire,1.75,null)
      assert.equal(JSON.stringify(sim.map),json)
      fire.dispose()
    }
  }
  for(const k of ['shop','shopRuin','warehouseHit']){
    const f=createFire(level([item(k,0,0),site]))
    assert.equal(f.burning.size,0)
    f.dispose()
  }
})

test('backlit smoke needs an active burning European skyline and respects the environment controls',()=>{
  const sky={...town,skyline:true},clear={...sky,fire:'off'}
  assert.equal(cameraAir({},true,clear),null)
  assert.equal(cameraAir({},true,town),null)
  assert.equal(cameraAir({},true,{...sky,region:'snow'}),null)
  const haze=cameraAir({exposure:104},true,sky)
  assert.equal(haze.gain,1.04)
  assert(haze.density>0&&haze.color[0]>haze.color[2])
  const fog=cameraAir({visibility:82},true,sky)
  assert(fog.density>haze.density&&fog.color[0]<haze.color[0])
  assert.equal(fog.density,cameraAir({visibility:82},true).density)
  assert.equal(fog.fog,fog.density)
  assert.equal(cameraAir({sky:'desert'},false,sky),null)
  assert.deepEqual(cameraAir({visibility:270},false,sky),cameraAir({visibility:270},false))
})


test('fire follows an abandoned car bonnet on slopes without moving other sites',()=>{
  for(const s of [.5,.96,2])for(const r of [0,1,2,3]){
    const car=item('wreck',5,-3,r,s)
    const terrain={height:(x,z)=>x*.17-z*.11,bound:80}
    const map={items:[car],roads:[],seed:120,version:4,theater:{...town,fire:'always'},terrain}
    const world=new World(map),e=world.solids[0].matrix.elements
    for(const [a,b] of [[.05,1.36],[-.31,1.12]]){
      const h=.917,x=car.x+e[0]*a+e[4]*h+e[8]*b,z=car.z+e[2]*a+e[6]*h+e[10]*b
      const y=e[13]+e[1]*a+e[5]*h+e[9]*b
      assert.ok(Math.abs(fuelHeight(world,x,z)-y)<1e-6)
      map.items.push(item('blaze',x,z))
      const fire=createFire({world,map,night:false})
      assert.ok(Math.abs(fire.sites.at(-1).y-y)<1e-6)
      fire.dispose()
    }
    for(const [x,z] of [[car.x,car.z],[1,6],[7,16]]){
      assert.equal(fuelHeight(world,x,z),world.meshGround(x,z))
    }
  }
})
