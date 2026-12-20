// Start an HTTP server in the repository root and run node ghostkey/tests/play.cjs.
const { chromium } = require('playwright');
const { strict: assert } = require('node:assert');
const { missions, exams, jobs, tools } = require('./solutions.cjs');
const { levels } = require('../levels/lessons.json');
const market = require('../levels/contracts.json');
const { existsSync, readFileSync } = require('node:fs');
const url = process.env.GHOSTKEY_URL || 'http://127.0.0.1:4173/ghostkey/';

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME || (existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined),
  });
  try {
    const p = await browser.newPage({ viewport: { width: 1280, height: 820 } });
    p.setDefaultTimeout(8000);
    const errors = [];
    p.on('pageerror', (err) => errors.push(err.message));
    p.on('request', (r) => {
      if (r.url().startsWith('http') && new URL(r.url()).origin !== new URL(url).origin) errors.push(r.url());
    });
    const click = (selector) => p.locator(selector).first().click();
    const ready = () => p.waitForSelector('#kernel[data-state=ready]');
    const save = () => p.evaluate(() => JSON.parse(localStorage.getItem('ghostkey.save')));
    const restore = async (state) => {
      await p.evaluate((state) => localStorage.setItem('ghostkey.save', JSON.stringify(state)), state);
      await p.reload();
      await ready();
    };
    const submit = async (code) => {
      await p.fill('#editor', code);
      await click('#run');
      await p.waitForFunction(() => !document.querySelector('#run')?.disabled);
    };
    const snap = async (name) => {
      if (process.env.SHOTS)
        await p.screenshot({ path: process.env.SHOTS + '/' + name + '.png', fullPage: true });
    };
    await p.goto(url);
    await ready();
    await submit('print("BAD")');
    assert.match(await p.innerText('#log'), /Expected/);
    await submit('print("HELLO WORLD"');
    assert.match(await p.innerText('#log'), /Line 1.*SyntaxError/);
    await click('#map');
    await snap('map');
    await click('[data-act=close]');
    await click('[data-act=tip]');
    assert.ok(await p.isVisible('#tip'));
    await p.reload();
    await ready();
    assert.equal(await p.inputValue('#editor'), 'print("HELLO WORLD"');
    for (let i = 0; i < missions.length; i++) {
      const steps = [...missions[i]];
      if (i < 6) steps.push(levels[i].exam.s);
      for (let j = 0; j < steps.length; j++) {
        const final = j === steps.length - 1;
        if (final && [6, 15, 21, 23].includes(i)) await snap('stage' + (i + 1));
        const carry = final && (i < 6 || i === 23) ? await p.inputValue('#editor') : '';
        await submit(carry + steps[j]);
        if (await p.isVisible('#log.bad'))
          throw Error('Failed ' + (i + 1) + '.' + (j + 1) + ': ' + (await p.innerText('#log')));
        if (final) {
          assert.equal((await save()).node, i + 1);
          if (i === 23) await snap('final');
          await click('[data-act=close]');
        } else {
          assert.equal(await p.getAttribute('#run', 'data-act'), 'next');
          await click('#run');
        }
      }
      console.log('Node', i + 1, 'cleared');
    }
    const complete = await save();
    assert.equal(Object.keys(complete.archive).length, 24);
    assert.ok(complete.archive[23].includes('def read_requests'));
    await click('[data-act=project]');
    const { fieldwork } = await import('../levels/campaign.js');
    const sample = fieldwork.at(-1).steps.at(-1).cases[0];
    const downloads = { 'dispatch.py': complete.archive[23], ...sample.files };
    for (const [name, expected] of Object.entries(downloads)) {
      const download = p.waitForEvent('download');
      await p.getByRole('button', { name, exact: true }).click();
      const file = await download;
      assert.equal(file.suggestedFilename(), name);
      assert.equal(readFileSync(await file.path(), 'utf8'), expected);
      if (process.env.PROJECT_DIR) await file.saveAs(process.env.PROJECT_DIR + '/' + name);
    }
    await click('[data-act=close]');
    await click('#board');
    await snap('board');
    await click('[data-act=job]');
    await submit(jobs[0]);
    const wallet = (await save()).W;
    assert.equal(wallet, complete.W + 500);
    await click('[data-act=job]');
    await submit(jobs[0]);
    assert.equal((await save()).W, wallet);
    await click('[data-act=tab][data-i="1"]');
    await click('[data-act=buy][data-i="3"]');
    await click('[data-act=operate]');
    await submit(tools[0]);
    assert.ok((await save()).U.includes('dead-drop-dumpster'));

    // Use the same worker to check every branch and deliberately wrong answers.
    const grade = (task, code) =>
      p.evaluate(async ({ task, code }) => (await import('./engine.js')).run(code, task), { task, code });
    for (let i = 0; i < 6; i++) assert.ok((await grade(levels[i].exam, exams[i])).ok, 'exam ' + i);
    const all = [...market.contracts, ...market.tools.filter((t) => t.use).map((t) => t.use)];
    const answers = [...jobs, ...tools];
    for (let i = 0; i < all.length; i++) {
      const r = await grade(all[i], answers[i]);
      assert.ok(r.ok, 'job ' + i + ' ' + r.error);
      assert.ok(!(await grade(all[i], 'print("' + (all[i].has || '') + '")')).ok);
    }
    for (const node of fieldwork)
      for (const task of node.steps) {
        const x = task.cases[0].x;
        const wrong = task.fn
          ? 'def ' + task.signature + ': return ' + JSON.stringify(x)
          : 'print(' + JSON.stringify(String(x)) + ')';
        assert.ok(!(await grade(task, wrong)).ok, node.title + ' accepted a constant');
      }
    assert.ok((await grade({}, 'print("x"*20000)')).error);
    assert.ok((await grade({}, 'while True: pass')).error.includes('Time limit'));
    await ready();
    assert.equal((await grade({}, 'print(42)')).output, '42\n');
    await restore({
      v: 1,
      mode: 'contracts',
      term: 'print("legacy")',
      W: 4200,
      U: ['zurich-keypad'],
      O: { scan: 1 },
      DN: ['zurich-keypad'],
    });
    assert.equal(await p.innerText('#name'), 'Loose Wires');
    await click('#board');
    assert.ok((await p.innerText('#screen')).includes('Zurich Night Line'));
    await restore({ v: 1, mode: 'lessons', L: 0, term: '# script', W: 55, ok: [1, 0, 0] });
    assert.ok((await p.innerText('.objective')).includes('ACCESS GRANTED'));
    await click('[data-act=exam]');
    await click('[data-act=challenge]');
    await submit(exams[0]);
    assert.equal((await save()).node, 1);
    assert.ok((await save()).archive[0].includes('GHOSTKEY v1.0'));
    assert.deepEqual(errors, []);
    console.log('Campaign, side jobs, tools, invalid answers, timeout recovery and old saves passed.');
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
