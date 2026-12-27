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
    const state={index:p.index??i,axes,buttons:b,active:b.some(Boolean)||axes.some(v=>Math.abs(v)>.09)}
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

// Gamepad vibration is optional, can be denied, and can disappear mid-frame.
export function pulse(pad,strength,confirm){
  const motor=pad?.vibrationActuator
  if(!motor?.playEffect||!['light','strong'].includes(strength))return
  const scale=strength==='strong'?1:.45
  try{
    motor.playEffect('dual-rumble',{startDelay:0,duration:confirm?78:32,
      strongMagnitude:confirm?.39*scale:0,weakMagnitude:(confirm?.66:.34)*scale})?.catch?.(()=>{})
  }catch{}
}
