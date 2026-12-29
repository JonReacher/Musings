import test from 'node:test'
import assert from 'node:assert/strict'
import {Batch} from '../src/mesh.js'
import {populate} from '../src/scenery.js'
import {World,item,rng,size} from '../src/world.js'
import {regionalTypes,streetTypes,theaterDefaults,passable} from '../src/theater.js'
import {NightLights} from '../src/night.js'
import {placement} from '../src/grounding.js'

class Sample extends Batch{
  use(){return this}
  fine(){return this}
  solid(...args){this.box(...args)}
}
const props={...streetTypes,...regionalTypes}
const terrain={height:(x,z)=>x*.14-z*.065,bound:80}
const mission=(o,detail)=>({version:4,items:[o],seed:447,roads:[],terrain,
  theater:{...theaterDefaults,region:'snow',detail}})

test('both detail settings build complete street and regional geometry at the supported scales and rotations',()=>{
  for(const k of Object.keys(props))for(const r of [0,1,2,3])for(const s of [.5,1,2]){
    const o=item(k,21.73,-12.4,r,s),shape=size(o)
    let basic=0
    for(const detail of ['basic','high']){
      const map=mission(o,detail),b=new Sample(),random=rng(map.seed)
      b.night=new NightLights()
      populate(map,random,()=>b)
      assert.equal(random(),rng(map.seed)(),k)
      const n=b.positions.length
      assert.ok(n>0&&b.indices.length%3===0&&b.indices.every(i=>i<n/3&&i>=0),k)
      assert.ok(n===b.colors.length&&n===b.normals.length,k)
      assert.ok(b.positions.every(Number.isFinite)&&b.normals.every(Number.isFinite)&&b.colors.every(Number.isFinite),k)
      if(detail==='basic')basic=b.indices.length
      else assert.ok(b.indices.length>basic,k+' has no High details')
      assert.equal(b.night.lights.length,k==='lampPost'?1:0,k)
      const world=new World(map)
      assert.equal(world.blocked(o.x,o.z),!passable(k),k)
      assert.equal(shape.w,props[k][r%2?2:1]*s)
      const fit=placement(o,world.meshGround)
      if(fit.matrix)assert.ok(fit.matrix.elements.every(Number.isFinite),k)
    }
  }
})

test('terrain and concealment props pass sight while the trunk, wall and tank stop a chest-height round',()=>{
  for(const k of ['oak','poplar','sandbags','cargo','tank','gabion','blaze','crater','redoubt','reeds','banana','hedge']){
    const map=mission(item(k,0,0),'high')
    const w=new World({...map,terrain:{height:()=>0,bound:80}})
    w.prepareSurfaces()
    const t=w.trace({x:0,z:-9},{x:0,z:9},.82,.82)
    assert.equal(t<=1,!passable(k),k)
  }
})
