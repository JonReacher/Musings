'use strict';
const {
  app,
  BrowserWindow,
  WebContentsView,
  Menu,
  session,
  ipcMain,
  protocol,
  dialog,
  shell,
  powerSaveBlocker,
} = require('electron');
const fs = require('node:fs'),
  path = require('node:path'),
  { randomUUID } = require('node:crypto');
const { Library, checkSetting, parseAddress, webURL, origin, gameFor, localGame } = require('./library.cjs');
const storage = require('./saves.cjs'),
  filters = require('./filters.cjs');
const root = path.resolve(__dirname, '..');
const { useExistingProfile } = require('./profile.cjs');
const catalog = require('./catalog.cjs'),
  safety = require('./safety.cjs');
const dir = useExistingProfile(app);
if (process.platform === 'win32') app.setAppUserModelId('com.jonragland.midnight');
if (!app.requestSingleInstanceLock()) app.exit(0);
protocol.registerSchemesAsPrivileged([
  { scheme: 'midnight-cover', privileges: { standard: true, secure: true } },
  { scheme: 'orbit-game', privileges: { standard: true, secure: true, supportFetchAPI: true } },
]);
const lib = new Library(dir),
  data = lib.data,
  cfg = data.settings;
const startingGPU = cfg.gpu;
const graphics = require('./graphics.cjs');
const startingChoice = graphics.configure(app, cfg);
const gpuMonitor = graphics.monitor(app, startingChoice, startingGPU, () => {
  if (!closing) refresh();
});
filters.loadLists(dir);
const pages = {
  library: 'Game library',
  favorites: 'Favorites',
  saves: 'Game saves',
  settings: 'Settings',
  performance: 'Performance',
  profiles: 'Profiles',
  safety: 'Browsing safety',
};
const sessions = new Map(),
  tabs = new Map(),
  jobs = new Map();
let win,
  active,
  serial = 0,
  immersive = false,
  closing = false,
  selectedGame = null,
  lastClose,
  updateTimer;
let syncTask = null,
  syncError = '',
  syncAbort,
  gallerySession;
function startDiscovery(manual = false) {
  if (syncTask) return syncTask;
  if (closing || (!manual && !cfg.autoDiscover)) return;
  const controller = new AbortController();
  syncAbort = controller;
  syncError = '';
  syncTask = Promise.resolve()
    .then(async () => {
      const fetcher = (url, options) => gallerySession.fetch(url, options);
      const report = await catalog.discover(fetcher, controller.signal);
      if (closing || controller.signal.aborted) return;
      const { added, covers } = catalog.merge(lib, report);
      refresh();
      if (added.length)
        status(
          'Added ' +
            added.length +
            ' new ' +
            (added.length === 1 ? 'title' : 'titles') +
            ' from your gallery.'
        );
      else if (manual) status('Library is up to date. Checked ' + data.catalog.found + ' listings.');
      await catalog.cacheCovers(dir, lib, fetcher, covers, controller.signal).catch(() => {});
    })
    .catch(() => {
      if (closing || controller.signal.aborted) return;
      syncError = 'Could not refresh the gallery. Your saved library is still available.';
      if (manual) status(syncError, true);
    })
    .finally(() => {
      syncTask = null;
      syncAbort = null;
      if (!closing) refresh();
    });
  refresh();
  return syncTask;
}
function allowed(url, notify = true) {
  if (safety.permits(data, url)) return true;
  if (notify) status(safety.message(url), true);
  return false;
}
function requireTrustedTabs(extra) {
  const blocked = [...tabs.values()].find((t) => !t.page && !safety.isTrusted(t.url, extra));
  if (blocked)
    throw Error(
      'Save and close the tab for ' +
        (webURL(blocked.url) ? new URL(blocked.url).origin : 'the unlisted site') +
        ' first, or add its HTTPS origin.'
    );
}

const CHROME = 88;
const prefs = {
  sandbox: true,
  nodeIntegration: false,
  contextIsolation: true,
  webSecurity: true,
  webviewTag: false,
  allowRunningInsecureContent: false,
};
const current = () => tabs.get(active);
const alive = (t) => t?.wc && !t.wc.isDestroyed();
const game = (id) => data.games.find((g) => g.id === id);
const profile = (id) => data.profiles.find((p) => p.id === id);
function send(kind, value) {
  if (win && !win.isDestroyed() && !win.webContents.isDestroyed())
    win.webContents.send('midnight-event', kind, value);
}
const status = (text, err = false) => send('notice', { text, err });
const report = (e) => status(e?.message || String(e), true);
function adEnabled(url) {
  try {
    return cfg.ads && !data.exceptions.includes(new URL(url).hostname);
  } catch {
    return cfg.ads;
  }
}
function snapshot() {
  const list = [];
  for (const t of tabs.values()) {
    const history = alive(t) && t.wc.navigationHistory;
    list.push({
      id: t.id,
      page: t.page,
      game: t.gameId,
      title: t.title,
      profile: t.profile,
      url: t.url,
      back: !!history && history.canGoBack(),
      forward: !!history && history.canGoForward(),
      loading: t.loading,
      error: t.error,
      muted: t.muted,
      blocked: t.blocked,
      protected: adEnabled(t.url),
      frozen: t.frozen,
      renderer: t.renderer,
      lastRenderer: t.renderer?.kind === 'menu' ? t.lastRenderer : undefined,
    });
  }
  return {
    ...data,
    tabs: list,
    active,
    selectedGame,
    immersive,
    max: win.isMaximized(),
    startingGPU,
    graphics: gpuMonitor.report,
    filter: filters.listStatus(),
    engine: process.versions.chrome,
    version: app.getVersion(),
    discovery: { busy: !!syncTask, error: syncError },
    includedOrigins: safety.included,
  };
}
function refresh() {
  if (win && !win.isDestroyed()) {
    win.setTitle((current()?.title || 'Library') + ' — Midnight');
    send('state', snapshot());
  }
}
function onBlocked(id, n = 1) {
  const t = [...tabs.values()].find((t) => alive(t) && t.wc.id === id);
  if (t) t.blocked += n;
  if (!updateTimer)
    updateTimer = setTimeout(() => {
      updateTimer = null;
      refresh();
    }, 350);
}
function installStar(s) {
  s.protocol.handle('orbit-game', (req) => {
    const u = new URL(req.url),
      mime = { '/index.html': 'text/html', '/style.css': 'text/css', '/game.js': 'text/javascript' };
    if (u.host !== 'starfall' || !Object.hasOwn(mime, u.pathname))
      return new Response('Missing', { status: 404 });
    return new Response(fs.readFileSync(path.join(root, 'game', u.pathname.slice(1))), {
      headers: {
        'content-type': mime[u.pathname] + '; charset=utf-8',
        'Content-Security-Policy':
          "default-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'",
      },
    });
  });
}
function getSession(pid, gid) {
  const key = pid + '-' + (gid || 'web');
  if (sessions.has(key)) return sessions.get(key);
  const s = session.fromPartition('persist:slot-' + key);
  sessions.set(key, s);
  s.setPermissionRequestHandler((_wc, p, reply) =>
    reply(['fullscreen', 'pointerLock', 'keyboardLock'].includes(p))
  );
  s.setPermissionCheckHandler((_wc, p) => ['fullscreen', 'pointerLock', 'keyboardLock'].includes(p));
  s.setDevicePermissionHandler(() => false);
  s.on('will-download', (event, item) => {
    if (cfg.blockDownloads) {
      event.preventDefault();
      status('Website downloads are disabled in Safety.', true);
      return;
    }
    item.setSaveDialogOptions({
      title: 'Save file',
      defaultPath: path.join(app.getPath('downloads'), path.basename(item.getFilename())),
    });
    item.once('done', (_event, state) =>
      status(
        state === 'completed'
          ? 'Download saved'
          : state === 'cancelled'
            ? 'Download canceled'
            : 'Download failed',
        state === 'interrupted'
      )
    );
  });
  if (gid === 'star') installStar(s);
  // Electron has one onBeforeRequest handler per session. Apply navigation
  // policy there as well as at the UI, popup and navigation entry points.
  filters.install(s, adEnabled, onBlocked, (url) => {
    if (gid === 'star' && url.startsWith('orbit-game://starfall/.midnight-')) return true;
    return !cfg.trustedOnly || safety.isTrusted(url, data.trustedOrigins);
  });
  return s;
}
const slot = (pid, gid) => pid + ':' + gid;
const findGame = (pid, gid) => [...tabs.values()].find((t) => t.profile === pid && t.gameId === gid);
function enqueue(key, operation) {
  const p = (jobs.get(key) || Promise.resolve()).catch(() => {}).then(operation);
  jobs.set(key, p);
  const end = () => {
    if (jobs.get(key) === p) jobs.delete(key);
  };
  p.then(end, end);
  return p;
}
const mode = (t) => {
  const value = game(t.gameId)?.background;
  return value && value !== 'default' ? value : cfg.background;
};
function place() {
  if (!win || win.isDestroyed()) return;
  const [width, height] = win.getContentSize(),
    top = immersive ? 0 : CHROME;
  for (const t of tabs.values())
    if (alive(t)) {
      const show = active === t.id && !t.error;
      if (show) t.view.setBounds({ x: 0, y: top, width, height: Math.max(1, height - top) });
      t.view.setVisible(show);
    }
}
// Page lifecycle suspension stops script timers as well as animation. Serialize
// changes with storage operations so quick tab switches cannot strand a page.
async function freeze(t, value) {
  if (!alive(t) || (!t.frozen && !value)) return;
  try {
    const api = t.wc.debugger;
    if (!api.isAttached()) api.attach('1.3');
    await api.sendCommand('Page.setWebLifecycleState', { state: value ? 'frozen' : 'active' });
    t.frozen = value;
  } catch {
    t.frozen = false;
    if (value) status('Full pause unavailable. Using Chromium background limits.', true);
  }
}
let displayLock;
function syncPower() {
  const wanted = !!(
    cfg.awake &&
    win &&
    !win.isDestroyed() &&
    !win.isMinimized() &&
    current()?.gameId &&
    !current().error
  );
  if (wanted && displayLock === undefined) displayLock = powerSaveBlocker.start('prevent-display-sleep');
  if (!wanted && displayLock !== undefined) {
    powerSaveBlocker.stop(displayLock);
    displayLock = undefined;
  }
}
function syncTab(t, leaving = false) {
  if (!alive(t)) return;
  const background = t.id !== active;
  const running = t.gameId && mode(t) === 'run';
  t.wc.setBackgroundThrottling(!running);
  t.wc.setAudioMuted(!!(t.muted || (background && t.gameId && (cfg.mute || mode(t) === 'pause'))));
  if (!t.gameId) {
    enqueue('web:' + t.id, async () => {
      if (!alive(t)) return;
      const pause = !!(
        cfg.focus &&
        t.id !== active &&
        t.ready &&
        !t.error &&
        current()?.gameId &&
        !t.wc.isCurrentlyAudible()
      );
      if (pause !== !!t.frozen) {
        await freeze(t, pause);
        refresh();
      }
    }).catch(report);
    return;
  }
  enqueue(slot(t.profile, t.gameId), async () => {
    if (!alive(t)) return;
    if (leaving && cfg.auto && t.ready && !t.frozen && !t.error) {
      try {
        await capture(t, 'Auto');
      } catch (e) {
        report(e);
      }
    }
    const suspend = t.id !== active && mode(t) === 'pause' && t.ready && !t.error;
    if (alive(t) && !!suspend !== !!t.frozen) {
      await freeze(t, !!suspend);
      refresh();
    }
  }).catch(report);
}
function select(t) {
  if (!t) return;
  const old = current();
  if (immersive && old !== t) setFull(false);
  active = t.id;
  place();
  if (old && old !== t) syncTab(old, true);
  syncTab(t);
  for (const other of tabs.values()) if (other !== t && other !== old && !other.gameId) syncTab(other);
  syncPower();
  if (alive(t) && !t.error) t.wc.focus();
  else win.webContents.focus();
  refresh();
}
function newTab(props = {}) {
  const t = {
    id: ++serial,
    profile: data.profile,
    title: pages.library,
    page: 'library',
    blocked: 0,
    muted: false,
    ...props,
  };
  tabs.set(t.id, t);
  return t;
}
function internal(page, create = false, gid = null) {
  if (!Object.hasOwn(pages, page)) return;
  const t = (!create && (current()?.page ? current() : [...tabs.values()].find((t) => t.page))) || newTab();
  t.profile = data.profile;
  t.page = page;
  t.placeholder = create;
  t.title = pages[page];
  selectedGame = gid;
  if (page === 'performance') gpuMonitor.updatePids();
  select(t);
}
function setFull(on) {
  if (!win || win.isDestroyed()) return;
  immersive = !!on;
  win.setFullScreen(immersive);
  place();
  refresh();
}
function registerGuest(t) {
  const wc = t.wc;
  const navigate = (e, url, redirect = false) => {
    if (!webURL(url) && !(t.gameId === 'star' && url === localGame)) {
      e.preventDefault();
      return;
    }
    if (!allowed(url)) {
      e.preventDefault();
      if (redirect && !t.ready) {
        t.error = safety.message(url);
        place();
        refresh();
      }
      return;
    }
    const match = gameFor(data.games, url);
    if ((match && match.id !== t.gameId) || (t.gameId && origin(url) !== origin(game(t.gameId).url))) {
      e.preventDefault();
      if (redirect && t.gameId && !t.ready) {
        t.error =
          'The game redirected to a different site. Open its final address in a regular tab, then add that address to your library.';
        t.url = game(t.gameId).url;
        place();
        refresh();
      }
      if (active === t.id) setImmediate(() => browse(url, true, t.profile));
    }
  };
  wc.on('will-navigate', (e) => navigate(e, e.url));
  wc.on('will-redirect', (e) => {
    if (e.isMainFrame) navigate(e, e.url, true);
  });
  wc.setWindowOpenHandler(({ url, disposition }) => {
    if (
      webURL(url) &&
      active === t.id &&
      ['new-window', 'foreground-tab', 'background-tab', 'default'].includes(disposition)
    )
      setImmediate(() => browse(url, true, t.profile));
    return { action: 'deny' };
  });
  wc.on('did-start-loading', () => {
    t.loading = true;
    refresh();
  });
  wc.on('did-stop-loading', () => {
    t.loading = false;
    const displayed = wc.getURL();
    if (!t.error && (webURL(displayed) || displayed === localGame)) {
      t.url = displayed;
      if (!t.ready) {
        t.ready = true;
        syncTab(t);
      }
    } else if (!t.error && !displayed) t.error = 'Page load stopped.';
    place();
    refresh();
  });
  wc.on('did-start-navigation', (e) => {
    if (e.isMainFrame && !e.isSameDocument) {
      t.ready = false;
      t.frozen = false;
      t.error = null;
      t.blocked = 0;
      t.fps = 0;
      clearReading(t);
      place();
      refresh();
    }
  });
  wc.on('did-navigate', (_e, url) => {
    t.url = url;
    refresh();
  });
  wc.on('did-navigate-in-page', (_e, url, main) => {
    if (main) {
      t.url = url;
      refresh();
    }
  });
  wc.on('page-title-updated', (_e, title) => {
    if (!t.gameId) t.title = title.slice(0, 120) || 'Website';
    refresh();
  });
  wc.on('did-finish-load', () => {
    t.ready = true;
    t.error = null;
    t.url = wc.getURL();
    place();
    syncTab(t);
    refresh();
  });
  wc.on('did-fail-load', (_e, code, reason, url, main) => {
    if (main && code !== -3) {
      t.ready = false;
      t.error = reason || 'Connection failed';
      t.url = url || t.url;
      place();
      syncPower();
      refresh();
    }
  });
  wc.on('render-process-gone', () => {
    clearReading(t);
    t.ready = false;
    t.error = 'The page stopped responding. Reload to try again.';
    place();
    refresh();
  });
  wc.on('enter-html-full-screen', () => {
    if (active === t.id) setFull(true);
  });
  wc.on('leave-html-full-screen', () => {
    if (active === t.id) setFull(false);
  });
  wc.on('before-input-event', keys);
  wc.on('context-menu', (_e, p) => {
    if (t.gameId && !p.isEditable) return;
    const entries = p.isEditable
      ? [{ role: 'cut' }, { role: 'copy' }, { role: 'paste' }, { role: 'selectAll' }]
      : [
          ...(p.selectionText ? [{ role: 'copy' }] : []),
          ...(webURL(p.linkURL)
            ? [{ label: 'Open link in new tab', click: () => browse(p.linkURL, true, t.profile) }]
            : []),
          {
            label: 'Back',
            enabled: wc.navigationHistory.canGoBack(),
            click: () => wc.navigationHistory.goBack(),
          },
          { label: 'Reload', click: () => wc.reload() },
        ];
    Menu.buildFromTemplate(entries).popup({ window: win });
  });
  filters.attach(wc, adEnabled, onBlocked);
}
function launch(gid, pid = data.profile, addr = null) {
  const g = game(gid);
  if (!g || !profile(pid)) throw Error('Choose a game and profile.');
  const present = findGame(pid, gid);
  if (present) return select(present);
  if (jobs.has(slot(pid, gid))) throw Error('Storage is busy. Please try again in a moment.');
  let url = addr || g.url;
  if (gid === 'ghost' && cfg.ghostGraphics !== 'default' && !new URL(url).searchParams.has('profile')) {
    const u = new URL(url);
    u.searchParams.set('profile', cfg.ghostGraphics);
    url = u.href;
  }
  if (!allowed(url)) return;
  if (g.unplayed) delete g.unplayed;
  data.last[pid] = gid;
  lib.save();
  openView(url, pid, g);
}
function openView(url, pid, g) {
  const view = new WebContentsView({ webPreferences: { ...prefs, session: getSession(pid, g?.id) } });
  const info = {
    profile: pid,
    gameId: g?.id,
    page: null,
    view,
    wc: view.webContents,
    url,
    title: g?.name || new URL(url).hostname,
    attempt: Date.now(),
    placeholder: false,
  };
  const t = current()?.placeholder ? Object.assign(current(), info) : newTab(info);
  view.setBackgroundColor('#131419');
  view.setVisible(false);
  win.contentView.addChildView(view);
  registerGuest(t);
  select(t);
  t.wc.loadURL(url).catch(() => {});
}
function browse(input, create = false, pid) {
  try {
    const url = parseAddress(input);
    if (!allowed(url)) return;
    const t = current();
    pid = pid || (t?.page ? data.profile : t?.profile) || data.profile;
    const g = gameFor(data.games, url);
    if (g) return launch(g.id, pid, url);
    if (!create && alive(t) && !t.gameId && t.profile === pid) {
      t.error = null;
      place();
      t.wc.loadURL(url).catch(() => {});
    } else openView(url, pid);
  } catch (e) {
    report(e);
  }
}
function destroyTab(t) {
  if (!tabs.has(t.id)) return;
  const index = [...tabs.keys()].indexOf(t.id);
  tabs.delete(t.id);
  if (alive(t)) {
    win.contentView.removeChildView(t.view);
    t.wc.close();
  }
  if (active === t.id) {
    const remain = [...tabs.values()];
    if (remain.length) select(remain[Math.min(index, remain.length - 1)]);
    else internal('library');
  } else refresh();
}
async function closeTab(t) {
  if (!t || t.closing) return;
  t.closing = true;
  if (t.gameId)
    await enqueue(slot(t.profile, t.gameId), async () => {
      if (cfg.auto && alive(t) && t.ready && !t.error && !t.frozen) {
        try {
          await capture(t, 'Auto');
        } catch (e) {
          report(e);
        }
      }
    });
  if (t.url) lastClose = { gameId: t.gameId, url: t.url, profile: t.profile };
  destroyTab(t);
}
async function capture(t, type) {
  if (!t.ready || t.error || !alive(t) || origin(t.wc.getURL()) !== origin(game(t.gameId).url))
    throw Error('Wait for the game to finish loading.');
  const buffer = await storage.capture(t.wc);
  const entry = await lib.record(game(t.gameId), t.profile, type, buffer);
  if (entry) refresh();
  return entry;
}
async function backup(t, type = 'Manual') {
  if (!t?.gameId) throw Error('Open a game from the library first.');
  if (type === 'Manual') status('Backing up ' + game(t.gameId).name + '…');
  return enqueue(slot(t.profile, t.gameId), async () => {
    if (type === 'Auto' && (!t.ready || t.frozen || !alive(t) || t.error)) return;
    if (t.frozen) await freeze(t, false);
    try {
      const entry = await capture(t, type);
      if (type === 'Manual')
        status(
          entry ? 'Backup saved for ' + game(t.gameId).name : 'No local data yet. Save in the game first.',
          !entry
        );
    } finally {
      if (t.id !== active && mode(t) === 'pause' && alive(t)) await freeze(t, true);
      refresh();
    }
  });
}
// Use an inert page on the game's origin in its dedicated, closed partition.
// No live game scripts can overwrite the restored save during shutdown.
async function restoreEntry(r) {
  const g = game(r.game);
  if (!g || r.profile !== data.profile) throw Error('Select this game’s profile first.');
  if (!allowed(g.url, false)) throw Error('Allow this game in Safety before restoring it.');
  const key = slot(r.profile, g.id);
  if (findGame(r.profile, g.id)) throw Error('Close the game tab before restoring.');
  await enqueue(key, async () => {
    const buffer = await lib.read(r);
    const s = getSession(r.profile, g.id);
    const u = new URL(g.url),
      scheme = u.protocol.slice(0, -1);
    const scratch = origin(g.url) + '/.midnight-' + randomUUID();
    const wc = new WebContentsView({ webPreferences: { ...prefs, session: s } }).webContents;
    const custom = scheme === 'orbit-game';
    if (custom) s.protocol.unhandle(scheme);
    try {
      s.protocol.handle(scheme, (req) =>
        req.url === scratch
          ? new Response('<!doctype html><title>Restore</title>', {
              headers: { 'Content-Type': 'text/html', 'Content-Security-Policy': "default-src 'none'" },
            })
          : new Response('Missing', { status: 404 })
      );
      await wc.loadURL(scratch);
      if (wc.getTitle() !== 'Restore' || wc.getURL() !== scratch)
        throw Error('Could not safely open this site’s storage.');
      const before = await storage.capture(wc);
      if (before) await lib.record(g, r.profile, 'Safety', before);
      await storage.restore(wc, buffer);
      s.flushStorageData();
    } finally {
      wc.close();
      s.protocol.unhandle(scheme);
      if (custom) installStar(s);
      refresh();
    }
  });
  status('Restored ' + g.name + '. Launch the game to continue.');
}
function focusAddress() {
  win.webContents.focus();
  send('address', null);
}
function keys(e, input) {
  if (input.type !== 'keyDown') return;
  const t = current(),
    key = input.key.toLowerCase(),
    ctrl = input.control;
  if (key === 'f11') {
    setFull(!immersive);
  } else if (key === 'escape' && immersive) {
    setFull(false);
  } else if (ctrl && key === 'l') {
    if (immersive) setFull(false);
    focusAddress();
  } else if (ctrl && key === 't' && input.shift && lastClose) {
    const { gameId, url, profile } = lastClose;
    lastClose = null;
    if (gameId) {
      try {
        launch(gameId, profile);
      } catch (err) {
        report(err);
      }
    } else browse(url, true, profile);
  } else if (ctrl && key === 't') {
    internal('library', true);
    focusAddress();
  } else if (ctrl && key === 'w') closeTab(t).catch(report);
  else if (ctrl && key === 'tab') {
    const all = [...tabs.values()];
    select(all[(all.indexOf(t) + (input.shift ? -1 : 1) + all.length) % all.length]);
  } else if (ctrl && key === 's' && t?.gameId) backup(t).catch(report);
  else if ((key === 'f5' || (ctrl && key === 'r')) && alive(t)) {
    t.wc.reload();
  } else if (input.alt && key === 'arrowleft' && alive(t)) t.wc.navigationHistory.goBack();
  else if (input.alt && key === 'arrowright' && alive(t)) t.wc.navigationHistory.goForward();
  else if (ctrl && ['+', '=', '-', '0'].includes(key) && alive(t)) {
    const z = t.wc.getZoomLevel();
    t.wc.setZoomLevel(key === '0' ? 0 : Math.max(-4, Math.min(5, z + (key === '-' ? -0.5 : 0.5))));
  } else return;
  e.preventDefault();
}
function changeSettings(key, value) {
  if (!checkSetting(key, value)) throw Error('Unknown preference.');
  if (key === 'trustedOnly' && value) requireTrustedTabs(data.trustedOrigins);
  cfg[key] = value;
  if (key === 'autoDiscover' && !value) syncAbort?.abort();
  lib.save();
  if (key === 'awake') syncPower();
  if (key === 'background' || key === 'mute' || key === 'focus') for (const t of tabs.values()) syncTab(t);
  if (key === 'ads') status('Reload open websites to apply the new page filters.');
  if ((key === 'gpu' && startingGPU !== value) || (key === 'gpuChoice' && startingChoice !== value))
    status('Close and reopen Midnight to apply your graphics preference.');
  if (key === 'ghostGraphics' && [...tabs.values()].some((t) => t.gameId === 'ghost'))
    status('Reopen Ghost Commander from the library to apply this preset.');
  refresh();
}
function addGame(opts) {
  const url = parseAddress(opts.url, false);
  const known =
    data.games.find((g) => g.url === url) ||
    data.games.find(
      (g) => g.discoveredAt && g.url === catalog.matchKey(url) && !new URL(url).search && !new URL(url).hash
    );
  if (known) {
    known.hidden = false;
    lib.save();
    internal('library');
    status('Game is in your library.');
    return;
  }
  const name = String(opts.name || new URL(url).hostname)
    .trim()
    .slice(0, 70);
  if (!name) throw Error('Name your game.');
  data.games.push({
    id: randomUUID(),
    name,
    url,
    genre: 'Web game',
    players: '',
    background: 'default',
    favorite: false,
  });
  lib.save();
  internal('library');
  status('Added ' + name + '. Launch it here to use its own save storage.');
}
function checkedRecord(id) {
  const r = data.records.find((r) => r.id === id && r.profile === data.profile);
  if (!r) throw Error('Backup not found.');
  return r;
}
async function doAction(name, a = {}) {
  const t = current();
  const g = game(a.id);
  switch (name) {
    case 'state':
      return snapshot();
    case 'min':
      win.minimize();
      break;
    case 'max':
      win.isMaximized() ? win.unmaximize() : win.maximize();
      break;
    case 'quit':
      win.close();
      break;
    case 'activate':
      select(tabs.get(a.id));
      break;
    case 'close':
      await closeTab(tabs.get(a.id));
      break;
    case 'new':
      internal('library', true);
      focusAddress();
      break;
    case 'page':
      internal(a.page, false, g?.id);
      break;
    case 'browse':
      browse(a.url, a.create);
      break;
    case 'launch':
      launch(a.id);
      break;
    case 'back':
      if (alive(t)) t.wc.navigationHistory.goBack();
      break;
    case 'forward':
      if (alive(t)) t.wc.navigationHistory.goForward();
      break;
    case 'refresh':
      if (alive(t)) {
        if (!t.error) t.wc.reload();
        else {
          t.error = null;
          place();
          t.wc.loadURL(t.url).catch(() => {});
        }
      } else refresh();
      break;
    case 'stop':
      if (alive(t)) t.wc.stop();
      break;
    case 'focus':
      if (alive(t)) t.wc.focus();
      break;
    case 'full':
      setFull(!immersive);
      break;
    case 'mute':
      if (alive(t)) {
        t.muted = !t.muted;
        syncTab(t);
        refresh();
      }
      break;
    case 'graphics-check':
      if (t?.page === 'performance') await gpuMonitor.check(win.webContents);
      break;
    case 'discover':
      await startDiscovery(true);
      break;
    case 'trust': {
      const value = safety.trustedOrigin(a.url);
      if (!data.trustedOrigins.includes(value) && !safety.included.includes(value)) {
        if (data.trustedOrigins.length >= 100) throw Error('Remove an old site before adding another.');
        data.trustedOrigins.push(value);
        lib.save();
        refresh();
      }
      break;
    }
    case 'untrust': {
      const next = data.trustedOrigins.filter((value) => value !== a.url);
      if (cfg.trustedOnly) requireTrustedTabs(next);
      data.trustedOrigins = next;
      lib.save();
      refresh();
      break;
    }
    case 'setting':
      changeSettings(a.key, a.value);
      break;
    case 'add':
      addGame(a);
      break;
    case 'favorite':
      if (g) {
        g.favorite = !g.favorite;
        lib.save();
        refresh();
      }
      break;
    case 'edit':
      if (!g) break;
      if (a.name?.trim() && a.name.trim() !== g.name) {
        g.name = a.name.trim().slice(0, 70);
        if (g.discoveredAt) g.renamed = true;
      }
      if (['default', ...['pause', 'limit', 'run']].includes(a.mode)) g.background = a.mode;
      if (typeof a.hidden === 'boolean') g.hidden = a.hidden;
      lib.save();
      for (const x of tabs.values())
        if (x.gameId === g.id) {
          x.title = g.name;
          syncTab(x);
        }
      refresh();
      break;
    case 'profile':
      if (a.name?.trim()) {
        const p = { id: randomUUID(), name: a.name.trim().slice(0, 32) };
        data.profiles.push(p);
        data.profile = p.id;
      } else if (profile(a.id)) data.profile = a.id;
      lib.save();
      internal('library');
      break;
    case 'backup':
      await backup(a.id ? findGame(data.profile, a.id) : t);
      break;
    case 'restore':
      await restoreEntry(checkedRecord(a.id));
      break;
    case 'delete':
      lib.remove(checkedRecord(a.id));
      refresh();
      break;
    case 'folder': {
      const reason = await shell.openPath(lib.dir);
      if (reason) throw Error(reason);
      break;
    }
    case 'export': {
      const r = checkedRecord(a.id),
        bytes = await lib.read(r, true);
      const fn = game(r.game).name.replace(/[^a-zA-Z0-9_-]/g, '-') + '-' + r.at + '.midnight';
      const { canceled, filePath } = await dialog.showSaveDialog(win, {
        defaultPath: fn,
        title: 'Export private backup',
        filters: [{ name: 'Midnight backup', extensions: ['midnight'] }],
      });
      if (!canceled) {
        await fs.promises.writeFile(filePath, bytes, { mode: 0o600 });
        status('Backup exported. Keep it private.');
      }
      break;
    }
    case 'import': {
      if (!g) throw Error('Select a game.');
      const pid = data.profile;
      const { canceled, filePaths } = await dialog.showOpenDialog(win, {
        title: 'Import a trusted Midnight backup for ' + g.name,
        properties: ['openFile'],
        filters: [{ name: 'Midnight or Orbit backup', extensions: ['midnight', 'orbit'] }],
      });
      if (canceled) break;
      if (fs.statSync(filePaths[0]).size > 50 * 1024 * 1024) throw Error('File too large.');
      const bytes = await fs.promises.readFile(filePaths[0]);
      await lib.record(g, pid, 'Imported', lib.unwrap(g, bytes));
      refresh();
      status('Backup imported. Restore it when ready.');
      break;
    }
    case 'updateLists':
      await filters.updateLists(dir);
      refresh();
      status('Filter list updated.');
      break;
    case 'shield': {
      if (!cfg.ads || !webURL(t?.url)) {
        internal('settings');
        break;
      }
      const host = new URL(t.url).hostname,
        on = adEnabled(t.url);
      const target = t;
      const result = await dialog.showMessageBox(win, {
        type: 'question',
        title: 'Midnight ad blocker',
        message: (on ? 'Turn off' : 'Turn on') + ' blocking for ' + host + '?',
        detail:
          target.blocked +
          ' requests blocked in this tab. This reloads the page, so save any progress first.',
        buttons: [on ? 'Turn off and reload' : 'Turn on and reload', 'Cancel'],
        defaultId: 1,
        cancelId: 1,
      });
      if (result.response === 0 && alive(target) && new URL(target.url).hostname === host) {
        data.exceptions = data.exceptions.filter((x) => x !== host);
        if (on) data.exceptions.push(host);
        lib.save();
        target.wc.reload();
        refresh();
      }
      break;
    }
    case 'removeException':
      data.exceptions = data.exceptions.filter((host) => host !== a.host);
      lib.save();
      refresh();
      break;
    default:
      throw Error('Unknown command.');
  }
}
ipcMain.handle('midnight', async (e, name, args) => {
  if (!win || e.sender !== win.webContents || e.senderFrame !== win.webContents.mainFrame)
    throw Error('Invalid sender.');
  try {
    return await doAction(name, args);
  } catch (err) {
    report(err);
    return { failure: err.message };
  }
});
function tick() {
  if (!win || win.isDestroyed() || closing) return;
  if (cfg.auto) {
    const now = Date.now();
    for (const tab of tabs.values())
      if (tab.gameId && tab.ready && !tab.frozen && now - (tab.attempt || 0) >= cfg.interval * 60000) {
        tab.attempt = now;
        backup(tab, 'Auto').catch(report);
      }
  }
}
function clearReading(t) {
  t.gpuEpoch = (t.gpuEpoch || 0) + 1;
  t.renderer = undefined;
  t.lastRenderer = undefined;
  t.probing = false;
}
function sampleGame() {
  const t = current();
  if (
    closing ||
    !alive(t) ||
    !t.ready ||
    t.frozen ||
    t.error ||
    t.probing ||
    !graphics.gameTargets.includes(t.gameId) ||
    win.isMinimized()
  )
    return;
  const epoch = t.gpuEpoch;
  t.probing = true;
  graphics
    .probe(t.wc, t.gameId)
    .then((reading) => {
      if (!alive(t) || t.gpuEpoch !== epoch || !reading || closing || !tabs.has(t.id)) return;
      const changed =
        t.renderer?.kind !== reading.kind ||
        t.renderer?.raw !== reading.raw ||
        t.renderer?.vendor !== reading.vendor;
      t.renderer = { ...reading, at: Date.now() };
      if (['cpu', 'gl', 'software', 'lost'].includes(reading.kind)) t.lastRenderer = t.renderer;
      if (changed) refresh();
    })
    .catch(() => {})
    .finally(() => {
      if (epoch === t.gpuEpoch) t.probing = false;
    });
}
function measure() {
  const t = current();
  if (!t || win.isDestroyed() || (!cfg.metrics && t.page !== 'performance')) return;
  const stats = app.getAppMetrics();
  const cpu = stats.reduce((n, s) => n + s.cpu.percentCPUUsage, 0);
  const mem = stats.reduce((n, s) => n + s.memory.workingSetSize, 0) / 1024;
  send('stats', { cpu: Math.round(cpu * 10) / 10, mem: Math.round(mem), fps: t.fps || 0 });
  if (!cfg.metrics || !alive(t) || !t.ready || t.sampling || immersive || win.isMinimized()) return;
  t.sampling = true;
  const counter = `new Promise(resolve=>{
    let start,frames=0,done=false;
    const end=value=>{done=true;resolve(value)};
    setTimeout(()=>end(0),1100);
    function frame(at){if(done)return;if(!start)start=at;else frames++;
      if(at-start>=600)end(Math.round(frames*1000/(at-start)));else requestAnimationFrame(frame)}
    requestAnimationFrame(frame)
  })`;
  t.wc
    .executeJavaScriptInIsolatedWorld(788, [{ code: counter }])
    .then((f) => (t.fps = f))
    .catch(() => {})
    .finally(() => (t.sampling = false));
}
app.on('second-instance', () => {
  if (win) {
    win.restore();
    win.focus();
  }
});
app.on('window-all-closed', () => app.quit());
app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  // Never share cookies, storage or service workers with browsing sessions.
  gallerySession = session.fromPartition('midnight-catalog', { cache: false });
  gallerySession.setPermissionRequestHandler((_wc, _permission, done) => done(false));
  gallerySession.setPermissionCheckHandler(() => false);
  session.defaultSession.protocol.handle('midnight-cover', (req) => catalog.coverResponse(dir, req.url));
  win = new BrowserWindow({
    width: 1440,
    height: 920,
    minWidth: 940,
    minHeight: 650,
    frame: false,
    show: false,
    backgroundColor: '#101115',
    icon: path.join(root, 'assets', 'midnight.png'),
    webPreferences: { ...prefs, preload: path.join(__dirname, 'preload.cjs') },
  });
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  win.webContents.on('will-navigate', (e) => e.preventDefault());
  win.webContents.on('before-input-event', keys);
  win.webContents.once('did-finish-load', () => {
    startDiscovery();
    gpuMonitor.check(win.webContents).catch(() => {});
  });
  // A restarted GPU may be a different adapter or a software fallback.
  app.on('child-process-gone', (_event, details) => {
    if (details.type !== 'GPU' || closing || win.isDestroyed()) return;
    for (const t of tabs.values()) clearReading(t);
    gpuMonitor.invalidate();
    setTimeout(() => {
      if (!closing && !win.isDestroyed()) gpuMonitor.check(win.webContents).catch(() => {});
    }, 1800);
  });
  win.on('resize', place);
  win.on('minimize', syncPower);
  win.on('restore', syncPower);
  win.on('maximize', refresh);
  win.on('unmaximize', refresh);
  win.on('leave-full-screen', () => {
    immersive = false;
    place();
    refresh();
  });
  win.on('enter-full-screen', place);
  win.once('ready-to-show', () => win.show());
  win.on('close', (e) => {
    if (closing === 'done') return;
    e.preventDefault();
    if (closing) return;
    closing = true;
    syncAbort?.abort();
    const pending = [...jobs.values()];
    if (cfg.auto)
      for (const t of tabs.values())
        if (t.gameId && alive(t) && t.ready && !t.frozen) pending.push(backup(t, 'Auto'));
    const deadline = new Promise((r) => setTimeout(r, 5000));
    Promise.race([Promise.allSettled(pending), deadline]).finally(() => {
      for (const s of sessions.values()) s.flushStorageData();
      for (const t of tabs.values()) if (alive(t)) t.wc.close();
      closing = 'done';
      win.destroy();
    });
  });
  internal('library');
  win.loadFile(path.join(root, 'ui', 'index.html'));
  setInterval(tick, 15000);
  setInterval(measure, 1500);
  setInterval(sampleGame, 1800);
  if (cfg.autoLists && Date.now() - filters.listStatus().updatedAt > 7 * 86400000)
    filters
      .updateLists(dir)
      .then(refresh)
      .catch(() => status('Filter refresh unavailable. Using stored rules.'));
});
