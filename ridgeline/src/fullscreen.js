import {toast} from './ui.js'

// Browsers require a trusted gesture to enter fullscreen. Use the first
// click or key after the game's own handlers have requested pointer lock.
export function bindFullscreen(app){
  const root=document.documentElement
  let pending=false,startup=true
  const stopStartup=()=>{
    startup=false
    window.removeEventListener('click',start)
    window.removeEventListener('keydown',start)
  }
  async function toggle(manual=true){
    if(pending)return
    stopStartup()
    pending=true
    try{
      if(document.fullscreenElement){
        if(manual)await document.exitFullscreen()
      }else if(root.requestFullscreen)await root.requestFullscreen()
      else if(manual)toast('Use the fullscreen command in your browser.')
    }catch{
      if(manual)toast('Fullscreen is unavailable in this window.')
    }finally{pending=false}
  }
  function start(e){
    if(!startup||!e.isTrusted||e.repeat||e.metaKey||e.ctrlKey||e.altKey||
      e.code==='Escape'||e.code==='F11'||navigator.userActivation?.isActive===false)return
    if(app.settings.autoFullscreen)toggle(false)
    else stopStartup()
  }
  if(!app.studio){
    window.addEventListener('click',start)
    window.addEventListener('keydown',start)
  }
  document.addEventListener('fullscreenchange',async()=>{
    const full=!!document.fullscreenElement
    if(app.screen==='menu')app.show('menu')
    const button=document.querySelector('.settings-page [data-do="full"]')
    if(button)button.lastElementChild.textContent=full?'Exit fullscreen':'Fullscreen'
    // Request only Escape. A long press remains the browser's way out.
    // Permission can be denied, including in embedded or insecure frames.
    try{
      if(full)await navigator.keyboard?.lock(['Escape'])
      else navigator.keyboard?.unlock()
    }catch{}
  })
  return toggle
}
