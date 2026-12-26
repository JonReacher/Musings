// The released single file has no test hooks. Exercise it through the
// actual terminal, keyboard, mouse and standard pad. Inspect browser
// downloads and saves, never the live station's memory.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { launch, releasePage, play, panel, press, frames, advance, key } = require('./release.cjs');

async function exercise(browser) {
    const { page, open, close, saved } = await releasePage(browser, 'Dock');
    // Keep picker interception enabled throughout. Registering only on the
    // same tick as a keyboard press can miss Chromium's native dialog.
    page.on('filechooser', () => {});
    const prefs = () => page.evaluate(() => JSON.parse(localStorage.getItem('earthshift.relay09.prefs.v1')));
    const title = () => panel(page, 'Selected Begin shift');
    const pin = () => page.evaluate(() => JSON.parse(localStorage.getItem('earthshift.relay09.locker.v1')));
    const keys = (...args) => press(page, ...args);
    const drag = async (x, y, u, v) => {
        await page.mouse.move(x, y);
        await page.mouse.down();
        await page.mouse.move(u, v);
        await page.mouse.up();
        await frames(page);
    };
    await page.addInitScript(() => {
        if (!localStorage.getItem('earthshift.relay09.prefs.v1'))
            localStorage.setItem(
                'earthshift.relay09.prefs.v1',
                JSON.stringify({ interference: 0.34, voice: 1, touch: true, guide: true })
            );
        const post = MessagePort.prototype.postMessage;
        window.mixPacket = 0;
        MessagePort.prototype.postMessage = function (data, ...args) {
            if (data instanceof Uint32Array)
                window.mixPacket = Math.max(window.mixPacket, data.buffer.byteLength);
            return post.call(this, data, ...args);
        };
        window.bufferSources = 0;
        const start = AudioBufferSourceNode.prototype.start;
        AudioBufferSourceNode.prototype.start = function (...args) {
            if (this.buffer?.duration > 1) window.bufferSources++;
            return start.apply(this, args);
        };
    });
    await open();
    await title();
    assert.equal(await saved(), null);
    await page.mouse.click(10, 10);
    await title();
    // Use the left edge of the physical terminal, away from the bezel.
    await page.mouse.click(358, 277);
    await panel(page, 'Selected Display');
    await keys('Enter');
    await panel(page, 'VHS / CRT 105%');
    await keys(
        'ArrowRight',
        'ArrowDown',
        'ArrowRight',
        'ArrowDown',
        'ArrowRight',
        'ArrowRight',
        'ArrowDown',
        'ArrowRight'
    );
    await panel(page, 'Selected Field of view 70°');
    await keys('ArrowLeft', 'Escape', 'ArrowDown', 'Enter');
    await panel(page, 'Selected Look speed');
    await keys('ArrowDown', 'ArrowDown', 'ArrowDown', 'Enter');
    await panel(page, 'Drag to look On');
    await keys('Escape', 'ArrowDown', 'ArrowDown', 'Enter');
    await panel(page, 'Selected Master level');
    await keys('ArrowLeft', 'm');
    await panel(page, 'Mute On');
    await keys('m', 'Escape', 'Escape');
    await title();
    const settings = await prefs();
    assert.ok(settings.drag && !settings.mute && settings.fov === 68 && settings.volume < 0.82);
    assert.equal(settings.quality, 0);
    assert.equal(settings.cap, 1);
    assert.equal(settings.pace, 2);
    assert.ok(!('touch' in settings) && !('guide' in settings) && !('voice' in settings));
    console.log('Terminal mouse hit, graphics, audio, input and preferences passed.');

    await page.mouse.click(380, 233);
    await play(page, false);
    const initial = await saved();
    assert.equal(initial.point.length, 52);
    assert.equal(initial.point[44], 4);
    assert.ok(!('seen' in initial));
    await keys('F1', 'h', 'j');
    await play(page, false);
    // No contextual shortcut. Empty hands at the first dust patch
    // must not run a vacuum, even after a second interact press.
    await drag(480, 270, 445, 376);
    await keys('e');
    await advance(page, 1.2);
    await keys('e', 'k');
    await panel(page, 'Selected Resume');
    assert.deepEqual((await saved()).point, initial.point);
    await play(page);
    await keys('q');
    await advance(page, 0.34);
    await keys('Tab');
    await advance(page, 0.5);
    await play(page, false);
    await keys('2');
    await frames(page, 2);
    await keys('Enter');
    await advance(page, 0.64);
    await page.mouse.click(445, 376);
    await page.waitForFunction((k) => JSON.parse(localStorage.getItem(k)).point[0] & 1, key);
    const packet = await page.evaluate(() => window.mixPacket);
    assert.ok(packet > 0 && packet <= 256, 'Incorrect audio packet ' + packet);
    assert.equal(await page.evaluate(() => window.bufferSources), 0, 'unexpected recorded audio');
    assert.equal(await page.locator('#view').getAttribute('aria-label'), 'Earthshift · Lunar Relay 09');
    console.log('Manual tool choice, physical case, cleaning and stereo worklet passed.');

    // A photograph is a new physical print. Typing on its terminal
    // must never toggle M, J, the camera, or the use key.
    await keys('p', '=', '-', 'Enter');
    await panel(page, 'Selected Inscription');
    await keys('Enter');
    await page.keyboard.type('Mare 94 // Just passing through');
    await panel(page, 'Mare 94 // Just passing through_');
    await keys('Enter', 'ArrowDown');
    const [download] = await Promise.all([page.waitForEvent('download'), keys('Enter')]);
    assert.match(download.suggestedFilename(), /^Earthshift-.*Service-dock\.png$/);
    const image = fs.readFileSync(await download.path());
    assert.equal(image.toString('ascii', 1, 4), 'PNG');
    const width = image.readUInt32BE(16),
        height = image.readUInt32BE(20);
    assert.ok(width > 1280 && height > 720 && image.length > 30000);
    await keys('ArrowDown', 'Enter');
    await panel(page, 'Selected Pinned');
    const print = await pin();
    assert.match(print, /^data:image\/jpeg;base64,/);
    assert.equal((await prefs()).mute, false);
    await keys('ArrowDown', 'Enter');
    await play(page, false);
    await keys('p', 'k');
    await panel(page, 'Selected Resume');
    const before = await saved();
    await keys('ArrowDown', 'ArrowDown', 'Enter');
    await panel(page, 'Selected Export shift');
    const [file] = await Promise.all([page.waitForEvent('download'), keys('Enter')]);
    const bytes = fs.readFileSync(await file.path());
    const backup = JSON.parse(bytes);
    assert.deepEqual(backup.shift, before);
    assert.equal(backup.locker, print);
    assert.equal(backup.version, 2);
    console.log('Inscribed photograph, ' + width + '×' + height + ' PNG, locker pin and export passed.');

    async function upload(buffer, name = 'shift.json') {
        const [chooser] = await Promise.all([page.waitForEvent('filechooser'), keys('Enter')]);
        await chooser.setFiles({ name, buffer, mimeType: 'application/octet-stream' });
    }
    await keys('ArrowDown');
    await panel(page, 'Selected Load file');
    // A bogus charge, 1-pulse spare, impossible stage and broken file
    // must all leave the active shift unchanged.
    for (const [i, v] of [
        [44, 5],
        [45, 1],
        [1, 32],
        [51, 0],
    ]) {
        const bad = JSON.parse(bytes);
        bad.shift.point[i] = v;
        await upload(Buffer.from(JSON.stringify(bad)));
        await panel(page, 'damaged shift');
        assert.deepEqual(await saved(), before);
        await keys('ArrowUp', 'ArrowDown');
        await panel(page, 'Selected Load file');
    }
    await upload(Buffer.from('{'));
    await panel(page, 'damaged shift');
    const legacy = JSON.parse(bytes);
    legacy.shift.point.length = 44;
    await keys('ArrowUp', 'ArrowDown');
    await panel(page, 'Selected Load file');
    await upload(Buffer.from(JSON.stringify(legacy)));
    await panel(page, 'damaged shift');
    assert.deepEqual(await saved(), before);
    legacy.version = 1;
    await upload(Buffer.from(JSON.stringify(legacy)));
    await panel(page, 'Load shift?');
    await keys('Enter');
    await panel(page, 'Selected Export shift');
    await keys('ArrowDown');
    const old = Buffer.alloc(84);
    old.writeUInt32LE(0x45530901);
    Buffer.from(before.point.slice(0, 44)).copy(old, 4);
    await upload(old, 'relay09.dat');
    await panel(page, 'Load shift?');
    await keys('Enter');
    await panel(page, 'Selected Export shift');
    assert.deepEqual(await saved(), before);
    await keys('ArrowDown');
    await upload(bytes);
    await panel(page, 'Load shift?');
    await keys('ArrowDown', 'Enter');
    await play(page, false);
    assert.deepEqual((await saved()).point, before.point);
    assert.equal(await pin(), print);
    await page.reload();
    await panel(page, 'Selected Continue');
    await keys('ArrowDown', 'Enter');
    await panel(page, 'Replace shift?');
    await keys('Enter');
    await panel(page, 'Selected Continue');
    await play(page);
    assert.deepEqual((await saved()).point, before.point);
    assert.equal(await pin(), print);
    console.log('Save validation, Windows import, preview, cancellation and local reload passed.');

    // Approach B/16 from the clear starting aisle. Dragging moves the
    // camera and a separate click opens the print in the locker.
    await page.keyboard.down('a');
    await advance(page, 1.25);
    await page.keyboard.up('a');
    await advance(page, 0.41);
    await drag(625, 180, 221, 310);
    await page.mouse.click(221, 310);
    await panel(page, 'Locker B / 16');
    await keys('Enter');
    await play(page, false);
    assert.equal(await pin(), null);
    await keys('k');
    await panel(page, 'Selected Resume');
    await keys('ArrowUp', 'Enter');
    await panel(page, 'Selected Continue');
    await close();
    console.log('Mounted locker photo, removal and shift shutdown passed.');
}

async function migrate(browser) {
    const { page, open, close, saved } = await releasePage(browser, 'Surface');
    await open();
    await panel(page, 'Selected Continue');
    const original = await saved();
    assert.equal(original.point.length, 44);
    await press(page, 'ArrowUp', 'Enter');
    await panel(page, 'Selected Export shift');
    const [download] = await Promise.all([page.waitForEvent('download'), press(page, 'Enter')]);
    const upgraded = JSON.parse(fs.readFileSync(await download.path(), 'utf8'));
    assert.deepEqual(await saved(), original);
    assert.equal(upgraded.version, 2);
    assert.equal(upgraded.shift.point.length, 52);
    assert.equal(upgraded.shift.point[44], 1); // Three existing links
    assert.deepEqual(upgraded.shift.point.slice(48), [255, 255, 0, 2]); // Sealed and clean
    assert.ok(!('seen' in upgraded.shift));
    assert.deepEqual(upgraded.shift.point.slice(0, 44), original.point);
    await close();
    console.log('Legacy browser export before Continue preserved the original shift.');
}

async function gamepad(browser) {
    const { page, open, close } = await releasePage(browser, 'Dock');
    await page.addInitScript(() => {
        window.pad = {
            index: 0,
            connected: true,
            mapping: 'standard',
            axes: [0, 0, 0, 0],
            buttons: Array.from({ length: 16 }, () => ({ pressed: false, value: 0 })),
        };
        Object.defineProperty(navigator, 'getGamepads', { value: () => [window.pad] });
    });
    const edge = async (index, down) => {
        await page.evaluate(
            ([index, down]) => {
                Object.assign(pad.buttons[index], { pressed: down, value: +down });
            },
            [index, down]
        );
        await frames(page);
    };
    await open();
    await edge(13, true);
    await panel(page, 'Selected Settings');
    await edge(13, false);
    await press(page, 'ArrowUp');
    await panel(page, 'Selected Begin shift');
    await edge(7, true);
    await play(page, false);
    await edge(7, false);
    await edge(9, true);
    await panel(page, 'Selected Resume');
    await edge(9, false);
    await edge(0, true);
    await play(page, false);
    await edge(0, false);
    await page.evaluate(() => (window.pad = null));
    await frames(page, 4);
    await play(page, false);
    await press(page, 'k');
    await panel(page, 'Selected Resume');
    await close();
    console.log('Pad navigation, keyboard switch, held confirm and unplug passed.');
}

(async () => {
    const browser = await launch();
    try {
        await exercise(browser);
        await migrate(browser);
        await gamepad(browser);
    } finally {
        await browser.close();
    }
})().catch((e) => {
    console.error(e);
    process.exitCode = 1;
});
