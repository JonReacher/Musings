import test from 'node:test'
import assert from 'node:assert/strict'
import {tuftData} from '../src/undergrowth.js'

test('sloped, crossed grass cards share clipping distances while preserving individual light',()=>{
  const positions=[],lights=[]
  for(const [x,z,h] of [[-79.99,79.99,.68],[6.15,-21.54,.135]]){
    for(const [a,b,rise,l] of [[.6,.3,.12,1.126],[-.3,.6,-.16,.87]]){
      const bottom=5-rise,top=5+rise
      positions.push(x-a,bottom,z-b,x+a,top,z+b,x+a,top+h,z+b,x-a,bottom+h,z-b)
      lights.push(l*.62,l*.62,l,l)
    }
  }
  const packed=tuftData(positions,lights)
  assert.equal(packed.byteLength,lights.length*8)
  for(let i=0;i<lights.length;i++){
    const [x,z,h]=i<8?[-79.99,79.99,.68]:[6.15,-21.54,.135]
    assert.deepEqual([...packed.subarray(4*i,4*i+3)],[Math.round(x*256),Math.round(z*256),Math.round(h*16384)])
    assert(Math.abs(packed[4*i+3]/16384-lights[i])<=.5/16384)
  }
})
