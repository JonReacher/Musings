'use strict';
const { randomUUID, createHash } = require('node:crypto');
const fs = require('node:fs'),
  path = require('node:path');
const { promisify } = require('node:util');
const decompress = promisify(require('node:zlib').gunzip);
const { validChoice } = require('./graphics.cjs');
const localGame = 'orbit-game://starfall/index.html';
const base = 'https://jonragland.com/';
const defaults = {
  background: 'pause',
  mute: true,
  focus: true,
  awake: false,
  gpu: true,
  gpuChoice: 'amd',
  metrics: true,
  ads: true,
  auto: true,
  interval: 2,
  retention: 5,
  ghostGraphics: 'high',
  layout: 'grid',
  accent: 'midnight',
  autoDiscover: true,
  includeApps: true,
  trustedOnly: false,
  blockDownloads: false,
  autoLists: false,
};
const valid = {
  background: ['pause', 'limit', 'run'],
  ghostGraphics: ['default', 'laptop', 'high', 'enhanced', 'native'],
  interval: [1, 2, 5, 10],
  retention: [3, 5, 10, 20],
  layout: ['grid', 'list'],
  accent: ['midnight', 'lime', 'aqua', 'violet', 'orange'],
};
function checkSetting(key, value) {
  if (key === 'gpuChoice') return validChoice(value);
  return (
    Object.hasOwn(defaults, key) && (valid[key] ? valid[key].includes(value) : typeof value === 'boolean')
  );
}
function starter() {
  const games = [
    ['ghost', 'Ghost Commander', 'ridgeline', 'ghost.jpg', 'Tactical shooter', 'Solo & co-op'],
    ['sword', 'By The Sword', 'by-the-sword', 'by-the-sword.png', 'RPG', 'Single player'],
    ['key', 'Ghostkey', 'ghostkey', 'ghostkey.png', 'Programming', 'Single player'],
    ['earth', 'Earthshift', 'earthshift', 'earth.jpg', 'Adventure', 'Single player'],
    ['finca', 'La Bella Finca', 'la-bella-finca', 'la-bella-finca.jpg', 'Simulation', 'Single player'],
    ['tour', 'Brutal Tour', 'brutal-tour', 'brutal-tour.jpg', 'Simulation', 'Single player'],
    ['star', 'Starfall', null, 'starfall.svg', 'Arcade shooter', 'Offline'],
  ].map(([id, name, slug, cover, genre, players]) => ({
    id,
    name,
    url: slug ? base + slug + '/' : localGame,
    cover,
    genre,
    players,
    background: 'default',
    favorite: false,
  }));
  return {
    games,
    settings: { ...defaults },
    profiles: [{ id: 'main', name: 'Player 1' }],
    profile: 'main',
    records: [],
    exceptions: [],
    trustedOrigins: [],
    catalog: null,
    last: {},
  };
}
function parseAddress(input, search = true) {
  const raw = String(input || '').trim();
  if (!raw || raw.length > 8192) throw Error('Enter a valid website address.');
  if (raw === localGame) return raw;
  if (/^[a-z][a-z\d+.-]*:/i.test(raw) && !/^https?:\/\//i.test(raw) && !/^[\w.-]+:\d+([/?#]|$)/.test(raw))
    throw Error('Only HTTP and HTTPS sites can be opened.');
  if (
    search &&
    !/^https?:\/\//i.test(raw) &&
    !/^(?:localhost|\[[^\]]+\]|[^\s/]+\.[^\s/]+)(?::\d+)?([/?#]|$)/i.test(raw)
  )
    return 'https://duckduckgo.com/?q=' + encodeURIComponent(raw);
  let u;
  try {
    u = new URL(/^https?:\/\//i.test(raw) ? raw : 'https://' + raw);
  } catch {
    throw Error('Check the website address.');
  }
  if (u.username || u.password || !['https:', 'http:'].includes(u.protocol) || !u.hostname)
    throw Error('Use a web address without a user name or password.');
  return u.href;
}
function webURL(url) {
  try {
    return typeof url === 'string' && /^https?:\/\//i.test(url) && parseAddress(url, false).length > 0;
  } catch {
    return false;
  }
}
function origin(url) {
  const u = new URL(url);
  return u.protocol + '//' + u.host;
}
function gameFor(games, addr) {
  if (!addr) return;
  const u = new URL(addr);
  return games
    .filter((g) => {
      const x = new URL(g.url);
      return (
        origin(addr) === origin(g.url) &&
        (u.pathname === x.pathname ||
          u.pathname + '/' === x.pathname ||
          (x.pathname.endsWith('/') && u.pathname.startsWith(x.pathname))) &&
        (!x.search || x.search === u.search) &&
        (!x.hash || x.hash === u.hash)
      );
    })
    .sort((a, b) => b.url.length - a.url.length)[0];
}
function describe(data) {
  const local = new Map(data.local);
  const read = (k) => {
    try {
      return JSON.parse(local.get(k));
    } catch {
      return null;
    }
  };
  const info = [];
  if (local.has('ridgeline.squad')) {
    const role = read('ridgeline.squad')?.[0];
    const known = ['support', 'recon', 'engineer', 'rifleman'];
    info.push(
      known.includes(role)
        ? 'Squad setup · ' + role[0].toUpperCase() + role.slice(1) + ' lead'
        : 'Squad setup'
    );
  }
  if (local.has('ridgeline.options')) info.push('Settings');
  if (local.has('ridgeline.editorDraft')) info.push('Mission draft');
  const maps = read('ridgeline.maps');
  if (Array.isArray(maps) && maps.length)
    info.push(maps.length + ' custom map' + (maps.length === 1 ? '' : 's'));
  if ([...local.keys()].some((k) => k.startsWith('ridgeline.armory.'))) info.push('Armory');
  const slots = read('finca:index');
  if (Array.isArray(slots)) info.push(slots.length + ' farm save' + (slots.length === 1 ? '' : 's'));
  if (local.has('ghostkey.save')) info.push('Mission progress');
  const lunar = read('earthshift.relay09.shift.v1');
  if (lunar)
    info.push(lunar.complete ? 'Completed' : lunar.outside ? 'Surface checkpoint' : 'Station checkpoint');
  const star = read('starfall.v1');
  if (star)
    info.push(
      'Best score ' +
        (Number(star.best) || 0).toLocaleString() +
        (star.run ? ' · Wave ' + (Number(star.run.wave) || 1) : '')
    );
  const count =
    local.size + data.dbs.reduce((n, d) => n + d.stores.reduce((total, s) => total + s.rows.length, 0), 0);
  return info.join(' · ') || count + ' stored item' + (count === 1 ? '' : 's');
}
class Library {
  constructor(dir) {
    this.dir = path.join(dir, 'Backups');
    fs.mkdirSync(this.dir, { recursive: true });
    this.file = path.join(dir, 'library.json');
    this.data = starter();
    if (fs.existsSync(this.file)) {
      let data;
      try {
        data = JSON.parse(fs.readFileSync(this.file, 'utf8'));
      } catch {
        throw Error('Cannot load library.json. Your original file has been preserved.');
      }
      const settings = { ...defaults, ...data.settings };
      // 1.1 delegated to Ghost Commander's CPU default. Upgrade that initial
      // profile once, retaining explicit presets and acceleration opt-outs.
      if (data.settings?.gpuChoice === undefined && settings.gpu && settings.ghostGraphics === 'default')
        settings.ghostGraphics = 'high';
      if (!validChoice(settings.gpuChoice)) settings.gpuChoice = defaults.gpuChoice;
      Object.assign(this.data, data, { settings });
    } else this.save();
  }
  save() {
    fs.writeFileSync(this.file + '.tmp', JSON.stringify(this.data, null, 2), { mode: 0o600 });
    fs.renameSync(this.file + '.tmp', this.file);
  }
  fileFor(id) {
    if (!/^[\da-f-]{36}$/.test(id)) throw Error('Invalid backup ID.');
    const legacy = path.join(this.dir, id + '.orbit');
    return fs.existsSync(legacy) ? legacy : path.join(this.dir, id + '.midnight');
  }
  // Bind a backup file to its launcher URL so matching hostnames aren't enough
  // to let a player accidentally import one game's data into another game.
  header(game, legacy = false) {
    return Buffer.from(
      (legacy ? 'ORBIT-1 ' : 'MIDNIGHT-1 ') + createHash('sha256').update(game.url).digest('hex') + '\n'
    );
  }
  unwrap(game, bytes) {
    const head = this.header(game, bytes.subarray(0, 8).toString() === 'ORBIT-1 ');
    if (!bytes.subarray(0, head.length).equals(head))
      throw Error('Choose a Midnight or Orbit backup for this exact game address.');
    return bytes.subarray(head.length);
  }
  async record(game, profile, type, buffer) {
    if (!buffer) return null;
    const digest = createHash('sha256').update(buffer).digest('hex');
    const related = this.data.records.filter((r) => r.game === game.id && r.profile === profile);
    if (type === 'Auto' && related[0]?.digest === digest) return related[0];
    const raw = JSON.parse(await decompress(buffer, { maxOutputLength: 48 * 1024 * 1024 }));
    if (raw.format !== 1 || raw.origin !== origin(game.url)) throw Error('Backup site mismatch.');
    const container = Buffer.concat([this.header(game), buffer]);
    const r = {
      id: randomUUID(),
      game: game.id,
      profile,
      type,
      at: Date.now(),
      size: container.length,
      digest,
      summary: describe(raw),
    };
    await fs.promises.writeFile(this.fileFor(r.id), container, { mode: 0o600, flag: 'wx' });
    this.data.records.unshift(r);
    this.save();
    if (type === 'Auto') {
      const old = related.filter((x) => x.type === 'Auto').slice(this.data.settings.retention - 1);
      for (const entry of old) this.remove(entry);
    }
    return r;
  }
  remove(entry) {
    const file = this.fileFor(entry.id);
    if (fs.existsSync(file)) fs.unlinkSync(file);
    this.data.records = this.data.records.filter((x) => x.id !== entry.id);
    this.save();
  }
  async read(entry, packaged = false) {
    const bytes = await fs.promises.readFile(this.fileFor(entry.id));
    const data = this.unwrap(
      this.data.games.find((g) => g.id === entry.game),
      bytes
    );
    if (createHash('sha256').update(data).digest('hex') !== entry.digest)
      throw Error('The backup file is damaged.');
    return packaged ? bytes : data;
  }
}
module.exports = {
  Library,
  checkSetting,
  parseAddress,
  webURL,
  origin,
  gameFor,
  localGame,
  defaults,
  starter,
};
