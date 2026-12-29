'use strict';

// Chromium 156 forwards use-adapter-luid to ANGLE on Windows. In the bundled
// D3D11 backend, initializeDXGIAdapter also matches that pair as PCI vendor
// and device IDs. A zero device is a wildcard. Recheck on engine upgrades.
// https://github.com/google/angle/blob/2a315502958c6e7ec3027e57f3d9b395ffa37f2a/src/libANGLE/renderer/d3d/d3d11/Renderer11.cpp#L687-L739
const AMD = 0x1002;
const validChoice = (v) =>
  typeof v === 'string' &&
  (['amd', 'high', 'system'].includes(v) || (/^amd:[1-9]\d{0,4}$/.test(v) && Number(v.slice(4)) <= 65535));
function configure(app, settings, platform = process.platform) {
  const choice = validChoice(settings.gpuChoice) ? settings.gpuChoice : 'amd';
  if (!settings.gpu) app.disableHardwareAcceleration();
  else if (platform === 'win32' && choice !== 'system') {
    const flags = app.commandLine;
    if (choice === 'high') {
      flags.appendSwitch('force-high-performance-gpu');
      flags.appendSwitch('use-webgpu-power-preference', 'default-high-performance');
    } else {
      flags.appendSwitch('use-angle', 'd3d11');
      flags.appendSwitch('use-adapter-luid', AMD + ',' + (choice.split(':')[1] || '0'));
    }
  }
  return choice;
}

const clean = (value) =>
  typeof value === 'string'
    ? value
        .replace(/[\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069]/gu, ' ')
        .trim()
        .slice(0, 350)
    : '';
const software =
  /swiftshader|llvmpipe|lavapipe|softpipe|software (rasterizer|renderer|adapter)|microsoft basic render|\bwarp\b|gdi generic|\bswrast\b/i;
const pci = (n) => (Number(n) >>> 0).toString(16).toUpperCase().padStart(4, '0');
function vendorFrom(text) {
  if (/\b(AMD|ATI|Radeon)\b|Advanced Micro Devices/i.test(text)) return 'AMD';
  if (/\bNVIDIA\b|GeForce|Quadro/i.test(text)) return 'NVIDIA';
  if (/\bIntel\b/i.test(text)) return 'Intel';
  if (/Qualcomm|Adreno/i.test(text)) return 'Qualcomm';
  if (/Apple (GPU|M\d)/i.test(text)) return 'Apple';
  return '';
}
function devices(info) {
  const inventory = Array.isArray(info?.gpuDevice) ? info.gpuDevice : [];
  return inventory
    .filter(
      (d) =>
        d &&
        d.vendorId &&
        !software.test(d.deviceString) &&
        !(d.vendorId === 0x1414 && d.deviceId === 0x8c) &&
        !/\b(NPU|XDNA|AI Boost|Neural|IPU)\b/i.test(d.deviceString)
    )
    .slice(0, 24)
    .map((d) => {
      const vendor =
        { 4098: 'AMD', 4318: 'NVIDIA', 32902: 'Intel' }[d.vendorId] ||
        vendorFrom(clean(d.deviceString)) ||
        'Other';
      const ids = pci(d.vendorId) + ':' + pci(d.deviceId);
      return {
        vendor,
        id: d.deviceId,
        ids,
        name: clean(d.deviceString) || vendor + ' ' + ids,
        driver: clean(d.driverVersion),
        role: d.gpuPreference === 3 ? 'High performance' : d.gpuPreference === 2 ? 'Power saving' : '',
      };
    });
}

function describe(result) {
  const kind = result?.kind;
  if (kind !== 'gl') {
    const names = {
      cpu: 'CPU renderer',
      menu: 'Start a mission to check',
      lost: 'WebGL context lost',
      off: 'Acceleration off',
      unavailable: 'WebGL 2 unavailable',
      unknown: 'Renderer unavailable',
    };
    const key = Object.hasOwn(names, kind) ? kind : 'unknown';
    return { kind: key, name: names[key], vendor: '', raw: '' };
  }
  const raw = clean(result.renderer);
  const info = raw + ' ' + clean(result.vendor);
  if (software.test(info)) return { kind: 'software', name: 'Software WebGL', raw, vendor: '' };
  const vendor = vendorFrom(info);
  if (!vendor) return { kind: 'unknown', name: raw || 'Renderer name unavailable', raw, vendor: '' };
  // Keep the unabridged string for inspection. Shorten only the visible heading.
  const name = raw
    .replace(/^ANGLE\s*\([^,]*,\s*/i, '')
    .replace(/\s+(?:\(0x[\da-f]+\)|Direct3D(?:9|11|12)|D3D11|vs_\d).*$/i, '')
    .replace(/,\s*(?:D3D|OpenGL|Vulkan|Metal).*$/i, '')
    .trim();
  const id = raw.match(/\(0x([0-9a-f]{4,8})\)/i);
  return {
    kind: 'gl',
    vendor,
    name: vendorFrom(name) ? name : vendor + ' · ' + (name || 'WebGL 2'),
    raw,
    id: id ? parseInt(id[1], 16) : null,
  };
}

// Runs in an isolated world. Only the private browser test creates and frees
// a context. Never claim a page's uninitialized canvas or alter its rendering.
function readContext(target) {
  let gl;
  try {
    if (target === 'browser') {
      gl = document.createElement('canvas').getContext('webgl2');
    } else {
      if (location.origin !== 'https://jonragland.com') return { kind: 'unknown' };
      let canvas;
      if (target === 'ghost' && /^\/ridgeline(?:\/|$)/.test(location.pathname)) {
        const layer = document.querySelector('#app');
        if (!['game', 'map', 'pause', 'debrief', 'benchmark'].includes(layer?.dataset.screen))
          return { kind: 'menu' };
        canvas = document.querySelector('#app > canvas#world');
      } else if (target === 'tour' && location.pathname.startsWith('/brutal-tour/')) {
        canvas = document.querySelector('canvas#c[data-engine^="three.js"]');
      } else if (target === 'earth' && location.pathname.startsWith('/earthshift/')) {
        canvas = document.querySelector('canvas#view[width][height]');
      }
      if (!canvas) return { kind: 'unknown' };
      // Ghost initializes #world as either WebGL2 or 2D before the mission
      // screen appears. Reading the same context type returns the original.
      gl = canvas.getContext('webgl2');
      if (!gl) return { kind: target === 'ghost' ? 'cpu' : 'unknown' };
    }
    if (!gl) return { kind: 'unavailable' };
    if (gl.isContextLost()) return { kind: 'lost' };
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    return {
      kind: 'gl',
      renderer: gl.getParameter(info?.UNMASKED_RENDERER_WEBGL ?? gl.RENDERER),
      vendor: gl.getParameter(info?.UNMASKED_VENDOR_WEBGL ?? gl.VENDOR),
    };
  } catch {
    return { kind: 'unknown' };
  } finally {
    if (target === 'browser' && gl) {
      try {
        gl.getExtension('WEBGL_lose_context')?.loseContext();
      } catch {}
    }
  }
}

const gameTargets = ['ghost', 'earth', 'tour'];
async function probe(wc, target) {
  if (target !== 'browser' && !gameTargets.includes(target)) return null;
  const code = '(' + readContext.toString() + ')(' + JSON.stringify(target) + ')';
  const reading = await wc.executeJavaScriptInIsolatedWorld(789, [{ code }]);
  return describe(reading);
}

function chromiumDevice(info) {
  // Only a complete Chromium report may establish the active adapter. On
  // Windows, Electron's "basic" report independently enumerates DXGI hardware.
  const raw = clean(info?.auxAttributes?.glRenderer);
  const active = info?.gpuDevice?.find((d) => d?.active === true);
  if (software.test(raw) || (!raw && software.test(active?.deviceString))) return 'Software rendering';
  if (raw && vendorFrom(raw)) return describe({ kind: 'gl', renderer: raw }).name;
  return devices({ gpuDevice: [active] })[0]?.name || raw;
}

function monitor(app, choice, enabled, notify) {
  const report = {
    choice,
    enabled,
    executable: process.platform === 'win32' ? process.execPath : '',
    checking: false,
    checked: 0,
    devices: [],
    renderer: null,
    chromium: '',
    pids: [],
  };
  let working,
    full,
    generation = 0;
  function updatePids() {
    report.pids = app
      .getAppMetrics()
      .filter((m) => m.type === 'GPU')
      .map((m) => m.pid);
    const status = app.getGPUFeatureStatus();
    report.webgl = status.webgl2 || status.webgl || '';
    report.compositing = status.gpu_compositing || '';
  }
  function check(wc) {
    if (working) return working;
    const token = ++generation;
    report.checking = true;
    notify();
    // Request at most one outstanding complete report. The completion event
    // is asynchronous on Windows and can arrive after the WebGL readout.
    if (!full && enabled) {
      full = app
        .getGPUInfo('complete')
        .then((info) => {
          if (generation === token) {
            report.chromium = chromiumDevice(info);
            notify();
          }
        })
        .catch(() => {})
        .finally(() => {
          full = null;
        });
    }
    working = Promise.all([
      app
        .getGPUInfo('basic')
        .then(devices)
        .catch(() => []),
      enabled ? probe(wc, 'browser').catch(() => describe(null)) : Promise.resolve(describe({ kind: 'off' })),
    ])
      .then(([inventory, reading]) => {
        if (generation !== token) return;
        report.devices = inventory;
        report.renderer = reading;
        report.checked = Date.now();
        updatePids();
      })
      .finally(() => {
        working = null;
        report.checking = false;
        notify();
      });
    return working;
  }
  function invalidate() {
    generation++;
    report.chromium = '';
    report.renderer = null;
    report.checked = 0;
    report.pids = [];
    notify();
  }
  return { report, check, updatePids, invalidate };
}
module.exports = { configure, validChoice, describe, devices, chromiumDevice, gameTargets, probe, monitor };
