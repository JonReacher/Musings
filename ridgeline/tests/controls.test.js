import test from 'node:test'
import assert from 'node:assert/strict'
import {actions,byId,chord,cleanBindings,conflicts,editBinding,resetBinding,slotValue,slotDefault,
  validSlot,buttonLabel,buttonList,codeName} from '../src/bindings.js'
import {hudParts,changeHudPart,cleanHudParts,hudLevels,validHudMode} from '../src/hud-settings.js'
import {InputRouter} from '../src/input-router.js'
import {triggerAction} from '../src/input-actions.js'

const bind=(code,trigger='press')=>({code,trigger})
test('every action has distinct, valid defaults',()=>{
  const s={}
  assert.equal(Object.keys(byId).length,actions.length)
  for(const a of actions)for(let i=0;i<4;i++){
    const v=slotDefault(s,a.id,i)
    assert(validSlot(a,i>>1,v),a.id)
    assert.deepEqual(conflicts(s,a.id,i,v),[],a.id)
    if(v)assert(codeName(v.code))
  }
  assert.equal(buttonLabel(s,'quick',true),'RS')
  assert.equal(buttonList(s,'quick',false),'F / MMB')
})

test('only overlapping contexts and gestures collide, including secondary inputs',()=>{
  const s={bindings:{}}
  assert.deepEqual(conflicts(s,'reload',0,bind('Mouse0')).map(c=>c.id),['fire','kitUse'])
  assert.deepEqual(conflicts(s,'reload',0,bind('Enter')).map(c=>[c.id,c.i]),[['fire',1],['kitUse',1]])
  assert.deepEqual(conflicts(s,'mapZoom',0,bind('KeyW')),[])
  assert.deepEqual(conflicts(s,'switch',2,bind('Pad2','tap')).map(c=>c.id),['reload','kitStow'])
  assert.deepEqual(conflicts(s,'switch',2,bind('Pad2','hold')).map(c=>c.id),['kit','kitStow'])
  assert.deepEqual(conflicts(s,'switch',2,bind('Pad2')).map(c=>c.id),['reload','kit','kitStow'])
  assert.deepEqual(conflicts(s,'fire',0,bind('Ctrl+KeyR')),[])
  assert.equal(editBinding(s,'reload',0,bind('Enter')),null)
  assert.deepEqual(s.bindings,{})
})

test('swap is atomic, replace clears only conflicts and reset restores the action',()=>{
  const s={bindings:{}}
  s.bindings=editBinding(s,'reload',0,bind('KeyF'),'swap')
  assert.equal(buttonLabel(s,'quick'),'R')
  assert.equal(buttonLabel(s,'reload'),'F')
  s.bindings=editBinding(s,'reload',1,bind('Ctrl+Mouse4'))
  assert.equal(buttonList(s,'reload',false),'F / Ctrl + Mouse 5')
  s.bindings=cleanBindings(JSON.parse(JSON.stringify(s.bindings)))
  assert.equal(buttonList(s,'reload',false),'F / Ctrl + Mouse 5')
  s.bindings=resetBinding(s,'reload')
  assert.equal(buttonLabel(s,'reload'),'R')
  assert.equal(buttonLabel(s,'quick'),'MMB')
  s.bindings=resetBinding(s,'quick')
  assert.deepEqual(s.bindings,{})
  // Y already handles weapon swaps and switching soldiers.
  assert.equal(editBinding(s,'fire',2,bind('Pad3'),'swap'),null)
  s.bindings=editBinding(s,'fire',2,bind('Pad3'),'replace')
  assert.equal(buttonLabel(s,'fire',true),'Y')
  for(const id of ['switch','swap'])assert.equal(slotValue(s,id,2),null)
})

test('input persistence accepts only known actions, devices, codes and gestures',()=>{
  const raw={'aim.1':bind('Mouse4','toggle'),'aim.2':null,'reload.0':bind('Pad11'),'hud.3':bind('KeyQ'),
    'binTag.0':bind('Escape'),'quick.1':bind('<x>'),'reload.2':bind('Pad8','toggle'),'bad.0':null,
    'vision.2':bind('Pad1+Pad1'),'stats.0':bind('WheelUp','hold'),'stats.1':bind('Alt+KeyK')}
  assert.deepEqual(cleanBindings(raw),{'aim.1':bind('Mouse4','toggle'),'aim.2':null,'stats.1':bind('Alt+KeyK')})
  assert.deepEqual(cleanBindings(null),{})
  assert.equal(chord('KeyK',['ShiftLeft','ControlRight','AltLeft']),'Ctrl+Alt+Shift+KeyK')
  assert.equal(chord('Pad2',['Pad6','Pad2']),'Pad6+Pad2')
})

test('new combat shortcuts yield to saved bindings only where their contexts overlap',()=>{
  const old={'fire.0':bind('KeyI'),'reload.0':bind('KeyF'),'sprint.1':bind('KeyU','toggle'),'hud.1':bind('Mouse3'),
    'mapRight.0':bind('Mouse4'),'vision.2':bind('Pad2+Pad3')}
  const settings={bindings:cleanBindings(old,true)}
  assert.deepEqual(settings.bindings,{...old,'ammo.0':null,'ammo.2':null,'grenade.0':null,'leanLeft.1':null,'quick.0':null})
  assert.equal(buttonList(settings,'leanLeft',false),',')
  assert.equal(buttonList(settings,'leanRight',false),'. / Mouse 5')
  assert.equal(buttonLabel(settings,'grenade',true),'B')
  assert.deepEqual(cleanBindings(settings.bindings,true),settings.bindings)
  assert.deepEqual(cleanBindings({},true),{})
})

function inputTest(bindings={}){
  const events=[]
  const input={context:()=>input.mode,mode:'field',app:{settings:{bindings}},trigger:(entry,down)=>events.push([entry.active.action.id,down])}
  input.router=new InputRouter(input)
  return {input,events,r:input.router}
}

test('input release follows the pressed action across a context switch and two physical holds',()=>{
  const {input,r,events}=inputTest()
  r.press('Mouse0',[])
  r.press('Enter',[])
  input.mode='map'
  r.release('Enter')
  assert.deepEqual(events,[['fire',true],['fire',true]])
  r.release('Mouse0')
  r.press('Enter',[])
  r.release('Enter')
  assert.deepEqual(events.slice(-3),[['fire',false],['mapConfirm',true],['mapConfirm',false]])
})

test('paired tap and hold, overlays, wheel gestures and modified mouse bindings',()=>{
  const {input,r,events}=inputTest({'reload.0':bind('Shift+Mouse0','tap'),'vision.0':bind('Shift+Mouse0','hold')})
  r.press('Mouse0',['ShiftRight'])
  r.advance(.49);r.release('Mouse0')
  assert.deepEqual(events,[['reload',true],['reload',false]])
  events.length=0
  r.press('Mouse0',['ShiftLeft'])
  r.advance(.5);r.advance(1);r.release('Mouse0')
  assert.deepEqual(events,[['vision',true],['vision',false]])
  events.length=0
  r.press('Mouse0',['ShiftLeft'])
  input.mode='map';r.advance(.5);r.release('Mouse0')
  assert.deepEqual(events,[])
  r.press('WheelDown',[]);r.release('WheelDown')
  assert.deepEqual(events,[['mapNextItem',true],['mapNextItem',false]])
})

test('Full preserves preferences, Simple is contextual, Off removes every overlay and reveal is temporary',()=>{
  const s={fps:true,radioCaptions:false}
  assert.equal(hudLevels(s).weapon,'full')
  assert.equal(hudLevels(s).captions,false)
  assert.equal(hudLevels(s).fps,'full')
  s.hudMode='simple'
  assert.equal(hudLevels(s).weapon,'simple')
  assert.equal(hudLevels(s).fps,false)
  changeHudPart(s,'goals','off')
  changeHudPart(s,'weapon','full')
  changeHudPart(s,'captions','simple')
  const mix=hudLevels(s)
  assert.equal(mix.goals,false)
  assert.equal(mix.captions,'simple')
  assert.equal(mix.weapon,'full')
  assert.equal(mix.stealth,'simple')
  s.hudMode='off'
  assert.deepEqual(Object.keys(hudLevels(s)),hudParts)
  assert(Object.values(hudLevels(s)).every(level=>!level))
  assert.equal(hudLevels(s,true).goals,'full')
  assert.equal(s.hudMode,'off')
  s.hudMode='custom'
  assert.deepEqual(hudLevels(s),mix)
  for(const id of hudParts){
    for(const level of ['full','simple','off']){
      const before={...hudLevels(s)}
      changeHudPart(s,id,level)
      assert.deepEqual(hudLevels(s),{...before,[id]:level==='off'?false:level})
    }
  }
  assert.deepEqual(cleanHudParts({weapon:'bad',unknown:'full',allies:'simple'}),{allies:'simple'})
  assert.equal(validHudMode('other'),'full')
})

test('a modifier used in a shortcut does not also toggle crouch or issue an order',()=>{
  const {input,events,r}=inputTest({'reload.0':bind('Ctrl+KeyR'),'hud.2':bind('Pad5+Pad2')})
  for(const key of ['ControlLeft','ControlRight']){
    events.length=0
    r.press(key,[]);r.advance(.1)
    r.press('KeyR',[key]);r.release('KeyR');r.release(key)
    assert.deepEqual(events,[['reload',true],['reload',false]])
    r.press(key,[]);r.advance(.1);r.release(key)
    assert.deepEqual(events.slice(2),[['crouch',true],['crouch',false]])
  }
  for(const order of [['Pad5','Pad2'],['Pad2','Pad5']]){
    events.length=0
    for(const key of order)r.press(key,order)
    r.release('Pad2');r.release('Pad5')
    assert.deepEqual(events,[['hud',true],['hud',false]])
  }
  events.length=0
  input.mode='setup'
  r.press('Pad5',['Pad5'])
  assert.deepEqual(events,[['setupReset',true]])
})

test('sustained actions accept only gestures with an observable duration',()=>{
  assert(!validSlot(byId.forward,0,bind('WheelUp')))
  assert(!validSlot(byId.hud,0,bind('KeyJ','tap')))
  assert(validSlot(byId.hud,0,bind('WheelUp','toggle')))
  assert(validSlot(byId.sprint,0,bind('ControlLeft','hold')))
  assert(validSlot(byId.fire,0,bind('Mouse0','tap')))
})

test('stick clicks distinguish movement and sync IDs in ADS from hip-fire actions',()=>{
  const {r}=inputTest()
  const ids=(context,code)=>r.lookup(code,context,[]).map(item=>item.action.id)
  for(const context of ['ads','scope','variable']){
    assert.deepEqual(ids(context,'Pad11'),['quick'])
    assert.deepEqual(ids(context,'Pad10'),['identify','clear'])
    assert.deepEqual(ids(context,'KeyZ'),['identify'])
  }
  assert.deepEqual(ids('field','Pad11'),['knife'])
  assert.deepEqual(ids('field','Pad10'),['sprint'])
  assert.deepEqual(ids('field','Pad5'),[])
  for(const code of ['KeyF','Mouse1'])assert.deepEqual(ids('field',code),['quick'])
  assert.deepEqual(ids('bin','KeyF'),['binTag'])
  assert.deepEqual(ids('bin','Pad5'),['binTag'])
  assert.deepEqual(ids('map','Mouse1'),['mapPan'])
  assert.deepEqual(ids('field','Pad13'),['vision','hold'])
  assert.deepEqual(ids('field','Pad12'),['binos','roe'])
  assert.deepEqual(ids('field','Pad14'),['pair1'])
  assert.deepEqual(ids('field','Pad15'),['pair2'])
})

test('move and route shortcuts send the actual selection, and arrow keys point at matching sectors',()=>{
  const {input,r}=inputTest()
  const point={x:4,z:50},events=[]
  input.trigger=(entry,down)=>triggerAction(input,entry,down)
  input.quick=()=>input.app.group===1?{id:'moveRoute',point:null}:{id:'move',point}
  Object.assign(input.app,{
    group:2,command:(...args)=>events.push(args),
    radial:{hover:slot=>events.push(['wheel',slot])},
    mapUI:{select:slot=>events.push(['map',slot])}
  })
  const tap=key=>{r.press(key,[]);r.release(key)}
  tap('KeyF')
  tap('Mouse1')
  input.mode='ads'
  input.app.group=1
  tap('Pad11')
  r.advance(.25)
  assert.deepEqual(events.splice(0),[
    ['quick',2,'move',point],['quick',2,'move',point],['quick',1,'moveRoute',null]
  ])
  for(const mode of ['wheel','map']){
    input.mode=mode
    for(const direction of ['Up','Right','Down','Left'])tap('Arrow'+direction)
    assert.deepEqual(events.splice(0),[0,1,2,3].map(slot=>[mode,slot]))
  }
})

test('Move double taps capture the second heading, never an intervening move or route',()=>{
  for(const [key,mode] of [['KeyF','field'],['Mouse1','ads'],['Pad11','scope'],['Pad11','variable'],['KeyR','field']]){
    const {input,r}=inputTest(key==='KeyR'?{'quick.0':bind('KeyR'),'reload.0':null}:{})
    const calls=[]
    input.mode=mode
    input.trigger=(e,down)=>triggerAction(input,e,down)
    input.quick=()=>input.yaw===0?{reason:'Aim at terrain'}:{id:'moveRoute',point:null}
    Object.assign(input.app,{group:1,command:(...args)=>calls.push(args),feedback:msg=>calls.push(msg)})
    const press=()=>{r.press(key,[]);r.release(key)}
    input.yaw=0;press();r.advance(.12);input.yaw=1;press()
    input.app.group=2;press();r.advance(.08);input.yaw=-2;press()
    r.advance(.4)
    assert.deepEqual(calls,[['awareness',1,1],['awareness',2,-2]])
    press();r.advance(.15);r.cancelPending();r.advance(.2)
    assert.equal(calls.length,2)
    press();input.mode='field';input.yaw=0;r.advance(.26)
    assert.deepEqual(calls[2],['quick',2,'moveRoute',null])
  }
})
