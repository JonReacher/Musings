// Half-width, half-length and height of each combat body, in metres.
// Aircraft use the fuselage centre as their origin. Rotors and projecting
// barrels are not part of the broad hull used for infantry and AT rounds.
const shapes={
  jeep:{w:1.03,d:2.17,h:1.06},
  tank:{w:1.75,d:3.35,h:2.6},
  apc:{w:1.625,d:3.25,h:2.55},
  mg:{w:.8,d:.8,h:1.6},
  heli:{w:1.2,d:3.1,h:2.4}
}
export const mobileLabel={tank:'tank',apc:'APC',mg:'machine gun',heli:'helicopter'}
// Fire and loss originate on the named hull. On a hit, vehicle still
// names the shooter. Only an explicit sourceMobile identifies the struck
// hull. Ordinary static blast events have a separate vehicle index space.
export function emittingHull(world,e){
  const index=e.sourceMobile??(e.event==='vehicle.fire'||e.event==='vehicle.loss'?e.vehicle:null)
  return Number.isInteger(index)?world.mobiles?.[index]??null:null
}
const grounded=v=>v.active&&(v.kind!=='heli'||v.crashed)
export function hullContains(v,x,z,pad){
  const dx=x-v.x,dz=z-v.z
  if(Math.abs(dx)>4+pad*1.5||Math.abs(dz)>4+pad*1.5)return false
  const s=Math.sin(v.yaw),c=Math.cos(v.yaw),{w,d}=shapes[v.kind]
  return Math.abs(dx*c+dz*s)<w+pad&&Math.abs(dz*c-dx*s)<d+pad
}
export function mobileBlocked(mobiles,x,z,pad,ignore){
  for(const v of mobiles)if(v!==ignore&&grounded(v)&&hullContains(v,x,z,pad))return true
  return false
}
export function hullAim(v){
  return v.y+(v.kind==='heli'?0:v.kind==='mg'?.95:1.35)
}
// Blast exposure originates on the nearest face of the struck hull.
export function hullFace(v,u){
  const s=Math.sin(v.yaw),c=Math.cos(v.yaw),{w,d}=shapes[v.kind]
  const dx=u.x-v.x,dz=u.z-v.z
  const x=Math.min(w+.12,Math.max(-w-.12,dx*c+dz*s))
  const z=Math.min(d+.12,Math.max(-d-.12,dz*c-dx*s))
  return {x:v.x+x*c-z*s,z:v.z+x*s+z*c,y:hullAim(v)}
}

// Clip in the vehicle frame. Walk queries ignore airborne objects. Sight,
// bullets and launches include altitude and compete with the static trace.
export function traceMobiles(mobiles,a,b,ya,yb,pad,limit,surface,source,target){
  const dx=b.x-a.x,dz=b.z-a.z
  const extent=4+pad*1.5
  const left=Math.min(a.x,b.x)-extent,right=Math.max(a.x,b.x)+extent
  const top=Math.min(a.z,b.z)-extent,bottom=Math.max(a.z,b.z)+extent
  for(const v of mobiles){
    if(v===source||v===target||!v.active||v.x<left||v.x>right||v.z<top||v.z>bottom)continue
    const air=v.kind==='heli'
    if(air&&!v.crashed&&(ya===null||!v.hp))continue
    const {w,d,h}=shapes[v.kind]
    const s=Math.sin(v.yaw),c=Math.cos(v.yaw)
    const x=(a.x-v.x)*c+(a.z-v.z)*s,z=(a.z-v.z)*c-(a.x-v.x)*s
    const vx=dx*c+dz*s||1e-12,vz=dz*c-dx*s||1e-12
    const tx=((vx>0?-1:1)*(w+pad)-x)/vx,tz=((vz>0?-1:1)*(d+pad)-z)/vz
    let near=Math.max(0,tx,tz)
    let far=Math.min(1,((vx>0?1:-1)*(w+pad)-x)/vx,((vz>0?1:-1)*(d+pad)-z)/vz)
    if(near>=limit||near>far)continue
    let ty=-Infinity
    if(ya!==null){
      const y=v.y-(air?h*.5:0),vy=yb-ya||1e-12
      ty=(y+(vy>0?0:h)-ya)/vy
      near=Math.max(near,ty)
      far=Math.min(far,(y+(vy>0?h:0)-ya)/vy)
      if(near>=limit||near>far)continue
    }
    limit=near
    if(surface){
      surface.vehicle=null;surface.material='metal';surface.mobile=v
      // Match the engine's world-space impact normals, including roof
      // and belly hits from above or below a helicopter.
      const right=tx===near?-Math.sign(vx):0,back=tz===near&&!right?-Math.sign(vz):0
      surface.normal=right||back?[c*right-s*back,0,s*right+c*back]:ty===near?[0,ya>yb?1:-1,0]:null
    }
  }
  return limit
}

// Block the steps entering a hull, including each diagonal that would
// clip its corner. Bits follow Navigation.dirs (E,W,S,N,SE,SW,NE,NW).
const blockedSteps=[1|16|64,2|32|128,4|16|32,8|64|128,16,32,64,128]

// Do not rebuild the static navigation graph for every moving vehicle.
// Reuse each footprint until its pose changes. The one-metre overlay is
// consulted only by A*, with exact swept checks during route smoothing.
export function mobileMask(nav,mobiles){
  const cache=nav.mobileCache??={poses:[],mask:new Uint8Array(nav.width**2),used:[]}
  const {poses,mask,used}=cache
  let changed=poses.length!==mobiles.length
  for(let i=0;i<mobiles.length;i++){
    const v=mobiles[i],last=poses[i],active=grounded(v)
    if(last&&last.active===active&&(!active||last.x===v.x&&last.z===v.z&&last.yaw===v.yaw&&last.kind===v.kind))continue
    poses[i]={active,x:v.x,z:v.z,yaw:v.yaw,kind:v.kind}
    changed=true
  }
  if(!changed)return mask
  poses.length=mobiles.length
  for(const i of used)mask[i]=0
  used.length=0
  const half=nav.width/2
  for(const v of mobiles)if(grounded(v)){
    for(let z=Math.max(-half,Math.floor(v.z)-5);z<half&&z<v.z+5;z++)
      for(let x=Math.max(-half,Math.floor(v.x)-5);x<half&&x<v.x+5;x++){
        if(!hullContains(v,x+.5,z+.5,.45))continue
        const i=x+half+(z+half)*nav.width
        for(let k=0;k<8;k++){
          const cell=i-nav.dirs[k]
          // Links across the map edge are already absent in the static graph.
          if(cell<0||cell>=mask.length)continue
          if(!mask[cell])used.push(cell)
          mask[cell]|=blockedSteps[k]
        }
      }
  }
  return mask
}
