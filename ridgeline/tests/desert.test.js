import assert from 'node:assert/strict'
import test from 'node:test'
import {blades,cardon,sandstone} from '../src/desert.js'

test('Desert profiles wrap without a lighting seam or a break in the spine rows',()=>{
  const stem=cardon(8,[[0,0,1.3,.15,.8],[.3,.2,.6,.14,1],[.4,.6,0,.13,1],[.4,.75,0,0,1]])
  for(const g of [stem,...Array.from({length:24},(_,i)=>sandstone(i))]){
    const {position,normal,uv,shade}=g.attributes
    assert.equal(new Set(g.index.array).size,position.count)
    let first=0
    for(let i=0;i<position.count;i++){
      const length=Math.hypot(normal.getX(i),normal.getY(i),normal.getZ(i))
      assert(Math.abs(length-1)<1e-5)
      if(uv.getX(i)===0)first=i
      if(uv.getX(i)!==(g===stem?8:1))continue
      assert.equal(uv.getY(i),uv.getY(first))
      assert.equal(shade.getX(i),shade.getX(first))
      for(const a of [position,normal])assert.deepEqual(a.array.slice(i*3,i*3+3),a.array.slice(first*3,first*3+3))
    }
  }
})

test('Agave leaves have matching front and back faces with opposing normals',()=>{
  for(const g of blades){
    const {position,normal}=g.attributes,n=position.count/2
    assert.deepEqual(position.array.slice(0,3*n),position.array.slice(3*n))
    for(let i=0;i<3*n;i++)assert(Math.abs(normal.array[i]+normal.array[i+3*n])<1e-5)
  }
})
