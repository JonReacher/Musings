'use strict';
const assert = require('node:assert/strict');
const { test } = require('node:test');
const { mkdirSync, mkdtempSync, readFileSync, rmSync, existsSync } = require('node:fs');
const path = require('node:path');
const { gzipSync } = require('node:zlib');
const { Library } = require('../src/library.cjs');
const {
  SITE,
  GALLERY,
  REPOSITORY,
  parseGallery,
  launcher,
  discover,
  merge,
  cacheCovers,
  artwork,
  coverResponse,
} = require('../src/catalog.cjs');

function create(t) {
  const base = path.resolve(__dirname, '../build');
  mkdirSync(base, { recursive: true });
  const dir = mkdtempSync(path.join(base, 'catalog-test-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  return { dir, lib: new Library(dir) };
}

const listing = (folder, title, type = 'Game', image = '') =>
  '<article class="card project">' +
  '<div class="thumb"><img src="' +
  image +
  '"></div><div class="body"><h2><a href="' +
  folder +
  '">' +
  title +
  '</a></h2>' +
  '<ul class="tags"><li>Single player</li><li>' +
  type +
  '</li></ul><a href="https://github.com/">Source</a></div></article>';
const ghost = listing('ridgeline/', 'Ghost Commander');
const automatic = listing('new%20game/', 'New &amp; <i>improved</i>', 'Browser app');
const html = ghost + automatic + listing('timer/', 'Timer', 'Tool');
const response = (text = html, mime = 'text/html') =>
  new Response(text, { headers: { 'Content-Type': mime + '; charset=UTF-8' } });
const off = () => {
  throw Error('Offline');
};

test('gallery parser handles nested titles, game tags and automatic Pages cards as inert data', () => {
  const items = parseGallery(
    html +
      '<script>' +
      listing('ignored/', 'Script') +
      '</script><template>' +
      listing('template/', 'No') +
      '</template>' +
      listing('https://other.example/fake/', 'Untrusted') +
      listing('new%20game/', 'Duplicate')
  );
  assert.deepEqual(
    [...items.values()].map(({ title, kind }) => [title, kind]),
    [
      ['Ghost Commander', 'game'],
      ['New & improved', 'app'],
      ['Timer', 'other'],
    ]
  );
  assert.equal(items.get(SITE + '/new%20game/').image, null);
  assert.throws(() => parseGallery(listing('tool/', 'Calculator', 'Tool')));
  assert.throws(() => parseGallery(' '.repeat(512 * 1024 + 1)));
});

test('only same-site top-level games and local raster cover paths are admitted', () => {
  for (const folder of [
    'play/',
    './play',
    '/play/index.html',
    SITE + '/play/',
    'https://jonragland.com:443/play',
  ]) {
    assert.equal(launcher(folder), SITE + '/play/');
  }
  for (const input of [
    '',
    '/',
    '//host.example/play/',
    'http://jonragland.com/play/',
    'https://jonragland.com.other/play/',
    'https://user@jonragland.com/path/',
    'https://jonragland.com:444/play/',
    'file:///x',
    'javascript:void(0)',
    '../play',
    'foo/%2E%2E',
    'a%2Fb',
    'foo%5Cbar',
    '/foo/bar/',
    'go?next=here',
    'foo#next',
    'bar\\baz',
    'index.html',
    'demo.exe',
    'assets/',
    'makers-mark/',
  ]) {
    assert.equal(launcher(input), null, input);
  }
  assert.equal(launcher('Jon%27s%20Game%20%28Demo%29/'), SITE + '/Jon%27s%20Game%20%28Demo%29/');
  assert.equal(launcher('A%26B%2B/'), SITE + '/A%26B%2B/');
  const game = SITE + '/play/';
  assert.equal(artwork('assets/img/demo.webp', game), SITE + '/assets/img/demo.webp');
  assert.equal(artwork('/play/scene.png', game), game + 'scene.png');
  for (const input of [
    'assets/a.svg',
    'other/scene.png',
    'assets/../../foo.jpg',
    'assets/..%2Fx.jpg',
    '//other.example/a.jpg',
    'data:text/plain,foo',
    'play/x.png?bad',
  ]) {
    assert.equal(artwork(input, game), null, input);
  }
});

test('both public files are fetched without credentials, redirects or browser cache and either works alone', async () => {
  const requests = [];
  const result = await discover((url, options) => {
    requests.push(url);
    assert.equal(options.credentials, 'omit');
    assert.equal(options.redirect, 'error');
    assert.equal(options.cache, 'no-store');
    assert.equal(options.referrerPolicy, 'no-referrer');
    assert.ok(options.signal instanceof AbortSignal);
    return url === REPOSITORY
      ? response(html + listing('repo/', 'Repo'), 'text/plain')
      : response(ghost + listing('new%20game/', 'Published') + listing('timer/', 'Timer', 'Utility'));
  });
  assert.deepEqual(requests, [REPOSITORY, GALLERY]);
  assert.deepEqual(
    result.items.map((i) => i.title),
    ['Ghost Commander', 'Published', 'Repo']
  );
  assert.equal(result.source, 'GitHub and jonragland.com');
  assert.equal((await discover((url) => (url === GALLERY ? response() : off()))).source, 'jonragland.com');
  assert.equal((await discover((url) => (url === REPOSITORY ? response() : off()))).source, 'GitHub');
  await assert.rejects(discover(off), /library/);
  await assert.rejects(discover(() => response(html, 'application/javascript')));
  await assert.rejects(discover(() => response(ghost + ' '.repeat(512 * 1024))));
  await assert.rejects(discover(() => new Response(ghost, { status: 404 })));
  const cancel = new AbortController();
  cancel.abort();
  await assert.rejects(
    discover(() => response(), cancel.signal),
    { name: 'AbortError' }
  );
});

test('new launchers are additive and deduplicated, with custom names, hidden cards and snapshots preserved', async (t) => {
  const { dir, lib } = create(t);
  const g = lib.data.games[0];
  g.favorite = true;
  g.name = 'Ghost';
  g.background = 'run';
  const backup = gzipSync(JSON.stringify({ format: 1, origin: SITE, local: [['level', '4']], dbs: [] }));
  const entry = await lib.record(g, 'main', 'Manual', backup);
  const report = await discover(() => response());
  lib.data.settings.includeApps = false;
  assert.deepEqual(merge(lib, report).added, []);
  assert.equal(lib.data.catalog.found, 1);
  lib.data.settings.includeApps = true;
  const { added } = merge(lib, report, 123);
  assert.equal(added.length, 1);
  const game = lib.data.games.at(-1);
  assert.equal(game.unplayed, true);
  assert.equal(game.id, added[0]);
  Object.assign(game, { name: 'My name', renamed: true, hidden: true, background: 'limit', favorite: true });
  const updated = await discover(() => response(ghost + listing('new%20game/', 'Revised', 'Game')));
  assert.deepEqual(merge(lib, updated).added, []);
  merge(lib, await discover(() => response(ghost)));
  const loaded = new Library(dir);
  assert.equal(loaded.data.games.length, 8);
  assert.deepEqual(loaded.data.games[0], g);
  assert.deepEqual(loaded.data.games.at(-1), { ...game, catalogKind: 'game', genre: 'Web game' });
  assert.deepEqual(await loaded.read(entry), backup);
});

test('a manual launcher with an index.html alias keeps its partition and address', async (t) => {
  const { lib } = create(t);
  const manual = { id: 'personal', name: 'Favorite', url: SITE + '/new%20game/index.html' };
  lib.data.games.push(manual);
  assert.deepEqual(merge(lib, await discover(() => response())).added, []);
  assert.deepEqual(lib.data.games.at(-1), manual);
});

test('a failed write leaves the in-memory catalog and saved games intact', async (t) => {
  const { lib } = create(t);
  const report = await discover(() => response());
  const before = structuredClone(lib.data);
  lib.save = () => {
    throw Error('Storage full');
  };
  assert.throws(() => merge(lib, report), /Storage full/);
  assert.deepEqual(lib.data, before);
});

test('only verified raster covers are cached and the shell can load them offline', async (t) => {
  const { lib, dir } = create(t);
  const report = await discover(() => response(listing('space/', 'Space', 'Game', 'assets/space.png')));
  const { covers } = merge(lib, report);
  const signal = new AbortController().signal;
  await cacheCovers(dir, lib, () => response('<html>wrong body</html>', 'image/png'), covers, signal);
  assert.equal(lib.data.games.at(-1).art, undefined);
  const bytes = readFileSync(path.resolve(__dirname, '../assets/midnight.png'));
  let downloads = 0;
  const fetcher = (url) => {
    downloads++;
    assert.equal(url, SITE + '/assets/space.png');
    return response(bytes, 'image/png');
  };
  await cacheCovers(dir, lib, fetcher, covers, signal);
  await cacheCovers(dir, lib, fetcher, covers, signal);
  assert.equal(downloads, 1);
  const key = new Library(dir).data.games.at(-1).art;
  assert.ok(existsSync(path.join(dir, 'Covers', key + '.img')));
  const file = await coverResponse(dir, 'midnight-cover://library/' + key);
  assert.equal(file.headers.get('content-type'), 'image/png');
  assert.deepEqual(Buffer.from(await file.arrayBuffer()), bytes);
  assert.equal((await coverResponse(dir, 'midnight-cover://library/../library.json')).status, 404);
});
