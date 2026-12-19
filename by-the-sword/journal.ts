// Gold linework for the wayfinding grid. Keys follow station ids, independent
// of the order (and equipment) of a particular workshop.
import type {StationId} from './stations'

const badge: Record<StationId,string> = {
  refine: 'M17 2c2 8-5 8-3 15-3-2-4-4-4-6-8 9-2 19 6 19s15-8 7-20c1 5-2 6-2 6 2-7-4-14-4-14Z M16 30c-6-2-4-7 0-11 0 4 7 7 0 11Z',
  smelt: 'M3 7h24l-4 5-4 13H9L6 12Zm3 5h17M11 15l2 7m-7 7h16M27 15s-5 6 0 6 0-6 0-6Z',
  trade: 'M16 3v24m-6 1h12M3 10l13-4 13 4M7 9l-5 11h10Zm18 0-5 11h10ZM2 20q5 7 10 0m8 0q5 7 10 0',
  forge: 'M2 14h9v-3h18v6h-5c-6 4-5 7 0 9v2H9v-2c5-2 6-6 2-7-4 0-7-2-9-5ZM12 14h17M17 7l-2-4m6 4 3-5M8 6l3 2',
  rest: 'M19 3A13 13 0 1 0 29 21 12 12 0 0 1 19 3ZM24 6l1.5 4L30 11l-4.5 1L24 16l-1.5-4L19 11l3.5-1Z',
  poster: 'M8 4h17q5 0 4 6h-5m0 13V8q0-4 2-4M8 4Q5 4 5 8v15m-3 0h18q0 5 3 5H6q-4 0-4-5ZM24 23h3q0 5-4 5M10 10h9m-9 4h9m-9 4h5',
  market: 'M3 12l4-8h18l4 8ZM3 12q2 8 7 1 6 7 12 0 5 7 7-1M6 16v12h20V16M4 28h24M12 28v-8h8v8M11 12l2-8m6 0 2 8',
  food: 'M4 12h19v5q0 10-10 10T4 17Zm19 2h4q5 0 1 6l-6 2M3 29h22M10 9c-4-4 3-4 0-7m6 7c-4-4 3-4 0-7',
  display: 'M5 22h22M7 27V13m18 14V13M13 18V7l3-5 3 5v11m-9-2h12M16 18v8m-2 1h4M3 29h26',
  knight: 'M5 5l11-3 11 3v10q0 9-11 15Q5 24 5 15ZM16 6v20M9 10h14m-12 3h10'
}
export function emblem(id: StationId) {
  return '<svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="'+badge[id]+'"/></svg>'
}

type Page = [title: string, body: string]
export function spread(left: Page, right: Page) {
  return '<div class="spread">'+[left,right].map(([title,body],i)=>
    '<div class="leaf"><button class="leafTitle" aria-pressed="'+!i+'" aria-controls="leaf'+i+'">'+title+
    '</button><div class="leafBody" id="leaf'+i+'">'+body+'</div></div>'
  ).join('')+'</div>'
}
