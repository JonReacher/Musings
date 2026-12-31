import {$,$$,btn,esc,head,ico,iconBtn,read,write,toast} from './ui.js'
import {campaignKey,campaignState,campaignVictory,missionSlot} from './gazprimov.js'
import {Cinematic} from './cinematic.js'
import boundaries from '../campaign-preview/assets/countries.json'
import mexico from '../assets/siesta-vista.webp'
import romania from '../assets/gazprimov/cinder-lane.webp'
import bosnia from '../assets/dawn.webp'
import bulgaria from '../assets/gazprimov/ash-crossing.webp'
import insignia from '../campaign-art/gazprimov-insignia.jpg'

const photos={MEX:mexico,ROU:romania,BIH:bosnia,BGR:bulgaria}
const bounds={world:[-6,-7,1164,462],europe:[578,83,149,78]}
const actions=(id)=>`data-do="gc-country" data-country="${id}"`
let boundaryPaths
const pos=({lat,lon})=>[(lon+180)*3.2,(84-lat)*3.2]
const number=n=>String(n).padStart(2,'0')

// Callouts live in screen space so a small European country is also a
// readable target at world scale. The underlying land remains clickable.
function markers(theaters,selected,zoom,width,height){
  const [left,top,w,h]=bounds[zoom],scale=Math.min(width/w,height/h)
  const small=width<540
  return theaters.map(t=>{
    if(zoom==='europe'&&t.id==='MEX')return ''
    const [u,v]=pos(t),x=(u-left-w/2)*scale+width/2,y=(v-top-h/2)*scale+height/2
    const dx=t.id==='BIH'||t.id==='MEX'?-1:1,dy=t.id==='BIH'||t.id==='ROU'?-1:1
    const name=t.id==='BIH'?(small?'BIH':'Bosnia & Herz.'):t.name
    const font=small?13:15,tw=Math.round(font*(name.length*.55+1.65))
    const lx=Math.max(tw/2+3,Math.min(width-tw/2-3,x+dx*(tw/2+Math.min(56,width*.061))))
    const ly=Math.max(17,Math.min(height-17,y+dy*Math.min(62,height*.19)))
    return `<g class="gc-pin${selected===t.id?' chosen':''}" ${actions(t.id)}>
      <path d="M${x},${y} L${lx-dx*tw/2},${ly}" fill="none" stroke="currentColor"/>
      <circle cx="${x}" cy="${y}" r="4" fill="#101513" stroke="currentColor" stroke-width="2"/>
      <circle class="gc-ring" cx="${x}" cy="${y}" r="11" fill="none" stroke="currentColor"/>
      <rect x="${lx-tw/2}" y="${ly-14}" width="${tw}" height="28"/>
      <text x="${lx}" y="${ly+font*.34}" font-size="${font}" text-anchor="middle">${esc(name.toUpperCase())}</text>
    </g>`
  }).join('')
}

function dossier(theater,wins){
  const {id,region,name,missions}=theater
  return `<div class="gc-location">
    <img src="${photos[id]}" alt="">
    <div class="eyebrow">${region}</div><h2>${esc(name)}</h2>
  </div>
  <div class="gc-orders">
    <h3 class="mono">Available operations <span>${number(missions.length)}</span></h3>
    ${missions.map((m,i)=>`<button class="gc-mission${i===0?' primary':''}" data-do="gc-operation" data-mission="${m.id}">
      ${ico(m.icon,24)}
      <span><strong>${esc(m.name)}</strong><small>${esc(m.type)}</small></span>
      ${wins.includes(m.id)?'<span class="gc-complete" title="Completed" aria-label="Completed">'+ico('check')+'</span>':''}
    </button>`).join('')}
  </div>`
}

export class Campaign {
  constructor(app,rosterIds){
    this.app=app
    this.rosterIds=rosterIds
    this.state=campaignState(read(campaignKey,[]))
    this.selected=this.state.reports.at(-1).theater??this.state.known[0].id
    this.zoom='world'
  }
  intro(){this.film=new Cinematic(this.app)}
  close(){
    this.film?.close()
    this.film=null
    this.resize?.disconnect()
    this.resize=null
  }
  map(){
    const {app}=this
    app.history=['menu']
    app.view?.clear()
    if(this.before){
      Object.assign(app,this.before)
      this.mission=this.before=this.result=null
    }
    this.state=campaignState([...this.savedWins(),...this.state.wins])
    this.page=this.state.reports.length-1
    boundaryPaths??=boundaries.map(f=>`<path data-iso="${f.id}" d="${f.d}"/>`).join('')
    $('#screen').innerHTML=`${head('Campaign','Gazprimov',btn('Replay intro','gc-replay','history','slim'))}
      <div class="gc-map">
        <section class="gc-theater" aria-label="Strategic world map">
          <div class="gc-tools">
            <div role="group" aria-label="Map view">
              <button data-do="gc-world">${ico('globe',18)} World</button>
              <button data-do="gc-europe">${ico('cross',18)} Europe</button>
            </div>
            <div class="gc-key">Gazprimov control</div>
          </div>
          <div class="gc-atlas">
            <svg class="gc-world" aria-hidden="true">${boundaryPaths}</svg>
            <svg class="gc-markers" aria-hidden="true"></svg>
          </div>
          <nav class="gc-countries" aria-label="Confirmed countries">
            ${this.state.known.map(t=>`<button class="gc-country" ${actions(t.id)}>${ico('pin',17)}${esc(t.name)}</button>`).join('')}
          </nav>
        </section>
        <aside class="gc-dossier" aria-live="polite"></aside>
        <section class="gc-ledger" aria-label="Captain’s notebook">
          <span class="gc-insignia"><img alt="Gazprimov insignia" src="${insignia}"></span>
          <div class="grow" aria-live="polite"></div>
          <div class="row gc-pages" ${this.page===0?'hidden':''}>
            ${iconBtn('left','gc-older','Older report')}<span class="mono"></span>${iconBtn('right','gc-newer','Newer report')}
          </div>
        </section>
      </div>`
    for(const t of this.state.known){
      const path=$('.gc-world [data-iso="'+t.id+'"]')
      path.dataset.do='gc-country'
      path.dataset.country=t.id
      if(this.revealed===t.id)path.classList.add('gc-reveal')
    }
    this.revealed=null
    this.report()
    this.select(this.selected)
    if(window.ResizeObserver){
      this.resize=new ResizeObserver(()=>this.locate())
      this.resize.observe($('.gc-atlas'))
    }
  }
  locate(){
    if(this.app.screen!=='campaign')return
    const {clientWidth:w,clientHeight:h}=$('.gc-atlas')
    $('.gc-markers').innerHTML=markers(this.state.known,this.selected,this.zoom,w,h)
  }
  report(){
    const {reports}=this.state,entry=reports[this.page]
    $('.gc-ledger .grow').innerHTML=`<div class="eyebrow">Captain’s notebook</div>
      <h3>${esc(entry.title)}</h3><p>${esc(entry.text)}</p>`
    $('.gc-pages .mono').textContent=number(this.page+1)+' / '+number(reports.length)
    $('[data-do=gc-older]').disabled=this.page===0
    $('[data-do=gc-newer]').disabled=this.page===reports.length-1
  }
  select(id){
    const theater=this.state.known.find(t=>t.id===id)
    if(!theater)return
    this.selected=id
    if(id==='MEX')this.zoom='world'
    $('.gc-world').setAttribute('viewBox',bounds[this.zoom].join(' '))
    $('.gc-world').classList.toggle('regional',this.zoom==='europe')
    for(const view of Object.keys(bounds))$('[data-do=gc-'+view+']').setAttribute('aria-pressed',this.zoom===view)
    for(const b of $$('.gc-country'))b.setAttribute('aria-pressed',b.dataset.country===id)
    $('.gc-dossier').innerHTML=dossier(theater,this.state.wins)
    this.locate()
  }
  focus(button){
    for(const el of $$('#screen .nav'))el.classList.remove('nav')
    button.classList.add('nav')
    button.focus({preventScroll:true})
    button.scrollIntoView({block:'nearest',inline:'nearest'})
  }
  action(id,b){
    if(this.film)return this.film.action(id)
    if(this.app.screen!=='campaign')return
    if(id==='gc-country'){
      this.select(b.dataset.country)
      if(this.app.pad||b.matches(':focus-visible,.nav'))this.focus($('.gc-mission'))
      // On a narrow screen the dossier sits below the map. Keep all
      // available operations visible when the player taps a country.
      $('.gc-orders').scrollIntoView({block:'nearest',inline:'nearest'})
    }
    if(id==='gc-operation')this.brief(b.dataset.mission)
    if(id==='gc-replay')this.app.show('intro')
    if(id==='gc-world'||id==='gc-europe'){
      this.zoom=id.slice(3)
      this.select(this.zoom==='europe'&&this.selected==='MEX'?'ROU':this.selected)
    }
    if(id==='gc-older'||id==='gc-newer'){
      const focused=b.matches(':focus-visible,.nav')
      this.page+=id==='gc-older'?-1:1
      this.report()
      if(focused&&b.disabled)this.focus($('.gc-pages button:enabled'))
    }
  }
  brief(id){
    const {app}=this
    const theater=this.state.known.find(t=>t.id===this.selected)
    const mission=theater?.missions.find(m=>m.id===id)
    const choice=missionSlot(id,this.rosterIds)
    if(!mission||choice==null)return
    // Round-trip through the same briefing, squad screen, renderer and
    // simulation as Solo without replacing the player's Solo selection.
    const fields=['choice','practice','playtest','rangeParty','night','intensity','deploymentMap','selection','operationLevel','briefMap']
    this.before=Object.fromEntries(fields.map(k=>[k,app[k]]))
    this.mission=mission
    Object.assign(app,{choice,practice:null,playtest:false,rangeParty:false,night:false,deploymentMap:null})
    app.visit('brief')
  }
  savedWins(){return campaignState(read(campaignKey,[])).wins}
  settle(sim){
    this.result=null
    if(!this.mission||this.app.playtest||this.app.choice!==missionSlot(this.mission.id,this.rosterIds))return
    const {id}=this.mission
    if(!campaignVictory(id,sim))return
    const state=campaignState([...this.savedWins(),...this.state.wins])
    if(state.wins.includes(id))return
    this.state=campaignState([...state.wins,id])
    if(!write(campaignKey,this.state.wins))toast('Campaign storage unavailable. Progress will last for this session.',5500)
    if(this.state.known.length>state.known.length){
      const next=this.state.known.at(-1)
      this.revealed=this.selected=next.id
      this.zoom='europe'
      this.result='New theater · '+next.name
    }
  }
}
