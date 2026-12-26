'use strict';
// Exercise the unmodified WebGL bridge and simulation, then replace only
// the glyph atlas. A close view of the dust must be pixel-for-pixel stable.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { launch, surfaceSave } = require('./release.cjs');

async function optics({ capture, point }) {
    const proto = WebGL2RenderingContext.prototype;
    const upload = proto.texImage2D;
    let atlas, ink;
    proto.texImage2D = function (...args) {
        if (args[2] === this.R8 && args[3] === 1024 && args[4] === 1024) {
            atlas = this.getParameter(this.TEXTURE_BINDING_2D);
            const offset = args[9] || 0;
            ink = args[8].slice(offset, offset + 1024 * 1024);
        }
        return upload.apply(this, args);
    };
    const { canvas, game, gl, state } = await window.shiftEngineForTests();
    proto.texImage2D = upload;
    if (!atlas) throw Error('Missing glyph atlas');
    const w = (canvas.width = 960),
        h = (canvas.height = 540);
    const frames = {},
        result = {};
    function tick(steps, x = 0, z = 0, turn = 0, pitch = 0, flags = 0, slot = 0) {
        for (let i = 0; i < steps; ++i) {
            game.input(x, z, turn / steps / 0.00235, -pitch / steps / 0.00235, 0, 0, flags, slot, 0);
            game.step(1 / 60);
        }
        state.update();
    }
    function render(preset, noise, name) {
        game.config(preset, 3, 1, 68, 0.55, noise, false);
        game.draw(w, h, 0);
        if (capture && name) frames[name] = canvas.toDataURL('image/jpeg', 0.958).split(',')[1];
        const a = new Uint8Array(w * h * 4);
        gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, a);
        if (gl.getError() || gl.isContextLost()) throw Error('Failed to draw ' + name);
        return a;
    }
    function compare(a, b, [x, y, w0, h0]) {
        let v = 0;
        for (let j = y; j < y + h0; j++)
            for (let i = x; i < x + w0; i++) {
                const k = (j * w + i) * 4;
                v += Math.abs(a[k + 1] - b[k + 1]);
            }
        return v / (w0 * h0);
    }
    function look(yaw, pitch) {
        tick(1, 0, 0, yaw - state.yaw, pitch - state.pitch);
        tick(45);
    }
    game.config(1, 3, 1, 68, 0.55, 0, false);
    game.start(false);
    tick(49, 0, 1);
    tick(30);
    look(Math.PI / 2, -0.07);
    const first = render(1, 0, 'port');
    tick(22, -1);
    tick(40);
    const second = render(1, 0, 'port-moved');
    result.parallax = compare(first, second, [315, 215, 330, 123]);
    look(0, -0.045);
    const sign = render(1, 0, 'corridor');
    result.signal = [];
    for (let preset = 0; preset < 3; ++preset) {
        tick(4);
        const x = render(preset, 1.05, 'signal-' + preset);
        tick(5);
        const y = render(preset, 1.05);
        result.signal.push(compare(x, y, [140, 140, 680, 290]));
    }
    look(0, -1.24);
    const dust = [0, 1, 2].map((i) => render(i, 0, 'dust-' + i));
    function typeface(data = new Uint8Array(1024 * 1024)) {
        gl.activeTexture(gl.TEXTURE12);
        gl.bindTexture(gl.TEXTURE_2D, atlas);
        gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, 1024, 1024, gl.RED, gl.UNSIGNED_BYTE, data);
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.activeTexture(gl.TEXTURE0);
    }
    typeface();
    result.dust = dust.map((a, i) => compare(a, render(i, 0, 'no-type-' + i), [240, 165, 480, 210]));
    look(0, -0.045);
    result.labels = compare(sign, render(1, 0, 'no-signs'), [0, 0, 960, 540]);
    typeface(ink);
    // Compare the tube itself, within the hood and away from the pack
    // LEDs. Viewing a different wall changes the image under the graticule.
    game.start(false);
    tick(1, 0, 0, 0, 0, 0, 4);
    tick(40, 0, 0, 0, 0, 4);
    const tube = [395, 211, 170, 118];
    const ahead = render(1, 0, 'tube-ahead');
    tick(5, 0, 0, 0.84, 0.26, 4);
    tick(30, 0, 0, 0, 0, 4);
    const side = render(1, 0, 'tube-side');
    const black = new Uint8Array(ahead.length);
    result.pan = compare(ahead, side, tube);
    result.live = compare(side, black, tube);
    for (let i = 0; i < 4; ++i) {
        tick(1, 0, 0, 0, 0, 6);
        tick(35, 0, 0, 0, 0, 4);
    }
    if (state.charge) throw Error('Instrument still has power');
    result.dark = compare(render(1, 0, 'tube-empty'), black, tube);
    new Uint8Array(game.memory.buffer, game.checkpointBuffer(), point.length).set(point);
    game.upgradePoint();
    game.start(true, 55);
    tick(20);
    if (!state.outside) throw Error('No exterior for regolith test');
    look(Math.PI - 0.13, -1.22);
    const regolith = [0, 1, 2].map((i) => render(i, 0, 'regolith-' + i));
    typeface();
    result.regolith = regolith.map((a, i) => compare(a, render(i, 0), [240, 165, 480, 210]));
    typeface(ink);
    function station(x, z, bearing, name, sky = false) {
        const bytes = new Uint8Array(game.memory.buffer, game.checkpointBuffer(), point.length);
        bytes.set(point);
        // Both routes reach the range. Only the equipment in the end
        // module differs between these two legitimate completed shifts.
        if (sky) bytes[1] ^= (1 << 3) | (1 << 4);
        game.upgradePoint();
        game.start(true, 55);
        const journey = new Float32Array(game.memory.buffer, game.journey(), 17);
        journey.set([x, z, bearing], 8);
        game.resumeJourney();
        tick(24);
        if (Math.hypot(state.x - x, state.z - z) > 0.1) throw Error('No footing for ' + name);
        look(bearing, 0);
        return render(1, 0, name);
    }
    station(6, 3.224, -Math.PI / 2, 'exterior-dock');
    station(6, 19.14, -Math.PI / 2, 'exterior-operations');
    const beds = station(0, 34.7, Math.PI, 'exterior-plant');
    const stars = station(0, 34.7, Math.PI, 'exterior-observatory', true);
    result.interior = compare(beds, stars, [120, 165, 720, 210]);
    // Compare the same dock, lighting, time and camera twice. Only the
    // parked rover's saved transform changes outside the east window.
    const inside = Uint8Array.from(point);
    inside[3] &= ~4; // Back through the airlock after landing.
    new Uint8Array(game.memory.buffer, game.checkpointBuffer(), inside.length).set(inside);
    game.upgradePoint();
    game.start(true, 55);
    tick(49, 0, 1);
    tick(30);
    look(Math.PI / 2, -0.07);
    if (state.outside || !state.rangeOpen) throw Error('No dock view after landing');
    const empty = render(1, 0, 'port-before-parking');
    const parked = new Float32Array(game.memory.buffer, game.journey(), 17);
    parked.set([6, 3.1, 0, 80, 1]);
    game.resumeJourney();
    state.update();
    if (Math.abs(state.roverX - 6) > 0.01) throw Error('Parking spot obstructed');
    const pip = render(1, 0, 'port-after-parking');
    result.parked = compare(empty, pip, [350, 180, 260, 134]);
    result.bulkhead = compare(empty, pip, [20, 135, 165, 270]);
    return { result, frames };
}
(async () => {
    const browser = await launch();
    try {
        const page = await browser.newPage();
        const dir = path.resolve(__dirname, '../../build');
        await page.route('http://localhost/optics', (r) =>
            r.fulfill({ path: path.join(dir, 'test.html'), contentType: 'text/html' })
        );
        await page.goto('http://localhost/optics');
        const { result, frames } = await page.evaluate(optics, {
            capture: process.argv.includes('--capture'),
            point: surfaceSave('Surface').point,
        });
        for (const [key, jpeg] of Object.entries(frames))
            fs.writeFileSync(path.join(dir, key + '.jpg'), Buffer.from(jpeg, 'base64'));
        console.log('Optics', result);
        assert.ok(result.labels > 0.15, 'Blank atlas did not affect printed legends');
        assert.deepEqual(result.dust, [0, 0, 0]);
        assert.deepEqual(result.regolith, [0, 0, 0]);
        assert.ok(result.parallax > 5, 'View through port is stationary');
        assert.ok(result.parked > 5, 'Moving the rover did not change the dock view');
        assert.equal(result.bulkhead, 0, 'Exterior rendering leaked through the solid hull');
        assert.ok(result.interior > 1, 'Rear glass hides the actual commissioned equipment');
        assert.ok(result.pan > 8, 'Rear camera image does not follow aim');
        assert.ok(result.live > 18 && result.dark < result.live * 0.25, 'Rear tube power mismatch');
        assert.ok(
            result.signal.every((x) => x > 17),
            'Signal loss too weak'
        );
    } finally {
        await browser.close();
    }
})().catch((e) => {
    console.error(e);
    process.exitCode = 1;
});
