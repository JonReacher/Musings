import test from 'node:test'
import assert from 'node:assert/strict'
import {operatorRanges,operatorLevel} from '../src/operator-detail.js'

test('operator detail tracks sight magnification and resolution without flapping between levels',()=>{
  const ranges=operatorRanges(540,67,true,'medium',{})
  assert.deepEqual(operatorRanges(1080,67,false,'high',{}),operatorRanges(1080,67,false,'enhanced',{}))
  const {near,mid}=ranges
  assert(near>0&&mid>near)
  for(const [boundary,inside] of [[near,0],[mid,1]]){
    assert.equal(operatorLevel(boundary*.99,-1,ranges),inside)
    assert.equal(operatorLevel(boundary*1.01,-1,ranges),inside+1)
    assert.equal(operatorLevel(boundary*1.10,inside,ranges),inside)
    assert.equal(operatorLevel(boundary*.96,inside+1,ranges),inside+1)
    assert.equal(operatorLevel(boundary*1.2,inside,ranges),inside+1)
    assert.equal(operatorLevel(boundary*.8,inside+1,ranges),inside)
  }
  assert.equal(operatorRanges(1080,67,true,'medium',{}).near,near*4)
  assert(operatorRanges(540,67,false,'medium',{}).near>near)
  assert.equal(operatorLevel(near*6,1,operatorRanges(540,23,true,'medium',{})),0)
  assert.equal(operatorLevel(mid*6,2,operatorRanges(540,23,true,'medium',{})),1)
})
