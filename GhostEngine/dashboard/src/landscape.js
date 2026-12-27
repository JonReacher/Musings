import {random,noise,hash,TAU,scale,unit,cross,sub,add,dot,clamp,lerp,blend,rgb} from './math.js'
import {Mesh,pack,lighting} from './geometry.js'
import {landmark,animate} from './structures.js'

export const scenes=[
  {id:'lookout',title:'Alpine Lookout',seed:159,light:'dusk'},
  {id:'wind',title:'Windward Pass',seed:453,light:'day'},
  {id:'signal',title:'Signal Peak',seed:903,light:'night'}
]
const polar=(r,y,a)=>[r*Math.sin(a),y,-r*Math.cos(a)]
const ridges=[[-1,.22],[-.84,.13],[-.68,.25],[-.59,.18],[-.51,.137],[-.39,.057],[-.32,.046],[-.22,.102],[-.165,.129],[-.112,.184],[-.056,.143],[.028,.27],[.061,.23],[.095,.194],[.161,.153],[.21,.178],[.26,.119],[.37,.135],[.55,.22],[.64,.15],[.81,.24],[1,.09]]
function peak(a){
  for(let i=1;i<ridges.length;i++){
    const [x,y]=ridges[i], [x0,y0]=ridges[i-1]
    if(a<=x&&a>=x0)return lerp(y0,y,(a-x0)/(x-x0))
  }
  return .038+.185*noise(12*Math.cos(a),12*Math.sin(a))+.03*Math.sin(a*11)
}

// Build connected polygon bands down the mountainsides. The height field
// varies with azimuth and the distance from the crest, including at the seam.
function mountains(mesh,count,seed) {
  const {night,time,haze,fogK}=mesh.l
  const tint=night?0x1a234b:time==='day'?0x4c6982:time==='dawn'?0x716585:0x693354
  const lit=rgb(night?0x566494:time==='day'?0xecc292:time==='dawn'?0xffc39d:0xff9852)
  const frost=rgb(night?0x939bc9:time==='day'?0xfff9e6:time==='dawn'?0xffedd5:0xffc173)
  const sun=unit([-.95,.27,-.13])
  let prev
  for(let row=0;row<=8;row++) {
    const band=[], t=row/8
    for(let j=0;j<count;j++){
      const a=j*TAU/count-Math.PI, x=Math.sin(a),z=Math.cos(a)
      const n=noise(x*40+seed,z*40)
      const crag=noise(x*122,z*122+seed)
      const u=a+(n-.5)*.018+(hash(j,row)-.5)*.018*t
      const high=peak(a)+.055*(n-.56)+.031*(crag-.46)
      const y=23+(332*high)*(1-t*.72)-t*87+(hash(j+91,row)-.5)*(5+t*9)
      const r=312+55*(n-.55)+26*(crag-.5)-t*134+(hash(j-63,row)-.5)*14
      band.push(polar(r,Math.max(0,y),u))
    }
    if(prev){
      for(let j=0;j<count;j++){
        const k=(j+1)%count
        for(const [a,b,c] of [[prev[j],prev[k],band[j]],[band[k],band[j],prev[k]]]){
          let normal=unit(cross(sub(b,a),sub(c,a)))
          if(normal[1]<0)normal=scale(normal,-1)
          const h=(a[1]+b[1]+c[1])/3
          const light=clamp(dot(sun,normal)*1.07+.06)
          const snow=h+normal[1]*23+hash(j,row)*10>77
          const base=snow?blend(rgb(tint),frost,.23):rgb(tint)
          const color=blend(base,snow?frost:lit,light*(snow?.97:.85))
          const glow=clamp(1-Math.abs(j*TAU/count-Math.PI+.345)/.42)**2
          const warm=blend(color,lit,glow*(time==='dusk'?.56:time==='dawn'?.34:0))
          const mist=clamp((78-h)*.009+fogK*14,.04,.75)
          mesh.tri(a,b,c,pack(blend(warm,haze,mist)))
        }
      }
    }
    prev=band
  }
}

function forestRidges(m,seed,amount,detail) {
  const {haze,night,time,fogK}=m.l
  const shade=rgb(night?0x08152f:time==='day'?0x10394a:time==='dawn'?0x1a334c:0x241744)
  const count=detail?320:200
  for(let layer=0;layer<4;layer++){
    const ridge=[],shore=[]
    const dist=171-layer*37
    // Stagger the promontories so the lake winds into the far valley.
    for(let i=0;i<count;i++){
      const u=i/count*TAU-Math.PI, x=Math.sin(u),z=Math.cos(u)
      const v=noise(x*5+layer*25,z*5+seed)
      const crag=noise(x*21,z*21+seed+layer*19)
      const valley=-.45+.12*layer+.21*(layer%2)
      let height=(.41+v)*(.7+crag*.36)*[35,24,16,11][layer]
      const channel=clamp(Math.abs(u-valley)*1.7)
      height=Math.max(.86,height*(.48+.55*channel)-layer*1.4)
      const distance=dist+(v-.5)*21
      ridge.push(polar(distance,height,u))
      shore.push(polar(distance-13-15*v,0,u))
    }
    for(let i=0;i<count;i++){
      const j=(i+1)%count
      const a=ridge[i],b=ridge[j],c=shore[j],d=shore[i]
      const fog=clamp((1-Math.exp(-fogK*(dist-36)))*.79+.028,0,.79)
      const base=blend(shade,haze,fog)
      const az=i*TAU/count-Math.PI
      const glow=clamp(1-Math.abs(az+.345)/.53)**2
      const tint=blend(base,rgb(time==='dusk'?0xffac58:0xffd6a2),
        glow*(night?0:time==='day'?.09:.48)*(1-layer/4))
      const top=pack(tint)
      // A few soft bands of haze follow the shore, without vertical seams.
      let left=a, right=b
      for(let band=1;band<=4;band++){
        const l=blend(a,d,band/4), r=blend(b,c,band/4)
        m.quad(left,right,r,l,pack(blend(tint,haze,band*.024)))
        left=l;right=r
      }
      // Broken, dark reflections under the waterline.
      const reflection=pack(blend(base,rgb(m.l.time==='day'?0x6cabc3:night?0x2c3f65:0xe98865),.22))
      m.quad(c,d,[d[0],-Math.max(a[1],0)*.48,d[2]],[c[0],-Math.max(b[1],0)*.48,c[2]],reflection)
      if(a[1]<0||b[1]<0)continue
      const rand=random(seed+8+i*391+layer*905)
      const n=Math.round((layer<2?6:5)*amount*(detail?1:.54))
      for(let k=0;k<n;k++){
        const t=rand(),h=(.52+rand()**3*3.6)*(layer===0?.88:1)
        const p=blend(a,b,t)
        const w=scale(sub(b,a),h*.18/(Math.hypot(...sub(b,a))||1))
        p[1]-=.23
        m.tri(sub(p,w),add(p,w),[p[0],p[1]+h,p[2]],top)
      }
    }
  }
}

function pine(m,x,y,z,h,rand,far=false) {
  const angle=rand()*TAU, tint=rand()
  const dark=tint<.4?0x10212a:0x14252b, mid=tint<.35?0x1c3d37:0x2a4037
  const levels=far?5:m.l.pineLevels, sides=far?4:m.l.pineSides
  const fog=clamp(Math.hypot(x,z-48)-42,0,100)
  if(far)m.tri([x-.024*h,y,z],[x+.024*h,y,z],[x,y+h*.98,z],m.l.paint(0x2c1d23,0,fog))
  else m.pole([x,y-.25,z],[x,y+h*.9,z],h*.021,.032,0x523426,5)
  for(let l=0;l<levels;l++){
    const u=l/(levels-1), radius=h*(.21-.142*u)*(.78+rand()*.28)
    const tip=[x,y+h*(.58+u*.42),z],rim=[]
    for(let j=0;j<sides;j++){
      const a=j*TAU/sides+angle+l*.75
      const r=radius*(.65+rand()*.5)
      rim.push([x+r*Math.cos(a), y+h*(.1+u*.64+rand()*.061),z+r*Math.sin(a)])
    }
    for(let j=0;j<sides;j++){
      const a=rim[j],b=rim[(j+1)%sides]
      const n=unit(cross(sub(b,a),sub(tip,a)))
      const k=clamp(-dot(n,m.l.light)-.24)
      m.tri(tip,a,b,m.l.paint(j%3===1?dark:mid,k*(.5+rand()*.34),fog))
      if(!far&&l<m.l.branchLevels){
        const p=blend(a,b,.54)
        p[1]+=radius*(.1+rand()*.38)
        const q=[x+(p[0]-x)*1.3,p[1]-radius*.55,z+(p[2]-z)*1.3]
        m.tri(blend(p,tip,.55),a,q,m.l.paint(mid,.5*k,fog))
        m.tri(blend(p,tip,.55),b,q,m.l.paint(dark,.75*k,fog))
      }
    }
  }
}
function rock(m,x,y,z,size,rand) {
  const r=size, n=5, base=[], top=[]
  for(let k=0;k<n;k++){
    const a=k*TAU/n+.45
    const w=r*(.69+rand()*.49)
    base.push([x+w*Math.cos(a),y-r*.46,z+w*Math.sin(a)])
    top.push([x+w*(.68+rand()*.23)*Math.cos(a),y+r*(.24+rand()*.36),z+w*.74*Math.sin(a)])
  }
  for(let i=0;i<n;i++){
    const j=(i+1)%n
    m.face(base[i],base[j],top[j],0x504041)
    m.face(base[i],top[j],top[i],0x42363b)
    m.face(top[i],top[j],[x,y+r*.65,z],0x9d7761)
  }
}

function island(m,seed,amount,detail) {
  const rand=random(seed),xc=12,zc=0
  const count=34, rings=[], points=[]
  const stone=[0x574650,0x70524a,0x58434a,0x443543,0x664b42]
  for(const [r,y,rough] of [[.1,10,.01],[4,10,.07],[6.5,9.87,.27],[9,9.2,1.1],[10.8,8.7,1.8],[12.5,7.1,1.7],[12.7,1.8,2.8],[16,-.1,.63]]){
    const ring=[]
    for(let j=0;j<count;j++){
      const a=(j+.41*(rings.length%2))/count*TAU, d=r*(1+(Math.sin(4*a)+.7*Math.cos(9*a))*.064+rand()*.085)
      const x=xc+d*Math.cos(a), z=zc+d*Math.sin(a)*1.32
      const h=y+rough*(rand()-.45)+Math.min(0,(x-5)*.52)+Math.max(z-4,0)*.11
      ring.push([x,r===16?-2:h,z])
      if(r===9||r===12.5)points.push([x,h,z])
    }
    if(rings.length) {
      const prev=rings.at(-1)
      for(let j=0;j<count;j++){
        const k=(j+1)%count
        const c=()=>r>12.5?stone[Math.floor(rand()*5)]:[0x946231,0x79542c,0x8b6636,0xa47338][Math.floor(rand()*4)]
        m.face(ring[j],prev[j],prev[k],c())
        m.face(ring[k],ring[j],prev[k],c())
      }
    }
    rings.push(ring)
  }
  for(let j=0;j<count;j++)m.face(rings[0][j],rings[0][(j+1)%count],[xc,10,zc],0x976333)
  for(const [i,[x,y,z]] of points.entries()){
    const rand=random(seed+i*19483)
    const track=x>10&&x<15&&z>4
    if(rand()<.54&&!track)rock(m,x,y-.36,z,rand()*1.5+.43,rand)
    if(rand()<.28*amount&&x>16&&!track)pine(m,x,y-.67,z,4+rand()*9,rand)
    else if(x<6&&rand()<.14*amount&&z>0)pine(m,x,y-.52,z,3.4+rand()*6.8,rand)
  }
  for(let j=0;j<110*amount;j++){
    const rand=random(seed+j*8761)
    const a=rand()*TAU,r=5+rand()*4,x=xc+r*Math.cos(a),z=zc+r*Math.sin(a)
    if(x>10&&x<14&&z>0)continue
    for(let i=0;i<6;i++) {
      const u=x+rand()*.44,v=z+rand()*.38
      const y=9.54-Math.max(r-6,0)*.21
      m.tri([u-.11,y,v],[u+.14,y,v],[u+rand()*.3,y+.32+rand()*.88,v],m.l.paint(0xbf8329,rand()))
    }
  }
  // A lower rocky shoreline and stands of pines frame the near plane.
  for(let side of [-1,1]){
    const left=side===-1
    for(let i=0;i<30;i++){
      const rand=random(seed+i*1721+side*71)
      const x=side*(10+rand()*28),z=19+rand()*10,y=left?3.9:5.8
      rock(m,x,y-2,z,3+rand()*4,rand)
      if(i<amount*24)pine(m,x,y,z,3+rand()*Math.min(14,(Math.abs(x)-9)*.9),rand, !detail)
    }
    for(let i=0;i<32;i++){
      const rand=random(seed+i*991+side*353)
      const x=side*(20+rand()*15),z=-17+rand()*34,y=rand()*3.2
      rock(m,x,y-1,z,2+rand()*4,rand)
      if(i<30*amount)pine(m,x,y,z,5+rand()*13,rand,rand()>.36||!detail)
    }
  }
  if(amount>.08){
    pine(m,-20,3,20,22,rand)
    pine(m,-16.5,3,21.5,13,rand)
    pine(m,24,5,17,24,rand)
  }
}

export function makeScene(options) {
  const {scene,time,fog,trees,quality}=options
  const {seed}=scenes.find(s=>s.id===scene)
  const light=lighting(time,fog), mesh=new Mesh(light), moving=new Mesh(light)
  // Profile changes exercise different amounts of geometry even on
  // screens that are already below the engine's pixel limit.
  const [resolution,levels,sides,branches]={
    low:[224,5,5,0],medium:[288,6,6,3],native:[384,7,8,7],
    high:[448,8,9,8],enhanced:[576,9,10,9]
  }[quality]
  Object.assign(light,{pineLevels:levels,pineSides:sides,branchLevels:branches})
  mountains(mesh,resolution,seed)
  forestRidges(mesh,seed,trees/70,quality!=='low')
  island(mesh,seed*3,trees/70,quality!=='low')
  landmark(mesh,scene)
  return {mesh,moving,update(t){moving.reset();animate(moving,scene,t)}}
}
