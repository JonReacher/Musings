// A fixed color scale makes two samples at the same temperature look alike,
// even when the starting temperatures have been swapped.
function temperatureColor(kelvin) {
  const stops = [[70, 192, 255], [196, 206, 255], [255, 133, 54]];
  const side = kelvin < 400 ? 0 : 1;
  const fraction = Math.max(0, Math.min(1, (kelvin - 200) / 200 - side));
  const parts = stops[side].map((value, i) => Math.round(value + fraction * (stops[side + 1][i] - value)));
  return '#' + parts.map(v => v.toString(16).padStart(2, '0')).join('');
}

function makeChambers(canvas) {
  const width = 720, height = 460;
  const ctx = canvas.getContext('2d');
  const back = document.createElement('canvas');
  const front = document.createElement('canvas');
  let c, scale, lastColors, lastFrame;
  const { chrome, graphite, gradient, oval, band, disk, glow } = vesselTools(0, () => c);

  function resize() {
    scale = Math.max(1, Math.min(3, Math.ceil(canvas.clientWidth * devicePixelRatio / width)));
    for (const layer of [canvas, back, front]) {
      layer.width = width * scale;
      layer.height = height * scale;
      layer.getContext('2d').scale(scale, scale);
    }
    lastColors = lastFrame = '';
  }
  new ResizeObserver(resize).observe(canvas);
  resize();

  function illuminatedBand(y, r, color) {
    c.save();
    c.shadowColor = color;
    c.shadowBlur = scale * 8;
    band(y, r, 21, 4, color);
    band(y + 1, r, 21, 1, '#ffffffa0');
    c.restore();
  }

  function vessel(x, color) {
    c = back.getContext('2d');
    c.save();
    c.translate(x, 0);
    glow(0, 231, 206, 207, color + '47');
    glow(0, 376, 185, 26, '#000e');
    glow(0, 380, 141, 21, color + '38');
    disk(352, 118, 21, 15, graphite, ['#657183', '#151822']);
    band(361, 118, 21, 2, chrome);
    illuminatedBand(349, 113, color);
    disk(338, 119, 21, 11, chrome, ['#576777', '#111721', '#455263']);
    // Indirect light on the metal floor and through the back of the glass.
    oval(337, 105, 18, '#12171e', color + 'b0', 1.5);
    glow(0, 339, 110, 22, color + '87');
    band(109, 108, 20, 226, gradient(0, 110, 0, 353, ['#090e18', '#151a23', '#111720', '#0b101a88']));
    band(109, 108, 20, 226, [color + '38', color + '0e', color + '23', color + '0e', color + '38']);
    glow(0, 232, 103, 135, color + '26');
    glow(0, 339, 121, 42, color + '46');
    c.restore();

    c = front.getContext('2d');
    c.save();
    c.translate(x, 0);
    // Beveled glass, seams and reflection strips.
    band(109, 108, 20, 226, ['#cfedff3d', '#aac7ef0d', '#fcffff00', '#c8ddff02', '#d7eeff29']);
    for (const side of [-1, 1]) {
      c.save();
      c.scale(side, 1);
      for (const [dx, dy, w, opacity] of [[107, 1, 1.6, .9], [102, 7, 1.5, .42], [97, 9, 3, .22], [88, 12, 6, .18], [86, 12, 1, .31]]) {
        c.globalAlpha = opacity;
        c.fillStyle = gradient(0, 110, 0, 350, ['#b5d5ed7a', '#ecfaff', '#bbdbf4ab', '#cbeeff']);
        c.fillRect(dx, 109 + dy, w, 226);
      }
      c.restore();
    }
    band(330, 108, 20, 1.3, '#f2fbff55');
    band(334, 108, 20, 2.4, '#ecf6ff77');
    // The lids are fixed. The gases exchange energy through the center contact.
    disk(109, 112, 21, 8, graphite, ['#4a5361', '#212937']);
    band(114, 112, 21, 1, chrome);
    illuminatedBand(104, 112, color);
    disk(87, 118, 21, 17, chrome, ['#454d5c', '#adbacc', '#515c6a', '#222733']);
    band(98, 118, 21, 2, '#080d19d0');
    oval(87, 110, 19, null, '#313b47');
    oval(87, 105, 18, null, '#f5ffff70');
    for (let i = 0; i < 10; i++) {
      c.save();
      const angle = i * Math.PI / 5;
      c.translate(96 * Math.cos(angle), 16 * Math.sin(angle));
      oval(87, 4.2, 1.8, '#202834', '#b8c9d9');
      oval(86, 3.4, 1, '#596574');
      c.restore();
    }
    disk(83, 65, 11, 5, graphite, ['#161d28', '#495463', '#272f3a']);
    oval(83, 57, 9.6, null, '#8793a1');
    c.restore();
  }

  function bridge() {
    c = back.getContext('2d');
    c.save();
    c.translate(360, 225);
    const steel = (x, width, r) => {
      c.fillStyle = gradient(0, -r, 0, r, ['#374250', '#cad8e6', '#788799', '#323a46', '#10141f', '#637183']);
      c.fillRect(x, -r, width, 2 * r);
      c.strokeStyle = '#0b111dbc';
      c.lineWidth = 1;
      c.strokeRect(x, -r, width, 2 * r);
    };
    steel(-91, 182, 20);
    c.fillStyle = '#0a101b';
    c.fillRect(-76, -13, 152, 26);
    for (const side of [-1, 1]) {
      c.save();
      c.scale(side, 1);
      steel(50, 29, 23);
      for (let j = 0; j < 3; j++) steel(49 + j * 5, 4, 25);
      steel(66, 10, 32);
      steel(76, 10, 38);
      c.restore();
    }
    c.restore();
  }

  function flow(direction, phase, connected) {
    c = ctx;
    c.save();
    c.translate(360, 225);
    c.scale(direction || 1, 1);
    if (!connected) {
      // A visible insulating break in the link.
      c.fillStyle = '#202836';
      c.fillRect(-12, -24, 24, 48);
      c.strokeStyle = '#96a1af';
      c.lineWidth = 1.5;
      c.strokeRect(-12, -24, 24, 48);
      for (let i = -13; i < 20; i += 8) {
        c.beginPath();
        c.moveTo(-8, i + 2);
        c.lineTo(8, i - 6);
        c.stroke();
      }
    } else if (direction) {
      glow(0, 0, 65, 18, '#ffab655f');
      c.lineCap = c.lineJoin = 'round';
      c.strokeStyle = '#ffb169';
      c.lineWidth = 3;
      for (let i = 0; i < 5; i++) {
        const x = ((i + phase) % 5) * 18 - 45;
        c.globalAlpha = 1 - Math.abs(x) / 54;
        c.beginPath();
        c.moveTo(x - 3, -6);
        c.lineTo(x + 3, 0);
        c.lineTo(x - 3, 6);
        c.stroke();
      }
    } else {
      c.fillStyle = '#5adcb1';
      c.fillRect(-9, -5, 18, 3);
      c.fillRect(-9, 2, 18, 3);
    }
    c.restore();
  }

  function sample() {
    return Array.from({ length: 50 }, (_, i) => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 44 + 30 * Math.random();
      return {
        x: -90 + (i % 7 + Math.random() * .65) * 26,
        y: 149 + (Math.floor(i / 7) + Math.random() * .8) * 23,
        vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
        r: 3.4 + 2.2 * Math.random()
      };
    });
  }
  const left = sample(), right = sample();

  function particles(group, x, temperature, color, dt) {
    c = ctx;
    c.save();
    c.translate(x, 0);
    const speed = Math.sqrt(temperature / 350);
    c.lineCap = 'round';
    for (const p of group) {
      p.x += p.vx * speed * dt;
      p.y += p.vy * speed * dt;
      if (Math.abs(p.x) > 97) p.vx = -Math.sign(p.x) * Math.abs(p.vx);
      if (p.y > 341 || p.y < 144) p.vy = (p.y > 341 ? -1 : 1) * Math.abs(p.vy);
      const dx = p.x - p.vx * speed * .21, dy = p.y - p.vy * speed * .21;
      c.strokeStyle = gradient(p.x, p.y, dx, dy, [color + 'be', color + '00']);
      c.lineWidth = p.r * .83;
      c.beginPath();
      c.moveTo(p.x, p.y);
      c.lineTo(dx, dy);
      c.stroke();
      glow(p.x, p.y, p.r * 3, p.r * 3, color + 'bd');
      const ball = c.createRadialGradient(p.x - 1, p.y - 1.5, .1, p.x, p.y, p.r);
      ball.addColorStop(0, '#fff');
      ball.addColorStop(.7, color);
      ball.addColorStop(1, color + '8c');
      c.fillStyle = ball;
      c.beginPath();
      c.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      c.fill();
    }
    c.restore();
  }

  let phase = 0;
  return function draw(state, connected, dt) {
    const frame = [state.a, state.b, connected].join('/');
    if (lastFrame === frame && !dt) return;
    lastFrame = frame;
    const a = temperatureColor(Math.round(state.a)), b = temperatureColor(Math.round(state.b));
    if (lastColors !== a + b) {
      back.getContext('2d').clearRect(0, 0, width, height);
      front.getContext('2d').clearRect(0, 0, width, height);
      bridge();
      vessel(175, a);
      vessel(545, b);
      lastColors = a + b;
    }
    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(back, 0, 0, width, height);
    particles(left, 175, state.a, a, dt);
    particles(right, 545, state.b, b, dt);
    ctx.drawImage(front, 0, 0, width, height);
    if (connected) phase += dt * (2 + Math.abs(state.a - state.b) / 55);
    flow(Math.sign(state.a - state.b), phase, connected);
  };
}
