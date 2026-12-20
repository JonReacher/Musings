// Exercise generated calls in Chromium, including the late and untimed paths.
const { chromium } = require('playwright');
const { strict: assert } = require('node:assert');
const { existsSync } = require('node:fs');
const url = process.env.GHOSTKEY_URL || 'http://127.0.0.1:4173/ghostkey/';

function answer(call) {
  const n = Number(call.task.p.match(/\d+/)[0]);
  switch (call.title) {
    case 'Cold Chain':
      return 'print(sum(t' + (call.task.p.includes('above') ? '>' : '<') + n + ' for t in temps))';
    case 'Fuel Run':
      return 'import math\nprint(max(0,math.ceil((int(input())-int(input()))/' + n + ')))';
    case 'Overtime':
      return (
        'def wages(shifts):\n    totals={}\n    for s in shifts:\n        name,h=s.split()\n        totals[name]=totals.get(name,0)+int(h)*' +
        n +
        '\n    return totals'
      );
    case 'Rain Check':
      return (
        'def peaks(readings):\n    return sorted({int(s) for s in readings if s.isdigit()},reverse=True)[:' +
        n +
        ']'
      );
    case 'Open Cases':
      return (
        'import csv\nwith open("tickets.csv") as src, open("late.csv","w") as dst:\n    print("id",file=dst)\n    for row in csv.DictReader(src):\n        if row["state"]=="open" and int(row["hours"])>=' +
        n +
        ': print(row["id"],file=dst)'
      );
    case 'Restock':
      return (
        'import json\nt={}\nwith open("filters.json") as f:\n    for r in json.load(f):\n        key=r["site"]\n        t[key]=t.get(key,0)+r["quantity"]\nwith open("order.json","w") as f: json.dump({k:' +
        n +
        '-v for k,v in t.items() if v<' +
        n +
        '},f)'
      );
  }
}

(async () => {
  const { incoming } = await import('../levels/calls.js');
  const { fresh, encode, decode } = await import('../progress.js');
  const browser = await chromium.launch({
    executablePath: process.env.CHROME || (existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined),
  });
  try {
    const p = await browser.newPage({ viewport: { width: 390, height: 844 } });
    p.setDefaultTimeout(8000);
    const errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    const saved = () => p.evaluate(() => JSON.parse(localStorage.getItem('ghostkey.save')));
    const action = (key) =>
      p
        .locator('[data-act="' + key + '"]:visible')
        .first()
        .click();
    const ready = () => p.waitForSelector('#kernel[data-state=ready]');
    const run = async (code) => {
      await p.fill('#editor', code);
      await p.click('#run');
      await p.waitForFunction(() => !document.querySelector('#run')?.disabled);
    };
    const fits = () => p.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
    await p.goto(url);
    await ready();
    assert.ok(await fits());
    const state = fresh();
    state.node = 6;
    state.drafts['6:0'] = '# Bonjour, Zoë 🚀';
    state.clocks[6] = 0.5;
    assert.deepEqual(decode(encode(state), 24), state);
    await action('save');
    await p.fill('#key', encode(state));
    await action('import');
    await action('import');
    assert.equal(await p.inputValue('#editor'), state.drafts['6:0']);
    await p.fill('#editor', 'print("test")');
    await p.waitForFunction(() => document.querySelector('#clock').textContent.includes('Traced'));
    await action('exam');
    await action('challenge');
    await run(require('./solutions.cjs').missions[6][2]);
    assert.equal((await saved()).W, 500);
    await action('close');
    await action('board');
    await action('call');
    await p.fill('#editor', '# saved call');
    await action('save');
    await action('saveNow');
    const before = await saved();
    await p.reload();
    await ready();
    await action('board');
    await action('call');
    assert.equal(await p.inputValue('#editor'), '# saved call');
    assert.deepEqual((await saved()).call, before.call);
    assert.ok(await fits());
    const call = incoming(before.call.level, 0, before.call.seed);
    await run(answer(call));
    assert.equal((await saved()).streak, 1);
    assert.equal((await saved()).W, 780);
    await action('close');
    await action('call');
    await action('clock');
    await action('relax');
    await p.waitForSelector('#clock:has-text("Untimed")');
    const second = await saved();
    await run(answer(incoming(second.call.level, 1, second.call.seed)));
    assert.equal((await saved()).W, 980);
    assert.equal((await saved()).streak, 0);
    for (let i = 0; i < 36; i++) {
      const next = incoming(24, i, i * 901);
      const result = await p.evaluate(
        async ([code, task]) => (await import('./engine.js')).run(code, task),
        [answer(next), next.task]
      );
      assert.ok(result.ok, next.title + ': ' + result.error);
    }
    assert.deepEqual(errors, []);
    console.log(
      'Timed, expired and untimed rewards, mobile layout, imports, saved calls and 36 generated jobs passed.'
    );
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
