const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { chromium } = require('playwright')

// World x, z, yaw and pitch in radians at standing eye height. An optional
// directory argument writes the actual drawing buffers for visual review.
const views = {
  gate: [-1.48, 10.43, -0.202, -0.058],
  yard: [0.3, 7.9, 3.06, -0.078],
  forge: [-1.72, 1.85, -2.61, -0.053],
  south: [-1.48, 10.43, Math.PI, -0.023],
  bend: [-6.4, 10.6, 2.72, -0.138],
  west: [-5.9, 8.6, 1.69, -0.027],
  east: [6.5, 9.4, -1.41, -0.08],
  trade: [3.28, -2.18, -0.52, -0.05],
  ground: [-1.48, 10.43, -0.202, -0.6],
}
const directory = process.argv[2]

async function enter(page) {
  await page.waitForSelector('#shop:not([hidden])')
  if (await page.isVisible('#shut')) await page.click('#shut')
  await page.waitForFunction(
    () =>
      window.shot &&
      shot.scene.children.every((object) =>
        [object.material].flat().every((m) => !m?.map || m.map.image),
      ),
  )
  const info = await page.evaluate(() => {
    const { scene, camera, renderer } = shot
    const sheets = new Set(
      scene.children.flatMap((o) =>
        [o.material].flat().map((m) => m?.map?.image?.src?.split('/').pop()),
      ),
    )
    return {
      spawn: camera.position.toArray(),
      fov: camera.fov,
      buffer: [renderer.domElement.width, renderer.domElement.height],
      meadow: sheets.has('meadow.webp'),
      valley: sheets.has('vale.png'),
    }
  })
  assert.deepEqual(info.spawn, [-1.48, 1.59, 10.43])
  assert.equal(info.fov, 56)
  assert.ok(info.meadow && info.valley)
  console.log('Performance', info.buffer)
}

async function checkGround(page) {
  // Read the same channels as the terrain shader, including the sign of Z.
  const marks = await page.evaluate(() => {
    const ground = shot.scene.children.find((o) =>
      o.material?.map?.image?.src?.endsWith('/dirt_floorDiffuse.jpg'),
    )
    const shader = { uniforms: {}, fragmentShader: '' }
    ground.material.onBeforeCompile(shader)
    const c = shader.uniforms.ao.value.image.getContext('2d')
    return [
      [0, 4.3],
      [-0.28, 7],
      [0.76, 11.56],
      [1.97, 15.4],
    ].map(([x, z]) => {
      const print = (offset) => c.getImageData(512 + (x + offset) * 16, 512 + z * 16, 1, 1).data[2]
      return [print(-0.76), print(0), print(0.76)]
    })
  })
  for (const [left, middle, right] of marks) {
    assert.ok(Math.min(left, right) > 120 && middle < 60, JSON.stringify(marks))
  }
}

async function checkSky(page) {
  // Render across both wraps without trees in front. Read adjacent columns
  // over the whole horizon so a one-pixel crack cannot hide behind a branch.
  const steps = await page.evaluate(() => {
    const { scene, camera, renderer, draw } = shot
    const domes = scene.children.filter((o) => o.material?.map?.image?.src?.endsWith('/vale.png'))
    const hidden = scene.children.filter((o) => o.visible && !domes.includes(o))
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

async function capture(page, name) {
  const { url, calls, triangles } = await page.evaluate(([x, z, yaw, pitch]) => {
    const { scene, camera, renderer, draw } = shot
    camera.position.set(x, 1.59, z)
    camera.rotation.set(pitch, yaw, 0, 'YXZ')
    draw(scene, camera)
    const { calls, triangles } = renderer.info.render
    return { calls, triangles, url: renderer.domElement.toDataURL() }
  }, views[name])
  console.log(name, calls, 'calls', triangles, 'triangles')
  assert.ok(calls > 0 && triangles > 0)
  if (directory)
    fs.writeFileSync(path.join(directory, name + '.png'), Buffer.from(url.split(',')[1], 'base64'))
  return url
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
    await require('./career-fixture.cjs').legacyOpening(page)
    await page.goto(require('./career-fixture.cjs').workshopUrl())
    await enter(page)
    await checkGround(page)
    await checkSky(page)
    await checkMotion(page)
    for (const name of Object.keys(views)) await capture(page, name)
    await page.reload()
    await enter(page)
    await checkGround(page)
    await checkSky(page)
    await checkMotion(page)
    assert.deepEqual(errors, [])
    console.log('River Gate scenery and reload passed')
  } finally {
    await browser.close()
  }
})()
