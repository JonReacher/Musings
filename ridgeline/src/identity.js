// Authored in roster order. Command slots change hands during a mission,
// but the unit ID, face and callsign stay together.
//   complexion RGB, stubble, jaw, cheek, bridge, nose width, lips, brow, iris
const faces=[
  [1,1,1,           0,    0,    0,    0,    0,    0,    0,    0], // Alpha
  [.91,.87,.84,    .16,  .8, -.22,  .47, -.36,  .48, -.46, -.55], // Vega
  [1,1.04,1.07,  -.065, -.7,  .56,  .79, -.69, -.42,  .89,  .84], // Pike
  [.96,.99,.92,   .042, .18,  .88, -.74,  .15,  .21,  .45,  -.7], // Sato
  [.76,.70,.65,    .11,-.24,  .34, -.14,  .85,  .73,  -.7, -.96], // Reed
  [.88,.84,.81,     .2, .34, -.73,  .89,  .36, -.24,  .25,  .39], // Bravo
  [1.02,1,1.01,  -.074,-.85,  -.3,  -.3, -.65,  .42,  .64,  .96], // Vale
  [.71,.65,.62,   .065, .71,  .44,  .11,  .64,  .92,  .57,  -.8], // Knox
  [.93,.97,.91,    .23,-.48,  .73,  .38,  -.3, -.66,  .21,  .53], // Moss
  [.98,.93,.91,    .07, .89, -.43, -.48,  .43, -.23, -.41,  .14], // Dunn
]
const scout=[.96,.98,1.01,.15,-.67,-.64,.45,-.32,.18,.78,.1]
const ramp=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
const curve=(x,r)=>ramp(1-Math.abs(x)/r)

// In bind space the opening between the lids is about 25 by 7 mm.
// The upper lid sweeps over the cornea while the lower rises a little.
function lidMotion(lids,position,i,a,y){
  const x=(a-33.5)/12.35
  if(Math.abs(x)>=1||y<=1715.7||y>=1732.5)return
  const fold=(1-x*x)**.68*ramp((1732.5-y)/5.5)*ramp((y-1715.7)/4)
  const upper=ramp((y-1721.5)/3.4)
  const dy=(2.07-7.28*upper+.16*(1723.5-y))*fold
  const dz=dy*(y-1724+.5*dy)/18-.81*fold
  lids.push(i+1,position[i+1],position[i+2],dy*.001,dz*.001)
}

// Stagger two unequal intervals for each operator. Store only affected
// vertices, always returning to their own rest pose with no accumulated drift.
function blinkCycle(id,position,lids){
  const cycle=7.4+(id*13%19)*.16,offset=cycle*((id*47+17)%97)/97
  const second=cycle*(.41+(id*7%13)*.014)
  // Lid vertices were collected in index order. Only this part of the
  // bind position buffer can change after the face has been fitted.
  const range=lids.length?{start:lids[0],count:lids[lids.length-5]+2-lids[0]}:null
  let last=0
  return (time,fall)=>{
    const phase=(time+offset)%cycle,t=phase<second?phase:phase-second
    const blink=t<.19?ramp(t/.065)*ramp((.19-t)/.108):0
    const amount=Math.max(blink,ramp((fall-.14)/.62))
    if(amount===last)return
    for(let j=0;j<lids.length;j+=5){
      const i=lids[j]
      position[i]=lids[j+1]+amount*lids[j+3]
      position[i+1]=lids[j+2]+amount*lids[j+4]
    }
    last=amount
    return range
  }
}

// Applied once when a near or mid-level mesh first appears. Keep eye
// centres, helmet contact points, bone weights and the UV atlas shared.
export function populateIdentity(source,id,side,channels,baseColors,level){
  if(level&&side===0&&id===0)return {position:source.position,colors:baseColors}
  const face=channels.indexOf('face'),skin=channels.indexOf('skin'),eye=channels.indexOf('eye')
  // Patrols mix the same set of features and tones in a different order.
  const profile=side===3?scout:faces[id%faces.length]
  const [r,g,b,beard]=side===2?faces[(id*3+1)%faces.length]:profile
  const [,,,,jaw,cheek,bridge,width,lips,brow,iris]=profile
  const position=source.position.slice(),colors=baseColors.slice(),lids=[]
  for(let i=0,k=0;i<position.length;i+=3,k+=4){
    const channel=source.dyes[k]
    if(channel!==face&&channel!==skin&&channel!==eye)continue
    // Bind coordinates in millimetres. Smooth, overlapping regions give
    // continuous contours across both the UV seam and the neck blend.
    const x=position[i]*1000,a=Math.abs(x),y=position[i+1]*1000,z=-position[i+2]*1000
    if(channel===eye){
      const u=a-31.5,v=y-1723.9
      const tint=iris*curve(u*u+v*v-17,17)
      colors[i]*=1-.14*tint
      colors[i+1]*=1+.18*tint
      colors[i+2]*=1+.69*tint
      // Slight globe retraction under the closed lids.
      if(!level)lids.push(i+1,position[i+1],position[i+2],0,.00128)
      continue
    }
    const front=ramp((z-89)/54)
    let shadow=0
    if(front>0){
      const chin=front*curve(y-1644,35)
      const ridge=front*curve(y-1695,24)*curve(a-39,25)
      const nose=front*curve(y-1686,33)*curve(a,24)
      const mouth=front*curve(y-1654,18)*curve(a,43)
      const arch=front*curve(y-1739,10)*curve(a-28,33)
      position[i]+=x*(.077*jaw*chin+.068*cheek*ridge+.29*width*nose+.18*lips*mouth)*.001
      position[i+1]+=(1.7*brow*arch+1.95*cheek*ridge-1.7*bridge*nose+
        .16*lips*mouth*(y-1654))*.001
      position[i+2]-=(2.2*jaw*chin+1.4*cheek*ridge+3.6*bridge*nose+1.8*lips*mouth)*.001
      // The stubble follows the jaw into the sideburns and softly
      // surrounds the lips. Preserve highlights on the lips themselves.
      const jawline=ramp((1640+.72*a-y)/12)
      const upper=curve(y-1664,8)*ramp((33-a)/12)
      const lip=curve(y-1653,11)*ramp((31-a)/11)
      shadow=beard*front*ramp((y-1599)/19)*Math.max(jawline,upper)*(1-lip)
      if(!level&&z>120)lidMotion(lids,position,i,a,y)
    }
    colors[i]*=r*(1-shadow)
    colors[i+1]*=g*(1-.84*shadow)
    colors[i+2]*=b*(1-.69*shadow)
  }
  return {position,colors,blink:level?null:blinkCycle(id,position,new Float32Array(lids))}
}
