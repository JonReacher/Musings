import {fogPresets} from './fog.js'

export const $=s=>document.querySelector(s)
export const $$=s=>[...document.querySelectorAll(s)]
export const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
export function timeField(night,id='time-of-day'){
  return `<label class="field">Time of day<select id="${id}">
    <option value="day" ${night?'':'selected'}>Day</option>
    <option value="night" ${night?'selected':''}>Night</option>
  </select></label>`
}
// The first stage can replace the visibility chosen by the operation seed
// before the first frame. A deployment override applies to all stages.
export function openingVisibility(map,override){
  const first=map.operation?.stages[0]?.visibility
  return override??(first>=0?first:map.version>=3?map.environment.visibility:0)
}
export function fogField(map,override,id='fog'){
  const distance=openingVisibility(map,override)
  return `<label class="field" title="Mission follows the map and any weather changes. Choose a preset to keep the same fog throughout. Fog shortens AI sight. Thermal sees farther through it.">
    <span>Fog <span class="fog-distance" aria-live="polite">${distance?distance+' m':'Off'}</span></span>
    <select id="${id}" aria-label="Fog">
      <option value="map" ${override==null?'selected':''}>Mission</option>
      ${fogPresets.map(({visibility,label})=>`<option value="${visibility}" ${override===visibility?'selected':''}>${label}</option>`).join('')}
    </select></label>`
}
export function read(key,fallback){
  try{return JSON.parse(localStorage.getItem('ridgeline.'+key))??fallback}catch{return fallback}
}
export function write(key,v,replacer){try{localStorage.setItem('ridgeline.'+key,JSON.stringify(v,replacer));return true}catch{return false}}
export function download(name,text,type='application/json'){
  const url=URL.createObjectURL(new Blob([text],{type}))
  const a=document.createElement('a');a.download=name;a.href=url;a.click()
  setTimeout(()=>URL.revokeObjectURL(url),3000)
}
let timer
export function toast(text,ms=3400){
  clearTimeout(timer)
  const t=$('#notice');t.textContent=text;t.classList.add('show')
  timer=setTimeout(()=>t.classList.remove('show'),ms)
}
const paths={
  gpu:'M5 5h14v14H5zM9 9h6v6H9zM8 2v3m4-3v3m4-3v3M8 19v3m4-3v3m4-3v3M2 8h3m-3 4h3m-3 4h3M19 8h3m-3 4h3m-3 4h3',
  cube:'M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5M12 12v10',
  layers:'M12 2 2 7l10 5 10-5zM2 12l10 5 10-5M2 17l10 5 10-5',
  history:'M3 10a9 9 0 1 1 1.4 7M3 4v6h6M12 7v6l3 2',
  cross:'M12 2v6m0 8v6M2 12h6m8 0h6 M20 12a8 8 0 1 1-16 0a8 8 0 0 1 16 0 M11.6 12h.8',
  group:'M13 7.3a3.6 3.6 0 1 1-7.2 0 3.6 3.6 0 0 1 7.2 0ZM2 20v-2.3c0-2.6 2.1-4.3 4.6-4.3h5.2c2.6 0 4.5 1.7 4.5 4.3V20H2ZM16.2 4.1a3.5 3.5 0 0 1 0 6.5m2 3a4.4 4.4 0 0 1 3.6 4.3V20h-2.3',
  editor:'M10 4 3 2v17l7 2 5-1.5M10 4l6-2 5 2v5M10 4v17M16 2v6M14.5 15.7l6.2-6.2 2.4 2.4-6.2 6.2-3 .6z',
  wheel:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0ZM12 2v5.5m0 9V22M2 12h5.5m9 0H22M5 5l3.8 3.8m6.4 6.4L19 19M5 19l3.8-3.8m6.4-6.4L19 5',
  settings:'M10 2h4l.65 2.6 1.9.8 2.4-1.36 2.84 2.84-1.4 2.4.8 1.9L23 12l-1.81 1.07-.8 1.92 1.31 2.36-2.83 2.84-2.38-1.35-1.91.8L14 22h-4l-.68-2.36-1.92-.8-2.36 1.35-2.84-2.84 1.33-2.36-.78-1.92L1 12l1.75-.82.78-1.9L2.2 6.88l2.84-2.84L7.4 5.4l1.91-.8zM15.7 12a3.7 3.7 0 1 1-7.4 0 3.7 3.7 0 0 1 7.4 0Z',
  sliders:'M3 6h2m5 0h11M3 12h10m5 0h3M3 18h4m5 0h9M10 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM18 12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM12 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z',
  volume:'M3 9h4l5-4v14l-5-4H3ZM15.5 8.5q3.5 3.5 0 7M18 5.5q6.5 6.5 0 13',
  mute:'M3 9h4l5-4v14l-5-4H3ZM16 9l6 6m0-6-6 6',
  full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  shrink:'M9 3v6H3m18 0h-6V3m0 18v-6h6M3 15h6v6',
  person:'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-2q0-5 5-5h6q5 0 5 5v2z',
  key:'M2 5h20v14H2zM5 9h.3m3 0h.3m3 0h.3m3 0h.3m3 0h.3M5 12h.3m3 0h.3m3 0h.3m3 0h.3m3 0h.3M8 15.5h8',
  pad:'M5 6C2 6-1 20 3 20c2 0 4-4 4-4h10s2 4 4 4C25 20 22 6 19 6H5zM7 9v4m-2-2h4m7 1.5h.2M18 10h.2',
  pin:'M19.5 10c0 5-7.5 12-7.5 12S4.5 15 4.5 10a7.5 7.5 0 1 1 15 0ZM14.5 10a2.5 2.5 0 1 0-5 0 2.5 2.5 0 0 0 5 0Z',
  map:'M3 5 9 2l6 3 6-3v17l-6 3-6-3-6 3ZM9 2v17m6-14v17',
  plus:'M12 4v16M4 12h16',minus:'M5 12h14',close:'M5 5l14 14M19 5 5 19',check:'M3 12l6 6L21 5',
  play:'M6 3v18l14-9z',pause:'M6 4h4v16H6zm8 0h4v16h-4z',stop:'M5 5h14v14H5z',
  copy:'M9 9h12v12H9zM5 16H3V3h13v2',lock:'M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3m-4 5v2',
  undo:'M9 4 3 10l6 6M4 10h10q6 0 6 6v3',redo:'M15 4l6 6-6 6m5-6H10q-6 0-6 6v3',
  save:'M3 3h15l3 3v15H3zM7 3v6h9V3M7 21v-8h10v8',
  bin:'M3 6h18M9 3h6M5 6l1 15h12l1-15m-9 4v7m4-7v7',
  upload:'M12 16V3M6 9l6-6 6 6M3 16v5h18v-5',download:'M12 3v13M6 10l6 6 6-6M3 16v5h18v-5',
  eye:'M2 12Q12-3 22 12 12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  alert:'M12 3 1.8 21h20.4ZM12 9v5m0 3v.5',flag:'M5 22V3q3-2 7 0t8 0v10q-4 2-8 0t-7 0',
  radio:'M12 13v8M9 21h6M9.5 10a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0ZM7 5a7 7 0 0 0 0 10m10-10a7 7 0 0 1 0 10M4 2a11 11 0 0 0 0 16M20 2a11 11 0 0 1 0 16',
  shield:'M12 2 3 6v5q0 7 9 11 9-4 9-11V6zM8 12l3 3 5-6',
  move:'M3 10 21 3l-7 18-3-8z',
  march:'M4 5h5l6 7-6 7H4l6-7zM14 5l6 7-6 7',
  route:'M8 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM22 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM8 18h10q4 0 4-3t-4-3H7q-4 0-4-3t4-3h9',
  right:'M6 21V10q0-4 4-4h10m-4-4 4 4-4 4',left:'M18 21V10q0-4-4-4H4m4-4L4 6l4 4',
  quiet:'M3 3l18 18M9 12V6a3 3 0 0 1 6 0v5M5 10v1a7 7 0 0 0 12 5m2-4v-2M12 18v4M8 22h8',
  bolt:'M14 2 4 14h7l-1 8 10-12h-7z',
  burst:'M4 17 15 6l4-1-1 4L7 20zM3 11 10 4m3 16 8-8M2 19l3 3',
  target:'M3 8V3h5m8 0h5v5m0 8v5h-5m-8 0H3v-5M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
  trigger:'M6 3h12l-1 5-5 1-1 12H6L8 9H4zM12 10v5h4l2-5M14 10v2',
  switch:'M3 8h18l-4-4M21 16H3l4 4',
  low:'M16 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM10 10l-5 6h10l2 5M7 16l-2 5H2m8-11 4 3h7',
  wedge:'M3 17 12 7l9 10M3 21l9-10 9 10M12 2v1',
  line:'M2 12h4m4 0h4m4 0h4M2 9v6m10-6v6m10-6v6',
  column:'M12 2v4m0 4v4m0 4v4M9 2h6m-6 10h6m-6 10h6',
  tight:'M2 12h7M6 8l3 4-3 4m16-4h-7m3-4-3 4 3 4',
  spread:'M2 12h7M6 8l-4 4 4 4m16-4h-7m3-4 4 4-4 4',
  normal:'M3 6v12m18-12v12M7 12h10',
  med:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',
  home:'M2 11 12 2l10 9M5 9v12h14V9M10 21v-7h4v7',
  mouse:'M5 9a7 7 0 0 1 14 0v6a7 7 0 0 1-14 0ZM12 6v4',
  rotate:'M20 12a8 8 0 1 1-2.4-5.7L21 10M21 4v6h-6',
  expand:'M5 9l7 7 7-7',brush:'M11 12 21 2q3 1-1 5l-7 8M11 12q-5-2-6 3t-3 5q11 2 11-5Z',
  moon:'M20.5 14.4A9 9 0 0 1 9.6 3.5 9 9 0 1 0 20.5 14.4Z',
  sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5'
}
export const ico=(k,n=22)=>`<svg class="icon" width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${paths[k]||paths.cross}"/></svg>`
export const logo=`<svg aria-hidden="true" class="logo" viewBox="0 0 70 41" fill="currentColor"><path d="M0 38 26 0l12 17-5.4 7.7L26 15 10 38zM24 38 47 5l23 33H59L47 20 35 38z"/><path d="M15 38 26 22l3.2 4.8L21.5 38zM40 38l7-10 7 10z"/></svg>`
export const key=(t,pad)=>pad?`<kbd class="keyboard-key">${t}</kbd><kbd class="pad-key">${pad}</kbd>`:`<kbd>${t}</kbd>`
export const iconBtn=(k,id,label,attr='')=>`<button class="iconBtn" data-do="${id}" title="${esc(label)}" aria-label="${esc(label)}" ${attr}>${ico(k)}</button>`
export const btn=(label,id,icon='',cls='',attr='')=>`<button class="btn ${cls}" data-do="${id}" ${attr}>${icon?ico(icon):''}<span>${esc(label)}</span></button>`
export const head=(title,sub='',actions='')=>`<header class="bar"><div class="bar-title"><span class="orange">${logo}</span><h1>${esc(title)}</h1>${sub?`<span class="muted bar-sub">${esc(sub)}</span>`:''}</div><div class="row">${actions}<button class="btn slim back" data-do="back">${key('Esc','B')} Back</button></div></header>`
