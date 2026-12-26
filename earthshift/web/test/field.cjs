// Full production page. Only browser input, downloads and durable saves
// are available to these tests. The input-only long walks live in driver.js.
'use strict';
const { launch, releasePage, key, play, press, panel, frames } = require('./release.cjs');
const assert = require('node:assert/strict');
const fs = require('node:fs');

async function transfer(browser) {
    const { page, open, close, saved } = await releasePage(browser, 'Airlock');
    await page.addInitScript(() => {
        localStorage.setItem('earthshift.relay09.prefs.v1', JSON.stringify({ drag: true }));
    });
    await open();
    await panel(page, 'Selected Continue');
    await play(page);
    await frames(page);
    const converted = await saved();
    assert.equal(converted.point.length, 52);
    assert.equal(converted.point[44], 1, 'three links should already have consumed three pulses');
    assert.deepEqual(converted.point.slice(48, 52), [255, 255, 0, 2]);
    // Turn around in the starting aisle and press the transfer switch.
    await page.mouse.move(120, 290);
    await page.mouse.down();
    await page.mouse.move(863, 327);
    await page.mouse.up();
    await frames(page);
    await press(page, 'e');
    await frames(page, 3);
    await press(page, 'k');
    await panel(page, 'Selected Resume');
    await play(page);
    await page.waitForFunction((k) => JSON.parse(localStorage.getItem(k)).outside, key);
    await press(page, 'k');
    await panel(page, 'Surface / Landing pad 07');
    const position = await saved();
    assert.ok(position.outside && position.flight === 55);
    await close();
    console.log('Legacy conversion, paused airlock and EVA passed.');
}

async function drive(browser) {
    const { page, open, close, saved } = await releasePage(browser, 'Pip', {
        viewport: { width: 1280, height: 562 },
    });
    await open();
    await play(page);
    await frames(page);
    await press(page, 'j');
    await panel(page, 'Survey range');
    // Select Split Peak on the physical chart itself. Project its
    // cartographic coordinates through the terminal's 56 mrad tilt.
    const x = ((55 + 0.57 * (57 + 126 * 3)) / 1024 - 0.5) * 0.7;
    const y = (0.5 - (188 + 0.57 * (54 + 220 * 3)) / 768) * 0.525;
    const lens = 1 / Math.tan((34 * Math.PI) / 180);
    const k = (281 * lens) / (lens * 0.445 - x * 0.056);
    await page.mouse.click(640 + (x - 0.078) * k, 281 - (y + 0.009) * k);
    await play(page, false);
    assert.equal((await saved()).journey[6], 1);
    await page.keyboard.down('w');
    await page.waitForFunction((k) => JSON.parse(localStorage.getItem(k)).trail?.length >= 6, key);
    await page.keyboard.up('w');
    await press(page, 'j');
    await panel(page, 'Survey range');
    const before = await saved();
    assert.ok(before.journey[3] > 101);
    await page.reload();
    await panel(page, 'Selected Continue');
    await play(page);
    await press(page, 'j');
    await panel(page, 'Survey range');
    assert.deepEqual((await saved()).trail, before.trail);
    await press(page, 'ArrowUp', 'ArrowUp', 'Enter');
    await panel(page, 'Return to dock?');
    await press(page, 'ArrowDown', 'Enter');
    await play(page, false);
    assert.equal((await saved()).journey[5], 0);
    await close();
    console.log('Chart selection, rover trail, reload and return to dock passed.');
}

async function portrait(browser) {
    const { page, open, close, saved } = await releasePage(browser, 'Crew');
    await open();
    await play(page);
    await frames(page, 3);
    await press(page, 'e');
    await panel(page, 'Selected Inscription');
    await press(page, 'Enter');
    await page.keyboard.type('See you on the next shift.');
    await panel(page, 'See you on the next shift._');
    await press(page, 'Enter', 'ArrowDown');
    const [download] = await Promise.all([page.waitForEvent('download'), press(page, 'Enter')]);
    assert.equal(download.suggestedFilename(), 'Earthshift-Crew-Handover.png');
    const png = fs.readFileSync(await download.path());
    assert.ok(png.readUInt32BE(16) > 1280);
    await press(page, 'ArrowDown', 'Enter');
    await panel(page, 'Selected Pinned');
    await press(page, 'ArrowDown', 'Enter');
    await play(page, false);
    assert.equal((await saved()).portrait, true);
    assert.ok(!('heard' in (await saved())));
    await close();
    console.log('Crew portrait, physical print, locker pin and PNG passed.');
}
(async () => {
    const browser = await launch();
    try {
        await transfer(browser);
        await drive(browser);
        await portrait(browser);
    } finally {
        await browser.close();
    }
})().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
