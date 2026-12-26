import { emblems, names } from './marks'
import { accuracy, studs } from './visitors'
import './chasing.css'

// Set five studs into the brass boss of the visitors' book. Time is only
// advanced by the owner after a complete setting. Keep a single moving
// pointer. A stalled tab cannot consume a tap or skip an entire target.
export function chase(mark:number,tone:(n:number)=>void,complete:(errors:number[])=>void) {
  if (document.getElementById('settingBoss')) return
  const dialog=document.createElement('dialog')
  dialog.id='settingBoss'
  dialog.setAttribute('aria-labelledby','chaseHeading')
  const pins=Array.from({length:studs},(_,i)=>i*360/studs)
  const spokes=(n:number,make:(i:number)=>string)=>Array.from({length:n},(_,i)=>
    '<g transform="rotate('+i*360/n+')">'+make(i)+'</g>').join('')
  dialog.innerHTML=`<div class="chaseTable">
    <div class="chaseBrass">
      <svg viewBox="-168 -168 336 336" role="img" aria-label="Five studs around the ${names[mark]} mark">
        <defs>
          <radialGradient id="bossBody" cx=".32" cy=".28" r=".77">
            <stop stop-color="#ffe8ae"/><stop offset=".36" stop-color="#c98537"/><stop offset=".76" stop-color="#75441c"/><stop offset="1" stop-color="#381f0e"/>
          </radialGradient>
          <linearGradient id="bossRim" x2=".76" y2="1">
            <stop stop-color="#ffdc82"/><stop offset=".28" stop-color="#714221"/><stop offset=".56" stop-color="#ffeca9"/><stop offset="1" stop-color="#643719"/>
          </linearGradient>
          <path id="setMark" d="M${emblems[mark].join(' L')}"/>
        </defs>
        <circle r="149" fill="url(#bossBody)" stroke="url(#bossRim)" stroke-width="6"/>
        <circle r="143" fill="none" stroke="#40260e" stroke-width="2"/>
        <circle r="106" fill="none" stroke="#ffd99a" stroke-width="2"/>
        <circle r="102" fill="none" stroke="#45250e" stroke-width="2"/>
        <circle r="98" fill="none" stroke="#351706"/>
        <circle r="83" fill="#391c0a" stroke="url(#bossRim)" stroke-width="7"/>
        ${spokes(90,i=>'<path d="M0 -90v'+(i%3===0?'-7':'-3')+'" stroke="#442309" stroke-width="1.6"/>')}
        <g transform="translate(-72 -72) scale(1.44)" stroke-linejoin="round" fill="none">
          <use href="#setMark" y="1.7" stroke="#150701" stroke-width="6"/>
          <use href="#setMark" stroke="url(#bossRim)" stroke-width="4.5"/>
        </g>
        <circle r="125" fill="none" stroke="#25150d" stroke-width="29"/>
        <g id="settingTarget"><path d="M-55 -112A125 125 0 0 1 55 -112" stroke="#95672a" stroke-width="27" fill="none"/>
          <path d="M-26 -122A125 125 0 0 1 26 -122" stroke="#ffdc85" stroke-width="27" fill="none"/></g>
        ${spokes(studs,i=>'<circle data-pin="'+i+'" cy="-125" r="8" fill="#160e0a" stroke="#fbe4bc" stroke-width="2"/>')}
        <g id="settingPointer"><path d="M-10 -164H10L2 -129V-103H-2V-129Z" fill="#eefdff" stroke="#195d66" stroke-width="2"/></g>
      </svg>
    </div>
    <div class="chaseControls"><small>Open lesson · The visitors’ book</small>
      <h2 id="chaseHeading">Set the binding</h2>
      <p>Strike as the white point passes over the gold socket. The point comes round again. Take your time.</p>
      <div id="settingRecord" aria-live="polite"></div>
      <button id="setPin" autofocus>Strike · 1 of 5</button>
      <div><button id="settingPace"></button><button id="setAside">Set aside</button></div>
      <p>70 or better helps the other forges. At 90 the lesson travels further. The fifth strike seals the page.</p>
    </div>
  </div>`
  const now=<T extends Element>(q:string)=>dialog.querySelector<T>(q)!
  const strike=now<HTMLButtonElement>('#setPin'), pace=now<HTMLButtonElement>('#settingPace')
  const target=now('#settingTarget'), point=now('#settingPointer'), record=now<HTMLElement>('#settingRecord')
  let steady=matchMedia('(prefers-reduced-motion: reduce)').matches
  let phase=-.3, frame=0, previous=0, pause=0
  const strikes:number[]=[]
  function choose() {
    pace.textContent=steady?'Normal pace':'Slower pace'
  }
  function draw() {
    const pin=pins[strikes.length]
    point.setAttribute('transform','rotate('+(pin+phase*360)+')')
    target.setAttribute('transform','rotate('+pin+')')
    point.classList.toggle('aligned',Math.abs(phase)<=.066)
  }
  function animate(time:number) {
    if (!dialog.open) return
    const elapsed=previous?Math.min(80,Math.max(0,time-previous)):0
    previous=time
    if (!document.hidden && time>pause) {
      phase+=elapsed/((steady?5000:3080)-strikes.length*110)
      if (phase>.5) phase-=1
      draw()
    }
    frame=requestAnimationFrame(animate)
  }
  function tap() {
    if (!dialog.open || strikes.length>=studs || document.hidden || performance.now()<pause) return
    const value=Math.round(phase*1000)
    const score=accuracy(value)
    now('[data-pin="'+strikes.length+'"]').setAttribute('fill',score>=70?'url(#bossRim)':'#863119')
    strikes.push(value)
    tone(score>=70?780:250)
    if (strikes.length===studs) {
      dialog.close()
      complete(strikes)
      return
    }
    strike.textContent='Strike · '+(strikes.length+1)+' of '+studs
    const mean=Math.round(strikes.reduce((s,e)=>s+accuracy(e),0)/strikes.length)
    record.textContent=(score===100?'Flush':value<0?'Early':'Late')+' · '+score+' / 100 · Mean '+mean
    phase=-.3
    pause=performance.now()+180
    draw()
  }
  strike.onclick=tap
  now<SVGElement>('svg').onclick=()=>{strike.focus({preventScroll:true});tap()}
  now<HTMLButtonElement>('#setAside').onclick=()=>dialog.close()
  pace.onclick=()=>{steady=!steady;choose();strike.focus({preventScroll:true})}
  dialog.onkeydown=e=>{
    if ((e.code==='Space' || e.code==='Enter') && document.activeElement===strike) {
      e.preventDefault();e.stopPropagation()
      if (!e.repeat) tap()
    }
  }
  dialog.onclose=()=>{
    cancelAnimationFrame(frame)
    dialog.remove()
  }
  document.body.append(dialog)
  choose();draw()
  record.textContent='Five pins · No time limit'
  dialog.showModal()
  frame=requestAnimationFrame(animate)
}
