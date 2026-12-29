import {makeTexture,tint} from '../mesh.js'
import {rng,TAU,PI} from '../world.js'

let fir
// Build the crown once at load. Cache small sprays of needles and use
// them to dress the boughs from back to front. Their footprint stays
// within the two crossed, tapered pine cards and the 1024² software map.
function spray(tone,r){
  const c=document.createElement('canvas')
  c.width=112;c.height=184
  const g=c.getContext('2d',{willReadFrequently:true})
  const color=v=>'rgb('+tone.map(k=>Math.min(255,Math.round(k*v))).join(',')+')'
  const line=(a,b,u,v,width,col)=>{
    g.strokeStyle=col;g.lineWidth=width
    g.beginPath();g.moveTo(a,b);g.lineTo(u,v);g.stroke()
  }
  for(let i=0;i<9;i++){
    const y=i*18,x=54+9*Math.sin(i*.38)
    line(x,y,54+9*Math.sin((i+1)*.38),y+18,5-i*.38,i<2?'#4c3924':color(.58))
  }
  for(let i=0;i<34;i++){
    const side=i%2?1:-1,t=i/34,x=54+9*Math.sin(t*3.46),y=5+t*146
    const dx=side*(42-27*t)*(.47+r()*.7),dy=(51-29*t)*(.62+r()*.64)
    const light=(side===1?1.28:.96)*(.5+r()*.77)
    line(x,y,x+dx,y+dy,4,color(light*.73))
    // Gapped pairs of short needles. Group into a twig of changing
    // thickness so that the silhouette holds up in the smaller mips.
    for(let j=0;j<17;j++){
      const k=j/17,sign=j%2?side:-side
      const a=x+dx*k,b=y+dy*k-4*Math.sin(k*PI)
      const size=1-.54*k
      const u=a+size*(sign*(5+r()*8)+side*6),v=b+size*(9+r()*12)
      line(a,b,u,v,2.7+size,color(light*(.58+r()*.55+.36*k)))
    }
    if(i%3===1)line(x+dx*.83,y+dy*.79,x+dx+side*3,y+dy+5,2.4,color(1.82))
  }
  return c
}

export function firCrown(){
  if(fir)return fir
  const r=rng(27941)
  const sprays=[[18,34,27],[28,47,36],[39,58,40],[57,77,44],
    [85,103,49],[112,126,55],[153,157,75],[195,185,105]].map(c=>spray(c,r))
  fir=makeTexture(1024,1792,c=>{
    c.fillStyle='#503d2b'
    c.beginPath();c.moveTo(512,7);c.lineTo(534,1420);c.lineTo(490,1420);c.fill()
    // The light comes through the right-hand edge of the foliage.
    // Limbs sag under their own weight, turning up at the outer tips.
    for(let level=0;level<19;level++){
      const y=1320-level*69,t=1-level/19
      const width=(.91+.132*Math.sin(t*3.22))*(26+403*t**.84)
      for(let j=0;j<6;j++){
        const sign=(level+j)%2?1:-1
        const length=width*(.69+r()*.39)*(j<2?.63:j<4?1:.31+r()*.36)
        const y0=y+(r()-.5)*73,drop=(.1+r()*.35)*length-13
        const x0=512+(r()-.5)*17
        const count=Math.ceil(length/14)
        const light=(sign>0?2:0)+(j<2?0:j<4?2:1)
        c.beginPath();c.moveTo(x0,y0);c.strokeStyle='#423121';c.lineWidth=2+5*t
        c.quadraticCurveTo(x0+sign*length*.5,y0+drop*1.44,x0+sign*length,y0+drop*.58);c.stroke()
        for(let k=0;k<=count;k++){
          const p=k/count,x=x0+sign*length*p,v=y0+drop*(2.88*p-2.3*p*p)
          const size=(.38+r()*.74)*(.21+.75*t**.64)*(1.025-.51*p)
          const angle=sign*(.02+.76*p*p+r()*.34)
          c.save();c.translate(x,v);c.rotate(-angle)
          c.drawImage(sprays[r()<.61?0:1],-51*size,-9*size,91*size,192*size)
          c.rotate((r()-.47)*.68)
          const tone=light+Math.floor(r()*1.64)
          c.drawImage(sprays[tone],-32*size,-18*size,67*size,(103+57*r())*size)
          c.rotate(-sign*(.54+r()*.72))
          const edge=light+Math.floor(p*1.55+r()*1.89)
          c.drawImage(sprays[edge],-17*size,-21*size,38*size,(44+32*r())*size)
          c.restore()
        }
      }
    }
    for(let i=0;i<30;i++){
      c.save();c.translate(512,i*4+3);c.rotate((i%2?1:-1)*(1.31+i*.015))
      c.drawImage(sprays[2+i%5],-11,0,21,12+1.6*i);c.restore()
    }
  },false,{willReadFrequently:true})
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

export function leaf(c,x,y,a,length,lum,tone,berry,regional){
  c.save();c.translate(x,y);c.rotate(a)
  c.fillStyle=regional?'#'+tint(regional,.39+lum/90).toString(16).padStart(6,'0'):'hsl('+tone+' 36% '+(lum-4)+'%)'
  c.beginPath();c.moveTo(0,-length);c.quadraticCurveTo(-length*.96,-.21*length,0,length);c.fill()
  c.fillStyle=regional?'#'+tint(regional,.73+lum/90).toString(16).padStart(6,'0'):'hsl('+(tone+5)+' 40% '+(lum+9)+'%)'
  c.beginPath();c.moveTo(0,-length);c.quadraticCurveTo(length*.93,-.15*length,0,length);c.fill()
  if(berry)for(let j=0;j<3;j++){
    const x=(j-1)*4,y=j%2*5
    c.beginPath();c.arc(x,y,3.6,0,TAU);c.fillStyle='#b94424';c.fill()
    c.fillStyle='#ffb966';c.fillRect(x-2,y-2,2,2)
  }
  c.restore()
}
