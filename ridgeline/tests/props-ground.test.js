import test from 'node:test'
import assert from 'node:assert/strict'
import {World,alpine,item,pos,rng} from '../src/world.js'
import {Batch} from '../src/mesh.js'
import {populate} from '../src/scenery.js'

// A bank rising half a metre per metre along Z. All horizontal shots clear
// the terrain, so a hit near the downhill foot must be the actual model.
function bank(k,r=1,s=1){
  return new World({version:1,seed:8,terrain:{...alpine,height:(x,z)=>z/2},items:[item(k,0,0,r,s)]})
}
function blocked(w,z,h){
  const y=z/2+h
  return w.trace(pos(-6,z),pos(6,z),y,y)<1
}
function top(w,x,z){
  const p=pos(x,z)
  return 10-20*w.trace(p,p,10,-10)
}

test('Stepped masonry covers the downhill foot and remains above grade uphill',()=>{
  for(const k of ['wall','adobe'])for(const r of [1,3])for(const s of [.5,2]){
    const w=bank(k,r,s),h=k==='wall'?1.506:2.63
    for(let i=-3;i<=3;i++){
      const z=i*s*(k==='wall'?.862:1)
      assert(blocked(w,z,.04*s),k+' foot at '+z)
      assert(Math.abs(top(w,0,z)-z/2-h*s)<.18*s,k+' coping at '+z)
    }
  }
})

test('Posts stay vertical, rails climb between them, and vaults use local cover height',()=>{
  for(const r of [1,3]){
    const w=bank('fence',r)
    for(const z of [-3,-1.5,0,1.5,3]){
      assert(blocked(w,z,.05))
      assert(Math.abs(top(w,0,z)-z/2-1.21)<1e-5)
    }
    for(const z of [-2.25,-.75,.75,2.25]){
      assert(blocked(w,z,.88))
      assert(!blocked(w,z,.68))
      assert(Math.abs(top(w,r===1?.08:-.08,z)-z/2-.9825)<1e-5)
      assert(Math.abs(w.vaultPath(pos(-1,z),Math.PI/2).lift-1.27)<1e-5)
    }
    const stone=bank('wall',r)
    for(const z of [-2.586,2.586]){
      const path=stone.vaultPath(pos(-1,z),Math.PI/2)
      assert(Math.abs(path.lift-.2+z/2-top(stone,0,z))<.01)
    }
  }
})

test('Village plinths stay upright with solid bases below the lowest contact',()=>{
  for(const k of ['fountain','mast','kiln','kiosk']){
    const w=bank(k,3,1.6),o=w.solids[0]
    assert(Math.abs(o.y-o.d/4)<1e-5)
    for(const z of [-.43*o.d,0,.43*o.d])assert(blocked(w,z,.05),k+' at '+z)
  }
})

test('Loose boulder fragments sit on the local bank even on a scaled, rotated outcrop',()=>{
  const w=bank('rock',3,2),batch=new Batch()
  batch.use=()=>batch
  let count=0
  batch.oval=(x,y,z,sx,sy)=>{
    const ground=w.meshGround(2*z,-2*x)
    assert(2*(y-sy)<ground&&2*(y+sy)>ground)
    count++
  }
  populate(w.map,rng(w.map.seed),()=>batch)
  assert.equal(count,6)
})
