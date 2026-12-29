'use strict';

const el = (id) => document.getElementById(id);
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d', { alpha: false });
const H = 400;
let W,
  sky,
  horizon,
  stars,
  clock = 0,
  previous = 0;
let mode = 'title',
  run,
  best = 0,
  saveTimer = 0,
  shake = 0;
const keys = new Set(),
  sparks = [];
let pointer = null;
const { sin, cos, max, min, abs, floor, round, PI } = Math;
const random = (n) => Math.random() * n;
const clamp = (n, a, b) => min(max(n, a), b);
const score = (n) => String(n).padStart(6, '0');
const TAU = 2 * PI;

function layer(w, h) {
  const buffer = document.createElement('canvas');
  buffer.width = w;
  buffer.height = h;
  return buffer.getContext('2d');
}

function sprite(lines, colors) {
  const g = layer(Math.max(...lines.map((s) => s.length)), lines.length);
  lines.forEach((line, y) =>
    [...line].forEach((pixel, x) => {
      if (pixel === '.') return;
      g.fillStyle = colors[pixel];
      g.fillRect(x, y, 1, 1);
    })
  );
  return g.canvas;
}

const ship = sprite(
  [
    '...........1...........',
    '..........121..........',
    '..........121..........',
    '.........12221.........',
    '.........12221.........',
    '........1333331........',
    '........1345431........',
    '...2...134565431...2...',
    '...1...124565421...1...',
    '...1..11245654211..1...',
    '..12..12124542121..21..',
    '..1311223121213221131..',
    '..1322233121213322231..',
    '.132223111232111322231.',
    '.132231771232177132231.',
    '13223177813331877132231',
    '13331.888.131.888.13331',
    '133...555..1..555...331',
    '1.....................1',
  ],
  {
    1: '#352b72',
    2: '#fcfaff',
    3: '#89a5fc',
    4: '#102357',
    5: '#05d5ef',
    6: '#d9ffff',
    7: '#ff6da3',
    8: '#563681',
  }
);
const foes = [
  sprite(
    [
      '1.............1',
      '12...........21',
      '122..11111..221',
      '123113333311321',
      '.1233222223321.',
      '.1122444442211.',
      '..12115551121..',
      '..21.11111.12..',
      '.21...333...12.',
      '1.............1',
    ],
    { 1: '#53195e', 2: '#fa4686', 3: '#ffa293', 4: '#422057', 5: '#fffaac' }
  ),
  sprite(
    [
      '1......111......1',
      '12...1122211...21',
      '122.122333221.221',
      '12313331113331321',
      '.122314444413221.',
      '..1231455541321..',
      '..1223144413221..',
      '..21.1233321.12..',
      '.21..1222221..12.',
      '.1....12321....1.',
      '.......121.......',
      '........1........',
    ],
    { 1: '#351960', 2: '#a13bdd', 3: '#d49dff', 4: '#640968', 5: '#ffcfa4' }
  ),
];
const alphabet = {
  A: '0e11111f111111',
  D: '1e11111111111e',
  E: '1f10101e10101f',
  F: '1f10101e101010',
  L: '1010101010101f',
  P: '1e11111e101010',
  R: '1e11111e141211',
  S: '0f10100e01011e',
  T: '1f040404040404',
  U: '1111111111110e',
  O: '0e11111111110e',
  W: '1111111515150a',
  N: '11191915131311',
  I: '1f04040404041f',
  V: '111111110a0a04',
  G: '0e11101711110e',
  M: '111b1515111111',
  ' ': '00000000000000',
};
function title(word, center, y, size) {
  const left = round(center - (size * (6 * word.length - 1)) / 2);
  // Each row has an independent color to retain a hard pixel edge at every size.
  function print(dx, dy, colors) {
    [...word].forEach((char, i) => {
      for (let row = 0; row < 7; row++) {
        ctx.fillStyle = colors[row] || colors[0];
        const bits = parseInt(alphabet[char].slice(row * 2, row * 2 + 2), 16);
        for (let col = 0; col < 5; col++)
          if (bits & (16 >> col)) {
            ctx.fillRect(left + dx + (6 * i + col) * size, y + dy + row * size, size, size);
          }
      }
    });
  }
  print(0, (size * 0.8) | 0, ['#271054']);
  print(0, (size * 0.45) | 0, ['#853ab8']);
  print(0, 0, ['#fff', '#fffbff', '#fff1ff', '#ffe4ff', '#f6c5fd', '#ecadff', '#df98fd']);
}

function landscape() {
  // Deterministic layered noise gives the distant sky a soft, stippled texture.
  let seed = 197;
  function rnd(n = 1) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return (seed * n) / 4294967296;
  }
  const noise = Float32Array.from({ length: 65536 }, () => rnd());
  const at = (x, y) => noise[((x & 255) << 8) + (y & 255)];
  function cloud(x, y, s) {
    const u = x / s,
      v = y / s,
      i = floor(u),
      j = floor(v),
      a = u - i,
      b = v - j;
    return (
      (at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b
    );
  }
  const g = layer(W, H);
  const pixels = g.createImageData(W, H);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const z = y + x * 0.31 + sin(x / 81) * 32;
      const field =
        cloud(x, z, 90) * 0.45 +
        cloud(x, z, 42) * 0.26 +
        cloud(x, z, 18) * 0.18 +
        cloud(x, z, 8) * 0.08 +
        rnd(0.07);
      const band = max(0, 1 - abs(z - 255 + field * 120) / 195);
      const t = Math.pow(band * field, 2);
      const sun = Math.exp(-((y - 281) ** 2 / 4550 + (x - W * 0.4) ** 2 / 95000));
      const i = (x + y * W) * 4;
      pixels.data[i] = 9 + t * 182 + sun * 173 + y * 0.042;
      pixels.data[i + 1] = 8 + t * 66 + sun * 48 + y * 0.035;
      pixels.data[i + 2] = 36 + t * 232 + sun * 90 + y * 0.12;
      pixels.data[i + 3] = 255;
    }
  g.putImageData(pixels, 0, 0);
  for (let i = 0; i < W * 2; i++) {
    g.fillStyle = i % 2 ? '#f7ceff' : '#98beff';
    g.globalAlpha = rnd(0.85);
    const x = rnd(W) | 0,
      y = rnd(H) | 0;
    if (i % 65 === 0) {
      g.fillRect(x - 2, y, 5, 1);
      g.fillRect(x, y - 2, 1, 5);
      g.globalAlpha = 1;
    }
    g.fillRect(x, y, 1, 1);
  }
  g.globalAlpha = 1;

  // Draw the far and near sides of the rings separately around the planet.
  function planet(x, y, r) {
    function rings(front) {
      g.save();
      g.translate(x, y);
      g.rotate(-0.35);
      for (let i = 0; i < 22; i++) {
        if (i > 12 && i < 17) continue;
        g.strokeStyle = ['#ffe8bf99', '#deabfbab', '#fea9d596', '#a47ee748'][i % 4];
        g.beginPath();
        g.ellipse(0, 0, r * (1.42 + i * 0.031), r * (0.23 + i * 0.005), 0, front ? 0 : PI, front ? PI : TAU);
        g.stroke();
      }
      g.restore();
    }
    rings(false);
    for (let j = -r; j <= r; j++)
      for (let i = -r; i <= r; i++) {
        const d = Math.hypot(i, j) / r;
        if (d > 1) continue;
        const light = clamp(0.33 - (i + j * 0.6) / r, 0, 1);
        const stripe = floor((j + i * 0.36 + (1 - d * d) * 5) / 3);
        const t = light * light * (0.77 + 0.23 * at(2, stripe)) + d ** 15 * 0.3;
        g.fillStyle = 'rgb(' + (38 + t * 194) + ',' + (19 + t * 86) + ',' + (75 + t * 129) + ')';
        g.fillRect(x + i, y + j, 1, 1);
      }
    rings(true);
  }
  planet(round(W * 0.835), 194, round(min(49, W * 0.062)));
  sky = g.canvas;

  const h = layer(W, H);
  for (let k = 0; k < 5; k++) {
    for (let x = 0; x < W; x++) {
      const y = floor(
        309 +
          17 * k -
          (abs(x - W * 0.5) / W) * 154 +
          cloud(x, 110 * k, 64) * 55 +
          cloud(x, 60 * k, 18) * 20 +
          rnd(5)
      );
      h.fillStyle = ['#cb69b3', '#8f4ca6', '#613b97', '#362669', '#1a1843'][k];
      h.fillRect(x, y, 1, H - y);
      h.fillStyle = ['#854292', '#532985', '#351e69', '#1c1744', '#0a0b25'][k];
      h.fillRect(x, y + floor(rnd(6)), 1, H - y);
    }
  }
  horizon = h.canvas;
  stars = Array.from({ length: (W / 4) | 0 }, () => ({ x: rnd(W) | 0, y: rnd(H), z: rnd(1) }));
}
function resize() {
  const old = W;
  W = round((H * canvas.clientWidth) / canvas.clientHeight);
  canvas.width = W;
  canvas.height = H;
  ctx.imageSmoothingEnabled = false;
  if (old && run) scaleRun(old);
  if (W !== old) landscape();
}

function scaleRun(old) {
  for (const obj of [run.player, ...run.enemies, ...run.shots, ...run.drops]) {
    obj.x *= W / old;
    if ('anchor' in obj) obj.anchor *= W / old;
  }
}

const SAVE = 'starfall.v1';
let checkpoint = null;
// A browser restore can replace localStorage just before the page unloads.
// Never overwrite such a restore or another tab's progress with this stale run.
function save() {
  saveTimer = 0;
  try {
    if (localStorage.getItem(SAVE) !== checkpoint) {
      el('save').textContent = 'Save changed elsewhere. Reload to continue from that save.';
      return;
    }
    const next = JSON.stringify({ version: 1, best, width: W, run });
    localStorage.setItem(SAVE, next);
    checkpoint = next;
  } catch {
    el('save').textContent = 'Storage unavailable. Progress is temporary.';
  }
}
function load() {
  try {
    checkpoint = localStorage.getItem(SAVE);
    const data = JSON.parse(checkpoint);
    if (!data || data.version !== 1) return;
    if (Number.isSafeInteger(data.best)) best = data.best;
    const r = data.run;
    if (!r || !(data.width > 0) || !Number.isInteger(r.wave) || !Number.isInteger(r.score)) return;
    if (![r.enemies, r.shots, r.drops].every((list) => Array.isArray(list) && list.length < 2000)) return;
    if (
      ![r.player, ...r.enemies, ...r.shots, ...r.drops].every(
        (o) => Number.isFinite(o?.x) && Number.isFinite(o?.y)
      )
    )
      return;
    if (!Number.isInteger(r.player.lives) || r.player.lives < 1 || r.player.lives > 5) return;
    if (!r.enemies.every((e) => e.type === 0 || e.type === 1)) return;
    run = r;
    scaleRun(data.width);
  } catch {
    run = null;
  }
}
function showMenu(state) {
  mode = state;
  pointer = null;
  keys.clear();
  const over = state === 'over',
    paused = state === 'paused';
  el('menu').hidden = false;
  el('hud').hidden = true;
  el('title').textContent = over ? 'Game over' : paused ? 'Paused' : 'Starfall';
  el('record').textContent = 'Best ' + score(best);
  el('result').textContent = over ? 'Score ' + score(run.score) : run ? 'Wave ' + run.wave : '';
  el('go').textContent = over ? 'Play again' : paused ? 'Resume' : run ? 'Continue' : 'Launch';
  if (over) run = null;
  el('reset').hidden = !run;
  save();
}
function newWave() {
  run.wave++;
  run.wait = 1.5;
  run.spawnIn = 0.25;
  run.remaining = 6 + run.wave * 2;
  run.shots.length = 0;
  run.message = '';
  save();
}
function play(fresh = false) {
  if (!run || fresh) {
    sparks.length = 0;
    run = {
      score: 0,
      wave: 0,
      enemies: [],
      shots: [],
      drops: [],
      message: '',
      flash: 0,
      player: { x: W / 2, y: H - 50, lives: 3, fire: 0, safe: 1.6, spread: 0 },
    };
    newWave();
  }
  mode = 'playing';
  el('menu').hidden = true;
  el('hud').hidden = false;
  keys.clear();
  document.activeElement?.blur();
  hud();
}
function label(id, value) {
  const node = el(id);
  if (node.textContent !== value) node.textContent = value;
}
function hud() {
  const p = run.player;
  label('score', score(run.score));
  label('wave', String(run.wave).padStart(2, '0'));
  label('lives', '♥'.repeat(p.lives));
  if (el('power').hidden !== p.spread <= 0) el('power').hidden = p.spread <= 0;
  label('timer', Math.ceil(max(0, p.spread)) + 's');
}
function pause() {
  if (mode === 'playing') showMenu('paused');
  else if (mode === 'paused') play();
}

el('go').onclick = () => play();
el('reset').onclick = () => play(true);
el('pause').onclick = pause;
window.addEventListener('keydown', (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  if (!e.repeat && ['KeyP', 'Escape'].includes(e.code)) {
    e.preventDefault();
    pause();
    return;
  }
  if (mode !== 'playing') {
    if (!e.repeat && e.code === 'Enter' && e.target.tagName !== 'BUTTON') play();
    return;
  }
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
  keys.add(e.code);
});
window.addEventListener('keyup', (e) => keys.delete(e.code));
window.addEventListener('blur', () => {
  keys.clear();
  pointer = null;
});
window.addEventListener('pagehide', save);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) save();
});
function aim(e) {
  const rect = canvas.getBoundingClientRect();
  pointer = { x: (W * (e.clientX - rect.left)) / rect.width, y: (H * (e.clientY - rect.top)) / rect.height };
}
canvas.onpointerdown = (e) => {
  if (mode !== 'playing') return;
  canvas.setPointerCapture(e.pointerId);
  aim(e);
};
canvas.onpointermove = (e) => {
  if (pointer) aim(e);
};
canvas.onpointerup = canvas.onpointercancel = () => {
  pointer = null;
};
window.addEventListener('resize', resize);

function burst(x, y, color, n = 12) {
  for (let i = 0; i < n; i++) {
    const a = random(TAU),
      v = 20 + random(80);
    sparks.push({
      x,
      y,
      vx: cos(a) * v,
      vy: sin(a) * v,
      life: 0.1 + random(0.37),
      color: i % 3 ? color : '#fffde5',
    });
  }
}
function spawn() {
  const { wave, remaining, player } = run;
  const type = wave > 1 && remaining % 3 === 0 ? 1 : 0;
  const x = remaining % 4 ? 32 + random(W - 64) : player.x;
  run.enemies.push({
    x,
    y: -10,
    anchor: x,
    t: 0,
    type,
    hp: type ? 3 : 1,
    hit: 0,
    speed: 48 + min(wave * 4, 76) + random(17) - (type ? 16 : 0),
    fire: 1 + random(0.9),
    phase: random(TAU),
  });
  run.remaining--;
  run.spawnIn = max(0.25, 0.79 - wave * 0.055);
}
function harm() {
  const p = run.player;
  if (p.safe > 0) return;
  shake = 0.21;
  burst(p.x, p.y, '#9cfbff', 24);
  p.safe = 1.8;
  p.lives--;
  p.spread = 0;
  hud();
}
function collide(a, b, r) {
  return (a.x - b.x) ** 2 + (a.y - b.y) ** 2 < r * r;
}
function update(dt) {
  const { player: p, enemies, shots, drops, wave } = run;
  if (run.wait > 0) {
    run.wait -= dt;
    return;
  }
  run.flash -= dt;
  p.safe -= dt;
  p.fire -= dt;
  p.spread -= dt;
  const pressed = (a, b) => Number(keys.has(a) || keys.has(b));
  let dx = pressed('ArrowRight', 'KeyD') - pressed('ArrowLeft', 'KeyA');
  let dy = pressed('ArrowDown', 'KeyS') - pressed('ArrowUp', 'KeyW');
  if (pointer) {
    dx = pointer.x - p.x;
    dy = pointer.y - p.y;
  }
  const distance = Math.hypot(dx, dy);
  if (distance) {
    const step = pointer ? min(distance, dt * 315) : dt * 246;
    p.x += (dx / distance) * step;
    p.y += (dy / distance) * step;
  }
  p.x = clamp(p.x, 12, W - 12);
  p.y = clamp(p.y, 42, H - 14);
  if ((keys.has('Space') || pointer) && p.fire <= 0) {
    p.fire = 0.122;
    for (const dir of [-1, 1]) {
      shots.push({ x: p.x + dir * 5, y: p.y - 6, vx: 0, vy: -350 });
      if (p.spread > 0) shots.push({ x: p.x + dir * 7, y: p.y, vx: dir * 83, vy: -337 });
    }
  }
  if (run.remaining > 0 && (run.spawnIn -= dt) <= 0) spawn();
  for (const foe of enemies) {
    foe.t += dt;
    foe.x = clamp(foe.anchor + sin(foe.t * 2.1 + foe.phase) * (foe.type ? 52 : 29), 10, W - 10);
    foe.y += foe.speed * dt;
    foe.hit -= dt;
    if ((foe.fire -= dt) <= 0 && foe.y < p.y - 14) {
      foe.fire = 1.65 + random(0.8);
      const speed = 98 + min(wave * 6, 98);
      const a = Math.atan2(p.y - foe.y, p.x - foe.x);
      for (const offset of foe.type ? [-0.19, 0, 0.19] : [0]) {
        shots.push({
          x: foe.x,
          y: foe.y + 3,
          vx: speed * cos(a + offset),
          vy: speed * sin(a + offset),
          danger: true,
        });
      }
    }
    if (collide(foe, p, 14)) {
      harm();
      foe.hp = 0;
      burst(foe.x, foe.y, '#ff688c');
    }
  }
  for (const s of shots) {
    s.x += s.vx * dt;
    s.y += s.vy * dt;
    if (s.danger) {
      if (collide(s, p, 9)) {
        s.spent = true;
        harm();
      }
      continue;
    }
    for (const foe of enemies) {
      if (foe.hp <= 0 || !collide(s, foe, 10)) continue;
      s.spent = true;
      foe.hp--;
      foe.hit = 0.06;
      burst(s.x, s.y, '#ffc5c8', 4);
      if (foe.hp === 0) {
        burst(foe.x, foe.y, foe.type ? '#ed98ff' : '#ff628a', 22);
        run.score += foe.type ? 250 : 100;
        if (random(1) < 0.16 || run.score === 300) {
          drops.push({ x: foe.x, y: foe.y, heart: p.lives < 5 && random(1) < 0.27 });
        }
      }
      break;
    }
  }
  run.shots = shots.filter((s) => !s.spent && s.y >= -10 && s.y < H + 5 && s.x > 0 && s.x < W);
  run.enemies = enemies.filter((e) => e.hp > 0 && e.y < H + 12);
  for (const d of drops) {
    d.y += dt * 65;
    if (collide(d, p, 17)) {
      if (d.heart) p.lives = min(5, p.lives + 1);
      else p.spread = 10;
      burst(d.x, d.y, d.heart ? '#ff96b4' : '#85ffff');
      d.y = H + 15;
      run.message = d.heart ? 'HULL REPAIRED' : 'SPREAD FIRE';
      run.flash = 1.1;
    }
  }
  run.drops = drops.filter((d) => d.y < H + 10);
  best = max(best, run.score);
  if (!p.lives) {
    showMenu('over');
    return;
  }
  if (!run.remaining && !run.enemies.length) {
    newWave();
    p.safe = 1;
  }
  if ((saveTimer += dt) > 2) save();
}

function glow(x, y, size, color) {
  const light = ctx.createRadialGradient(x, y, 0, x, y, size);
  light.addColorStop(0, color);
  light.addColorStop(1, 'transparent');
  ctx.fillStyle = light;
  ctx.fillRect(x - size, y - size, size * 2, size * 2);
}
function starship(x, y, z = 1) {
  x = round(x);
  y = round(y);
  glow(x, y + 6 * z, z * 22, '#01daff69');
  ctx.drawImage(ship, x - 11 * z, y - 9 * z, ship.width * z, ship.height * z);
  for (const offset of [-4, 4]) {
    const length = 5 + floor(sin(clock * 39 + offset) * 1.3);
    ctx.fillStyle = '#1598ff';
    ctx.fillRect(x + (offset - 1) * z, y + 9 * z, z * 3, length * z);
    ctx.fillRect(x + offset * z, y + 9 * z, z, (length + 3) * z);
    ctx.fillStyle = '#b9ffff';
    ctx.fillRect(x + offset * z, y + 9 * z, z, length * z);
  }
}
function background(dt) {
  ctx.drawImage(sky, 0, 0);
  if (mode === 'playing') {
    ctx.fillStyle = '#0c082f96';
    ctx.fillRect(0, 0, W, H);
  }
  for (const s of stars) {
    s.y = (s.y + dt * (mode === 'playing' ? 115 : 14) * (s.z + 0.2)) % H;
    ctx.fillStyle = s.z > 0.68 ? '#c0d4ffbc' : '#dbb8fe5f';
    ctx.fillRect(s.x, round(s.y), 1, mode === 'playing' ? 1 + floor(s.z * 3) : 1);
  }
}
function drawPlay() {
  const { player: p } = run;
  for (const e of run.enemies) {
    const sprite = foes[e.type];
    const w = sprite.width + 6,
      h = sprite.height + 4;
    const x = round(e.x) - floor(w / 2),
      y = round(e.y) - floor(h / 2);
    ctx.drawImage(sprite, x, y, w, h);
    if (e.hit > 0) {
      ctx.globalCompositeOperation = 'lighter';
      ctx.drawImage(sprite, x, y, w, h);
      ctx.globalCompositeOperation = 'source-over';
    }
  }
  for (const s of run.shots) {
    const x = round(s.x),
      y = round(s.y);
    if (s.danger) {
      ctx.fillStyle = '#ff2177';
      ctx.fillRect(x - 3, y - 2, 7, 5);
      ctx.fillRect(x - 2, y - 3, 5, 7);
      ctx.fillStyle = '#ffe6a5';
      ctx.fillRect(x - 1, y - 1, 3, 3);
    } else {
      ctx.fillStyle = '#28eeff';
      ctx.fillRect(x - 1, y - 4, 3, 8);
      ctx.fillStyle = '#ecffff';
      ctx.fillRect(x, y - 4, 1, 6);
    }
  }
  for (const d of run.drops) {
    ctx.fillStyle = d.heart ? '#ff80b7' : '#77fbff';
    ctx.beginPath();
    ctx.arc(d.x, d.y, 8 + sin(clock * 8), 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#281747';
    ctx.font = 'bold 12px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(d.heart ? '+' : 'W', d.x, d.y + 4);
  }
  if (p.safe > 0) {
    ctx.globalAlpha = 0.55 + 0.25 * sin(clock * 20);
    ctx.strokeStyle = '#a5efff';
    ctx.beginPath();
    ctx.arc(p.x, p.y, 16, 0, TAU);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
  starship(p.x, p.y);
  if (run.wait > 0) {
    ctx.globalAlpha = clamp(run.wait * 3, 0, 1);
    title('WAVE', W / 2 - 20, 170, 4);
    ctx.fillStyle = '#adffff';
    ctx.font = 'bold 36px monospace';
    ctx.textAlign = 'left';
    ctx.fillText(String(run.wave).padStart(2, '0'), W / 2 + 35, 196);
    ctx.globalAlpha = 1;
  } else if (run.flash > 0) {
    ctx.globalAlpha = min(1, run.flash * 2);
    ctx.fillStyle = '#adffff';
    ctx.font = 'bold 11px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(run.message, W / 2, 48);
    ctx.globalAlpha = 1;
  }
}
function drawMenu() {
  ctx.drawImage(horizon, 0, 0);
  const shade = ctx.createLinearGradient(0, 240, 0, H);
  shade.addColorStop(0, '#0f0a2800');
  shade.addColorStop(0.7, '#0a0825b0');
  shade.addColorStop(1, '#09081dec');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 240, W, H - 240);
  const word = mode === 'paused' ? 'PAUSED' : mode === 'over' ? 'GAME OVER' : 'STARFALL';
  const size = min(9, floor((W * 0.87) / (word.length * 6)));
  const x = round(W / 2);
  const y = round(95 - size * 3.5);
  title(word, x, y, size);
  for (const side of [-1, 1]) {
    ctx.fillStyle = '#8cefff';
    ctx.fillRect(x + side * 44 - 31, y - 19, 62, 1);
    for (let k = 0; k < 3; k++) ctx.fillRect(x + side * (7 + k * 4) - 1, y - 20, 2, 3);
  }
  ctx.fillStyle = '#bdffff';
  for (let k = -4; k <= 4; k++) ctx.fillRect(x - 4 + abs(k), y - 18 + k, 9 - 2 * abs(k), 1);
  const sy = round(201 + sin(clock * 2.6) * 3);
  for (let i = 0; i < 34; i++) {
    const t = (clock * 1.6 + i * 0.14) % 1;
    ctx.fillStyle = 'rgba(132,246,255,' + (1 - t) + ')';
    ctx.fillRect(x + (i % 2 ? 12 : -12) + floor(5 * sin(i * 88) * t), sy + 30 + floor(40 * t), 2, 3);
  }
  starship(x, sy, 3);
}
function animate(ms) {
  const dt = min(0.05, (ms - previous) / 1000);
  previous = ms;
  clock += dt;
  if (mode === 'playing') {
    const steps = Math.ceil(dt * 90);
    for (let i = 0; i < steps && mode === 'playing'; i++) update(dt / steps);
    if (mode === 'playing') hud();
  }
  background(dt);
  ctx.save();
  if (shake > 0) {
    shake -= dt;
    ctx.translate(round(random(5) - 2.5), round(random(5) - 2.5));
  }
  if (mode === 'playing') drawPlay();
  else drawMenu();
  for (let i = sparks.length - 1; i >= 0; i--) {
    const s = sparks[i];
    s.life -= dt;
    if (s.life <= 0) {
      sparks.splice(i, 1);
      continue;
    }
    s.x += s.vx * dt;
    s.y += s.vy * dt;
    ctx.fillStyle = s.color;
    ctx.globalAlpha = min(1, s.life * 5);
    ctx.fillRect(round(s.x), round(s.y), 2, 2);
  }
  ctx.restore();
  requestAnimationFrame(animate);
}
resize();
load();
showMenu('title');
requestAnimationFrame(animate);
