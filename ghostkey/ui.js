const shapes = {
  target:
    'M12 2v5m0 10v5M2 12h5m10 0h5M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M13 12a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
  case: 'M4 7h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V9q0-2 2-2M8 7V4q0-1 1-1h6q1 0 1 1v3M2 12q10 3 20 0M12 12v3',
  code: 'm7 6-6 6 6 6M17 6l6 6-6 6M14 3l-4 18',
  sound: 'M11 4 5 9H2v6h3l6 5zM15 8q4 4 0 8m3-11q7 7 0 14',
  mute: 'M11 4 5 9H2v6h3l6 5zM16 9l6 6m0-6-6 6',
  settings:
    'M9 4l1-2h4l1 2 2 1 2-.4 2 3.4-1 2v4l1 2-2 3.4-2-.4-2 1-1 2h-4l-1-2-2-1-2 .4L3 16l1-2v-4L3 8l2-3.4 2 .4zM16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  map: 'm2 5 7-3 6 3 7-3v17l-7 3-6-3-7 3zm7-3v17m6-14v17',
  right: 'm9 6 6 6-6 6',
  next: 'M3 12h17m-6-6 6 6-6 6',
  disk: 'M4 3h13l4 4v14H3V3zM8 3v6h8V3M7 21v-8h10v8',
  time: 'M10 2h4m-2 0v3m6 2 2-2M12 9v5l3 1M21 14a9 9 0 1 1-18 0 9 9 0 0 1 18 0',
  signal: 'M1 12h4l3-8 5 16 3-10 2 2h5',
  coin: 'm12 2 9 5v10l-9 5-9-5V7zm0 5 4 2v6l-4 2-4-2V9z',
  book: 'M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15',
  bulb: 'M9 18c0-4-4-4-4-9a7 7 0 1 1 14 0c0 5-4 5-4 9zm1 4h4',
  skip: 'm4 5 9 7-9 7zm10 1 7 6-7 6',
  check: 'm4 12 5 5 11-11',
  x: 'M6 6l12 12M18 6 6 18',
  lock: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',
  reset: 'M3 5v6h6M3 11a9 9 0 1 1 2 7',
  expand: 'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  play: 'm6 4 13 8-13 8z',
  terminal: 'm4 5 7 7-7 7m9-1h7',
  down: 'M12 2v14l-5-5m5 5 5-5M3 17v4h18v-4',
  radio: 'M10 12a2 2 0 1 1 4 0 2 2 0 1 1-4 0M7 7q-5 5 0 10m10-10q5 5 0 10M4 4q-8 8 0 16M20 4q8 8 0 16',
  file: 'M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 4h6',
};

export const icon = (key) =>
  '<svg aria-hidden="true" class="ic ' + key + '" viewBox="0 0 24 24"><path d="' + shapes[key] + '"/></svg>';
export const esc = (v) =>
  String(v)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
export const pad = (v) => String(v).padStart(2, '0');
export const money = (v) =>
  '<span class="cash">' + icon('coin') + Number(v).toLocaleString('en-US') + '</span>';
export function button(action, label, cls = '', i = '') {
  return '<button class="' + cls + '" data-act="' + action + '" data-i="' + i + '">' + label + '</button>';
}

export function highlight(src) {
  const re =
    /#[^\n]*|(?:[rfbu]{0,2})(?:"(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?)|\b(?:if|else|elif|for|from|import|as|while|in|and|or|not|try|except|with|break|continue|def|return|is|class|assert|raise|pass|lambda)\b|\b(?:True|False|None|\d+)\b|\b\w+(?=\()|[^\w]|\w+/g;
  return (src.match(re) || [])
    .map((token) => {
      const kind = token.startsWith('#')
        ? 'comment'
        : /["']/.test(token)
          ? 'str'
          : /^(True|False|None|\d+)$/.test(token)
            ? 'num'
            : /^(if|else|elif|for|from|import|as|while|in|and|or|not|try|except|with|break|continue|def|return|is|class|assert|raise|pass|lambda)$/.test(
                  token
                )
              ? 'kw'
              : /^(print|range|int|len|input|str|open|sorted|float|sum|set|list|dict)$/.test(token)
                ? 'func'
                : '';
      return kind ? '<span class="' + kind + '">' + esc(token) + '</span>' : esc(token);
    })
    .join('');
}

// Pixel portrait for the operator on the other end of the radio.
export function portrait() {
  const rows = [
    '...........kkk..........',
    '........kkkpppkkk.......',
    '......kkpllppppppk......',
    '.....kpllllllpppppk.....',
    '....kpllpppllplppppk....',
    '...kpllpplpplllppppk....',
    '...kplpplplppplppdppk...',
    '..kplppplpkpppplppdpk...',
    '..kplpplpkksppplppdpk...',
    '..kppplpkssskppplppdk...',
    '.kkppppksffsskpppppkkk..',
    '.kdkppkssssssskpppkddk..',
    '.kakpkkkkkkkkkkkppkdak..',
    '.kakpkaaaakkkkaaakkkak..',
    '.kdkpkkkkkkkkkkkkpkddk..',
    '..kkppkssssfsssfkppkk...',
    '..kpppkfsssssssfkppdk...',
    '.kpppppkfsffssfkkppdk...',
    '.kppdpppkkffskkdkpkddk..',
    'kppkkdppdkffkkkdkpkkdk..',
    'kpkddkdpdkmmffmdkpkkkpk.',
    '.kkkddkpdkmmmmmkpkkddkk.',
    '.kadddkkdkmmmkpkdddddak.',
    'kdaadddkpkmmkpkkdddaadkk',
    'kdddddddkkmkpkdddddddddk',
  ];
  const colors = {
    k: '#16132b',
    p: '#9763eb',
    l: '#df9fff',
    d: '#453773',
    s: '#ffb18e',
    f: '#c06172',
    a: '#57ffd4',
    m: '#f6579d',
  };
  let pixels = '';
  rows.forEach((row, y) =>
    [...row].forEach((t, x) => {
      if (colors[t])
        pixels += '<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="' + colors[t] + '"/>';
    })
  );
  return (
    '<svg class="portrait" aria-hidden="true" shape-rendering="crispEdges" viewBox="0 0 24 25">' +
    pixels +
    '</svg>'
  );
}
let audio;
export function chime(notes) {
  if (!window.AudioContext) return;
  audio ??= new AudioContext();
  audio.resume();
  notes.forEach((f, i) => {
    const t = audio.currentTime + i * 0.09;
    const osc = audio.createOscillator(),
      gain = audio.createGain();
    osc.type = 'triangle';
    osc.frequency.value = f;
    osc.connect(gain).connect(audio.destination);
    gain.gain.setValueAtTime(0.065, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.21);
    osc.start(t);
    osc.stop(t + 0.24);
  });
}
