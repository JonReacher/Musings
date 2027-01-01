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

// Compare work and images, never elapsed times from different machines.
// The same camera path must reproduce the entire sequence of submissions.
for(const indexed of [false,true]){
  const name=indexed?'webgl-indexed':'webgl-after',dir=join(out,name)
  if(!args.length)run('ridgeline/tests/profile-terrain-webgl.mjs','--reference-lighting','--frames','140',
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
      assert.equal(hash(join(dir,file)),hash(join(reference,'webgl-after',file)),name+' '+file+' changed')
    }
  }
  console.log(name,'matches the reference images, camera and squad poses, and draw counters.')
}

const ground=join(out,'ground')
if(!args.length)run('ghost-studio/docs/larkspur-pass/capture-ground.mjs',ground)
// Lossless captures from the optimized revision. The web viewer also has
// small JPEGs, which must never be used to measure translation correlation.
const surface={
  'cpu-close':'f984e7a899b80e09de49ae2e880d33d44d304bd9b181af823ec9034259b76875',
  'cpu-top':'fe11026f4022dc158b1680c291d47258c6aae11a28dc2c1a9c4c25937f8a1037',
  'enhanced-close':'5850e5b541743b1d0ec9ea2cefbec141bacf33b0959d23f93c29c7dc34e39dda',
  'enhanced-top':'3f928c42a6d1a357b7fb0d4802d5178eda8e4bd0a5a259d7ae8b90ecbb373be2',
  'native-close':'d2465a6dd1c72d66965ec8c7a84f656d3fcc40d09071d769acd8dadd7c8ff77f',
  'native-top':'59fd9979983e5ce257a13df5f1c0511e0390792564edc30f155aa482f9590abc'
}
for(const [key,digest] of Object.entries(surface))
  assert.equal(hash(join(ground,key+'.png')),digest,key+' ground changed')
console.log('Both missions, all terrain studies and six ground captures match. Measure FPS on the target device.')
