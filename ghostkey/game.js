import { radio } from './levels/radio.js';
import { incoming } from './levels/calls.js';
import { run } from './engine.js';
import { acts, fieldwork } from './levels/campaign.js';
import { key, fresh, restore, encode, decode } from './progress.js';
import { icon, esc, pad, money, button, highlight, portrait, chime } from './ui.js';
import { skyline } from './scene.js';

const $ = (id) => document.getElementById(id);
const modal = $('modal');
const screen = $('screen');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const avatar = portrait();
const download = (name, text) => {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
};
let nodes, contracts, vendors, market, s;
let page = 'mission',
  tab = 0,
  side = null,
  index = 0,
  step = 0,
  exam = false;
let busy = false,
  version = 0,
  saveTimer,
  toastTimer,
  lastTick,
  clockRunning = false;
const current = () => nodes[index];
const finale = () => index === nodes.length - 1;
const last = () => current().steps.length - 1;
const cleared = () => index < s.node;
const task = () => side?.task ?? (exam && current().exam ? current().exam : current().steps[step]);
const slot = () => side?.id ?? index + ':' + (exam && current().exam ? 'exam' : step);
const rapid = () => side?.id === 'call';
const timerKey = () => (rapid() ? 'call' : index);
const duration = () =>
  rapid() ? side.time : finale() ? 1200 : index < 6 ? 180 : index < 12 ? 300 : index < 18 ? 480 : 600;
const base = () => (rapid() ? side.reward : finale() ? 25000 : 250 + Math.floor(index / 6) * 250);
const bonus = () => Math.round(base() * 0.4) + (rapid() ? Math.min(5, s.streak) * 50 : 0);
const active = () => rapid() || (page === 'mission' && !side && !cleared());
const coins = (c) => Math.round(c.p * (s.O.tor ? 1.25 : 1));
const visible = (c) => c.free || s.U.includes(c.id);
const effect = (...notes) => {
  if (s.sound) chime(notes);
};

function toast(text) {
  $('toast').textContent = text;
  $('toast').hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => ($('toast').hidden = true), 3000);
}

function save() {
  clearTimeout(saveTimer);
  saveTimer = null;
  try {
    localStorage.setItem(key, JSON.stringify(s));
    $('saved').textContent = 'Autosaved';
  } catch {
    $('saved').textContent = 'Save failed · export a key';
  }
}
function edited() {
  s.drafts[slot()] = $('editor').value;
  $('saved').textContent = 'Saving…';
  clearTimeout(saveTimer);
  saveTimer = setTimeout(save, 350);
}

function dialog(title, body, cls = '') {
  modal.className = cls;
  modal.innerHTML =
    '<div class="dialogHead"><h2 id="dialog-title">' +
    esc(title) +
    '</h2>' +
    button('close', icon('x') + '<span class="sr">Close</span>', 'icon') +
    '</div>' +
    body;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}

function hud() {
  document.documentElement.className = s.th;
  $('wallet').innerHTML = money(s.W);
  $('sound').innerHTML = icon(s.sound ? 'sound' : 'mute');
  $('sound').title = s.sound ? 'Mute sound' : 'Enable sound';
  $('sound').setAttribute('aria-pressed', s.sound);
  for (const item of document.querySelectorAll('nav button')) {
    item.classList.toggle('selected', item.id === page);
    if (item.id === page) item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  }
}

function tick() {
  const now = performance.now();
  const delta = lastTick ? now - lastTick : 0;
  lastTick = now;
  if (
    !s ||
    !active() ||
    s.relaxed ||
    !clockRunning ||
    document.hidden ||
    modal.open ||
    busy ||
    $('kernel').dataset.state !== 'ready'
  )
    return;
  const before = s.clocks[timerKey()] ?? duration();
  s.clocks[timerKey()] = Math.max(0, before - delta / 1000);
  if (Math.ceil(before) !== Math.ceil(s.clocks[timerKey()])) {
    showClock();
    if (Math.ceil(s.clocks[timerKey()]) % 5 === 0) save();
    if (Math.ceil(s.clocks[timerKey()]) === 30) {
      effect(440, 330);
      toast('Nyx · 30 seconds before they trace us.');
    }
    if (!s.clocks[timerKey()]) {
      effect(330, 220);
      toast('Signal traced. Keep going for the full base reward.');
    }
  }
}

function showClock() {
  const clock = $('clock');
  const done = cleared() && !rapid();
  clock.hidden = !rapid() && (page !== 'mission' || !!side);
  if (clock.hidden) return;
  const t = Math.ceil(s.clocks[timerKey()] ?? duration());
  const time = pad(Math.floor(t / 60)) + ':' + pad(t % 60);
  clock.classList.toggle('warning', !done && !s.relaxed && t <= 30);
  const label = done ? 'Node cleared' : s.relaxed ? 'Untimed' : t === 0 ? 'Traced' : 'Trace timer';
  clock.innerHTML =
    '<span class="micro">' +
    icon(done ? 'check' : 'time') +
    label +
    '</span>' +
    (done || s.relaxed || !t ? '' : '<b>' + time + '</b>') +
    '<span class="reward">' +
    money(done ? base() + (s.bonuses[index] || 0) : base()) +
    (!done && !s.relaxed && t ? ' + ' + bonus().toLocaleString('en-US') + ' bonus' : ' credits') +
    '</span>';
  clock.title = 'Trace rules & pace settings';
  const local = $('editorTime');
  if (local) {
    local.hidden = done || s.relaxed || !clockRunning;
    local.classList.toggle('bad', t <= 30);
    local.textContent = t ? time + ' left' : 'Traced';
  }
}

function clockInfo() {
  dialog(
    'Beat the trace',
    '<p>Finish a node before the signal is traced to earn 40% extra credits. The clock starts when you edit or run code. It pauses while Python runs, in menus and when you leave the campaign.</p><p>Time up? Keep your code, the base reward and every unlock. You can also play untimed without the bonus.</p>' +
      button('relax', s.relaxed ? 'Enable trace timer' : 'Play untimed', 'primary')
  );
}

function render() {
  version++;
  modal.close();
  clockRunning = active() && s.clocks[timerKey()] != null;
  document.body.classList.remove('expanded');
  hud();
  const act = Math.floor(index / 6);
  $('name').textContent =
    side?.title ?? (page === 'board' ? 'Contracts' : page === 'tools' ? 'Toolkit' : current().title);
  $('district').innerHTML =
    page === 'mission'
      ? 'Act ' + pad(act + 1) + ' <em>//</em> ' + acts[act]
      : page === 'tools'
        ? 'Field archive'
        : 'Independent operations';
  $('map').innerHTML =
    icon('map') +
    'Node ' +
    pad(index + 1) +
    ' / ' +
    nodes.length +
    '<span></span>Mission map' +
    icon('right');
  $('banner').classList.toggle('small', page !== 'mission');
  skyline(act, !reduce.matches);
  if (side || page === 'mission') workspace();
  else if (page === 'board') board();
  else toolkit();
  showClock();
}

function go(n = s.node) {
  side = null;
  page = 'mission';
  exam = false;
  index = Math.min(n, nodes.length - 1);
  step = cleared() ? last() : s.step;
  render();
  window.scrollTo(0, 0);
}

function map() {
  const rows = acts
    .map(
      (act, i) =>
        '<h3 class="micro">Act ' +
        pad(i + 1) +
        ' // ' +
        act +
        '</h3><div class="routes">' +
        nodes
          .slice(i * 6, i * 6 + 6)
          .map((n, j) => {
            const id = i * 6 + j;
            return (
              '<button data-act="go" data-i="' +
              id +
              '" ' +
              (id > s.node ? 'disabled' : '') +
              ' class="route ' +
              (id === s.node ? 'now' : '') +
              '"><span>' +
              pad(id + 1) +
              '</span><div>' +
              esc(n.title) +
              '<small>' +
              esc(n.skill) +
              '</small></div>' +
              icon(id < s.node ? 'check' : id > s.node ? 'lock' : 'right') +
              '</button>'
            );
          })
          .join('') +
        '</div>'
    )
    .join('');
  dialog('Mission map · ' + s.node + ' / ' + nodes.length, rows, 'wide');
}

function prefix() {
  if (index === 0) return '# ghostkey.py\n';
  const earlier =
    s.archive[index - 1] ??
    nodes
      .slice(0, index)
      .map((n) => n.exam.s)
      .join('\n');
  return earlier.trimEnd() + '\n\n# ' + current().title + '\n';
}
function starter() {
  if (!side && !exam && step === last()) {
    if (index < 6) return prefix();
    if (finale())
      return [
        s.drafts[index + ':0'],
        s.drafts[index + ':1'],
        '# Connect the two functions to the command line.\n',
      ].join('\n\n');
  }
  return task().start ?? '';
}

function pyLiteral(v) {
  if (Array.isArray(v)) return '[' + v.map(pyLiteral).join(', ') + ']';
  if (typeof v === 'object' && v !== null)
    return (
      '{' +
      Object.entries(v)
        .map(([k, w]) => JSON.stringify(k) + ': ' + pyLiteral(w))
        .join(', ') +
      '}'
    );
  return v === null ? 'None' : v === true ? 'True' : v === false ? 'False' : JSON.stringify(v);
}
function caseLabel(spec, test) {
  const parts = [];
  if (test.label) parts.push(test.label);
  if (test.vars)
    for (const [key, value] of Object.entries(test.vars)) parts.push(key + ' = ' + pyLiteral(value));
  if (test.args) parts.push(spec.fn + '(' + test.args.map(pyLiteral).join(', ') + ')');
  if (test.stdin) parts.push('Input\n' + test.stdin.replace(/\n$/, ''));
  if (test.argv) parts.push('python ' + filename() + ' ' + test.argv.join(' '));
  for (const [name, data] of Object.entries(test.files ?? {})) parts.push(name + '\n' + data);
  return parts.join('\n');
}
function sample(spec) {
  if (!spec.cases) return '';
  const first = spec.cases[0];
  const label = first.inject ? 'admit(n) is provided' : caseLabel(spec, first) || 'No input files';
  const out =
    'x' in first
      ? '\n\n' +
        (spec.file || first.argv?.[spec.outputArg] || 'Expected') +
        '\n' +
        (typeof first.x === 'string' ? first.x : pyLiteral(first.x))
      : '';
  return (
    '<details class="sample" open><summary>Sample data · ' +
    spec.cases.length +
    ' checks</summary><pre>' +
    esc(label + out) +
    '</pre></details>'
  );
}
function filename() {
  if (side) return side.id === 'scratch' ? 'scratch.py' : 'contract.py';
  if (exam) return 'challenge.py';
  if (finale()) return 'dispatch.py';
  return index < 6 && step === last() ? 'ghostkey.py' : 'main.py';
}

function brief() {
  const n = current();
  if (side)
    return (
      '<aside><article><h2>' +
      icon('case') +
      esc(side.skill) +
      '</h2><p class="story">' +
      esc(side.manual) +
      '</p>' +
      button('manual', 'Field guide ' + icon('book'), 'plain') +
      '<br>' +
      button('back', icon('next') + ' Back to ' + (page === 'board' ? 'contracts' : 'toolkit'), 'plain') +
      '</article></aside>'
    );
  let actions = '';
  if (!cleared() && !finale() && (exam || step !== last()))
    actions = button(
      'exam',
      icon('skip') + (exam ? 'Return to guided steps' : 'Fast track this node'),
      'plain'
    );
  if (cleared())
    actions = button(
      'mission',
      icon('next') + (s.node === nodes.length ? 'Campaign complete' : 'Resume campaign'),
      'plain'
    );
  if (finale() && cleared()) actions = button('project', icon('down') + 'Get your project', 'primary');
  const wave = [4, 9, 16, 11, 21, 13, 6, 10, 14, 7, 4, 12, 6, 3]
    .map((h) => '<i style="height:' + h + 'px"></i>')
    .join('');
  return (
    '<aside><article class="transmission"><div class="feed">' +
    avatar +
    '<div><div class="sender"><strong>Nyx</strong><span class="micro">Operator</span><span class="wave">' +
    wave +
    '</span></div><p>' +
    '<span id="voice">' +
    esc(n.lead) +
    '</span></p></div></div></article><article class="brief"><h2>' +
    icon('book') +
    'Field guide</h2>' +
    (exam
      ? '<p>Fast track is active. Clear this challenge to complete the node in one run.</p>'
      : '<h3>' +
        esc(n.skill) +
        '</h3><p>' +
        esc(n.intel) +
        '</p><pre class="snippet">' +
        highlight(n.example) +
        '</pre>') +
    '<div class="guides">' +
    button('manual', 'All notes ' + icon('right'), 'plain') +
    actions +
    '</div></article></aside>'
  );
}

function workspace() {
  const t = task(),
    n = current();
  const number = exam
    ? 'Fast track'
    : side
      ? side.label || 'Objective'
      : step === last()
        ? 'Final objective'
        : 'Objective ' + pad(step + 1);
  const paths =
    side || exam
      ? ''
      : '<div class="steps" aria-label="Node objectives">' +
        n.steps
          .map((_, j) => {
            const passed = s.passed[index + ':' + j];
            const locked =
              j === last() && !cleared() && n.steps.slice(0, -1).some((_, a) => !s.passed[index + ':' + a]);
            return (
              '<button data-act="step" data-i="' +
              j +
              '" ' +
              (locked ? 'disabled' : '') +
              ' aria-label="Objective ' +
              (j + 1) +
              (locked ? ' locked' : passed ? ' cleared' : '') +
              '" class="' +
              (step === j ? 'on' : passed ? 'passed' : '') +
              '">' +
              (locked ? icon('lock') : passed ? icon('check') : j + 1) +
              '</button>'
            );
          })
          .join('') +
        '</div>';
  const objective = t.signature ? '<code>' + esc(t.signature) + '</code> ' : '';
  const description = esc(t.p || t.w || t.story).replace(
    /\b(HELLO WORLD|ACCESS GRANTED|LOADING|DONE)\b/g,
    '<code>$1</code>'
  );
  screen.innerHTML =
    '<div class="workspace">' +
    brief() +
    '<article class="work"><div class="objective"><div class="heading"><h2>' +
    icon('target') +
    number +
    '</h2>' +
    paths +
    '</div>' +
    '<p>' +
    objective +
    description +
    '</p>' +
    (!side && step === last() && index > 0 && index < 6 && !exam
      ? '<small>Add to ghostkey.py. Keep the previous output.</small>'
      : '') +
    sample(t) +
    '<p class="hint" id="tip" hidden>' +
    esc(t.hint || '') +
    '</p></div>' +
    '<div class="ide"><div class="filebar"><span class="filename">' +
    icon('code') +
    filename() +
    '</span>' +
    '<button data-act="reset" aria-label="Reset code" title="Reset code">' +
    icon('reset') +
    '</button>' +
    '<button data-act="expand" aria-label="Expand or restore editor" title="Expand or restore editor">' +
    icon('expand') +
    '</button></div>' +
    '<div class="source"><pre id="numbers" aria-hidden="true"></pre><pre id="paint" aria-hidden="true"></pre>' +
    '<textarea id="editor" aria-label="Python editor" spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off" wrap="off"></textarea></div>' +
    '<div class="actions">' +
    (t.hint && !exam ? button('tip', icon('bulb') + 'Hint', 'light') : '') +
    '<span id="editorTime" hidden></span><span class="shortcut">Ctrl + Enter</span><button id="run" class="primary" data-act="run">' +
    icon('play') +
    'Run code</button></div>' +
    '<div class="console"><div class="outputHead">' +
    icon('terminal') +
    'Console<span id="result"></span></div>' +
    '<pre id="log" role="status">Ready for input<span class="blink">_</span></pre></div></div></article></div>';
  const editor = $('editor');
  editor.value = s.drafts[slot()] ?? starter();
  editor.oninput = () => {
    clockRunning = true;
    showClock();
    edited();
    paint();
    if ($('run').dataset.act === 'next') {
      $('run').dataset.act = 'run';
      $('run').innerHTML = icon('play') + 'Run code';
      $('result').textContent = '';
      $('voice').textContent = current().lead;
    }
  };
  editor.onscroll = sync;
  editor.onkeydown = editKey;
  paint();
  const cursor = editor.value.endsWith('print("")') ? editor.value.length - 2 : editor.value.length;
  editor.setSelectionRange(cursor, cursor);
  if (editor.value.split('\n').length > 9) editor.scrollTop = editor.scrollHeight;
  if (!side && !cleared() && !exam && step !== last() && s.passed[slot()]) nextButton();
}
function paint() {
  const text = $('editor').value;
  $('paint').innerHTML = highlight(text) + '\n';
  $('numbers').textContent =
    Array.from({ length: text.split('\n').length }, (_, i) => i + 1).join('\n') + '\n';
  sync();
}
function sync() {
  $('numbers').scrollTop = $('paint').scrollTop = $('editor').scrollTop;
  $('paint').scrollLeft = $('editor').scrollLeft;
}
function editKey(e) {
  const editor = e.target;
  if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    $('run').click();
    return;
  }
  if (e.key === 'Tab' && e.shiftKey) return;
  if (!['Enter', 'Tab'].includes(e.key) || e.isComposing) return;
  e.preventDefault();
  const line = editor.value.slice(0, editor.selectionStart).split('\n').pop();
  const indent = line.match(/^ */)[0] + (line.trimEnd().endsWith(':') ? '    ' : '');
  const insert = e.key === 'Enter' ? '\n' + indent : '    ';
  if (!document.execCommand('insertText', false, insert)) {
    editor.setRangeText(insert, editor.selectionStart, editor.selectionEnd, 'end');
    editor.oninput();
  }
}
function nextButton() {
  $('run').dataset.act = 'next';
  const next = current().steps.findIndex((_, i) => !s.passed[index + ':' + i]);
  $('run').innerHTML = (next === last() ? 'Final objective' : 'Continue') + icon('next');
  const dot = document.querySelector('.steps .on');
  dot.innerHTML = icon('check');
  dot.setAttribute('aria-label', 'Objective ' + (step + 1) + ' cleared');
  $('voice').textContent = radio[index][step];
  if (next === last()) {
    const final = document.querySelector('.steps button:last-child');
    final.disabled = false;
    final.innerHTML = last() + 1;
    final.setAttribute('aria-label', 'Final objective');
  }
}

async function execute() {
  if (busy) return;
  busy = true;
  clockRunning = true;
  const startVersion = version,
    t = task();
  const code = $('editor').value;
  $('editor').readOnly = true;
  $('run').disabled = true;
  $('log').textContent = $('kernel').dataset.state === 'loading' ? 'Starting Python…' : 'Running…';
  $('result').textContent = '';
  $('log').className = '';
  const spec = { ...t, filename: filename() };
  if (t.cases) spec.cases = t.cases.map((c) => ({ ...c, label: caseLabel(t, c) }));
  const result = await run(code, spec);
  busy = false;
  if (startVersion !== version) return;
  $('run').disabled = false;
  $('editor').readOnly = false;
  const log = $('log');
  if (!result.ok) {
    effect(277, 196);
    log.className = 'bad';
    log.textContent = [result.case, result.error, result.output && 'Output\n' + result.output]
      .filter(Boolean)
      .join('\n\n');
    $('result').textContent = result.passed ? result.passed + ' passed · Try again' : 'Try again';
    log.scrollTop = 0;
    log.scrollIntoView({ block: 'nearest' });
    if (result.line) $('editor').scrollTop = Math.max(0, (result.line - 3) * 24);
    return;
  }
  effect(523, 659, 784);
  log.className = 'good';
  const example = result.returned ? 'Returned ' + result.returned : '';
  log.textContent =
    [result.output?.trimEnd(), result.signal, example].filter(Boolean).join('\n') ||
    (t.cases ? 'All checks passed.' : 'Finished without errors.');
  $('result').textContent = t.cases ? result.passed + '/' + t.cases.length + ' passed' : 'Success';
  s.drafts[slot()] = code;
  if (!side && !exam && step !== last()) log.scrollIntoView({ block: 'nearest' });
  if (side) {
    if (side.complete) side.complete();
  } else if (step !== last() && !exam) {
    s.passed[slot()] = 1;
    nextButton();
    const next = current().steps.findIndex((_, i) => !s.passed[index + ':' + i]);
    if (!cleared()) s.step = next;
    if ($('voice').getBoundingClientRect().bottom < 0) toast('Nyx · ' + radio[index][step]);
  } else {
    complete(code);
  }
  save();
}

function complete(code) {
  if (cleared()) return;
  const extra = !s.relaxed && (s.clocks[timerKey()] ?? duration()) > 0 ? bonus() : 0;
  s.bonuses[index] = extra;
  s.W += base() + extra;
  s.passed[index + ':' + last()] = 1;
  s.archive[index] = exam && current().exam ? prefix() + current().exam.s : code;
  s.node++;
  s.step = 0;
  effect(523, 659, 784, 1047);
  const final = finale(),
    summary = current().clear,
    earned = base() + extra;
  go();
  dialog(
    final ? 'Selene restored' : 'Node ' + pad(s.node) + ' cleared',
    '<div class="win"><div class="crest"><img src="ghost.svg" alt=""></div><p>' +
      esc(summary) +
      '</p><b>' +
      money(earned) +
      ' earned</b>' +
      (extra ? ' · Trace bonus +' + extra.toLocaleString('en-US') : '') +
      '</div>' +
      (final
        ? button('project', icon('down') + 'Get dispatch.py & data', 'primary')
        : button('close', 'Next · ' + esc(current().title) + icon('next'), 'primary')) +
      (s.node === 6 ? button('board', 'Contracts unlocked ' + icon('right'), 'light') : ''),
    'success'
  );
}

function answerCall() {
  s.call ??= { level: s.node, seed: Math.floor(Math.random() * 2 ** 32) };
  const call = incoming(s.call.level, s.callsDone, s.call.seed);
  side = {
    id: 'call',
    title: call.title,
    task: call.task,
    time: call.time,
    reward: call.reward,
    label: 'Emergency ' + pad(s.callsDone + 1),
    skill: 'Rapid response',
    manual:
      call.story +
      '\n\nYour first edit starts the clock. Finish in time to extend your streak. A late response still earns the base reward.',
    complete() {
      const timed = !s.relaxed && (s.clocks.call ?? duration()) > 0;
      const earned = base() + (timed ? bonus() : 0);
      s.streak = timed ? s.streak + 1 : 0;
      s.W += earned;
      s.callsDone++;
      delete s.clocks.call;
      delete s.drafts.call;
      s.call = null;
      side = null;
      render();
      dialog(
        'Call resolved',
        '<p>' +
          money(earned) +
          ' earned · ' +
          s.streak +
          ' in a row on time.</p>' +
          button('call', 'Answer next call', 'primary') +
          button('close', 'Return to board', 'light')
      );
    },
  };
  render();
  save();
}

function board() {
  const tabs = ['Contracts', 'Black market', 'Darknet'];
  let cards = '';
  if (tab === 0) {
    cards = contracts
      .map((c, i) => {
        if (!visible(c)) return '';
        const done = s.DN.includes(c.id);
        return (
          '<article><h2><b class="rank">' +
          c.r +
          '</b>' +
          esc(c.t) +
          '</h2><p>' +
          esc(c.tg) +
          '</p><small>' +
          esc(c.k) +
          '</small><div class="deal">' +
          money(coins(c)) +
          button('job', done ? 'Replay' : 'Take job', 'light', i) +
          '</div></article>'
        );
      })
      .join('');
    const sealed = contracts.filter((c) => !visible(c)).length;
    if (sealed)
      cards +=
        '<article><h2>' +
        icon('lock') +
        sealed +
        ' sealed jobs</h2><p>Buy leads on the Darknet or run Beacon and Wiretap from the black market to find more.</p>' +
        button('tab', 'Visit market ' + icon('right'), 'plain', 1) +
        '</article>';
  } else if (tab === 1) {
    cards = market
      .map(
        (t, i) =>
          '<article><h2>' +
          esc(t.n) +
          '</h2><p>' +
          esc(t.d) +
          '</p><div class="deal">' +
          (s.O[t.id]
            ? '<small>Installed</small>' + (t.use ? button('operate', 'Operate', 'light', i) : icon('check'))
            : money(t.p) + button('buy', 'Acquire', 'light', i)) +
          '</div></article>'
      )
      .join('');
  } else {
    cards = vendors
      .map((f, i) => {
        const c = contracts.find((c) => c.t === f.ct);
        return (
          '<article><h2>@' +
          esc(f.id) +
          '</h2><p>' +
          esc(f.q) +
          '</p><small>Rank ' +
          c.r +
          ' · ' +
          esc(c.k) +
          '</small><div class="deal">' +
          (visible(c) ? 'Purchased ' + icon('check') : money(f.p) + button('wire', 'Buy lead', 'light', i)) +
          '</div></article>'
        );
      })
      .join('');
  }
  const alert =
    tab === 0
      ? '<article class="incoming"><div><h2>' +
        icon('radio') +
        'Rapid response</h2><p>Changing rescue calls · ' +
        s.callsDone +
        ' resolved · ' +
        s.streak +
        ' on time in a row</p></div>' +
        button('call', s.call ? 'Resume call' : 'Answer call', 'primary') +
        '</article>'
      : '';
  screen.innerHTML =
    alert +
    '<div class="tabs">' +
    tabs.map((name, i) => button('tab', name, tab === i ? 'primary' : 'light', i)).join('') +
    '</div><div class="cards">' +
    cards +
    '</div>';
}
function purchase(item, contract) {
  if (contract ? visible(contract) : s.O[item.id]) return;
  if (s.W < item.p) return toast('Insufficient credits. Earn more on the campaign or take a job.');
  s.W -= item.p;
  if (contract) {
    s.U.push(contract.id);
    tab = 0;
  } else s.O[item.id] = 1;
  save();
  render();
  toast(contract ? 'Unlocked ' + contract.t : 'Installed ' + item.n);
}
function job(c) {
  side = {
    title: c.t,
    id: 'job:' + c.id,
    skill: c.k,
    task: c,
    label: 'Rank ' + c.r + ' · ' + coins(c) + ' credits',
    manual: c.lesson + (s.O.sniff ? '\n\nSuccess signal\n' + (c.has || c.x) : ''),
    complete() {
      const first = !s.DN.includes(c.id);
      if (first) {
        s.DN.push(c.id);
        s.W += coins(c);
      }
      side = null;
      render();
      toast(first ? 'Contract complete · +' + coins(c) + ' credits' : 'Replay complete');
    },
  };
  render();
}
function operate(t) {
  const u = t.use;
  if (!u || !s.O[t.id]) return;
  side = {
    title: t.n,
    id: 'tool:' + t.id,
    skill: 'Field manual',
    manual: u.manual,
    task: u,
    complete() {
      const runs = s.UU[t.id] || 0;
      s.UU[t.id] = runs + 1;
      const found = u.pool && contracts.find((c) => c.hid === u.pool && !visible(c));
      if (found) {
        s.U.push(found.id);
        toast('New contract · ' + found.t);
        tab = 0;
      } else {
        const value = u.pool ? 250 : Math.round(u.pay / (1 + runs * 0.5));
        s.W += value;
        toast('Logs sold · +' + value + ' credits');
      }
      side = null;
      render();
    },
  };
  render();
}

function toolkit() {
  const archive = nodes
    .map((n, i) =>
      Object.hasOwn(s.archive, i)
        ? '<article><h2>' +
          pad(i + 1) +
          ' · ' +
          esc(n.title) +
          '</h2><small>' +
          esc(n.skill) +
          '</small>' +
          '<div class="deal">' +
          button('go', 'Replay', 'plain', i) +
          button('download', icon('down') + 'Script', 'light', i) +
          '</div></article>'
        : ''
    )
    .join('');
  screen.innerHTML =
    '<div class="cards"><article><h2>' +
    icon('terminal') +
    'Scratchpad</h2><p>Experiment with Python in a clean workspace. Your draft stays here between runs.</p>' +
    button('scratch', 'Open editor', 'primary') +
    '</article><article><h2>' +
    icon('book') +
    'Field guide</h2><p>Look up examples from all four acts, including functions, files and command-line tools.</p>' +
    button('manual', 'Browse notes', 'light') +
    '</article>' +
    (s.node === nodes.length
      ? '<article><h2>Selene restored</h2><p>Your final program and a sample dispatch.</p>' +
        button('project', 'Get project', 'primary') +
        '</article>'
      : '') +
    '</div><h2 class="subtitle">Saved scripts</h2>' +
    (archive
      ? '<div class="cards">' + archive + '</div>'
      : '<p>Complete your first node to archive your script here.</p>');
}
function manual() {
  dialog(
    'Field guide',
    nodes
      .map(
        (n, i) =>
          '<details><summary>' +
          pad(i + 1) +
          ' · ' +
          esc(n.skill) +
          '</summary><p>' +
          esc(n.intel) +
          '</p><pre class="snippet">' +
          highlight(n.example) +
          '</pre></details>'
      )
      .join('')
  );
}
function project() {
  dialog(
    'Take your work with you',
    '<p>Save these three files in one folder. From that folder, run this command in a terminal with Python 3 installed.</p>' +
      '<pre class="snippet">python3 dispatch.py requests.csv stock.json plan.json</pre>' +
      '<p>Open plan.json to check the result. Try changing a quantity or adding an outpost and rerun the command.</p>' +
      '<div class="buttons">' +
      button('download', icon('down') + 'dispatch.py', 'primary', nodes.length - 1) +
      button('file', 'requests.csv', 'light', 0) +
      button('file', 'stock.json', 'light', 1) +
      '</div>'
  );
}
function settings() {
  dialog(
    'Save & settings',
    '<p>Node ' +
      pad(Math.min(nodes.length, s.node + 1)) +
      ' of ' +
      nodes.length +
      ' · ' +
      s.W +
      ' credits. Progress and drafts are saved in this browser.</p>' +
      '<div class="buttons">' +
      button('saveNow', 'Save now', 'primary') +
      button('export', 'Export key', 'light') +
      button('import', 'Import key', 'light') +
      '</div>' +
      '<textarea id="key" aria-label="Save key" placeholder="Export a key or paste one here to import" spellcheck="false"></textarea><p id="message" role="status"></p>' +
      '<h3>Display & pace</h3><div class="buttons">' +
      button('theme', s.th === 'bw' ? 'Full color' : 'Monochrome', 'light', 1) +
      (s.O.amb ? button('theme', s.th === 'amber' ? 'Full color' : 'Amber', 'light', 2) : '') +
      button('relax', s.relaxed ? 'Enable trace timer' : 'Play untimed', 'light') +
      '</div>' +
      button('wipe', 'Start over', 'plain danger')
  );
}
function resume(state) {
  s = state;
  go();
  save();
}
function bind(action, i, btn) {
  if (busy) return;
  switch (action) {
    case 'mission':
      go();
      break;
    case 'board':
      if (s.node < 6)
        return dialog(
          'Contracts offline',
          '<p>Clear node 06, The Crew, to unlock the contracts board, black market and Darknet. Your credits will carry over.</p>' +
            button('map', 'Mission map', 'primary')
        );
      tab = 0;
      side = null;
      page = 'board';
      render();
      break;
    case 'tools':
      side = null;
      page = 'tools';
      render();
      break;
    case 'back':
      side = null;
      render();
      break;
    case 'map':
      map();
      break;
    case 'go':
      if (i <= s.node) go(i);
      break;
    case 'step':
      if (!cleared()) s.step = i;
      step = i;
      exam = false;
      render();
      save();
      break;
    case 'exam':
      if (exam) return go();
      dialog(
        'Fast track · ' + current().title,
        '<p>Take one independent challenge to clear this node. Your guided drafts stay here if you want to return.</p>' +
          button('challenge', 'Start challenge', 'primary')
      );
      break;
    case 'challenge':
      exam = true;
      step = last();
      render();
      break;
    case 'next': {
      const next = cleared() ? step + 1 : current().steps.findIndex((_, j) => !s.passed[index + ':' + j]);
      step = Math.min(last(), next < 0 ? last() : next);
      if (!cleared()) s.step = step;
      render();
      save();
      if (innerWidth < 800) document.querySelector('.work').scrollIntoView();
      else $('editor').focus({ preventScroll: true });
      break;
    }
    case 'tip':
      $('tip').hidden = !$('tip').hidden;
      btn.setAttribute('aria-expanded', !$('tip').hidden);
      if (!$('tip').hidden) $('tip').scrollIntoView({ block: 'nearest' });
      break;
    case 'run':
      execute();
      break;
    case 'expand':
      document.body.classList.toggle('expanded');
      $('editor').focus();
      break;
    case 'reset':
      dialog(
        'Reset this editor?',
        '<p>Replace this draft with the starting code. Completed objectives stay cleared.</p>' +
          button('resetNow', 'Reset code', 'primary')
      );
      break;
    case 'resetNow':
      delete s.drafts[slot()];
      render();
      save();
      break;
    case 'manual':
      manual();
      break;
    case 'download':
      download(i === nodes.length - 1 ? 'dispatch.py' : 'ghostkey-' + pad(i + 1) + '.py', s.archive[i]);
      break;
    case 'project':
      project();
      break;
    case 'file': {
      const [name, text] = Object.entries(nodes.at(-1).steps.at(-1).cases[0].files)[i];
      download(name, text);
      break;
    }
    case 'scratch':
      side = {
        id: 'scratch',
        title: 'Scratchpad',
        skill: 'Free play',
        manual:
          'Test your own scripts with Python 3.12. Each run starts with fresh files. There is no interactive input here. Use variables for sample data.',
        task: { p: 'Try a new idea. Only run code you understand.', start: 'print("Hello, Selene!")\n' },
      };
      render();
      break;
    case 'call':
      answerCall();
      break;
    case 'tab':
      tab = i;
      board();
      break;
    case 'job':
      if (visible(contracts[i])) job(contracts[i]);
      break;
    case 'buy':
      purchase(market[i]);
      break;
    case 'wire':
      purchase(
        vendors[i],
        contracts.find((c) => c.t === vendors[i].ct)
      );
      break;
    case 'operate':
      operate(market[i]);
      break;
    case 'close':
      modal.close();
      break;
    case 'clock':
      clockInfo();
      break;
    case 'relax':
      s.relaxed = !s.relaxed;
      save();
      showClock();
      modal.close();
      break;
    case 'sound':
      s.sound = !s.sound;
      effect(523, 784);
      save();
      hud();
      break;
    case 'theme': {
      const name = i === 1 ? 'bw' : 'amber';
      s.th = s.th === name ? '' : name;
      hud();
      save();
      settings();
      break;
    }
    case 'save':
      settings();
      break;
    case 'saveNow':
      save();
      $('message').textContent = $('saved').textContent;
      break;
    case 'export': {
      const text = encode(s);
      $('key').value = text;
      $('key').select();
      $('message').textContent = 'Copy this key to keep a backup.';
      navigator.clipboard
        ?.writeText(text)
        .then(() => {
          if ($('message')) $('message').textContent = 'Key copied.';
        })
        .catch(() => {});
      break;
    }
    case 'import': {
      try {
        const incoming = decode($('key').value, nodes.length);
        if (!btn.dataset.confirm) {
          btn.dataset.confirm = $('key').value;
          $('message').textContent =
            'Import ' + incoming.node + ' cleared nodes and replace this save? Press Import key again.';
        } else if (btn.dataset.confirm === $('key').value) resume(incoming);
        else delete btn.dataset.confirm;
      } catch {
        $('message').textContent = 'Invalid key. Your current save is unchanged.';
      }
      break;
    }
    case 'wipe':
      dialog(
        'Start over?',
        '<p>This replaces all saved progress, scripts and credits in this browser. Export your key first to keep a backup.</p>' +
          button('wipeNow', 'Erase and restart', 'light danger')
      );
      break;
    case 'wipeNow':
      resume(fresh());
      break;
  }
}

async function start() {
  document.querySelectorAll('[data-icon]').forEach((el) => (el.outerHTML = icon(el.dataset.icon)));
  const [a, b] = await Promise.all(
    ['lessons', 'contracts'].map((name) => fetch('levels/' + name + '.json').then((r) => r.json()))
  );
  nodes = [...a.levels.map((n) => ({ ...n, steps: [...n.d, n.b] })), ...fieldwork];
  contracts = b.contracts;
  vendors = b.fixers;
  market = b.tools;
  contracts.forEach((c) => {
    c.id ??= c.t.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  });
  s = fresh();
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      s = restore(JSON.parse(raw), nodes.length);
      $('saved').textContent = 'Save loaded';
    }
  } catch {
    toast('Could not read the previous save.');
  }
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-act]');
    if (btn) bind(btn.dataset.act, Number(btn.dataset.i), btn);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.open) document.body.classList.remove('expanded');
  });
  document.addEventListener('visibilitychange', () => {
    lastTick = performance.now();
    if (document.hidden && saveTimer) save();
  });
  window.addEventListener('pagehide', () => {
    if (saveTimer) save();
  });
  window.addEventListener('storage', (event) => {
    if (event.key !== key || !event.newValue) return;
    clearTimeout(saveTimer);
    saveTimer = null;
    // A timer in an older tab must not overwrite the other tab's progress.
    clockRunning = false;
    toast('Progress changed in another tab. Reload to use that save.');
  });
  setInterval(tick, 250);
  go();
}
start().catch((error) => {
  console.error(error);
  screen.textContent = 'Game data could not load. Serve the game over HTTP and refresh the page.';
});
