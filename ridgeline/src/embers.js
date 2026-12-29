// A hot particle moves a visible distance even during a short exposure.
// The renderer uses its projected velocity to draw one tapered, glowing
// stroke. Sparks close to the fuel use the existing small round mask.
import {rng} from './world.js'
import {THERMAL} from './vision.js'

export const STREAK=62
const highCount=56,basicCount=18
export const particleLimit=high=>high?54+highCount:26+basicCount
const {sin,cos}=Math
const clamp=x=>x<=0?0:x>=1?1:x

// Shared flight coefficients. An occasional clump of sparks is released
// together. The rest have independent cycles. Each fire offsets these by
// its own phase. No timers or persistent per-frame state are needed.
function flights(){
  const random=rng(45783)
  return Array.from({length:highCount},(_,i)=>{
    const birth=random()*Math.PI*2
    const group=i%14<5?Math.floor(i/14):-1
    const period=group<0?3.3+random()*2.2:4.35+.41*sin(172.93*group)
    const offset=group<0?random():group*.28+random()*.055
    return {birth,period,offset,lift:2.7+random()*5.3,spray:.5+random()*.99,
      loss:.26+random()*.52,tumble:3+random()*11,strength:.56+random()*.52,
      scale:.65+random()*.94,exposure:.031+random()*.044,drift:random()*4.5-2.25,
      spin:random()>.5?2.1:-2.1}
  })
}
let plume

export function carry(fire,site,t){
  if(fire.mode===THERMAL)return // only the hot core is visible in thermal
  const {phase,depth,sills}=site
  const {wx,wz,f,h,high}=fire
  // Reduce the density progressively as individual trails approach
  // subpixel sizes. Keep the projected length of every visible trail.
  const coverage=clamp((f*site.s/(h*Math.max(.1,depth))-.012)*16)
  if(!coverage)return
  const count=(high?highCount:basicCount)*coverage
  const spread=1.65/Math.max(1.65,Math.hypot(wx,wz))
  plume??=flights()
  for(let i=0;i<count;i++){
    const {birth,period,offset,lift,spray,loss,tumble,strength,scale,exposure,drift,spin}=plume[i]
    // When the upper storey is alight, split the same budget across
    // the sill and the street. Start the former just outside the glass.
    const sill=sills?.length&&i%7>=4?sills[i%sills.length]:null
    const {x,y,z,s}=sill||site
    const a=phase+birth,clock=t/period+offset+phase,u=clock-Math.floor(clock)
    const flicker=.73+.27*sin(a+t*tumble)
    const power=clamp(u*8)*clamp((1-u)*4)*strength*flicker*clamp(count-i)*Math.min(1,coverage*3)
    if(power<.012)continue

    // The updraft eases as the fragment cools. Its crosswind component
    // grows while an eddy rolls it off the axis of the smoke column.
    const arc=a+t*spin+u*4.7,roll=sin(arc),turn=cos(arc),b=.8+u*1.1
    const travel=(.28+.73*u)*u*period*spray,cross=u*drift*spread
    let px=x+s*(wx*travel+.34*roll*b+.55*cos(a)+cross*wz)
    let pz=z+s*(wz*travel+.46*turn*b+.62*sin(a)-cross*wx)
    const py=y+s*(.8+.67*spray+.36*cos(a*3)+lift*u*(1.74-loss*u)+turn*.21)

    if(sill){
      const jet=s*(.63+u*(2.56-.84*u))
      px+=jet*sill.nx
      pz+=jet*sill.nz
    }

    // Analytic derivative keeps the heading independent of frame rate,
    // playback direction, camera speed and editor redraws.
    const angle=spin+4.7/period,growth=1.1/period,velocity=(.28+1.46*u)*spray
    const liftOff=sill?2.56-u*1.68:0
    const vx=wx*velocity+.34*(angle*turn*b+roll*growth)+(drift*spread*wz+(sill?sill.nx*liftOff:0))/period
    const vz=wz*velocity+.46*(turn*growth-angle*roll*b)+(-drift*spread*wx+(sill?sill.nz*liftOff:0))/period
    const vy=(1.74-2*u*loss)*lift/period-.21*angle*roll
    const dt=s*exposure,heat=(1-u*.87)*(.56+.44*flicker)
    fire.emit(px,py,pz,.019*s*scale,0,STREAK,power*(sill?1.45:1.12),1,2.64,.83+1.18*heat,.16+.89*heat*heat,
      false,dt*vx,dt*vy,dt*vz)
  }
}
