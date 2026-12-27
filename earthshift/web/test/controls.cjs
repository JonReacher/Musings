// Check browser input before it enters the WebAssembly pad/keyboard packet.
// The renderer tests exercise those packets at several simulation rates.
'use strict';
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');
const { join } = require('node:path');
const assert = require('node:assert/strict');

const pad = { index: 0, connected: true, mapping: 'standard', axes: [0, 0, 0, 1], buttons: [] };
const Controls = runInNewContext(readFileSync(join(__dirname, '../input.js'), 'utf8') + '\nControls;', {
    navigator: { getGamepads: () => [pad] },
    document: { querySelectorAll: () => [] },
    $: () => null,
});
const controls = Object.create(Controls.prototype);
let original, controller;
const app = {
    mode: 'play',
    settings: {},
    sound: { unlock() {} },
    game: {
        input(...axes) {
            original = axes;
        },
        gamepad(...axes) {
            controller = axes;
        },
    },
};
Object.assign(controls, { app, keys: new Set(), usingPad: true, padIndex: 0, padButtons: 0 });
controls.clear();
function stroke(overrides, expected) {
    app.s = { lever: false, tuning: -1, caseOpen: false, ...overrides };
    controls.keys.add('ArrowDown');
    controls.dy = 9;
    controls.poll(0);
    controls.feed();
    assert.equal(original[3], expected * 9, 'mouse moved in the wrong direction');
    assert.equal(original[5], expected, 'arrow key moved in the wrong direction');
    assert.equal(controller[4], -32767 * expected, 'right stick moved in the wrong direction');
}
for (const invert of [true, false]) {
    app.settings.invert = invert;
    stroke({}, invert ? -1 : 1);
    stroke({ driving: true }, invert ? -1 : 1);
    stroke({ lever: true }, 1);
    stroke({ caseOpen: true }, 1);
    for (let tuning = 0; tuning < 3; ++tuning) stroke({ tuning }, 1);
}
console.log('Inverted camera, isolator, receiver and case axes passed.');
// A browser without pointer lock still needs a live, aimable viewfinder.
app.settings.drag = true;
app.s = {};
controls.clear();
controls.mouseDown({ button: 2, preventDefault() {} });
controls.mouseMove({ movementX: 5, movementY: 10 });
controls.feed();
assert.equal(original[6], 4);
assert.deepEqual(original.slice(2, 4), [9, 18]);
controls.mouseUp({ button: 2 });
controls.mouseMove({ movementX: 2, movementY: 3 });
controls.feed();
assert.equal(original[6], 0);
assert.deepEqual(original.slice(2, 4), [0, 0]);
console.log('Rear sight drag and release without pointer lock passed.');
