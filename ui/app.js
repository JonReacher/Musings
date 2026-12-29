'use strict';
const $ = (sel) => document.querySelector(sel),
  $$ = (sel) => [...document.querySelectorAll(sel)];
const bridge = window.midnight;
const esc = (s) =>
  String(s ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
  );
function ico(name, size = 18, fill = false) {
  const nodes = lucide[name] || lucide.Circle;
  return (
    '<svg aria-hidden="true" width="' +
    size +
    '" height="' +
    size +
    '" viewBox="0 0 24 24" fill="' +
    (fill ? 'currentColor' : 'none') +
    '" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
    nodes
      .map(
        ([tag, a]) =>
          '<' +
          tag +
          ' ' +
          Object.entries(a)
            .map(([k, v]) => k + '="' + v + '"')
            .join(' ') +
          '/>'
      )
      .join('') +
    '</svg>'
  );
}
const btn = (cmd, icon, title, extra = '', sz = 17) =>
  `<button type="button" data-cmd="${cmd}" class="icon" title="${esc(title)}" aria-label="${esc(title)}" ${extra}>${ico(icon, sz)}</button>`;
const main = $('main'),
  aside = $('aside'),
  addr = $('#address input'),
  modal = $('dialog');
let s,
  tab,
  stats = {},
  query = '',
  sort = 'default',
  featured,
  saveGame,
  noticeTimer,
  previous,
  mainKey;
const cmd = (name, opts = {}) => bridge.action(name, opts);
const game = (id) => s.games.find((g) => g.id === id);
const profile = (id) => s.profiles.find((p) => p.id === id);
const running = (g) => s.tabs.find((t) => t.game === g.id && t.profile === s.profile);
const activeGames = () => s.games.filter((g) => !g.hidden);
const units = (n, word) => n + ' ' + word + (n === 1 ? '' : 's');
const backups = (g) => s.records.filter((r) => r.profile === s.profile && r.game === g.id);
const cleanHost = (g) => (g.id === 'star' ? 'Built in' : new URL(g.url).hostname.replace(/^www\./, ''));
const cleanUrl = (t) => (t.page ? 'midnight://' + t.page : t.game === 'star' ? 'midnight://starfall' : t.url);
const stamp = (value) =>
  new Date(value).toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
const bytes = (n) =>
  n < 1024 ? n + ' B' : n < 1048576 ? (n / 1024).toFixed(1) + ' KB' : (n / 1048576).toFixed(1) + ' MB';
// A title added by the automatic Pages workflow has no thumbnail initially.
// The same address always gets the same color, even after renaming or relaunch.
function nightCover(g) {
  const seed = Array.from(g.url).reduce((n, c) => (n * 31 + c.codePointAt(0)) >>> 0, 0);
  return (
    '<img class="night-art sky-' + (seed % 6) + '" src="../assets/nightfall.svg" alt="" draggable="false">'
  );
}
const cover = (g) =>
  /^[a-f0-9]{64}$/.test(g.art || '')
    ? `<img src="midnight-cover://library/${g.art}" alt="" draggable="false" data-cached="${esc(g.id)}">`
    : g.cover
      ? `<img src="../assets/${esc(g.cover)}" alt="" draggable="false">`
      : nightCover(g);
const navIcons = {
  library: 'LayoutGrid',
  favorites: 'Star',
  saves: 'Save',
  performance: 'Activity',
  profiles: 'UsersRound',
  settings: 'Settings',
  safety: 'ShieldCheck',
};
function notice({ text, err }) {
  const el = $('#notice');
  el.textContent = text;
  el.classList.toggle('bad', !!err);
  el.hidden = false;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => (el.hidden = true), err ? 6500 : 3200);
}
function patch(el, html) {
  if (el.__html !== html) {
    el.innerHTML = html;
    el.__html = html;
  }
}
function renderMetrics() {
  for (const el of $$('[data-meter]')) {
    const key = el.dataset.meter;
    const value = stats[key];
    el.textContent =
      value === undefined || (key === 'fps' && !value)
        ? '–'
        : key === 'cpu'
          ? value + '%'
          : key === 'mem'
            ? value >= 1024
              ? (value / 1024).toFixed(1) + ' GB'
              : value + ' MB'
            : value;
  }
}
function chrome() {
  document.body.dataset.accent = s.settings.accent;
  document.body.classList.toggle('immersive', s.immersive);
  document.body.classList.toggle('external', !tab.page);
  patch(
    $('#tabs'),
    s.tabs
      .map((t) => {
        const title = t.title + (t.profile !== s.profile && !t.page ? ' · ' + profile(t.profile).name : '');
        const icon = t.frozen
          ? 'CirclePause'
          : t.loading
            ? 'LoaderCircle'
            : t.page
              ? navIcons[t.page]
              : t.game
                ? 'Gamepad2'
                : 'Globe';
        return `<div class="tab ${t.id === s.active ? 'active' : ''} ${t.loading ? 'loading' : ''}" data-tab="${t.id}">
    <button class="switch" title="${esc(title)}" data-cmd="activate" data-id="${t.id}">${ico(icon, 16)}<span>${esc(title)}</span></button>
    ${btn('close', 'X', 'Close tab', 'data-id="' + t.id + '"', 14)}</div>`;
      })
      .join('')
  );
  if (previous !== s.active) $('#tabs .active')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  patch(
    $('#windows'),
    btn('min', 'Minus', 'Minimize') +
      btn('max', s.max ? 'Copy' : 'Square', s.max ? 'Restore window' : 'Maximize', '', 14) +
      btn('quit', 'X', 'Close Midnight')
  );
  patch(
    $('#arrows'),
    btn('back', 'ArrowLeft', 'Back', tab.back ? '' : 'disabled', 19) +
      btn('forward', 'ArrowRight', 'Forward', tab.forward ? '' : 'disabled', 19) +
      btn(tab.loading ? 'stop' : 'refresh', tab.loading ? 'X' : 'RotateCw', tab.loading ? 'Stop' : 'Reload') +
      btn('library', 'House', 'Game library')
  );
  if (document.activeElement !== addr || s.active !== previous) addr.value = cleanUrl(tab);
  patch(
    $('#lock'),
    ico(
      tab.page || tab.game === 'star'
        ? 'Star'
        : tab.url?.startsWith('https:')
          ? 'LockKeyhole'
          : 'TriangleAlert',
      15
    )
  );
  const g = game(tab.game);
  patch(
    $('#site-tools'),
    g
      ? btn(
          'favorite',
          g.favorite ? 'StarOff' : 'Star',
          g.favorite ? 'Remove favorite' : 'Add to favorites',
          'data-id="' + g.id + '"'
        ) + btn('backup', 'Save', 'Back up local data (Ctrl+S)')
      : !tab.page
        ? btn('add-site', 'BookmarkPlus', 'Add this site as a game')
        : ''
  );
  const meter = (name, label, icon) =>
    `<span>${ico(icon, 15)} <strong data-meter="${name}"></strong> ${label}</span>`;
  patch(
    $('#toolbar-tools'),
    (s.settings.metrics
      ? `<button class="stats" title="Midnight CPU and memory usage. FPS estimates page refresh callbacks." data-cmd="performance">${gpuBadge()}${tab.page ? '' : meter('fps', 'FPS', 'Activity')}${meter('cpu', '', 'Cpu')}${meter('mem', '', 'MemoryStick')}</button>`
      : '') +
      (!tab.page
        ? btn('mute', tab.muted ? 'VolumeX' : 'Volume2', tab.muted ? 'Unmute tab' : 'Mute tab')
        : '') +
      `<button class="icon guard ${tab.protected ? 'on' : ''}" data-cmd="shield" title="${tab.page ? 'Ad blocker settings' : (tab.protected ? 'Blocking enabled' : 'Blocking disabled') + ' · ' + tab.blocked + ' requests blocked'}">${ico(tab.protected ? 'ShieldCheck' : 'ShieldOff', 20)}${tab.blocked ? '<small>' + tab.blocked + '</small>' : ''}</button>` +
      btn('full', s.immersive ? 'Minimize' : 'Maximize', 'Fullscreen (F11)') +
      btn('settings', 'Settings2', 'Settings', '', 19)
  );
  renderMetrics();
}
function sidebar() {
  const nav = (page, title, extra = '') =>
    `<button data-cmd="${page}" class="sidebtn ${tab.page === page ? 'selected' : ''}">${ico(navIcons[page], 19)}${title}${extra}</button>`;
  const quick = (link, title, icon) =>
    `<button class="sidebtn quick" data-cmd="link" data-url="${esc(link)}">${icon}${title}${ico('ArrowUpRight', 14)}</button>`;
  const user = profile(s.profile);
  patch(
    aside,
    `<div class="navgroup">
    ${nav('library', 'Game library')}${nav('favorites', 'Favorites')}${nav('saves', 'Game saves')}
    </div>
    <div class="navgroup quicks"><h4>Quick access</h4>
    ${quick('https://www.youtube.com/', 'YouTube', '<svg width="19" height="18" viewBox="0 0 22 18"><rect x="0" y="1" width="22" height="16" rx="5" fill="#ff2346"/><path fill="white" d="M9 5 16 9 9 13Z"/></svg>')}
    ${quick('https://jonragland.com/apps.html', 'Jon Ragland', ico('Globe', 18))}
    ${quick('https://jonragland.com/ghost-studio/', 'Ghost Studio', ico('Box', 18))}
    </div>
    <div class="spacer"></div>
    <div class="navgroup last">${nav('performance', 'Performance')}${nav('safety', 'Safety')}${nav('settings', 'Settings')}</div>
    <button class="user" data-cmd="profiles"><span class="avatar">${ico('Gamepad2', 21)}</span><span><b>${esc(user.name)}</b><small>Local profile</small></span>${ico('ChevronsUpDown', 16)}</button>`
  );
}
const play = (g) =>
  `<button class="primary play" data-cmd="launch" data-id="${g.id}">${ico('Play', 17, true)}${running(g) ? 'Return to game' : 'Play game'}</button>`;
const star = (g) =>
  `<button class="icon star ${g.favorite ? 'marked' : ''}" data-cmd="favorite" data-id="${g.id}" title="${g.favorite ? 'Remove from favorites' : 'Add to favorites'}">${ico('Star', 18, g.favorite)}</button>`;
function hero() {
  const games = activeGames();
  const g = games.find((g) => g.id === (featured || s.last[s.profile])) || games[0];
  if (!g) return '';
  const i = games.indexOf(g);
  return `<section class="hero" data-game="${g.id}">
    <div class="art">${cover(g)}</div>
    <div class="feature-copy">
    <div class="kicker"><i></i>${g.id === s.last[s.profile] ? 'Last played' : 'Featured game'}</div>
    <h2>${esc(g.name)}</h2>
    <div class="info">${ico('Gamepad2', 17)}${esc(g.genre)}<i></i>${ico(g.players === 'Offline' ? 'WifiOff' : 'UsersRound', 16)}${esc(g.players || cleanHost(g))}</div>
    <div class="hero-actions">${play(g)}${star(g)}</div>
    </div>
    ${games.length > 1 ? `<div class="slides">${btn('slide', 'ChevronLeft', 'Previous game', 'data-id="' + games[(games.length + i - 1) % games.length].id + '"', 20)}${btn('slide', 'ChevronRight', 'Next game', 'data-id="' + games[(i + 1) % games.length].id + '"', 20)}</div>` : ''}
    </section>`;
}
function syncButton() {
  const hint = s.catalog
    ? 'Last checked ' + stamp(s.catalog.at)
    : 'Check the Musings repository and jonragland.com';
  return `<button class="secondary sync" data-cmd="discover" aria-label="Check for new games" title="${esc(hint)}" ${s.discovery.busy ? 'disabled' : ''}>${ico('RefreshCw', 16)}<span>${s.discovery.busy ? 'Checking…' : 'Check now'}</span></button>`;
}
function library() {
  const fav = tab.page === 'favorites';
  return `<div class="topline"><h1>${fav ? 'Favorites' : 'Game library'}</h1>
    <label class="search">${ico('Search', 17)}<input type="search" aria-label="Search games" value="${esc(query)}" placeholder="Search games"></label>
    ${fav ? '' : syncButton()}
    <button class="primary" data-cmd="add">${ico('Plus', 18)}Add game</button></div>
    <div id="hero" ${query ? 'hidden' : ''}>${fav ? '' : hero()}</div>
    <div class="section-title"><h3>${fav ? 'Starred games' : 'All games'} <span id="count"></span></h3>
    <label class="sorting">${ico('ArrowDownWideNarrow', 16)}<select id="sort" aria-label="Sort games">
      ${options(
        [
          ['default', 'Library order'],
          ['alpha', 'Name A–Z'],
          ['backup', 'Last backup'],
        ],
        sort
      )}</select></label>
    <div class="segment">${['grid', 'list'].map((k) => btn(k, k === 'grid' ? 'LayoutGrid' : 'List', k === 'grid' ? 'Grid view' : 'List view', s.settings.layout === k ? 'aria-pressed="true"' : '')).join('')}</div></div>
    <div id="games" class="${s.settings.layout}"></div>`;
}
function cards() {
  const fav = tab.page === 'favorites';
  const games = activeGames().filter(
    (g) =>
      (!fav || g.favorite) &&
      [g.name, g.genre, cleanHost(g)].join(' ').toLowerCase().includes(query.toLowerCase())
  );
  if (sort === 'alpha') games.sort((a, b) => a.name.localeCompare(b.name));
  else if (sort === 'backup') games.sort((a, b) => (backups(b)[0]?.at || 0) - (backups(a)[0]?.at || 0));
  else if (!fav && games.length > 1 && $('#hero .hero')) {
    const id = s.last[s.profile] || 'ghost';
    games.sort(
      (a, b) =>
        Number(!!b.unplayed) - Number(!!a.unplayed) ||
        (b.unplayed && a.unplayed ? b.discoveredAt - a.discoveredAt : 0) ||
        (a.id === id) - (b.id === id)
    );
  }
  $('#count').textContent = games.length;
  $('#hero').hidden = !!query;
  $('#games').innerHTML =
    games
      .map(
        (g) => `<article class="card">
    <button class="card-play" title="Open ${esc(g.name)}" data-cmd="launch" data-id="${g.id}">
    <span class="thumb">${cover(g)}${g.unplayed ? '<span class="new-game">New</span>' : ''}<span class="go">${ico('Play', 20, true)}</span></span>
    <span class="card-label"><b>${esc(g.name)}</b><span>${running(g) ? 'Open in a tab' : esc(g.genre)}</span></span>
    </button>${star(g)}${btn('details', 'Ellipsis', 'Game options for ' + g.name, 'data-id="' + g.id + '"', 19)}
    </article>`
      )
      .join('') ||
    empty(
      'Gamepad2',
      query ? 'No matching games' : fav ? 'No favorites yet' : 'Your library is empty',
      query
        ? 'Try another name or genre.'
        : fav
          ? 'Use the star on a game to add it here.'
          : 'Add a game with its web address.'
    );
}
const empty = (icon, title, text) =>
  `<div class="empty">${ico(icon, 36)}<h3>${esc(title)}</h3><p>${esc(text)}</p></div>`;
const options = (values, key) =>
  values
    .map(([v, label]) => `<option value="${esc(v)}" ${v === key ? 'selected' : ''}>${esc(label)}</option>`)
    .join('');
const modes = [
  ['pause', 'Pause'],
  ['limit', 'Reduce activity'],
  ['run', 'Keep running'],
];
const quality = [
  ['default', 'Use game settings'],
  ['laptop', 'Laptop · CPU'],
  ['high', 'High · WebGL 2'],
  ['enhanced', 'Enhanced · WebGL 2'],
  ['native', 'Native resolution'],
];
function row(title, desc, control) {
  return `<div class="setting"><div><b>${esc(title)}</b><p>${esc(desc)}</p></div>${control}</div>`;
}
const toggle = (k, title, text) =>
  row(
    title,
    text,
    `<button class="switcher" aria-label="${esc(title)}" aria-checked="${s.settings[k]}" role="switch" data-cmd="toggle" data-key="${k}"><i></i></button>`
  );
const select = (k, title, text, list) =>
  row(
    title,
    text,
    `<select aria-label="${esc(title)}" data-setting="${k}">${options(list, s.settings[k])}</select>`
  );
const panel = (title, contents) =>
  `<section class="panel"><h3>${esc(title)}</h3><div class="panel-body">${contents}</div></section>`;
function readingLabel(r) {
  if (!r) return '…';
  if (r.kind === 'gl') return r.vendor;
  return (
    { software: 'Software', cpu: 'CPU', menu: 'Waiting', off: 'Off', lost: 'Lost', unavailable: 'Off' }[
      r.kind
    ] || 'Unknown'
  );
}
function readingClass(r) {
  if (!r || r.kind === 'menu') return 'neutral';
  if (r.kind === 'gl' && r.vendor === 'AMD') {
    const expected = Number(s.graphics.choice.split(':')[1]);
    return expected && r.id && expected !== r.id ? 'warning' : 'confirmed';
  }
  return r.kind === 'gl' && !s.graphics.choice.startsWith('amd') ? 'neutral' : 'warning';
}
function gpuBadge() {
  const r = tab.renderer || s.graphics.renderer;
  const source = tab.renderer ? 'Game' : 'WebGL';
  const hint =
    (tab.renderer ? tab.title + ' · ' : 'Browser WebGL 2 test · ') +
    (r?.raw || r?.name || 'Checking GPU') +
    ' · Open Performance';
  return (
    '<span class="gpu-badge ' +
    readingClass(r) +
    '" title="' +
    esc(hint) +
    '">' +
    ico('Gpu', 16) +
    source +
    ' <strong>' +
    esc(readingLabel(r)) +
    '</strong></span>'
  );
}
function prefOptions() {
  const list = [
    ['amd', 'Prefer AMD'],
    ['high', 'High performance'],
    ['system', 'Windows default'],
  ];
  const ids = new Set();
  for (const d of s.graphics.devices) {
    if (d.vendor !== 'AMD' || !d.id || d.id > 65535 || ids.has(d.id)) continue;
    ids.add(d.id);
    list.push(['amd:' + d.id, d.name + ' · ' + d.ids.split(':')[1]]);
  }
  for (const saved of [s.graphics.choice, s.settings.gpuChoice]) {
    if (saved.startsWith('amd:') && !list.some(([id]) => id === saved))
      list.push([
        saved,
        'AMD device ' + Number(saved.slice(4)).toString(16).toUpperCase() + ' · unavailable',
      ]);
  }
  return list;
}
function preference() {
  const g = s.graphics;
  const pending = g.enabled !== s.settings.gpu || g.choice !== s.settings.gpuChoice;
  const help = pending
    ? 'Close all Midnight windows and reopen the browser to apply this change.'
    : !g.enabled
      ? 'Enable hardware acceleration and restart to use the GPU.'
      : 'Prefer AMD requests a Radeon adapter for WebGL. Windows default follows your system setting. Changes require a restart.';
  return select('gpuChoice', 'Preferred GPU', help, prefOptions());
}
function gameGpu(t) {
  const last = t.renderer?.kind === 'menu' && t.lastRenderer;
  const r = last || t.renderer;
  if (!r) return t.game === 'ghost' ? 'Checking the game renderer…' : 'No game renderer reading';
  const at = new Date(r.at).toLocaleTimeString();
  const how =
    r.kind === 'cpu'
      ? 'CPU renderer · Choose High and reopen the game. If recovery is active, check Ghost Commander’s GPU diagnostics.'
      : r.kind === 'menu'
        ? 'Start a mission or benchmark to verify the game GPU.'
        : r.kind === 'gl'
          ? 'WebGL 2 · ' + r.name
          : r.name;
  return (last ? 'Last mission · ' : '') + how + ' · ' + at;
}
function gpuReport() {
  const g = s.graphics,
    r = g.renderer;
  const chip = readingClass(r);
  const at = g.checked ? new Date(g.checked).toLocaleTimeString() : '';
  const label = g.checking || !r ? 'Checking…' : r.kind === 'gl' ? r.vendor + ' detected' : readingLabel(r);
  const onAMD = g.enabled && g.choice.startsWith('amd');
  const mismatch = onAMD && r?.kind === 'gl' && r.vendor !== 'AMD';
  const selected = Number(g.choice.split(':')[1]);
  const pciMismatch = onAMD && selected > 0 && r?.id && r.id !== selected;
  const pending = g.enabled !== s.settings.gpu || g.choice !== s.settings.gpuChoice;
  const pid = g.pids.length ? 'GPU process PID ' + g.pids.join(', ') : 'No GPU process reported';
  const details = [g.chromium && 'Chromium · ' + g.chromium, pid].filter(Boolean);
  const model = r?.name || 'Reading graphics information…';
  const description =
    r?.kind === 'off'
      ? 'Turn hardware acceleration on and restart to test WebGL.'
      : ['software', 'unavailable', 'lost'].includes(r?.kind)
        ? 'Hardware WebGL 2 could not be confirmed. Check the graphics driver and Windows graphics preference.'
        : mismatch || pciMismatch
          ? 'Your preferred adapter does not match this reading. Check the Windows graphics preference for this copy of Midnight.exe.'
          : '';
  const info =
    '<div class="gpu-summary">' +
    '<div class="gpu-title">' +
    ico('Gpu', 29) +
    '<div><span>Browser WebGL 2 test' +
    (at ? ' · ' + esc(at) : '') +
    '</span><h3>' +
    esc(model) +
    '</h3></div>' +
    '<b class="gpu-tag ' +
    chip +
    '">' +
    esc(label) +
    '</b></div>' +
    '<p class="gpu-meta">' +
    esc(details.join('   ·   ')) +
    '</p>' +
    (description ? '<p class="gpu-alert">' + esc(description) + '</p>' : '') +
    (pending ? '<p class="gpu-alert">Restart required to apply your new graphics settings.</p>' : '') +
    '</div>';
  const games = s.tabs.filter((t) => t.game);
  const inventory = g.devices
    .map(
      (d) =>
        '<li><b>' +
        esc(d.name) +
        '</b> ' +
        esc([d.ids, d.role, d.driver && 'Driver ' + d.driver].filter(Boolean).join(' · ')) +
        '</li>'
    )
    .join('');
  const more =
    '<details class="gpu-more"><summary>Adapter details and Windows verification</summary>' +
    (r?.raw ? '<p>WebGL renderer · ' + esc(r.raw) + '</p>' : '') +
    '<p>Compositing · ' +
    esc((g.compositing || 'Unknown').replaceAll('_', ' ')) +
    '</p>' +
    (g.webgl ? '<p>Chromium WebGL status · ' + esc(g.webgl.replaceAll('_', ' ')) + '</p>' : '') +
    (inventory ? '<ul>' + inventory + '</ul>' : '<p>No additional adapter information reported.</p>') +
    (g.executable ? '<p>Running copy · <code>' + esc(g.executable) + '</code></p>' : '') +
    '<p>In Task Manager → Details, show PID and GPU engine. While playing, match Midnight’s GPU process to the GPU number under Performance. Windows graphics preferences apply to the exact path of Midnight.exe.</p></details>';
  return (
    '<section class="panel graphics"><div class="topline"><h3>Graphics</h3><button class="secondary" data-cmd="graphics-check" ' +
    (g.checking ? 'disabled' : '') +
    '>' +
    ico('RefreshCw', 15) +
    (g.checking ? 'Checking…' : 'Check GPU') +
    '</button></div><div class="panel-body">' +
    info +
    preference() +
    more +
    '</div></section>' +
    panel(
      'Game renderers',
      games
        .map(
          (t) =>
            '<div class="setting game-renderer"><div><b>' +
            esc(t.title) +
            ' · ' +
            esc(profile(t.profile).name) +
            (t.frozen ? ' · Paused' : '') +
            '</b><p class="' +
            readingClass(t.renderer) +
            '" title="' +
            esc(t.renderer?.raw || t.lastRenderer?.raw) +
            '">' +
            esc(gameGpu(t)) +
            '</p></div><button class="secondary" data-cmd="activate" data-id="' +
            t.id +
            '">Switch to tab</button></div>'
        )
        .join('') ||
        row(
          'No games open',
          'Start a Ghost Commander mission, then return here to see its last renderer reading.',
          ''
        )
    )
  );
}
function performancePage() {
  const feature =
    {
      gl: 'Hardware',
      software: 'Software',
      unknown: 'Unknown',
      off: 'Disabled',
      unavailable: 'Unavailable',
      lost: 'Context lost',
    }[s.graphics.renderer?.kind] || 'Checking';
  return `<h1>Performance</h1>
    <div class="metrics"><div>${ico('Cpu', 20)} CPU <strong data-meter="cpu"></strong></div><div>${ico('MemoryStick', 20)} Memory <strong data-meter="mem"></strong></div>
    <div>${ico('Monitor', 20)} WebGL 2 <strong>${esc(feature)}</strong></div></div>
    ${gpuReport()}${performanceControls()}`;
}

function performanceControls() {
  return panel(
    'Gameplay',
    select(
      'background',
      'When switching tabs',
      'Pause stops most page scripts. Online matches and server clocks may continue. Use Keep running for co-op.',
      modes
    ) +
      toggle('mute', 'Mute background games', 'Silence game tabs while you browse elsewhere.') +
      toggle(
        'focus',
        'Game mode',
        'Suspend silent web tabs while a game is active. Tabs already playing audio can keep playing.'
      ) +
      toggle(
        'awake',
        'Keep the screen awake',
        'Prevent display sleep while a game tab is active and Midnight is not minimized.'
      ) +
      toggle(
        'gpu',
        'Hardware acceleration',
        s.startingGPU !== s.settings.gpu
          ? 'Restart Midnight to apply this change.'
          : 'Let Chromium use your GPU where supported. Changes require a restart.'
      ) +
      (tab.page === 'settings' ? preference() : '') +
      toggle(
        'metrics',
        'Show performance in the toolbar',
        'Show GPU, CPU, memory and estimated FPS. Click the readout for adapter details.'
      ) +
      select(
        'ghostGraphics',
        'Ghost Commander graphics',
        'High and Enhanced request WebGL 2. Laptop uses the CPU. Reopen the game from your library after changing this.',
        quality
      )
  );
}
function syncInfo() {
  const { at, source, found, added } = s.catalog || {};
  const count = at
    ? units(found, 'listing') + ' · ' + added + ' added · ' + stamp(at)
    : 'No successful check yet.';
  return panel(
    'Game discovery',
    row(
      'JonReacher/Musings · main',
      'Check the public apps gallery on GitHub and jonragland.com. Existing games and saves stay in your library.',
      syncButton()
    ) +
      toggle(
        'autoDiscover',
        'Check when Midnight opens',
        'Look for new games in the background on every launch.'
      ) +
      toggle(
        'includeApps',
        'Include automatic listings',
        'Your site labels new folders “Browser app” until you add tags. Turn this off to discover only titles tagged “Game.”'
      ) +
      `<div class="sync-state ${s.discovery.busy ? 'busy' : s.discovery.error ? 'unavailable' : ''}">${ico(s.discovery.busy ? 'RefreshCw' : s.discovery.error ? 'CloudOff' : at ? 'CloudCheck' : 'Cloud', 20)}<div><b>${esc(s.discovery.busy ? 'Checking for new games…' : s.discovery.error || source || 'Ready to check')}</b><p>${esc(count)}</p></div></div>`
  );
}
function safety() {
  const trusted = s.settings.trustedOnly;
  return `<h1>Browsing safety</h1>
    <p>Choose where tabs can navigate and whether websites can save files.</p>
    ${panel(
      'Site access',
      toggle(
        'trustedOnly',
        'Trusted sites only',
        'Allow tabs to visit the exact HTTPS sites below. Other sites, searches and certain sign-ins may be blocked. Embedded content can still load from other domains.'
      ) +
        toggle(
          'blockDownloads',
          'Block website downloads',
          'Stop files from websites, including game exports. Local Midnight backups and their export button still work.'
        )
    )}
    ${panel(
      'Trusted sites',
      row(
        'Included sites',
        'jonragland.com and YouTube. Your built-in offline game is always available.',
        `<button class="secondary" data-cmd="add-trust">${ico('Plus', 16)}Add site</button>`
      ) +
        `<div class="trusted-origins">${s.includedOrigins.map((o) => '<span>' + esc(new URL(o).host) + '</span>').join('')}</div>` +
        s.trustedOrigins
          .map((url) =>
            row(
              url,
              'User-added site',
              `<button class="secondary compact" data-cmd="untrust" data-url="${esc(url)}">Remove</button>`
            )
          )
          .join('')
    )}
    ${panel(
      'Privacy and updates',
      row(
        'Game discovery',
        s.settings.autoDiscover
          ? 'At startup, Midnight checks two public gallery files. No browsing cookies, passwords or save files are sent.'
          : 'Automatic game discovery is off. You can still check manually.',
        `<button class="secondary" data-cmd="settings">Settings</button>`
      ) +
        row(
          'Local backups',
          'Backups can contain private account data and are stored without encryption. Keep them private and import only your own files.',
          ''
        ) +
        row(
          'Chromium ' + s.engine,
          'Game discovery and ad filters do not install security patches. Use an up-to-date browser for sensitive accounts.',
          ''
        )
    )}
    <p class="safety-foot">${trusted ? 'Trusted sites only is on.' : 'Trusted sites only is off.'} The ad blocker can reduce unwanted content, but cannot verify that a website is safe.</p>`;
}
function settings() {
  return `<h1>Settings</h1>${syncInfo()}${performanceControls()}
    ${panel(
      'Game saves',
      toggle(
        'auto',
        'Automatic backups',
        'Back up changes on a timer, when switching away and before closing an active game.'
      ) +
        select(
          'interval',
          'Backup interval',
          'Only changed data creates a new automatic backup.',
          [1, 2, 5, 10].map((n) => [n, n + ' min'])
        ) +
        select(
          'retention',
          'Automatic versions per game',
          'Manual and safety copies stay until you delete them.',
          [3, 5, 10, 20].map((n) => [n, n + ' versions'])
        )
    )}
    ${panel(
      'Ad blocking',
      toggle(
        'ads',
        'Block ads',
        'Block known ad requests, hide promoted placements and use YouTube’s skip button when available. Some video ads may still play.'
      ) +
        toggle(
          'autoLists',
          'Refresh filters weekly',
          'Check EasyList at launch when your list is over a week old.'
        ) +
        row(
          'Domain filters',
          s.filter.domains.toLocaleString() +
            ' domains · ' +
            (s.filter.updatedAt ? 'Updated ' + stamp(s.filter.updatedAt) : 'Bundled list'),
          '<button class="secondary" data-cmd="updateLists">Update list</button>'
        ) +
        s.exceptions
          .map((host) =>
            row(
              host,
              'Blocking turned off for this site.',
              `<button class="secondary" data-cmd="removeException" data-host="${esc(host)}">Enable</button>`
            )
          )
          .join('')
    )}
    ${panel(
      'Library & appearance',
      select('accent', 'Accent color', 'Choose a highlight for Midnight.', [
        ['midnight', 'Midnight blue'],
        ['lime', 'Lime'],
        ['aqua', 'Aqua'],
        ['violet', 'Violet'],
        ['orange', 'Orange'],
      ]) +
        s.games
          .filter((g) => g.hidden)
          .map((g) =>
            row(
              g.name,
              'Hidden from the library.',
              `<button class="secondary" data-cmd="show-game" data-id="${g.id}">Show game</button>`
            )
          )
          .join('') +
        row(
          'Midnight ' + s.version,
          'Chromium ' +
            s.engine +
            ' · No automatic browser updates. Use trusted sites and keep the runtime patched.',
          ''
        )
    )}`;
}
function profiles() {
  return `<h1>Profiles</h1><p>Each profile has separate game saves and sign-ins. Open tabs keep their original profile.</p>
    ${panel('Local profiles', s.profiles.map((p) => row(p.name, units(s.records.filter((r) => r.profile === p.id).length, 'backup'), p.id === s.profile ? '<span class="success">Active</span>' : `<button class="secondary" data-cmd="profile" data-id="${p.id}">Switch profile</button>`)).join(''))}
    <button class="primary" data-cmd="add-profile">${ico('Plus', 16)}New profile</button>`;
}
function savePage() {
  const items = s.games.filter((g) => !g.hidden || backups(g).length);
  const g = items.find((g) => g.id === saveGame) || items.find((g) => backups(g).length) || items[0];
  saveGame = g?.id;
  const all = s.records.filter((r) => r.profile === s.profile);
  return `<div class="topline"><h1>Game saves</h1><button class="secondary" data-cmd="folder">${ico('FolderOpen', 17)}Backups folder</button></div>
  <p class="introduction">Local backups for ${esc(profile(s.profile).name)} · ${units(all.length, 'version')} · ${bytes(all.reduce((n, r) => n + r.size, 0))}</p>
  ${
    !g
      ? empty('Save', 'No games', 'Add a game to get started.')
      : `<div class="save-columns"><div class="game-list">${items.map((item) => `<button data-cmd="list-backups" class="${g === item ? 'sel' : ''}" data-id="${item.id}"><span>${cover(item)}</span><div><b>${esc(item.name)}</b><small>${units(backups(item).length || 'No', 'backup')}</small></div></button>`).join('')}</div>
    <div class="versions"><div class="save-header"><div><h3>${esc(g.name)}</h3><p>${esc(cleanHost(g))}</p></div>${running(g) ? `<button class="primary" data-cmd="backup" data-id="${g.id}">${ico('Save', 16)}Back up now</button>` : play(g)}</div>
      <p class="explain">${g.id === 'ghost' ? 'Squad, armory, custom missions and options can be saved. A live mission can’t be resumed from a backup.' : 'Backups capture data the game writes to local storage or IndexedDB. Live sessions and server saves are excluded.'}</p>
      <div class="version-title"><b>Backup history</b><button class="link" data-cmd="import-file" data-id="${g.id}">${ico('Upload', 15)}Import backup</button></div>
      ${
        backups(g)
          .map(
            (
              r
            ) => `<div class="version"><div><b>${esc(r.summary)}</b><small>${r.type} · ${stamp(r.at)} · ${bytes(r.size)}</small></div>
        <button class="secondary compact" data-cmd="confirm-restore" data-id="${r.id}">Restore</button>${btn('export', 'Download', 'Export private backup', 'data-id="' + r.id + '"')}${btn('confirm-delete', 'Trash2', 'Delete backup', 'data-id="' + r.id + '"')}</div>`
          )
          .join('') ||
        empty('Save', 'No backups yet', 'Save in the game first, then press Ctrl+S in its tab.')
      }
    </div></div>`
  }`;
}
function render(next, force = false) {
  const old = tab;
  s = next;
  tab = s.tabs.find((t) => t.id === s.active);
  if (!tab) return;
  const changed = previous !== s.active || old?.page !== tab.page;
  if (changed) {
    $('#notice').hidden = true;
    query = '';
    saveGame = s.selectedGame;
    featured = null;
    modal.close();
    main.scrollTop = 0;
  }
  if (old?.profile !== tab.profile) featured = null;
  chrome();
  previous = s.active;
  if (!tab.page) {
    mainKey = null;
    main.innerHTML = tab.error
      ? `<div class="error">${empty('WifiOff', 'This page couldn’t load', tab.error)}<button class="primary" data-cmd="refresh">Try again</button></div>`
      : '';
    return;
  }
  sidebar();
  const key = JSON.stringify([
    tab.id,
    tab.page,
    s.games,
    s.settings,
    s.profile,
    s.profiles,
    s.records,
    s.last,
    s.filter,
    s.graphics,
    s.trustedOrigins,
    s.catalog,
    s.discovery,
    s.exceptions,
    s.tabs
      .filter((t) => t.game)
      .map((t) => [t.id, t.game, t.frozen, t.profile, t.loading, t.renderer?.kind, t.renderer?.raw]),
    saveGame,
  ]);
  if (!force && mainKey === key) return;
  mainKey = key;
  const isLibrary = tab.page === 'library' || tab.page === 'favorites';
  const focus = main.querySelector('input[type=search]:focus');
  const position = focus?.selectionStart;
  const page = {
    library,
    favorites: library,
    settings,
    safety,
    profiles,
    saves: savePage,
    performance: performancePage,
  }[tab.page];
  const keepDetails = !changed && main.querySelector('.gpu-more')?.open;
  main.innerHTML = '<div class="content ' + tab.page + '">' + page() + '</div>';
  if (isLibrary) cards();
  if (keepDetails && main.querySelector('.gpu-more')) main.querySelector('.gpu-more').open = true;
  if (focus && $('.search input')) {
    $('.search input').focus();
    $('.search input').setSelectionRange(position, position);
  }
  renderMetrics();
}
function dialog(title, body, label, handler, extra = '') {
  modal.innerHTML = `<form><div class="topline"><h3>${esc(title)}</h3>${btn('cancel', 'X', 'Close dialog')}</div>${body}
    <footer>${extra}<button type="button" class="secondary" data-cmd="cancel">Cancel</button><button type="submit" class="primary">${esc(label)}</button></footer></form>`;
  modal.querySelector('form').onsubmit = async (e) => {
    e.preventDefault();
    const b = modal.querySelector('[type=submit]');
    b.disabled = true;
    try {
      const result = await handler(Object.fromEntries(new FormData(e.target)));
      if (!result?.failure) modal.close();
      else {
        let el = modal.querySelector('.form-error');
        if (!el) {
          el = document.createElement('p');
          el.className = 'form-error';
          modal.querySelector('footer').before(el);
        }
        el.textContent = result.failure;
      }
    } finally {
      b.disabled = false;
    }
  };
  modal.showModal();
  modal.querySelector('input')?.focus();
}
function addDialog(url = '', name = '') {
  dialog(
    'Add game',
    `<label>Game name<input name="name" value="${esc(name)}" maxlength="70" placeholder="My game" required></label>
    <label>Game address<input name="url" value="${esc(url)}" maxlength="8192" placeholder="https://example.com/play" required></label>
    <p>Launch from your library for separate game storage. Existing saves in other browsers or regular tabs stay there.</p>`,
    'Add game',
    (a) => cmd('add', a)
  );
}
function editDialog(g) {
  dialog(
    'Game options',
    `<label>Game name<input name="name" value="${esc(g.name)}" maxlength="70" required></label>
    <p class="url">${esc(g.id === 'star' ? 'Offline game' : g.url)}</p>
    ${g.discoveredAt ? '<p class="synced-badge">Added from Musings · ' + esc(stamp(g.discoveredAt)) + '</p>' : ''}
    <label>When switching tabs<select name="mode">${options([['default', 'Use browser setting'], ...modes], g.background)}</select></label>
    <button type="button" class="link" data-cmd="game-saves" data-id="${g.id}">${ico('Save', 16)}View game saves</button>`,
    'Save changes',
    (a) => cmd('edit', { id: g.id, ...a }),
    `<button type="button" class="link hide-link" data-cmd="hide-game" data-id="${g.id}">Hide game</button>`
  );
}
function restoreDialog(id) {
  const r = s.records.find((r) => r.id === id),
    g = game(r.game);
  if (running(g)) {
    notice({ err: true, text: 'Close the ' + g.name + ' game tab before restoring.' });
    return;
  }
  dialog(
    'Restore ' + g.name + '?',
    `<p>${stamp(r.at)} · ${esc(r.summary)}</p><p>This replaces local data and may change preferences or sign-ins for this game in ${esc(profile(s.profile).name)}. Midnight will back up existing data first.</p>`,
    'Restore backup',
    () => cmd('restore', { id })
  );
}
function click(button) {
  const { cmd: name, id, key, url, host } = button.dataset;
  if (Object.hasOwn(navIcons, name)) {
    cmd('page', { page: name });
    return;
  }
  switch (name) {
    case 'activate':
    case 'close':
      cmd(name, { id: Number(id) });
      break;
    case 'link':
      cmd('browse', { url, create: true });
      break;
    case 'add':
      addDialog();
      break;
    case 'add-site': {
      const { url, title } = tab;
      cmd('page', { page: 'library' }).then(() => addDialog(url, title));
      break;
    }
    case 'details':
      editDialog(game(id));
      break;
    case 'hide-game':
    case 'show-game':
      modal.close();
      cmd('edit', { id, hidden: name === 'hide-game' });
      break;
    case 'game-saves':
      modal.close();
      cmd('page', { page: 'saves', id });
      break;
    case 'list-backups':
      saveGame = id;
      render(s, true);
      break;
    case 'graphics-check':
      cmd('graphics-check');
      break;
    case 'discover':
      cmd('discover');
      break;
    case 'add-trust':
      dialog(
        'Add trusted site',
        `<label>HTTPS site<input name="url" placeholder="https://example.com" required maxlength="280"></label><p>Only add sites you recognize. This allows every page on the exact site. Other subdomains remain separate.</p>`,
        'Add site',
        (a) => cmd('trust', a)
      );
      break;
    case 'untrust':
      cmd('untrust', { url });
      break;
    case 'add-profile':
      dialog(
        'New profile',
        '<label>Profile name<input name="name" required maxlength="32" placeholder="Player 2"></label>',
        'Create profile',
        (a) => cmd('profile', a)
      );
      break;
    case 'slide':
      featured = id;
      $('#hero').innerHTML = hero();
      break;
    case 'list':
    case 'grid':
      cmd('setting', { key: 'layout', value: name });
      break;
    case 'toggle':
      cmd('setting', { key, value: !s.settings[key] });
      break;
    case 'shield':
      if (tab.page) {
        cmd('page', { page: 'settings' }).then(() =>
          requestAnimationFrame(() =>
            main.querySelector('[data-key=ads]')?.closest('.panel')?.scrollIntoView()
          )
        );
      } else cmd(name);
      break;
    case 'confirm-delete':
      dialog(
        'Delete this backup?',
        '<p>This permanently removes one version. The game’s live data will stay in place.</p>',
        'Delete backup',
        () => cmd('delete', { id })
      );
      break;
    case 'confirm-restore':
      restoreDialog(id);
      break;
    case 'import-file':
      dialog(
        'Import into ' + game(id).name + '?',
        '<p>Choose a private .midnight or .orbit file you exported from this game. Sites may store account data in backups. Only import files you trust. Importing adds a version without changing live data.</p>',
        'Choose file',
        () => cmd('import', { id })
      );
      break;
    case 'updateLists':
      button.disabled = true;
      button.textContent = 'Updating…';
      cmd(name).finally(() => {
        button.disabled = false;
        button.textContent = 'Update list';
      });
      break;
    case 'cancel':
      modal.close();
      break;
    default:
      cmd(name, { id, host });
  }
}
document.addEventListener(
  'error',
  (e) => {
    const id = e.target?.dataset?.cached;
    if (id && game(id)) e.target.outerHTML = nightCover(game(id));
  },
  true
);
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-cmd]');
  if (!el || el.disabled) return;
  click(el);
});
document.addEventListener('change', (e) => {
  const el = e.target;
  if (el.id === 'sort') {
    sort = el.value;
    cards();
  }
  const key = el.dataset.setting;
  if (key)
    cmd('setting', { key, value: ['interval', 'retention'].includes(key) ? Number(el.value) : el.value });
});
main.addEventListener('input', (e) => {
  if (e.target.type === 'search') {
    query = e.target.value;
    cards();
  }
});
$('#address').onsubmit = (e) => {
  e.preventDefault();
  const url = addr.value.trim();
  addr.blur();
  if (url.startsWith('midnight://')) {
    const name = url.slice('midnight://'.length);
    if (name === 'starfall') cmd('launch', { id: 'star' });
    else if (Object.hasOwn(navIcons, name)) cmd('page', { page: name });
    else notice({ text: 'Unknown Midnight page', err: true });
  } else cmd('browse', { url });
};
addr.addEventListener('focus', () => addr.select());
addr.addEventListener('blur', () => {
  if (tab) addr.value = cleanUrl(tab);
});
addr.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    addr.blur();
    cmd('focus');
  }
});
$('#tabs').addEventListener('auxclick', (e) => {
  const parent = e.target.closest('.tab');
  if (e.button === 1 && parent) cmd('close', { id: Number(parent.dataset.tab) });
});
$('#tabs').addEventListener('wheel', (e) => {
  $('#tabs').scrollLeft += e.deltaY;
});
$$('[data-ico]').forEach((b) => (b.innerHTML = ico(b.dataset.ico)));
bridge.on((kind, value) => {
  if (kind === 'state') render(value);
  else if (kind === 'address') {
    addr.focus();
    addr.select();
  } else if (kind === 'stats') {
    stats = value;
    renderMetrics();
  } else if (kind === 'notice') notice(value);
});
cmd('state').then((v) => {
  if (v?.tabs) render(v);
});
