(() => {
  const $ = id => document.getElementById(id);
  const { start, transfer, read, move, limits } = FirstLaw;
  const chamber = makeChamber($('chamber'));
  const lock = $('lock');
  const piston = $('piston');
  const label = $('drag-label');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let state = start, paused = reduced, transition, drag, lastAction;
  const epsilon = 1e-7;

  function display(s) {
    const { change, temperature, pressure } = read(s);
    $('temperature').textContent = Math.round(temperature);
    $('pressure').textContent = Math.round(pressure);
    $('volume').textContent = s.volume.toFixed(2);
    // Balance the displayed integers even near a fractional travel limit.
    const joules = n => (n < 0 ? '−' : '') + Math.abs(n) + ' J';
    $('change').textContent = joules(Math.round(change));
    $('heat').textContent = joules(Math.round(s.heat));
    $('work').textContent = joules(Math.round(s.heat) - Math.round(change));
    piston.value = s.volume;
    piston.setAttribute('aria-valuetext', s.volume.toFixed(2) + ' liters');
  }

  function explain() {
    const { kind, q, u } = lastAction || {};
    const energyStep = Math.abs(Math.round(u));
    const heat = Math.abs(Math.round(q));
    const work = heat - energyStep;
    let text;
    if (state.energy >= limits.maxU - epsilon || state.energy <= limits.minU + epsilon) {
      text = 'You reached the model’s temperature limit. Reverse the last step or reset to keep exploring.';
    } else if (!lock.checked && (state.volume >= limits.maxV - epsilon || state.volume <= limits.minV + epsilon)) {
      text = 'The piston reached the end of its travel. Lock it to keep changing the temperature at this volume, or move it back.';
    } else if (kind === 'compress') {
      text = 'Particles bounce faster off the descending piston. The piston does work on the gas, warming it without adding heat.';
    } else if (kind === 'expand') {
      text = 'Particles rebound more slowly from the rising piston. The gas spends some of its own energy doing work, so it cools.';
    } else if (kind === 'add') {
      text = lock.checked
        ? 'All ' + heat + ' J stayed in the gas this step. The particles hit the walls harder, raising the pressure, but the piston didn’t move.'
        : 'This step added ' + heat + ' J. Lifting the piston took ' + work + ' J. The other ' + energyStep + ' J stayed in the gas, so the particles move faster.';
    } else if (kind === 'remove') {
      text = lock.checked
        ? 'With the piston locked, no work was done. The gas lost ' + heat + ' J this step, so particles slowed down and pressure fell.'
        : 'This step removed ' + heat + ' J as heat. The piston moved down, putting ' + work + ' J back in as work. The gas lost only ' + energyStep + ' J.';
    } else if (lock.checked) {
      text = 'The particles still push on the piston. With no movement they do no work, so any heat you add stays in the gas.';
    } else {
      text = 'Try adding heat. Some energy speeds up the gas particles, and the rest lifts the piston. What changes if you lock it?';
    }
    $('explain').textContent = text;
  }

  function controls() {
    const { energy, volume } = state;
    const locked = lock.checked;
    piston.disabled = locked;
    icon(label.querySelector('svg'), locked ? 'lock' : 'move');
    label.querySelector('span').textContent = locked ? 'Locked' : 'Drag piston';
    icon(document.querySelector('.lock svg'), locked ? 'lock' : 'unlock');
    $('compress').disabled = locked || volume - move(state, volume - 1).volume < epsilon;
    $('expand').disabled = locked || move(state, volume + 1).volume - volume < epsilon;
    $('add').disabled = transfer(state, 100, locked).energy - energy < epsilon;
    $('remove').disabled = energy - transfer(state, -100, locked).energy < epsilon;
    explain();
  }

  function announce() {
    $('result').textContent = 'Energy change ' + $('change').textContent + ', heat ' + $('heat').textContent
      + ', work ' + $('work').textContent + '. Temperature ' + $('temperature').textContent + ' kelvin. ' + $('explain').textContent;
  }

  function finish() {
    transition = null;
    display(state);
    controls();
    announce();
  }

  // Each animation samples the same thermodynamic path as its endpoint.
  function act(kind, guided = false) {
    const from = state;
    const heatStep = kind === 'add' || kind === 'remove';
    const locked = lock.checked;
    const target = heatStep
      ? transfer(from, kind === 'add' ? 100 : -100, locked)
      : move(from, from.volume + (kind === 'expand' ? 1 : -1));
    if (Math.abs(target.energy - from.energy) < epsilon) return;
    state = target;
    const q = target.heat - from.heat;
    lastAction = { kind, q, u: target.energy - from.energy };
    controls();
    if (paused) return finish();
    transition = {
      start: performance.now(), duration: guided ? 1250 : 550, direction: Math.sign(q), work: Math.sign(target.volume - from.volume),
      sample: t => heatStep
        ? transfer(from, q * t, locked)
        : move(from, from.volume + (target.volume - from.volume) * t)
    };
  }

  let previous = performance.now();
  function frame(time) {
    const dt = Math.min(.045, (time - previous) / 1000);
    previous = time;
    let current = state, pulse = 0, lift = 0;
    if (transition) {
      const t = Math.max(0, (time - transition.start) / transition.duration);
      if (t >= 1) finish();
      else {
        current = transition.sample(t * t * (3 - 2 * t));
        pulse = transition.direction * Math.sin(Math.PI * t);
        lift = transition.work * Math.sin(Math.PI * t);
        display(current);
      }
    }
    chamber.draw(current, paused ? 0 : dt, pulse, lift);
    requestAnimationFrame(frame);
  }

  // Use native clicks for single steps and a long press for repeated steps.
  let repeat, held;
  function release() {
    clearTimeout(repeat);
    held = null;
  }
  for (const kind of ['add', 'remove', 'compress', 'expand']) {
    const button = $(kind);
    let repeated = false;
    button.onpointerdown = e => {
      if (e.button || !e.isPrimary || drag) return;
      release();
      repeated = false;
      held = e.pointerId;
      button.setPointerCapture(held);
      repeat = setTimeout(function step() {
        if (button.disabled) return;
        repeated = true;
        act(kind);
        repeat = setTimeout(step, 575);
      }, 350);
    };
    button.onclick = e => {
      if (!drag && (!repeated || e.detail === 0)) act(kind);
      repeated = false;
    };
    button.oncontextmenu = e => e.preventDefault();
  }
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
    document.addEventListener(type, e => { if (e.pointerId === held) release(); });
  }
  window.addEventListener('blur', release);
  document.addEventListener('visibilitychange', release);

  function setPause(value) {
    paused = value;
    $('live').textContent = paused ? 'Paused' : 'Live';
    $('live').classList.toggle('paused', paused);
    icon($('pause').querySelector('svg'), paused ? 'play' : 'pause');
    $('pause').title = paused ? 'Resume animation' : 'Pause animation';
    $('pause').setAttribute('aria-label', $('pause').title);
    finish();
  }
  $('pause').onclick = () => setPause(!paused);
  lock.onchange = () => {
    lastAction = null;
    drag = null;
    finish();
  };

  function setVolume(origin, volume) {
    state = move(origin, volume);
    lastAction = state.volume === origin.volume ? null : { kind: state.volume < origin.volume ? 'compress' : 'expand' };
    display(state);
    controls();
  }
  piston.onpointerdown = e => {
    if (e.button || !e.isPrimary || lock.checked) return;
    e.preventDefault(); // the native slider runs horizontally, the piston runs vertically
    release();
    finish();
    drag = { state, y: e.clientY, id: e.pointerId };
    piston.setPointerCapture(e.pointerId);
  };
  piston.onpointermove = e => {
    if (drag?.id !== e.pointerId) return;
    const volume = drag.state.volume + (drag.y - e.clientY) * chamber.litersPerPixel();
    setVolume(drag.state, Math.round(volume * 100) / 100);
  };
  piston.onlostpointercapture = () => { drag = null; announce(); };
  piston.oninput = () => {
    if (!drag) {
      transition = null;
      setVolume(state, piston.valueAsNumber);
      announce();
    }
  };
  function reset() {
    release();
    drag = null;
    guide.dismiss();
    lock.checked = false;
    state = start;
    lastAction = null;
    finish();
  }
  $('reset').onclick = reset;

  const lessons = [
    {
      title: 'Can heat stay entirely in the gas?',
      setup: 'Lock the piston and add 100 J. How much energy will the gas gain?',
      choices: ['0 J', '60 J', '100 J'], answer: 2, kind: 'add', locked: true,
      why: 'The piston feels a force but travels no distance. All 100 J goes into particle motion, raising the temperature from 300 K to 340 K.'
    },
    {
      title: 'What if the piston can rise?',
      setup: 'Start over and add the same 100 J to a free piston. How will the temperature rise compare with the locked case?',
      choices: ['Less than 40 K', 'Exactly 40 K', 'More than 40 K'], answer: 0, kind: 'add',
      why: 'The gas uses 40 J to lift the piston. Only 60 J stays in the gas, so its temperature rises by 24 K instead of 40 K.'
    },
    {
      title: 'Can the gas warm up without heat?',
      setup: 'Push the piston down from 5 L to 4 L without letting heat in or out. What happens to the temperature?',
      choices: ['It falls', 'It stays at 300 K', 'It rises'], answer: 2, kind: 'compress',
      why: 'The moving piston hits particles like a bat hitting a ball. They rebound faster. The gas gains energy through work alone, just as air warms in a bicycle pump.'
    },
    {
      title: 'What pays for the lift?',
      setup: 'Let the gas push the piston up from 5 L to 6 L with no heat exchange. How does the gas supply the work?',
      choices: ['It draws on its internal energy', 'It creates energy', 'No work is needed'], answer: 0, kind: 'expand',
      why: 'Particles lose speed as they bounce off the retreating piston. Every joule of work the gas does comes out of its internal energy, so it cools.'
    }
  ];
  const guide = makeGuide(lessons, lesson => {
    reset();
    lock.checked = !!lesson.locked;
    act(lesson.kind, true);
  });

  const saved = labSession('first-law', () => ({
    state, paused, locked: lock.checked, lastAction, ...guide.save()
  }));
  if (saved?.state) {
    ({ state, paused, lastAction } = saved);
    lock.checked = saved.locked;
    guide.restore(saved);
  }
  setPause(paused);
  requestAnimationFrame(frame);
})();
