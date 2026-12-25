const test = require('node:test');
const assert = require('node:assert/strict');
const { start, read, transfer, move, limits } = require('./model.js');

function close(actual, expected) {
  assert.ok(Math.abs(actual - expected) < 1e-7, actual + ' ≠ ' + expected);
}

test('initial state and heat at constant pressure', () => {
  assert.deepEqual(read(start), { temperature: 300, pressure: 100, work: 0, change: 0 });
  const result = transfer(start, 100, false);
  close(result.volume, 5.4);
  close(read(result).temperature, 324);
  close(read(result).pressure, 100);
  close(read(result).work, 40);
  close(read(result).change, 60);
  close(transfer(result, -100, false).energy, start.energy);
});

test('locked heating or cooling has no boundary work', () => {
  for (const q of [-100, 100]) {
    const s = transfer(start, q, true);
    close(read(s).work, 0);
    close(s.volume, start.volume);
    close(read(s).temperature, 300 + q / 2.5);
    close(read(s).pressure, 100 * read(s).temperature / 300);
  }
});

test('compression without heat raises T and reversing the motion restores the state', () => {
  const s = move(start, 4);
  assert.ok(read(s).work < 0 && read(s).temperature > 300);
  close(s.heat, 0);
  close(read(s).temperature, 300 * (5 / 4) ** (2 / 3));
  close(move(s, 5).energy, start.energy);
  assert.ok(read(move(start, 6)).temperature < 300);
});

test('the same final energy can come from different combinations of heat and work', () => {
  const locked = transfer(start, 100, true);
  const free = transfer(start, 100, false);
  const compressed = move(free, free.volume * (free.energy / locked.energy) ** 1.5);
  close(compressed.energy, locked.energy);
  close(read(compressed).work, 0);
  close(read(compressed).temperature, read(locked).temperature);
});

test('mixed cycles respect limits, gas law, and cumulative work including partial steps', () => {
  let s = start;
  let work = 0;
  for (let i = 0; i < 500; i++) {
    const q = Math.sin(i / 7) * 600;
    const next = i % 3 === 0 ? move(s, 4 + 5 * Math.cos(i)) : transfer(s, q, i % 2 === 0);
    const a = read(s), b = read(next);
    if (i % 3 === 0) {
      close(next.heat, s.heat);
      close(a.pressure * s.volume ** (5 / 3), b.pressure * next.volume ** (5 / 3));
      work += 1.5 * (a.pressure * s.volume - b.pressure * next.volume);
    } else {
      if (i % 2 === 0) close(next.volume, s.volume);
      else close(b.pressure, a.pressure);
      work += a.pressure * (next.volume - s.volume);
    }
    close(next.heat - work, b.change);
    close(b.pressure * next.volume, (5 / 3) * b.temperature);
    close(b.work, work);
    assert.ok(next.volume >= limits.minV - 1e-7 && next.volume <= limits.maxV + 1e-7);
    assert.ok(next.energy >= limits.minU - 1e-7 && next.energy <= limits.maxU + 1e-7);
    s = next;
  }
});
