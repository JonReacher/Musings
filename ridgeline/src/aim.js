import {clamp,PI} from './world.js'

// Blend toward a cubic response without changing full-speed turns or
// introducing an input threshold. Both devices retain their base curves.
export function response(amount,expo){
  const t=Math.min(1,amount)
  return 1-.86*(expo||0)/100*(1-t*t)
}

export function mouseResponse(input,event,x,y,expo){
  const ms=clamp(event.timeStamp-input.lastMouse||8,1,32)
  input.lastMouse=event.timeStamp
  return response(Math.hypot(x,y)/(1.6*ms),expo)
}

// yaw and pitch always describe the bore. Only the local camera lags
// behind it. A circular limit keeps diagonal motion inside the same cone.
export function moveAim(input,x,y,degrees,fov){
  const pitch=clamp(input.pitch+y,-1.37,1.29)
  offsetAim(input,x,pitch-input.pitch,degrees,fov)
  input.yaw=(input.yaw+x)%(2*PI)
  input.pitch=pitch
}

export function offsetAim(input,x,y,degrees,fov){
  if(degrees){
    const radius=degrees*PI/180*Math.min(1,Math.tan(fov*PI/360)/.66)
    const h=(input.freeYaw||0)+x,v=(input.freePitch||0)+y
    const scale=radius/Math.max(radius,Math.hypot(h,v))
    input.freeYaw=h*scale
    input.freePitch=v*scale
  }else input.freeYaw=input.freePitch=0
}
