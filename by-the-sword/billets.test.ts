import assert from 'node:assert/strict'
import { smith, forge, reload } from './campaign-fixture'
import { buyBillet } from './shift'
import { bundles } from './billets'
import { beginWork } from './workpiece'
import { recipes } from './smithy'
import { lots } from './craft'

const design = [1,1,1,1]
const normal = smith()
const catalogue = recipes(normal.shop)
const sample = forge(normal,3,design)
assert.equal(normal.shop.stock[4],22)
for (const [source,price,minutes] of [['acworth',8,45],['wulfhamstead',12,15]] as const) {
  let state = smith()
  state.shop.stock[4] = 0
  state.shop.shift.goods = [5,7]
  lots(state.shop)[10][0] = 2
  assert(buyBillet(state,source))
  state = reload(state)
  assert.equal(state.silver,100-price)
  assert.equal(state.shop.shift.minute,420+minutes)
  assert.equal(bundles(state.shop,source),1)
  assert(!beginWork(state.shop,3,[2,1,1,1],state.signature,1,assert.fail,undefined,undefined,source))
  const piece = forge(state,3,design,undefined,undefined,undefined,source)
  assert.equal(piece.material,4)
  assert.equal(piece.quality,sample.quality)
  assert.equal(reload(piece).source,source)
  assert.equal(bundles(state.shop,source),0)
  assert.equal(state.shop.stock[4],0)
  assert.equal(state.shop.stock[1],23)
  assert.equal(lots(state.shop)[10][0],2)
  assert.deepEqual(recipes(state.shop),catalogue)
  assert(!beginWork(state.shop,3,design,state.signature,1,assert.fail,undefined,undefined,source))
  state.silver=0
  assert(!buyBillet(state,source))
}
console.log('Regional billets, purchase time, independent lots, legacy stock and recipe compatibility passed')
