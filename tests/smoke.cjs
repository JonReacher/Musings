'use strict';

// Exercise the real renderer bridge, guest views and storage using a fresh
// profile. Only the bundled game and a loopback HTTP fixture are opened.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { setTimeout: sleep } = require('node:timers/promises');
const { spawnSync } = require('node:child_process');
const { localGame } = require('../src/library.cjs');

const root = path.resolve(__dirname, '..');
const build = path.join(root, 'build');
fs.mkdirSync(build, { recursive: true });
const native = !!process.versions.electron;
const dir = native ? null : fs.mkdtempSync(path.join(build, 'smoke-'));
if (!native)
  for (const folder of [dir, path.join(dir, 'lifecycle')]) {
    const library = new (require('../src/library.cjs').Library)(folder);
    library.data.settings.autoDiscover = false;
    library.save();
  }
const linuxArgs = process.platform === 'linux' ? ['--no-sandbox'] : [];
let app, page;

async function eventually(label, check, limit = 10000) {
  const deadline = Date.now() + limit;
  do {
    const value = await check();
    if (value) return value;
    await sleep(50);
  } while (Date.now() < deadline);
  throw Error('Timed out waiting for ' + label);
}

async function start() {
  // The sandbox exception applies only to test runs on headless Linux.
  const { _electron } = require('playwright-core');
  const args = [...linuxArgs, '--user-data-dir=' + dir, process.env.APP_ASAR || root];
  app = await _electron.launch({ args, cwd: root, executablePath: require('electron'), timeout: 20000 });
  assert.equal(await app.evaluate(({ app }) => app.getPath('userData')), dir);
  page = await app.firstWindow();
  page.on('pageerror', (err) => console.error('Shell error:', err.message));
  await page.waitForFunction(() => typeof window.midnight?.action === 'function', null, { timeout: 10000 });
}

async function invoke(name, options = {}) {
  return page.evaluate(([name, args]) => window.midnight.action(name, args), [name, options]);
}
async function act(name, options) {
  const result = await invoke(name, options);
  if (result?.failure) throw Error(name + ' failed: ' + result.failure);
  return result;
}
const state = () => act('state');
const setting = (key, value) => act('setting', { key, value });
const tab = (s, id = s.active) => s.tabs.find((t) => t.id === id);

async function launch(id = 'star', url = localGame) {
  await act('launch', { id });
  const active = await eventually('game page load', async () => {
    const t = tab(await state());
    if (t.error) throw Error('Game failed to load: ' + t.error);
    if (t.game === id && t.url === url && !t.loading) return t;
  });
  const wc = await eventually('visible game guest', () =>
    app.evaluate(({ BrowserWindow }, url) => {
      const children = BrowserWindow.getAllWindows()[0].contentView.children;
      return children.find((c) => c.getVisible() && c.webContents?.getURL() === url)?.webContents.id;
    }, url)
  );
  const run = (fn) =>
    app.evaluate(
      ({ webContents }, [id, code]) => webContents.fromId(id).executeJavaScript(code),
      [wc, '(' + fn.toString() + ')()']
    );
  if (id === 'star')
    await eventually('Starfall save initialization', () => run(() => !!localStorage.getItem('starfall.v1')));
  assert.equal(await run(() => typeof window.midnight), 'undefined');
  assert.equal(await run(() => typeof window.require), 'undefined');
  return { id: active.id, run, wc };
}

async function checkTabs(t) {
  const original = await state();
  await act('launch', { id: 'star' });
  assert.equal((await state()).tabs.length, original.tabs.length, 'Relaunch focuses the existing tab');
  await act('new');
  const other = tab(await state());
  assert.notEqual(other.id, t.id);
  await act('close', { id: other.id });
  await act('activate', { id: t.id });
  await eventually('active game', async () => !tab(await state()).frozen);
  for (const immersive of [true, false]) {
    await app.evaluate(({ webContents }, id) => {
      const contents = webContents.fromId(id);
      contents.focus();
      for (const type of ['keyDown', 'keyUp']) contents.sendInputEvent({ type, keyCode: 'F11' });
    }, t.wc);
    await eventually('F11 fullscreen = ' + immersive, async () => (await state()).immersive === immersive);
  }
  console.log('Game launch, tab reuse, tab close and F11 passed.');
}

async function checkBackground(t) {
  await setting('background', 'pause');
  // Only read the timer history after resuming. Evaluating JavaScript in
  // a suspended renderer can either time out or wake it up.
  await t.run(() => {
    window.probe = { frames: [], timers: [] };
    function frame() {
      probe.frames.push(Date.now());
      requestAnimationFrame(frame);
    }
    frame();
    setInterval(() => probe.timers.push(Date.now()), 40);
  });
  await eventually('active frame and timer probes', () =>
    t.run(() => probe.frames.length > 4 && probe.timers.length > 4)
  );
  await act('page', { page: 'settings' });
  await eventually('game suspension', async () => tab(await state(), t.id).frozen);
  const after = Date.now() + 100;
  await sleep(1380);
  const before = Date.now();
  await act('activate', { id: t.id });
  await eventually('game resume', async () => !tab(await state()).frozen);
  await eventually('resumed frames and timers', async () => {
    const latest = await t.run(() => [probe.frames.at(-1), probe.timers.at(-1)]);
    return latest.every((x) => x > before);
  });
  const history = await t.run(() => probe);
  for (const [kind, events] of Object.entries(history)) {
    assert.ok(
      events.every((x) => x < after || x > before),
      kind + ' fired during suspension'
    );
  }
  // A game override should take precedence over the global preference.
  await act('edit', { id: 'star', mode: 'run' });
  await act('page', { page: 'settings' });
  const start = Date.now();
  await sleep(800);
  assert.equal(tab(await state(), t.id).frozen, false);
  const end = Date.now();
  await act('activate', { id: t.id });
  const timers = await t.run(() => probe.timers);
  assert.ok(timers.filter((x) => x > start && x < end).length > 3, 'Background run should allow timers');
  console.log('Paused animation and timers, resumed activity and per-game run override passed.');
}

async function checkStorage(t) {
  const owner = (await state()).profile;
  await t.run(() => localStorage.setItem('smoke-level', '8'));
  await act('backup');
  const manual = (await state()).records.find((r) => r.type === 'Manual' && r.game === 'star');
  assert.equal(manual?.profile, owner);
  assert.match((await invoke('restore', { id: manual.id })).failure, /close/i);
  await t.run(() => localStorage.setItem('smoke-level', '13'));
  await act('close', { id: t.id });
  assert.ok((await state()).records.some((r) => r.type === 'Auto' && r.game === 'star'));
  await act('restore', { id: manual.id });
  const safety = (await state()).records.find((r) => r.type === 'Safety' && r.game === 'star');
  assert.ok(safety, 'Restoring creates a safety copy');
  const restored = await launch();
  assert.equal(await restored.run(() => localStorage.getItem('smoke-level')), '8');
  await act('profile', { name: 'Second player' });
  assert.notEqual((await state()).profile, owner);
  assert.ok((await invoke('restore', { id: manual.id })).failure, 'Other profiles cannot restore this save');
  const second = await launch();
  assert.notEqual(second.wc, restored.wc);
  assert.equal(await second.run(() => localStorage.getItem('smoke-level')), null);
  await second.run(() => localStorage.setItem('smoke-level', '21'));
  await act('close', { id: second.id });
  await act('profile', { id: owner });
  await act('activate', { id: restored.id });
  assert.equal(await restored.run(() => localStorage.getItem('smoke-level')), '8');
  await act('close', { id: restored.id });
  await act('restore', { id: safety.id });
  assert.equal(await (await launch()).run(() => localStorage.getItem('smoke-level')), '13');
  console.log('Automatic and manual backups, restore, safety copy and profile isolation passed.');
}

// Portal games often share an origin. Verify that each registered game
// keeps its own data and can restore a backup without contacting the site.
async function checkCustomGames() {
  const server = require('node:http').createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end('<!doctype html><title>Loopback game</title>');
  });
  server.listen(0, '127.0.0.1');
  await require('node:events').once(server, 'listening');
  const host = 'http://127.0.0.1:' + server.address().port;
  async function add(name) {
    const url = host + '/' + name + '/';
    await act('add', { name, url });
    return (await state()).games.find((g) => g.url === url);
  }
  try {
    const first = await add('one');
    const second = await add('two');
    const a = await launch(first.id, first.url);
    // Serve every HTTPS request in memory. This exercises the real network
    // filter without any network traffic to third-party ad services.
    await app.evaluate(({ webContents }, id) => {
      webContents
        .fromId(id)
        .session.protocol.handle(
          'https',
          () => new Response('window.testAd = true', { headers: { 'Content-Type': 'text/javascript' } })
        );
    }, a.wc);
    const requestAd = () =>
      a.run(
        () =>
          new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = 'https://ad.doubleclick.net/test.js';
            script.onload = () => resolve(window.testAd);
            script.onerror = () => resolve(false);
            document.head.appendChild(script);
          })
      );
    assert.equal(await requestAd(), false);
    assert.equal(tab(await state()).blocked, 1);
    await setting('ads', false);
    assert.equal(await requestAd(), true);
    await setting('ads', true);
    await app.evaluate(({ webContents }, id) => {
      webContents.fromId(id).session.protocol.unhandle('https');
    }, a.wc);
    console.log(
      'Loopback game blocked the synthetic ad with protection on and loaded it with protection off.'
    );
    await a.run(() => localStorage.setItem('slot', 'original'));
    await act('backup');
    const save = (await state()).records.find((r) => r.type === 'Manual' && r.game === first.id);
    assert.ok(save);
    await a.run(() => localStorage.setItem('slot', 'modified'));
    await act('close', { id: a.id });
    const b = await launch(second.id, second.url);
    assert.equal(await b.run(() => localStorage.getItem('slot')), null);
    await b.run(() => localStorage.setItem('slot', 'second'));
    await act('restore', { id: save.id });
    assert.equal(await b.run(() => localStorage.getItem('slot')), 'second');
    await act('close', { id: b.id });
    const restored = await launch(first.id, first.url);
    assert.equal(await restored.run(() => localStorage.getItem('slot')), 'original');
    await act('close', { id: restored.id });
    console.log('Same-origin web games use separate storage and restore independently.');
  } finally {
    server.close();
    server.closeAllConnections();
  }
}

async function checkPersistence() {
  await setting('accent', 'violet');
  await act('edit', { id: 'star', mode: 'run' });
  await setting('background', 'limit');
  await app.close();
  app = null;
  await start();
  const s = await state();
  assert.equal(s.settings.accent, 'violet');
  assert.equal(s.settings.background, 'limit');
  assert.equal(s.games.find((g) => g.id === 'star').background, 'run');
  assert.equal(s.profiles.length, 2);
  assert.equal(await (await launch()).run(() => localStorage.getItem('smoke-level')), '13');
  console.log('Settings, profile list and game progress survived a restart.');
}

// Playwright forces focus for every connected target. This prevents Chromium
// from suspending hidden web contents. Use the same renderer bridge in a
// separate Electron invocation to test the actual desktop lifecycle.
async function nativeBackground() {
  const { app, BrowserWindow } = require('electron');
  const profile = app.getPath('userData');
  assert.equal(path.dirname(path.dirname(profile)), build);
  assert.equal(path.basename(profile), 'lifecycle');
  require(path.join(process.env.APP_ASAR || root, 'src', 'main.cjs'));
  await app.whenReady();
  const win = BrowserWindow.getAllWindows()[0];
  const shell = win.webContents;
  if (shell.isLoadingMainFrame()) await require('node:events').once(shell, 'did-finish-load');
  page = {
    evaluate: (fn, args) => shell.executeJavaScript('(' + fn.toString() + ')(' + JSON.stringify(args) + ')'),
  };
  await act('launch', { id: 'star' });
  const id = (await state()).active;
  const guest = win.contentView.children[0].webContents;
  await eventually('local game', () => guest.getURL() === localGame && !guest.isLoading());
  const run = (fn) => guest.executeJavaScript('(' + fn.toString() + ')()');
  await checkBackground({ id, run });
}

async function test() {
  try {
    const args = [...linuxArgs, '--user-data-dir=' + path.join(dir, 'lifecycle'), __filename];
    const child = spawnSync(require('electron'), args, { timeout: 35000, encoding: 'utf8' });
    if (child.error) throw child.error;
    if (child.status !== 0) throw Error(child.stderr || 'Background probe failed');
    process.stdout.write(child.stdout);
    await start();
    const t = await launch();
    await checkTabs(t);
    await checkStorage(t);
    await checkPersistence();
    await checkCustomGames();
  } finally {
    if (app) await app.close();
    fs.rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }
}
if (native) {
  const { app } = require('electron');
  nativeBackground().then(
    () => app.exit(0),
    (err) => {
      console.error(err);
      app.exit(1);
    }
  );
} else {
  test().catch((err) => {
    console.error(err);
    process.exitCode = 1;
  });
}
