import {makeTexture} from '../mesh.js'
import {rng,TAU,PI} from '../world.js'

let fir
// Build a single naturalistic crown at load. The two tapering, crossed
// planes, their depth order and the size of the software cache stay fixed.
export function firCrown(){
  if(fir)return fir
  const r=rng(27941)
  const sprays=['#122927','#203c36','#31523f','#486341','#667a45','#859452','#a7ac63'].map((color,i)=>{
    const sprig=document.createElement('canvas')
    sprig.width=104;sprig.height=162
    const c=sprig.getContext('2d')
    c.strokeStyle=color;c.fillStyle=color
    c.lineWidth=3.5
    c.beginPath();c.moveTo(42,4);c.quadraticCurveTo(67,56,44,151);c.stroke()
    for(let j=0;j<39;j++){
      const t=j/39,length=(1.12-t*.61)*(.4+r()*.71),sign=j%2?1:-1
      const y=11+t*130,x=43+11*Math.sin(t*PI)
      const a=x+sign*(10+32*length),b=Math.min(161,y+17+32*length)
      c.beginPath();c.moveTo(x,y-7)
      c.quadraticCurveTo(a,y+8,a,b)
      c.quadraticCurveTo(a-sign*5,y+12,x,y+9)
      c.fill()
      if(j%5===0&&i>2){
        c.fillStyle='#d4c88366'
        c.beginPath();c.moveTo(a,b);c.lineTo(a-sign*5,b-15);c.lineTo(a,b-8);c.fill()
        c.fillStyle=color
      }
    }
    return sprig
  })
  fir=makeTexture(1024,1792,c=>{
    c.fillStyle='#493627'
    c.beginPath();c.moveTo(512,12);c.lineTo(530,1325);c.lineTo(493,1325);c.fill()
    // Recessed limbs first, then the long lateral boughs and short tips
    // facing the viewer. Sidelight picks out the upper edge of each spray.
    for(let level=0;level<23;level++){
      const y=1347-level*56,t=1-level/23
      const width=(.758+.242*Math.sin(t*3.51))*(51+367*t**.8)
      for(let j=0;j<6;j++){
        const sign=(level+j)%2?1:-1
        const length=width*(.699+r()*.401)*(j<2?.62:j<4?1:.38+r()*.28)
        const y0=y+(r()-.5)*89,drop=Math.min(151,18+length*.32)*(j>3?1.35:1)
        const x0=512+(r()-.5)*14
        const count=Math.ceil(length/12)
        const light=(sign<0?1:0)+(j<2?0:j<4?1:2)
        c.beginPath();c.moveTo(x0,y0);c.strokeStyle='#413524';c.lineWidth=2+4*t
        c.quadraticCurveTo(x0+sign*length*.66,y0+drop*1.3,x0+sign*length,y0+drop*.73);c.stroke()
        for(let k=0;k<=count;k++){
          const p=k/count,x=x0+sign*length*p,v=y0+drop*(2.6*p-1.87*p*p)
          const size=(.365+r()*.644)*(.3+.64*t**.65)*(1.021-.52*p)
          const angle=sign*(.08+.46*p+r()*.688)
          c.save();c.translate(x,v);c.rotate(-angle)
          c.drawImage(sprays[(r()*2)|0],-35*size,-15*size,73*size,184*size)
          c.rotate(angle*.52)
          c.drawImage(sprays[light+Math.floor(r()*2)],-27*size,-29*size,60*size,152*size)
          c.rotate(-angle*.86)
          const edge=light+Math.floor(p*1.61+r()*1.48)
          c.drawImage(sprays[edge],-11*size,-31*size,29*size,76*size)
          c.restore()
        }
      }
    }
    for(let i=0;i<21;i++){
      c.save();c.translate(512,i*6+4);c.rotate((i%2?1:-1)*(1.11+i*.03))
      c.drawImage(sprays[3+i%3],-12,0,23,13+1.8*i);c.restore()
    }
  })
  fir.name='Subalpine fir'
  fir.flipY=true
  return fir
}

// Bent stems, clusters of small petals and split leaf margins give the
// existing grass cards highlights without introducing another grass pass.
export function wildflowers(c,group){
  const r=rng(716+group)
  for(let j=0;j<11;j++){
    const x=34+185*r(),y=group?61+r()*126:93+r()*107,dx=(x-128)*.24
    c.beginPath();c.moveTo(x-dx,261);c.quadraticCurveTo(x-dx,y+27,x,y)
    c.lineWidth=2.8;c.strokeStyle=group?'#738643':'#93843e';c.stroke()
    for(let i=0;i<4;i++){
      c.beginPath();c.ellipse(x-dx*.46+(i%2?1:-1)*7,y+15+i*13,4,13,
        i%2?.76:-.76,0,TAU)
      c.fillStyle=i%2?'#9b9f52':'#686e37';c.fill()
    }
    if(j%3!==1)continue
    for(let i=0;i<5;i++){
      const a=i*TAU/5
      c.beginPath();c.ellipse(x+4*Math.sin(a),y-4*Math.cos(a),2.9,4.65,a,0,TAU)
      c.fillStyle=group?'#faf0db':'#efae43';c.fill()
    }
    c.fillStyle=group?'#e5a237':'#af5626';c.fillRect(x-2,y-2,5,5)
  }
}

export function leaf(c,x,y,a,length,lum,tone,berry){
  c.save();c.translate(x,y);c.rotate(a)
  c.fillStyle='hsl('+tone+' 36% '+(lum-4)+'%)'
  c.beginPath();c.moveTo(0,-length);c.quadraticCurveTo(-length*.96,-.21*length,0,length);c.fill()
  c.fillStyle='hsl('+(tone+5)+' 40% '+(lum+9)+'%)'
  c.beginPath();c.moveTo(0,-length);c.quadraticCurveTo(length*.93,-.15*length,0,length);c.fill()
  if(berry)for(let j=0;j<3;j++){
    const x=(j-1)*4,y=j%2*5
    c.beginPath();c.arc(x,y,3.6,0,TAU);c.fillStyle='#b94424';c.fill()
    c.fillStyle='#ffb966';c.fillRect(x-2,y-2,2,2)
  }
  c.restore()
}
