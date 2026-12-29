'use strict';
// Full renderer bridge exercise with isolated profiles. Optional first argument
// is the owner's local copy of ridgeline/index.html. No external game requests.
const { _electron } = require('playwright-core');
const assert = require('node:assert/strict'),
  fs = require('node:fs'),
  path = require('node:path');
const root = path.resolve(__dirname, '..'),
  build = path.join(root, 'build');
const { Library } = require('../src/library.cjs');
fs.mkdirSync(build, { recursive: true });
const dir = fs.mkdtempSync(path.join(build, 'graphics-test-'));
const lib = new Library(dir);
lib.data.settings.autoDiscover = false;
lib.save();
const real = process.argv[2] && fs.readFileSync(process.argv[2], 'utf8');
const offline = '<div id="app" data-screen="menu"><canvas id="world"></canvas></div>';
const linux = process.platform === 'linux';
async function run() {
  const app = await _electron.launch({
    executablePath: require('electron'),
    args: [
      ...(linux ? ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] : []),
      '--user-data-dir=' + dir,
      process.env.APP_ASAR || root,
    ],
  });
  try {
    const page = await app.firstWindow();
    page.setDefaultTimeout(15000);
    const errors = [];
    page.on('pageerror', (err) => errors.push(err.message));
    const click = (sel) => page.locator(sel).first().click();
    const act = (name, args = {}) => page.evaluate(([n, a]) => window.midnight.action(n, a), [name, args]);
    const state = () => act('state');
    const guest = (code) =>
      app.evaluate(
        ({ BrowserWindow }, js) =>
          BrowserWindow.getAllWindows()[0]
            .contentView.children.find((c) => c.getVisible())
            .webContents.executeJavaScript(js),
        code
      );
    const until = async (test, ms = 22000) => {
      const deadline = Date.now() + ms;
      let s;
      do {
        s = await state();
        if (test(s)) return s;
        await page.waitForTimeout(110);
      } while (Date.now() < deadline);
      throw Error('Timeout ' + test + ' ' + JSON.stringify(s.tabs.map((t) => [t.url, t.error, t.renderer])));
    };
    const ghost = (s) => s.tabs.find((t) => t.game === 'ghost');
    await page.locator('.hero').waitFor();
    const first = await until((s) => s.graphics.checked && !s.graphics.checking);
    assert.equal(first.graphics.choice, 'amd');
    assert.equal(first.settings.ghostGraphics, 'high');
    console.log('Browser WebGL', first.graphics.renderer, 'GPU PIDs', first.graphics.pids);
    if (linux)
      assert.equal(first.graphics.renderer.kind, 'software', 'The Linux fixture should identify SwiftShader');
    await click('.stats');
    await click('[data-cmd=graphics-check]');
    await until((s) => !s.graphics.checking && s.graphics.checked > first.graphics.checked);
    await page.selectOption('[data-setting=gpuChoice]', 'system');
    await until((s) => s.settings.gpuChoice === 'system');
    assert.equal(new Library(dir).data.settings.gpuChoice, 'system');
    assert.match(await page.locator('.graphics').innerText(), /Restart required/);
    await page.selectOption('[data-setting=gpuChoice]', 'amd');
    await until((s) => s.settings.gpuChoice === 'amd');
    await app.evaluate(({ session }, html) => {
      const s = session.fromPartition('persist:slot-main-ghost');
      s.protocol.handle(
        'https',
        (req) =>
          new Response(new URL(req.url).hostname === 'jonragland.com' ? html : '', {
            headers: { 'content-type': 'text/html; charset=utf-8' },
          })
      );
    }, real || offline);
    if (real) await app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0].setSize(940, 650));
    if (real) await act('browse', { url: 'https://jonragland.com/ridgeline/?compare' });
    else await act('launch', { id: 'ghost' });
    const active = await until((s) => ghost(s)?.renderer, real ? 120000 : 22000);
    assert.ok(ghost(active).url.includes('profile=high'));
    if (!real) {
      assert.equal(ghost(active).renderer.kind, 'menu');
      // If Midnight had created a GL context in the menu, 2D would now fail.
      assert.equal(
        await guest(
          "document.querySelector('#app').dataset.screen='game'; !!document.getElementById('world').getContext('2d')"
        ),
        true
      );
      await until((s) => ghost(s)?.renderer?.kind === 'cpu');
      assert.equal(await page.locator('.gpu-badge strong').innerText(), 'CPU');
      console.log('PASS untouched menu canvas and actual CPU fallback');
      const created = await guest(
        "const c=document.createElement('canvas'); c.id='world';document.querySelector('#world').replaceWith(c);const ctx=c.getContext('webgl2');!!ctx"
      );
      assert.equal(created, true);
    }
    const sample = await until((s) => ['gl', 'software'].includes(ghost(s)?.renderer?.kind), 45000);
    const record = ghost(sample).renderer;
    console.log('Game sample', record);
    if (linux) assert.equal(record.kind, 'software');
    assert.equal(await guest("document.querySelector('#world').getContext('webgl2').isContextLost()"), false);
    assert.equal(await page.locator('.gpu-badge strong').innerText(), record.vendor || 'Software');
    await click('.stats');
    await until((s) => ghost(s)?.frozen);
    await page.locator('.game-renderer').waitFor();
    assert.match(await page.locator('.game-renderer').innerText(), /Software WebGL|WebGL 2/);
    await page.mouse.move(2, 2);
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(build, 'Midnight-performance.png') });
    await click('.gpu-more summary');
    await page.waitForTimeout(200);
    await page.screenshot({ path: path.join(build, 'Midnight-verification.png') });
    const at = ghost(await state()).renderer.at;
    await page.waitForTimeout(2250);
    assert.equal(ghost(await state()).renderer.at, at);
    await app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0].setSize(940, 650));
    await page.waitForTimeout(350);
    assert.equal(
      await page.evaluate(
        () => document.querySelector('main').scrollWidth > document.querySelector('main').clientWidth
      ),
      false
    );
    assert.deepEqual(errors, []);
    console.log(
      'PASS preferences, refresh, GPU toolbar, game renderer, no context loss, pause, review and compact display.'
    );
  } finally {
    await app.close();
  }
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
