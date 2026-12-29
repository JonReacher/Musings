'use strict';
// Optional integration test. Provide the user's standalone ridgeline/index.html
// as an argument. The test only touches an isolated test partition.
const { _electron } = require('playwright-core');
const fs = require('node:fs'),
  path = require('node:path'),
  assert = require('node:assert/strict');
const fixture = path.resolve(process.argv[2]);
const root = path.resolve(__dirname, '..'),
  build = path.join(root, 'build');
fs.mkdirSync(build, { recursive: true });
const profile = fs.mkdtempSync(path.join(build, 'ghost-test-'));
const library = new (require('../src/library.cjs').Library)(profile);
library.data.settings.autoDiscover = false;
library.save();
const capture = async (page, name) => {
  await page.waitForTimeout(350);
  await page.screenshot({ path: path.join(build, name + '.png') });
};
(async () => {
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
    page.on('pageerror', (e) => console.error(e.message));
    const click = (selector) => page.locator(selector).first().click();
    const connect = async () =>
      app.evaluate(
        ({ session }, source) => {
          const s = session.fromPartition('persist:slot-main-ghost');
          s.protocol.handle(
            'https',
            (req) =>
              new Response(new URL(req.url).hostname === 'jonragland.com' ? source : '', {
                headers: { 'content-type': 'text/html; charset=utf-8' },
              })
          );
        },
        fs.readFileSync(fixture, 'utf8')
      );
    const disconnect = async () =>
      app.evaluate(({ session }) =>
        session.fromPartition('persist:slot-main-ghost').protocol.unhandle('https')
      );
    const guest = async (code) =>
      app.evaluate(
        ({ BrowserWindow }, js) =>
          BrowserWindow.getAllWindows()[0].contentView.children[0].webContents.executeJavaScript(js),
        code
      );
    const state = () => page.evaluate(() => window.midnight.action('state'));
    const until = async (fn) => {
      for (let i = 0; i < 150; i++) {
        if (fn(await state())) return;
        await page.waitForTimeout(100);
      }
      throw Error('Timed out ' + fn);
    };
    const launch = async () => {
      await connect();
      await click('.hero [data-cmd=launch]');
      await until((s) =>
        s.tabs.some(
          (t) => t.game === 'ghost' && !t.loading && t.url?.startsWith('https://jonragland.com/ridgeline/')
        )
      );
      await page.waitForTimeout(1000);
      await disconnect();
    };
    await click('aside [data-cmd=settings]');
    await page.selectOption('[data-setting=ghostGraphics]', 'laptop');
    await click('aside [data-cmd=library]');
    await launch();
    console.log(
      'Game page',
      await guest('[location.href,document.title,document.body.innerText.slice(0,280)]')
    );
    assert.match(await guest('location.search'), /profile=laptop/);
    const role = async (value) =>
      guest(
        'document.querySelector("[data-role=' + value + ']").click(); localStorage.getItem("ridgeline.squad")'
      );
    await guest('document.querySelector("[data-do=setup]").click()');
    const original = await role('support');
    assert.ok(original);

    await click('#site-tools [data-cmd=backup]');
    await until((s) => s.records.some((r) => r.type === 'Manual'));
    const changed = await role('recon');
    assert.notEqual(changed, original);
    await click('.active [data-cmd=close]');
    await click('aside [data-cmd=saves]');
    await until((s) => s.tabs.length === 1);
    await page.mouse.move(1, 1);
    await capture(page, 'ghost-saves');
    const save = (await state()).records.find((r) => r.type === 'Manual');
    assert.match(save.summary, /Squad/);
    await click('[data-cmd=confirm-restore][data-id="' + save.id + '"]');
    await click('dialog [type=submit]');
    await until((s) => s.records.some((r) => r.type === 'Safety'));
    await page.locator('dialog').waitFor({ state: 'hidden' });
    await click('aside [data-cmd=library]');
    await launch();
    assert.equal(await guest('localStorage.getItem("ridgeline.squad")'), original);
    console.log('PASS Ghost Commander preset, real squad edits, backup, restore and relaunch');
  } finally {
    await app.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
