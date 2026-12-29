'use strict';

// Run with electron tests/saves.electron.cjs. No connections or real profile data.
const { app, BrowserWindow, protocol, session } = require('electron');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { capture, restore } = require('../src/saves.cjs');

const temp = path.join(__dirname, '../build/saves-test-profile');
fs.mkdirSync(temp, { recursive: true });
app.setPath('userData', temp);
protocol.registerSchemesAsPrivileged([
  { scheme: 'orbit-game', privileges: { standard: true, secure: true } },
]);

async function test() {
  const guest = session.fromPartition('saves-test');
  const response = () =>
    new Response('<!doctype html><title>Save fixture</title>', { headers: { 'Content-Type': 'text/html' } });
  guest.protocol.handle('https', response);
  guest.protocol.handle('orbit-game', response);
  const win = new BrowserWindow({
    show: false,
    webPreferences: { session: guest, sandbox: true, contextIsolation: true },
  });
  const wc = win.webContents;
  const run = (fn) => wc.executeJavaScript('(' + fn.toString() + ')()');

  await win.loadURL('orbit-game://starfall/index.html');
  assert.equal(await capture(wc), null);
  await run(() => localStorage.setItem('level', '7'));
  const saved = await capture(wc);
  assert.ok(Buffer.isBuffer(saved));
  await run(() => localStorage.setItem('level', '12'));
  await restore(wc, saved);
  assert.equal(await run(() => localStorage.level), '7');

  await win.loadURL('https://game.example.test/');
  await assert.rejects(restore(wc, saved), /different site/);
  assert.equal(await capture(wc), null);
  await run(async () => {
    localStorage.setItem('save', '<"\n` ${ bad() } </script>\\');
    localStorage.setItem('__proto__', 'key');
    localStorage.setItem('length', 'reserved');
    const request = indexedDB.open('game', 4);
    request.onupgradeneeded = () => {
      const db = request.result;
      const slots = db.createObjectStore('slots', { keyPath: 'id', autoIncrement: true });
      slots.createIndex('player', ['name', 'level'], { unique: true });
      const bank = db.createObjectStore('bank');
      const array = new Uint16Array([12, 345, 678, 90]);
      const item = {
        name: 'Nori',
        level: 7,
        array,
        view: new DataView(array.buffer, 2, 4),
        blob: new Blob([array], { type: 'application/octet-stream' }),
        file: new File(['Hello'], 'text.txt', { type: 'text/plain', lastModified: 7432 }),
        when: new Date(1722222222222),
        re: /local/gi,
        set: new Set([42n]),
        zero: -0,
        empty: undefined,
        nan: NaN,
        partial: [, 5],
      };
      item.map = new Map([[item, item]]);
      item.self = item;
      Object.defineProperty(item, '__proto__', { value: { safe: true }, enumerable: true });
      slots.add(item);
      bank.add('collectible', ['World', 4]);
      bank.add(new Uint8Array([8, 12, 15]), new Uint8Array([2, 7]));
    };
    await new Promise((resolve, reject) => {
      request.onsuccess = () => {
        request.result.close();
        resolve();
      };
      request.onerror = () => reject(request.error);
    });
    // Main-world code must not affect the serializer or deserializer.
    JSON.stringify = () => {
      throw new Error('main world');
    };
    Storage.prototype.clear = () => {
      throw new Error('main world');
    };
  });
  const buffer = await capture(wc);
  assert.ok(Buffer.isBuffer(buffer));
  assert.deepEqual(await capture(wc), buffer);
  await run(async () => {
    localStorage.removeItem('save');
    localStorage.setItem('extra', 'newer');
    const request = indexedDB.deleteDatabase('game');
    await new Promise((resolve) => {
      request.onsuccess = resolve;
    });
  });
  await restore(wc, buffer);
  assert.deepEqual(await capture(wc), buffer);
  assert.equal(await run(() => localStorage.getItem('length')), 'reserved');
  const values = await run(async () => {
    const resultOf = (request) =>
      new Promise((resolve) => {
        request.onsuccess = () => resolve(request.result);
      });
    const db = await resultOf(indexedDB.open('game'));
    const store = db.transaction('slots').objectStore('slots');
    const x = await resultOf(store.index('player').get(['Nori', 7]));
    db.close();
    return [
      x.name,
      x.level,
      x.id,
      x.array[1],
      x.array.buffer === x.view.buffer,
      await x.file.text(),
      x.file.lastModified,
      x.blob.size,
      x.map.get(x) === x.self,
      Object.is(x.zero, -0),
      x.set.has(42n),
      x.__proto__.safe,
      !{}.safe,
      0 in x.partial,
      !('extra' in localStorage),
    ];
  });
  assert.deepEqual(values, [
    'Nori',
    7,
    1,
    345,
    true,
    'Hello',
    7432,
    8,
    true,
    true,
    true,
    true,
    true,
    false,
    true,
  ]);

  // Existing data should be replaced without a drop-and-recreate operation.
  await run(async () => {
    const db = await new Promise((resolve) => {
      const request = indexedDB.open('game');
      request.onsuccess = () => resolve(request.result);
    });
    const tx = db.transaction('bank', 'readwrite');
    tx.objectStore('bank').clear();
    await new Promise((resolve) => {
      tx.oncomplete = resolve;
    });
    db.close();
  });
  assert.notDeepEqual(await capture(wc), buffer);
  await restore(wc, buffer);
  assert.deepEqual(await capture(wc), buffer);

  await run(async () => {
    localStorage.setItem('extra', 'newer');
    const request = indexedDB.open('game', 5);
    await new Promise((resolve) => {
      request.onsuccess = () => {
        request.result.close();
        resolve();
      };
    });
  });
  await assert.rejects(restore(wc, buffer), /format has changed/);
  assert.equal(await run(() => localStorage.extra), 'newer');
  win.destroy();
  console.log('Save round trips, isolated world, schema check and origin restrictions passed.');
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
