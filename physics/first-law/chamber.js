// A side view with a shallow, elliptical projection for the depth of each disk.
// The glass and metal are drawn in two cached layers around the moving particles.
function makeChamber(host) {
  const canvas = host.querySelector('canvas');
  const piston = host.querySelector('input');
  const grip = host.querySelector('.work');
  const gas = host.querySelector('.energy');
  const plate = host.querySelector('.heat');
  const ctx = canvas.getContext('2d');
  const width = 720, height = 460, cx = 360, bottom = 368, pitch = 38;
  const back = document.createElement('canvas');
  const front = document.createElement('canvas');
  let c, cacheKey, scale;
  const resize = () => {
    scale = Math.max(1, Math.min(3, Math.ceil(canvas.clientWidth * devicePixelRatio / width)));
    for (const layer of [canvas, back, front]) {
      layer.width = width * scale;
      layer.height = height * scale;
      layer.getContext('2d').scale(scale, scale);
    }
    cacheKey = '';
  };
  new ResizeObserver(resize).observe(canvas);
  resize();

  const { chrome, graphite, edge, gradient, oval, band, disk, glow } = vesselTools(cx, () => c);

  function base(cold, power) {
    glow(cx, 421, 273, 37, '#000e');
    glow(cx, 430, 230, 24, cold ? '#218cfa50' : '#fe672428');
    glow(cx, 381, 260, 89, cold ? '#3a94ff52' : '#ff5c143d');
    disk(393, 169, 27, 15, graphite, ['#2b3541', '#06090d']);
    band(405, 168, 27, 1, '#586575');
    disk(389, 174, 27, 10, chrome, ['#414956', '#141821', '#929ca7']);
    band(395, 174, 27, 1, '#080d14');
    disk(367, 157, 26, 24, graphite, ['#282835', '#090a0c']);
    const coil = cold ? ['#0066de', '#31acff', '#b0f9ff', '#189cff', '#075be7']
      : ['#a92d04', '#ff7419', '#ffd475', '#ff730f', '#b72a00'];
    c.save();
    c.shadowColor = cold ? '#139aff' : '#ff5604';
    c.shadowBlur = (9 + 14 * power) * scale;
    for (const y of [384, 375]) {
      for (let i = 0; i < 5; i++) band(y + i, 157, 26, 1.5, coil[i]);
    }
    c.restore();
    disk(361, 168, 26, 13, chrome, ['#394658', '#0c0f17', '#3d4858']);
    band(371, 168, 26, 2, cold ? '#3483bf' : '#944324');
    band(368, 168, 26, 1, '#0e1117');
    oval(363, 151, 24, gradient(0, 340, 0, 388, cold ?
      ['#22364e', '#0f1926', '#387fc5'] : ['#604338', '#1c1b22', '#a75426']), '#090b12', 2);
    oval(364, 146, 22, null, cold ? '#42bcfe' : '#ffa14a', 1.6);
    glow(cx, 370, 139, 29, cold ? '#58acff6b' : '#ff73274d');
  }

  function rearGlass(y, cold, power) {
    // Far rim and the tinted gas behind the cutaway.
    oval(78, 155, 25, '#879db50b', '#a4bcd566', 1.2);
    oval(78, 149, 22, null, '#a4bcd530');
    band(78, 155, 25, 284, ['#afc5de2e', '#6d8caa0d', '#b5dbff06', '#5b84a30b', '#c2dfff20']);
    band(y, 149, 23, 364 - y, gradient(0, y + 10, 0, 375,
      ['#031b2fee', '#092e44df', '#0c2b3ace', '#08263990', '#0e19214d']));
    glow(cx, (y + bottom) / 2, 156, (bottom - y) * .6, '#008ace36');
    glow(cx, 368, 182, 48 + power * 74, cold ? '#168dff7d' : '#fe701f68');
  }

  function pistonHead(y, handle) {
    const r = 149;
    disk(y - 16, r, 23, 16, graphite, ['#3a4659', '#13181f']);
    band(y - 7, r, 23, 3, chrome);
    band(y - 2, r, 23, 2, '#526d83');
    disk(y - 42, r, 23, 29, chrome, ['#536071', '#adbcca', '#647183', '#34404f']);
    band(y - 39, r, 23, 1, '#eef7ff59');
    band(y - 22, r, 23, 4, '#10141c');
    band(y - 18, r, 23, 1, '#e8f5ff5c');
    band(y - 14, r, 23, 1, '#0c0f16');
    oval(y - 42, r - 6, 21, null, '#323d4a89');
    oval(y - 42, r - 9, 20, null, '#cfdae447');
    // Bolts on the top face.
    for (let i = 0; i < 8; i++) {
      const a = (i + .5) * Math.PI / 4;
      c.save();
      c.translate(119 * Math.cos(a), 17 * Math.sin(a));
      oval(y - 42, 5, 1.9, '#1a2029', '#cad3e489');
      oval(y - 43, 3.5, 1, '#515d70');
      c.restore();
    }
    glow(cx, y - 41, 88, 14, '#000b');
    disk(y - 52, 43, 8, 10, graphite, ['#8895a2', '#182433']);
    disk(y - 57, 34, 6, 6, chrome, ['#ced5e0', '#565e6b']);
    const shaft = ['#2d3746', '#aab9ca', '#edf2fc', '#9aaec5', '#515f6f', '#2d3849', '#1d2531', '#364556', '#9faebd', '#263443'];
    band(handle + 11, 21, 4, y - handle - 67, shaft);
    band(y - 60, 21, 4, 2, '#050b16a8');
    disk(handle + 8, 32, 6, 9, chrome, ['#a6acba', '#394555']);
    disk(handle - 1, 63, 11, 14, graphite, ['#909ca9', '#434e60', '#2a313d']);
    band(handle + 9, 63, 11, 2, chrome);
    for (let i = -61; i < 62; i += 3) {
      c.fillStyle = '#bac7e040';
      c.fillRect(cx + i, handle + 11 * Math.sqrt(1 - (i / 63) ** 2), 1, 7);
    }
    oval(handle - 2, 57, 9, null, '#adb9cc75');
    oval(handle - 2, 54, 8.5, '#2b3341');
    for (let dy = -3; dy <= 3; dy += 3) {
      c.fillStyle = '#aab4c1';
      c.fillRect(cx - 14, handle + dy - 2, 28, 1);
    }
  }

  function frontGlass() {
    band(78, 155, 25, 284, ['#d7eeff45', '#acd8ff13', '#88caff04', '#91cafe00', '#83bcff05', '#97ceff15', '#bfd6ff44']);
    for (const side of [-1, 1]) {
      c.save();
      c.translate(cx, 0);
      c.scale(side, 1);
      const highlight = (x, w, offset, stops) => {
        c.fillStyle = gradient(0, 80, 0, 372, stops);
        c.fillRect(x, 78 + offset, w, 284);
      };
      highlight(154, 1.4, 0, ['#b4cadf9c', '#cee7ffcf', '#92aecfde', '#cee6ff8c']);
      highlight(147, 2, 6, ['#e6efff4a', '#aec8db61', '#cbe6ff8a', '#d3e2ff47']);
      highlight(139, 5, 10, ['#e4f8ff05', '#e8faff40', '#e8faff1f', '#e2f4ff0a']);
      highlight(137, 1.5, 11, ['#eefaff40', '#e8faff50', '#e8faff53', '#e2f4ff0a']);
      highlight(114, 9, 15, ['#e4f8ff00', '#e8faff10', '#e8faff07', '#e2f4ff00']);
      c.restore();
    }
    band(78, 155, 25, 2, '#d6eeff65');
    band(80, 155, 25, 3, '#92b7e724');
    for (let i = 1; i <= 34; i++) {
      const major = i % 5 === 0;
      c.fillStyle = major ? '#e1efffb8' : '#d1e1f883';
      c.fillRect(228, bottom - i * pitch / 5 + 12, major ? 15 : 7, 1.2);
    }
  }

  function pointer(x, y, x2, y2, end, color) {
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x2, y2);
    c.lineTo(end, y2);
    c.lineWidth = 1;
    c.strokeStyle = color + 'b0';
    c.stroke();
    c.beginPath();
    c.arc(x, y, 3.5, 0, Math.PI * 2);
    c.fillStyle = color;
    c.fill();
  }

  function layers(y, cold, power) {
    const handle = Math.max(18, y - 131);
    const gasY = (y + bottom) / 2 + 11;
    const short = host.clientWidth < 500;
    plate.style.color = cold ? '#78caff' : '';
    plate.textContent = power < .1 ? 'Heat plate' : cold ? 'Heat out' : 'Heat in';
    c = back.getContext('2d');
    c.clearRect(0, 0, width, height);
    base(cold, power);
    rearGlass(y, cold, power);
    c = front.getContext('2d');
    c.clearRect(0, 0, width, height);
    pistonHead(y, handle);
    frontGlass();
    const gripY = Math.max(102, y - 49);
    pointer(483, y - 19, 531, gripY, short ? 548 : 561, '#bb9aff');
    pointer(260, gasY, 186, gasY - 31, 149, '#5cdbfa');
    pointer(508, 390, 533, 375, short ? 549 : 561, cold ? '#78caff' : '#ff9149');
    grip.style.top = gripY / height * 100 + '%';
    gas.style.top = (gasY - 31) / height * 100 + '%';
    piston.style.top = (handle - 15) / height * 100 + '%';
    piston.style.height = (y + 42 - handle) / height * 100 + '%';
  }

  // Motion is illustrative. Mean square speed scales with absolute temperature.
  const particles = Array.from({ length: 66 }, (_, i) => {
    const angle = Math.random() * Math.PI * 2;
    const speed = 26 + 55 * Math.random();
    return {
      x: 231 + (i % 10 + Math.random() * .8) * 26,
      level: (Math.floor(i / 10) + .1 + Math.random() * .8) / 7,
      dx: speed * Math.cos(angle), dh: speed * Math.sin(angle),
      z: Math.random()
    };
  }).sort((a, b) => a.z - b.z);
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 96;
  c = sprite.getContext('2d');
  glow(48, 48, 48, 48, '#27ccff9c');
  const shine = c.createRadialGradient(43, 42, 1, 48, 48, 16);
  ['#efffff', '#91f0ff', '#3dd4ff', '#049fef', '#09608c'].forEach((v, i) => shine.addColorStop(i / 4, v));
  c.fillStyle = shine;
  c.beginPath();
  c.arc(48, 48, 16, 0, 2 * Math.PI);
  c.fill();

  // Positive Q enters from below. Positive W leaves through the piston.
  function flow(x, y, direction, color) {
    if (!direction) return;
    ctx.save();
    ctx.translate(x, y - 6 * direction);
    ctx.scale(1, Math.sign(direction));
    ctx.globalAlpha = Math.abs(direction);
    ctx.lineCap = ctx.lineJoin = 'round';
    ctx.lineWidth = 3;
    ctx.strokeStyle = ctx.shadowColor = color;
    ctx.shadowBlur = 6 * scale;
    ctx.beginPath();
    ctx.moveTo(0, 11);
    ctx.lineTo(0, -11);
    ctx.moveTo(-6, -5);
    ctx.lineTo(0, -11);
    ctx.lineTo(6, -5);
    ctx.stroke();
    ctx.restore();
  }

  let lastState, lastLift;
  function draw(state, dt, pulse, lift) {
    const y = bottom - state.volume * pitch;
    const key = [y, Math.round(pulse * 10)].join('/');
    if (!dt && state === lastState && key === cacheKey && lift === lastLift) return;
    lastLift = lift;
    lastState = state;
    if (cacheKey !== key) {
      layers(y, pulse < 0, Math.abs(pulse));
      cacheKey = key;
    }
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(back, 0, 0, width, height);
    const speed = Math.sqrt(state.energy / FirstLaw.start.energy);
    for (const p of particles) {
      const r = 3.5 + p.z * 2.4;
      p.x += p.dx * dt * speed;
      // Keep the sample spread throughout the gas as the piston moves,
      // including when the learner steps through a paused experiment.
      const travel = bottom - y - 2 * r - 15;
      p.level += p.dh * dt * speed / travel;
      const edge = 139 - r;
      if (Math.abs(p.x - cx) > edge) {
        p.dx = -Math.sign(p.x - cx) * Math.abs(p.dx);
        p.x = cx + Math.sign(p.x - cx) * edge;
      }
      if (p.level < 0 || p.level > 1) {
        p.dh = (p.level < 0 ? 1 : -1) * Math.abs(p.dh);
        p.level = Math.max(0, Math.min(1, p.level));
      }
      const depth = Math.sqrt(1 - ((p.x - cx) / 150) ** 2);
      const py = bottom - r - 1 - p.level * travel + (p.z * 16 - 6 + 13 * p.level) * depth;
      ctx.globalAlpha = .66 + .34 * p.z;
      const dx = p.dx * speed * .24, dy = -p.dh * speed * .24;
      const streak = ctx.createLinearGradient(p.x, py, p.x - dx, py - dy);
      streak.addColorStop(0, '#3ddcff9e');
      streak.addColorStop(1, '#28bbff00');
      ctx.strokeStyle = streak;
      ctx.lineWidth = r * .9;
      ctx.beginPath();
      ctx.moveTo(p.x, py);
      ctx.lineTo(p.x - dx, py - dy);
      ctx.stroke();
      ctx.drawImage(sprite, p.x - 3 * r, py - 3 * r, 6 * r, 6 * r);
    }
    ctx.globalAlpha = 1;
    ctx.drawImage(front, 0, 0, width, height);
    for (const dx of [-72, 0, 72]) flow(cx + dx, bottom - 5, pulse, pulse > 0 ? '#ffad55' : '#68beff');
    for (const dx of [-92, 92]) flow(cx + dx, y - 82, lift, '#cbadff');
  }
  return { draw, litersPerPixel: () => height / (pitch * canvas.clientHeight) };
}
