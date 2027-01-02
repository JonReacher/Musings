import * as T from 'three'
import {height,PI} from './world.js'
import {Batch} from './mesh.js'
import {itemModel} from './weapon-models.js'
import {canister} from './weapons/canister.js'
import {grenades} from './grenades.js'
import {carrierHull} from './scenery.js'
import {scorchedTruck,scorchedCarrier} from './high/vehicles.js'
import {VEHICLES} from './kits.js'
import {budgets,blastScale} from './effect-catalog.js'
import {tracerLife,tracerMesh,projectTracer} from './tracers.js'
import {Emitters,ShellTrails,impactCloud,blastCloud} from './combat-particles.js'

// The fire starts at the engine. Tag complete panels so a damaged vehicle
// retains cooler metal away from the flames, including on a tilted hull.
class Wreckage extends Batch{
  heat=[]
  mark(level){
    while(this.heat.length*3<this.positions.length)this.heat.push(level)
  }
  geometry(){
    return super.geometry().setAttribute('bodyHeat',new T.Uint8BufferAttribute(this.heat,1,true))
  }
}

// Trucks stay solid scenery after a hit. Char the cab, bonnet and tarpaulin
// in the same local coordinates as the original prop in scenery.js.
function wreck(high){
  const b=new Wreckage()
  b.box(0,1.49,-1.65,2.32,1.35,1.71,0x282622)
  b.box(0,1.68,-1.65,2.345,.65,1.77,0x14181a)
  b.box(0,2.09,-1.65,2.38,.13,1.84,0x302b27)
  b.mark(83)
  b.box(0,1.25,-2.47,2.32,.55,.88,0x261f1b)
  b.mark(191)
  b.box(0,1.59,1,2.34,1.85,3.63,0x393330)
  b.box(0,2.46,1,2.01,.35,3.62,0x453f38)
  b.box(0,1.03,2.85,2.32,.7,.11,0x282622)
  b.mark(23)
  for(const s of [-1,1]){
    b.box(s*.77,1.23,-2.91,.35,.21,.08,0x211e1a)
    b.box(s*.71,1.55,-2.81,.48,.06,.53,0x372822,.25,s*.26)
    b.box(s*1.18,1.35,-1.65,.03,.08,1.44,0x452f26)
  }
  b.mark(111)
  if(high)scorchedTruck(b)
  return b.geometry()
}
function carrierDamage(disabled,high){
  const b=new Wreckage()
  if(disabled){
    carrierHull(b,true)
    b.box(0,1.2,3.17,1.77,1.33,.103,0x292526)
    b.mark(47)
  }
  for(const s of [-1,1]){
    b.box(s*1.584,1.323,-2.24,.104,.282,1.46,0x322e29)
    b.box(s*1.414,1.719,-1.02,.116,.504,1.18,0x383331,0,0,s*.637)
    b.box(s*.594,1.89,-2.36,.9,.08,.405,0x282629,-.36)
    b.box(s*1.08,1.32,-3.242,.423,.181,.046,0x312c26)
    b.mark(disabled?166:82)
    if(disabled){
      b.box(s*1.584,1.335,.77,.104,.28,4.47,0x242326)
      b.box(s*1.414,1.719,1.405,.116,.504,2.96,0x312d2a,0,0,s*.637)
      b.box(s*.54,1.986,1.75,.88,.121,1.54,0x37322f)
      b.mark(55)
    }
  }
  if(high)scorchedCarrier(b,disabled)
  // Lift the charred plates just clear of the baked scenery.
  return b.geometry().scale(1.008,1.008,1.008)
}
const damageModels={truck:wreck,armor:high=>carrierDamage(true,high),damaged:high=>carrierDamage(false,high)}

// Place fire on the same side of cover as its source. Cache the stationary
// footprint per canister, including on guests that replace their snapshots.
function fireSpots(world,g,r){
  const points=[]
  for(let i=0;i<13;i++){
    const a=i*2.4,d=.77*r*Math.sqrt(i/13)
    const x=g.x+d*Math.cos(a),z=g.z+d*Math.sin(a)
    const h=world.meshGround(x,z),y=Math.abs(h-g.y)<.85?h:g.y
    if(i&&world.trace(g,{x,z},g.y,y+.3,0,false,true)<=1)continue
    points.push({x,y,z})
  }
  return {x:g.x,y:g.y,z:g.z,points}
}

// One depth-tested draw for all smoke, sparks, beacons and projectiles. Both
// renderers consume the same positions, radii, tints and alpha falloff.
const capacity=budgets.particles
function billboards(){
  const g=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(2,2))
  g.instanceCount=0
  for(const key of ['centerSize','tone']){
    const a=new T.InstancedBufferAttribute(new Float32Array(capacity*4),4)
    g.setAttribute(key,a.setUsage(T.DynamicDrawUsage))
  }
  const shader=new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:`
      attribute vec4 centerSize,tone;
      varying vec4 tint;varying vec2 st;
      void main(){
        vec4 p=viewMatrix*vec4(centerSize.xyz,1.);
        st=position.xy;tint=tone;
        p.xy+=st*centerSize.w;
        gl_Position=projectionMatrix*p;
      }`,
    fragmentShader:`
      varying vec4 tint;varying vec2 st;
      void main(){
        float w=max(0.,1.-dot(st,st));
        gl_FragColor=vec4(tint.rgb,tint.a*w*w);
      }`
  })
  const cloud=new T.Mesh(g,shader)
  cloud.frustumCulled=false
  return cloud
}

export class FieldEffects {
  constructor(material){
    this.material=material
    this.cloud=billboards()
    this.solids=new T.Group()
    this.drops=[];this.mines=[];this.vehicles={truck:[],armor:[],damaged:[]}
    this.canisters=grenades.map(()=>[])
    this.traces=tracerMesh()
    this.cloud.add(this.traces)
    this.bursts=new Emitters(budgets.blasts,2.45)
    this.rounds=new Emitters(budgets.traces,tracerLife)
    this.hits=new Emitters(budgets.impacts,.84)
    this.trails=new ShellTrails()
    this.reset()
  }
  reset(){
    this.bursts.reset();this.rounds.reset();this.hits.reset();this.trails.reset()
    this.burns=[]
    this.traces.geometry.instanceCount=0
    this.traces.visible=false
    this.gain=1
    this.camera=null
    for(const part of this.solids.children)part.visible=false
    this.cloud.geometry.instanceCount=0
    this.cloud.visible=this.solids.visible=false
  }
  part(pool,index,geometry){
    if(!pool[index]){
      const shape=pool.length?pool[0].geometry:geometry(this.material.userData?.highAssets)
      if(!pool.length)shape.setAttribute('bindPoint',shape.attributes.position)
      pool[index]=new T.Mesh(shape,this.material)
      this.solids.add(pool[index])
    }
    pool[index].visible=true
    return pool[index]
  }
  puff(x,y,z,r,c,opacity=1){
    const g=this.cloud.geometry
    opacity*=this.gain
    if(g.instanceCount>=capacity||opacity<.01)return
    // Bound particle fill even if a blast or the rocket wake crosses the lens.
    if(this.camera){
      const m=this.camera.matrixWorldInverse.elements
      const d=-(x*m[2]+y*m[6]+z*m[10]+m[14])
      if(d<.21||d>this.camera.far)return
      const k=d/this.camera.projectionMatrix.elements[5]
      r=Math.min(r,k*.72)
      if(Math.abs(x*m[0]+y*m[4]+z*m[8]+m[12])>k*this.camera.aspect+r||
        Math.abs(x*m[1]+y*m[5]+z*m[9]+m[13])>k+r)return
    }
    const i=g.instanceCount++
    g.attributes.centerSize.setXYZW(i,x,y,z,r)
    g.attributes.tone.setXYZW(i,(c>>16)/255,((c>>8)&255)/255,(c&255)/255,opacity)
  }
  launch(e,time,owner){this.trails.launch(e,time,owner)}
  blast(e,time,s=blastScale(e.kind)){
    const {x,y,z,id}=e
    Object.assign(this.bursts.add(time),{x,y,z,s})
    this.trails.advance(e,id,time,true)
  }
  impact({start,end,id,material,normal,solid,tracer},time,local,s=1){
    const prior=this.rounds.get(0,time)
    // A shotgun dispatches one impact per pellet, sharing one visible wake.
    if(s>.5||prior?.time!==time||prior.id!==id)
      Object.assign(this.rounds.add(time),{start,end,local,id,s,tracer})
    if(solid)Object.assign(this.hits.add(time),{start,end,material,normal,s})
  }
  detail({x,y,z},scale){
    if(!this.camera)return 2
    const p=this.camera.position,k=this.camera.projectionMatrix.elements[5]*scale
    const d2=((p.x-x)**2+(p.y-y)**2+(p.z-z)**2)/(k*k)
    return d2<20**2?2:d2<60**2?1:0
  }
  drawThrown(sim){
    const count=grenades.map(()=>0)
    for(const g of sim.thrown){
      const {x,y,z,index,age}=g,spec=grenades[index]
      if(!g.burning){
        const part=this.part(this.canisters[index],count[index]++,()=>canister(index).geometry())
        part.position.set(x,y,z)
        part.rotation.set(g.rest!=null?PI/2:age*11,g.owner+age*4,0)
        this.puff(x,y,z,.13,spec.band,.62)
        continue
      }
      // Keep the lingering hazard visible even at minimum effects intensity.
      const fade=Math.min(1,(spec.duration-age)*3)
      const slot=g.owner*grenades.length+index,r=spec.radius
      const site=this.burns[slot]
      if(!site||site.x!==x||site.y!==y||site.z!==z)this.burns[slot]=fireSpots(sim.world,g,r)
      const detail=this.detail(g,1),{points}=this.burns[slot],stride=detail&&sim.thrown.length<5?1:2
      for(let i=0;i<points.length;i+=stride){
        const {x:u,y:level,z:v}=points[i]
        const flicker=Math.sin(age*11+i*2.74),lift=(age*.67+i*.31)%1
        const h=1.1+.3*flicker,w=r*(.21+.037*flicker)
        if(detail&&stride===1){
          if(!spec.smoke)this.puff(u+.65*lift*lift,level+.72+2*lift,v,w*(1+lift),0x383336,.48*fade*(1-lift))
          this.puff(u+.15*flicker,level+h*.81,v,w*.62,spec.smoke?0xffc369:0xff6d17,.86*fade)
          this.puff(u+.36*lift,level+.4+1.8*lift,v,.056,0xffb43a,fade*(1-lift))
        }
        this.puff(u,level+h*.4,v,w,spec.smoke?0xffb362:0xff5715,.93*fade)
        this.puff(u,level+h*.21,v,w*.64,spec.smoke?0xffffdb:0xffcc5c,fade)
      }
    }
  }
  update(sim,time,camera,gain=1,h=540){
    this.camera=camera
    const g=this.cloud.geometry
    g.instanceCount=0
    for(const part of this.solids.children)part.visible=false
    if(sim.thrown?.length)this.drawThrown(sim)
    for(const shot of sim.shells){
      const {x,y,z,kind}=shot,r=kind==='grenade'?.105:kind==='heavyrocket'?.227:.18
      this.puff(x,y,z,r*2.6,kind==='grenade'?0xffbc32:0xff682c,.69)
      this.puff(x,y,z,r,0xfff7d0)
    }
    let dropped=false
    for(const u of sim.friendlies??[]){
      const d=u.drop
      if(!d)continue
      dropped=true
      let part=this.drops[u.id]
      if(part?.userData.build!==u.primary.key){
        if(part){this.solids.remove(part);part.traverse(m=>m.geometry?.dispose())}
        part=this.drops[u.id]=itemModel(u.primary,this.material,3)
        part.traverse(m=>{if(m.geometry)m.geometry.setAttribute('bindPoint',m.geometry.attributes.position)})
        part.userData.build=u.primary.key
        part.rotation.z=PI/2
        part.scale.setScalar(.78)
        this.solids.add(part)
      }
      part.position.set(d.x,d.y+.075,d.z+.3)
      part.visible=true
    }
    for(const [i,mine] of sim.mines.entries()){
      const part=this.part(this.mines,i,()=>itemModel('mine',this.material).geometry)
      const {x,z,arm}=mine,y=(sim.world?.height??height)(x,z)
      part.rotation.x=-PI/2;part.scale.setScalar(1.35)
      part.position.set(x,y+.064,z)
      this.puff(x,y+.19,z,.066,arm?0xffb049:0x8bffcd,arm?.67+.33*Math.sin(time*16):1)
    }
    this.environment?.draw()
    const lines=this.traces.geometry
    lines.instanceCount=0
    this.gain=gain
    if(gain){
      if(camera)for(let i=0,p;(p=this.rounds.get(i,time));i++)
        projectTracer(this.traces,p,camera,h,time-p.time,gain)
      for(let i=0,p;(p=this.bursts.get(i,time));i++)
        blastCloud(this,p,time-p.time,this.detail(p,2*p.s),sim.wind)
      for(let i=0,p;(p=this.hits.get(i,time));i++)
        impactCloud(this,p,time-p.time,this.detail(p.end,p.s))
      this.trails.draw(this,sim,time)
    }
    this.gain=1
    this.traces.visible=lines.instanceCount>0
    if(this.traces.visible)lines.attributes.path.needsUpdate=lines.attributes.profile.needsUpdate=lines.attributes.tint.needsUpdate=true
    const counts={truck:0,armor:0,damaged:0}
    for(let index=0;index<sim.vehicles.length;index++){
      const {k,x,y,z,r,s,integrity,matrix}=sim.vehicles[index]
      const armored=k==='armor'
      if(integrity===VEHICLES[k].integrity)continue
      const model=integrity?'damaged':k
      const part=this.part(this.vehicles[model],counts[model]++,damageModels[model])
      if(matrix)matrix.decompose(part.position,part.quaternion,part.scale)
      else{
        part.position.set(x,y,z);part.rotation.set(0,-r*PI*.5,0);part.scale.setScalar(s)
      }
      part.updateMatrix()
      // Emit from the tilted bonnet and let the smoke rise vertically.
      const e=part.matrix.elements,h=armored?1.69:1.53
      const u=e[12]+h*e[4]-2.86*e[8],v=e[13]+h*e[5]-2.86*e[9],w=e[14]+h*e[6]-2.86*e[10]
      if(integrity){
        // A damaged carrier smolders. Flame and the taller black plume
        // appear only after the vehicle has been disabled.
        for(let j=0;j<8;j++){
          const phase=(time*.44+j/8)%1
          this.puff(u+s*(phase*.66+.14*Math.sin(j)),v+3.65*s*phase,w,s*(.65+phase),0x383336,.84*(1-phase))
        }
        continue
      }
      if(this.environment?.burning.has(index))continue
      for(let j=0;j<10;j++){
        const phase=(time*.32+j*.1)%1
        const wind=phase*phase*2+.3*Math.sin(j*2.35+phase*4)
        this.puff(u+wind*s,v+s*(.25+6*phase),w+s*.35*Math.sin(j),s*(.86+phase*2.3),0x27262b,.73*(1-phase))
      }
      for(let j=-2;j<=2;j++){
        const h=.7+.27*Math.sin(time*14+j*3.4)
        const fx=u+j*.41*e[0],fy=v+j*.41*e[1],fz=w+j*.41*e[2]
        this.puff(fx,fy+.4*s,fz,h*s,0xff5313,.86)
        this.puff(fx,fy+.06*s,fz,h*.6*s,0xffc64a)
        if(this.material.userData?.highAssets){
          const t=(time*1.413+j*.357+1)%1
          this.puff(fx,fy+s*(.27+h*.54),fz,s*h*.42,0xff9126,.89)
          this.puff(fx,fy+.26*s,fz,s*h*.28,0xffec96)
          this.puff(fx+s*t*t,fy+s*(.62+t*1.74),fz+s*.24*Math.sin(j+t*3),s*.046,0xffad45,1-t)
        }
      }
    }
    this.solids.visible=!!(dropped||counts.truck||counts.armor||counts.damaged||sim.mines.length||sim.thrown?.length)
    this.cloud.visible=g.instanceCount>0||this.traces.visible
    if(this.cloud.visible)g.attributes.centerSize.needsUpdate=g.attributes.tone.needsUpdate=true
  }
}
