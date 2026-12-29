'use strict';
// Treat the public gallery as a document, never a browser page. No script, style,
// iframe, link or resource in the document is evaluated by the HTML parser.
const { parse } = require('parse5');
const { randomUUID, createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const SITE = 'https://jonragland.com';
const GALLERY = SITE + '/apps.html';
const REPOSITORY = 'https://raw.githubusercontent.com/JonReacher/Musings/main/apps.html';
const MAX_HTML = 512 * 1024,
  MAX_IMAGE = 3 * 1024 * 1024,
  MAX_GAMES = 300;
const clean = (text) =>
  String(text)
    .replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/gu, ' ')
    .replace(/\s+/gu, ' ')
    .trim();
const attr = (node, name) => node?.attrs?.find((a) => a.name === name)?.value || '';
const hasClass = (node, name) => attr(node, 'class').split(/\s+/).includes(name);

function* children(node) {
  const stack = [node];
  while (stack.length) {
    const item = stack.pop();
    if (
      !item ||
      ['script', 'style', 'template', 'noscript', 'iframe', 'svg', 'object', 'math'].includes(item.tagName)
    )
      continue;
    yield item;
    for (let i = (item.childNodes?.length || 0) - 1; i >= 0; i--) stack.push(item.childNodes[i]);
  }
}
const descendants = (n, tag) => [...children(n)].filter((t) => t.tagName === tag);
const plainText = (n) =>
  clean(
    [...children(n)]
      .filter((t) => t.nodeName === '#text')
      .map((t) => t.value)
      .join(' ')
  );

// Pages generates one launcher per top-level project directory. Never treat
// explicit credentials, escaped separators or traversal as project names.
function sitePath(input) {
  if (typeof input !== 'string' || !input || input.length > 768 || /[\\\u0000-\u001f\u007f?#]/u.test(input))
    return null;
  try {
    const candidate = input.trim().replace(/^\.\//, '');
    const absolute = /^https:\/\/jonragland\.com(?::443)?\//i;
    if (/^[a-z][a-z0-9.+-]*:/i.test(candidate) && !absolute.test(candidate)) return null;
    if (candidate.startsWith('//')) return null;
    const raw = candidate.replace(absolute, '').replace(/^\//, '').replace(/\/$/, '');
    const parts = raw.split('/').map(decodeURIComponent);
    if (
      !parts.length ||
      parts.some(
        (p) =>
          p.startsWith('.') ||
          p.startsWith(' ') ||
          p.endsWith(' ') ||
          !p ||
          p.length > 120 ||
          !/^[-\p{L}\p{N}\p{M} _().~'+&!,]+$/u.test(p)
      )
    )
      return null;
    return parts;
  } catch {
    return null;
  }
}
// Match the site's Python quote() encoding for folder names.
const encodeFolder = (value) =>
  encodeURIComponent(value).replace(/[!'()*]/g, (c) => '%' + c.codePointAt(0).toString(16).toUpperCase());
function launcher(input) {
  const items = sitePath(input);
  if (!items) return null;
  if (items[1] === 'index.html' && items.length === 2) items.pop();
  if (
    items.length !== 1 ||
    ['makers-mark', 'assets', 'index.html', 'apps.html'].includes(items[0].toLowerCase())
  )
    return null;
  if (/\.(?:html?|js|json|exe|bat|zip|svg|jpe?g|png|gif|webp|css)$/i.test(items[0])) return null;
  return SITE + '/' + encodeFolder(items[0]) + '/';
}
function artwork(input, gameURL) {
  const parts = sitePath(input);
  if (!parts || parts.length < 2 || parts.length > 6 || !/\.(?:png|jpe?g|webp)$/i.test(parts.at(-1)))
    return null;
  if (parts[0] !== 'assets' && SITE + '/' + encodeFolder(parts[0]) + '/' !== gameURL) return null;
  return SITE + '/' + parts.map(encodeFolder).join('/');
}

function parseGallery(html) {
  if (typeof html !== 'string' || Buffer.byteLength(html) > MAX_HTML) throw Error('Invalid gallery size.');
  const doc = parse(html, { scriptingEnabled: false });
  const list = new Map();
  for (const card of descendants(doc, 'article')) {
    if (!hasClass(card, 'card')) continue;
    const heading = descendants(card, 'h2')[0];
    const link = descendants(heading, 'a')[0];
    const url = launcher(attr(link, 'href'));
    const title = [...plainText(link)].slice(0, 70).join('').trim();
    if (!url || !title || list.has(url)) continue;
    const tags = [...children(card)].find((n) => hasClass(n, 'tags'));
    const labels = descendants(tags, 'li').map((n) => plainText(n).toLowerCase());
    const kind = labels.includes('game') ? 'game' : labels.includes('browser app') ? 'app' : 'other';
    const thumb = [...children(card)].find((n) => hasClass(n, 'thumb'));
    const image = artwork(attr(descendants(thumb, 'img')[0], 'src'), url);
    list.set(url, { url, title, kind, image });
    if (list.size > MAX_GAMES) throw Error('Too many projects in gallery.');
  }
  if (![...list.values()].some((item) => item.kind !== 'other'))
    throw Error('No recognizable game listings.');
  return list;
}

async function download(fetcher, url, limit, allowedTypes, signal) {
  const response = await fetcher(url, {
    method: 'GET',
    redirect: 'error',
    credentials: 'omit',
    cache: 'no-store',
    referrerPolicy: 'no-referrer',
    signal,
    headers: { 'Cache-Control': 'no-cache', Accept: allowedTypes.join(', ') },
  });
  const type = response.headers.get('content-type')?.split(';')[0].trim().toLowerCase();
  if (
    response.status !== 200 ||
    !response.body ||
    response.redirected ||
    (response.url && response.url !== url) ||
    !allowedTypes.includes(type) ||
    Number(response.headers.get('content-length')) > limit
  ) {
    await response.body?.cancel().catch(() => {});
    throw Error('Unexpected catalog response.');
  }
  const chunks = [];
  let total = 0;
  for await (const chunk of response.body) {
    total += chunk.byteLength;
    if (total > limit) throw Error('Catalog item too large.');
    chunks.push(chunk);
  }
  return { bytes: Buffer.concat(chunks, total), type };
}
async function loadGallery(fetcher, url, signal) {
  const timed = AbortSignal.any([signal, AbortSignal.timeout(10000)]);
  const { bytes } = await download(fetcher, url, MAX_HTML, ['text/html', 'text/plain'], timed);
  return parseGallery(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
}

async function discover(fetcher, signal = new AbortController().signal) {
  // Check both independent public copies. The live card wins if the repo and
  // website differ during publication. A new repo-only entry may be visible
  // shortly before the game is served. Existing entries are never removed.
  const [github, site] = await Promise.allSettled([
    loadGallery(fetcher, REPOSITORY, signal),
    loadGallery(fetcher, GALLERY, signal),
  ]);
  signal.throwIfAborted();
  if (!github.value && !site.value)
    throw Error('Could not read either gallery. Your saved library is still available.');
  const cards = new Map([...(github.value || []), ...(site.value || [])]);
  if (cards.size > MAX_GAMES) throw Error('Unexpected gallery size. Your library is unchanged.');
  return {
    items: [...cards.values()].filter((card) => card.kind !== 'other'),
    source:
      github.value && site.value ? 'GitHub and jonragland.com' : site.value ? 'jonragland.com' : 'GitHub',
  };
}

function matchKey(url) {
  const u = new URL(url);
  return u.origin === SITE ? launcher(u.origin + u.pathname) : null;
}
// Work from the latest local state after I/O has finished. User changes made
// while the request is in flight, including hide and rename, take precedence.
function merge(library, report, at = Date.now()) {
  const data = library.data;
  const games = data.games.map((g) => ({ ...g }));
  const byAddress = new Map();
  for (const g of games) {
    const key = matchKey(g.url);
    if (key && !byAddress.has(key)) byAddress.set(key, g);
  }
  const added = [];
  let found = 0;
  const covers = [];
  for (const item of report.items) {
    if (item.kind === 'app' && !data.settings.includeApps) continue;
    found++;
    let g = byAddress.get(item.url);
    if (!g) {
      if (games.filter((x) => x.discoveredAt).length >= MAX_GAMES)
        throw Error('Automatic game limit reached. Your library is unchanged.');
      g = {
        id: randomUUID(),
        url: item.url,
        name: item.title,
        players: '',
        background: 'default',
        favorite: false,
        discoveredAt: at,
        unplayed: true,
      };
      games.push(g);
      byAddress.set(item.url, g);
      added.push(g.id);
    }
    // Bundled and manually added games keep their own names and artwork.
    if (!g.discoveredAt) continue;
    if (!g.renamed) g.name = item.title;
    g.genre = item.kind === 'app' ? 'Browser app' : 'Web game';
    g.catalogKind = item.kind;
    if (!g.hidden && item.image) covers.push({ id: g.id, image: item.image });
  }
  const prior = { games: data.games, catalog: data.catalog };
  data.games = games;
  data.catalog = { at, source: report.source, found, added: added.length };
  try {
    library.save();
  } catch (error) {
    Object.assign(data, prior);
    throw error;
  }
  return { added, covers };
}

const imageTypes = ['image/jpeg', 'image/png', 'image/webp'];
function kindOfImage(bytes) {
  if (bytes.length < 24) return null;
  if (bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) return 'image/png';
  if (bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255) return 'image/jpeg';
  if (bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP')
    return 'image/webp';
  return null;
}
const coverKey = (url) => createHash('sha256').update(url).digest('hex');
function coverFile(dir, key) {
  if (!/^[a-f0-9]{64}$/.test(key)) throw Error('Invalid cover.');
  return path.join(dir, 'Covers', key + '.img');
}
// Store only inert raster bytes in a separate cache. A failed cover never
// prevents a new launcher from being added. Chromium decodes the image in the UI.
async function cacheCover(dir, fetcher, image, signal) {
  const key = coverKey(image),
    file = coverFile(dir, key);
  const present = await fs.promises.stat(file).catch(() => null);
  if (present?.isFile() && present.size > 0 && present.size <= MAX_IMAGE) return key;
  const { bytes, type } = await download(
    fetcher,
    image,
    MAX_IMAGE,
    imageTypes,
    AbortSignal.any([signal, AbortSignal.timeout(5500)])
  );
  if (kindOfImage(bytes) !== type) throw Error('Unexpected image format.');
  signal.throwIfAborted();
  await fs.promises.mkdir(path.dirname(file), { recursive: true });
  await fs.promises.writeFile(file + '.tmp', bytes, { mode: 0o600 });
  await fs.promises.rename(file + '.tmp', file);
  return key;
}
async function cacheCovers(dir, library, fetcher, jobs, signal) {
  const timed = AbortSignal.any([signal, AbortSignal.timeout(12000)]);
  const seen = new Map(),
    ready = new Map();
  let attempts = 0;
  // Bound uncached downloads per check. Each launch can fill additional gaps.
  for (const job of jobs) {
    if (timed.aborted) break;
    const g = library.data.games.find((item) => item.id === job.id);
    if (!g || g.hidden || job.image !== artwork(job.image, g.url)) continue;
    const key = coverKey(job.image);
    if (g.art === key && fs.existsSync(coverFile(dir, key))) continue;
    if (!seen.has(key)) {
      if (attempts >= 8) continue;
      attempts++;
      seen.set(key, await cacheCover(dir, fetcher, job.image, timed).catch(() => null));
    }
    if (seen.get(key)) ready.set(g.id, key);
  }
  if (signal.aborted || !ready.size) return;
  const previous = library.data.games;
  library.data.games = previous.map((g) => (ready.has(g.id) ? { ...g, art: ready.get(g.id) } : g));
  try {
    library.save();
  } catch (e) {
    library.data.games = previous;
    throw e;
  }
}
async function coverResponse(dir, url) {
  try {
    const key = /^midnight-cover:\/\/library\/([a-f0-9]{64})$/.exec(url)?.[1];
    if (!key) throw Error();
    const file = coverFile(dir, key);
    if ((await fs.promises.stat(file)).size > MAX_IMAGE) throw Error();
    const bytes = await fs.promises.readFile(file);
    const type = kindOfImage(bytes);
    if (!type) throw Error();
    return new Response(bytes, {
      headers: {
        'Content-Type': type,
        'X-Content-Type-Options': 'nosniff',
        'Content-Security-Policy': "default-src 'none'",
      },
    });
  } catch {
    return new Response(null, { status: 404 });
  }
}
module.exports = {
  SITE,
  GALLERY,
  REPOSITORY,
  parseGallery,
  launcher,
  artwork,
  matchKey,
  discover,
  merge,
  cacheCovers,
  coverResponse,
};
