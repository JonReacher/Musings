import {beginWork,resolveStage,timed} from "./workpiece"
import assert from 'node:assert/strict'
import {progress,score,durationMs,quench} from './heat'
import {nominal,value,ranks} from './craft'
import {fresh} from './smithy'

assert.equal(progress(-1),0)
assert.equal(score(progress(0),3).factor,0)
assert.equal(score(progress(3200),1).label,'Excellent')
assert.equal(score(progress(durationMs),3).factor,0)
assert.equal(progress(durationMs+1),100)
assert(progress(2200)<50)
for(const [offset,label] of ['Excellent','Good','Fair','Poor','Critical failure'].entries()){
  const delta=[0,7,15,25,26][offset]
  for(const position of [52-delta,68+delta]){
    for(const skill of [100,125,150]){
      const s=fresh()
      s.practice=1;s.xp=skill*10;s.end=8;s.stock.fill(10)
      const cap=nominal(skill,100)
      const outcome=score(position,cap)
      assert.equal(outcome.label,label)
      assert(outcome.grade<=cap)
      if(!offset)assert.equal(outcome.grade,cap)
      const save=()=>{},state={shop:s}
      assert(beginWork(s,0,[1,1,1,1],{m:16,initials:""},1,save))
      assert(resolveStage(state,1,"hammer",timed,undefined,save))
      assert(resolveStage(state,1,"quench",quench,position,save))
      assert.equal(resolveStage(state,1,"grind",timed,undefined,save),offset!==4)
      if(offset!==4){
        const item=s.items[0]
        assert.equal(item.value,Math.round(value(0,1,outcome.grade)*[1,.92,.85,.6][offset]))
        assert.equal(item.quality,ranks[Math.max(0,cap-[0,0,1,2][offset])])
      }
      assert.equal(s.stock[1],9)
      assert.equal(s.items.length,offset===4?2:3)
      assert.equal(s.serial,1)
    }
  }
}
