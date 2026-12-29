'use strict';
const assert = require('node:assert/strict');
const test = require('node:test');
const path = require('node:path'),
  fs = require('node:fs'),
  { gzipSync } = require('node:zlib');
const { Library, parseAddress, webURL, checkSetting, gameFor, starter } = require('../src/library.cjs');
const snapshot = (role, origin = 'https://jonragland.com') =>
  gzipSync(
    JSON.stringify({ format: 1, origin, local: [['ridgeline.squad', JSON.stringify([role])]], dbs: [] })
  );
function fresh(t) {
  const base = path.resolve(__dirname, '../build');
  fs.mkdirSync(base, { recursive: true });
  const dir = fs.mkdtempSync(path.join(base, 'test-lib-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return new Library(dir);
}
test('address input, settings and matching a game by path', () => {
  assert.equal(parseAddress('jonragland.com'), 'https://jonragland.com/');
  assert.equal(parseAddress('test query'), 'https://duckduckgo.com/?q=test%20query');
  assert.equal(webURL('javascript:void(0)'), false);
  assert.equal(webURL('file:///etc/hosts'), false);
  assert.equal(webURL('https://a:b@example.com'), false);
  assert.equal(checkSetting('background', 'run'), true);
  assert.equal(checkSetting('background', 'always'), false);
  const { games } = starter();
  assert.equal(gameFor(games, 'https://jonragland.com/ridgeline/?profile=high').id, 'ghost');
  assert.equal(gameFor(games, 'https://jonragland.com/ridgeline').id, 'ghost');
  assert.equal(gameFor(games, 'https://jonragland.com/ridgeline-two/'), undefined);
});
test('manual copy restorable and transferable only to the same launcher URL', async (t) => {
  const lib = fresh(t),
    [g, other] = lib.data.games;
  const buffer = snapshot('recon');
  const entry = await lib.record(g, 'main', 'Manual', buffer);
  assert.equal(entry.summary, 'Squad setup · Recon lead');
  const file = await lib.read(entry, true);
  assert.deepEqual(lib.unwrap(g, file), buffer);
  assert.throws(() => lib.unwrap(other, file));
  await assert.rejects(lib.record(g, 'main', 'Manual', snapshot('recon', 'https://elsewhere.example')));
  assert.deepEqual(await lib.read(entry), buffer);
  file[file.length - 2] ^= 1;
  fs.writeFileSync(lib.fileFor(entry.id), file);
  await assert.rejects(lib.read(entry), /damaged/);
});
test('deduplication and version limit apply only to auto copies of a single game and profile', async (t) => {
  const lib = fresh(t),
    [g] = lib.data.games;
  lib.data.settings.retention = 3;
  const r = await lib.record(g, 'main', 'Manual', snapshot('recon'));
  assert.equal((await lib.record(g, 'main', 'Auto', snapshot('recon'))).id, r.id);
  await lib.record(g, 'main', 'Safety', snapshot('support'));
  await lib.record(g, 'other', 'Auto', snapshot('support'));
  for (let i = 0; i < 7; i++) await lib.record(g, 'main', 'Auto', snapshot(i));
  assert.equal(lib.data.records.length, 6);
  assert.equal(fs.readdirSync(lib.dir).length, 6);
  const reloaded = new Library(path.dirname(lib.dir));
  assert.equal(reloaded.data.records.length, 6);
  assert.deepEqual(await reloaded.read(r), snapshot('recon'));
});
