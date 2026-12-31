import {slopeMatrix} from './vehicle-ground.js'

export const track=.86,axle=1.38,radius=.407
export const parkedJeep=id=>({kind:'jeep',id,side:-1,active:true,engine:false,speed:0,steer:0,travel:0})

// Seat zero belongs to the current leader. Pair slots remain stable even
// when only one pair boards, or a reserve joins the squad later.
export const seats=[[-.46,-.23],[.46,-.23],[-.59,.87],[0,.87],[.59,.87]]
export function localPoint(v,right,back){
  const c=Math.cos(v.yaw),s=Math.sin(v.yaw)
  return {x:v.x+c*right-s*back,z:v.z+s*right+c*back}
}

// The editor preview and moving vehicle use the same four contact points,
// chassis angle and suspension travel, including on uneven terrain.
export function jeepGround({x,z,r,s},ground,wheels=[]){
  const pose={x,z,yaw:r*Math.PI/2}
  let dx=0,dz=0,y=0
  for(const side of [-1,1])for(const end of [-1,1]){
    const p=localPoint(pose,side*track*s,end*axle*s)
    const level=ground(p.x,p.z)
    wheels[(side+1)+(end+1)/2]=level
    dx+=side*level;dz+=end*level;y+=level
  }
  dx/=4*track*s;dz/=4*axle*s;y/=4
  const matrix=slopeMatrix({x,z,r,s},dx,dz).setPosition(x,y,z)
  let steep=Math.hypot(dx,dz)>.57
  for(let i=0;i<4;i++){
    const level=y+s*(dx*(i<2?-track:track)+dz*(i%2?axle:-axle))
    const delta=(wheels[i]-level)/s
    if(Math.abs(delta)>.24)steep=true
    wheels[i]=radius+Math.min(.13,Math.max(-.132,delta))
  }
  return {y,matrix,wheels,steep}
}
