// A counting analogy, separate from the continuously varying energy in the lab.
// Every binary assignment of distinct tokens has the same probability.
function makeCounter(host) {
  host.innerHTML = `
    <div class="row count-tools">
      <label>Tokens <select aria-label="Number of tokens"><option>8</option><option>32</option></select></label>
      <button class="action" type="button"><svg data-icon="swap"></svg>Shuffle</button>
    </div>
    <div class="tokens" aria-hidden="true"></div>
    <div class="row distribution"><span>In A</span><span>In B</span></div>
    <div class="histogram" aria-hidden="true"></div>
    <input type="range" min="0" aria-label="Tokens in A">
    <div class="row axis"><span>All in B</span><span>Even split</span><span>All in A</span></div>
    <p class="count-result" role="status"></p>`;
  const get = selector => host.querySelector(selector);
  icon(get('svg'), 'swap');
  const count = get('select');
  const slider = get('input');
  let tokens;

  function show(values) {
    tokens = values;
    const n = values.length;
    const k = values.filter(Boolean).length;
    count.value = n;
    host.style.setProperty('--bars', n + 1);
    slider.max = n;
    slider.value = k;
    slider.setAttribute('aria-valuetext', k + ' in A and ' + (n - k) + ' in B');
    get('.tokens').classList.toggle('many', n > 8);
    get('.tokens').replaceChildren(...tokens.map((inA, i) => {
      const token = document.createElement('span');
      token.textContent = i + 1;
      token.className = inA ? 'in-a' : 'in-b';
      return token;
    }));
    get('.distribution span').textContent = k + ' in A';
    get('.distribution span:last-child').textContent = n - k + ' in B';
    const peak = SecondLaw.ways(n, n / 2);
    get('.histogram').replaceChildren(...Array.from({ length: n + 1 }, (_, i) => {
      const bar = document.createElement('i');
      bar.style.height = 100 * SecondLaw.ways(n, i) / peak + '%';
      if (i === k) bar.className = 'chosen';
      return bar;
    }));
    const ways = SecondLaw.ways(n, k);
    const percent = ways * 100 / 2 ** n;
    const odds = percent < .01 ? 'less than 0.01%' : Number(percent.toFixed(2)) + '%';
    get('.count-result').textContent = ways.toLocaleString('en-US') + ' of ' + (2 ** n).toLocaleString('en-US')
      + ' arrangements ' + (ways === 1 ? 'gives' : 'give') + ' this split (' + odds + ').';
  }
  function split(k) {
    show(Array.from({ length: Number(count.value) }, (_, i) => i < k));
  }
  slider.oninput = () => split(slider.valueAsNumber);
  count.onchange = () => split(Number(count.value) / 2);
  get('button').onclick = () => show(tokens.map(() => Math.random() < .5));
  split(4);
  return { save: () => tokens, restore: values => { if (values) show(values); } };
}
