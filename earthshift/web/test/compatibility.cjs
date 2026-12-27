// Restrict browser capabilities while running the unmodified single file.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { launch, releasePage, play, panel, press, frames, advance } = require('./release.cjs');

async function initialization(browser, shader) {
    const { page, open, close } = await releasePage(browser, 'Dock');
    await page.addInitScript((shader) => {
        if (!shader) {
            const get = HTMLCanvasElement.prototype.getContext;
            HTMLCanvasElement.prototype.getContext = function (name, ...args) {
                return name === 'webgl2' ? null : get.call(this, name, ...args);
            };
            return;
        }
        const gl = WebGL2RenderingContext.prototype;
        const send = gl.shaderSource;
        gl.shaderSource = function (id, source) {
            gl.shaderSource = send;
            send.call(this, id, source + '\n#error EARTHSHIFT_TEST\n');
        };
    }, shader);
    const expected = shader ? /EARTHSHIFT_TEST/ : /hardware acceleration/;
    await assert.rejects(open, expected);
    assert.ok(await page.locator('#failure pre').isVisible());
    await close(expected);
}

async function restricted(browser) {
    const { page, open, close } = await releasePage(browser, 'Dock');
    await page.addInitScript(() => {
        Object.defineProperty(window, 'localStorage', {
            get() {
                throw Error('Storage disabled');
            },
        });
        Object.defineProperty(navigator, 'getGamepads', {
            value() {
                throw Error('Controller input unavailable');
            },
        });
        const gl = WebGL2RenderingContext.prototype;
        const extension = gl.getExtension;
        gl.getExtension = function (name) {
            return name === 'KHR_parallel_shader_compile' ? null : extension.call(this, name);
        };
        // Confirm the scheduled PCM path actually plays non-silent buffers.
        Object.defineProperty(window, 'AudioWorkletNode', { value: undefined });
        const node = AudioBufferSourceNode.prototype;
        const start = node.start;
        window.chunks = 0;
        node.start = function (...args) {
            const b = this.buffer;
            if (b?.length === 1024 && b.numberOfChannels === 2 && b.getChannelData(0).some(Boolean))
                window.chunks++;
            return start.apply(this, args);
        };
    });
    await open();
    await play(page);
    await page.waitForFunction(() => window.chunks > 3);
    await press(page, 'k');
    await panel(page, 'RAM ONLY');
    await press(page, 'ArrowDown', 'ArrowDown', 'Enter');
    await panel(page, 'Selected Export shift');
    const [download] = await Promise.all([page.waitForEvent('download'), press(page, 'Enter')]);
    const backup = JSON.parse(fs.readFileSync(await download.path(), 'utf8'));
    assert.equal(backup.shift.point.length, 52);
    assert.equal(backup.shift.point[44], 4);
    await close();
}

// Inspect only public browser events and actual GL calls. A live viewfinder
// copy and the same camera position after recovery prove the transient suit
// was preserved, even though the checkpoint only stores the aisle number.
async function interrupt(browser) {
    const { page, open, close, saved } = await releasePage(browser, 'Dock', {
        hasTouch: true,
        viewport: { width: 960, height: 540 },
    });
    await page.addInitScript(() => {
        window.observer = { copies: 0, restores: 0, boots: 0 };
        const proto = WebGL2RenderingContext.prototype;
        const copy = proto.copyTexSubImage2D;
        proto.copyTexSubImage2D = function (...args) {
            window.observer.copies++;
            return copy.apply(this, args);
        };
        const name = proto.getUniformLocation,
            vec = proto.uniform3f,
            eyes = new WeakSet();
        proto.getUniformLocation = function (p, n) {
            const result = name.call(this, p, n);
            if (result && n === 'eye') eyes.add(result);
            return result;
        };
        proto.uniform3f = function (id, x, y, z) {
            if (eyes.has(id)) window.observer.eye = [x, y, z];
            return vec.call(this, id, x, y, z);
        };
        window.addEventListener('load', () => window.observer.boots++);
        localStorage.setItem('earthshift.relay09.prefs.v1', JSON.stringify({ bob: 0 }));
    });
    await open();
    await play(page);
    await press(page, '4');
    await page.keyboard.down('w');
    await page.waitForFunction(() => observer.copies > 1 && observer.eye[2] > 1.9);
    await page.keyboard.up('w');
    // A real sighted shot. The interrupted view must keep both the
    // transient camera position and the charge spent since startup.
    await page.keyboard.down('z');
    await advance(page, 0.52);
    await press(page, 'e');
    await advance(page, 0.32);
    await page.keyboard.up('z');
    await page.evaluate(async () => {
        if (document.pointerLockElement) document.exitPointerLock();
        document.dispatchEvent(new Event('pointerlockchange'));
        window.dispatchEvent(new Event('blur'));
    });
    await frames(page);
    await play(page, false);
    await page.evaluate(() => window.dispatchEvent(new Event('focus')));
    await page.setViewportSize({ width: 520, height: 740 });
    await page.evaluate(() => {
        const view = document.getElementById('view');
        view.dispatchEvent(new PointerEvent('pointerdown', { pointerType: 'touch' }));
        view.dispatchEvent(new PointerEvent('pointerup', { pointerType: 'touch' }));
    });
    await frames(page, 3);
    await play(page, false);
    await page.setViewportSize({ width: 960, height: 540 });
    await frames(page, 3);
    const original = await page.evaluate(() => {
        const canvas = document.getElementById('view');
        canvas.addEventListener('webglcontextlost', () => (observer.lost = true));
        canvas.addEventListener('webglcontextrestored', () => observer.restores++);
        window.interruption = canvas.getContext('webgl2').getExtension('WEBGL_lose_context');
        observer.guard = 'same document';
        observer.before = observer.copies;
        interruption.loseContext();
        return observer.eye;
    });
    await page.waitForFunction(() => observer.lost);
    const slot = await saved();
    assert.equal(slot.point.length, 52);
    assert.equal(slot.point[44], 3);
    await play(page, false);
    await page.evaluate(() => interruption.restoreContext());
    await page.waitForFunction(() => observer.restores && observer.copies >= observer.before + 2);
    const restored = await page.evaluate(() => window.observer);
    assert.equal(restored.guard, 'same document');
    assert.equal(restored.boots, 1);
    assert.ok(Math.abs(original[2] - restored.eye[2]) < 0.025, 'camera moved during WebGL restore');
    assert.deepEqual((await saved()).point, slot.point);
    await play(page, false);
    await press(page, 'k');
    await panel(page, 'Selected Resume');
    assert.equal((await saved()).point[44], 3, 'GPU recovery changed the remaining charge');
    await play(page);
    await close();
}

(async () => {
    const browser = await launch();
    try {
        await initialization(browser, false);
        await initialization(browser, true);
        console.log('WebGL 2 setup and shader error diagnostics passed.');
        await restricted(browser);
        console.log('No storage, gamepad, worklet or parallel-link extension. Backup and stereo PCM passed.');
        await interrupt(browser);
        console.log('Focus, lock loss, touch, resize and in-place GPU recovery passed.');
    } finally {
        await browser.close();
    }
})().catch((e) => {
    console.error(e);
    process.exitCode = 1;
});
