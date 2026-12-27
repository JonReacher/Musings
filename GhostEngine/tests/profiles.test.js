import test from 'node:test'
import assert from 'node:assert/strict'
import {FrameBudget,graphicsProfile,effectiveQuality,pixels,PRESETS,renderScale,webglOptions} from 'ghostengine'

test('profiles preserve the laptop defaults and fixed trials without sharing mutable settings',()=>{
  const laptop={quality:'native',backend:'cpu',adaptive:true,fps:true}
  const custom=graphicsProfile('laptop')
  assert.deepEqual(custom,laptop)
  custom.quality='low'
  assert.deepEqual(graphicsProfile('laptop'),laptop)
  assert.deepEqual(graphicsProfile('native'),{...laptop,backend:'auto',adaptive:false})
  for(const quality of ['high','enhanced']){
    assert.deepEqual(graphicsProfile(quality),{quality,backend:'gpu',adaptive:false,fps:true})
  }
  for(const name of [null,undefined,'','constructor','toString','__proto__','other']){
    assert.equal(graphicsProfile(name),null)
  }
})

test('all presets have usable budgets on both backends, including after a fallback',()=>{
  for(const quality of Object.keys(PRESETS)){
    for(const software of [false,true]){
      const key=effectiveQuality(quality,software)
      const limit=(software?pixels.software:pixels.webgl)[key]
      const scale=renderScale(1920,1080,1,limit,1)
      assert.ok(scale>0&&scale<=1)
      assert.equal(Math.round(1920*1080*scale**2),limit)
    }
  }
})

test('a stalled fixed WebGL view cannot shrink an independent laptop view',()=>{
  const webgl=new FrameBudget(true),software=new FrameBudget()
  const enhanced=graphicsProfile('enhanced'),laptop=graphicsProfile('laptop')
  webgl.sample(0,0,enhanced,false)
  for(let i=0;i<3;i++){
    assert.equal(webgl.sample(.8,1,enhanced,false),i===2)
    assert.equal(software.sample(1/60,8,laptop,true,true,true),false)
  }
  assert.equal(webgl.factor,1)
  assert.equal(software.factor,896/1920)
  assert.equal(effectiveQuality(enhanced.quality,true),'native')
  assert.equal(enhanced.quality,'enhanced')
})

test('a fixed WebGL retry only relaxes the browser performance caveat',()=>{
  const probe=webglOptions()
  assert.equal(probe.failIfMajorPerformanceCaveat,true)
  assert.equal(probe.powerPreference,'high-performance')
  assert.deepEqual(webglOptions(true),{...probe,failIfMajorPerformanceCaveat:false})
  probe.alpha=true
  assert.equal(webglOptions().alpha,false)
})
