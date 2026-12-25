(() => {
  const $ = id => document.getElementById(id);
  const { prepare, read, advance } = SecondLaw;
  const draw = makeChambers(document.querySelector('canvas'));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const inputA = $('start-a'), inputB = $('start-b');
  const lab = document.querySelector('.lab');
  const number = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
  const bars = ['change-a', 'change-b', 'change-total'].map(id => ({
    value: $(id).querySelector('strong'),
    fill: $(id).querySelector('i')
  }));
  let start, moved, connected, paused = reduced, range, pulseUntil = 0;

  function explain() {
    const hot = start.a > start.b ? 'A' : 'B';
    const cold = hot === 'A' ? 'B' : 'A';
    if (start.limit === 0) {
      return 'Both gases are equally warm. They still have moving particles. In contact, they exchange energy equally on average, so there’s no net heat flow.';
    }
    if (moved === start.limit) {
      return 'Both gases reached ' + (start.a + start.b) / 2 + ' K. Total energy stayed constant. Total entropy reached its maximum, so there’s no net heat flow.';
    }
    if (moved === 0) {
      return 'These gases are isolated from the outside, so their total entropy can only rise or stay the same. Try a 100 J step.';
    }
    return 'The heat transferred is a larger share of gas ' + cold + '’s starting energy. It gains more entropy than ' + hot + ' loses, so total entropy rises.';
  }

  function readings() {
    const state = read(start, moved);
    const reference = [state.entropyA, state.entropyB, state.entropy];
    const decimals = state.entropy < .1 && moved > 0 ? 3 : 2;
    reference.forEach((change, i) => {
      const size = Math.abs(change) / range * 50;
      const { fill, value } = bars[i];
      fill.style.left = (change < 0 ? 50 - size : 50) + '%';
      fill.style.width = size + '%';
      const sign = change > 0 ? '+' : change < 0 ? '−' : '';
      value.textContent = sign + Math.abs(change).toFixed(decimals);
    });
    for (const gas of ['a', 'b']) {
      const temp = $('temp-' + gas);
      temp.textContent = Math.round(state[gas]) + ' K';
      temp.parentElement.style.setProperty('--temperature', temperatureColor(state[gas]));
    }
    const energyA = Math.round(state.energyA);
    const total = Math.round(state.energyA + state.energyB);
    $('energy-a').textContent = number.format(energyA);
    $('energy-b').textContent = number.format(total - energyA);
    $('total-energy').textContent = number.format(total);
    $('transfer').textContent = number.format(moved) + ' J';
    $('transfer-label').textContent = moved === 0 ? 'Heat moved' : (start.direction === 1 ? 'A → B' : 'B → A');
    return state;
  }

  function controls() {
    const end = moved === start.limit;
    const mode = !connected ? 'Insulated' : end ? 'Balanced' : paused ? 'Paused' : 'Heat flow';
    $('contact').textContent = mode;
    $('live').textContent = paused ? 'Paused' : 'Live';
    $('live').classList.toggle('paused', paused);
    icon($('pause').querySelector('svg'), paused ? 'play' : 'pause');
    $('pause').title = paused ? 'Resume animation' : 'Pause animation';
    $('pause').setAttribute('aria-label', $('pause').title);
    const replay = end && start.limit > 0;
    $('run').querySelector('span').textContent = replay ? 'Replay' : connected ? 'Insulate' : 'Let heat flow';
    icon($('run').querySelector('svg'), replay ? 'reset' : connected ? 'lock' : 'play');
    $('advance').disabled = end || (connected && !paused);
    $('advance').querySelector('span').textContent = !end && start.limit - moved < 100 ? 'Finish' : 'Step 100 J';
    $('explain').textContent = explain();
    const state = readings();
    $('result').textContent = mode + '. Gas A ' + Math.round(state.a) + ' K. Gas B ' + Math.round(state.b)
      + ' K. Total entropy change ' + state.entropy.toFixed(3) + ' joules per kelvin. ' + $('explain').textContent;
  }

  function setup(a, b) {
    start = prepare(a, b);
    const end = read(start, start.limit);
    range = Math.max(Math.abs(end.entropyA), Math.abs(end.entropyB), .001);
    moved = 0;
    connected = false;
    pulseUntil = 0;
    for (const [gas, input] of [['a', inputA], ['b', inputB]]) {
      input.value = start[gas];
      const color = temperatureColor(start[gas]);
      input.parentElement.querySelector('output').value = input.value + ' K';
      input.parentElement.style.setProperty('--temperature', color);
      lab.style.setProperty('--' + gas, color);
    }
    guide.dismiss();
    controls();
  }

  function step() {
    moved = Math.min(moved + 100, start.limit);
    connected = moved === start.limit;
    if (!paused && !connected) pulseUntil = performance.now() + 550;
    controls();
  }

  function run() {
    if (moved === start.limit && start.limit) moved = 0;
    else connected = !connected;
    if (connected && paused && !reduced) paused = false;
    // A learner who prefers reduced motion can still run to the endpoint,
    // or use individual steps to inspect intermediate states.
    if (connected && paused && reduced) moved = start.limit;
    pulseUntil = 0;
    controls();
  }
  inputA.oninput = inputB.oninput = () => setup(inputA.valueAsNumber, inputB.valueAsNumber);
  $('swap').onclick = () => setup(start.b, start.a);
  $('reset').onclick = () => setup(start.a, start.b);
  $('run').onclick = run;
  $('advance').onclick = step;
  $('pause').onclick = () => {
    paused = !paused;
    pulseUntil = 0;
    controls();
  };

  const lessons = [
    {
      title: 'Which way will heat flow?',
      setup: 'Gas A starts at 600 K and gas B at 200 K. Connect them for a single 100 J step. What happens?',
      choices: ['A gives energy to B', 'B gives energy to A', 'Neither gas changes'], answer: 0,
      a: 600, b: 200, step: true,
      why: 'Particles in A move faster on average. Collisions with the conducting link transfer more energy toward B than back toward A. A cools by 10 K and B warms by 10 K.'
    },
    {
      title: 'Does entropy cancel out?',
      setup: 'Swap the starting temperatures. Now B gives 100 J to A. The energy changes cancel exactly. What happens to the total entropy?',
      choices: ['It decreases', 'It stays the same', 'It increases'], answer: 2,
      a: 200, b: 600, step: true,
      why: 'Cold gas A gains about 0.49 J/K while hot gas B loses only 0.17 J/K. A joule changes entropy more at a lower temperature. The pair gains about 0.32 J/K.'
    },
    {
      title: 'Where will the temperatures meet?',
      setup: 'Start A at 600 K and B at 200 K. Both gases need the same amount of energy per degree. Let heat flow until they balance.',
      choices: ['Both reach 200 K', 'Both reach 400 K', 'Both reach 600 K'], answer: 1,
      a: 600, b: 200,
      why: 'The gases meet halfway. Transferring 2,000 J cools A by 200 K and warms B by 200 K. The pair still has 8,000 J, spread more evenly.'
    },
    {
      title: 'What keeps happening at equilibrium?',
      setup: 'Both gases are at 400 K. Put them in thermal contact. What will you see?',
      choices: ['All particles stop', 'One side steadily heats up', 'Particles move, with no net heat flow'], answer: 2,
      a: 400, b: 400,
      why: 'Energy still crosses in both directions. At equal temperatures the two rates balance on average. The particles keep moving even though the readings stay steady.'
    }
  ];
  const guide = makeGuide(lessons, lesson => {
    setup(lesson.a, lesson.b);
    if (lesson.step) step();
    else run();
  });

  const counter = makeCounter(document.querySelector('.counter'));
  const saved = labSession('second-law', () => ({
    a: start.a, b: start.b, moved, connected, paused, tokens: counter.save(), ...guide.save()
  }));
  setup(saved?.a ?? 600, saved?.b ?? 200);
  if (saved) {
    ({ moved, connected, paused } = saved);
    guide.restore(saved);
    counter.restore(saved.tokens);
    controls();
  }

  let previous = performance.now();
  function frame(time) {
    const dt = paused ? 0 : Math.max(0, Math.min(.08, (time - previous) / 1000));
    previous = time;
    let state;
    if (connected && moved < start.limit && dt) {
      const first = moved === 0;
      moved = advance(start, moved, dt);
      if (first || moved === start.limit) controls();
      state = readings();
    } else state = read(start, moved);
    draw(state, connected || time < pulseUntil, Math.min(dt, .04));
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
