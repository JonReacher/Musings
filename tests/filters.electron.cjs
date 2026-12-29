'use strict';

// Run with electron tests/filters.electron.cjs. Use a local synthetic player,
// with all https responses served by an in-memory, isolated test session.
const { app, BrowserWindow, session } = require('electron');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { setTimeout: delay } = require('node:timers/promises');
const filters = require('../src/filters.cjs');

const temp = path.join(__dirname, '../build/filter-test-profile');
fs.mkdirSync(temp, { recursive: true });
app.setPath('userData', temp);
const html = `<!doctype html>
  <ytd-ad-slot-renderer>promoted</ytd-ad-slot-renderer>
  <div id="movie_player" class="ad-showing">
    <button class="ytp-skip-ad-button" onclick="document.title='clicked'">Skip</button>
  </div>
  <script src="https://ad.doubleclick.net/fake.js"></script>
  <script src="/pagead/test.js"></script>`;

async function test() {
  let enabled = true;
  const isEnabled = (page) => enabled && new URL(page).hostname === 'www.youtube.com';
  const guest = session.fromPartition('filter-test');
  guest.protocol.handle('https', (req) =>
    req.url.endsWith('.js')
      ? new Response('window.ads=(window.ads||0)+1;', { headers: { 'Content-Type': 'text/javascript' } })
      : new Response(html, { headers: { 'Content-Type': 'text/html' } })
  );
  const win = new BrowserWindow({
    show: false,
    webPreferences: {
      session: guest,
      sandbox: true,
      contextIsolation: true,
      backgroundThrottling: false,
    },
  });
  const wc = win.webContents;
  let hits = 0;
  filters.loadLists(temp);
  session.defaultSession.protocol.handle(
    'https',
    () =>
      new Response(
        '[Adblock Plus 2.0]\n' + Array.from({ length: 10001 }, (_, i) => '||ad' + i + '.example^').join('\n')
      )
  );
  const { updatedAt } = await filters.updateLists(temp);
  assert.ok(updatedAt > 0);
  filters.install(guest, isEnabled, (id) => {
    if (id === wc.id) hits++;
  });
  filters.attach(wc, isEnabled);
  const result = () =>
    wc.executeJavaScript(`[
    window.ads||0, document.title,
    getComputedStyle(document.querySelector('ytd-ad-slot-renderer')).display
  ]`);
  await win.loadURL('https://www.youtube.com/watch?v=fixture');
  await delay(1200);
  assert.deepEqual(await result(), [0, 'clicked', 'none']);
  assert.equal(hits, 2);
  enabled = false;
  await win.loadURL('https://www.youtube.com/watch?v=fixture2');
  await delay(1200);
  assert.deepEqual(await result(), [2, '', 'inline']);
  assert.equal(hits, 2);
  win.destroy();
  console.log('Filter test passed with protection enabled and disabled.');
}

app
  .whenReady()
  .then(test)
  .then(
    () => app.exit(0),
    (error) => {
      console.error(error);
      app.exit(1);
    }
  );
