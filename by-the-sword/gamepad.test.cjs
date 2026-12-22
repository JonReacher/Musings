const {buildSync} = require('esbuild')
const assert = require('node:assert/strict')
const {runInNewContext} = require('node:vm')

// Exercise the actual poller at exact frame times, independent of rendering.
const code = buildSync({
  entryPoints: [require.resolve('./gamepad.ts')], bundle:true,
  format:'iife', globalName:'pad', write:false,
}).outputFiles[0].text
let next, count = 0
const window = new EventTarget()
const document = Object.assign(new EventTarget(), {hasFocus:() => true})
const device = {id:'test', index:1, mapping:'standard', connected:true,
  axes:[0,0,0,0],buttons:Array.from({length:17},()=>({value:0,pressed:false}))}
const sandbox = {
  document, window, AbortController,
  navigator:{getGamepads:()=>[null,device]},
  requestAnimationFrame:callback=>{next=callback; return ++count},
  cancelAnimationFrame:()=>{next=null},
}
runInNewContext(code,sandbox)
const samples = []
sandbox.pad.pollGamepad(frame => samples.push(frame))
function at(ms) {
  next(ms)
  return samples.at(-1)
}
device.buttons[0].pressed = true
at(0)
at(250)
device.buttons[0].pressed = false
at(300)
device.axes = [.12,.16,0,.19]
at(310)
assert(!samples.some(f => f?.press || f?.lx || f?.ry))
device.axes = [.6,0,1,1]
const start = at(320)
assert(Math.abs(start.lx-.5)<1e-6)
assert(Math.abs(Math.hypot(start.rx,start.ry)-1)<1e-6)
device.axes = [0,0,0,0]
at(330) // release the left stick before the D-pad tap
device.buttons[13].pressed = true
assert.equal(at(350).direction,2)
assert.equal(samples.at(-1).directionStart,2)
assert.equal(at(729).direction,0)
assert.equal(at(730).direction,2)
assert.equal(samples.at(-1).directionStart,0)
assert.equal(at(844).direction,0)
assert.equal(at(845).direction,2)
device.buttons[13].pressed = false
device.buttons[0].pressed = true
assert.equal(at(850).press,'a')
assert.equal(at(1250).press,null)
assert.equal(at(1800).dt,.1)
window.dispatchEvent(new Event('blur'))
window.dispatchEvent(new Event('focus'))
assert.equal(at(1820),null)
device.buttons[0].pressed = false
at(1830)
device.buttons[0].pressed = true
assert.equal(at(1840).press,'a')
device.buttons[0].pressed = false
device.axes = [0,0,.86,.40]
assert.equal(at(1880).direction,0,'right stick alone never moves focus or adjusts a work stage')
device.axes = [.86,.40,0,-1]
assert.equal(at(1900).direction,1,'left stick navigates while the right stick turns')
device.axes = [.7,.72,0,-1]
assert.equal(at(1950).direction,0,'small diagonal wobble keeps the same axis')
assert.equal(at(2280).direction,1)
device.axes = [.1,.88,0,0]
assert.equal(at(2300).direction,2)
assert.equal(samples.at(-1).directionStart,0)
device.buttons[14].pressed = true
assert.equal(at(2340).direction,-1,'D-pad takes priority')
device.buttons[14].pressed = false
device.axes = [.53,0,0,0]
assert.equal(at(2360).direction,1,'keep a held direction above release threshold')
device.axes = [.4,0,0,0]
assert.equal(at(2380).direction,0)
device.axes = [.53,0,0,0]
assert.equal(at(2400).direction,0,'start threshold is higher')
window.dispatchEvent(new Event('pagehide'))
assert.equal(next,null)
console.log('Pad discovery, dead zone, stick scaling, repeat delay, focus and teardown passed')

// The painting must remain navigable from every starting town after a layout change.
const atlas = buildSync({
  entryPoints:[require.resolve('./atlas/roads.ts')],bundle:true,
  format:'iife',globalName:'roads',write:false,
}).outputFiles[0].text
const {names,towns,nextTown} = runInNewContext(atlas+';roads')
assert.equal(nextTown('Acworth',-1),'Wulfhamstead')
assert.equal(nextTown('Wulfhamstead',1),'Acworth')
for (const from of names) {
  const reached = new Set([from])
  for (const here of reached) {
    for (const direction of [-1,1,-2,2]) {
      const next = nextTown(here,direction)
      const axis = Math.abs(direction)-1
      assert((towns[next][axis]-towns[here][axis])*direction >= 0)
      reached.add(next)
    }
  }
  assert.equal(reached.size,12,from)
}
console.log('Directional selection reaches all twelve towns from every starting town')
