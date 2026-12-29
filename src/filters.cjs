'use strict';

const fs = require('node:fs');
const path = require('node:path');

const SOURCE = 'https://easylist.to/easylist/easylist.txt';
const BUNDLE = path.join(__dirname, 'filter-data', 'domains.txt');
const CACHE = 'easylist-domains.txt';
const MAX_BYTES = 12 * 1024 * 1024;

// Keep a small set of common ad networks even where the full list uses
// qualifiers that this intentionally limited parser does not implement.
const networks = [
  'doubleclick.net',
  'googlesyndication.com',
  'googleadservices.com',
  'googletagservices.com',
  'adservice.google.com',
  'ads.youtube.com',
  'adsafeprotected.com',
  'amazon-adsystem.com',
  'criteo.com',
  'pubmatic.com',
  'adnxs.com',
  'taboola.com',
  'outbrain.com',
  'rubiconproject.com',
  'adsrvr.org',
  'openx.net',
];

let domains = new Set(networks);
let updatedAt = 0;
let updating;

function parse(text, external) {
  if (external && !/^\[Adblock Plus .*\]\r?\n/.test(text)) throw new Error('Unexpected list format.');
  const entries = new Set(networks);
  for (const line of text.split(/\r?\n/)) {
    if (external && !(line.startsWith('||') && line.endsWith('^'))) continue;
    const host = external ? line.slice(2, -1) : line;
    if (host.length <= 253 && /^[a-z0-9-]+(?:\.[a-z0-9-]+)+$/.test(host)) entries.add(host);
  }
  if (entries.size < 10000 || entries.size > 200000) throw new Error('Incomplete ad filter list.');
  return entries;
}

function listStatus() {
  return { domains: domains.size, updatedAt };
}

function loadLists(dir) {
  try {
    const file = path.join(dir, CACHE);
    const stat = fs.statSync(file);
    if (stat.size > MAX_BYTES) throw new Error('List too large.');
    domains = parse(fs.readFileSync(file, 'utf8'), false);
    updatedAt = Math.round(stat.mtimeMs);
  } catch {
    domains = parse(fs.readFileSync(BUNDLE, 'utf8'), false);
    updatedAt = 0;
  }
  return listStatus();
}

async function download(dir) {
  // Electron's network stack respects the host OS proxy configuration.
  const client = process.versions.electron ? require('electron').net : globalThis;
  const result = await client.fetch(SOURCE, {
    credentials: 'omit',
    redirect: 'error',
    signal: AbortSignal.timeout(25000),
  });
  if (!result.ok || !result.body) throw new Error('Could not download the ad filter list.');
  const chunks = [];
  let size = 0;
  for await (const chunk of result.body) {
    size += chunk.length;
    if (size > MAX_BYTES) throw new Error('List too large.');
    chunks.push(chunk);
  }
  // The only accepted payload is a collection of literal hostnames. Do not
  // accept pattern expressions, scripts, CSS, or URLs in the download.
  const next = parse(Buffer.concat(chunks).toString('utf8'), true);
  const file = path.join(dir, CACHE);
  await fs.promises.mkdir(dir, { recursive: true });
  await fs.promises.writeFile(file + '.tmp', [...next].sort().join('\n') + '\n', { mode: 0o600 });
  await fs.promises.rename(file + '.tmp', file);
  domains = next;
  updatedAt = Date.now();
  return listStatus();
}

function updateLists(dir) {
  if (!updating)
    updating = download(dir).finally(() => {
      updating = undefined;
    });
  return updating;
}

const youtube = /(^|\.)(youtube\.com|youtube-nocookie\.com)$/;
const ytAds =
  /^\/(?:api\/stats\/ads|pagead|ptracking\/ads|youtubei\/v1\/(?:player\/ad_break|ad_break|get_midroll_info)|get_midroll_info|get_video_info_ads)(?:\/|$)/;

function shouldBlock(url) {
  if (!/^https?:\/\//i.test(url)) return false;
  const parsed = new URL(url);
  let host = parsed.hostname.replace(/\.$/, '');
  if (youtube.test(host) && ytAds.test(parsed.pathname)) return true;

  // Whole DNS label matches only. Never use substring matches on URLs,
  // query strings or media URLs shared between content and ads.
  while (host.includes('.')) {
    if (domains.has(host)) return true;
    host = host.slice(host.indexOf('.') + 1);
  }
  return false;
}

function install(session, isEnabled, onBlocked, allowMainFrame = () => true) {
  session.webRequest.onBeforeRequest((details, callback) => {
    let cancel = false;
    try {
      if (details.resourceType === 'mainFrame') {
        cancel = !allowMainFrame(details.url);
      } else {
        const page =
          details.webContents?.getURL() ||
          details.referrer ||
          (details.initiatorOrigin !== 'null' && details.initiatorOrigin) ||
          details.url;
        cancel = isEnabled(page) && shouldBlock(details.url);
        if (cancel && details.webContentsId != null) onBlocked(details.webContentsId, 1);
      }
    } catch {
      // The host tab may disappear between dispatch and getURL().
      if (details.resourceType === 'mainFrame') cancel = true;
    }
    callback({ cancel: Boolean(cancel) });
  });
}

const adCss = `
  ins.adsbygoogle, div[id^="div-gpt-ad-"], iframe[id^="google_ads_iframe_"],
  iframe[id^="aswift_"], [data-ad-client^="ca-pub-"] {
    display: none !important;
  }
`;

const ytCss = `
  ytd-ad-slot-renderer, ytd-in-feed-ad-layout-renderer,
  ytd-promoted-sparkles-web-renderer, ytd-promoted-sparkles-text-search-renderer,
  ytd-promoted-video-renderer, ytd-display-ad-renderer,
  ytd-action-companion-ad-renderer, ytd-player-legacy-desktop-watch-ads-renderer,
  ytd-banner-promo-renderer, ytd-statement-banner-renderer,
  ytd-rich-item-renderer:has(ytd-ad-slot-renderer),
  ytd-rich-section-renderer:has(ytd-in-feed-ad-layout-renderer),
  ytm-promoted-video-renderer, ytm-ad-slot-renderer,
  #masthead-ad, #player-ads, .ytp-ad-overlay-container,
  .ytp-ad-image-overlay, .ytp-ad-text-overlay {
    display: none !important;
  }
`;

// Executed in an isolated world on YouTube. Use the existing player button
// only once the site offers it. Never alter the media timeline or responses.
function skipWhenOffered() {
  if (
    location.protocol !== 'https:' ||
    !/(^|\.)(youtube\.com|youtube-nocookie\.com)$/.test(location.hostname)
  )
    return;
  const selectors = 'button.ytp-skip-ad-button, button.ytp-ad-skip-button, button.ytp-ad-skip-button-modern';
  let lastClick = 0;
  const timer = setInterval(() => {
    if (Date.now() - lastClick < 2000) return;
    const player = document.querySelector('#movie_player.ad-showing, #movie_player.ad-interrupting');
    if (!player) return;
    for (const button of player.querySelectorAll(selectors)) {
      if (button.disabled || button.getAttribute('aria-disabled') === 'true') continue;
      if (!button.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
      const { width, height } = button.getBoundingClientRect();
      if (width > 0 && height > 0) {
        lastClick = Date.now();
        button.click();
        break;
      }
    }
  }, 500);
  window.addEventListener(
    'pagehide',
    (event) => {
      if (!event.persisted) clearInterval(timer);
    },
    { once: true }
  );
}

function attach(contents, isEnabled) {
  contents.on('dom-ready', () => {
    const url = contents.getURL();
    if (!/^https?:\/\//i.test(url) || !isEnabled(url)) return;
    const isYT = youtube.test(new URL(url).hostname);
    contents.insertCSS(adCss + (isYT ? ytCss : ''), { cssOrigin: 'user' }).catch(() => {});
    if (isYT) {
      contents
        .executeJavaScriptInIsolatedWorld(953, [{ code: '(' + skipWhenOffered.toString() + ')()' }])
        .catch(() => {});
    }
  });
}

module.exports = { install, attach, loadLists, updateLists, listStatus };
