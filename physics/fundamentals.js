(() => {
  const $ = id => document.getElementById(id);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Keep the return destination when the learner browses several topics.
  const from = new URLSearchParams(location.search).get('from');
  const source = demos.find(demo => demo.id === from);
  if (source) {
    for (const link of document.querySelectorAll('a[href="index.html#resume"]')) link.href = source.page + '#resume';
  }

  const topics = {
    energy: {
      name: 'Energy', example: 'track', question: 'What is energy?',
      intro: 'Energy measures the capacity to cause change. A ball held high has stored energy because gravity can set it moving. Slide the ball along this frictionless track. Can you make its 10 joules disappear?',
      connection: 'At the bottom, the ball has traded height for speed. On the way up, it trades speed for height. The total stays the same. In both labs, the gas’s internal energy (U) comes from the random motion of its particles. In the first lab, they can spend some of that energy lifting a piston.'
    },
    joules: {
      name: 'Joules', example: 'lift', question: 'How much is one joule?',
      intro: 'A joule (J) measures an amount of energy. Lift 100 grams, about the mass of a small apple, by one meter. That takes about one joule of work against gravity. Try lifting twice the mass or twice as high.',
      connection: 'On Earth, gravity pulls on each kilogram with about 9.8 newtons of force. A one-newton push over one meter transfers one joule. For scale, lifting a 10 kg suitcase about a meter takes roughly 100 J, the energy in one heat step in the lab.'
    },
    temperature: {
      name: 'Temperature', example: 'box', question: 'What does temperature tell us?',
      intro: 'In an ideal gas, temperature tells you about the average energy of a particle’s random motion. Turn the temperature up. The particles move faster, even though the sample contains exactly the same number of them.',
      connection: 'Kelvin (K) starts at absolute zero. Going from 300 K to 600 K doubles the average energy of motion. Internal energy counts all the particles together. Two identical samples at 300 K have twice the total energy of one, but the same temperature.'
    },
    volume: {
      name: 'Volume', example: 'box', question: 'How much room does the gas have?',
      intro: 'Volume measures the space the gas fills. A liter (L) is the space inside a cube 10 cm on each side. The gas in the piston lab starts with as much room as five one-liter bottles. Move the lid by changing the volume.',
      connection: 'Halve the space at a fixed temperature. The particles keep their average speed, but meet the walls more often. That doubles the pressure. Here we hold temperature steady by letting heat escape during compression. In the lab, hand compression keeps that energy in the gas.'
    },
    pressure: {
      name: 'Pressure', example: 'box', question: 'Why does a gas push?',
      intro: 'A single particle gives the wall a tiny push when it bounces. Many impacts add up to a steady force. Pressure is that force divided by the area it acts on. Try doubling the temperature, then doubling the volume.',
      connection: 'Faster particles hit harder and more often. More space spreads the impacts out. The two changes cancel, so pressure returns to 100 kilopascals (kPa), about the pressure of the air around you. One kPa is 1,000 newtons per square meter.'
    },
    heat: {
      name: 'Heat', example: 'budget', question: 'Does heat always raise temperature?',
      intro: 'Heat is energy crossing a boundary because of a temperature difference. A hot plate transfers energy to a cooler gas through collisions. Give the gas the same amount of heat twice, once with the piston free and once with it locked.',
      connection: 'In these two cases the gas warms by different amounts. In principle, if a gas does as much work as the heat it receives, its temperature can stay constant. Heat measures energy in transit. Temperature tells you about the gas itself.'
    },
    piston: {
      name: 'Piston', example: 'collision', question: 'What does the piston do?',
      intro: 'Think of the sliding seal in a bicycle pump. It changes the space available to the gas without letting particles escape. Here the cylinder is on its side. Watch a particle hit the seal when you compress, lock or expand.',
      connection: 'A locked piston takes the push without moving. A free piston can rise when heating makes the gas push harder. It rises until the gas pressure again balances the load. In the lab, dragging the piston changes that load without adding heat.'
    },
    work: {
      name: 'Work', example: 'collision', question: 'Why does compression warm a gas?',
      intro: 'A moving bat can send a ball back faster. The piston does the same thing to gas particles. Try each piston motion. Compare the speed before and after a bounce in this simplified, head-on collision.',
      connection: 'A force transfers energy as work when it moves something along its direction. A stationary wall can exert force without doing work. When gas pushes a piston outward, the particles lose energy. When the piston pushes inward, the particles gain energy.'
    },
    'first-law': {
      name: 'First law', example: 'budget', question: 'Why is ΔU = Q − W?',
      intro: 'Energy can change form or move, but it can’t be created or destroyed. Draw a boundary around the gas. Heat entering (Q) adds energy. Work the gas does on the piston (W) takes energy out. The difference is the change in internal energy (ΔU).',
      connection: 'The piston lab shows totals since reset. For that sample of monatomic ideal gas, U starts at 750 J and its change ΔU starts at zero. When you compress the gas, work by the gas is negative. Subtracting that negative adds energy. For example, if the piston does 50 J of work on the gas with no heat exchange, ΔU = 0 − (−50) = 50 J.'
    },
    'second-law': {
      name: 'Second law', example: 'direction-test', question: 'Why can’t heat flow backward on its own?',
      intro: 'The first law tells us how much energy there is. The second tells us which way change can happen. In an isolated system, total entropy cannot decrease (ΔS ≥ 0). Test two proposals for moving 100 J between gases at 600 K and 200 K.',
      connection: 'The gases are isolated as a pair. One gas can lose entropy as long as the other gains at least as much. When their temperatures match, total entropy is at its maximum. Energy still passes both ways, but neither side gains on average.'
    },
    entropy: {
      name: 'Entropy', example: 'arrangements', question: 'What does entropy measure?',
      intro: 'A thermometer gives you one number. It leaves out the speeds and positions of individual particles. Entropy measures how many microscopic arrangements fit what you can observe. More possible arrangements mean higher entropy.',
      connection: 'With eight tokens, use the slider to put them all in A. Only one arrangement fits. A four-four split has 70 arrangements. Each assignment is equally likely, so near-even splits are common. In a real gas, there are so many particles that a large imbalance almost never returns on its own.'
    },
    microstates: {
      name: 'Microstates', example: 'arrangements', question: 'How can one split have 70 different versions?',
      intro: 'In this counting game a microstate says exactly which numbered tokens are in A and which are in B. A macrostate tells you only how many are on each side. Shuffle a few times and look for the same counts with different numbers in each color.',
      connection: 'Each of eight tokens has two possible destinations, giving 2⁸ = 256 assignments. The height of each bar counts assignments for one split. With 32 tokens, the fraction near the middle grows. This is an analogy for sharing energy. No gas particles cross the link in the lab.'
    },
    units: {
      name: 'Joules per kelvin', example: 'kelvin', question: 'Why measure entropy in J/K?',
      intro: 'The same 100 J makes a bigger relative change to a cold gas. For a small energy gain at fixed volume, the entropy gain is roughly the energy gained divided by the absolute temperature. That gives joules per kelvin (J/K).',
      connection: 'Here each gas takes 10 J to warm by 1 K. A 10 K rise from 200 K is a 5% increase, compared with about 1.7% from 600 K. For the exact change, we account for the changing temperature throughout the step using ΔS = C ln(T final / T initial), where C is the heat capacity.'
    },
    refrigerator: {
      name: 'Refrigerators', example: 'pump', question: 'How does a fridge move heat from cold to hot?',
      intro: 'A fridge uses electrical work to move energy into a warmer room. Feel the warmth near its coils. The room gets both the energy removed from the food and the energy supplied to the motor. Change the inside temperature while the room stays at 300 K.',
      connection: 'This is the best possible performance between two fixed temperatures. In the ideal limit, the room gains exactly the entropy the cold space loses. Real fridges require more work and increase total entropy. A wider temperature gap makes the same cooling job harder.'
    }
  };

  function split(id, fraction, total = 1) {
    const [left, right] = $(id).querySelectorAll('.split i');
    left.style.width = 100 * fraction * total + '%';
    right.style.width = 100 * (1 - fraction) * total + '%';
  }

  $('position').oninput = () => {
    const x = $('position').valueAsNumber / 100;
    // Offset the center one radius along the normal to the track.
    const slope = (1 - 2 * x) * 520 / 330;
    const radiusY = 14 / Math.hypot(1, slope);
    const centerY = 165 - 130 * (2 * x - 1) ** 2 - radiusY;
    const fraction = (151 - centerY) / (151 - 35 + 14 / Math.hypot(1, 520 / 330));
    const ball = $('ball-position');
    ball.setAttribute('cx', 25 + x * 330 + slope * radiusY);
    ball.setAttribute('cy', centerY);
    split('track', fraction);
    $('stored').value = 'Stored ' + (10 * fraction).toFixed(1) + ' J';
    $('motion').value = 'Motion ' + (10 - 10 * fraction).toFixed(1) + ' J';
  };

  function output(id, text) {
    document.querySelector('output[for="' + id + '"]').value = text;
  }
  $('height').oninput = $('mass').oninput = () => {
    const m = $('mass').valueAsNumber;
    const h = $('height').valueAsNumber;
    output('height', h.toFixed(1) + ' m');
    output('mass', Math.round(m * 1000) + ' g');
    $('mass-value').textContent = m.toFixed(1) + ' kg';
    $('weight').setAttribute('transform', 'translate(0 ' + (189 - 70 * h) + ')');
    $('lift-energy').textContent = (m * 9.8 * h).toFixed(2) + ' J';
  };

  function select(group, button) {
    for (const option of $(group).children) option.setAttribute('aria-pressed', option === button);
    return Number(button.value);
  }
  let fixed = false;
  $('input-heat').oninput = () => {
    const heat = $('input-heat').valueAsNumber;
    const state = FirstLaw.transfer(FirstLaw.start, heat, fixed);
    const result = FirstLaw.read(state);
    output('input-heat', heat + ' J');
    $('spent').value = 'Work ' + Math.round(result.work) + ' J';
    $('kept').value = 'Energy gain ' + Math.round(result.change) + ' J';
    split('budget', heat ? result.work / heat : 0, heat / 500);
    $('distance').textContent = fixed
      ? 'The piston moves no distance, so all the added energy stays in the gas.'
      : 'The gas expands by ' + (state.volume - FirstLaw.start.volume).toFixed(2)
        + ' L against 100 kPa. Pressure times volume change gives ' + Math.round(result.work) + ' J of work.';
    $('rise').textContent = 'The temperature rises by ' + Math.round(result.temperature - 300) + ' K.';
  };
  for (const option of $('piston-mode').children) {
    option.onclick = () => {
      fixed = Boolean(select('piston-mode', option));
      $('input-heat').oninput();
    };
  }

  // A heavy wall moving at u reflects a head-on particle from v to 2u - v.
  let wallVelocity, animation;
  function bounce(play) {
    cancelAnimationFrame(animation);
    const start = performance.now();
    function paint(now) {
      const t = play ? Math.min(1.5, (now - start) / 1000 - 1.5) : 1.5;
      const velocity = t < 0 ? 6 : 2 * wallVelocity - 6;
      $('projectile').setAttribute('cx', 224 + t * velocity * 15);
      $('bat').setAttribute('transform', 'translate(' + (234 + t * wallVelocity * 15) + ')');
      if (t < 1.5) animation = requestAnimationFrame(paint);
    }
    paint(start);
  }
  for (const option of $('direction').children) {
    option.onclick = () => {
      wallVelocity = select('direction', option);
      $('outgoing').textContent = 'Out ← ' + (6 - 2 * wallVelocity) + ' m/s';
      $('impact').textContent = [
        'The piston gives energy to the particle.',
        'The particle keeps its speed.',
        'The particle gives energy to the piston.'
      ][wallVelocity + 1];
      bounce(!reduced);
    };
  }
  $('replay').onclick = () => bounce(true);

  const dots = Array.from({ length: 26 }, () => {
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('r', 3.8);
    circle.setAttribute('fill', '#5cdbfa');
    $('dots').append(circle);
    const angle = Math.random() * Math.PI * 2;
    return { circle, x: Math.random() * 160, y: Math.random() * 54, dx: Math.cos(angle), dy: Math.sin(angle) };
  });
  let gasHeight, speed, lastTime;
  let stop = reduced;
  function particles(now) {
    const dt = stop ? 0 : Math.min(.05, (now - lastTime) / 1000);
    lastTime = now;
    for (const p of dots) {
      p.x += p.dx * dt * speed;
      p.y += p.dy * dt * speed;
      if (p.x < 0 || p.x > 166) p.dx *= -1;
      if (p.y < 0 || p.y > gasHeight - 10) p.dy *= -1;
      p.x = Math.min(166, Math.max(0, p.x));
      p.y = Math.min(gasHeight - 10, Math.max(0, p.y));
      p.circle.setAttribute('cx', 27 + p.x);
      p.circle.setAttribute('cy', 169 - p.y);
    }
    if (!stop) animation = requestAnimationFrame(particles);
  }
  function startBox() {
    cancelAnimationFrame(animation);
    $('motion-toggle').textContent = stop ? 'Play particles' : 'Pause particles';
    lastTime = performance.now();
    particles(lastTime);
  }
  $('motion-toggle').onclick = () => { stop = !stop; startBox(); };
  $('temp').oninput = $('size').oninput = () => {
    const temp = $('temp').valueAsNumber;
    const size = $('size').valueAsNumber;
    output('temp', temp + ' K');
    output('size', size + ' L');
    speed = 80 * Math.sqrt(temp / 300);
    gasHeight = size * 14.8;
    $('box-gas').setAttribute('y', 174 - gasHeight);
    $('box-gas').setAttribute('height', gasHeight);
    $('box-lid').setAttribute('y', 165 - gasHeight);
    const energy = FirstLaw.start.energy * temp / 300;
    $('box-p').textContent = Math.round(FirstLaw.read({ energy, volume: size }).pressure) + ' kPa';
    $('box-u').textContent = energy + ' J';
    startBox();
  };

  makeCounter(document.querySelector('.counter'));
  for (const option of $('proposal').children) {
    option.onclick = () => {
      const q = select('proposal', option);
      const result = SecondLaw.exchange(SecondLaw.prepare(600, 200), q);
      $('hot-side').textContent = '600 → ' + result.a + ' K';
      $('cold-side').textContent = '200 → ' + result.b + ' K';
      $('proposed-energy').value = (result.energyA + result.energyB).toLocaleString('en-US') + ' J';
      $('proposed-entropy').value = (result.entropy > 0 ? '+' : '−') + Math.abs(result.entropy).toFixed(3) + ' J/K';
      $('verdict').textContent = q > 0
        ? 'This happens spontaneously. The cold gas gains more entropy than the hot gas loses.'
        : 'This proposal conserves energy, but it would lower total entropy. Moving heat this way needs outside help, like the motor of a fridge.';
    };
  }
  $('sample-temp').oninput = () => {
    const initial = $('sample-temp').valueAsNumber;
    output('sample-temp', initial + ' K');
    const state = SecondLaw.exchange(SecondLaw.prepare(initial, initial), -100);
    $('unit-change').value = '+' + state.entropyA.toFixed(3) + ' J/K';
  };
  $('fridge-temp').oninput = () => {
    const cold = $('fridge-temp').valueAsNumber;
    output('fridge-temp', cold + ' K');
    const { work, delivered } = SecondLaw.refrigerator(cold, 300, 100);
    $('work-in').value = work.toFixed(1) + ' J';
    $('heat-out').value = delivered.toFixed(1) + ' J';
    split('pump', work / delivered);
    $('fridge-explanation').textContent = 'The room receives ' + work.toFixed(1) + ' J more than the fridge removes from its contents. That extra energy comes from the work input.';
  };

  const ids = Object.keys(topics);
  for (const id of ids) {
    const link = document.createElement('a');
    link.href = '#' + id;
    link.textContent = topics[id].name;
    $('topics').append(link);
    $('topic-select').add(new Option(link.textContent, id));
  }
  $('topic-select').onchange = () => { location.hash = $('topic-select').value; };

  function render() {
    cancelAnimationFrame(animation);
    const id = ids.includes(location.hash.slice(1)) ? location.hash.slice(1) : ids[0];
    const topic = topics[id];
    const next = ids[(ids.indexOf(id) + 1) % ids.length];
    document.title = topic.name + ' · Fundamentals · Physics Lab';
    $('heading').textContent = topic.question;
    $('intro').textContent = topic.intro;
    $('connection').textContent = topic.connection;
    $('topic-select').value = id;
    for (const link of $('topics').children) {
      if (link.hash === '#' + id) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    $('next-topic').href = '#' + next;
    $('next-topic').querySelector('span').textContent = 'Next · ' + topics[next].name;
    for (const panel of document.querySelectorAll('.example')) panel.hidden = panel.id !== topic.example;
    switch (topic.example) {
      case 'direction-test': $('proposal').firstElementChild.click(); break;
      case 'kelvin': $('sample-temp').oninput(); break;
      case 'pump': $('fridge-temp').oninput(); break;
      case 'box': $('temp').oninput(); break;
      case 'collision': $('direction').children[id === 'work' ? 0 : 1].click(); break;
      case 'budget': $('piston-mode').firstElementChild.click(); break;
      case 'lift': $('height').oninput(); break;
      case 'track': $('position').oninput(); break;
    }
    window.scrollTo(0, 0);
    $('heading').focus({ preventScroll: true });
  }
  window.addEventListener('hashchange', render);
  render();
})();
