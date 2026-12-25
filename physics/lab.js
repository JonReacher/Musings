// Pages share the same demo directory, navigation and line icons.
const demos = [
  { id: 'first-law', title: 'First Law of Thermodynamics', page: 'index.html' },
  { id: 'second-law', title: 'Second Law of Thermodynamics', page: 'second-law.html' },
];

const icons = {
  swap: '<path d="M3 8h18l-4-4M21 16H3l4 4"/>',
  step: '<path d="M5 4v16l11-8ZM20 4v16"/>',
  bolt: '<path d="M14 2 4 14h7l-1 8 10-12h-7z"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  right: '<path d="m9 6 6 6-6 6"/>',
  back: '<path d="M20 12H4m7-7-7 7 7 7"/>',
  book: '<path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/>',
  maximize: '<path d="M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5"/>',
  minimize: '<path d="M4 9h5V4m6 0v5h5m0 6h-5v5M9 20v-5H4"/>',
  flask: '<path d="M9 3h6m-5 0v7L4 20q-.5 1 1 1h14q1.5 0 1-1l-6-10V3M7.5 14.5h9"/>',
  pause: '<path fill="currentColor" stroke="none" d="M5 4h5v16H5zm9 0h5v16h-5z"/>',
  play: '<path fill="currentColor" d="M6 4v16l13-8z"/>',
  reset: '<path d="M3 4v6h6M3.5 10a8.5 8.5 0 1 1 1.6 7"/>',
  info: '<circle cx="12" cy="12" r="9.2"/><path d="M12 11v5m0-9v.2" stroke-width="2.1"/>',
  bulb: '<path d="M9 17c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9zm1 4h4M12 17v-6m-2-2 2 2 2-2"/>',
  move: '<path d="M12 2v20M7 7l5-5 5 5M7 17l5 5 5-5"/>',
  down: '<path d="M12 3v13m-5-5 5 5 5-5M4 21h16"/>',
  up: '<path d="M12 3v13M7 8l5-5 5 5M4 21h16"/>',
  temperature: '<path d="M9 14.5V5a3 3 0 1 1 6 0v9.5a4.5 4.5 0 1 1-6 0Z"/><path d="M12 10v8m6-13h2m-2 4h1"/>',
  gauge: '<path d="M4 19a10 10 0 1 1 16 0Zm8-6 5-5M5 13h1m6-7v1m-5 1 1 1m10 4h1"/><circle cx="12" cy="13" r="1"/>',
  cube: '<path d="m12 2 9 5v10l-9 5-9-5V7Zm0 20V12m-9-5 9 5 9-5"/>',
  flame: '<path d="M7 10c3-1 4-5 4-8 4 2 6 6 6 9l2-2c4 8-1 13-7 13S2 16 5 10l2-3z"/><path d="M10 21c-2-2 0-5 2-7 2 2 4 5 2 7"/>',
  snow: '<path d="M12 2v20M9 4l3 3 3-3M9 20l3-3 3 3M3 7l18 10M3 10l4-1-1-4m15 9-4 1 1 4M3 17 21 7M6 19l1-4-4-1m15-9-1 4 4 1"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  unlock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>'
};

function icon(svg, name) {
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.innerHTML = icons[name];
}

document.querySelectorAll('svg[data-icon]').forEach(svg => icon(svg, svg.dataset.icon));

const menu = document.getElementById('demos');
for (const demo of demos) {
  const link = document.createElement('a');
  link.href = demo.page;
  link.textContent = demo.title;
  if (document.querySelector('main').dataset.demo === demo.id) link.setAttribute('aria-current', 'page');
  document.getElementById('demo-links').append(link);
}
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) menu.open = false;
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});

const fullscreen = document.getElementById('screen');
if (fullscreen && document.fullscreenEnabled) {
  fullscreen.onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
  document.addEventListener('fullscreenchange', () => {
    icon(fullscreen.querySelector('svg'), document.fullscreenElement ? 'minimize' : 'maximize');
    fullscreen.title = document.fullscreenElement ? 'Exit full screen' : 'Full screen';
    fullscreen.setAttribute('aria-label', fullscreen.title);
  });
} else {
  fullscreen?.remove();
}

for (const dialog of document.querySelectorAll('dialog')) {
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.addEventListener('click', e => {
    if (e.target === dialog && !dialog.matches(':hover')) dialog.close();
  });
}
