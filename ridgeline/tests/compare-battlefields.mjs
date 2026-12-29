// Compare one or more pairs of folders made by profile-battlefields.mjs.
// Keep this independent of the game, browser and installed npm dependencies.
import assert from 'node:assert/strict'
import {readFileSync,readdirSync} from 'node:fs'
import {join} from 'node:path'

const median=values=>{
  const a=values.slice().sort((x,y)=>x-y),i=Math.floor(a.length/2)
  return i*2===a.length?(a[i-1]+a[i])/2:a[i]
}
const files=dir=>readdirSync(dir).filter(f=>/^(worker|cpu|gpu|js)-[a-z]+-[0-9]+\.json$/.test(f)).sort()
function validate(record,ref,file){
  const {frames,width,height}=record.options
  assert.ok(frames>=12&&width>0&&height>0&&record.workload&&record.fixture&&record.final&&record.host,file+' is incomplete')
  assert.equal(record.stats.length,frames,file+' has an incomplete route')
  assert.equal(record.captures.length,Math.ceil(frames/12),file+' has missing samples')
  assert.ok(record.stats.every(s=>Number.isFinite(s.ms)&&Number.isFinite(s.step)),file+' contains invalid timings')
  for(const key of ['options','workload','scene','items','host','final'])
    assert.deepEqual(record[key],ref[key],file+' differs in '+key)
  for(const key of ['units','guards','lights','fires','driver','simd'])
    assert.equal(record.deployment[key],ref.deployment[key],file+' differs in '+key)
  for(const [i,shot] of record.captures.entries()){
    const frame=Math.min((i+1)*12,frames)
    assert.ok(shot.rgba?.length===2&&shot.actors?.length===record.deployment.units,file+' contains an incomplete sample')
    assert.equal(shot.frame,frame-1,file+' has a missing or misplaced sample at frame '+frame)
    assert.deepEqual(shot,ref.captures[i],file+' differs at frame '+frame)
  }
}

// With --repeat, each scenario has multiple files. With interleaved builds,
// each pair of directories has matching filenames. Validate every run,
// including repeats of the reference, before comparing their medians.
export function compare(folders){
  if(!folders.length||folders.length%2)throw Error('Provide matching before and after folders in pairs')
  const groups=new Map(),fixtures=[]
  for(let i=0;i<folders.length;i+=2){
    const dirs=folders.slice(i,i+2),names=files(dirs[0])
    assert.ok(names.length,'No battlefield reports in '+dirs[0])
    assert.deepEqual(files(dirs[1]),names,'Mismatched reports for '+dirs.join(' and '))
    for(const name of names)for(const [side,dir] of dirs.entries()){
      const file=join(dir,name),record=JSON.parse(readFileSync(file,'utf8'))
      const {backend,diagnose}=record.options
      const label=record.scene+' / '+backend+(diagnose?' profile':'')
      assert.ok(name.startsWith(backend+'-'+record.scene+'-'),file+' has an unexpected scenario')
      if(!groups.has(label))groups.set(label,{label,ref:record,runs:[[],[]]})
      const g=groups.get(label)
      validate(record,g.ref,file)
      fixtures[side]??=record.fixture
      assert.equal(record.fixture,fixtures[side],'Mixed QA builds in '+dir)
      g.runs[side].push(record)
    }
  }
  const output=['Each cell compares the original and candidate medians. Frames and game state matched at every sample.','']
  const columns=[
    ['Mean FPS',q=>q.summary.fps],['1% low FPS',q=>q.summary.oneLow],['p95 ms',q=>q.summary.p95],
    ['Slowest step ms',q=>q.stats.reduce((a,s)=>Math.max(a,s.step),0)],['First draw s',q=>q.deployment.ready/1000],
    ['Renderer MiB',q=>q.before.rss.renderer/1048576],['Draws',q=>q.summary.calls],['Triangles',q=>q.summary.triangles]
  ]
  output.push('| Route | Runs per build | '+columns.map(c=>c[0]).join(' | ')+' |',
    '| --- |'+' ---: |'.repeat(columns.length+1))
  for(const {label,runs} of groups.values()){
    const row=columns.map(([,get])=>runs.map(group=>{
      const values=group.map(get)
      return values.every(Number.isFinite)?median(values).toFixed(2):'n/a'
    }).join(' → '))
    output.push('| '+label+' | '+runs[0].length+' | '+row.join(' | ')+' |')
  }
  return output.join('\n')
}

if(import.meta.main)console.log(compare(process.argv.slice(2)))
