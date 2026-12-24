import assert from 'node:assert/strict'
import {fresh,smelt,type Shop} from './smithy'
import {salvageQuote} from './salvage'
import {smithingXP} from './progression'

const s:Shop={...fresh(),end:6,xp:smithingXP(125),stamina:16}
s.stock[1]=2
const [old,other]=s.items
const made={name:'Knife',id:7,tier:3,type:3}
const heir={...made,id:8,returnDeal:'heirloom'}
const held={...made,id:9}
s.items.push(made,heir,held)
s.sets=[{id:1,name:'Pair',members:[9,10]}]
const before=structuredClone(s)
for(const list of [[],[old,old],[old,other,made],[heir],[held],[{...old}]]){
  assert(!salvageQuote(s,list).valid)
}
assert.equal(salvageQuote(s,[old,made]).recovery,'2 Wrought iron + 2 Steel')
assert.deepEqual(s,before)
s.stock[1]=1
assert(!salvageQuote(s,[old,made]).valid)
s.stock[1]=2
s.stamina=15
assert(!salvageQuote(s,[old,made]).valid)
s.stamina=16
s.equipped=7
for(const item of [old,made]){
  assert(smelt(s,s.items.indexOf(item)).includes('Learned'))
  assert(!salvageQuote(s,[item]).valid)
}
assert.deepEqual([s.equipped,s.stamina,s.stock[1],s.stock[4],s.stock[6]],[null,0,0,2,2])
console.log('Smelting excludes absent, repeated, heirloom and set pieces. Fuel, discount, recovery and discovery passed')
