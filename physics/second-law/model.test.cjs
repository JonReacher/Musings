const test = require('node:test');
const assert = require('node:assert/strict');
const { prepare, read, exchange, advance, ways, refrigerator } = require('./model.js');

function close(actual, expected) {
  assert.ok(Math.abs(actual - expected) < 1e-9, actual + ' ≠ ' + expected);
}

test('two rigid samples reach the mean temperature while preserving energy', () => {
  const start = prepare(600, 200);
  assert.equal(start.limit, 2000);
  const end = read(start, start.limit);
  assert.equal(end.a, 400);
  assert.equal(end.b, 400);
  close(end.energyA + end.energyB, 8000);
  close(end.entropyA, 10 * Math.log(2 / 3));
  close(end.entropyB, 10 * Math.log(2));
  close(end.entropy, 10 * Math.log(4 / 3));
});

test('swapping samples reverses heat flow and leaves total entropy unchanged', () => {
  const forward = read(prepare(600, 200), 100);
  const backward = read(prepare(200, 600), 100);
  assert.equal(forward.a, 590);
  assert.equal(backward.a, 210);
  close(forward.entropyA, backward.entropyB);
  close(forward.entropy, backward.entropy);
});

test('thermal contact conserves energy and never reduces total entropy across all slider settings', () => {
  for (let a = 100; a <= 700; a += 20) {
    for (let b = 100; b <= 700; b += 20) {
      const start = prepare(a, b);
      let moved = 0, prev = read(start, 0);
      for (let i = 0; i < 100 && moved < start.limit; i++) {
        moved = i % 5 ? advance(start, moved, 0.2) : Math.min(moved + 100, start.limit);
        const next = read(start, moved);
        close(next.energyA + next.energyB, 10 * (a + b));
        assert.ok(next.entropy >= prev.entropy - 1e-12);
        assert.ok(Math.abs(next.a - next.b) <= Math.abs(prev.a - prev.b));
        prev = next;
      }
      close(moved, start.limit);
      close(prev.a, prev.b);
    }
  }
});

test('equilibrium has no net flow, and timed runs are frame-rate independent', () => {
  const pair = prepare(300, 300);
  close(advance(pair, 0, 50), 0);
  close(read(pair, 100).entropy, 0);
  const start = prepare(200, 500);
  close(advance(start, 100, 2), advance(start, advance(start, 100, 1), 1));
  close(advance(start, 0, 20), start.limit);
});

test('all token assignments are counted exactly once', () => {
  for (const n of [8, 32]) {
    const all = Array.from({ length: n + 1 }, (_, k) => ways(n, k));
    assert.equal(all.reduce((a, b) => a + b), 2 ** n);
    assert.equal(all[0], 1);
    assert.deepEqual(all, [...all].reverse());
  }
  assert.equal(ways(8, 4), 70);
});

test('reversible refrigerator balances energy and reservoir entropy', () => {
  const { work, delivered } = refrigerator(250, 300, 100);
  close(work, 20);
  close(delivered, 120);
  close(100 / 250, delivered / 300);
});

test('a hypothetical cold-to-hot transfer conserves energy but lowers entropy', () => {
  const pair = prepare(600, 200);
  const proposal = exchange(pair, -100);
  assert.equal(proposal.energyA + proposal.energyB, 8000);
  assert.ok(proposal.entropy < 0);
  assert.deepEqual(read(pair, -100), read(pair, 0));
});
