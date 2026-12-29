'use strict';
const fs = require('node:fs'),
  path = require('node:path'),
  assert = require('node:assert/strict'),
  http = require('node:http');
const { _electron } = require('playwright-core');
const root = path.resolve(__dirname, '..'),
  build = path.join(root, 'build');
fs.mkdirSync(build, { recursive: true });
const dir = fs.mkdtempSync(path.join(build, 'ui-test-'));
const profile = path.join(dir, 'user');
const live = process.env.LIVE_CATALOG === '1';
if (!live) {
  const { Library } = require('../src/library.cjs');
  const library = new Library(profile);
  library.data.settings.autoDiscover = false;
  library.save();
}
(async () => {
  const site = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'text/html');
    res.end('<title>Trusted page</title><main>Loopback</main>');
  });
  site.listen(0, '127.0.0.1');
  await require('node:events').once(site, 'listening');
  const url = 'http://127.0.0.1:' + site.address().port + '/';
  const app = await _electron.launch({
    args: [
      ...(process.platform === 'linux' ? ['--no-sandbox'] : []),
      '--user-data-dir=' + profile,
      process.env.APP_ASAR || root,
    ],
    executablePath: require('electron'),
  });
  try {
    const page = await app.firstWindow();
    page.setDefaultTimeout(10000);
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    const click = (sel) => page.locator(sel).first().click();
    const query = () => page.evaluate(() => window.midnight.action('state'));
    async function until(f) {
      for (let i = 0; i < 280; i++) {
        const s = await query();
        if (f(s)) return s;
        await page.waitForTimeout(90);
      }
      throw Error('Failed condition ' + f);
    }
    const shot = async (label) => {
      await page.mouse.move(1, 1);
      await page.waitForTimeout(450);
      await page.screenshot({ path: path.join(build, label + '.png') });
    };
    await page.locator('.hero').waitFor();
    if (live) {
      const latest = await until((s) => s.catalog && !s.discovery.busy);
      console.log('Live startup', latest.catalog);
      assert.ok(latest.catalog.found > 0);
    } else {
      const data = await query();
      assert.equal(data.catalog, null);
      assert.equal(data.discovery.busy, false);
    }
    const initialCount = (await query()).games.length;
    await shot('Midnight-library');
    await click('aside [data-cmd=settings]');
    await shot('Midnight-settings');
    await click('aside [data-cmd=safety]');
    await shot('Midnight-safety');
    await click('[data-cmd=add-trust]');
    await page.fill('dialog input[name=url]', 'http://site.example');
    await click('dialog [type=submit]');
    await page.locator('dialog .form-error').waitFor();
    await page.fill('dialog input[name=url]', 'games.example');
    await click('dialog [type=submit]');
    await until((s) => s.trustedOrigins.includes('https://games.example'));
    await click('[data-key=trustedOnly]');
    await click('[data-key=blockDownloads]');
    await until((s) => s.settings.trustedOnly && s.settings.blockDownloads);
    await page.fill('#address input', 'https://outside.example/');
    await page.press('#address input', 'Enter');
    await page.locator('#notice').filter({ hasText: 'Trusted sites only blocked' }).waitFor();
    assert.equal((await query()).tabs.length, 1);
    await click('[data-cmd=untrust]');
    await until((s) => s.trustedOrigins.length === 0);
    await click('[data-key=trustedOnly]');
    await click('[data-key=blockDownloads]');
    await until((s) => !s.settings.trustedOnly && !s.settings.blockDownloads);
    await click('aside [data-cmd=settings]');

    await page.selectOption('select[data-setting=background]', 'run');
    await until((s) => s.settings.background === 'run');
    await click('aside [data-cmd=library]');
    await click('.hero .star');
    await click('aside [data-cmd=favorites]');
    assert.equal(await page.locator('.card').count(), 1);
    await click('.card [data-cmd=details]');
    await page.selectOption('dialog select[name=mode]', 'pause');
    await click('dialog [type=submit]');
    await until((s) => s.games[0].background === 'pause');
    await click('aside [data-cmd=library]');
    await click('[data-cmd=add]');
    await page.fill('input[name=name]', 'Local test');
    await page.fill('input[name=url]', url + 'play/');
    await click('dialog [type=submit]');
    await until((s) => s.games.length === initialCount + 1);
    await page.fill('.search input', 'Local test');
    assert.equal(await page.locator('.card').count(), 1);
    await click('[data-cmd=list]');
    assert.ok(await page.locator('#games.list').count());
    await click('[data-cmd=new]');
    await page.fill('#address input', url);
    await page.press('#address input', 'Enter');
    await until((s) => s.tabs.some((t) => t.title === 'Trusted page' && !t.loading));
    assert.equal((await query()).tabs.length, 2);
    await click('#tabs .tab:first-child .switch');
    await click('.card-play[data-id=star]');
    const latest = await until((s) => s.tabs.some((t) => t.title === 'Trusted page' && t.frozen));
    const web = latest.tabs.find((t) => t.title === 'Trusted page');
    await click('[data-cmd=activate][data-id="' + web.id + '"]');
    await until((s) => s.active === web.id && !s.tabs.find((t) => t.id === web.id).frozen);
    await click('[data-cmd=add-site]');
    await page.locator('dialog[open]').waitFor();
    assert.equal(await page.inputValue('input[name=url]'), url);
    await click('dialog [data-cmd=cancel]');
    await app.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0].setSize(940, 650));
    await shot('Midnight-compact');
    for (const section of ['library', 'saves', 'settings', 'performance', 'profiles', 'safety']) {
      await click('aside [data-cmd=' + section + ']');
      await page.waitForSelector('.content.' + section);
      assert.equal(
        await page.evaluate(
          () => document.querySelector('main').scrollWidth > document.querySelector('main').clientWidth
        ),
        false,
        'Page overflow in ' + section
      );
    }
    assert.deepEqual(errors, []);
    console.log(
      'UI passed. Safety options, trusted sites, favorites, per-game override, add, search, list, address, web tab suspension, resume and minimum size layouts.'
    );
  } finally {
    await app.close();
    site.close();
    site.closeAllConnections();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
