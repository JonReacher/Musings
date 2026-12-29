import {makeTexture} from './mesh.js'
import {PI,TAU,rng} from './world.js'
import {wildflowers,leaf} from './high/botany.js'

// Seeded silhouette cards. Two distinct groups on one sheet, a dense dark
// root mat, arching blades, and a much sparser crown of warm seed heads.
export function tufts(high=false){
  return makeTexture(512,256,(c,w,h)=>{
    const r=rng(741)
    for(let col=0;col<2;col++){
      c.save();c.translate(col*256,0)
      for(let j=0;j<183;j++){
        const x=11+232*r(),y=h+2-r()*28,lean=(x-128)*.31+(r()-.5)*74
        const full=Math.pow(Math.sin(x/256*PI),.8)
        const head=j%13===0
        const size=(head?155+r()*70:24+r()*(col?118:155))*full+14
        const dx=Math.max(3,Math.min(253,x+lean)),dy=Math.max(9,y-size),m=r(),b=.82+r()*1.67
        const g=c.createLinearGradient(0,254,0,dy)
        g.addColorStop(0,'#485530')
        g.addColorStop(.54,col?(m>.63?'#7b8045':'#5d6d39'):(m>.69?'#aa914a':'#73783e'))
        g.addColorStop(1,head?'#c4ac6d':(col?'#a6ad68':m>.48?'#c9aa5d':'#a2a154'))
        c.fillStyle=g;c.beginPath();c.moveTo(x-b,y)
        c.quadraticCurveTo(x+lean*.13-b,dy+size*.28,dx,dy)
        c.quadraticCurveTo(x+lean*.13+b*.84,dy+size*.36,x+b,y);c.fill()
        if(head){
          c.fillStyle=col?'#ebdca4':'#d2bd80'
          for(let k=0;k<4;k++){
            c.beginPath();c.ellipse(dx-k*(dx-x)*.033,dy+6*k,1.7,6,(k%2?.47:-.45)+lean*.016,0,TAU);c.fill()
          }
        }
      }
      if(high)wildflowers(c,col)
      c.restore()
    }
  })
}

// Alpine scrub has low branching fans unlike the upright pine canopy.
// Leaf pairs are drawn back to front with darker inner branches.
export function scrubMap(high=false){
  return makeTexture(512,512,c=>{
    const r=rng(1541)
    for(let layer=0;layer<4;layer++){
      for(let j=0;j<21;j++){
        const f=(r()-.5)*2
        const endX=258+f*211,endY=73+layer*34+121*f*f+r()*107
        const x0=251+f*102,y0=548,midX=x0+(endX-x0)*.26,midY=(y0+endY)*.5
        c.lineCap='round';c.lineWidth=5.1-layer*.41;c.strokeStyle='#4b3e29'
        c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(midX,midY,endX,endY);c.stroke()
        for(let z=0;z<9;z++){
          const t=.31+z*.083,sign=(z%2?1:-1)
          const x=x0*((1-t)**2)+2*midX*t*(1-t)+endX*t*t,y=y0+t*(endY-y0)
          const u=Math.max(15,Math.min(495,x+sign*(14+r()*48))),v=y-18-r()*39
          c.strokeStyle='#4e522a';c.lineWidth=2;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()
          for(let k=0;k<6;k++){
            const p=k*.173,x2=x+(u-x)*p,y2=y+(v-y)*p
            const a=(k%2?1:-1)*.81+.32*sign+(.5-r())*.67
            const l=5+r()*10
            const u2=x2+Math.sin(a)*l*.8,v2=y2-Math.cos(a)*l*.69
            const lum=Math.floor(19+r()*15+14*(1-y2/510)+4*(layer===0?1:-1))
            const tone=Math.floor(62+r()*28)
            if(high)leaf(c,u2,v2,a,l,lum,tone+9,k===5&&z%3===0&&j%3===0)
            else{
              c.beginPath();c.ellipse(u2,v2,l*.45,l,a,0,TAU)
              c.fillStyle='hsl('+tone+' 32% '+lum+'%)';c.fill()
            }
          }
        }
      }
    }
  })
}

// Each WebGL grass card needs one distance decision for all four corners.
// Pack the root XZ, height and original vertex light in eight bytes. Position
// and UV arrays remain unchanged for software rendering. Use 1/32 m roots
// on the widest map. Heights and light are both in [0,2).
export function tuftData(positions,lights,precision=256){
  const data=new Int16Array(lights.length*4)
  for(let i=0;i<lights.length;i+=4){
    const p=i*3
    const x=Math.round((positions[p]+positions[p+3])*precision/2)
    const z=Math.round((positions[p+2]+positions[p+5])*precision/2)
    const h=Math.round((positions[p+7]-positions[p+4])*16384)
    for(let j=i;j<i+4;j++){
      data[4*j]=x;data[4*j+1]=z;data[4*j+2]=h;data[4*j+3]=Math.round(lights[j]*16384)
    }
  }
  return data
}
