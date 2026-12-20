import assert from 'node:assert/strict'
import { smith, forge, reload } from './campaign-fixture'
import { buyMarket } from './market'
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
  if (source==='acworth') assert(buyBillet(state,source))
  else {
    assert(!buyBillet(state,source))
    state.travel = {destinations:['Wulfhamstead']}
    assert(buyMarket(state,{wulfhamstead:1},420))
  }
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

for (const [type,bars] of [[0,2],[1,1],[4,1],[2,0]]) {
  const state = smith()
  const shop = state.shop
  const parts = shop.parts[type].map(()=>1)
  shop.billets = {acworth:1}
  shop.stock[4] = bars
  if (bars) {
    shop.stock[4]--
    const before = reload(shop)
    assert(!beginWork(shop,type,parts,state.signature,1,assert.fail,undefined,undefined,'acworth'))
    assert.deepEqual(shop,before)
    shop.stock[4]++
  }
  const item = forge(state,type,parts,undefined,undefined,undefined,'acworth')
  assert.equal(item.source,'acworth')
  assert.equal(shop.billets.acworth,0)
  assert.equal(shop.stock[1],23)
  assert.equal(shop.stock[4],0)
  assert.equal(shop.stamina,120-20*(bars+2))
}
console.log('A billet covers exactly two bars without reducing charcoal or stamina')
