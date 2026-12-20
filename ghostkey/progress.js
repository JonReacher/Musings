export const key = 'ghostkey.save';

export function fresh() {
  return {
    v: 2,
    node: 0,
    step: 0,
    W: 0,
    U: [],
    DN: [],
    O: {},
    UU: {},
    th: '',
    drafts: {},
    passed: {},
    archive: {},
    clocks: {},
    bonuses: {},
    sound: false,
    relaxed: false,
    callsDone: 0,
    streak: 0,
    call: null,
  };
}

export function restore(raw, count) {
  if (![1, 2].includes(raw?.v) || !Number.isSafeInteger(raw.W) || raw.W < 0) throw Error('Invalid save key');
  const s = fresh();
  function flags(map, type) {
    return Object.fromEntries(
      Object.entries(map || {}).filter(
        ([k, v]) => /^[a-z0-9:-]+$/i.test(k) && typeof v === type && !Object.hasOwn(Object.prototype, k)
      )
    );
  }
  for (const prop of ['U', 'DN'])
    s[prop] = [...new Set((raw[prop] || []).filter((id) => typeof id === 'string'))];
  s.W = raw.W;
  s.O = flags(raw.O, 'number');
  s.UU = flags(raw.UU, 'number');
  if (['bw', 'amber'].includes(raw.th)) s.th = raw.th;
  if (raw.v === 1) {
    // The original game stored the built script and drill flags, but no individual drafts.
    s.node = raw.mode === 'contracts' ? 6 : raw.L;
    if (!Number.isInteger(s.node) || s.node < 0 || s.node > 6) throw Error('Invalid node');
    if (s.node < 6) {
      for (let i = 0; i < 3; i++) if (raw.ok?.[i]) s.passed[s.node + ':' + i] = 1;
      while (s.passed[s.node + ':' + s.step]) s.step++;
      if (typeof raw.term === 'string') s.drafts[s.node + ':3'] = raw.term;
    }
    if (s.node > 0 && typeof raw.term === 'string') {
      const earlier = raw.term.split('# --- LEVEL ' + (s.node + 1) + ':')[0].trim();
      if (earlier) s.archive[s.node - 1] = earlier;
    }
  } else {
    if (!Number.isInteger(raw.node) || raw.node < 0 || raw.node > count) throw Error('Invalid node');
    s.node = raw.node;
    for (const field of ['drafts', 'archive']) s[field] = flags(raw[field], 'string');
    for (const field of ['passed', 'bonuses', 'clocks']) s[field] = flags(raw[field], 'number');
    if (Number.isInteger(raw.step) && raw.step >= 0 && raw.step < (raw.node < 6 ? 4 : 3)) s.step = raw.step;
    for (const field of ['callsDone', 'streak']) {
      if (Number.isSafeInteger(raw[field]) && raw[field] >= 0) s[field] = raw[field];
    }
    if (
      Number.isInteger(raw.call?.level) &&
      raw.call.level >= 6 &&
      raw.call.level <= s.node &&
      Number.isInteger(raw.call.seed)
    ) {
      s.call = { level: raw.call.level, seed: raw.call.seed };
    }
    s.sound = !!raw.sound;
    s.relaxed = !!raw.relaxed;
  }
  return s;
}

export function encode(s) {
  const bytes = new TextEncoder().encode(JSON.stringify(s));
  return btoa(Array.from(bytes, (b) => String.fromCharCode(b)).join(''));
}

export function decode(text, count) {
  return restore(
    JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(text.trim()), (c) => c.charCodeAt(0)))),
    count
  );
}
