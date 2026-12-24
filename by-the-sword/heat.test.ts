import { smithingXP } from './progression'
import {beginWork,resolveStage,timed} from "./workpiece"
import assert from 'node:assert/strict'
import {progress,score,durationMs,quench} from './heat'
import {nominal,value,ranks} from './craft'
import {fresh} from './smithy'

assert.equal(progress(-1),0)
assert.equal(progress(0),0)
assert.equal(progress(durationMs),100)
assert.equal(progress(durationMs+1),100)
assert(Math.abs(progress(2200)-16.11)<.02)
assert.equal(score(progress(3760),{ceiling:3}).label,'Excellent')
assert.equal(score(progress(durationMs-1),{ceiling:3}).reason,'late')
assert.equal(score(progress(durationMs),{ceiling:3}).reason,'timeout')
for(let ms=100;ms<durationMs;ms+=100){
  assert(progress(ms+100)-progress(ms)>progress(ms)-progress(ms-100))
}

for(const [skill,low,high,margin] of [[12,52,68,25],[37,54,66,23],[62,56,64,21]]){
  const cap=nominal(skill,12)
  for(const sign of [-1,1]){
    const edge=sign<0?low:high
    for(const [delta,label,penalty,factor] of [
      [0,'Excellent',0,1],[.01,'Good',0,.92],[7,'Good',0,.92],
      [7.01,'Fair',1,.85],[15,'Fair',1,.85],[15.01,'Poor',2,.6],
      [margin,'Poor',2,.6],[margin+.01,'Critical failure',3,0]
    ] as const){
      const position=edge+sign*delta
      const outcome=score(position,{ceiling:cap})
      assert.equal(outcome.label,label)
      const grade=Math.max(0,cap-penalty)
      assert.equal(outcome.grade,grade)
      const s=fresh()
      s.practice=1;s.xp=smithingXP(skill);s.end=8;s.stock.fill(10)
      let saves=0
      const save=()=>{saves++},state={shop:s}
      assert(beginWork(s,0,[1,1,1,1],{m:16,initials:""},1,save))
      assert(resolveStage(state,1,"hammer",timed,undefined,save))
      const piece=s.pending[0]
      // These exact track boundaries belong to pre-proficiency saves.
      delete piece.challenges.quench.timing
      assert.deepEqual(quench(piece,piece.challenges.quench,100),{
        score:0,reasons:['timeout'],disposition:'scrap',gradeCap:0,valueFactor:0
      })
      assert(resolveStage(state,1,"quench",quench,position,save))
      assert.deepEqual(piece.results.quench?.reasons,[delta===0?'ideal':sign<0?'early':'late'])
      assert(!resolveStage(state,1,"quench",quench,position,save))
      assert.equal(saves,3)
      assert.equal(resolveStage(state,1,"grind",timed,undefined,save),factor>0)
      if(factor){
        const item=s.items[0]
        assert.equal(item.value,Math.round(value(0,1,grade)*factor))
        assert.equal(item.quality,ranks[grade])
      }
      assert.equal(s.stock[1],9)
      assert.equal(s.items.length,factor?3:2)
      assert.equal(s.serial,1)
    }
  }
}
