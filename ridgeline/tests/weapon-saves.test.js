import assert from 'node:assert/strict'
import test from 'node:test'
import {ARMORY,configure,platformsFor} from '../src/arsenal.js'
import {WeaponSaves,saveLimit} from '../src/weapon-saves.js'

function mock(t,value){
  const old=Object.getOwnPropertyDescriptor(globalThis,'localStorage')
  Object.defineProperty(globalThis,'localStorage',{configurable:true,value})
  t.after(()=>{
    if(old)Object.defineProperty(globalThis,'localStorage',old)
    else delete globalThis.localStorage
  })
}

test('personal builds are device-local, grouped by role and never silently overwritten',t=>{
  const db=new Map()
  mock(t,{getItem:key=>db.get(key),setItem:(key,v)=>db.set(key,v)})
  const gun=configure('mk18',{rail:'ngal',finish:'woodland',optic:'g33'})
  const saves=new WeaponSaves()
  assert(saves.save(gun))
  assert(!saves.save(gun))
  for(const {id} of platformsFor('rifleman').slice(0,saveLimit-1))assert(saves.save(ARMORY[id]))
  assert(!saves.save(ARMORY.aug))
  assert(saves.save(ARMORY.m17))
  assert(saves.save(ARMORY.m110))
  const read=new WeaponSaves()
  assert.equal(read.get('rifleman').length,saveLimit)
  assert.equal(read.get('rifleman').at(-1).key,gun.key)
  assert.deepEqual(read.get('sidearm'),[ARMORY.m17])
  assert.deepEqual(read.get('recon'),[ARMORY.m110])
  assert.deepEqual(read.get('engineer'),[])
  assert(read.save(gun,true))
  assert(!read.save(gun,true))
  assert(read.save(ARMORY.aug))
  assert.equal(saves.get('rifleman')[0],ARMORY.aug)
})
test('old, mixed-role or malformed records cannot add incompatible options',t=>{
  let value
  mock(t,{getItem:()=>value})
  const saves=new WeaponSaves()
  assert(!saves.save(ARMORY.ak47))
  assert(!saves.save({key:'__proto__'}))
  for(value of ['[','{}',null,'x'.repeat(3000),'null',JSON.stringify([{},'foo',ARMORY.aks.key,ARMORY.g19.key,ARMORY.m240.key])])
    assert.deepEqual(saves.get('rifleman'),[])
  value=JSON.stringify([null,ARMORY.mk18.key,ARMORY.mk18.key,...platformsFor('rifleman').map(w=>ARMORY[w.id].key)])
  const list=saves.get('rifleman')
  assert.equal(list.length,saveLimit)
  assert.equal(list[0],ARMORY.mk18)
  assert.equal(new Set(list).size,list.length)
})
test('a blocked storage area can hold a personal build in memory, then recover',t=>{
  mock(t,null)
  const saves=new WeaponSaves()
  assert(saves.save(ARMORY.p90))
  assert.deepEqual(saves.get('engineer'),[ARMORY.p90])
  assert(saves.fallback.has('engineer'))
  let data
  Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{
    setItem:(_,v)=>{data=v},getItem:()=>data
  }})
  assert(saves.save(ARMORY.mp5))
  assert(!saves.fallback.has('engineer'))
  assert.deepEqual(new WeaponSaves().get('engineer'),[ARMORY.mp5,ARMORY.p90])
})
