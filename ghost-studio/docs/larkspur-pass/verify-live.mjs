// Run after npm --prefix ridgeline run build:qa. A new run writes only to
// a fresh temporary directory. --compare reads an earlier run without changes.
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import {mkdtempSync,readFileSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {editorJSON} from '../../../ridgeline/src/editor-state.js'
import {larkspurPass} from '../../examples/larkspur-pass/generate.mjs'

const root=fileURLToPath(new URL('../../../',import.meta.url))
const reference=join(root,'ghost-studio/guide/reference')
const args=process.argv.slice(2)
if(args.length&&!(args.length===2&&args[0]==='--compare'))
  throw Error('Usage: node ghost-studio/docs/larkspur-pass/verify-live.mjs [--compare capture-directory]')
const out=args.length?resolve(args[1]):mkdtempSync(join(tmpdir(),'larkspur-'))
const run=(...args)=>execFileSync(process.execPath,args,{cwd:root,stdio:'inherit'})
const hash=path=>createHash('sha256').update(readFileSync(path)).digest('hex')
const report=dir=>JSON.parse(readFileSync(join(dir,'profile.json'),'utf8'))
console.log('Capture directory',out)

for(const light of [false,true]){
  const file='larkspur-pass'+(light?'-light':'')+'.json'
  const source=join(root,'ghost-studio/examples/larkspur-pass',file)
  assert.equal(editorJSON(larkspurPass({light})),readFileSync(source,'utf8'),file+' changed')
}
run('ghost-studio/docs/larkspur-pass/verify-studies.mjs')

// The archive records the original artwork and submission counts. Both
// draw paths must produce the same pixels with the baked material palette.
const views={
  'first-chapel':'47aa18320db58c21ab294de194ba8fd645abb7937a475da50633f520ba574683',
  'first-overlook':'de71e05ef1e3bffe8a2970e4625b74c0799e23cda83429bbb80e99d30ff122d4',
  'first-road':'ab26557deae891543485f66e427a69083d487a8c353b92d2e446b16eb402b58c',
  'larkspur-door':'ffa94b280af6796cbfa4c2d1c4e82599cd7beff26800b700f531834208f20f3d',
  'larkspur-east':'6cbd7af42e24152b8df92f93996509cc50207b1010245f14b3d647ae3a7822d9',
  'larkspur-extract':'252906b3b5593009d78efb9e77221904f58c8a266cd23b880e52b4a103ba03d1',
  'larkspur-ridge':'03162c09980011c26cd9eb0f2e1d7e91e2b6414aba8f51b07e30dcdaa5cb4d9f',
  'larkspur-shore':'2922784b5efa7dadde26e2572c613ec4b88efe6a8c21845f5347c3c18eb7bd64',
  'larkspur-tent':'0acce36b78e084554507e3ffb91062fd3b5a340fa743e7c107f9be107bd56abb',
  'larkspur-village':'ef37fc36948990b4198fe21941bb3faebdf7bc2840b5dc4e914bc3bf3d4dd2ca'
}

// Compare work and images, never elapsed times from different machines.
// The same camera path must reproduce the entire sequence of submissions.
for(const indexed of [false,true]){
  const name=indexed?'webgl-indexed':'webgl-after',dir=join(out,name)
  if(!args.length)run('ridgeline/tests/profile-terrain-webgl.mjs','--frames','140',
    ...(indexed?['--no-multi']:['--sweep','12']),'--out',dir)
  const expected=report(join(reference,name)),actual=report(dir)
  if(actual.chromium!==expected.chromium)
    console.warn('Reference Chromium',expected.chromium,'current Chromium',actual.chromium)
  for(const key of ['viewport','deviceScaleFactor','framesPerView','sweepFramesPerView'])
    assert.deepEqual(actual[key],expected[key],name+' '+key)
  for(const [map,scene] of Object.entries(expected.scenes)){
    const next=actual.scenes[map]
    for(const key of ['assets','quality','multi','width','height','squad','poses','views','moving'])
      assert.deepEqual(next[key],scene[key],name+' '+map+' '+key+' changed')
    for(const view of Object.keys(scene.views)){
      const file=map+'-'+view+'.png'
      assert.equal(hash(join(dir,file)),views[map+'-'+view],name+' '+file+' changed')
    }
  }
  console.log(name,'matches the baked images and original poses and draw counters.')
}

const ground=join(out,'ground')
if(!args.length)run('ghost-studio/docs/larkspur-pass/capture-ground.mjs',ground)
// Lossless surface probes with the same baked palette.
const surface={
  'cpu-close':'8620b865a854823dd04c291a324591c0b1391cdba06e81f621ded76d0196f3de',
  'cpu-top':'182837ea3058b5fe727566fc1954d7c3ceed05a88e4d3bf5dbef0ca2a0996dd9',
  'enhanced-close':'bb81f4dc2b397d064b8cb89245ae61dd32ebf97a68a5a33c07e8c54de360c596',
  'enhanced-top':'01c3a1f8fb43a6b95b1997440db77ac4122bddf7e5379e582afe0892426a15e3',
  'native-close':'a444c60bf426ef691e5ca6d6c83913e6b832cbc58de10bee4eeccc45239b46ed',
  'native-top':'a143bb6e0d788949338270e9d2eda2529c5f4ded0a54be44ea8714cfe711562e'
}
for(const [key,digest] of Object.entries(surface))
  assert.equal(hash(join(ground,key+'.png')),digest,key+' ground changed')
console.log('Both missions, all terrain studies and six ground captures match. Measure FPS on the target device.')
