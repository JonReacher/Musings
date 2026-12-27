import {test} from 'node:test'
import assert from 'node:assert/strict'
import {defaults} from '../src/metrics.js'
import {camera,home,route,dot} from '../src/math.js'
import {makeScene,scenes} from '../src/landscape.js'
import {pack} from '../src/geometry.js'

test('3D camera is orthonormal and the flight returns to the start at any frame rate',()=>{
  for(let i=0;i<=100;i++){
    const t=i/100,p=route(t)
    const {forward,right,up}=camera(p,960,500)
    for(const a of [forward,right,up])assert.ok(Math.abs(dot(a,a)-1)<1e-8)
    for(const [a,b] of [[forward,right],[up,right],[up,forward]])assert.ok(Math.abs(dot(a,b))<1e-8)
    assert.ok(p.radius>20&&p.radius<68)
    assert.deepEqual(route(t),route(i*2/200))
  }
  for(const k of Object.keys(home())){
    assert.ok(Math.abs(route(0)[k]-home()[k])<1e-9)
    assert.ok(Math.abs(route(1)[k]-home()[k])<1e-9)
  }
})
test('colour is packed as four RGBA bytes with clamping',()=>{
  const data=new Uint32Array([pack([324,-12,26.9])])
  assert.deepEqual([...new Uint8Array(data.buffer)],[255,0,26,255])
})
const bytes=mesh=>Buffer.from(mesh.data.buffer,0,mesh.length*4)
function valid(mesh){
  assert.ok(mesh.count>0)
  for(let j=0;j<mesh.length;j+=10){
    for(let k=0;k<9;k++)assert.ok(Number.isFinite(mesh.data[j+k]))
    assert.equal(mesh.words[j+9]>>>24,255)
  }
}
for(const scene of scenes){
  test(scene.title+' is finite, repeatable and animated',()=>{
    const options={...defaults(),scene:scene.id,time:scene.light}
    const a=makeScene(options),b=makeScene(options)
    a.update(1)
    b.update(1)
    valid(a.mesh)
    valid(a.moving)
    assert.ok(bytes(a.mesh).equals(bytes(b.mesh)))
    assert.ok(bytes(a.moving).equals(bytes(b.moving)))
    a.update(2)
    assert.ok(!bytes(a.moving).equals(bytes(b.moving)))
    a.update(1)
    assert.ok(bytes(a.moving).equals(bytes(b.moving)))
  })
}
test('quality and tree density control real geometry, fog only changes shading',()=>{
  const make=patch=>makeScene({...defaults(),...patch}).mesh
  const counts=['low','medium','native','high','enhanced'].map(quality=>make({quality}).count)
  for(let i=1;i<counts.length;i++)assert.ok(counts[i]>counts[i-1])
  assert.ok(make({trees:0}).count<counts[2])
  assert.ok(make({trees:100}).count>counts[2])
  const a=make({fog:0}),b=make({fog:100})
  assert.equal(a.count,b.count)
  assert.ok(!bytes(a).equals(bytes(b)))
  for(let j=0;j<a.length;j+=10)for(let k=0;k<9;k++)assert.equal(a.data[j+k],b.data[j+k])
})
