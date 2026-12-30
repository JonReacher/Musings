import {rng} from '../../ridgeline/src/world.js'

// Small seeded illustrations keep browsing independent of the 3D renderer.
export function effectArt(canvas,id){
  canvas.width=320;canvas.height=180
  const c=canvas.getContext('2d'),[family,k]=id.split('.')
  const r=rng([...id].reduce((s,ch)=>s*31+ch.charCodeAt(0)>>>0,0))
  c.scale(2,2)
  function line(x,y,u,v,color,width=1){
    c.strokeStyle=color;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()
  }
  function glow(x,y,size,core,mid){
    const g=c.createRadialGradient(x,y,0,x,y,size)
    g.addColorStop(0,core);g.addColorStop(.45,mid);g.addColorStop(1,'transparent')
    c.fillStyle=g;c.fillRect(x-size,y-size,size*2,size*2)
  }
  const sky=c.createLinearGradient(0,0,0,90)
  sky.addColorStop(0,'#11252f');sky.addColorStop(.72,'#766f63');sky.addColorStop(1,'#1d282a')
  c.fillStyle=sky;c.fillRect(0,0,160,90)
  if(family==='audio'){
    c.fillStyle='#0e2326';c.fillRect(0,0,160,90)
    glow(82,45,94,'#214948','#193739')
    for(let i=0;i<160;i+=10)line(i,0,i,90,'#88eac217',.6)
    for(let i=5;i<90;i+=10)line(0,i,160,i,'#88eac217',.6)
    const pace=2+r()*12
    for(let x=6;x<156;x+=2){
      const h=(.2+.8*r())*(.2+Math.abs(Math.sin(x/pace)))*Math.sin((x-6)/150*Math.PI)*30
      line(x,45-h,x,45+h,'#8be5cc',1.1)
    }
    line(3,45,157,45,'#bdfbe7',.6)
    return
  }
  for(let i=0;i<2;i++)for(let x=-4;x<160;){
    const h=5+r()*(i?28:20),w=6+r()*22
    c.fillStyle=i?'#172426':'#374342';c.fillRect(x,65+i*6-h,w,h+26)
    c.fillRect(x+w*.6,62+i*6-h,2,4)
    for(let j=x+2;j<x+w-3;j+=5)for(let y=68+i*6-h;y<65;y+=6){
      c.fillStyle=r()<(k==='power'?.38:.08)?'#f9bb69':'#132125';c.fillRect(j,y,2,3)
    }
    x+=w+1
  }
  c.fillStyle='#0d171a';c.fillRect(0,73,160,17)
  if(k==='round'){
    for(let i=0;i<4;i++){
      const x=43+r()*110,y=12+40*r()
      line(x-64,y+24,x,y,'#fe6728',2)
      line(x-39,y+15,x,y,'#ffe6ae')
    }
    return
  }
  const cold=['sparks','glass','power','flare'].includes(k),fire=['wreck','structure'].includes(k)
  const y=k==='flare'?19:k==='glass'||k==='power'?37:k==='structure'?50:64
  if(k==='power'){
    line(89,80,89,23,'#061518',3);line(89,23,68,23,'#061518',3)
    line(68,23,68,28,'#061518',2)
  }
  if(['dust','smoke'].includes(k)||fire){
    for(let j=0;j<72;j++){
      const t=1-j/72,x=80+(k==='dust'?(r()-.5)*104:t*27+(r()-.5)*40)
      glow(x,y-t*(k==='dust'?12:44),10+17*r(),k==='dust'?'#dfaf79':fire?'#353a40':'#b9bdb8','#83808090')
    }
    if(!fire)return
  }
  if(k==='wreck'){
    c.fillStyle='#0a1113';c.fillRect(42,57,73,14);c.fillRect(56,48,39,10)
    for(const x of [55,99]){c.beginPath();c.arc(x,70,8,0,7);c.fill()}
  }
  c.globalCompositeOperation='lighter'
  for(let i=0;i<(fire?19:1);i++){
    const size=fire?4+r()*11:k==='secondary'?25:43
    glow(80+(fire?(r()-.5)*37:0),y-(fire?r()*22:0),size,cold?'#ebfcff':'#fff3ae',cold?'#569cfd77':'#fd590eb0')
  }
  for(let i=0;i<58;i++){
    const a=r()*Math.PI*2,d=r()*54,l=d*r()*(k==='muzzle'?1:.36)
    const dx=Math.cos(a),dy=Math.sin(a)
    line(80+dx*d,y+dy*d,80+dx*(d-l),y+dy*(d-l),cold?'#96ddff':'#ff9342',k==='glass'?r()*3:r()*.9)
  }
}
