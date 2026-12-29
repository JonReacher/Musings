import test from 'node:test'
import assert from 'node:assert/strict'
import {Matrix4} from 'three'
import {Batch} from '../src/mesh.js'
import {NightLights} from '../src/night.js'
import {sampleLight,lampGlare,flashlight} from '../src/moonlight.js'
import {Mission} from '../src/sim.js'
import {defaultMap} from '../src/world.js'
import {practiceMap} from '../src/practice.js'
import {darkGain,nightGain,Sensor,NIGHT} from '../src/vision.js'

const batch={location:new Matrix4()}
const ground={height:()=>0,solids:[]}
const red=c=>c&255,green=c=>c>>8&255,blue=c=>c>>16&255

test('night is a deployment option, independent of saved maps and seeded simulation',()=>{
  const map=practiceMap(defaultMap()),before=JSON.stringify(map)
  const day=new Mission(map),night=new Mission(map,{night:true})
  assert.equal(day.night,false)
  assert.equal(night.night,true)
  assert.equal(JSON.stringify(map),before)
  assert.deepEqual(night.guards.map(g=>[g.x,g.z,g.yaw]),day.guards.map(g=>[g.x,g.z,g.yaw]))
  assert.equal(night.random(),day.random())
})

test('road lamps follow sites and bends anywhere on the map, with a gap at junctions',()=>{
  const field=new NightLights([{k:'cabin',x:68,z:74},{k:'fir',x:7,z:0}])
  const b=new Batch()
  b.use=()=>b
  field.street(b,{x:65,z:63},1)
  field.street(b,{x:68,z:65},1)
  assert.equal(field.lights.length,1)
  field.street(b,{x:0,z:0},1,{x:0,z:-9},{x:2,z:10})
  assert.equal(field.lights.length,1)
  field.street(b,{x:0,z:0},1,{x:0,z:-9},{x:9,z:0})
  assert.equal(field.lights.length,2)
})

test('street light decays across the road, reaches eye level and falls off above its shade',()=>{
  const field=new NightLights()
  field.add(batch,'road',1,4.54,2)
  field.bake(ground)
  const near=sampleLight(field,1,0,2)
  assert(red(near)>65&&red(near)>green(near)&&green(near)>blue(near))
  assert(red(near)>red(sampleLight(field,6,0,2)))
  assert(red(sampleLight(field,1,1.6,2))>red(near))
  assert(red(sampleLight(field,1,6,2))<red(near)*.4)
  assert.equal(sampleLight(field,15,0,2),0)
  assert.equal(sampleLight(field,1,10,2),0)
})

test('a doorway passes light while either side of its wall blocks it',()=>{
  const field=new NightLights()
  field.add(batch,'pendant',0,2.7,0)
  const wall={k:'casa',top:1.6,bottom:1.93,y:0,h:4}
  field.bake({...ground,solids:[{...wall,left:-6,right:-.6},{...wall,left:.6,right:6}]})
  assert(red(sampleLight(field,0,0,3.2))>20)
  for(const x of [-2,2])assert.equal(sampleLight(field,x,0,3.2),0)
  assert(red(sampleLight(field,1.25,1.5,1.6))>25)
})

test('cached wall intervals match independent rays through all five lamp and fire heights',()=>{
  const light={x:0,y:1.5,z:0,radius:6.6,power:28,r:1,g:.6,b:.3}
  const solids=[
    {left:-.33,right:0,top:.825,bottom:.9,y:-.25,h:1.2},
    {left:-2.5,right:2.3,top:-1.2,bottom:-.99,y:1.4,h:1.8},
    {left:.99,right:1.15,top:-2,bottom:1.6,y:0,h:1.7},
    {left:-1.3,right:-1.1,top:-2,bottom:1.6,y:.6,h:4}
  ]
  const height=(x,z)=>Math.round((x*.11+z*.06)*2)*.5
  // Clip all three coordinates separately, including grazing rays and
  // the allowance for a texel landing just inside a receiving facade.
  function blocked(x,y,z,cell){
    const end=1-(.14+cell*.44)/Math.sqrt(x*x+y*y+z*z+.001)
    return solids.some(s=>{
      let lo=.001,hi=end
      for(const [near,far,d] of [[s.left,s.right,x],[s.top,s.bottom,z],[s.y-light.y-.24,s.y+s.h-light.y,y]]){
        const k=1/(d||1e-7)
        lo=Math.max(lo,Math.min(near*k,far*k))
        hi=Math.min(hi,Math.max(near*k,far*k))
      }
      return lo<hi
    })
  }
  for(const step of [1.5,2.25]){
    const clear=new NightLights(),shadow=new NightLights()
    for(const field of [clear,shadow]){
      field.lights.push(light)
      field.bake({height,solids:field===clear?[]:solids,terrain:{generated:step>2}},step)
    }
    const {w,h,cell,x0,z0,floorOrigin,floorUnit}=clear
    const expected=clear.texels.slice()
    for(let i=0;i<w*h;i++){
      const x=x0+i%w*cell,z=z0+Math.floor(i/w)*cell
      const ground=floorOrigin+(expected[i]>>>24)*floorUnit
      for(let j=0;j<5;j++){
        const k=i+j*w*h
        if((expected[k]&0xffffff)&&blocked(x,ground+j*step-light.y,z,cell))expected[k]&=0xff000000
      }
    }
    assert.notDeepEqual(clear.texels,expected)
    assert.deepEqual(shadow.texels,expected)
    clear.texture.dispose()
    shadow.texture.dispose()
  }
})

test('a floodlamp follows a rotated checkpoint and its ground elevation',()=>{
  const field=new NightLights()
  const location=new Matrix4().makeRotationY(Math.PI/2).setPosition(-21,-32,4)
  field.add({location},'flood',1,3.24,0,0,1)
  assert.deepEqual([field.lights[0].x,field.lights[0].z],[-21,3])
  field.bake({height:()=>-32,solids:[]})
  const front=sampleLight(field,-17,-32,3),back=sampleLight(field,-25,-32,3)
  assert(blue(front)>red(front)&&blue(front)>8*blue(back))
})

test('an empty custom mission needs no artificial source and bounds large maps',()=>{
  const field=new NightLights()
  field.bake(ground)
  assert.equal(sampleLight(field,0,0,0),0)
  const large=new NightLights()
  for(const x of [-335,335])for(const z of [-335,335])large.add(batch,'road',x,4.54,z)
  large.bake(ground)
  assert(large.w<=2048&&large.h<=2048&&large.data.byteLength<22e6)
  assert(red(sampleLight(large,-335,0,335))>65)
})

test('night lights reach the minimum and maximum grades across a 2 km Studio map',()=>{
  const field=new NightLights()
  const terrain={generated:true,height:x=>x<0?-50:70}
  for(const x of [-990,990])field.add(batch,'road',x,terrain.height(x)+4.54,x)
  field.bake({...ground,terrain,height:terrain.height})
  assert(field.w<=2048&&field.h<=2048&&field.data.byteLength<22e6)
  for(const x of [-990,990]){
    assert(red(sampleLight(field,x,terrain.height(x),x))>60)
    assert.equal(sampleLight(field,x,terrain.height(x)+9,x),0)
  }
})

test('the glare of an occluded lamp disappears behind world or hand depth',()=>{
  const field=new NightLights()
  field.add(batch,'lantern',0,0,-8)
  const camera={matrixWorldInverse:new Matrix4(),projectionMatrix:new Matrix4()}
  const rgb=new Uint32Array(101*101),depth=new Float32Array(rgb.length)
  const frame={w:101,h:101,cx:50.5,cy:50.5,depth,rgb}
  for(const q of [1/5,64,256]){
    depth.fill(q);lampGlare(frame,camera,field)
    assert(!rgb.some(Boolean))
  }
  depth.fill(1/7.93);lampGlare(frame,camera,field)
  assert(red(rgb[5100])>60&&red(rgb[5100])>red(rgb[5104]))
})

test('a rail light has a hot centre, a tapering beam and a limited throw',()=>{
  assert(red(flashlight(0,0,0,3))>red(flashlight(0,0,0,8)))
  assert(red(flashlight(0,0,0,8))>red(flashlight(0,.18,0,8)))
  assert.equal(flashlight(0x324113,.41,0,5),0x324113)
  assert.equal(flashlight(0x123456,0,0,23),0x123456)
})

test('after-dark gain recovers shadows while preserving lamp detail',()=>{
  assert.equal(nightGain({},true),darkGain)
  const sensor=new Sensor(81,81)
  const level=(v,gain)=>{
    const rgb=new Uint32Array(81*81).fill(0xff000000+v*0x010101)
    sensor.apply(rgb,NIGHT,0,gain)
    return green(rgb[3280])
  }
  assert(level(16,darkGain)>level(16,1)*2.5)
  assert(level(100,darkGain)<level(215,darkGain))
})
