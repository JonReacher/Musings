import { smithingXP } from './progression'
import assert from 'node:assert/strict'
import {fresh,refine,smelt,level,limit,ready,design,points} from './smithy'
const seal={m:16,initials:''}
const s=fresh()
assert.equal(forge(s,0,[1,1,1,1],seal),'')
refine(s,0)
assert.equal(s.stock[1],3)
smelt(s,0)
assert.equal(s.parts[0].flat().length,4,'Salvage cannot teach Tier II before Smithing 50')
assert.equal(s.parts[1].flat().length,3)
assert.equal(s.stamina,94)
assert(!ready(s))
s.practice=1;s.xp=smithingXP(5)
assert(ready(s))
assert(!forge(s,0,[1,1,1,1],seal))
s.end=4;s.xp=smithingXP(100)
assert(!forge(s,0,[1,1,1,1],seal)) // only two bars
assert(smelt(s,0))
assert.equal(s.stock[4],4)
s.stamina=120
assert(forge(s,0,[1,1,1,1],seal,0))
s.end=2
assert.equal(s.items[0].quality,'Rough')
assert(s.items[0].wear>0)
assert.notDeepEqual(design(0,[1,1,1,1]),design(0,[1,2,1,1]))
s.stamina=0
const snapshot=JSON.stringify(s)
assert(!refine(s,0)&&!smelt(s,0))
assert.equal(JSON.stringify(s),snapshot)
s.stamina=100;s.xp=smithingXP(75)
assert.equal(level(s),limit(s))
assert(points(s)>0)
s.end+=2;s.xp=smithingXP(125)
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
advanced.end=5;advanced.xp=smithingXP(125)
for(const i of [0,0,0,1,2,3,4,5,6])assert(refine(advanced,i))
assert.equal(advanced.stock[8],2)
const other=fresh()
other.practice=1;other.xp=smithingXP(70);other.stock[1]=4;other.stock[4]=6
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
 a.xp=smithingXP(200);a.end=8;a.practice=1;a.stock.fill(10);plan[i]=v
 const d=design(t,plan)
 assert.equal(d.tier,grade(v))
 if(grade(v)>1)assert.equal(forge(a,t,plan,seal),'')
 a.parts[t][i].push(grade(v))
 assert(forge(a,t,plan,seal))
 const bars=[4,3,2,2,3,2][t]
 assert.equal(a.stock[d.mat],10-bars)
 assert.equal(a.stock[1],9)
 assert.equal(a.stamina,120-bars*20-(grade(v)-1)*10)
 assert.deepEqual(take(a,0).parts,plan)
 assert.equal(a.items.length,2)
 count++
 }
}))
console.log(count,'style combinations passed')

import {time,need,roll,value,lots,record,quoteLot} from './craft'
for(const t of slots.keys()){
 for(let k=1;k<=5;k++){
 if(k>1){
 assert(time(t,k)>time(t,k-1))
 assert(need(t,k)>need(t,k-1))
 assert(value(t,k,1)>value(t,k-1,1))
 }
 for(let q=1;q<=3;q++)assert(value(t,k,q)>value(t,k,q-1))
 }}
assert.deepEqual([time(0,1),time(0,5),time(3,1),time(3,5)],[10,20,6,12])
assert.deepEqual(Array.from(slots.keys(),t=>need(t,1)),[12,30,70,10,50,7])
const counts=[0,0,0,0]
for(let i=0;i<10000;i++)counts[roll(100,100,i/10000).q]++
assert.deepEqual(counts,[1000,8000,1000,0])
assert.equal(roll(200,100,.99).q,3)
assert.equal(roll(0,10,0).q,0)
const test={...fresh(),shift:{goods:[10,0]}}
record(test,9,10,3)
assert.equal(quoteLot(test,9,10,.3),6)
test.shift.goods[0]=0
assert.equal(lots(test)[9].length,0)
console.log('Grade distribution, caps, prices and times passed')

const student=fresh()
student.stock.fill(100)
student.practice=1
student.xp=smithingXP(59)
for(let n=0;n<3;n++) assert(forge(student,3,[1,1,1,1],seal))
assert.equal(student.stamina,0)
assert.equal(student.xp,smithingXP(60))
student.stamina=100
assert(refine(student,0))
assert.equal(student.xp,smithingXP(60))
assert(forge(student,1,[1,1,1],seal))
assert.equal(student.xp,smithingXP(60)+21)

// Run the actual pipeline without waiting for the browser interactions.
import {beginWork,resolveStage,timed} from './workpiece'
function forge(shop,type,parts,stamp,gradeCap=1){
 const save=()=>{}
 if(!beginWork(shop,type,parts,stamp,1,save))return ''
 const {id}=shop.pending[0]
 for(const key of ['hammer','quench','grind'] as const)
   assert(resolveStage({shop},id,key,()=>({...timed(shop.pending[0],shop.pending[0].challenges[key],undefined),gradeCap}),undefined,save))
 return 'finished'
}
