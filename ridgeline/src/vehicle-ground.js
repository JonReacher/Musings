import {Matrix4,Vector3} from 'three'

// Wheel centres in model metres. Positive Z points towards the rear bumper.
export const wheelSpecs={
  truck:{track:1.06,axles:[-1.99,.97,2.08],radius:.54,width:.39},
  armor:{track:1.31,axles:[-2.25,-.79,.79,2.25],radius:.617,width:.556}
}

// Lower half of the 12-sided tyre, including the faces alongside a steep bank.
const tread=Array.from({length:7},(_,i)=>{
  const a=(i-3)*Math.PI/6
  return {y:-Math.cos(a),z:Math.sin(a)}
})

// Align to a gradient in local metres without changing the compass heading.
export function slopeMatrix(o,dx,dz){
  const up=new Vector3(-dx,1,-dz).normalize()
  const back=new Vector3(0,dz,1).normalize()
  const right=new Vector3().crossVectors(up,back)
  return new Matrix4().makeRotationY(-o.r*Math.PI/2)
    .multiply(new Matrix4().makeBasis(right,up,back))
    .scale(new Vector3(o.s,o.s,o.s)).setPosition(o.x,0,o.z)
}

// Mobile support uses the same two ground samples at deployment and draw.
export function supportFrame(ground,x,z,yaw,kind){
  const c=Math.cos(yaw),s=Math.sin(yaw)
  const slope=(dx,dz,d)=>(ground(x+dx*d,z+dz*d)-ground(x-dx*d,z-dz*d))/(2*d)
  const dx=slope(c,s,kind==='mg'?.55:1.34),dz=slope(-s,c,kind==='mg'?.55:2.35)
  return slopeMatrix({x,z,r:yaw/(Math.PI/2),s:1},dx,dz)
}

export function vehicleGround(o,ground){
  const spec=wheelSpecs[o.k]
  if(!spec)return null
  const {x,z,s}=o,{track,axles,radius,width}=spec
  const yaw=-o.r*Math.PI/2,c=Math.cos(yaw),t=Math.sin(yaw)
  const mean=axles.reduce((a,b)=>a+b,0)/axles.length
  // Least-squares plane through the tyre contact points. The truck has two
  // rear axles, so its mean axle position is well behind the model origin.
  let sum=0,dx=0,dz=0,zz=0
  for(const u of [-track,track])for(const v of axles){
    const h=ground(x+s*(c*u+t*v),z+s*(-t*u+c*v))
    sum+=h;dx+=h*u;dz+=h*(v-mean);zz+=(v-mean)**2
  }
  dx/=s*2*axles.length*track**2;dz/=s*zz
  const matrix=slopeMatrix(o,dx,dz),e=matrix.elements
  e[13]=sum/(2*axles.length)-s*mean*dz
  function penetration(u,h,v){
    const px=x+e[0]*u+e[4]*h+e[8]*v,pz=z+e[2]*u+e[6]*h+e[10]*v
    return ground(px,pz)-(e[13]+e[1]*u+e[5]*h+e[9]*v)
  }
  function treadDepth(u,h,v){
    let depth=-Infinity
    for(const p of tread){
      const b=h+radius*p.y,a=v+radius*p.z
      depth=Math.max(depth,penetration(u-width/2,b,a),penetration(u,b,a),penetration(u+width/2,b,a))
    }
    return depth
  }
  // Leave clearance beneath the chassis when the axles straddle a crest.
  // Lift the frame before a compressed tyre could pass through its fender.
  const compressed=radius+.15
  let lift=0
  for(const u of [-1,0,1])for(let v=-3;v<=3;v++)
    lift=Math.max(lift,penetration(u,.29,v))
  for(const u of [-track,track])for(const v of axles)
    lift=Math.max(lift,treadDepth(u,compressed,v))
  e[13]+=lift
  const wheels=[]
  let steep=Math.hypot(dx,dz)>.6||lift>.2*s
  for(const u of [-track,track])for(const v of axles){
    // Moving along the suspension axis changes the footprint. Project
    // the gap onto the chassis normal, switching to bisection if a sharp
    // change of slope makes successive corrections overshoot.
    let h=radius,low=-Infinity,high=compressed
    for(let i=0;i<24;i++){
      const depth=treadDepth(u,h,v)
      if(Math.abs(depth)<.001)break
      if(depth>0)low=h
      else high=h
      const next=h+depth*e[5]/(s*s)
      if(low===-Infinity||i<2&&next>low&&next<high)h=next
      else h=(low+high)/2
    }
    wheels.push(h)
    if(Math.abs(h-radius)>.24)steep=true
  }
  return {matrix,y:e[13],wheels,steep}
}
