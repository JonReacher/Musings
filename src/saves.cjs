'use strict';

const { promisify } = require('node:util');
const gzip = promisify(require('node:zlib').gzip);
const gunzip = promisify(require('node:zlib').gunzip);

// Keep the serialized payload well below Chromium IPC and V8 string limits.
const LIMIT = 48 * 1024 * 1024;
const WORLD = 1137;

function originOf(wc) {
  const url = new URL(wc.getURL());
  if (url.protocol === 'orbit-game:' && url.host === 'starfall') return 'orbit-game://starfall';
  if (['https:', 'http:'].includes(url.protocol)) return url.origin;
  throw new Error('Open a game before making or restoring a backup.');
}

// Runs entirely in an isolated JS world in the main frame. No Node APIs, page
// functions or event channels are exposed to (or used from) the game.
async function storageTask(origin, limit, raw) {
  const guard = () => {
    if (location.protocol + '//' + location.host !== origin) {
      throw new Error('The open site does not match this save.');
    }
  };
  const tooBig = 'Game storage is too large to back up safely (48 MiB serialized limit).';
  let remaining = limit;
  function charge(amount) {
    if ((remaining -= amount) < 0) throw new Error(tooBig);
  }

  // Encode the structured-clone values IndexedDB actually returns. JSON alone
  // loses binary data, repeated references, non-finite numbers and sparse arrays.
  const views = new Map(
    [
      Int8Array,
      Int16Array,
      Int32Array,
      Uint8Array,
      Uint8ClampedArray,
      Uint16Array,
      Uint32Array,
      Float32Array,
      Float64Array,
      BigInt64Array,
      BigUint64Array,
      DataView,
      ...(typeof Float16Array !== 'undefined' ? [Float16Array] : []),
    ].map((type) => [type.name, type])
  );
  const toBase64 = (data) => {
    const bytes = new Uint8Array(data);
    if (bytes.toBase64) return bytes.toBase64();
    let str = '';
    for (let i = 0; i < bytes.length; i += 8192) {
      str += String.fromCharCode(...bytes.subarray(i, i + 8192));
    }
    return btoa(str);
  };
  const fromBase64 = (str) =>
    Uint8Array.fromBase64
      ? Uint8Array.fromBase64(str).buffer
      : Uint8Array.from(atob(str), (c) => c.charCodeAt(0)).buffer;

  // Process each row independently so we need not keep all raw records alive.
  const blobs = [];
  function encodeRow(key, value) {
    const seen = new Map();
    function encode(v) {
      charge(typeof v === 'string' ? v.length + 2 : 4);
      if (v === null || typeof v === 'string' || typeof v === 'boolean') return v;
      if (typeof v === 'number' && Number.isFinite(v) && !Object.is(v, -0)) return v;
      if (typeof v === 'number') return ['number', Object.is(v, -0) ? '-0' : String(v)];
      if (typeof v === 'bigint') return ['bigint', String(v)];
      if (typeof v === 'undefined') return ['undefined'];
      if (seen.has(v)) return ['ref', seen.get(v)];
      seen.set(v, seen.size);
      if (v instanceof Date) return ['date', String(v.getTime())];
      if (v instanceof RegExp) return ['regex', v.source, v.flags];
      if (v instanceof Map) return ['map', Array.from(v, ([k, x]) => [encode(k), encode(x)])];
      if (v instanceof Set) return ['set', Array.from(v, encode)];
      if (ArrayBuffer.isView(v) && views.has(v.constructor.name)) {
        return ['view', v.constructor.name, encode(v.buffer), v.byteOffset, v.length ?? v.byteLength];
      }
      if (v instanceof ArrayBuffer) {
        charge(Math.ceil((v.byteLength * 4) / 3));
        return ['buffer', toBase64(v)];
      }
      if (v instanceof Blob) {
        charge(Math.ceil((v.size * 4) / 3));
        const node =
          v instanceof File ? ['file', null, v.type, v.name, v.lastModified] : ['blob', null, v.type];
        blobs.push([v, node]);
        return node;
      }
      if (Array.isArray(v) || Object.getPrototypeOf(v) === Object.prototype) {
        return [
          'object',
          Array.isArray(v) ? v.length : null,
          Object.keys(v).map((k) => {
            charge(k.length + 4);
            return [k, encode(v[k])];
          }),
        ];
      }
      throw new Error('This game uses an unsupported database value. No partial backup was made.');
    }
    return [encode(key), encode(value)];
  }

  function decodeRow([key, value]) {
    const seen = [];
    function decode(node) {
      if (!Array.isArray(node)) return node;
      const [type, a, b, c, d] = node;
      switch (type) {
        case 'undefined':
          return undefined;
        case 'number':
          return Number(a);
        case 'bigint':
          return BigInt(a);
        case 'ref':
          return seen[a];
      }
      const id = seen.length;
      seen.push(null);
      switch (type) {
        case 'date':
          return (seen[id] = new Date(Number(a)));
        case 'regex':
          return (seen[id] = new RegExp(a, b));
        case 'map':
          seen[id] = new Map();
          for (const [k, x] of a) seen[id].set(decode(k), decode(x));
          break;
        case 'set':
          seen[id] = new Set();
          for (const item of a) seen[id].add(decode(item));
          break;
        case 'view':
          return (seen[id] = new (views.get(a))(decode(b), c, d));
        case 'buffer':
          return (seen[id] = fromBase64(a));
        case 'blob':
          return (seen[id] = new Blob([fromBase64(a)], { type: b }));
        case 'file':
          return (seen[id] = new File([fromBase64(a)], c, { type: b, lastModified: d }));
        case 'object':
          seen[id] = a === null ? {} : new Array(a);
          for (const [k, x] of b) {
            Object.defineProperty(seen[id], k, {
              value: decode(x),
              enumerable: true,
              writable: true,
              configurable: true,
            });
          }
          break;
        default:
          throw new Error('This backup contains an unknown data type.');
      }
      return seen[id];
    }
    return [decode(key), decode(value)];
  }

  const changed = 'The game database format has changed. No saved records were replaced.';
  const busy = 'Game storage is busy. Close other tabs for this site and try again.';
  const handles = [];
  function open(name, schema) {
    return new Promise((resolve, reject) => {
      const request = schema ? indexedDB.open(name, schema.version) : indexedDB.open(name);
      let failed = false;
      const timer = setTimeout(() => fail(busy), 12000);
      function fail(message) {
        failed = true;
        clearTimeout(timer);
        reject(new Error(message));
      }
      request.onblocked = () => fail(busy);
      request.onerror = () =>
        fail(request.error.name === 'VersionError' ? changed : 'Unable to open game storage.');
      request.onupgradeneeded = (event) => {
        // Never alter or upgrade an existing schema, or create a phantom
        // database if the site deleted it while capture was running.
        if (failed || !schema || event.oldVersion !== 0) {
          request.transaction.abort();
          return fail(changed);
        }
        for (const { name, keyPath, autoIncrement, indexes } of schema.stores) {
          const store = request.result.createObjectStore(name, { keyPath, autoIncrement });
          for (const index of indexes) store.createIndex(index.name, index.keyPath, index);
        }
      };
      request.onsuccess = () => {
        clearTimeout(timer);
        const db = request.result;
        if (failed) return db.close();
        handles.push(db);
        db.onversionchange = () => db.close();
        resolve(db);
      };
    });
  }

  function transaction(db, mode, work) {
    const names = Array.from(db.objectStoreNames);
    if (!names.length) return Promise.resolve([]);
    return new Promise((resolve, reject) => {
      const tx = db.transaction(names, mode);
      const timer = setTimeout(() => {
        try {
          tx.abort();
        } catch {
          /* already committed */
        }
        reject(new Error(busy));
      }, 30000);
      const stop = (error) => {
        clearTimeout(timer);
        reject(error);
        try {
          tx.abort();
        } catch {
          /* already aborted */
        }
      };
      let result;
      tx.oncomplete = () => {
        clearTimeout(timer);
        resolve(result);
      };
      tx.onabort = () => {
        clearTimeout(timer);
        reject(new Error('Game database transaction failed. Check free space and try again.'));
      };
      try {
        result = names.map((name, i) => work(tx.objectStore(name), i, stop));
      } catch (error) {
        stop(error);
      }
    });
  }

  function schemaFor(store) {
    const { name, keyPath, autoIncrement } = store;
    const indexes = Array.from(store.indexNames, (key) => {
      const { name, keyPath, multiEntry, unique } = store.index(key);
      return { name, keyPath, multiEntry, unique };
    });
    return { name, keyPath, autoIncrement, indexes };
  }
  function readLocal() {
    // key() also enumerates names that collide with Storage methods.
    const keys = Array.from({ length: localStorage.length }, (_, i) => localStorage.key(i));
    const pairs = keys.sort().map((k) => [k, localStorage.getItem(k)]);
    if (
      localStorage.length !== keys.length ||
      new Set(keys).size !== keys.length ||
      pairs.some(([k, v]) => k === null || v === null)
    )
      throw new Error(busy);
    return pairs;
  }
  function replaceLocal(pairs) {
    localStorage.clear();
    for (const [key, value] of pairs) localStorage.setItem(key, value);
  }

  try {
    guard();
    const databases = (await indexedDB.databases()).map((d) => d.name).sort();
    if (raw === null) {
      const local = readLocal();
      charge(JSON.stringify(local).length);
      const dbs = [];
      for (const name of databases) {
        const db = await open(name);
        const stores = await transaction(db, 'readonly', (store, i, stop) => {
          const rows = [];
          const request = store.openCursor();
          request.onsuccess = () => {
            try {
              const cursor = request.result;
              if (!cursor) return;
              rows.push(encodeRow(cursor.key, cursor.value));
              cursor.continue();
            } catch (error) {
              stop(error);
            }
          };
          return { ...schemaFor(store), rows };
        });
        dbs.push({ name, version: db.version, stores });
        db.close();
      }
      if (!local.length && !dbs.some((db) => db.stores.some((store) => store.rows.length)))
        return [true, null];
      for (const [blob, node] of blobs) node[1] = toBase64(await blob.arrayBuffer());
      guard();
      const json = JSON.stringify({ format: 1, origin, local, dbs });
      if (new TextEncoder().encode(json).length > limit) throw new Error(tooBig);
      return [true, json];
    }

    const backup = JSON.parse(raw);
    if (backup.format !== 1 || backup.origin !== origin)
      throw new Error('Save belongs to a different site or version.');
    // Check existing schemas and decode all values before replacing records.
    const ready = [];
    const existing = new Set(databases);
    for (const data of backup.dbs.sort(
      (a, b) => Number(existing.has(b.name)) - Number(existing.has(a.name))
    )) {
      const db = await open(data.name, data);
      const actual = await transaction(db, 'readonly', schemaFor);
      const expected = data.stores.map(({ rows, ...schema }) => schema);
      if (JSON.stringify(actual) !== JSON.stringify(expected)) throw new Error(changed);
      for (const store of data.stores) store.rows = store.rows.map(decodeRow);
      ready.push([db, data.stores]);
    }
    guard();
    for (const [db, stores] of ready) {
      await transaction(db, 'readwrite', (store, i) => {
        store.clear();
        for (const [key, value] of stores[i].rows) {
          if (store.keyPath === null) store.add(value, key);
          else store.add(value);
        }
      });
    }
    const previous = readLocal();
    try {
      replaceLocal(backup.local);
    } catch (error) {
      replaceLocal(previous);
      throw error;
    }
    return [true, null];
  } catch (error) {
    return [false, String(error.message || 'Could not access local game storage.').slice(0, 250)];
  } finally {
    for (const handle of handles) handle.close();
  }
}

async function run(wc, origin, raw) {
  const code = `(${storageTask.toString()})(${JSON.stringify(origin)},${LIMIT},${JSON.stringify(raw)})`;
  const [ok, data] = await wc.executeJavaScriptInIsolatedWorld(WORLD, [{ code }]);
  if (!ok) throw new Error(data);
  if (wc.isDestroyed() || originOf(wc) !== origin)
    throw new Error('The game changed during backup or restore.');
  return data;
}

async function capture(wc) {
  const json = await run(wc, originOf(wc), null);
  return json === null ? null : gzip(json);
}

async function restore(wc, buffer) {
  const origin = originOf(wc);
  const json = await gunzip(buffer, { maxOutputLength: LIMIT });
  await run(wc, origin, json.toString('utf8'));
}

module.exports = { capture, restore };
