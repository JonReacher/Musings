// Elliptical glass and metal parts shared by the two thermodynamics scenes.
// The active drawing context can switch between the layers of a vessel.
function vesselTools(cx, context) {
  const chrome = ['#465669', '#d1dde9', '#8194a8', '#495665', '#252d3a', '#141822', '#27303d', '#546271', '#ced9e3', '#4b5968'];
  const graphite = ['#131822', '#495363', '#363d4a', '#232934', '#151821', '#10131a', '#181e29', '#313845', '#484e57', '#13171f'];
  const edge = ['#647588', '#e1ebf5', '#8290a0', '#ccd8e4', '#8f9caf', '#536071', '#748193', '#9eaebf', '#f0f5ff', '#5e728b'];

  function gradient(x1, y1, x2, y2, colors) {
    const c = context();
    const g = c.createLinearGradient(x1, y1, x2, y2);
    colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color));
    return g;
  }
  function oval(y, r, depth, color, stroke, line = 1) {
    const c = context();
    c.beginPath();
    c.ellipse(cx, y, r, depth, 0, 0, 2 * Math.PI);
    if (color) { c.fillStyle = color; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = line; c.stroke(); }
  }
  function glow(x, y, w, h, color) {
    const c = context();
    c.save();
    c.translate(x, y);
    c.scale(w, h);
    const light = c.createRadialGradient(0, 0, 0, 0, 0, 1);
    light.addColorStop(0, color);
    light.addColorStop(1, 'transparent');
    c.fillStyle = light;
    c.fillRect(-1, -1, 2, 2);
    c.restore();
  }
  function band(y, r, depth, h, surface) {
    const c = context();
    c.beginPath();
    c.ellipse(cx, y, r, depth, 0, 0, Math.PI);
    c.lineTo(cx - r, y + h);
    c.ellipse(cx, y + h, r, depth, 0, Math.PI, 0, true);
    c.closePath();
    c.fillStyle = Array.isArray(surface) ? gradient(cx - r, 0, cx + r, 0, surface) : surface;
    c.fill();
  }
  function disk(y, r, depth, h, surface, top) {
    oval(y + h, r, depth, '#07090e');
    band(y, r, depth, h, surface);
    oval(y, r, depth, gradient(0, y - depth, 0, y + depth, top), '#aebeca80');
    band(y, r, depth, 1.2, edge);
    band(y + h - 2, r, depth, 1.5, '#07090e90');
  }

  return { chrome, graphite, edge, gradient, oval, band, disk, glow };
}
