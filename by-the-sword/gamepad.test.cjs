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
device.buttons[13].pressed = true
assert.equal(at(350).direction,2)
assert.equal(at(729).direction,0)
assert.equal(at(730).direction,2)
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
window.dispatchEvent(new Event('pagehide'))
assert.equal(next,null)
console.log('Pad discovery, dead zone, stick scaling, repeat delay, focus and teardown passed')
