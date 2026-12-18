// Shared symbols for the workshop HUD, journal and forge. Text stays on the controls.
const symbols = {
  silver: '<circle cx="12" cy="12" r="10.5" fill="#9f5d14" stroke="#ffdf91"/><circle cx="12" cy="12" r="8" stroke="#6e360b" fill="#f4b23b"/><path fill="#fff1ad" d="m12 4 2 6 4 2-4 2-2 6-2-6-4-2 4-2Z"/><path d="M3 10Q7 0 17 4" stroke="#fff8d9" stroke-width="1.5" fill="none"/>',
  stamina: '<path d="M11 1h8l-6 8h6L6 23l4-11H5Z" fill="#ec9f25" stroke="#ffd989"/><path d="m12 2-5 9h5l-3 7 7-8h-5l6-8Z" fill="#ffe797"/>',
  time: '<g stroke="currentColor" stroke-width="1.6" fill="none"><circle cx="12" cy="12" r="10"/><path d="M12 5v7l5 3M4 12h2m12 0h2m-8 6v2"/></g>',
  journal: '<path d="M3 4Q7 2 12 5Q17 2 21 4v15q-5-2-9 1-4-3-9-1Zm9 1v15M1 6v15q5-2 11 1 6-3 11-1V6" stroke="currentColor" stroke-width="1.4" fill="none"/>',
  bag: '<path d="M5 11q0-6 4-6V2h6v3q4 0 4 6v10H5ZM9 5h6m-9 7h12m-6-2v5M2 12v7m20-7v7" fill="none" stroke="currentColor" stroke-width="1.7"/>',
  lock: '<rect x="4" y="10" width="16" height="12" rx="2"/><path d="M7 10V7a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M12 14v4" stroke="#3d1c05" stroke-width="2.5"/>',
  shield: '<path d="M12 2Q7 5 3 5v7q0 6 9 10 9-4 9-10V5q-4 0-9-3Z" stroke="currentColor" fill="none" stroke-width="1.7"/><path d="m12 6 4 6-4 6-4-6Z"/>',
  hammer: '<path d="m2 19 10-10 3 3L5 22H2ZM7 5l4-4 2 1 1 2 2 1 5 5 2 3-4 4-3-2-1-3-5-5Z"/>',
  fire: '<path d="M10 1c8 5 3 9 8 10l1-5c7 10-1 16-6 17 4-4 1-8-1-10 0 5-4 4-2 10C-1 20 2 10 6 7c0 3 1 4 2 4 2-1 4-5 2-10Z"/>',
  smelt: '<path d="m2 10 6 2 10-6 4 1-12 8-7-2Zm2 5 6 2 9-6-4 10-8-1Zm9-9 2-3 2 3Zm-7 2 3-6 2 6Z"/>',
  trade: '<path d="M12 2v19M6 21h12M3 6h18M6 6l-4 9h8Zm12 0-4 9h8Z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M1 15h10a5 4 0 0 1-10 0m12 0h10a5 4 0 0 1-10 0"/>',
  anvil: '<path d="M1 8h9V6h13l-1 4h-3q-7 4 1 8v2H6v-2q7-4 2-6-5 0-7-4m6-7 3 3H8ZM16 0l-1 4h-2Z"/>',
  rest: '<path d="M18 2A10.8 10.8 0 1 0 22 17C11 19 7 7 18 2M18 6l1 3 3 1-3 1-1 3-1-3-3-1 3-1Z"/>',
  food: '<path d="M2 7h15v6a7 7 0 0 1-7 7H9a7 7 0 0 1-7-7Zm1 14h15v2H3ZM17 9h2a3 3 0 0 1 0 6h-2M6 1l2 2-1 2m5-4 2 2-1 2" stroke="currentColor" stroke-width="1.4" fill="none"/>',
  sword: '<path d="M21 1 16 3 6 14l4 4 11-12ZM3 11l10 10m-6-4-5 5" stroke="currentColor" stroke-width="2"/>',
}

export function glyph(name: keyof typeof symbols) {
  return '<svg class="glyph" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">' + symbols[name] + '</svg>'
}
const stationMarks = ['fire','smelt','trade','anvil','rest','journal','silver','food','sword','shield'] as const
export const stationIcon = (i: number) => glyph(stationMarks[i])

// The sprite follows the stock order in smithy.ts, three materials per row.
export const resource = (i: number) =>
  '<span class="materialIcon" aria-hidden="true" style="background-position:' +
  (i % 3) * 50 + '% ' + Math.floor(i / 3) * 50 + '%"></span>'

// This is informational only. Commit and retry actions still belong to the stage dialogs.
export function stageHeading(active: 'Hammer' | 'Quench' | 'Grind') {
  return '<ol class="workStages" aria-label="Crafting progress">' +
    ['Hammer','Quench','Grind'].map((stage,i) =>
      '<li' + (stage === active ? ' aria-current="step"' : '') + '>' +
      ['I','II','III'][i] + ' · ' + stage + '</li>'
    ).join('') + '</ol>'
}
