import {clamp,home,TAU} from './math.js'
import {$,all,bind,button,click,toast} from './ui.js'

export function controls(app){
  const stage=$('stage'),scene=$('scene'),pointers=new Map()
  function override(){
    app.settings.orbit=false
    $('orbit').checked=false
  }
  function zoom(amount){
    override()
    app.pose.radius=clamp(app.pose.radius*Math.exp(amount),21,67)
  }
  function turn(x,y){
    override()
    app.pose.yaw=(app.pose.yaw-x*.005)%TAU
    app.pose.pitch=clamp(app.pose.pitch+y*.004,-.04,.78)
  }
  function reset(){
    override()
    app.pose=home()
  }
  function pause(){
    app.paused=!app.paused
    button('motion',app.paused?'Play':'Pause',app.paused?'Resume animation':'Pause animation','Space')
  }
  function save(){
    app.capture=true
  }
  const full=()=>document.fullscreenElement===stage||stage.classList.contains('wide')
  function sync(){
    button('full',full()?'Minimize':'Maximize',full()?'Exit full screen':'Full screen','F')
  }
  async function toggleFull(){
    if(document.fullscreenElement)await document.exitFullscreen()
    else if(stage.classList.contains('wide'))stage.classList.remove('wide')
    else{
      try{await stage.requestFullscreen()}
      catch{stage.classList.add('wide')}
    }
    sync()
    scene.focus({preventScroll:true})
  }
  function help(){
    if(full()){toast('Exit full screen to open shortcuts.');return}
    $('shortcuts').showModal()
  }
  document.addEventListener('fullscreenchange',sync)
  click('help',help)
  click('keys',help)
  for(const el of all('.close'))el.addEventListener('click',()=>el.closest('dialog').close())
  click('motion',pause)
  click('home',reset)
  click('shot',save)
  click('full',toggleFull)

  const distance=()=>{
    const [a,b]=pointers.values()
    return Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))
  }
  bind('scene','pointerdown',e=>{
    if(app.benchmark||e.button!==0)return
    scene.setPointerCapture(e.pointerId)
    scene.focus({preventScroll:true})
    pointers.set(e.pointerId,e)
  })
  bind('scene','pointermove',e=>{
    const last=pointers.get(e.pointerId)
    if(!last||app.benchmark)return
    const previous=pointers.size>1?distance():0
    pointers.set(e.pointerId,e)
    if(previous)zoom(Math.log(previous/distance()))
    else turn(e.x-last.x,e.y-last.y)
  })
  for(const event of ['pointerup','pointercancel','lostpointercapture'])
    bind('scene',event,e=>pointers.delete(e.pointerId))
  scene.addEventListener('wheel',e=>{
    if(app.benchmark||e.ctrlKey)return
    e.preventDefault()
    zoom(clamp(e.deltaY*(e.deltaMode===0?.001:.04),-.45,.45))
  },{passive:false})

  document.addEventListener('keydown',async e=>{
    if(e.altKey||e.metaKey||e.ctrlKey||document.querySelector('dialog[open]'))return
    if(app.benchmark){
      if(e.key==='Escape')app.cancel()
      return
    }
    if(e.target.matches('input,select,textarea'))return
    if(e.key==='?'){help();return}
    if(e.key.toLowerCase()==='b'&&!e.repeat){
      if(full())await toggleFull()
      app.setup()
      return
    }
    if(app.page!=='dashboard')return
    if(e.key===' '&&e.target.closest('button,a'))return
    const keys={
      arrowleft:()=>turn(12,0),arrowright:()=>turn(-12,0),
      arrowup:()=>turn(0,10),arrowdown:()=>turn(0,-10),
      '=':()=>zoom(-.08),'+':()=>zoom(-.08),'-':()=>zoom(.08),
      r:reset,p:save,f:toggleFull,' ':pause
    }
    if(e.key==='Escape'&&stage.classList.contains('wide'))toggleFull()
    const k=e.key.toLowerCase()
    if(Object.hasOwn(keys,k)){
      e.preventDefault()
      if(!e.repeat||k.startsWith('arrow')||'+-='.includes(k))keys[k]()
    }
  })
  return {reset,pause}
}
