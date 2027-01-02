import {ico,iconBtn,$} from './ui.js'
import origins from '../campaign-preview/assets/origins.jpg'
import industry from '../campaign-preview/assets/industry.jpg'
import maksim from '../campaign-preview/assets/maksim.jpg'
import power from '../campaign-preview/assets/power.jpg'
import resistance from '../campaign-preview/assets/resistance.jpg'
import deployment from '../campaign-preview/assets/deployment.jpg'
import narration from '../assets/gazprimov/briefing.mp3'

// Midpoints of the pauses between paragraphs in the final master. The
// officer addresses the Captain after the music-only title (106.3–110.2 s).
const scenes=[
  [0,'origins',origins,'A post-Soviet industrial district in winter','42% 55%'],
  [17.45,'industry',industry,'Private security at an industrial plant','60% 45%'],
  [35.72,'maksim',maksim,'Yaroslav Maksim at a press conference and with his troops','50% 45%'],
  [53.15,'power',power,'Gazprimov troops and armored vehicles','40% 50%'],
  [69.59,'resistance',resistance,'Civilians and aid workers in a damaged town','56% 45%'],
  [86.78,'deployment',deployment,'A team aboard the transport aircraft','29% 42%'],
  [106.46,'title'],
  [109.91,'orders',deployment,'The Captain and squad en route to deployment','67% 40%']
]
const clock=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
const ease=v=>v*v*(3-2*v)
const clamp=v=>Math.max(0,Math.min(v,1))

export class Cinematic {
  constructor(app){
    this.app=app
    const screen=$('#screen')
    screen.innerHTML=`<section class="gc-film" aria-label="Gazprimov campaign preview">
      <div class="gc-frames">${scenes.map(([,id,src,alt,origin])=>src?
        `<img data-scene="${id}" src="${src}" alt="${alt}" style="transform-origin:${origin}" draggable="false">`:
        '<div data-scene="title" class="title-wrap"><h1><span>Ghost</span> <span>Commander</span></h1></div>').join('')}</div>
      <div class="gc-film-tools">
        <div class="gc-film-state" role="status"></div>
        <input aria-label="Seek introduction" class="gc-seek" type="range" min="0" max="151" step="0.1" value="0" disabled>
        <div class="row">
          ${iconBtn('pause','gc-play','Pause introduction')}
          <span class="mono gc-elapsed"></span>
          ${iconBtn('volume','gc-mute','Mute introduction')}
          <input aria-label="Introduction volume" class="gc-volume" type="range" min="0" max="100" step="1">
          <button data-do="gc-skip" class="gc-skip">Main menu ${ico('march',18)}</button>
        </div>
      </div>
    </section>`
    this.root=$('.gc-film')
    this.frames=[...this.root.querySelectorAll('[data-scene]')]
    this.play=$('[data-do=gc-play]')
    this.play.classList.add('primary')
    this.mute=$('[data-do=gc-mute]')
    this.volume=$('.gc-volume')
    this.seek=$('.gc-seek')
    this.clock=$('.gc-elapsed')
    this.status=$('.gc-film-state')
    this.motion=app.settings.motion&&!matchMedia('(prefers-reduced-motion: reduce)').matches
    this.track=app.sound.narrate(narration,()=>this.finish())
    this.volume.value=this.track.volume
    this.volume.oninput=()=>{
      this.track.volume=+this.volume.value
      this.track.mute=false
      this.level()
    }
    this.seek.oninput=()=>this.jump(+this.seek.value)
    // Dragging the playhead previews frames silently. Resume only if the
    // user was already playing when the scrub began.
    this.seek.onpointerdown=e=>{
      this.scrubbing=!this.track.paused
      this.track.pause()
      this.seek.setPointerCapture(e.pointerId)
    }
    this.seek.onlostpointercapture=()=>{
      if(this.scrubbing&&!document.hidden)this.track.play()
      this.scrubbing=false
    }
    this.root.onpointermove=this.root.onpointerdown=this.root.onfocusin=()=>this.reveal()
    this.reveal()
    this.level()
    this.frame()
  }
  reveal(){
    this.root.classList.remove('quiet')
    this.hideAt=performance.now()+2650
  }
  level(){
    const {mute,volume}=this.track,silent=mute||!volume
    this.app.sound.set()
    this.mute.innerHTML=ico(silent?'mute':'volume')
    this.mute.ariaLabel=this.mute.title=silent?'Unmute introduction':'Mute introduction'
    this.volume.title=volume+'%'
    this.reveal()
  }
  jump(time){
    this.track.seek(time)
    this.reveal()
    this.frame()
  }
  action(id){
    const t=this.track
    if(id==='gc-skip')return this.finish()
    if(id==='gc-play'){
      if(t.paused||t.blocked)t.play()
      else t.pause()
    }
    if(id==='gc-mute'){
      t.mute=!t.mute&&!!t.volume
      if(!t.volume)t.volume=+this.volume.value||this.app.settings.volume||72
      this.volume.value=t.volume
      this.level()
    }
    this.reveal()
    this.frame()
  }
  key(e){
    this.reveal()
    if(e.metaKey||e.ctrlKey||e.altKey)return
    if(e.code==='Space'||e.code==='KeyM'||(e.code==='Enter'&&e.target.type==='range')){
      e.preventDefault()
      if(!e.repeat)this.action(e.code==='KeyM'?'gc-mute':'gc-play')
      return true
    }
    if(e.target!==this.volume&&(e.code==='ArrowLeft'||e.code==='ArrowRight')){
      e.preventDefault()
      this.jump(this.track.time+(e.code==='ArrowLeft'?-5:5))
      return true
    }
  }
  frame(){
    const t=this.track,time=t.time,total=t.duration
    const state=t.failed?'Audio unavailable. Select Play to retry.':t.blocked?'Click Play or press a key to enable sound.':t.loading?'Loading briefing…':''
    const play=t.paused||t.blocked
    if(play!==this.lastPlay){
      if(!play)this.reveal()
      this.lastPlay=play
      this.play.innerHTML=ico(play?'play':'pause')
      this.play.ariaLabel=this.play.title=play?'Play introduction':'Pause introduction'
    }
    if(this.status.textContent!==state)this.status.textContent=state
    const elapsed=clock(time)+' / '+(total?clock(total):'–:––')
    if(this.clock.textContent!==elapsed)this.clock.textContent=elapsed
    if(total&&this.seek.disabled){
      // Network and decode time should not consume the player's first
      // opportunity to use the controls.
      this.reveal()
      this.seek.max=String(Math.floor(total*10)/10)
      this.seek.disabled=false
    }
    if(Math.abs(+this.seek.value-time)>.05){
      this.seek.value=time
      this.seek.setAttribute('aria-valuetext',elapsed)
    }
    this.root.classList.toggle('quiet',!!total&&!play&&performance.now()>this.hideAt)
    // Derive both the dissolve and camera position from sample time. Even
    // seeking backwards while paused reconstructs exactly the same frame.
    for(let i=0;i<scenes.length;i++){
      const [start,id]=scenes[i],end=scenes[i+1]?.[0]??(total||151)
      const el=this.frames[i]
      // Dissolve between photographs, but leave a clean black cut on
      // either side of the title and at the handoff to the atlas.
      const fadeIn=id==='title'||id==='orders'?clamp((time-start)/.5):
        i===0?clamp(.5+time):clamp((time-start+.6)/1.2)
      const fadeOut=id==='title'||scenes[i+1]?.[1]==='title'||i===scenes.length-1?
        clamp((end-time)/.6):clamp((end-time+.6)/1.2)
      const opacity=fadeIn*fadeOut
      if(el.hidden!==(opacity===0))el.hidden=opacity===0
      if(!opacity)continue
      const phase=clamp((time-start)/(end-start))
      el.style.opacity=ease(opacity)
      if(this.motion)el.style.transform='scale('+(1+.042*(i%2?1-phase:phase))+')'
    }
  }
  finish(){
    if(this.app.screen==='intro')this.app.show('menu')
  }
  close(){this.track.close()}
}
