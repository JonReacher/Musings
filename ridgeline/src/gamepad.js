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
