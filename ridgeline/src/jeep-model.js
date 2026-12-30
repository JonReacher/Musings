import {Matrix4,Vector3} from 'three'
import {Batch} from './mesh.js'
import {slopeMatrix} from './vehicle-ground.js'
import {clamp,diff,lerp,point} from './world.js'
import {localPoint,seats} from './jeeps.js'

const paint=0x63704b,edge=0x89916a,shade=0x424b35,rail=0x363e32,steel=0x292e2d
const tire=0x202222,canvas=0x504d37,trim=0xb9b18a,half=Math.PI/2
const track=.86,axle=1.38,radius=.407

function wheel(high){
  const b=new Batch()
  b.tube(0,0,0,.386,.317,tire,1,18,0,0,half)
  const n=high?24:14
  for(let j=0;j<n;j++){
    const a=j*2*Math.PI/n
    b.box(0,.388*Math.cos(a),.388*Math.sin(a),.33,.038,1.91/n,0x30302c,a)
  }
  for(const s of [-1,1]){
    b.tube(.161*s,0,0,.319,.021,steel,1,16,0,0,half)
    b.tube(.174*s,0,0,.23,.028,edge,1,16,0,0,half)
    b.tube(.19*s,0,0,.193,.019,shade,1,14,0,0,half)
    b.tube(.206*s,0,0,.082,.049,steel,1,8,0,0,half)
    if(high)for(let j=0;j<6;j++){
      const a=j*Math.PI/3
      b.box(.204*s,.112*Math.cos(a),.112*Math.sin(a),.025,.032,.032,trim,a)
    }
  }
  return b.geometry()
}

function chassis(high){
  const b=new Batch()
  b.box(0,.42,0,1.41,.24,3.76,steel)
  b.box(0,.56,.42,1.8,.12,2.93,shade)
  b.box(0,.843,-1.32,1.39,.63,1.32,paint)
  b.box(0,1.166,-1.316,1.44,.084,1.37,edge)
  b.box(0,1.218,-1.36,.13,.018,1.17,paint)
  b.box(0,.884,-1.988,1.49,.527,.054,paint)
  for(let i=-3;i<=3;i++)b.box(i*.121,.895,-2.022,.073,.38,.024,steel)
  b.box(0,.54,-2.065,1.99,.16,.15,rail)
  b.box(0,.61,-2.138,.57,.19,.082,steel)
  b.box(0,.588,1.91,1.94,.144,.15,steel)
  b.box(0,.92,1.77,1.825,.55,.16,paint)
  b.box(0,1.193,1.78,1.84,.041,.19,edge)
  b.box(0,.935,1.866,1.267,.39,.032,shade)
  for(const s of [-1,1]){
    // Round headlamps, turn signals, hooks, rear lamps and fender lips.
    b.tube(s*.583,.969,-2.03,.144,.069,steel,1,14,half)
    b.tube(s*.583,.969,-2.073,.107,.031,0xf9edc1,1,14,half)
    b.tube(s*.591,.759,-2.032,.049,.041,0xe18e3e,1,9,half)
    b.box(s*.75,.522,-2.141,.099,.142,.097,0x9d7849)
    b.box(s*.761,.934,1.87,.214,.152,.081,steel)
    b.box(s*.761,.958,1.923,.17,.072,.025,0xdb452a)
    b.box(s*.761,.884,1.923,.17,.045,.025,0xe09a45)
    b.box(s*.878,.756,.226,.078,.276,2.164,paint)
    b.box(s*.887,.906,.106,.097,.039,1.927,edge)
    b.box(s*.874,1.018,1.299,.127,.345,.941,paint)
    b.box(s*.955,.491,.02,.16,.07,1.678,rail)
    b.box(s*.91,.669,.02,.035,.124,.57,shade)
    for(const z of [-axle,axle]){
      b.box(s*.856,.945,z,.402,.104,1.09,paint)
      b.box(s*1.041,.959,z,.037,.064,1.109,edge)
      b.box(s*.848,.798,z-Math.sign(z)*.565,.349,.36,.067,shade,-Math.sign(z)*.355)
      b.rod(0,.402,z,s*.91,.402,z,.079,steel)
    }
    // Windscreen, side mirrors and two braced roll hoops.
    b.rod(s*.816,1.058,-.798,s*.816,1.886,-.573,.039,rail)
    b.rod(s*.8,1.222,-.74,s*1.022,1.359,-.732,.017,steel)
    b.box(s*1.033,1.411,-.72,.188,.141,.055,rail,0,s*.31)
    b.box(s*1.023,1.411,-.682,.155,.113,.019,0x899795,0,s*.31)
    for(const z of [.345,1.479]){
      b.rod(s*.854,.886,z,s*.854,1.845,z,.041,rail)
      b.rod(s*.854,1.845,z,s*.72,1.986,z,.044,rail)
      b.tube(s*.854,1.294,z,.049,.362,canvas)
    }
    b.rod(s*.801,1.888,-.59,s*.751,1.916,1.505,.036,rail)
    b.rod(s*.858,1.78,1.48,s*.858,1.114,1.775,.031,rail)
    if(high){
      for(let j=0;j<6;j++)b.box(s*.7,1.059,-1.386+.09*j,.026,.129,.047,shade)
      for(const z of [-1.736,-.894])b.box(s*.729,1.132,z,.034,.166,.057,steel)
      b.rod(s*.936,.787,-.219,s*.936,.787,.11,.023,rail)
      b.box(s*.894,.763,.52,.078,.154,.205,trim)
    }
  }
  for(const z of [.345,1.479])b.rod(-.725,1.986,z,.725,1.986,z,.044,rail)
  b.box(0,1.887,-.575,1.665,.07,.073,rail)
  b.box(0,1.243,-.733,1.649,.085,.11,rail)
  b.rod(0,1.248,-.739,0,1.866,-.576,.019,rail)
  b.box(0,1.073,-.766,1.65,.324,.21,shade)
  for(const [x,z] of seats){
    b.box(x,.69,z,.543,.175,.49,canvas)
    b.box(x,.999,z+.295,.54,.654,.122,canvas,.126)
    b.box(x,1.279,z+.353,.55,.105,.133,0x686246,.126)
    b.box(x,.989,z+.356,.418,.424,.061,shade,.126)
  }
  // Steering rim and hub, rear fuel can, strap, antenna and spare carrier.
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6,beta=a+Math.PI/6
    const rim=t=>[-.46+.187*Math.cos(t),1.235+.159*Math.sin(t),-.635-.095*Math.sin(t)]
    b.rod(...rim(a),...rim(beta),.019,steel)
  }
  b.rod(-.46,1.031,-.79,-.46,1.235,-.635,.036,steel)
  b.box(.432,.999,1.972,.359,.563,.197,shade)
  b.box(.432,.999,2.08,.069,.574,.029,canvas)
  b.box(.432,1.296,1.971,.174,.052,.069,rail)
  b.box(-.152,.997,1.918,.281,.305,.216,rail)
  b.rod(.814,1.187,1.717,.83,2.562,1.863,.012,steel)
  b.box(.816,1.268,1.719,.06,.207,.07,rail)
  b.box(.451,.712,1.869,.391,.092,.027,trim)
  if(high)for(let i=0;i<5;i++)b.box(.324+i*.064,.712,1.886,.032,.058,.012,steel)
  return b.geometry()
}

// Cache each frame separately from simulation state. All occupants, wheels
// and the chase camera sample the same interpolated chassis on both renderers.
const corner=new Matrix4(),spin=new Matrix4(),offset=new Vector3()
export function poseJeeps(view,alpha){
  const h=view.sim.world.meshGround
  view.frames??=[]
  for(const v of view.sim.jeeps){
    const frame=view.frames[v.id]??={wheels:[]}
    const prev=view.previousJeeps[v.id]??v
    const x=lerp(prev.x,v.x,alpha),z=lerp(prev.z,v.z,alpha),yaw=prev.yaw+diff(v.yaw,prev.yaw)*alpha
    if(frame.x===x&&frame.z===z&&frame.yaw===yaw)continue
    const heights=frame.wheels
    let dx=0,dz=0,y=0
    for(const s of [-1,1])for(const d of [-1,1]){
      const p=localPoint({x,z,yaw},s*track,d*axle)
      const level=h(p.x,p.z)
      heights[(s+1)+(d+1)/2]=level
      dx+=s*level;dz+=d*level;y+=level
    }
    dx/=4*track;dz/=4*axle;y/=4
    const matrix=slopeMatrix({x,z,r:yaw/half,s:1},dx,dz).setPosition(x,y,z)
    Object.assign(frame,{x,z,yaw,y,matrix})
    for(let i=0;i<4;i++){
      const level=y+dx*(i<2?-track:track)+dz*(i%2?axle:-axle)
      heights[i]=radius+clamp(heights[i]-level,-.132,.13)
    }
  }
}
export function seatActor(view,obj,u){
  const frame=view.frames[u.transport].matrix,[x,z]=seats[u.slot+1]
  obj.root.position.copy(offset.set(x,.044,z).applyMatrix4(frame))
  obj.root.quaternion.setFromRotationMatrix(frame)
}

export function drawJeeps(view){
  const {effects,contacts}=view
  effects.jeepParts??={bodies:[],wheels:[]}
  const {bodies,wheels}=effects.jeepParts
  let count=0
  for(const v of view.sim.jeeps){
    const f=view.frames[v.id],m=f.matrix
    if(view.camera.position.distanceToSquared(offset.set(f.x,f.y,f.z))>view.sim.world.sight**2)continue
    effects.solids.visible=true
    const part=(pool,index,build)=>{
      const obj=effects.part(pool,index,build)
      obj.matrixAutoUpdate=false;obj.matrixWorldNeedsUpdate=true
      return obj.matrix.copy(m)
    }
    const index=count++
    part(bodies,index,chassis)
    const spare=part(wheels,index*5,wheel)
    spare.multiply(corner.makeRotationY(half).setPosition(-.152,1.044,2.006))
    for(let i=0;i<4;i++){
      const x=i<2?-track:track,z=i%2?axle:-axle
      corner.makeRotationY(z<0?-v.steer*.44:0).setPosition(x,f.wheels[i],z)
      part(wheels,index*5+i+1,wheel).multiply(corner).multiply(spin.makeRotationX(-v.travel/radius))
    }
    corner.copy(m).scale(offset.set(3.9,1,6.7))
    corner.elements[13]+=.06
    contacts.setMatrixAt(contacts.count++,corner)
  }
  if(contacts.count&&!view.renderer.software)contacts.instanceMatrix.needsUpdate=true
}

export function chaseCamera(view,v,input){
  const f=view.frames[v.id],cam=view.camera,w=view.sim.world
  const yaw=f.yaw+diff(input.yaw,v.yaw)
  const end=point(f,yaw,-6.55),base=f.y+2.22
  const target=Math.max(w.meshGround(end.x,end.z)+1.3,base+1.68-input.pitch*4)
  // Contract the boom against cover, but stay above the occupants when
  // backed against a wall. Ignore only the jeep carrying this camera.
  const hit=w.trace(f,end,base,target,0,false,false,null,v)
  let t=clamp(hit-.065,0,1)
  // Fir branches reach well past the solid trunk. Bring the camera
  // forward progressively as the end of the boom enters the canopy.
  for(const tree of w.trees){
    const dx=tree.x-end.x,dz=tree.z-end.z,r=tree.w*4.8
    if(Math.abs(dx)>r||Math.abs(dz)>r)continue
    const pull=clamp(r-Math.sqrt(dx*dx+dz*dz),0,2)
    t=Math.min(t,1-pull/6.55)
  }
  const x=lerp(f.x,end.x,t),z=lerp(f.z,end.z,t)
  const y=Math.max(w.meshGround(x,z)+.6,lerp(base,target,t)+(1-t)*.53)
  cam.position.set(x,y,z)
  cam.rotation.set(-Math.atan2(y-f.y-1.2,6.55*t+2.2),-yaw,0,'YXZ')
}
