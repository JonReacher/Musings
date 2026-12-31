// Browser standard mapping, in Xbox order. Some Linux browsers expose the
// xpad driver directly, with analog triggers and a D-pad on the last axes.
function buttons(pad,raw){
  const b=pad.buttons.map(t=>t.pressed||t.value>.45)
  if(!raw)return b
  const a=pad.axes
  return [...b.slice(0,6),a[2]>0,a[5]>0,b[6],b[7],b[9],b[10],
    a[7]<-.5,a[7]>.5,a[6]<-.5,a[6]>.5,b[8]]
}

// Scale the length, preserving direction for fine aiming and wheel sectors.
function stick(x=0,y=0,dead){
  const length=Math.hypot(x,y)
  if(length<=dead)return [0,0]
  const scale=(Math.min(1,length)-dead)/((1-dead)*length)
  return [x*scale,y*scale]
}

export function readPad(pads,index,deadzone=17){
  const dead=Math.max(.05,Math.min(.4,deadzone/100))
  let current,active,first
  for(let i=0;i<pads.length;i++){
    const p=pads[i]
    if(!p||p.connected===false)continue
    const a=p.axes,raw=!p.mapping&&/x-?box/i.test(p.id)&&a.length===8&&p.buttons.length===11
    if(!raw&&p.mapping!=='standard'&&p.buttons.length<16)continue
    const axes=[...stick(a[0],a[1],dead),...stick(a[raw?3:2],a[raw?4:3],dead)]
    const b=buttons(p,raw)
    const pressure=b.map(Number)
    for(const j of [6,7])pressure[j]=raw?Math.round((a[j===6?2:5]+1)*500)/1000:p.buttons[j]?.value||Number(!!b[j])
    const state={index:p.index??i,axes,pressure,buttons:b,active:b.some(Boolean)||axes.some(v=>Math.abs(v)>.09)}
    // A second, idle controller must neither mask nor take over the one in use.
    if(state.index===index){
      current=state
      if(state.active)return current
    }
    if(state.active)active??=state
    first??=state
  }
  return active||current||first
}

// One intention per push, even when rolling across two contacts on the
// physical cross. Prefer changing recipients to changing their fire rule.
export function dpadPress(b,previous){
  if(previous[12]||previous[13]||previous[14]||previous[15])return 0
  if(!!b[14]!==!!b[15])return b[14]?14:15
  if(!!b[12]!==!!b[13])return b[12]?12:13
  return 0
}

export function padGroup(group,direction,cycle){
  if(cycle)return (group+(direction===14?2:1))%3
  const pair=direction===14?1:2
  return group===pair?0:pair
}

// The stick has already passed the player's radial dead zone. Use separate
// thresholds on the way out and back, and a small detent at sector borders.
export function wheelDirection(x,y,previous=-1,count=8){
  const length=Math.hypot(x,y)
  if(length<.2)return -1
  if(length<.38)return previous
  const angle=Math.atan2(x,-y)*count/(2*Math.PI)
  if(previous>=0&&Math.abs((angle-previous+count*1.5)%count-count*.5)<.5+.015*count)return previous
  return (Math.round(angle)+count)%count
}

export function padBindings(settings){
  const bumper=settings.quickButton==='rb'
  return {quick:bumper?5:11,mark:bumper?11:5,quickKey:bumper?'RB':'Press RS',markKey:bumper?'Press RS':'RB'}
}

// Milliseconds, low-frequency motor, high-frequency motor, right trigger,
// priority, optional time to soften into a low-frequency tail. Leave a
// gap between automatic shots even at the faster automatic rates.
const pulses={
  select:[32,0,.34,0,0],confirm:[78,.39,.66,0,1],
  carbine:[58,.69,.87,.73,3],lmg:[62,.83,.64,.84,3],
  sniper:[174,1,.84,1,3,68],pdw:[37,.29,.69,.52,3],
  pistol:[49,.28,.86,.69,3],shotgun:[146,.96,.91,.95,3,59],
  heavy:[224,1,.95,1,3,83],swap:[53,.21,.42,0,1],shell:[43,.19,.37,0,2],
  grenade:[97,.78,.38,.67,3],rocket:[155,.85,.8,.85,3,66],heavyrocket:[212,1,.95,1,3,84],
  place:[83,.54,.28,0,2],arm:[32,.06,.42,0,1],dry:[28,0,.37,.23,1],
  remove:[39,.13,.43,0,1],seat:[69,.49,.63,0,2],bolt:[40,.16,.55,0,1],
  draw:[37,.05,.31,0,1],stab:[96,.7,.43,0,3],
  pass:[31,.22,.32,0,1],blast:[249,1,.46,0,4,92],
  wound:[126,.79,.73,0,5,58],down:[254,.97,.55,0,5,100]
}

// Input support does not imply output support. Try every usable actuator,
// not just the first exposed object (some drivers expose both APIs).
export function rumbleMotors(pad){
  if(!pad||pad.connected===false)return []
  return [...new Set([pad.vibrationActuator,...(pad.hapticActuators||[])])]
    .filter(m=>m&&(typeof m.playEffect==='function'||typeof m.pulse==='function'))
}

export function rumbleCapabilities(pad){
  const motors=rumbleMotors(pad)
  return motors.length?motors.map(m=>typeof m.playEffect==='function'?
    (Array.from(m.effects||[]).join(', ')||'dual-rumble (legacy API)'):'legacy pulse').join(' / '):'No usable vibration actuator'
}

function drive(state,params,trigger=0){
  const token=state.token={},motors=state.motors
  const attempts=[]
  // Standard grip rumble is the reliable default. Trigger effects are opt-in
  // because some Xbox connections advertise them but cannot drive them.
  if(state.triggerRumble&&trigger)for(const motor of motors)
    if(motor.playEffect&&motor.effects?.includes('trigger-rumble'))
      attempts.push([motor,'trigger-rumble'])
  for(const motor of motors)if(motor.playEffect)attempts.push([motor,'dual-rumble'])
  for(const motor of motors)if(motor.pulse)attempts.push([motor,'pulse'])
  let failure=''
  const current=()=>state.token===token
  const run=i=>{
    if(!current())return
    if(i>=attempts.length||performance.now()>=state.until){
      state.status='Vibration failed: '+(failure||'effect expired')
      return
    }
    const [motor,effect]=attempts[i]
    state.motor=motor
    state.status='Sending '+effect
    const fail=reason=>{
      if(!current())return
      failure=effect+': '+(reason?.message||String(reason))
      run(i+1)
    }
    const done=result=>{
      if(!current())return
      // A newer game effect or a reset may intentionally preempt this one.
      // Never restart an effect that was cancelled or superseded.
      if(result==='preempted'){state.status='Vibration preempted';return}
      if(result===undefined||result==='complete'||result===true){
        state.status=effect+' completed (API reported success)'
        return
      }
      fail(result===false?'not supported':result)
    }
    try{
      const result=effect==='pulse'?motor.pulse(Math.max(params.strongMagnitude,params.weakMagnitude),params.duration):
        motor.playEffect(effect,effect==='trigger-rumble'?{...params,leftTrigger:0,rightTrigger:trigger}:params)
      if(result?.then)result.then(done,fail)
      else if(typeof result==='string'||typeof result==='boolean'||result===undefined)done(result)
      // Older implementations may return an opaque non-Promise value.
    }catch(error){fail(error)}
  }
  run(0)
}

// A deliberate settings action bypasses gameplay routing and intensity but
// uses the same output adapter. It never changes saved preferences.
export function testPulse(pad,state){
  stopPulse(state)
  const motors=rumbleMotors(pad)
  if(!motors.length){state.status=pad?'No usable vibration actuator':'No controller detected';return}
  Object.assign(state,{motors,tail:null,priority:Infinity,until:performance.now()+2000})
  drive(state,{startDelay:0,duration:2000,strongMagnitude:1,weakMagnitude:1})
}

export function pulse(pad,strength,action,amount=1,state={},source){
  if(!pad||pad.connected===false||!['light','strong'].includes(strength))return
  const name=typeof action==='boolean'?(action?'confirm':'select'):action
  if(!Object.hasOwn(pulses,name)||!Number.isFinite(amount)||amount<=0)return
  const [length,low,high,trigger,rank,attack]=pulses[name],now=performance.now()
  // Distant pressure must yield to the player's own trigger and nearby hits.
  const blast=name==='blast',weight=Math.min(1,amount)
  const priority=blast&&weight<.6?2:rank
  if(state.until>now&&state.priority>priority)return
  const scale=(strength==='strong'?1:.45)*weight
  const duration=blast?Math.round(length*(.4+.6*weight)):length
  try{
    const motors=rumbleMotors(pad),motor=motors[0]
    if(!motor){state.status='No usable vibration actuator';return}
    const startDelay=motor.playEffect?Math.round((source?.delay||0)*1000):0
    // On Xbox the low and high motors sit in opposite grips. Lean towards
    // the incoming side without losing the bass of a right-hand explosion.
    const pan=motor.playEffect?source?.pan||0:0
    const left=Math.max(0,-pan),right=Math.max(0,pan)
    const strongMagnitude=scale*(low*(1-.47*right)+(1-low)*.13*left)
    const weakMagnitude=scale*(high*(1-.56*left)+(1-high)*.23*right)
    const tail=attack?{at:now+startDelay+attack,strong:strongMagnitude*.44,weak:weakMagnitude*.14}:null
    Object.assign(state,{motor,motors,tail,priority,until:now+startDelay+duration})
    drive(state,{startDelay,duration,strongMagnitude,weakMagnitude},trigger*scale)
  }catch(error){state.status='Vibration failed: '+(error?.message||String(error))}
}

// Follow the same polling clock as the controller. No pending callbacks
// survive pause, handoff, a stronger pulse or a disconnected controller.
export function advancePulse(state,now=performance.now()){
  const {tail}=state
  if(!tail||now<tail.at)return
  state.tail=null;state.priority=1
  const duration=Math.floor(state.until-now)
  if(duration>=16)drive(state,{startDelay:0,duration,strongMagnitude:tail.strong,weakMagnitude:tail.weak})
}

export function stopPulse(state){
  const {motor,until}=state
  state.token=state.motor=state.tail=null;state.until=0
  if(motor&&until>performance.now())state.status='Vibration stopped'
  if(!motor||until<=performance.now())return
  try{
    const result=motor.reset?motor.reset():motor.playEffect?
      motor.playEffect('dual-rumble',{duration:0,startDelay:0,strongMagnitude:0,weakMagnitude:0}):motor.pulse?.(0,0)
    result?.catch?.(()=>{})
  }catch{}
}
