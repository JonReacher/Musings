// The opaque depth and colour caches stay in daylight. Reconstruct the
// visible surface from inverse depth after the worker, actors and rifle
// are composited, and before AA and the image intensifier.
import {lampGain} from './atmosphere.js'
const rgba=(r,g,b)=>0xff000000|Math.min(255,r+.5)|Math.min(255,g+.5)<<8|Math.min(255,b+.5)<<16

function sky(l,x,y,z){
  const k=1/Math.sqrt(x*x+y*y+z*z)
  x*=k;y*=k;z*=k
  // Keep the distant ridgeline in the panorama. The moon follows the
  // direction used to cast the long shadows across the terrain.
  const d=(x-.3564)**2+(y-.1892)**2+(z+.9149)**2
  const disc=Math.max(0,Math.min(1,(.000093-d)*38000))
  let light=disc*194+40/(1+610*d)+19/(1+63*d)
  const low=Math.max(0,1-y*1.55)
  if(y>.12&&l>105){
    // Stereographic sky coordinates keep each star fixed through a pan.
    const u=x*73/(1+y),v=z*73/(1+y),i=Math.floor(u),j=Math.floor(v)
    let seed=Math.imul(i,1597334677)^Math.imul(j,3812015801)
    seed=Math.imul(seed^(seed>>>16),2246822507)
    seed^=seed>>>13
    if((seed&31)===0){
      const dx=u-i-.19-(seed>>>8&255)*.0024,dz=v-j-.19-(seed>>>16&255)*.0024
      light+=Math.max(0,1-(dx*dx+dz*dz)*(90+(seed>>>24&31)*4))*(46+(seed>>>27)*3)*Math.min(1,(y-.12)*5)
    }
  }
  const haze=l*(.53+low*.47)
  return rgba(3+.082*haze+light,6+.15*haze+light,13+.241*haze+light)
}

// Interpolate packed RGB components in parallel. Only the field's ground
// slice carries an elevation. Keep the alpha byte out of light arithmetic.
function blend(a,b,t){
  const rb=a&0xff00ff,g=a&0xff00
  return (rb+((((b&0xff00ff)-rb)*t)>>8)&0xff00ff)|(g+((((b&0xff00)-g)*t)>>8)&0xff00)
}
function plane(data,i,w,s,t){
  return blend(blend(data[i],data[i+1],s),blend(data[i+w],data[i+w+1],s),t)
}
export function sampleLight(field,x,y,z){
  const {x0,z0,cell,w,h,texels}=field
  const u=(x-x0)/cell,v=(z-z0)/cell
  if(u<0||v<0||u>=w-1||v>=h-1)return 0
  const i=u|0,j=v|0,k=i+w*j
  const floor=texels[k]>>>24
  if(!floor)return 0
  const level=Math.max(0,(y-field.floorOrigin-floor*field.floorUnit)/(field.step??1.5))
  if(level>=5)return 0
  const n=level|0,at=k+n*w*h
  const s=256*(u-i)|0,t=256*(v-j)|0
  return blend(plane(texels,at,w,s,t),n===4?0:plane(texels,at+w*h,w,s,t),256*(level-n)|0)
}
// The player lamp is mounted close to the eye. The nearest visible
// receiver determines both the beam footprint and its distance falloff.
export function flashlight(light,x,y,d){
  const a=x*x+y*y
  if(a>=.16||d>=23)return light
  const reach=1-d*d/529
  const beam=314*reach*reach*(1-a/.16)**2/((1+51*a)*(1+.029*d*d))
  return Math.min(255,(light&255)+beam)|Math.min(255,(light>>8&255)+beam*.98)<<8|
    Math.min(255,(light>>16&255)+beam*.88)<<16
}
// Immutable scene data moves into the mesh arena once per size class.
// Growing the arena rebinds the framebuffer and camera views as well.
export function cacheBytes(renderer,data){
  if(!renderer.cache.has(data)){
    const offset=renderer.arena
    renderer.arena+=data.byteLength
    renderer.reserve(renderer.arena)
    new Uint8Array(renderer.fast.memory.buffer,offset,data.length).set(data)
    renderer.cache.set(data,offset)
  }
  return renderer.cache.get(data)
}
// Zones contain world X,Z, inverse radius squared and the fraction lost.
// Keep the daylight geometry cache and the baked, occluded field immutable.
export function voltage(circuits,x,z){
  let v=1
  const a=circuits.zones
  for(let i=0;i<circuits.count*4;i+=4){
    const r=((x-a[i])**2+(z-a[i+1])**2)*a[i+2]
    if(r<1)v=Math.min(v,1-a[i+3]*Math.min(1,2-2*r))
  }
  return v
}

// Shared argument layout for the local and worker light passes.
export function moonArgs(field,f){
  return [field.w,field.h,field.x0,field.z0,field.cell,f,field.torch,field.floorOrigin,field.floorUnit,field.circuits?.count??0]
}
export function moonlight(renderer,camera,field){
  const {w,h,rgb,depth,cx,cy}=renderer
  const circuits=field.circuits?.count?field.circuits:null
  const f=cy*camera.projectionMatrix.elements[5],m=camera.matrixWorld.elements
  if(renderer.fast){
    const base=cacheBytes(renderer,field.data)
    renderer.matrices.set(m)
    if(circuits)renderer.matrices.set(circuits.zones,16)
    renderer.fast.moonlight(base,...moonArgs(field,f))
    return
  }
  const ax=(.5-cx)/f,sx=m[0]/f,sy=m[1]/f,sz=m[2]/f
  for(let row=0,i=0;row<h;row++){
    const ay=(cy-row-.5)/f
    let x=m[0]*ax+m[4]*ay-m[8],y=m[1]*ax+m[5]*ay-m[9],z=m[2]*ax+m[6]*ay-m[10]
    for(let col=0;col<w;col++,i++,x+=sx,y+=sy,z+=sz){
      const c=rgb[i],q=depth[i],r=c&255,g=c>>>8&255,b=c>>>16&255
      // Alpha 253 marks illuminated panes, 254 direct emitters. Red dots,
      // tracers and gas must also survive the very low ambient exposure.
      if((c>>>24)===253||(c>>>24)===254){
        const d=q?1/q:0,base=(c>>>24)===253?1.5:1
        const k=base*(circuits?Math.max(.042,voltage(circuits,m[12]+d*x,m[14]+d*z)):1)
        rgb[i]=rgba(r*k,g*k,b*k);continue
      }
      if(q&&r>=254&&r-b>88&&g<162||c===0xff98dcfe){rgb[i]=c|0xff000000;continue}
      const l=(3*r+4*g+b)*.125
      if(!q){rgb[i]=sky(l,x,y,z);continue}
      const d=q>=64?.48:1/q
      let light=sampleLight(field,m[12]+d*x,m[13]+d*y,m[14]+d*z)
      if(circuits&&light){
        const v=voltage(circuits,m[12]+d*x,m[14]+d*z)
        if(v<1)light=rgba((light&255)*v,(light>>8&255)*v,(light>>16&255)*v)
      }
      if(field.torch&&q<64)light=flashlight(light,ax+col/f,ay,d)
      const base=.44*l+9
      rgb[i]=rgba(.084*l+.038*r+(base+.56*r)*(light&255)/128,
                  .126*l+.059*g+(base+.56*g)*(light>>8&255)/128,
                  .192*l+.094*b+(base+.56*b)*(light>>16&255)/128)
    }
  }
}

// Small angular glare from the fixture itself. Test its core against the
// combined depth, so a wall, a passing soldier or the rifle can hide it.
export function lampGlare(renderer,camera,field,air){
  const {w,h,cx,cy,rgb,depth}=renderer
  const f=cy*camera.projectionMatrix.elements[5],m=camera.matrixWorldInverse.elements
  for(const l of field.lights){
    const {x,y,z,bulb,glare}=l
    const d=-(m[2]*x+m[6]*y+m[10]*z+m[14])
    if(d<.25||d>155)continue
    const u=cx+f*(m[0]*x+m[4]*y+m[8]*z+m[12])/d
    const v=cy-f*(m[1]*x+m[5]*y+m[9]*z+m[13])/d
    if(u<0||u>=w||v<0||v>=h||depth[(v|0)*w+(u|0)]>1/(d-.21))continue
    // A thicker column scatters the attenuated lamp over a wider halo.
    const spread=air?.visibility?1+1.65*(1-1/(1+air.density*d*d)):1
    const radius=Math.min(h*.235,(4*bulb*f/d+.012*h)*spread)
    const power=glare*Math.min(1,36/d)*lampGain(air,d)*(field.circuits?.count?voltage(field.circuits,x,z):1)
    if(!power)continue
    const x0=Math.max(0,u-radius|0),x1=Math.min(w,u+radius+1|0)
    for(let j=Math.max(0,v-radius|0);j<h&&j<=v+radius;j++){
      const ry=(j+.5-v)/radius
      for(let i=x0;i<x1;i++){
        const rx=(i+.5-u)/radius,r=rx*rx+ry*ry
        if(r>=1)continue
        const a=power*(1-r)**2/(1+11*r),k=j*w+i,c=rgb[k]
        rgb[k]=rgba((c&255)+l.r*a,(c>>8&255)+l.g*a,(c>>16&255)+l.b*a)
      }
    }
  }
}
