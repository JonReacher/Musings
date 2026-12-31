import {blastScale,environmentCatalog as catalog} from './effect-catalog.js'
import {europeanForm} from './europe-types.js'
import {clamp,dist2} from './world.js'

// Host-owned, checkpoint-safe data. Never reference renderer objects, map
// items or actors from an active site. The view has its own preview pool.
const shared=['smoke','wreck','structure','flare']
const sharedLimit=shared.reduce((n,k)=>n+catalog['environment.'+k].limit,0)
const buildings=new Set(['cabin','chapel','barn','shed','casa','posada','bodega','iglesia','tent','kiosk','hay','logPile','tank','wreck'])
export function attachSites(sim){
  const fx=sim.environmentFx??={sites:[],smoke:[],serial:0,flareAt:0}
  sim.world.smoke=fx.smoke
  sim.world.smokeWind=sim.wind
  return fx
}
export function placeSite(fx,id,at){
  if(!Object.hasOwn(catalog,id)||![at?.x,at?.y,at?.z].every(Number.isFinite))return false
  const spec=catalog[id]
  if(!spec.limit)return false
  const {x,y,z}=at,{kind,limit}=spec
  const config=(v,d,lo,hi)=>Number.isFinite(v)?clamp(v,lo,hi):d
  const scale=config(at.scale,1,.1,2)
  const duration=config(at.duration,spec.duration,.5,240)
  const radius=config(at.radius,spec.radius,.35,45)
  let oldest,oldestBlast,count=0
  for(const site of fx.sites)if(site.kind===kind){
    count++
    if(!oldest||site.age>oldest.age)oldest=site
    if(kind==='smoke'&&!site.screen&&(!oldestBlast||site.age>oldestBlast.age))oldestBlast=site
    if(kind==='structure'&&dist2(site,at)<10&&Math.abs(site.y-y)<3){
      site.duration=Math.min(240,site.age+duration)
      return site
    }
  }
  // A barrage should not immediately displace a player's smoke screen.
  // Prefer replacing the oldest ordinary blast cloud in the shared pool.
  if(kind==='smoke'&&count>=limit&&!oldestBlast&&!at.screen)return false
  const site=count<limit?{}:oldestBlast??oldest
  if(kind==='smoke')site.screen=!!at.screen
  if(count<limit){
    fx.sites.push(site)
    if(kind==='smoke')fx.smoke.push(site)
  }
  const normal=Array.isArray(at.normal)&&at.normal.length===3&&at.normal.every(Number.isFinite)?at.normal.slice():null
  do{fx.serial=fx.serial%65535+1}while(fx.sites.some(s=>s.seed===fx.serial))
  return Object.assign(site,{kind,x,y,z,scale,duration,radius,age:0,seed:fx.serial,normal,
    vehicle:at.vehicle??-1,secondary:!!at.secondary})
}
function ignite(sim,at,scale){
  const {world}=sim
  let location,nearest=(2.5*scale)**2
  // Use the solid grid and nearest facade. A grazing hit should start a
  // fire on the street side, not in the middle of a sealed building.
  const nearby=world.cells[world.grid.index(at.x,at.z)]
  if(!nearby)return
  for(const s of nearby){
    if(!buildings.has(s.k)&&!europeanForm(s.k))continue
    let x=clamp(at.x,s.left,s.right),z=clamp(at.z,s.top,s.bottom)
    const d=(at.x-x)**2+(at.z-z)**2
    if(d>nearest||at.y>s.y+s.h+1)continue
    let nx=0,nz=0
    if(Math.min(x-s.left,s.right-x)<Math.min(z-s.top,s.bottom-z)){
      nx=x<s.x?-1:1;x=nx<0?s.left:s.right
    }else{
      nz=z<s.z?-1:1;z=nz<0?s.top:s.bottom
    }
    nearest=d
    location={x:x+.34*nx,z:z+.34*nz,y:clamp(at.y-.36,s.y+.13,s.y+s.h-.1),
      normal:[nx,0,nz],scale:Math.min(1.55,scale),secondary:s.k==='tank'||s.k==='wreck'}
  }
  if(location)placeSite(sim.environmentFx,'environment.structure',location)
}
function engine(sim,e){
  let best=8**2,vehicle=-1
  for(let i=0;i<sim.vehicles.length;i++){
    const v=sim.vehicles[i],d=dist2(v,e)
    if(v.k===e.kind&&!v.integrity&&d<best){best=d;vehicle=i}
  }
  if(vehicle===-1)return {x:e.x,y:e.y,z:e.z}
  const v=sim.vehicles[vehicle],m=v.matrix?.elements,h=v.k==='armor'?1.69:1.53
  if(!m){
    const rotation=v.r*Math.PI*.5,d=2.86*v.s
    return {vehicle,x:v.x+d*Math.sin(rotation),y:v.y+h*v.s,z:v.z-d*Math.cos(rotation)}
  }
  return {vehicle,x:m[12]+h*m[4]-2.86*m[8],y:m[13]+h*m[5]-2.86*m[9],z:m[14]+h*m[6]-2.86*m[10]}
}
export function battlefieldSites(sim,e){
  if(e.silent)return
  const mobile=e.type==='battle'
  if(mobile&&e.event!=='vehicle.hit'&&e.event!=='vehicle.loss')return
  const unit=mobile&&sim.battlefield?.vehicles?.[e.vehicle]
  // An airborne loss is followed by the actual ground hit. Never leave
  // a stationary column or a delayed secondary floating in the sky.
  if(unit?.kind==='heli'&&!unit.crashed)return
  const wreck=mobile?e.event==='vehicle.loss'||unit?.crashed:e.kind==='truck'||e.kind==='armor'
  const scale=mobile?(wreck?1.5:1.28):blastScale(e.kind)
  const fx=attachSites(sim)
  if(sim.night&&sim.time>=fx.flareAt&&(e.type==='alarm'||scale>=1)){
    if(Number.isFinite(e.x)&&Number.isFinite(e.z)){
      placeSite(fx,'environment.flare',{x:e.x,y:sim.world.height(e.x,e.z)+2,z:e.z})
      fx.flareAt=sim.time+65
    }
  }
  if(e.type==='alarm')return
  const ground=sim.world.height(e.x,e.z)
  if(e.y<ground+4)
    placeSite(fx,'environment.smoke',{x:e.x,z:e.z,y:Math.max(ground,e.y-.85),
      scale,radius:1.48+1.1*scale,duration:2.8+2.4*scale})
  if(wreck){
    const start=mobile?{x:e.x,y:ground+.85,z:e.z,vehicle:-1}:engine(sim,e)
    placeSite(fx,'environment.wreck',{...start,scale:scale*.8,secondary:true})
  }else if(scale>=1)ignite(sim,e,scale)
}
export function advanceSites(fx,dt,sim){
  for(let i=fx.sites.length-1;i>=0;i--){
    const site=fx.sites[i]
    site.age+=dt
    if(site.secondary&&site.age>=1.35+site.seed%7*.16){
      // A smaller fuel cook-off affects the listener and surrounding light.
      // No recursive collision, blast damage, kill credit or extra alerts.
      site.secondary=false
      sim?.emit('cookoff',{x:site.x,y:site.y+.48,z:site.z})
    }
    if(site.age>=site.duration){
      fx.sites.splice(i,1)
      if(site.kind==='smoke')fx.smoke.splice(fx.smoke.indexOf(site),1)
    }
  }
}
// Centimetres and centiseconds. Only the host owns pending secondaries.
const q=v=>Math.round(v*100)
export function packSites(fx){
  if(!fx?.sites.length)return
  return fx.sites.filter(s=>shared.includes(s.kind)).map(s=>[shared.indexOf(s.kind),q(s.x),q(s.y),q(s.z),q(s.age),q(s.duration),
    s.seed,q(s.scale),q(s.radius),s.vehicle,s.normal?.[0]||0,s.normal?.[2]||0])
}
export function validSites(rows,sim){
  if(rows===undefined)return true
  if(!Array.isArray(rows)||rows.length>sharedLimit)return false
  const counts=[0,0,0,0],edge=(sim.world.bound+12)*100
  for(let i=0;i<rows.length;i++){
    const row=rows[i]
    if(!Array.isArray(row)||row.length!==12||!row.every(Number.isSafeInteger))return false
    const [k,x,y,z,age,duration,seed,scale,radius,vehicle,nx,nz]=row
    for(let j=0;j<i;j++)if(rows[j][6]===seed)return false
    if(k<0||k>=shared.length||++counts[k]>catalog['environment.'+shared[k]].limit||
       Math.abs(x)>edge||Math.abs(z)>edge||Math.abs(y)>50000||age<0||age>duration||
       duration<50||duration>24000||seed<1||seed>65535||scale<10||scale>200||radius<35||radius>4500||
       vehicle< -1||vehicle>=sim.vehicles.length||Math.abs(nx)+Math.abs(nz)>1)return false
  }
  return true
}
export function readSites(sim,rows){
  const fx=attachSites(sim)
  fx.smoke.length=0
  if(!rows){fx.sites.length=0;return}
  for(let i=0;i<rows.length;i++){
    const [k,x,y,z,age,duration,seed,scale,radius,vehicle,nx,nz]=rows[i]
    const s=fx.sites[i]??={}
    s.kind=shared[k];s.x=x/100;s.y=y/100;s.z=z/100;s.age=age/100;s.duration=duration/100
    s.seed=seed;s.scale=scale/100;s.radius=radius/100;s.vehicle=vehicle
    s.normal=nx||nz?[nx,0,nz]:null;s.secondary=false
    if(!k)fx.smoke.push(s)
  }
  fx.sites.length=rows.length
}
