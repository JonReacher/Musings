const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { chromium } = require('playwright')
const { startGuided, workshopUrl } = require('./career-fixture.cjs')

// World x, z, yaw and pitch in radians at standing eye height. An optional
// directory argument writes the actual drawing buffers for visual review.
const views = {
  gate: [-1.48, 10.43, -0.202, -0.058],
  apprentice: [0, 3.35, 0.35, -0.13],
  centre: [0, 3.35, 0, -0.13],
  hearth: [0.1, 0.18, 0.03, -0.1],
  smelt: [0, -1.62, 0, -0.26],
  anvil: [-1.72, 1.85, 0.014, -0.35],
  floor: [0.75, 2.3, 0.22, -0.66],
  bench: [-3.2, 0.55, 1.56, -0.24],
  poster: [-3.42, 1.85, Math.PI / 2, 0.1],
  refine: [-3.22, -2.13, 0, -0.26],
  reverse: [1.35, -2.27, 2.65, -0.14],
  yard: [0.3, 7.9, 3.06, -0.078],
  forge: [-1.72, 1.85, -2.61, -0.053],
  south: [-1.48, 10.43, Math.PI, -0.023],
  bend: [-6.4, 10.6, 2.72, -0.138],
  west: [-5.9, 8.6, 1.69, -0.027],
  east: [6.5, 9.4, -1.41, -0.08],
  trade: [3.28, -2.18, -0.52, -0.05],
  ground: [-1.48, 10.43, -0.202, -0.6],
}
// Empty rack, Performance, 1280 × 720. These catch submission regressions.
// The timed walk with ten weapons in performance.cjs measures frame delivery.
const budgets = { gate: [70, 145000], apprentice: [50, 125000], centre: [50, 125000], bench: [20, 60000] }
const directory = process.argv[2]

async function enter(page, opening = 'gate') {
  await page.waitForFunction(
    () =>
      window.shot &&
      shot.scene.getObjectByName('River Gate landscape')?.children.every((object) =>
        [object.material].flat().every((m) => !m?.map || m.map.image),
      ),
  )
  const info = await page.evaluate(() => {
    const { scene, camera, renderer } = shot
    const sheets = new Set(
      scene.getObjectByName('River Gate landscape').children.flatMap((o) =>
        [o.material].flat().map((m) => m?.map?.image?.src?.split('/').pop()),
      ),
    )
    return {
      spawn: camera.position.toArray(),
      yaw: camera.rotation.y,
      pitch: camera.rotation.x,
      fov: camera.fov,
      buffer: [renderer.domElement.width, renderer.domElement.height],
      meadow: sheets.has('meadow.webp'),
      valley: sheets.has('vale.png'),
    }
  })
  const [x, z, yaw, pitch] = views[opening]
  assert.deepEqual(info.spawn, [x, 1.59, z])
  assert.ok(Math.abs(info.yaw - yaw) < 1e-6 && Math.abs(info.pitch - pitch) < 1e-6)
  assert.equal(info.fov, 56)
  assert.ok(info.meadow && info.valley)
  console.log('Performance', info.buffer)
}

async function checkGround(page) {
  // Read the same channels as the terrain shader, including the sign of Z.
  const { marks, floor } = await page.evaluate(() => {
    const ground = shot.scene.children.find((o) =>
      o.material?.map?.image?.src?.endsWith('/dirt_floorDiffuse.jpg'),
    )
    const { uniforms } = shot.renderer.properties.get(ground.material)
    const c = uniforms.ao.value.image.getContext('2d')
    const marks = [
      [0, 4.3],
      [-0.28, 7],
      [0.76, 11.56],
      [1.97, 15.4],
    ].map(([x, z]) => {
      const print = (offset) => c.getImageData(512 + (x + offset) * 16, 512 + z * 16, 1, 1).data[2]
      return [print(-0.76), print(0), print(0.76)]
    })
    // The local texture spans 22 metres, with +Z down the image.
    const map = uniforms.localLight.value
    const local = map.image.getContext('2d')
    const sample = (x, z) => Array.from(local.getImageData(
      map.image.width * (x / 22 + 0.5), map.image.height * (z / 22 + 0.5), 1, 1,
    ).data)
    const floor = {
      flipY: map.flipY,
      aisle: sample(0, 1),
      stump: sample(-1.72, 0.46),
      // Two metres of vertical drop project 2.7 m left and 3.92 m forward.
      window: sample(.52, -.37),
      mullion: sample(-.24, -.37),
      side: sample(2.30, 1.72),
      lantern: sample(-2.33, -2.96),
    }
    return { marks, floor }
  })
  for (const [left, middle, right] of marks) {
    assert.ok(Math.min(left, right) > 120 && middle < 60, JSON.stringify(marks))
  }
  assert.equal(floor.flipY, false)
  assert.ok(floor.aisle[0] > 230 && floor.stump[0] < 80, 'Contact shadow under the anvil')
  assert.ok(floor.window[1] > floor.mullion[1] + 40 && floor.side[1] > 60, 'Projected window light')
  assert.ok(floor.lantern[2] > 160 && floor.lantern[1] < 10 && floor.window[2] < 10, 'Separate lamplight')
  return floor
}

async function checkSky(page) {
  // Render across both wraps without trees in front. Read adjacent columns
  // over the whole horizon so a one-pixel crack cannot hide behind a branch.
  const steps = await page.evaluate(() => {
    const { scene, camera, renderer, draw } = shot
    const field = scene.getObjectByName('River Gate landscape')
    const domes = field.children.filter((o) => o.material?.map?.image?.src?.endsWith('/vale.png'))
    const hidden = [...scene.children, ...field.children].filter((o) => o.visible && o !== field && !domes.includes(o))
    for (const o of hidden) o.visible = false
    const gl = renderer.getContext()
    const count = 100,
      pixels = new Uint8Array(count * 3 * 4)
    const differences = domes.map((dome) => {
      camera.position.copy(dome.position)
      camera.rotation.set(0, dome.rotation.y + dome.geometry.parameters.phiStart + Math.PI / 2, 0, 'YXZ')
      draw(scene, camera)
      gl.readPixels(
        Math.floor(gl.drawingBufferWidth / 2) - 1,
        Math.floor(gl.drawingBufferHeight / 2) - count / 2,
        3,
        count,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        pixels,
      )
      let total = 0
      for (let i = 0; i < pixels.length; i += 4) {
        if (i % 12 === 8) continue
        for (let j = i; j < i + 3; j++) total += Math.abs(pixels[j] - pixels[j + 4])
      }
      return total / (6 * count)
    })
    for (const o of hidden) o.visible = true
    return differences
  })
  assert.equal(steps.length, 2)
  console.log('Mean RGB step over each wrap', steps)
  assert.ok(steps.every((step) => step > 0 && step < 8))
}

// Strafe in small steps over the wheel marks just inside the gate, then
// return to the first pose. Read the road below the fence within one frame
// so smoke and fire animation cannot contaminate the comparison.
async function checkMotion(page) {
  const deltas = await page.evaluate(() => {
    const { camera, scene, renderer, draw } = shot
    const gl = renderer.getContext()
    const strip = (x) => {
      camera.position.set(x, 1.59, 7.9)
      camera.rotation.set(-0.49, 3.06, 0, 'YXZ')
      draw(scene, camera)
      const data = new Uint8Array(160 * 48 * 4)
      gl.readPixels(
        Math.floor(gl.drawingBufferWidth / 2) - 80,
        8,
        160,
        48,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        data,
      )
      return data
    }
    const first = strip(0.3)
    return [0.297, 0.303, 0.3].map((x) => {
      const next = strip(x)
      return next.reduce((sum, v, i) => sum + Math.abs(v - first[i]), 0) / (160 * 48 * 3)
    })
  })
  console.log('Road RGB change after left, right and return', deltas)
  assert.ok(deltas[0] < 5 && deltas[1] < 5)
  assert.equal(deltas[2], 0)
}

// Draw twice before the next animation tick. A caller-owned scissor that
// covers the full canvas bypasses the optimisation for a pixel reference.
async function checkLandscape(page) {
  const matches = await page.evaluate(poses => {
    const { camera, scene, renderer, draw } = shot
    const landscape = scene.getObjectByName('River Gate landscape')
    const gl = renderer.getContext(), canvas = renderer.domElement
    const frame = () => {
      draw(scene, camera)
      const pixels = new Uint8Array(canvas.width * canvas.height * 4)
      gl.readPixels(0, 0, canvas.width, canvas.height, gl.RGBA, gl.UNSIGNED_BYTE, pixels)
      return pixels
    }
    const difference = {}
    for (const [name, [x, z, yaw, pitch]] of Object.entries(poses)) {
      camera.position.set(x, 1.59, z)
      camera.rotation.set(pitch, yaw, 0, 'YXZ')
      const clipped = frame()
      const visible = landscape.visible
      if (renderer.getScissorTest()) throw Error('Scissor left enabled')
      renderer.setScissor(0, 0, canvas.clientWidth + 1, canvas.clientHeight + 1)
      renderer.setScissorTest(true)
      const full = frame()
      if (!renderer.getScissorTest() || !landscape.visible) throw Error('Missing full reference')
      renderer.setScissorTest(false)
      const max = clipped.reduce((d, v, i) => Math.max(d, Math.abs(v - full[i])), 0)
      difference[name] = { visible, max }
    }
    return difference
  }, { centre: views.centre, anvil: views.anvil, refine: views.refine, bench: views.bench, reverse: views.reverse })
  for (const [name, { visible, max }] of Object.entries(matches)) {
    assert.equal(visible, !['refine', 'bench'].includes(name))
    assert.ok(max <= 2, name + ' differs from full landscape by ' + max)
  }
  console.log('Culled, window and open door views agree with full landscape')
}

async function capture(page, name) {
  const { url, calls, triangles } = await page.evaluate(({ pose, save }) => {
    const [x, z, yaw, pitch] = pose
    const { scene, camera, renderer, draw } = shot
    camera.position.set(x, 1.59, z)
    camera.rotation.set(pitch, yaw, 0, 'YXZ')
    draw(scene, camera)
    const { calls, triangles } = renderer.info.render
    return { calls, triangles, url: save ? renderer.domElement.toDataURL() : null }
  }, { pose: views[name], save: !!directory })
  console.log(name, calls, 'calls', triangles, 'triangles')
  assert.ok(calls > 0 && triangles > 0)
  if (budgets[name]) {
    const [maxCalls, maxTriangles] = budgets[name]
    assert.ok(calls < maxCalls && triangles < maxTriangles,
      name + ' exceeded its Performance budget of ' + maxCalls + ' draws and ' + maxTriangles + ' triangles')
  }
  if (directory)
    fs.writeFileSync(path.join(directory, name + '.png'), Buffer.from(url.split(',')[1], 'base64'))
}

;(async () => {
  const browser = await chromium.launch({
    executablePath:
      process.env.CHROMIUM_PATH ||
      (fs.existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined),
    args: ['--enable-unsafe-swiftshader', '--no-sandbox'],
  })
  try {
    if (directory) fs.mkdirSync(directory, { recursive: true })
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 })
    const errors = []
    page.setDefaultTimeout(90000)
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text())
    })
    // Observe the real renderer from the test. The game has no debug camera.
    await page.addInitScript(() => {
      localStorage.setItem('makers-workshop-graphics', 'low')
      localStorage.setItem('makers-sound', 'off')
      window.__THREE_DEVTOOLS__ = new EventTarget()
      __THREE_DEVTOOLS__.addEventListener('observe', ({ detail: renderer }) => {
        if (renderer.domElement?.id !== 'walkCanvas') return
        const draw = renderer.render.bind(renderer)
        renderer.render = (scene, camera) => {
          if (!window.shot && camera.isPerspectiveCamera && scene.fog)
            window.shot = { scene, camera: camera.clone(), renderer, draw }
          draw(scene, camera)
        }
      })
    })
    await page.goto(workshopUrl())
    await enter(page)
    const floor = await checkGround(page)
    await checkSky(page)
    await checkMotion(page)
    await checkLandscape(page)
    for (const name of Object.keys(views)) if (name !== 'apprentice') await capture(page, name)
    await page.reload()
    await enter(page)
    assert.deepEqual(await checkGround(page), floor)
    await checkSky(page)
    await checkMotion(page)
    await page.evaluate(() => localStorage.removeItem('makers-career-v2'))
    await startGuided(page)
    await enter(page, 'apprentice')
    await capture(page, 'apprentice')
    assert.deepEqual(await checkGround(page), floor)
    assert.deepEqual(errors, [])
    console.log('River Gate scenery and reload passed')
  } finally {
    await browser.close()
  }
})()
