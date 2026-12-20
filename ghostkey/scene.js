// The skyline is drawn at half resolution. Keep the buildings still between frames.
const canvas = document.querySelector('#city');
const c = canvas.getContext('2d');
const palettes = [
  ['#211745', '#84439f', '#f5789f', '#ffc488', '#252051', '#100f2a', '#82faff'],
  ['#101742', '#2d5799', '#38bac4', '#b4ffd8', '#16345b', '#0c172e', '#fbcd87'],
  ['#261448', '#b44370', '#ff8958', '#ffe385', '#492048', '#1c1130', '#93fcea'],
  ['#100e36', '#493ca3', '#8e91fc', '#affdff', '#302464', '#0e0d28', '#ff95cd'],
];

let frame;
export function skyline(act, motion) {
  cancelAnimationFrame(frame);
  const [night, sky, mist, sun, back, near, accent] = palettes[act];
  const W = 800,
    H = 128;
  canvas.width = W;
  canvas.height = H;
  let seed = act + 54;
  const random = (n) => {
    seed = (16807 * seed) % 2147483647;
    return Math.floor((seed / 2147483647) * n);
  };
  function rect(color, x, y, w, h) {
    c.fillStyle = color;
    c.fillRect(Math.floor(x), Math.floor(y), w, h);
  }
  function line(color, x, y, x1, y1) {
    const n = Math.max(1, Math.abs(x1 - x), Math.abs(y1 - y));
    for (let i = 0; i <= n; i++) rect(color, x + ((x1 - x) * i) / n, y + ((y1 - y) * i) / n, 1, 1);
  }
  function poly(color, points) {
    // Scanline fill keeps diagonal edges crunchy.
    const top = Math.min(...points.map((p) => p[1]));
    for (let y = top; y < H; y++) {
      const xs = [];
      points.forEach(([x0, y0], i) => {
        const [x1, y1] = points[(i + 1) % points.length];
        if (y0 <= y !== y1 <= y) xs.push(Math.round(x0 + ((y - y0) * (x1 - x0)) / (y1 - y0)));
      });
      xs.sort((a, b) => a - b);
      for (let i = 0; i < xs.length; i += 2) rect(color, xs[i], y, xs[i + 1] - xs[i], 1);
    }
  }
  const gradient = c.createLinearGradient(0, 0, 0, H);
  [night, sky, mist, sun].forEach((tone, i) => gradient.addColorStop([0, 0.42, 0.75, 1][i], tone));
  rect(gradient, 0, 0, W, H);
  for (let i = 0; i < 145; i++) rect(i % 4 ? '#ffddff94' : '#ffffff', random(W), random(70), 1, 1);
  const mx = 437,
    my = 60;
  const halo = c.createRadialGradient(mx, my, 28, mx, my, 115);
  halo.addColorStop(0, sun + '8f');
  halo.addColorStop(1, mist + '00');
  rect(halo, 300, 0, 300, H);
  const orb = c.createLinearGradient(0, 23, 0, 99);
  orb.addColorStop(0, '#fff6ce');
  orb.addColorStop(0.7, sun);
  orb.addColorStop(1, mist);
  for (let y = -36; y <= 36; y++) {
    const r = Math.round(Math.sqrt(36.3 ** 2 - y * y));
    if (act === 3 || y < 0 || y % 5 > Math.floor(y / 14)) rect(orb, mx - r, my + y, r * 2, 1);
  }
  for (let i = 0; i < 45; i++) {
    const x = 240 + random(440),
      y = random(74) + 8;
    const shade = i % 3 ? mist + '47' : night + '32';
    rect(shade, x, y, 8 + random(53), 1);
    rect(shade, x + 10, y - 1, random(21), 1);
  }

  const lamps = [];
  function tower(x, y, w, color, layer) {
    const side = Math.floor(w * 0.35);
    rect(color, x, y, w, H - y);
    rect(night + '69', x + (x < mx ? 0 : w - side), y, side, H - y);
    rect(mist + '8a', x < mx ? x + w - 1 : x, y, 1, H - y);
    rect(color, x + random(w / 2), y - 3, Math.floor(w / 3), 3);
    if (random(2)) {
      const height = random(19) + 4;
      rect(color, x + side, y - height, 1, height);
      lamps.push([x + side, y - height]);
    }
    const light = ['#ff9fc9', sun, accent, '#b486fa'][random(4)];
    const stripe = random(4);
    const size = layer === 2 ? 2 : 1;
    for (let j = y + 3; j < H; j += size + 2) {
      if (stripe === 1 && random(3)) rect(light + 'b0', x + 2, j, w - 4, 1);
      else
        for (let i = x + 2; i < x + w - 2; i += size + 1) {
          if (!random(4)) rect(light + (random(3) ? '72' : 'ed'), i, j, size, random(2) + 1);
        }
    }
    if (layer === 2 && w > 15) {
      rect(near, x + side, y, 2, H - y);
      if (!stripe) rect(accent, x + side, y + 3, 1, 22);
      if (random(2)) {
        rect(near, x + 2, y + 5, w - 4, 5);
        rect(light, x + 4, y + 6, w - 8, 1);
      }
    }
  }
  for (let layer = 0; layer < 3; layer++) {
    for (let x = 110; x < W;) {
      const w = 6 + layer * 5 + random(10 + layer * 3);
      const y = 75 + layer * 18 - random(33 + layer * 9) + Math.max(0, 28 - Math.abs(x - mx) * 0.5);
      tower(x, Math.round(y), w, [back, back, near][layer], layer);
      x += w + random(4) - 2;
    }
    if (layer < 2) rect(mist + (layer ? '20' : '44'), 0, 0, W, H);
  }
  // The radio mast and its illuminated observation deck.
  const tx = 357;
  for (const x of [tx - 10, tx + 10]) line(back, tx, 18, x, 95);
  rect(back, tx, 7, 1, 81);
  for (let y = 23; y < 81; y += 4) {
    const r = Math.floor((y - 12) / 9);
    rect(back, tx - r, y, r * 2 + 1, 2);
    rect('#ff7e9b', tx, y, 1, 1);
  }
  for (const y of [36, 40, 58]) {
    rect(back, tx - 8, y, 17, 4);
    rect(sun, tx - 7, y + 1, 15, 1);
  }
  lamps.push([tx, 7]);
  tower(306, 24, 26, near, 2);
  tower(512, 30, 23, near, 2);
  tower(541, 50, 27, near, 2);
  tower(695, 22, 36, near, 2);
  tower(729, 3, 29, near, 2);
  // Bright vertical signage.
  for (const [x, y, h, col] of [
    [320, 34, 27, '#f954ac'],
    [519, 40, 32, accent],
    [699, 33, 40, '#ff65ab'],
    [749, 10, 47, accent],
  ]) {
    rect(col + '48', x - 2, y - 2, 10, h + 4);
    rect(col, x, y, 6, h);
    for (let i = y + 2; i < y + h - 3; i += 6) {
      const a = random(3);
      rect(near, x + 1 + a, i, 1, 4);
      rect(near, x + 1, i + 1, 4, 1);
      rect(near, x + 2, i + 3, 2, 1);
    }
  }
  if (act === 1) {
    rect(near, 0, 98, W, 32);
    for (let i = 0; i < 700; i++)
      rect([sun, sky, mist][random(3)] + '87', random(W), 98 + random(31), random(12), 1);
  }
  // Rooftop, cable runs and guard rail.
  const ink = '#090b1b',
    edge = '#424172',
    glint = '#a174b8';
  for (let x = 0; x < 800; x += 38) rect(ink, x, 99, 2, 28);
  rect(ink, 0, 99, 800, 2);
  rect(ink, 0, 108, 800, 1);
  rect(ink, 0, 123, 800, 5);
  for (let i = 0; i < 3; i++) {
    for (let x = 647; x < 800; x++) {
      const f = (x - 647) / 152;
      const y = 66 - i * 7 - 83 * f + Math.floor((23 + i * 6) * Math.sin(Math.PI * f));
      rect(ink, x, y, 1, i === 0 ? 2 : 1);
    }
  }
  rect(ink, 653, 16, 3, 107);
  for (const y of [45, 53, 62]) rect(ink, 642, y, 23, 2);
  rect(ink, 650, 81, 9, 47);
  rect(edge, 654, 18, 1, 48);
  rect(ink, 600, 111, 200, 17);
  for (let i = 0; i < 26; i++) rect(edge, 663 + random(133), 114 + random(12), random(16), 1);
  // Hooded operator facing the skyline, with a reflective jacket and radio pack.
  poly(ink, [
    [552, 128],
    [558, 105],
    [569, 84],
    [579, 77],
    [574, 69],
    [578, 50],
    [588, 34],
    [601, 28],
    [614, 30],
    [625, 41],
    [632, 62],
    [628, 74],
    [634, 79],
    [649, 86],
    [664, 110],
    [668, 128],
  ]);
  poly(edge, [
    [574, 69],
    [578, 50],
    [588, 34],
    [601, 28],
    [614, 30],
    [625, 41],
    [630, 55],
    [620, 41],
    [610, 36],
    [598, 36],
    [589, 43],
    [582, 54],
    [581, 63],
    [588, 77],
    [580, 75],
  ]);
  poly(glint, [
    [574, 69],
    [578, 50],
    [588, 34],
    [601, 28],
    [613, 30],
    [599, 32],
    [588, 40],
    [580, 55],
    [576, 66],
  ]);
  poly(ink, [
    [579, 54],
    [590, 41],
    [589, 53],
    [594, 65],
    [606, 74],
    [581, 66],
  ]);
  poly('#242142', [
    [590, 68],
    [604, 76],
    [621, 70],
    [626, 63],
    [626, 72],
    [610, 80],
    [588, 78],
    [580, 72],
  ]);
  poly('#21203e', [
    [554, 128],
    [561, 105],
    [572, 86],
    [588, 81],
    [608, 84],
    [585, 87],
    [596, 95],
    [578, 89],
    [567, 106],
    [574, 105],
    [565, 128],
  ]);
  poly(edge, [
    [555, 127],
    [561, 104],
    [572, 85],
    [586, 81],
    [572, 90],
    [566, 101],
  ]);
  poly('#262342', [
    [614, 83],
    [631, 77],
    [651, 90],
    [659, 111],
    [649, 98],
    [646, 107],
    [638, 89],
  ]);
  poly(edge, [
    [631, 77],
    [649, 85],
    [662, 108],
    [646, 89],
  ]);
  for (const [x, y, a, b] of [
    [587, 35, 578, 50],
    [578, 50, 574, 68],
    [569, 84, 557, 108],
    [569, 84, 579, 78],
    [593, 32, 602, 29],
  ])
    line(sun, x, y, a, b);
  rect(ink, 594, 93, 36, 35);
  rect('#262944', 596, 94, 30, 34);
  rect(ink, 597, 96, 28, 32);
  rect('#3ceabb', 600, 99, 14, 2);
  rect('#3ceabb', 616, 99, 2, 2);
  rect(edge, 630, 86, 2, 28);
  rect(accent, 631, 88, 1, 10);
  // A ghost patch on the jacket.
  ['00111100', '01111110', '11111111', '11011011', '11011011', '11111111', '10100101'].forEach((s, y) => {
    [...s].forEach((v, x) => {
      if (v === '1') rect('#c9c4ff', 607 + x, 108 + y, 1, 1);
    });
  });
  const base = c.getImageData(0, 0, W, H);
  const rain = Array.from({ length: 90 }, () => [random(W), random(H), random(3) + 1]);
  let last = 0;
  function animate(t) {
    if (t - last > 80 || !last) {
      c.putImageData(base, 0, 0);
      lamps.forEach(([x, y], i) => rect((i + Math.floor(t / 900)) % 3 ? '#ff5979' : '#ffebbd', x, y, 1, 2));
      if (motion && act < 2)
        for (const [x, y, s] of rain) {
          const yy = (y + (t * s) / 50) % H;
          rect('#d0c1ff4d', x, yy, 1, s + 1);
        }
      last = t;
    }
    if (motion) frame = requestAnimationFrame(animate);
  }
  animate(0);
}
