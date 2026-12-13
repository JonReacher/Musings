import assert from 'node:assert/strict'
import {fresh,refine,smelt,forge,level,limit,ready,design,points} from './smithy'
const seal={m:16,initials:''}
const s=fresh()
assert.equal(forge(s,0,[1,1,1,1],seal),'')
refine(s,0)
assert.equal(s.stock[1],3)
smelt(s,0)
assert(s.parts[0].flat().length>=5)
assert.equal(s.parts[1].flat().length,3)
assert.equal(s.stamina,74)
assert(!ready(s))
s.practice=1;s.xp=50
assert(ready(s))
assert(forge(s,0,[1,1,1,1],seal))
assert.equal(s.items[0].quality,'Rough')
assert(s.items[0].wear>0)
assert.notDeepEqual(design(0,[1,1,1,1]),design(0,[1,2,1,1]))
s.stamina=0
const snapshot=JSON.stringify(s)
assert(!refine(s,0)&&!smelt(s,0))
assert.equal(JSON.stringify(s),snapshot)
s.stamina=100;s.xp=750
assert.equal(level(s),limit(s))
assert(points(s)>0)
s.end+=2;s.xp=1250
assert.equal(level(s),125)
refine(s,0)
assert.equal(s.stamina,95)
smelt(s,0)
assert.equal(s.stamina,87)
s.assistant=s.helper=true
refine(s,0)
assert.equal(s.energy,90)
assert.equal(s.stamina,87)
assert.equal(s.helperXP,10)
const advanced=fresh()
advanced.end=5;advanced.xp=1250
for(const i of [0,0,0,1,2,3,4,5,6])assert(refine(advanced,i))
assert.equal(advanced.stock[8],2)
const other=fresh()
other.practice=1;other.xp=600;other.stock[1]=4;other.stock[4]=6
for(const type of [1,2])assert(forge(other,type,[1,1,1],seal))
console.log('Workshop mechanics passed')
// Every style can enter stock, retain its configuration and leave exactly once.
import {slots,grade,take,migrate} from './smithy'
const original=fresh()
original.parts.length=3
assert.equal(migrate(original).parts.length,slots.length)
let count=0
slots.forEach((row,t)=>row.forEach((_,i)=>{
 for(let v=1;v<=10;v++){
 const a=fresh(),plan=row.map(()=>1)
 a.xp=600;a.practice=1;a.stock.fill(10);plan[i]=v
 const d=design(t,plan)
 assert.equal(d.tier,grade(v))
 if(grade(v)>1)assert.equal(forge(a,t,plan,seal),'')
 a.parts[t][i].push(grade(v))
 assert(forge(a,t,plan,seal))
 assert.equal(a.stock[d.mat],8)
 assert.equal(a.stock[1],9)
 assert.equal(a.stamina,70)
 assert.deepEqual(take(a,0).parts,plan)
 assert.equal(a.items.length,2)
 count++
 }
}))
console.log(count,'style combinations passed')
