'use strict';
// Run with electron tests/upgrade.electron.cjs. ORBIT_TEST_FIXTURE may point at an Orbit 1.0 Ghost test directory.
// Always copy into a new test directory. No existing browser profile is opened in place.
const { app, BrowserWindow, session } = require('electron');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const { gzipSync } = require('node:zlib');
const { once } = require('node:events');
const { setTimeout: delay } = require('node:timers/promises');
const { Library } = require('../src/library.cjs');
const root = path.resolve(__dirname, '..');
const base = path.join(root, 'build');
fs.mkdirSync(base, { recursive: true });
const work = fs.mkdtempSync(path.join(base, 'upgrade-'));
const old = path.join(work, 'Orbit Arcade');
const next = path.join(work, 'Midnight');
const input = process.env.ORBIT_TEST_FIXTURE;
fs.mkdirSync(next);
app.setPath('appData', work);
app.setPath('userData', next);
app.setPath('sessionData', next);
if (input) {
  const fixture = path.resolve(input);
  assert.ok(fs.existsSync(path.join(fixture, 'library.json')));
  assert.ok(!work.startsWith(fixture + path.sep));
  fs.cpSync(fixture, old, { recursive: true, filter: (file) => !/^Singleton/.test(path.basename(file)) });
} else {
  const lib = new Library(old);
  const game = lib.data.games[0];
  const { createHash, randomUUID } = require('node:crypto');
  const hash = (b) => createHash('sha256').update(b).digest('hex');
  const raw = gzipSync(
    JSON.stringify({
      format: 1,
      origin: 'https://jonragland.com',
      local: [['ridgeline.squad', '["recon"]']],
      dbs: [],
    })
  );
  const id = randomUUID();
  const file = Buffer.concat([Buffer.from('ORBIT-1 ' + hash(game.url) + '\n'), raw]);
  fs.writeFileSync(path.join(old, 'Backups', id + '.orbit'), file);
  lib.data.records = [
    {
      id,
      game: game.id,
      profile: 'main',
      type: 'Manual',
      at: Date.now(),
      size: file.length,
      digest: hash(raw),
      summary: 'Squad setup · Recon lead',
    },
  ];
  lib.data.settings.accent = 'lime';
  for (const key of ['autoDiscover', 'includeApps', 'trustedOnly', 'blockDownloads'])
    delete lib.data.settings[key];
  delete lib.data.catalog;
  delete lib.data.trustedOrigins;
  lib.save();
}
const prior = JSON.parse(fs.readFileSync(path.join(old, 'library.json')));
const saved = prior.records.find((r) => r.game === 'ghost' && r.summary.includes('Recon'));
assert.ok(saved);
const source = path.join(old, 'Backups', saved.id + '.orbit');
const original = fs.readFileSync(source);
const request = app.whenReady().then(() => {
  session
    .fromPartition('midnight-catalog', { cache: false })
    .protocol.handle(
      'https',
      () =>
        new Response(
          '<article class="card"><h2><a href="ridgeline/">Ghost Commander</a></h2><ul class="tags"><li>Game</li></ul></article>'
        )
    );
});
require(path.join(process.env.APP_ASAR || root, 'src', 'main.cjs'));
async function test() {
  await request;
  assert.equal(app.getPath('userData'), old);
  assert.equal(app.getPath('sessionData'), old);
  const win = BrowserWindow.getAllWindows()[0],
    shell = win.webContents;
  if (shell.isLoadingMainFrame()) await once(shell, 'did-finish-load');
  const act = async (name, args = {}) => {
    const result = await shell.executeJavaScript(
      'window.midnight.action(' + JSON.stringify(name) + ',' + JSON.stringify(args) + ')'
    );
    if (result?.failure) throw Error(result.failure);
    return result;
  };
  const state = await act('state');
  assert.deepEqual(state.records, prior.records);
  assert.equal(state.settings.accent, prior.settings.accent);
  assert.equal(state.settings.autoDiscover, true);
  assert.equal(state.settings.includeApps, true);
  const s = session.fromPartition('persist:slot-main-ghost');
  const launch = async () => {
    s.protocol.handle(
      'https',
      () =>
        new Response('<!doctype html><title>Ghost storage</title>', {
          headers: { 'content-type': 'text/html' },
        })
    );
    await act('launch', { id: 'ghost' });
    const wc = win.contentView.children.find((c) => c.getVisible()).webContents;
    if (wc.isLoadingMainFrame()) await once(wc, 'did-finish-load');
    assert.ok(wc.getURL().startsWith('https://jonragland.com/ridgeline/'));
    const role = await wc.executeJavaScript("JSON.parse(localStorage.getItem('ridgeline.squad'))?.[0]");
    s.protocol.unhandle('https');
    return role;
  };
  if (input) {
    assert.equal(await launch(), 'support');
    await act('close', { id: (await act('state')).active });
    console.log('Previous Ghost Commander storage partition opened with its Support squad.');
  }
  await act('setting', { key: 'trustedOnly', value: true });
  await act('restore', { id: saved.id });
  assert.equal(await launch(), 'recon');
  await act('backup');
  const records = (await act('state')).records;
  const latest = records[0];
  assert.equal(latest.type, 'Manual');
  const bytes = fs.readFileSync(path.join(old, 'Backups', latest.id + '.midnight'));
  assert.equal(bytes.toString('ascii', 0, 11), 'MIDNIGHT-1 ');
  assert.deepEqual(fs.readFileSync(source), original);
  assert.ok(!fs.existsSync(path.join(next, 'library.json')));
  console.log(
    'PASS existing profile, preferences, .orbit restore, new .midnight backup and original file preservation.'
  );
  win.close();
  await delay(400);
}
test()
  .then(() => app.exit(0))
  .catch((error) => {
    console.error(error);
    app.exit(1);
  });
