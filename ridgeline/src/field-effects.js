import * as T from 'three'
import {height,PI} from './world.js'
import {Batch} from './mesh.js'
import {itemModel} from './weapon-models.js'
import {carrierHull} from './scenery.js'
import {scorchedTruck,scorchedCarrier} from './high/vehicles.js'
import {VEHICLES} from './kits.js'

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

// One depth-tested draw for all smoke, sparks, beacons and projectiles. Both
// renderers consume the same positions, radii, tints and alpha falloff.
const capacity=512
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
    this.mines=[];this.vehicles={truck:[],armor:[],damaged:[]};this.bursts=[]
    this.reset()
  }
  reset(){
    this.bursts.length=0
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
    if(g.instanceCount>=capacity||opacity<=0)return
    const i=g.instanceCount++
    g.attributes.centerSize.setXYZW(i,x,y,z,r)
    g.attributes.tone.setXYZW(i,(c>>16)/255,((c>>8)&255)/255,(c&255)/255,opacity)
  }
  blast({x,y,z,kind},time){
    if(this.bursts.length>=12)this.bursts.shift()
    this.bursts.push({x,y,z,time,s:VEHICLES[kind]?1.5:kind==='mine'?.8:1})
  }
  burst({x,y,z,s},t){
    const flash=1-t*2.75
    for(let i=0;i<8;i++){
      const a=i*2.4
      const d=s*(.12+t*.7)*(1+.25*Math.sin(i))
      const u=x+Math.sin(a)*d,v=y+t*(1.1+i*.24),w=z+Math.cos(a)*d
      this.puff(u,v,w,d*1.86+.4,i%2?0x564d44:0x393735,.63*(1-t*.8))
      if(flash>0)this.puff(u,v,w,d*3+.28,0xff6620,flash)
      if(t<.55)this.puff(x+8*t*Math.sin(a),y+t*(3+i-7*t),z+8*t*Math.cos(a),.12,0xffbc52,1-t*1.8)
    }
    this.puff(x,y+.3,z,(.38+t*5.5)*s,0xfff6c9,flash)
  }
  update(sim,time){
    const g=this.cloud.geometry
    g.instanceCount=0
    for(const part of this.solids.children)part.visible=false
    for(const shot of sim.shells){
      const {x,y,z,kind}=shot,r=kind==='grenade'?.105:kind==='heavyrocket'?.227:.18
      this.puff(x,y,z,r*2.6,kind==='grenade'?0xffbc32:0xff682c,.69)
      this.puff(x,y,z,r,0xfff7d0)
    }
    for(let i=this.bursts.length-1;i>=0;i--){
      const b=this.bursts[i],t=time-b.time
      if(t>=1.25)this.bursts.splice(i,1)
      else this.burst(b,t)
    }
    for(const [i,mine] of sim.mines.entries()){
      const part=this.part(this.mines,i,()=>itemModel('mine',this.material).geometry)
      const {x,z,arm}=mine,y=(sim.world?.height??height)(x,z)
      part.rotation.x=-PI/2;part.scale.setScalar(1.35)
      part.position.set(x,y+.064,z)
      this.puff(x,y+.19,z,.066,arm?0xffb049:0x8bffcd,arm?.67+.33*Math.sin(time*16):1)
    }
    const counts={truck:0,armor:0,damaged:0}
    for(const {k,x,y,z,r,s,integrity,matrix} of sim.vehicles){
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
    this.solids.visible=!!(counts.truck||counts.armor||counts.damaged||sim.mines.length)
    this.cloud.visible=g.instanceCount>0
    if(this.cloud.visible)g.attributes.centerSize.needsUpdate=g.attributes.tone.needsUpdate=true
  }
}
