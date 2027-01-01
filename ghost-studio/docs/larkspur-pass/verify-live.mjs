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
  'first-chapel':'bfef9073753ea302a9402f6d7e9142e46037f5959aa6383f9a911d424b19ae4c',
  'first-overlook':'de71e05ef1e3bffe8a2970e4625b74c0799e23cda83429bbb80e99d30ff122d4',
  'first-road':'64db6e6f94b01efe449dd3457a21997c64a69b1693aec19073a68d84abee8e3d',
  'larkspur-door':'3d001f97ca30ba9f9f59195fd5e01255befb508774cee662d1e83a06e936a14e',
  'larkspur-east':'754693e2831e682f937357efc0111cac9380341a23988ca02c87c3f193d341cc',
  'larkspur-extract':'c8eb8c02a212e855debc62806d73df0a9504893628e7c1fb603b6fb075b12550',
  'larkspur-ridge':'b9ea7ecb20f6cb9dc5f4a8aee3ef6638afbaf4a7ebc8fa9633b772b8d2a13299',
  'larkspur-shore':'6db09f23c0dca2ac27290b40fe9822c848734ea7181ccc0df4d09222e5368571',
  'larkspur-tent':'2b6d3f20010d7116f39c6c5afb0adafb0e9ad7d18da6d67fc9623c4826bdfe63',
  'larkspur-village':'289b9fd2a37fac22a4b5e9a9ae280b9940ac2f7cc8b03af01e5feb7e849ca49b'
}

// The classic First Light grid now culls behind the overlook ridge too.
// Pin the exact reductions for each yaw in the reference sweep. The
// palette-only and culled captures have identical pixels on both paths.
function applyOverlookSavings(scene){
  scene.views.overlook.triangles-=2428
  if(!scene.multi)scene.views.overlook.calls-=5
  if(!scene.moving)return
  const frames=scene.moving.frames
  const saved=[2428,2428,2332,2332,2332,2332,2428,2428,2428,2428,2332,2332]
  const overlook=frames.filter(f=>f.view==='overlook')
  assert.equal(overlook.length,saved.length)
  overlook.forEach((frame,i)=>frame.triangles-=saved[i])
  scene.moving.average.triangles=Math.round(frames.reduce((sum,f)=>sum+f.triangles,0)/frames.length)
}

// Compare work and images, never elapsed times from different machines.
// The same camera path must reproduce the entire sequence of submissions.
for(const indexed of [false,true]){
  const name=indexed?'webgl-indexed':'webgl-after',dir=join(out,name)
  if(!args.length)run('ridgeline/tests/profile-terrain-webgl.mjs','--frames','140',
    ...(indexed?['--no-multi']:['--sweep','12']),'--out',dir)
  const expected=report(join(reference,name)),actual=report(dir)
  applyOverlookSavings(expected.scenes.first)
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
  console.log(name,'matches the baked images and expected poses and draw counters.')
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
