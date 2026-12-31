import {weaponFor} from './kits.js'
import {$} from './ui.js'

export function inputContext(input){
  const {app}=input
  if(app.bench?.mode==='camera')return 'camera'
  if(app.radial?.active)return 'wheel'
  if(app.screen==='game'){
    const p=app.sim.players[app.side]
    if(p.hp<=0)return 'down'
    if(p.transport!=null)return 'drive'
    if(input.zoom)return 'bin'
    if(input.grenade!=null)return 'grenade'
    if(input.tool)return 'tool'
    if(!input.aiming())return 'field'
    const w=weaponFor(p)
    return w.sight.low?'variable':w.power>1?'scope':'ads'
  }
  if(app.setup.active){
    const arm=app.setup.armory,r=arm.range
    if(!arm.active)return 'setup'
    if(!r)return arm.inspect?'inspect':'arm'
    if(r.lobby.visible)return 'lobby'
    return r.right||r.latch||input.router.held('rangeAim')?'rangeAds':'range'
  }
  return ['layout','editor','map'].includes(app.screen)?app.screen:'menu'
}

const movement={forward:'KeyW',backward:'KeyS',left:'KeyA',right:'KeyD',
  lookUp:'ArrowUp',lookDown:'ArrowDown',lookLeft:'ArrowLeft',lookRight:'ArrowRight'}
const dial={dialUp:12,dialDown:13,dialLeft:14,dialRight:15}
const wheelSlot={wheelUp:0,wheelRight:2,wheelDown:4,wheelLeft:6}
const mapSlot={mapUp:0,mapRight:1,mapDown:2,mapLeft:3}
const mapAction={mapRoute:'route',mapAdd:'route',mapUndo:'undoPoint',mapStage:'stage',mapMove:'moveRoute',mapExecute:'go'}
const fieldContexts=new Set(['field','ads','scope','variable','tool','bin','down','grenade','drive'])

// Non-field controllers use the original navigation and stick logic.
// Feed those routines the action's logical button, independent of which
// physical button the user chose. Actions without a button dispatch directly.
export function triggerAction(input,entry,down){
  const {app,keys}=input,{active,context,pad,event}=entry
  const {action,trigger}=active,{id,virtual}=action
  const toggle=trigger==='toggle'
  if(entry.button!=null)return
  if(pad&&virtual&&!toggle&&!fieldContexts.has(context)&&!virtual.includes('+')){
    if(down){
      entry.button=+virtual.slice(3)
      input.pulses.add(entry.button)
    }
    return
  }
  if(down&&context==='drive'&&
    !movement[id]&&!['interact','vision','hud','map','pause','lock','stats'].includes(id)){
    if(id==='fire'&&input.unlocked&&entry.key.startsWith('Mouse'))
      input.drag={x:event.clientX,y:event.clientY,travel:0,lookOnly:true}
    return
  }
  if(movement[id]){
    if(down)keys.add(movement[id])
    else keys.delete(movement[id])
    return
  }
  if(id==='leanLeft'||id==='leanRight'){
    if(down)keys.add(id)
    else keys.delete(id)
    return
  }
  if(id==='grenade'){
    if(down)input.readyGrenade()
    else if(input.grenade!=null){
      if(input.context()==='grenade')input.useTool()
      if(input.grenade!=null)input.setTool(false)
    }
    return
  }
  if(id==='sprint'){
    if(toggle){
      if(down&&pad)input.padSprint=!input.padSprint&&input.sticks[1]<-.1
      if(down&&!pad)input.sprintLatch=!input.sprintLatch
    }else if(down)keys.add('ShiftLeft')
    else keys.delete('ShiftLeft')
    return
  }
  if(id==='crouch'||id==='aim'||id==='hud'){
    const prop=id==='aim'?'mouseAim':id==='hud'?'reveal':'crouch'
    if(toggle||id==='crouch'&&trigger==='tap'){
      if(down&&pad&&id==='crouch'&&input.aiming()&&input.router.held('crouch'))input.leanButton=input.padDuck=true
      else if(down)input[prop]=!input[prop]
    }else input[prop]=down
    return
  }
  if(id==='fire'){
    if(down){
      if(input.unlocked&&entry.key.startsWith('Mouse')&&trigger==='press')
        input.drag={x:event.clientX,y:event.clientY,travel:0}
      else{input.mouseFire=true;app.shotTap()}
    }else{
      if(input.drag&&!input.drag.lookOnly&&input.drag.travel<5&&app.screen==='game'&&!app.radial.active)app.shotTap()
      input.mouseFire=false;input.drag=null
    }
    return
  }
  if(id==='interact'){
    if(down){keys.add('KeyE');input.interact()}
    else{keys.delete('KeyE');input.reviveId=null}
    return
  }
  if(id==='wheel'){
    if(down){
      input.router.cancelPending()
      const source=pad?'pad':'key'
      app.radial.toggle(source,input.priorAxes)
      if(toggle&&app.radial.active)app.radial.latch()
      if(pad&&app.radial.active){entry.button=4;input.pulses.add(4)}
    }else if(!pad)app.radial.release('key')
    return
  }
  if(id==='rangeFire'||id==='rangeAim'){
    const range=app.setup.armory.range
    if(!range||range.lobby.visible)return
    if(id==='rangeFire'){
      range.space=down
      if(down)range.tap=true
    }else if(toggle){
      if(down)range.action('aim')
    }else range.right=down
    return
  }
  if(id==='mapFlick'){
    const map=app.mapUI
    if(app.screen!=='map'||app.settings.toggle)return
    if(down){map.holding=true;map.flick=false}
    else if(map.flick)map.issue()
    else map.cancelFlick()
    return
  }
  if(id==='mapPan'){
    if(app.screen==='map')app.mapUI.panInput(down,event,trigger==='tap')
    return
  }
  if(id==='editTool'||id==='editPick'){
    const ed=app.editor
    if(app.screen!=='editor'||ed.modal||ed.previewPanel)return
    if(!down){
      if(entry.editing)ed.finish()
      return
    }
    if(ed.drag)return
    const cursor=ed.cursor||ed.mapPoint(.5,.5)
    if(id==='editTool'){
      entry.editing=true
      ed.begin(cursor)
    }else{
      ed.insertPoint=ed.snapPoint(cursor)
      ed.choose('select',ed.at(cursor))
    }
    return
  }
  if(!down)return
  if(dial[id])return input.adjustScope(dial[id])
  if(wheelSlot[id]!=null)return app.radial.hover(wheelSlot[id])
  if(mapSlot[id]!=null){
    app.mapUI.flick=app.mapUI.holding
    return app.mapUI.select(mapSlot[id])
  }
  if(mapAction[id])return app.mapUI.issue(mapAction[id])
  if(id.startsWith('soldier')){
    const soldier=app.sim.squads[app.side][+id.at(-1)]
    if(soldier)return app.command('switch',soldier.id)
    return
  }
  switch(id){
    case 'stats':return app.bench.toggle()
    case 'compare':return app.bench.compare()
    case 'pause':return app.pause()
    case 'back':return app.back()
    case 'lock':return input.lock(true)
    case 'guide':if(app.screen==='menu')app.action('controls');return
    case 'resume':if(app.screen==='pause')app.resume();return
    case 'map':case 'mapClose':return app.toggleMap()
    case 'switch':return app.command('switch')
    case 'identify':return input.identify()
    case 'clear':return app.command('clearSync',app.group)
    case 'all':return app.setGroup(0)
    case 'pair1':case 'pair2':return pad?input.selectPair(id==='pair1'?14:15):app.setGroup(+id.at(-1))
    case 'vault':return app.command('vault',input.yaw)
    case 'knife':return app.command('takedown',input.yaw)
    case 'reload':
      if(input.tool)input.setTool(false)
      return app.command('reload')
    case 'ammo':
      if(input.reviveId==null)return app.command('ammo')
      return
    case 'swap':return input.swap()
    case 'power':return input.setPower()
    case 'powerHigh':case 'powerLow':return input.setPower(id==='powerLow')
    case 'vision':return input.cycleVision()
    case 'hold':return app.hold()
    case 'roe':return app.order('roe')
    case 'execute':return app.order('go')
    case 'mark':case 'mapMark':return app.order('mark')
    case 'quick':{
      const order=input.quick()
      if(order.reason)return app.feedback(order.reason)
      return app.command('quick',app.group,order.id,order.point)
    }
    case 'binos':case 'binStow':return input.optics(id==='binos')
    case 'binTag':return app.shotTap()
    case 'binZoom':return input.magnify()
    case 'binIn':case 'binOut':return input.magnify(id==='binIn'?1:-1)
    case 'kit':case 'kitStow':return input.setTool(id==='kit')
    case 'kitUse':return input.useTool()
    case 'grenadePrev':case 'grenadeNext':return input.cycleGrenade(id==='grenadePrev'?-1:1)
    case 'grenadeThrow':return input.useTool()
    case 'grenadeCancel':return input.setTool(false)
    case 'wheelConfirm':case 'wheelSelect':return app.radial.choose()
    case 'wheelBack':return app.radial.back()
    case 'wheelNext':return app.radial.nextPage()
    case 'wheelEdit':return app.radial.configure()
    case 'wheelStage':return app.radial.stage()
    case 'wheelPrevItem':case 'wheelNextItem':return app.radial.cycle(id==='wheelPrevItem'?-1:1)
    case 'wheelPrevPair':case 'wheelNextPair':return app.groupBy(id==='wheelPrevPair'?-1:1)
    case 'mapNext':return app.mapUI.nextPage()
    case 'mapZoom':return app.mapUI.toggleZoom()
    case 'mapConfirm':return app.mapUI.issue()
    case 'mapPrevItem':case 'mapNextItem':
      app.mapUI.flick=app.mapUI.holding
      return app.mapUI.cycle(id==='mapPrevItem'?-1:1)
    case 'mapPoint':return app.mapUI.pointerAction()
    case 'mapFine':case 'queue':return
    case 'armScrollIn':case 'armScrollOut':return app.setup.armory.stage.scroll(id==='armScrollIn',event)
    case 'editScrollIn':case 'editScrollOut':return app.editor.scroll(id==='editScrollIn',event)
    case 'setupAll':case 'setupReset':return $(id==='setupAll'?'[data-do="sq-all"]':'[data-do="sq-default"]').click()
    case 'setupDone':return app.back()
    case 'layoutPrev':case 'layoutNext':return app.wheelEditor.stepFilter(id==='layoutPrev'?-1:1)
    case 'rangeHigh':case 'rangeLow':{
      const r=app.setup.armory.range
      if(r.spec.sight.low&&r.low!==(id==='rangeLow'))r.action('power')
      return
    }
    default:return sendShortcut(input,entry)
  }
}

// Feed the editor or armory the original semantic shortcut. This preserves
// native focus, modal restrictions, undo and held arrow repetition without
// sending a synthetic DOM event back through the input router.
export function sendShortcut(input,entry){
  const {app}=input,{action}=entry.active
  const shortcut=action.defaults[0][0]?.code
  if(!shortcut)return
  const parts=shortcut.split('+'),code=parts.pop(),event=entry.event
  // Shift accelerates nudging and panning. A user-defined Shift chord
  // must not turn Undo into Redo or Search into Help.
  const fast=entry.context==='editor'&&event?.shiftKey&&!entry.parts.includes('Shift')&&
    (action.id.startsWith('nav')||action.id.startsWith('studio'))
  const e={code,ctrlKey:parts.includes('Ctrl'),shiftKey:parts.includes('Shift')||fast,
    target:event?.target?.matches?event.target:document.activeElement,repeat:!!event?.repeat,preventDefault(){}}
  // The router consumes the physical key, including Enter. Preserve the
  // button's native activation for a remapped Confirm as well. A preview
  // panel may otherwise swallow the shortcut to protect the draft.
  if((action.id==='confirm'||action.id==='armEquip'&&!e.target.hasAttribute('data-option'))&&
      e.target.matches('button:focus-visible')){
    if(!e.repeat)e.target.click()
    return
  }
  if(app.setup.active&&app.setup.key(e))return
  if(app.screen==='editor'&&app.editor.key(e))return
  if(app.screen==='layout'&&app.wheelEditor.key(e))return
  if(code.startsWith('Arrow'))input.nav(code.slice(5))
  else if(code==='Enter'&&!e.repeat)input.pressNav()
}
