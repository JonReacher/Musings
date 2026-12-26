import assert from 'node:assert/strict'
import { workshopGraphics } from './graphics-scale'

const laptop = 'ANGLE (Intel, Intel(R) UHD Graphics 620 Direct3D11)'
const desktop = 'ANGLE (NVIDIA, NVIDIA GeForce RTX 3050)'
for (const renderer of [
  '',
  laptop,
  'Intel(R) Iris(R) Xe Graphics',
  'Mesa Intel(R) HD Graphics 630',
  'Intel(R) Arc(TM) 140V Graphics',
  'AMD Radeon(TM) Graphics',
  'AMD Radeon (TM) Vega 8 Graphics',
  'AMD Radeon Vega 8 Graphics',
  'AMD Radeon RX Vega 11',
  'AMD Radeon 780M',
]) {
  assert.equal(workshopGraphics('auto', renderer).scale?.pixels, 610_000, renderer)
  for (const mode of ['medium', 'high']) assert.equal(workshopGraphics(mode, renderer).baked, false)
}
for (const renderer of [desktop, 'Intel(R) Arc(TM) A770 Graphics', 'AMD Radeon RX 6600', 'Radeon RX Vega 56']) {
  assert.equal(workshopGraphics('auto', renderer).baked, false)
  assert.equal(workshopGraphics('low', renderer).scale?.pixels, 610_000)
}
for (const renderer of ['ANGLE (Google, SwiftShader Device)', 'llvmpipe (LLVM 17.0)', 'Software Rasterizer']) {
  for (const mode of ['low', 'auto']) {
    const { baked, emulated, scale } = workshopGraphics(mode, renderer)
    assert(baked && emulated && !scale)
  }
}

function run(mode = 'auto', nativePixels = 1_920 * 1_080) {
  const scale = workshopGraphics(mode, laptop).scale!
  let now = 0
  scale.sample(now, nativePixels)
  function step(count: number, dt: number) {
    for (let i = 0; i < count; i++) {
      const before = scale.pixels
      assert.equal(scale.sample((now += dt), nativePixels), before !== scale.pixels)
    }
    return scale.pixels
  }
  return { step, reset: scale.reset }
}

// Two late frames are allowed in each set of 40. A few good frames among
// slow ones should still trigger a cut, and a long interruption starts over.
const mixed = run()
for (let i = 0; i < 5; i++) {
  mixed.step(38, 1000 / 30)
  assert.equal(mixed.step(2, 50), 610_000)
}
mixed.step(9, 50)
mixed.reset()
mixed.step(9, 50)
mixed.step(1, 1000)
assert.equal(mixed.step(9, 50), 610_000)
assert.equal(mixed.step(31, 24), 470_000)
assert.equal(mixed.step(160, 27), 470_000)

const low = run('low')
assert.equal(low.step(600, 16), 610_000)
assert.equal(low.step(12, 45), 470_000)
assert.equal(low.step(120, 45), 360_000)
assert.equal(low.step(360, 16), 360_000)
assert.equal(low.step(100, 16), 470_000)
assert.equal(low.step(600, 16), 610_000)

const automatic = run()
assert.equal(automatic.step(160, 16), 610_000)
assert.equal(automatic.step(40, 16), 850_000)
assert.equal(automatic.step(600, 16), 1_100_000)
assert.equal(automatic.step(40, 33.4), 1_100_000)
assert.equal(automatic.step(20, 40), 850_000)
assert.equal(run('auto', 1280 * 658).step(600, 16), 850_000)
assert.equal(run('auto', 960 * 558).step(600, 16), 610_000)
console.log('Workshop presets, frame budgets, interruption, native resolution and recovery passed')
