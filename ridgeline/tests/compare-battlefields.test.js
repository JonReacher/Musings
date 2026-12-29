import test from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {compare} from './compare-battlefields.mjs'

function pair(t){
  const folders=['old','new'].map(()=>mkdtempSync(join(tmpdir(),'route-')))
  t.after(()=>{for(const dir of folders)rmSync(dir,{recursive:true,force:true})})
  function save(side,n=1,options={}){
    const record={
      scene:'forest',workload:'inputs',fixture:side?'new':'old',items:301,host:{browser:'test'},
      options:{width:480,height:270,frames:13,backend:'cpu',diagnose:false},
      deployment:{units:1,guards:0,lights:0,fires:0,ready:900,simd:true},
      before:{rss:{}},summary:{fps:30+5*side,oneLow:15,p95:50,calls:6,triangles:1024},
      stats:Array.from({length:13},()=>({ms:30,step:1})),
      final:{status:'live'},captures:[11,12].map(frame=>({frame,rgba:[1234,5678],actors:[[0,0,100]]}))
    }
    const value={...record,...options}
    writeFileSync(join(folders[side],'cpu-forest-'+n+'.json'),JSON.stringify(value))
    return value
  }
  return {folders,save}
}

test('battlefield comparisons pool repeats, show medians and keep unavailable RSS explicit',t=>{
  const {folders,save}=pair(t)
  for(const side of [0,1]){
    const a=save(side)
    save(side,2,{summary:{...a.summary,fps:a.summary.fps+4}})
  }
  assert.match(compare(folders),/forest \/ cpu \| 2 \| 32\.00 → 37\.00 .*n\/a → n\/a/)
  const next=pair(t)
  next.save(0);next.save(1)
  assert.match(compare([...folders,...next.folders]),/forest \/ cpu \| 3 \| 30\.00 → 35\.00/)
})

test('a changed input, image, roster or final step invalidates the comparison',t=>{
  const {folders,save}=pair(t)
  const {captures}=save(0)
  save(1,1,{workload:'different'})
  assert.throws(()=>compare(folders),/workload/)
  captures[0].rgba[1]++
  save(1,1,{captures})
  assert.throws(()=>compare(folders),/frame 12/)
  captures[0].rgba[1]--
  captures[1].actors[0][2]--
  save(1,1,{captures})
  assert.throws(()=>compare(folders),/frame 13/)
  save(1,1,{final:{status:'lost'}})
  assert.throws(()=>compare(folders),/differs in final/)
})

test('missing data, different hosts and mixed fixtures cannot count as matched runs',t=>{
  const {folders,save}=pair(t)
  save(0)
  assert.throws(()=>compare(folders),/Mismatched reports/)
  save(1,1,{captures:[]})
  assert.throws(()=>compare(folders),/missing samples/)
  save(1,1,{host:{browser:'other'}})
  assert.throws(()=>compare(folders),/differs in host/)
  save(1)
  save(0,2,{fixture:'other'});save(1,2)
  assert.throws(()=>compare(folders),/Mixed QA builds/)
})
