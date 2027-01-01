// A blaze is an authored position. This visual system consumes no simulation
// randomness, writes no scene depth and doesn't turn smoke into an AI wall.
import {rng,TAU} from './world.js'
import {NightLights} from './night.js'
import {skyRadius} from './atmosphere.js'
import {sampleLight} from './moonlight.js'
import {NIGHT,THERMAL} from './vision.js'
import {burningSills,windowFire} from './fire-windows.js'
import {STREAK,carry,particleLimit} from './embers.js'
import {FLAMES,SMOKE,HALO,SPARK,ROOFS} from './fire-art.js'

export const firesEnabled=(map,night)=>map.version>=4&&
  (map.theater.fire==='always'||map.theater.fire==='night'&&!!night)

const unit=x=>x-Math.floor(x)
const clamp=x=>Math.max(0,Math.min(x,1))
const stride=12
const {sin,cos}=Math

// An authored site on the bonnet of an abandoned car burns above the
// engine. Intersect the vertical line through the site with the same
// sloping transform used for its body. Sites outside the bonnet stay put.
export function fuelHeight(world,x,z){
  const grade=world.meshGround(x,z)
  const cell=world.cells?.[world.grid.index(x,z)]
  if(cell)for(const body of cell){
    if(body.k!=='wreck'||!body.matrix)continue
    const e=body.matrix.elements,h=.917
    const a=x-body.x-e[4]*h,b=z-body.z-e[6]*h,d=e[0]*e[10]-e[2]*e[8]
    const u=(a*e[10]-b*e[8])/d,v=(b*e[0]-a*e[2])/d
    if(Math.abs(u)<.716&&v>=.65&&v<2.01){
      return Math.max(grade,body.y+e[1]*u+e[5]*h+e[9]*v)
    }
  }
  return grade
}

// Bake only the transfer of each light through doors, windows and between
// structures. Three independent flicker signals drive this RGB volume in
// place of colour channels. Cost at presentation is independent of site count.
export function createFire({map,world,night},rim=world,highAssets=false){
  if(!firesEnabled(map,night))return null
  const sites=[],horizon=[],burning=new Set()
  const field=new NightLights()
  for(const {k,x,z,s,r} of map.items){
    if(k!=='blaze')continue
    const random=rng(map.seed^Math.imul(Math.round(x*100),374761393)^Math.imul(Math.round(z*100),668265263))
    const phase=random()*100,group=Math.floor(random()*3),y=fuelHeight(world,x,z)
    const site={x,y,z,s,phase,group,angle:-r*Math.PI*.5}
    if(map.theater.region==='europe')site.sills=burningSills(world,site,burning,field)
    sites.push(site)
    field.lights.push({x,y:y+1.46*s,z,radius:6+7*s,power:45*s*s,
      r:+(group===0),g:+(group===1),b:+(group===2)})
  }
  if(map.theater.skyline){
    // Fixed panorama bearings. Keep the ocean approach at a port clear.
    const random=rng(map.seed^0xac8d9a)
    for(let i=0;i<9;i++){
      const angle=TAU*(i+.45*(random()-.5))/9
      const s=3.1+random()*2.3,phase=random()*42
      if(map.theater.region==='coast'&&cos(angle)>.48)continue
      horizon.push({x:sin(angle)*skyRadius,z:-cos(angle)*skyRadius,s,phase})
    }
  }
  if(!sites.length&&!horizon.length)return null
  if(sites.length)field.bake(world,2.25)
  const fire=new Fire(sites,horizon,sites.length?field:null,night,map.theater.detail==='high',rim,map.theater.region==='europe',highAssets)
  fire.burning=burning
  return fire
}

class Fire{
  constructor(sites,horizon,field,night,high,rim,europe,highAssets){
    this.town=europe&&night
    this.europe=europe
    this.sites=sites
    this.horizon=horizon
    this.field=field
    this.night=night
    this.high=high
    this.highAssets=highAssets
    this.height=rim.height
    this.limit=(rim.bound??80)+130
    this.pulses=new Float32Array(3)
    // Allocate for even a close view of every source at once.
    this.particles=new Float32Array((sites.length*particleLimit(high)+horizon.length*24)*stride)
  }
  dispose(){this.field?.texture.dispose()}
  // Use the same occluded light and flicker as the surrounding masonry.
  radiance(x,y,z){
    const light=sampleLight(this.field,x,y,z)
    if(!light)return 0
    const p=this.pulses
    return ((light&255)*p[0]+(light>>8&255)*p[1]+(light>>16&255)*p[2])/255
  }
  prepare(camera,w,h,t,air,mode,wind){
    this.count=0
    this.w=w;this.h=h
    this.f=h*.5*camera.projectionMatrix.elements[5]
    this.m=camera.matrixWorldInverse.elements
    this.eye=camera.matrixWorld.elements
    this.far=camera.far
    this.air=mode===THERMAL?null:air
    this.mode=mode
    // Calm air still has a little convection. Strong winds bend older
    // portions of a plume farther downwind than the newly ignited base.
    const speed=Math.hypot(wind?.x||0,wind?.z||0)
    this.wx=speed?wind.x/(1+.115*speed):this.europe?-1.43:-1.64
    this.wz=speed?wind.z/(1+.115*speed):this.europe?-1.29:-.49
    for(let i=0;i<3;i++){
      const a=t*(1+i*.09)+i*17.3
      this.pulses[i]=.96+.13*sin(a*8.2)+.073*sin(a*18+1)+.046*sin(a*31.9)
    }
    // Project sky first, then sort local columns from far to near. The
    // opaque scene, rifle and characters are tested per fragment.
    if(mode!==THERMAL)for(const o of this.horizon)this.skyline(o,t)
    for(const o of this.sites)o.depth=this.distance(o.x,o.y+o.s,o.z)
    this.sites.sort((a,b)=>b.depth-a.depth||a.phase-b.phase)
    for(const o of this.sites){
      if(o.depth < -24*o.s)continue
      if(o.sills)for(const sill of o.sills)windowFire(this,sill,t)
      this.column(o,t)
      carry(this,o,t)
    }
  }
  distance(x,y,z){
    const m=this.m
    return -(m[2]*x+m[6]*y+m[10]*z+m[14])
  }
  // Each particle has a world centre and dimensions in metres. Both
  // backends take the same twelve floats per visible quad. For a streak,
  // half-extents instead hold the signed path in pixels and the additive
  // flag holds a radius. Streaks are always additive.
  emit(x,y,z,width,height,index,opacity,add,r,g,b,sky=false,tx=0,ty=0,tz=0){
    const {m,w,h,f,air,mode}=this
    if(sky){x+=this.eye[12];y+=this.eye[13];z+=this.eye[14]}
    const d=this.distance(x,y,z)
    if(!sky&&d>.75*this.far)opacity*=clamp(4*(1-d/this.far))
    if(d<.17||opacity<.005)return
    const k=f/d
    let rx=k*width*.5,ry=k*height*.5
    const cx=m[0]*x+m[4]*y+m[8]*z+m[12],cy=m[1]*x+m[5]*y+m[9]*z+m[13]
    const u=w*.5+k*cx,v=h*.5-k*cy
    let dx=0,dy=0
    if(index===STREAK){
      // Project a short path through this lens. Include motion towards
      // the camera, then limit the very nearest fragments at the lens.
      opacity*=clamp((d-.42)*.92)
      const rate=(m[2]*tx+m[6]*ty+m[10]*tz)/d
      dx=k*(m[0]*tx+m[4]*ty+m[8]*tz+cx*rate)
      dy=-k*(m[1]*tx+m[5]*ty+m[9]*tz+cy*rate)
      const maxLength=h*.049,len2=dx*dx+dy*dy
      if(len2>maxLength*maxLength){
        const scale=maxLength/Math.sqrt(len2)
        dx*=scale;dy*=scale
      }
      add=Math.min(1.3+h*.007,1.16+k*width)
      rx=Math.abs(dx)*.5+add;ry=Math.abs(dy)*.5+add
    }
    if(u+rx<0||u-rx>w||v+ry<0||v-ry>h||ry<.25)return
    const range=sky?skyRadius:d
    if(air){
      const through=1/(1+(sky?air.fog??air.density:air.density)*range*range)
      // The corona is scattered light. It lingers in haze after the
      // building silhouettes and the flames themselves are obscured.
      opacity*=sky&&index===HALO?through:through*through
    }
    if(opacity<.005)return
    if(mode===NIGHT){
      const lum=.375*r+.5*g+.125*b
      r=lum*.68;g=lum*1.6;b=lum*.58
    }
    const gain=air?.gain??1
    const p=this.particles,i=this.count++*stride
    p[i]=u;p[i+1]=v;p[i+2]=index===STREAK?dx:rx;p[i+3]=index===STREAK?dy:ry
    p[i+4]=sky?0:1/d;p[i+5]=index;p[i+6]=opacity;p[i+7]=add
    p[i+8]=r*gain;p[i+9]=g*gain;p[i+10]=b*gain
    // Fade a particle into the nearest opaque surface over part of its
    // radius. Work in reciprocal depth to keep the inner loops inexpensive.
    const softness=Math.max(.06,width*.19)
    p[i+11]=sky?0:d*(d+softness)/softness
  }
  // Follow the far terrain silhouette without pinning a fire to the top
  // of a nearby ridge, window or obstacle. The depth test still hides the
  // entire skyline behind anything closer than the panorama.
  horizonSlope(dx,dz){
    const {eye,limit}=this
    let slope=-.055
    for(let d=72;d<skyRadius;d+=12){
      const x=eye[12]+dx*d,z=eye[14]+dz*d
      if(Math.max(Math.abs(x),Math.abs(z))>limit)break
      slope=Math.max(slope,(this.height(x,z)-eye[13])/d)
    }
    return Math.min(.19,slope)
  }
  skyline({x,z,s,phase},t){
    const glow=(this.night?1:.33)*(.87+.13*cos(phase))
    const slope=this.horizonSlope(x/skyRadius,z/skyRadius)
    const a=t*.056+phase,base=skyRadius*slope+s*3.45
    const flare=.92+.08*sin(phase+t*4)
    if(this.town){
      // The upper, city-wide canopy of smoke drifts over the lower
      // chimneys, behind buildings and the local columns.
      const r=skyRadius,drift=.22*sin(a)
      this.emit(x-z*drift,base+r*(.44+.12*cos(phase)),z+x*drift,1.35*r,1.26*r,SMOKE+(Math.floor(phase)&7),
        .6+.17*cos(a),0,.46+.18*sin(a),.247+.06*sin(a),.17+.018*cos(phase),true)
      this.emit(x,base+.25*r,z,.89*r,1.12*r,HALO,.14*glow,1,1,.47,.17,true)
    }
    this.emit(x,base,z,47*s,32*s,HALO,glow*.81*flare,1,1,.245,.055,true)
    this.emit(x,base,z,28*s,8*s,HALO,glow*flare,1,1,.39,.09,true)
    const n=this.high?11:6
    for(let i=n-1;i>=0;i--){
      const age=unit(a+i/n),drift=age*age*4*s,r=(4+9*age)*s
      const height=age*(17+4*sin(phase)),offset=sin(phase*5)*s*2.8
      const px=x-z*offset/skyRadius+this.wx*drift+sin(phase+age*11)*r*.1
      const pz=z+x*offset/skyRadius+this.wz*drift+cos(phase+age*10)*r*.1
      const light=(1-age)**6
      this.emit(px,base+(1+height)*s,pz,r,r*1.24,SMOKE+(i&7),
        (.77+.17*light)*clamp((1-age)*2.6)*clamp(age*17),0,
        .05+.25*light,.045+.056*light,.058+.011*light,true)
    }
    for(let i=-3;i<=3;i++){
      const h=s*(4.2+sin(i*27+phase)*1.7+.37*sin(phase+i+t*3))
      const dx=i*s*1.64
      this.emit(x-z*dx/skyRadius,base-h*.02,z+x*dx/skyRadius,s*3.8,h,
        Math.floor(unit(t*.39+phase+i*.39)*FLAMES),.84,.34,1,.9,.85,true)
    }
    this.emit(x,base-3*s,z,23*s,9.25*s,ROOFS+(Math.floor(phase)&3),this.night?.94:.75,0,
      this.night?.79:1.6,this.night?.71:1.74,this.night?.78:1.93,true)
    this.emit(x,base+.4*s,z,19*s,6*s,HALO,.19*glow,1,flare,.37,.03,true)
  }
  column({x,y,z,s,phase,group,angle,depth},t){
    const near=this.f*s>depth*8,high=this.high&&near,thermal=this.mode===THERMAL
    const pulse=this.pulses[group],heat=this.night?1:.41
    const vertical=Math.max(.52,this.m[5])
    const ash=this.europe&&!this.night?.119:0
    if(!thermal){
      // The puffs grow as they cool. Expose the undersides to the flame,
      // then fade into soot and a thin, dispersed upper trail.
      const n=high?15:8
      for(let i=n-1;i>=0;i--){
        const age=unit(t*.13+phase+i/n),curve=phase+age*9-t*.77
        const drift=s*age*(.68+3.4*age)
        const radius=s*(1.4+5.4*age)*(.96+.16*sin(i*17.1))
        const px=x+this.wx*drift+sin(curve)*radius*.18
        const pz=z+this.wz*drift+cos(curve*.8)*radius*.18
        const light=this.town?(.016+(1-age)**3.9)*(.75+.25*pulse):(1-age)**9*pulse
        const alpha=clamp(age*22)*clamp((1-age)*3.7)
        this.emit(px,y+s*(2+age*15),pz,radius,radius*1.21,SMOKE+(i&7),alpha*(high?.74:.95),0,
          this.town?.115+.75*light:.049+ash+.86*light,this.town?.066+.264*light:.046+ash+.215*light,
          this.town?.051+.053*light:.063+ash+.038*light)
      }
      if(this.town){
        this.emit(x,y+2.95*s,z,11.3*s,13*s,HALO,heat*.58,1,.62+.38*pulse,.43+.07*pulse,.075)
      }else this.emit(x,y+1.8*s,z,8*s,8*s,HALO,heat*.56,1,pulse,.22*pulse,.026)
      this.emit(x,y+s,z,4*s,3*s,HALO,heat*.85,1,pulse,.41*pulse,.047)
    }
    // Asymmetric sub-fires around the charred boards give parallax. The
    // broad tongues breathe together while their thin tips move separately.
    for(let i=high?4:2;i>=0;i--){
      const a=phase+i*2.16
      const frame=Math.floor(FLAMES*unit(t*(.47+.014*i)+a*.29))
      const h=(i?1.72+.58*sin(a*4):3.64)*s*(.95+.093*sin(a+t*5.7)+.091*(pulse-1))
      const dx=i?cos(i*2.35)*.69*s:0,dz=i?sin(i*2.35)*.41*s:0
      const px=x+dx*cos(angle)+dz*sin(angle),pz=z+dz*cos(angle)-dx*sin(angle)
      this.emit(px,y+h*.48,pz,s*(i?1.48:2.33),h*vertical,frame,1,thermal?0:.24,1.23,thermal?1.23:1.09,thermal?1.23:.96)
    }
    if(!near)return
    for(let i=0;i<(high?22:7);i++){
      const a=phase+i*2.4,age=unit(t*(.33+.053*cos(a))+a*13.7)
      const drift=age*age*s*1.44,scale=s*(.032+.014*sin(i*7.4))
      const px=x+this.wx*drift+s*(cos(a+age*3)*.61+sin(a+age*11)*.27)
      const pz=z+this.wz*drift+s*(sin(a+age*3)*.67+cos(a+age*9)*.31)
      const energy=clamp((1-age)*3)*(.76+.22*sin(t*12+a))
      this.emit(px,y+s*(.39+(4.85+1.73*sin(a*7))*age),pz,scale*2.8,scale*5,
        SPARK,energy,1,2.3,thermal?2.3:1.22,thermal?2.3:.39)
    }
  }
}
