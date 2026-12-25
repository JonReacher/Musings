import assert from 'node:assert/strict'
import {fresh,refine,type Shop} from './smithy'
import {refiningQuote} from './refining'
import {smithingXP} from './progression'
import {newCareer} from './new-career'

for (const level of [0,9,10,25,30,40,99,100,125]) {
  for(const stamina of [0,5,10,35,120]) for(let i=0;i<8;i++) {
    const s:Shop={...fresh(),end:6,xp:smithingXP(level),stock:Array(9).fill(20),stamina}
    const before=structuredClone(s)
    const {max,recipe,yields}=refiningQuote(s,i)
    assert.deepEqual(s,before)
    for(let n=1;n<=max;n++){
      assert(refine(s,i))
      assert.equal(s.stock[recipe.output[0]],20+yields[n])
      if(recipe.crude)assert.equal(s.stock[3],20+n)
    }
    assert.equal(refine(s,i),'')
  }
}
const s=fresh()
s.xp=smithingXP(10)-1
assert.deepEqual(refiningQuote(s,0).yields,[0,3,7,11,15])
s.stock[1]=1
assert.equal(refiningQuote(s,1).max,1)
const guided=newCareer('guided',21).shop
assert.equal(refiningQuote(guided,0).max,0)
delete guided.apprentice!.morning
guided.apprentice!.training='charcoal'
guided.stock[0]=8
assert.equal(refiningQuote(guided,0).max,1)
console.log('All refining quotes matched consecutive production through unlocks, discounts and reservations')
