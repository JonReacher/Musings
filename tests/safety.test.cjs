'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { starter, localGame, checkSetting } = require('../src/library.cjs');
const { trustedOrigin, permits, isTrusted, included } = require('../src/safety.cjs');
const { install } = require('../src/filters.cjs');
const { useExistingProfile } = require('../src/profile.cjs');
const path = require('node:path'),
  fs = require('node:fs');

test('trusted mode is optional and allows exact HTTPS origins only', () => {
  const state = starter();
  assert.equal(state.settings.trustedOnly, false);
  assert.equal(state.settings.blockDownloads, false);
  for (const key of ['trustedOnly', 'blockDownloads', 'includeApps', 'autoDiscover']) {
    assert.ok(checkSetting(key, true));
    assert.equal(checkSetting(key, 'false'), false);
  }
  assert.equal(permits(state, 'http://example.test/'), true);
  assert.equal(permits(state, 'file:///example'), false);
  state.settings.trustedOnly = true;
  for (const value of [
    localGame,
    'https://jonragland.com/ridgeline/?profile=high',
    'https://www.youtube.com/watch?v=abc',
    ...included,
  ])
    assert.ok(permits(state, value), value);
  for (const value of [
    'http://jonragland.com/',
    'https://jonragland.com.other.test/',
    'https://yoUTube.com:8443/',
    'https://jonragland.com@other.example/',
    'https://guest@jonragland.com/',
    'https://private.jonragland.com/',
    'https://example.test/',
    'https://raw.githubusercontent.com/JonReacher/Musings/main/apps.html',
    'file:///example',
  ])
    assert.equal(permits(state, value), false, value);
  state.trustedOrigins.push(trustedOrigin('Example.test'));
  assert.equal(permits(state, 'https://example.test/game'), true);
  assert.equal(permits(state, 'https://www.example.test/game'), false);
  assert.equal(permits(state, 'https://example.test:444/game'), false);
});

test('trusted site additions reject passwords, path rules and unsafe schemes', () => {
  assert.equal(trustedOrigin('HTTPS://SOME.Example:443/'), 'https://some.example');
  assert.equal(trustedOrigin('site.example:444'), 'https://site.example:444');
  for (const url of [
    '',
    'one',
    'http://example.test',
    'name:pass@other.example',
    'https://*.com',
    'one.example/folder',
    'one.example?q=a',
    'one.example#top',
    'one.example.',
    'bad..example',
    '//example.org',
    'file://host/path',
  ])
    assert.throws(() => trustedOrigin(url));
  assert.equal(isTrusted('https://example.test/'), false);
});

test('main-frame policy shares the session hook with ad filtering and remains active with ads turned off', () => {
  let hook;
  let ads = false;
  install(
    {
      webRequest: {
        onBeforeRequest: (fn) => {
          hook = fn;
        },
      },
    },
    () => ads,
    () => {},
    (url) => isTrusted(url)
  );
  const cancels = (url, resourceType = 'mainFrame') => {
    let result;
    hook({ url, resourceType }, (value) => {
      result = value.cancel;
    });
    return result;
  };
  assert.equal(cancels('https://jonragland.com/apps.html'), false);
  assert.equal(cancels('https://other.example/'), true);
  assert.equal(cancels('https://images.example/pic.png', 'image'), false);
  ads = true;
  assert.equal(cancels('https://ad.doubleclick.net/ads.js', 'script'), true);
  assert.equal(cancels('https://other.example/'), true);
});

test('explicit or established Midnight profiles take precedence over legacy folders', (t) => {
  const base = path.resolve(__dirname, '../build');
  fs.mkdirSync(base, { recursive: true });
  const dir = fs.mkdtempSync(path.join(base, 'profile-test-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const old = path.join(dir, 'Orbit Arcade');
  const current = path.join(dir, 'Midnight');
  const paths = { appData: dir, userData: current, sessionData: current };
  let explicit = false;
  const app = {
    getPath: (key) => paths[key],
    setPath: (key, p) => (paths[key] = p),
    commandLine: { hasSwitch: () => explicit },
  };
  assert.equal(useExistingProfile(app), current);
  fs.mkdirSync(old);
  fs.writeFileSync(path.join(old, 'library.json'), '{}');
  explicit = true;
  assert.equal(useExistingProfile(app), current);
  explicit = false;
  assert.equal(useExistingProfile(app), old);
  assert.equal(paths.sessionData, old);
  paths.userData = current;
  fs.mkdirSync(current);
  fs.writeFileSync(path.join(current, 'library.json'), '{}');
  assert.equal(useExistingProfile(app), current);
});
