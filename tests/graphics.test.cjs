'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { Library, checkSetting, defaults } = require('../src/library.cjs');
const { configure, describe, devices, chromiumDevice, probe, monitor } = require('../src/graphics.cjs');
function flags(preferences = {}, os = 'win32') {
  const switches = {};
  const app = {
    commandLine: {
      appendSwitch: (name, v) => {
        switches[name] = v ?? true;
      },
    },
    disableHardwareAcceleration: () => {
      switches.disabled = true;
    },
  };
  configure(app, { ...defaults, ...preferences }, os);
  return switches;
}
test('AMD is preferred on Windows without changing the OS or disabling GPU safeguards', () => {
  assert.equal(defaults.ghostGraphics, 'high');
  assert.deepEqual(flags(), { 'use-adapter-luid': '4098,0', 'use-angle': 'd3d11' });
  assert.deepEqual(flags({ gpuChoice: 'amd:29663' }), {
    'use-adapter-luid': '4098,29663',
    'use-angle': 'd3d11',
  });
  assert.deepEqual(flags({ gpuChoice: 'high' }), {
    'force-high-performance-gpu': true,
    'use-webgpu-power-preference': 'default-high-performance',
  });
  assert.deepEqual(flags({ gpuChoice: 'system' }), {});
  assert.deepEqual(flags({ gpu: false }), { disabled: true });
  assert.deepEqual(flags({}, 'linux'), {});
  for (const invalid of ['amd:-1', 'amd:12,35', 'amd:0', 'amd:65536', 'intel', true, 'amd:1 --foo'])
    assert.equal(checkSetting('gpuChoice', invalid), false);
});
test('1.1 game defaults upgrade once while custom presets, saves and disabled acceleration survive', (t) => {
  const base = path.resolve(__dirname, '../build');
  fs.mkdirSync(base, { recursive: true });
  const dir = fs.mkdtempSync(path.join(base, 'gpu-upgrade-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  for (const [gpu, old, next] of [
    [true, 'default', 'high'],
    [true, 'laptop', 'laptop'],
    [true, 'enhanced', 'enhanced'],
    [false, 'default', 'default'],
  ]) {
    const lib = new Library(dir);
    delete lib.data.settings.gpuChoice;
    Object.assign(lib.data.settings, { gpu, ghostGraphics: old });
    lib.data.records = [{ id: 'keep-me' }];
    lib.save();
    const latest = new Library(dir);
    assert.equal(latest.data.settings.ghostGraphics, next);
    assert.equal(latest.data.settings.gpu, gpu);
    assert.equal(latest.data.settings.gpuChoice, 'amd');
    assert.deepEqual(latest.data.records, lib.data.records);
    Object.assign(latest.data.settings, { gpuChoice: 'system', ghostGraphics: 'default' });
    latest.save();
    assert.equal(new Library(dir).data.settings.ghostGraphics, 'default');
  }
});
const radeon = 'ANGLE (AMD, AMD Radeon RX 6700 XT (0x000073DF) Direct3D11 vs_5_0 ps_5_0, D3D11)';
test('renderer identification distinguishes hardware from fallback and retains the full driver string', () => {
  const amd = describe({ kind: 'gl', renderer: radeon });
  assert.deepEqual(amd, {
    kind: 'gl',
    vendor: 'AMD',
    id: 0x73df,
    name: 'AMD Radeon RX 6700 XT',
    raw: radeon,
  });
  for (const [name, vendor] of [
    ['ATI Technologies Inc.', 'AMD'],
    ['Radeon(TM) Graphics', 'AMD'],
    ['Intel(R) HD Graphics', 'Intel'],
    ['NVIDIA GeForce RTX', 'NVIDIA'],
  ]) {
    assert.equal(describe({ kind: 'gl', renderer: name }).vendor, vendor);
  }
  for (const name of [
    'ANGLE (Google, Vulkan 1.3 SwiftShader Device, SwiftShader driver)',
    'llvmpipe',
    'Microsoft Basic Render Driver',
    'D3D11 WARP',
  ]) {
    assert.equal(describe({ kind: 'gl', renderer: name, vendor: 'AMD' }).kind, 'software');
  }
  for (const kind of ['off', 'cpu', 'unavailable', 'unknown', 'menu', 'lost'])
    assert.equal(describe({ kind }).vendor, '');
  assert.equal(describe({ kind: 'gl', renderer: 'WebKit WebGL' }).kind, 'unknown');
});
test('installed GPUs are distinct from the active device, including dual AMD cards', () => {
  const card = {
    vendorId: 0x1002,
    deviceId: 0x73df,
    deviceString: 'AMD Radeon RX 6700 XT',
    gpuPreference: 3,
    active: false,
    driverVersion: '32.0',
  };
  const cards = [
    card,
    { ...card, deviceId: 0x164e, deviceString: 'Radeon Graphics', gpuPreference: 2 },
    { vendorId: 0x1002, deviceId: 0x1502, deviceString: 'AMD Ryzen AI NPU' },
    { vendorId: 0x1414, deviceId: 0x8c },
    { vendorId: 0x8086, deviceId: 0xa3, deviceString: 'Intel UHD', active: true },
  ];
  const inventory = devices({ gpuDevice: cards });
  assert.equal(inventory.length, 3);
  assert.equal(inventory[0].role, 'High performance');
  assert.equal(inventory[0].ids, '1002:73DF');
  assert.equal(inventory[1].role, 'Power saving');
  assert.equal(chromiumDevice({ gpuDevice: cards }), 'Intel UHD');
  assert.equal(chromiumDevice({ gpuDevice: [card] }), '');
  assert.equal(
    chromiumDevice({ gpuDevice: cards, auxAttributes: { glRenderer: radeon } }),
    'AMD Radeon RX 6700 XT'
  );
});
test('the isolated Ghost probe reads an existing context without taking over a menu canvas or losing game graphics', async () => {
  let accesses = 0,
    screen = 'menu';
  const gl = {
    getParameter: (id) => (id === 1 ? radeon : 'AMD'),
    isContextLost: () => false,
    getExtension: (key) => {
      assert.equal(key, 'WEBGL_debug_renderer_info');
      return { UNMASKED_RENDERER_WEBGL: 1, UNMASKED_VENDOR_WEBGL: 2 };
    },
  };
  const wc = {
    executeJavaScriptInIsolatedWorld: async (id, code) => {
      assert.ok(id > 0);
      return vm.runInNewContext(code[0].code, {
        location: new URL('https://jonragland.com/ridgeline/'),
        document: {
          querySelector: (sel) =>
            sel === '#app'
              ? { dataset: { screen } }
              : {
                  getContext: () => {
                    accesses++;
                    return gl;
                  },
                },
        },
      });
    },
  };
  assert.equal((await probe(wc, 'ghost')).kind, 'menu');
  assert.equal(await probe(wc, 'star'), null);
  assert.equal(accesses, 0);
  screen = 'game';
  assert.equal((await probe(wc, 'ghost')).vendor, 'AMD');
  assert.equal(accesses, 1);
  gl.isContextLost = () => true;
  assert.equal((await probe(wc, 'ghost')).kind, 'lost');
});
test('a disconnected or stalled GPU report cannot assert AMD from the preference or installed cards', async () => {
  let complete;
  const app = {
    getGPUInfo: (key) =>
      key === 'basic'
        ? Promise.resolve({ gpuDevice: [{ vendorId: 0x1002, deviceId: 12 }] })
        : new Promise((resolve) => {
            complete = resolve;
          }),
    getGPUFeatureStatus: () => ({ webgl: 'enabled' }),
    getAppMetrics: () => [
      { type: 'Tab', pid: 1 },
      { type: 'GPU', pid: 420 },
    ],
  };
  const m = monitor(app, 'amd', true, () => {});
  const wc = { executeJavaScriptInIsolatedWorld: () => Promise.resolve({ kind: 'unavailable' }) };
  await m.check(wc);
  assert.equal(m.report.devices[0].vendor, 'AMD');
  assert.equal(m.report.renderer.kind, 'unavailable');
  assert.deepEqual(m.report.pids, [420]);
  assert.equal(m.report.chromium, '');
  m.invalidate();
  complete({ auxAttributes: { glRenderer: radeon } });
  await new Promise(setImmediate);
  assert.equal(m.report.chromium, '');
  assert.equal(m.report.renderer, null);
});
