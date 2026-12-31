import test from 'node:test'
import assert from 'node:assert/strict'
import {readPad,dpadPress,padGroup,padBindings,wheelDirection,pulse,advancePulse,stopPulse,testPulse,rumbleCapabilities} from '../src/gamepad.js'
import {WEAPONS} from '../src/kits.js'

function xbox(axes=[0,0,0,0],down=[]){
  const buttons=Array.from({length:17},(_,i)=>({pressed:down.includes(i),value:0}))
  return {id:'Xbox Wireless Controller',mapping:'standard',axes,buttons}
}

test('use the active Xbox pad across gaps, idle devices and disconnected slots',()=>{
  const idle=xbox(),active=xbox(undefined,[0])
  const pads=[null,idle,{...active,connected:false},active]
  assert.equal(readPad(pads,1).index,3)
  idle.buttons[1].pressed=true
  assert.equal(readPad(pads,3).index,3)
  assert.equal(readPad([null,{...active,connected:false}]),undefined)
})

test('radial dead zone suppresses drift and preserves direction and full travel',()=>{
  const p=xbox([.12,.12,1,-1])
  const {axes}=readPad([p])
  assert.deepEqual(axes.slice(0,2),[0,0])
  assert.ok(Math.abs(Math.hypot(...axes.slice(2))-1)<1e-8)
  assert.equal(axes[2],-axes[3])
  p.axes=[.3,-.4,0,.25]
  const [x,y,h,v]=readPad([p],0,25).axes
  assert.ok(Math.abs(x-.2)<1e-8&&Math.abs(y+4/15)<1e-8)
  assert.deepEqual([h,v],[0,0])
})

test('standard analog triggers and Linux xpad map to the same Xbox buttons',()=>{
  const standard=xbox([0,0,.6,-.8],[8,9,10,12,15])
  standard.buttons[6].value=.9
  standard.buttons[7].value=.1
  const raw=xbox([0,0,.8,.6,-.8,-.8,1,-1],[6,7,9])
  raw.mapping=''
  raw.buttons.length=11
  assert.deepEqual(readPad([raw]),readPad([standard]))
  raw.axes[2]=-1
  raw.axes[5]=1
  assert.deepEqual(readPad([raw]).buttons.slice(6,8),[false,true])
  assert.equal(readPad([{...raw,id:'Flight stick'}]),undefined)
})

test('direct pair selection, same side for all, and optional cyclic selection',()=>{
  assert.deepEqual([0,1,2].map(group=>padGroup(group,14)),[1,0,1])
  assert.deepEqual([0,1,2].map(group=>padGroup(group,15)),[2,2,0])
  assert.deepEqual([0,1,2].map(group=>padGroup(group,14,true)),[2,0,1])
  assert.deepEqual([0,1,2].map(group=>padGroup(group,15,true)),[1,2,0])
  assert.deepEqual(padBindings({}),{quick:11,mark:5,quickKey:'Press RS',markKey:'RB'})
  assert.deepEqual(padBindings({quickButton:'rb'}),{quick:5,mark:11,quickKey:'RB',markKey:'Press RS'})
})

test('rolling or pressing diagonal D-pad contacts sends one action, favoring the recipient',()=>{
  let was=[]
  const push=(...contacts)=>{
    const now=readPad([xbox(undefined,contacts)]).buttons
    const d=dpadPress(now,was);was=now
    return d
  }
  assert.deepEqual([push(15,12),push(12),push(12,14),push(),push(14,13),push(13),push(),push(13)],
    [15,0,0,0,14,0,0,13])
  assert.equal(push(),0)
  assert.equal(push(14,15),0)
  assert.equal(dpadPress(Array(15).fill(false),[]),0)
})

test('each octant resists bounce, including wraparound, and has a neutral escape',()=>{
  const direction=(steps,previous=-1,r=1)=>{
    const a=steps*Math.PI/4
    return wheelDirection(Math.sin(a)*r,-Math.cos(a)*r,previous)
  }
  for(let i=0;i<8;i++){
    assert.equal(direction(i),i)
    for(const s of [-1,1]){
      assert.equal(direction(i+s*.57,i),i)
      assert.equal(direction(i+s*.68,i),(i+s+8)%8)
    }
    assert.equal(direction(i,-1,.32),-1)
    assert.equal(direction(i,-1,.42),i)
    assert.equal(direction(i+1,i,.25),i)
    assert.equal(direction(i,i,.13),-1)
  }
})

test('vibration is optional, differentiated and safe on unavailable actuators',async()=>{
  const effects=[],pad={vibrationActuator:{playEffect:(...args)=>effects.push(args)}}
  pulse(null,'light',true);pulse({},'strong',true);pulse(pad,'off',true)
  assert.equal(effects.length,0)
  pulse(pad,'light',false);pulse(pad,'light',true);pulse(pad,'strong',true)
  assert(effects.every(([name])=>name==='dual-rumble'))
  const [select,confirm,strong]=effects.map(([,e])=>e)
  assert(confirm.duration>select.duration&&confirm.strongMagnitude>select.strongMagnitude)
  assert(strong.weakMagnitude>confirm.weakMagnitude&&strong.weakMagnitude<=1)
  pad.vibrationActuator.playEffect=()=>{throw Error('Disconnected')}
  pulse(pad,'light',false)
  pad.vibrationActuator.playEffect=()=>Promise.reject(Error('Unsupported'))
  pulse(pad,'strong',true)
  await Promise.resolve()
})

test('recoil clears the automatic fire interval and a heavy shot rolls off into the grips',()=>{
  const events=[],state={triggerRumble:true}
  const pad={vibrationActuator:{effects:['dual-rumble','trigger-rumble'],
    playEffect:(name,options)=>events.push({name,...options}),reset:()=>events.push('reset')}}
  for(const id of Object.keys(WEAPONS)){
    pulse(pad,'strong',id,1,state)
    const e=events.at(-1)
    assert.equal(e.name,'trigger-rumble')
    assert(e.duration<1000*WEAPONS[id].cool)
    assert(e.rightTrigger>0&&e.rightTrigger<=1)
    assert.equal(e.leftTrigger,0)
  }
  assert.equal(new Set(events.map(e=>e.duration)).size,4)
  pulse(pad,'strong','sniper',1,state)
  const shot=events.at(-1)
  pulse(pad,'strong','blast',.32,state)
  pulse(pad,'strong',false,1,state)
  assert.equal(events.at(-1),shot)
  advancePulse(state,state.tail.at+2)
  const tail=events.at(-1)
  assert.equal(tail.name,'dual-rumble')
  assert(tail.strongMagnitude>tail.weakMagnitude&&tail.strongMagnitude<shot.strongMagnitude)
  assert(tail.duration<shot.duration)
  pulse(pad,'strong','blast',.8,state,{delay:.042})
  assert.equal(events.at(-1).startDelay,42)
  const until=state.until
  stopPulse(state)
  advancePulse(state,until-40)
  assert.equal(events.at(-1),'reset')
})

test('the grips follow a passing round or a hit on either side of the listener',()=>{
  const events=[],pad={vibrationActuator:{playEffect:(name,e)=>events.push(e)}}
  for(const action of ['pass','blast','wound','down']){
    for(const pan of [-1,1])pulse(pad,'strong',action,1,{},{pan})
    const [left,right]=events.splice(0)
    assert(left.strongMagnitude>right.strongMagnitude)
    assert(right.weakMagnitude>left.weakMagnitude)
    assert(left.strongMagnitude<=1&&right.weakMagnitude<=1)
  }
})

test('unsupported trigger effects fall back once and cannot resurrect a stopped or replaced pulse',async()=>{
  const calls=[],state={triggerRumble:true}
  const pad={vibrationActuator:{effects:['trigger-rumble'],playEffect(name){
    calls.push(name)
    if(name==='trigger-rumble')return Promise.reject(Error('Bluetooth'))
  },reset(){calls.push('reset')}}}
  pulse(pad,'light','carbine',1,state)
  await Promise.resolve()
  assert.deepEqual(calls,['trigger-rumble','dual-rumble'])
  pulse(pad,'light','rocket',1,state)
  stopPulse(state)
  await Promise.resolve()
  assert.equal(calls.at(-1),'reset')
  pulse(pad,'strong','carbine',1,state)
  pulse(pad,'strong','wound',1,state)
  await Promise.resolve()
  assert.deepEqual(calls.slice(-3),['reset','trigger-rumble','dual-rumble'])
  const old={hapticActuators:[{pulse:(...args)=>calls.push(args)}]}
  pulse(old,'light','carbine')
  pulse(old,'strong','carbine')
  assert(calls.at(-1)[0]>calls.at(-2)[0])
  assert.equal(calls.at(-1)[1],calls.at(-2)[1])
})


test('grip rumble is the default even when trigger effects are advertised',()=>{
  const calls=[],pad={vibrationActuator:{effects:['dual-rumble','trigger-rumble'],
    playEffect:(name,params)=>{calls.push([name,params]);return 'complete'}}}
  pulse(pad,'strong','carbine')
  assert.equal(calls[0][0],'dual-rumble')
  assert.equal(calls[0][1].duration,58)
  assert(calls[0][1].strongMagnitude>0)
})

test('unsupported grip effects try usable legacy actuators; results stay observable',async()=>{
  const calls=[],state={}
  const pad={vibrationActuator:{playEffect:()=>Promise.resolve('not-supported')},
    hapticActuators:[{}, {pulse:(m,d)=>{calls.push([m,d]);return Promise.resolve(true)}}]}
  testPulse(pad,state)
  await Promise.resolve();await Promise.resolve()
  assert.deepEqual(calls,[[1,2000]])
  assert.match(state.status,/pulse completed/)
  assert.match(rumbleCapabilities(pad),/legacy pulse/)
  testPulse({vibrationActuator:{}},state)
  assert.match(state.status,/No usable vibration actuator/)
  testPulse({vibrationActuator:{playEffect:()=>Promise.reject(Error('driver rejected'))}},state)
  await Promise.resolve()
  assert.match(state.status,/driver rejected/)
})

test('direct test ignores gameplay strength and stops without replaying a cancelled fallback',async()=>{
  const calls=[],state={triggerRumble:true},pad={vibrationActuator:{
    effects:['trigger-rumble','dual-rumble'],playEffect:(name,params)=>{
      calls.push([name,params]);return Promise.resolve('not-supported')},reset:()=>calls.push('reset')},
    hapticActuators:[{pulse:()=>calls.push('legacy')}]}
  testPulse(pad,state)
  assert.deepEqual(calls[0],['dual-rumble',{startDelay:0,duration:2000,strongMagnitude:1,weakMagnitude:1}])
  stopPulse(state)
  await Promise.resolve()
  assert.deepEqual(calls.slice(1),['reset'])
  assert.match(state.status,/stopped/)
})
