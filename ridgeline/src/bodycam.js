import {clamp} from './world.js'

export const defaultTuning=Object.freeze({inertia:2,follow:1.15,recoil:1.05,momentum:1.55,drift:.7})

// The hands follow the requested heading. The torso follows the hands.
// Keep all three angles unwrapped so crossing north never reverses a turn.
export class Bodycam {
  constructor(yaw,pitch,tuning=defaultTuning){
    const {inertia,follow,recoil,momentum,drift}={...defaultTuning,...tuning}
    this.sampleYaw=this.targetYaw=this.yaw=this.cameraYaw=yaw
    this.samplePitch=this.targetPitch=this.pitch=this.cameraPitch=pitch
    this.vYaw=this.vPitch=this.pan=this.tilt=0
    this.time=this.ads=this.roll=0
    this.inertia=inertia
    this.follow=follow
    this.drift=drift
    this.move={yaw,momentum,recoil}
  }
  look(x,y){
    this.targetYaw+=x
    this.targetPitch=clamp(this.targetPitch+y,-1.37,1.29)
  }
  advance(dt,input,p,motion,deadzone=0){
    // Small integration steps also handle slower software-rendered frames.
    // The slightly underdamped hands carry through a short flick, with a
    // faster, more heavily damped response when the stock is seated.
    const {inertia,follow:tracking,drift}=this
    // Preserve the spring's damping ratio at every weight. Substep faster
    // springs more often, and bypass the spring entirely at zero inertia.
    const n=Math.max(1,Math.ceil(dt*240/Math.min(1,inertia||1))),h=dt/n
    const aiming=input.aim&&!p.reload?1:0
    for(let j=0;j<n;j++){
      this.ads+=(aiming-this.ads)*(1-Math.exp(-16*h))
      const a=this.ads
      if(inertia){
        const w=(43+20*a)/inertia,d=1.27+.28*a
        this.vYaw+=w*h*(w*(this.targetYaw-this.yaw)-d*this.vYaw)
        this.vPitch+=w*h*(w*(this.targetPitch-this.pitch)-d*this.vPitch)
        this.yaw+=this.vYaw*h
        this.pitch=clamp(this.pitch+this.vPitch*h,-1.37,1.29)
      }else{
        this.yaw=this.targetYaw
        this.pitch=this.targetPitch
      }

      // Rest low and to the right. Within a few degrees the torso hardly
      // moves. As the arms extend, ease into a turn instead of hitting a stop.
      const x=this.yaw-this.cameraYaw-.031*(1-a)*drift
      const y=this.pitch-this.cameraPitch+.039*(1-a)*drift
      // An optional aim deadzone keeps the torso still inside the chosen
      // radius. Fade it out as the stock seats against the shoulder.
      const radius=deadzone*(Math.PI/180)*(1-a)
      const reach=Math.max(0,Math.hypot(x,y*1.25)-radius)*(.6+.4*tracking)
      const t=clamp((reach-.058)/.122,0,1)
      // Even at zero automatic follow, the camera turns at the end of the
      // arms' reach and moves behind the sight when the gun is raised.
      const follow=(reach?tracking*(.48+18*t*t*(3-2*t)):0)+a*14
      const response=1-Math.exp(-(33+18*a)*(.75+.25*tracking)*h)
      this.pan+=(x*follow-this.pan)*response
      this.tilt+=(y*follow-this.tilt)*response
      this.cameraYaw+=this.pan*h
      this.cameraPitch+=this.tilt*h
      // Keep the hand lens in frame even during a very fast turn.
      const limit=(.225-.145*a)*(1-.42*Math.max(0,tracking-1))
      this.cameraYaw=clamp(this.cameraYaw,this.yaw-limit,this.yaw+limit)
      this.cameraPitch=clamp(this.cameraPitch,this.pitch-limit*.78,this.pitch+limit*.78)
      const bank=clamp(-this.pan*.009-input.x*.018,-.045,.045)*(1-.75*a)
      this.roll+=(bank-this.roll)*(1-Math.exp(-12*h))
    }
    this.time+=dt
    this.move.yaw=this.cameraYaw
    // Breathe about the resting aim without feeding any deviation back
    // into the requested heading. The existing sight model takes over in ADS.
    const t=this.time,b=(1-this.ads)*(p.crouch?.65:1)*drift
    const yaw=this.yaw+b*(.011*Math.sin(1.61*t)+.004*Math.sin(3.37*t))
    // Commands such as vault expect the same bounds as ordinary look input.
    input.yaw=this.sampleYaw=yaw%(2*Math.PI)
    input.pitch=this.samplePitch=clamp(this.pitch+b*(.012*Math.sin(2.12*t)+.003*Math.sin(4.19*t)),-1.37,1.29)
    input.freeYaw=yaw-this.cameraYaw
    input.freePitch=input.pitch-this.cameraPitch
    input.bodycamMove=this.move
    input.bodycamRoll=motion?this.roll:0
  }
}

// The simulation has already given the bore its immediate kick. Transmit
// only a fraction to the camera, then let the stock push it up a beat later.
// Never modify the shot, the sight direction, or the next input sample.
export function bodycamLens(view,p,input){
  const age=view.feedbackTime-view.feedback.shot
  const t=age*20
  const push=t>0&&t<9?t*Math.exp(1-t)*view.feedback.kick:0
  const shake=view.settings.motion?view.settings.shake:0
  return {
    freeYaw:input.freeYaw+.78*(p.drift||0),
    freePitch:input.freePitch+.82*(p.rise||0)+.32*(p.climb||0)-.0055*push*shake
  }
}
