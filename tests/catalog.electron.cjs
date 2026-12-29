'use strict';
// Test a real startup in an isolated profile with all gallery traffic served
// from fixtures. No remote games or repository scripts are run.
const { app, BrowserWindow, session } = require('electron');
const { once } = require('node:events');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { setTimeout: delay } = require('node:timers/promises');
const { SITE, REPOSITORY, GALLERY } = require('../src/catalog.cjs');
const root = path.resolve(__dirname, '..');
const base = path.join(root, 'build');
fs.mkdirSync(base, { recursive: true });
const profile = fs.mkdtempSync(path.join(base, 'startup-'));
app.setPath('userData', profile);
app.setPath('sessionData', profile);
const ghost =
  '<article class="card"><h2><a href="ridgeline/">Ghost Commander</a></h2><ul class="tags"><li>Game</li></ul></article>';
const provisional =
  '<article class="card"><div class="body"><h2><a href="new-star-game/">New Star &amp; Moon</a></h2><div class="meta"><ul class="tags"><li>Browser app</li></ul></div></div></article>';
let site = process.env.PAGES_FIXTURE
  ? fs.readFileSync(process.env.PAGES_FIXTURE, 'utf8')
  : ghost + provisional;
const title =
  '<article class="card"><div class="thumb"><img src="assets/test.png"></div><h2><a href="asteroid/">Rock &lt;b&gt;test&lt;/b&gt;</a></h2><ul class="tags"><li>Game</li></ul></article>';
const ignored =
  '<article class="card"><h2><a href="https://ignored.example/play/">External</a></h2><ul class="tags"><li>Game</li></ul></article>';
const imageURL = SITE + '/assets/test.png';
const seen = [];
let offline = false;
const setup = app.whenReady().then(() => {
  const partition = session.fromPartition('midnight-catalog', { cache: false });
  partition.protocol.handle('https', (req) => {
    seen.push([req.url, req.headers.get('cookie')]);
    if (offline) return new Response('Offline', { status: 503 });
    if (req.url === imageURL)
      return new Response(fs.readFileSync(path.join(root, 'assets', 'midnight.png')), {
        headers: { 'Content-Type': 'image/png' },
      });
    if (req.url === REPOSITORY) return new Response(ghost + title + ignored);
    if (req.url === GALLERY) return new Response(site, { headers: { 'Content-Type': 'text/html' } });
    return new Response('Unknown', { status: 404 });
  });
});
require(path.join(process.env.APP_ASAR || root, 'src', 'main.cjs'));
async function eventually(fn, label) {
  const deadline = Date.now() + 9000;
  do {
    if (await fn()) return;
    await delay(55);
  } while (Date.now() < deadline);
  throw Error('Timed out waiting for ' + label);
}
async function run() {
  await setup;
  const win = BrowserWindow.getAllWindows()[0],
    shell = win.webContents;
  if (shell.isLoadingMainFrame()) await once(shell, 'did-finish-load');
  const js = (code) => shell.executeJavaScript(code);
  const action = async (name, args = {}) => {
    const value = await js(
      'window.midnight.action(' + JSON.stringify(name) + ',' + JSON.stringify(args) + ')'
    );
    if (value?.failure) throw Error(value.failure);
    return value;
  };
  const state = () => action('state');
  const setting = (key, value) => action('setting', { key, value });
  await eventually(async () => !(await state()).discovery.busy, 'startup check');
  const before = await state();
  assert.deepEqual(seen.map((x) => x[0]).sort(), [GALLERY, REPOSITORY, imageURL].sort());
  assert.ok(seen.every((x) => x[1] === null));
  assert.equal(before.tabs.length, 1);
  assert.equal(win.contentView.children.length, 0);
  assert.equal(before.catalog.added, 2);
  assert.equal(before.games.length, 9);
  const automatic = before.games.find((g) => g.url === SITE + '/new-star-game/');
  const game = before.games.find((g) => g.url === SITE + '/asteroid/');
  assert.equal(automatic.name, 'New Star & Moon');
  assert.equal(game.name, 'Rock <b>test</b>');
  assert.ok(game.art);
  assert.equal(await js("document.querySelectorAll('.new-game').length"), 2);
  assert.equal(await js("document.querySelectorAll('.card-label b b').length"), 0);
  await eventually(
    () => js("document.querySelector('img[data-cached]')?.naturalWidth > 0"),
    'cached art in renderer'
  );
  await action('edit', { id: automatic.id, name: 'My Star', hidden: true, mode: 'run' });
  await action('favorite', { id: automatic.id });
  await action('discover');
  let updated = await state();
  assert.equal(updated.catalog.added, 0);
  assert.equal(updated.games.length, 9);
  const kept = updated.games.find((g) => g.id === automatic.id);
  assert.deepEqual([kept.name, kept.favorite, kept.hidden, kept.background], ['My Star', true, true, 'run']);
  assert.equal(seen.filter((x) => x[0] === imageURL).length, 1);
  await setting('autoDiscover', false);
  await setting('includeApps', false);
  offline = true;
  await action('discover');
  const failure = await state();
  assert.match(failure.discovery.error, /could not refresh/i);
  assert.deepEqual(failure.games, updated.games);
  assert.deepEqual(failure.catalog, updated.catalog);
  offline = false;
  await action('page', { page: 'settings' });
  await js("document.querySelector('[data-cmd=discover]').click()");
  await eventually(async () => {
    const data = await state();
    return !data.discovery.busy && !data.discovery.error && data.catalog.found === updated.catalog.found - 1;
  }, 'manual check with game tags only');
  console.log(
    'PASS startup, automatic Pages cards, no duplicate or auto-opened tabs, cached artwork, edits, offline fallback and manual refresh.'
  );
  await setting('trustedOnly', true);
  await setting('blockDownloads', true);
  const slot = session.fromPartition('persist:slot-main-' + game.id);
  let requests = [];
  slot.protocol.handle('https', (req) => {
    requests.push(req.url);
    return new Response(
      '<!doctype html><title>Rock</title><a id=out href="https://outside.example/">Exit</a>',
      { headers: { 'content-type': 'text/html' } }
    );
  });
  await action('launch', { id: game.id });
  const guest = win.contentView.children.find((c) => c.getVisible()).webContents;
  await eventually(() => guest.getURL() === game.url && !guest.isLoading(), 'game launch');
  assert.equal((await state()).games.find((g) => g.id === game.id).unplayed, undefined);
  assert.equal(await guest.executeJavaScript('typeof window.midnight'), 'undefined');
  await guest.executeJavaScript("document.getElementById('out').click()");
  await eventually(
    () => js("document.querySelector('#notice').textContent.includes('outside.example')"),
    'blocked link notice'
  );
  assert.equal(guest.getURL(), game.url);
  assert.equal(requests.filter((url) => !url.startsWith(SITE + '/')).length, 0);
  const download = new Promise((resolve) =>
    slot.once('will-download', (event) => {
      resolve(event.defaultPrevented);
      event.preventDefault();
    })
  );
  await guest.executeJavaScript(
    "const a=document.createElement('a');a.download='test.txt';a.href='data:text/plain,fixture';document.body.append(a);a.click()",
    true
  );
  assert.equal(await Promise.race([download, delay(4500, false)]), true);
  await guest.executeJavaScript("localStorage.setItem('level','5')");
  await action('backup');
  const record = (await state()).records.find((r) => r.game === game.id);
  assert.ok(record);
  await action('close', { id: (await state()).active });
  slot.protocol.unhandle('https');
  await action('restore', { id: record.id });
  await action('page', { page: 'saves', id: game.id });
  assert.ok(await js("document.querySelector('.versions').textContent.includes('Rock <b>test</b>')"));
  console.log(
    'PASS isolated game, navigation and download controls, save page and restore for an automatically discovered game.'
  );
  // A newly published game with no thumbnail can be the last played game too.
  await action('edit', { id: automatic.id, hidden: false });
  const blank = session.fromPartition('persist:slot-main-' + automatic.id);
  blank.protocol.handle(
    'https',
    () => new Response('<title>My Star</title>', { headers: { 'Content-Type': 'text/html' } })
  );
  await action('launch', { id: automatic.id });
  await eventually(
    async () => (await state()).tabs.some((t) => t.game === automatic.id && !t.loading),
    'automatic launch'
  );
  await action('close', { id: (await state()).active });
  await action('page', { page: 'library' });
  await eventually(
    () => js("document.querySelector('.hero .night-art')?.naturalWidth > 0"),
    'local cover in Last played'
  );
  assert.equal(await js("document.querySelector('.hero h2').innerText"), 'My Star');
  assert.match(await js("document.querySelector('.hero .kicker').textContent"), /Last played/);
  await delay(300);
  fs.writeFileSync(path.join(base, 'fixture-cover.png'), (await win.capturePage()).toPNG());
  site = site
    .replace(
      '<h2><a href="new-star-game/">',
      '<div class="thumb"><img src="assets/test.png"></div><h2><a href="new-star-game/">'
    )
    .replace('<li>Browser app</li>', '<li>Game</li>');
  await action('discover');
  const refreshed = (await state()).games.find((g) => g.id === automatic.id);
  assert.equal(refreshed.catalogKind, 'game');
  assert.equal(refreshed.name, 'My Star');
  assert.equal(refreshed.art, game.art);
  assert.equal(refreshed.unplayed, undefined);
  await eventually(
    () => js("document.querySelector('.hero img[data-cached]')?.naturalWidth > 0"),
    'published artwork'
  );
  console.log('PASS Last played fallback and promoted Game listing with new gallery artwork.');
  win.close();
}
run().catch((e) => {
  console.error(e);
  app.exit(1);
});
