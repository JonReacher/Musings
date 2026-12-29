'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vm = require('node:vm');
const { EventEmitter } = require('node:events');
const filters = require('../src/filters.cjs');

function temporary(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'midnight-filters-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
}

function mockSession(enabled = () => true) {
  let request;
  const blocks = [];
  const webRequest = {
    onBeforeRequest: (fn) => {
      request = fn;
    },
  };
  filters.install({ webRequest }, enabled, (id, n) => blocks.push([id, n]));
  function blocked(url, options = {}) {
    const results = [];
    request({ url, resourceType: 'script', webContentsId: 53, ...options }, (event) =>
      results.push(event.cancel)
    );
    assert.equal(results.length, 1);
    return results[0];
  }
  return { blocks, blocked };
}

test('domain filters apply to subresources, not top-level pages or lookalikes', (t) => {
  const dir = temporary(t);
  assert.ok(filters.loadLists(dir).domains > 10000);
  const { blocks, blocked } = mockSession();
  assert.equal(blocked('https://ads.example.com/path?next=doubleclick.net'), false);
  assert.equal(blocked('https://notdoubleclick.net/'), false);
  assert.equal(blocked('https://doubleclick.net.example.org/'), false);
  assert.equal(blocked('https://doubleclick.net/', { resourceType: 'mainFrame' }), false);
  assert.equal(blocked('https://pubads.g.doubleclick.net/pagead'), true);
  assert.equal(blocked('https://doubleclick.net./'), true);
  assert.equal(blocked('https://imasdk.googleapis.com/js/sdkloader/ima3.js'), true);
  assert.equal(blocked('https://fonts.googleapis.com/'), false);
  assert.deepEqual(blocks, [
    [53, 1],
    [53, 1],
    [53, 1],
  ]);
});

test('YouTube ad endpoints are filtered without blocking the player or video delivery', () => {
  const { blocked } = mockSession();
  assert.equal(blocked('https://www.youtube.com/api/stats/ads?x=1'), true);
  assert.equal(blocked('https://m.youtube.com/pagead/interaction/'), true);
  assert.equal(blocked('https://www.youtube-nocookie.com/youtubei/v1/player/ad_break'), true);
  assert.equal(blocked('https://www.youtube.com/youtubei/v1/player'), false);
  assert.equal(blocked('https://www.youtube.com/youtubei/v1/next'), false);
  assert.equal(blocked('https://www.youtube.com/api/stats/watchtime'), false);
  assert.equal(blocked('https://rr1.googlevideo.com/videoplayback'), false);
  assert.equal(blocked('https://notyoutube.com/api/stats/ads'), false);
});

test('per-site exceptions use the page URL even when requesting third-party ads', () => {
  const url = 'https://doubleclick.net/ads';
  const except = 'https://game.test/';
  const { blocked, blocks } = mockSession((page) => page !== except);
  assert.equal(blocked(url, { webContents: { getURL: () => except } }), false);
  assert.equal(blocked(url, { referrer: except }), false);
  assert.equal(blocked(url, { initiatorOrigin: except }), false);
  assert.equal(
    blocked(url, {
      webContents: {
        getURL: () => {
          throw new Error('closed');
        },
      },
    }),
    false
  );
  assert.equal(blocked(url, { referrer: 'https://elsewhere.test/' }), true);
  assert.deepEqual(blocks, [[53, 1]]);
});

test('ad UI applies only when enabled, and only uses visible YouTube skip controls', () => {
  const guest = new EventEmitter();
  let css = '',
    script = '',
    enabled = false,
    url = 'https://www.youtube.com/watch?v=abc';
  guest.getURL = () => url;
  guest.insertCSS = async (value) => {
    css = value;
  };
  guest.executeJavaScriptInIsolatedWorld = async (world, items) => {
    script = items[0].code;
  };
  filters.attach(guest, () => enabled);
  guest.emit('dom-ready');
  assert.equal(css, '');
  assert.equal(script, '');
  enabled = true;
  url = 'https://notyoutube.com/';
  guest.emit('dom-ready');
  assert.match(css, /adsbygoogle/);
  assert.doesNotMatch(css, /ytd-ad-slot/);
  assert.equal(script, '');
  url = 'https://www.youtube.com/';
  guest.emit('dom-ready');
  assert.match(css, /ytd-ad-slot/);
  let tick,
    clicks = 0,
    visible = false;
  const button = {
    disabled: true,
    getAttribute: () => null,
    checkVisibility: () => visible,
    getBoundingClientRect: () => ({ width: 80, height: 40 }),
    click: () => clicks++,
  };
  vm.runInNewContext(script, {
    location: new URL(url),
    setInterval: (fn) => {
      tick = fn;
    },
    window: { addEventListener() {} },
    document: { querySelector: () => ({ querySelectorAll: () => [button] }) },
  });
  tick();
  button.disabled = false;
  tick();
  assert.equal(clicks, 0);
  visible = true;
  tick();
  tick();
  assert.equal(clicks, 1);
});

test('manual updates accept only domain rules and preserve the current list on errors', async (t) => {
  const dir = temporary(t);
  const { blocked } = mockSession();
  filters.loadLists(dir);
  let body =
    '[Adblock Plus 2.0]\n' +
    Array.from({ length: 10001 }, (_, i) => '||ad' + i + '.example^').join('\n') +
    '\n||other.example^$third-party\n||keep.example^/evil\n@@||third.example^\n';
  t.mock.method(globalThis, 'fetch', async () => new Response(body));
  const { updatedAt, domains } = await filters.updateLists(dir);
  assert.ok(updatedAt > 0);
  assert.equal(blocked('https://ad3.example/'), true);
  assert.equal(blocked('https://other.example/'), false);
  assert.equal(blocked('https://keep.example/'), false);
  assert.equal(blocked('https://third.example/'), false);
  body = '<html>Error</html>';
  await assert.rejects(filters.updateLists(dir), /Unexpected/);
  body = '[Adblock Plus 2.0]\n||incomplete.example^';
  await assert.rejects(filters.updateLists(dir), /Incomplete/);
  assert.equal(filters.loadLists(dir).domains, domains);
  assert.equal(blocked('https://ad3.example/'), true);
  fs.writeFileSync(path.join(dir, 'easylist-domains.txt'), 'invalid');
  assert.equal(filters.loadLists(dir).updatedAt, 0);
  assert.equal(blocked('https://ad3.example/'), false);
});
