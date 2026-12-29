// Small panels read as shapes at a distance, with print, grain and
// weathering visible at a doorway or through an optic. All dimensions
// here are on the same 256-unit drawing grid as the larger paintings.
import {art} from './paint.js'
import {rng,TAU} from '../world.js'

export function regionalArt(c,{cell,rect,vertical,frame,radial,ring,disc,line,text,stud}){
  const r=rng(429)
  const cream='#f4e4b9',ink='#283439',iron='#2e2926'
  function wear(n,color){
    for(let i=0;i<n;i++){
      const x=r()*256,y=r()*256
      rect(x,y,r()*8+.9,.5+4*r(),color)
    }
  }
  cell(art.brick,vertical('#685b50','#92816c','#615147'))
  const clay=['#895039','#98543c','#824635','#af6343','#ac7151','#974733']
  for(let row=0;row<7;row++)for(let i=0;i<4;i++){
    const x=(i-(row%2)*.5)*85,y=row*38
    rect(x,y,82,35,'#57372e')
    rect(x+1,y+1,80,30,clay[Math.floor(r()*6)])
    line(2.5,'#fac89989',x+3,y+2,x+78,y+2)
    for(let j=0;j<5;j++)rect(x+r()*64,y+2+r()*23,4+r()*10,2,j%2?'#2b221e55':'#dcbe9355')
  }
  wear(72,'#55372685')
  line(4,'#432c23',141,0,130,22,154,45,131,76,99,90,101,122,77,158)
  line(2,'#432c23',131,76,155,105,142,126)

  cell(art.transom,vertical('#222c33','#4c6570','#b4c2bb','#566970','#362f2c'))
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){
    const x=i*85,y=j*85
    rect(x,y,84,84,(j+i)%3?'#eefaf512':'#2724235d')
    line(11,'#f1fcf649',x+4,y+63,x+59,y+9)
    line(3,'#f1fcf649',x+25,y+65,x+75,y+15)
    frame(x+3,y+3,80,80,7,'#322e27')
    line(2,'#bfba9c',x+4,y+78,x+80,y+78)
  }
  line(4,'#231e17b9',174,151,202,133,214,102,228,112,247,94)
  line(2,'#f9f3d999',232,167,217,157,202,134,185,123)
  wear(200,'#b5986966')

  cell(art.poster,vertical('#d9bf8f','#fbebbc','#c29967'))
  rect(13,16,230,223,'#354847');frame(23,25,210,205,4,'#d2bf8a')
  text('VALMONT',128,69,38,cream,186)
  disc(128,136,54,'#d17549')
  line(14,'#e6d3a8',31,170,89,122,113,139,155,101,223,166)
  for(const j of [178,185])rect(40,j,176,3,'#f1c788')
  text('EXPRESS',128,216,28,cream)
  wear(238,'#ffe8b89f')
  for(let j=0;j<28;j++)rect(j*10,-3,10,15+r()*23,'#bfad85aa')

  cell(art.gauge,iron)
  disc(128,128,126,'#767568');disc(128,128,117,'#202224')
  disc(128,128,104,'#e7d9b9')
  radial(32,j=>{
    if(j>12&&j<20)return
    line(j%4?3:6,j>8&&j<=12?'#aa4029':ink,0,-98,0,j%4?-87:-78)
  })
  ring(128,128,67,2,'#998769')
  text('PSI',128,99,22,ink)
  text('100',128,182,20,ink)
  line(8,'#b13322',115,159,164,51)
  disc(128,128,16,ink);disc(128,128,7,'#cea854')
  line(7,'#ffffff85',49,91,65,69,86,55)

  cell(art.net,vertical('#88714f','#c8ad75','#ad8555','#765835'))
  wear(820,'#5a3f2769')
  for(let j=-8;j<=8;j++){
    const x=j*32
    for(const side of [-1,1]){
      line(4,'#2f2c23c3',x,0,x+side*256,256)
      line(2,'#eddab2d9',x+2,0,x+side*256+2,256)
    }
  }
  frame(7,7,242,242,6,'#493e31')

  cell(art.rings,'#56351f')
  disc(128,128,123,'#70462c');disc(128,128,113,'#deaf72')
  for(let i=0;i<21;i++){
    c.beginPath()
    const rad=4+i*5
    for(let j=0;j<=48;j++){
      const a=TAU*j/48,l=rad*(1+.041*Math.sin(5*a)+.023*Math.sin(9*a))+.74*r()
      c.lineTo(115+i*.63+Math.cos(a)*l,119+i*.48+Math.sin(a)*l*.98)
    }
    c.strokeStyle=i%4?'#8e59368f':'#6f442dbb';c.lineWidth=i%4?2:4;c.stroke()
  }
  for(const x of [43,222])line(3,'#422518',x,x,x*.7+36,x*.83+11,x*.59+51,x*.59+49)
  disc(115,119,9,'#693d28')

  cell(art.straw,'#986d39')
  for(let j=1;j<21;j++)ring(128,128,j*6,4,j%2?'#b88744':'#e2b455')
  for(let j=0;j<1630;j++){
    const t=r()*TAU,l=r()*129,x=128+Math.sin(t)*l,y=128+Math.cos(t)*l,len=7+r()*17
    line(r()*3+.7,j%3?j%2?'#fae58f9c':'#efb245ca':'#6f471fa9',x,y,x+Math.cos(t)*len+r()*6,y-Math.sin(t)*len)
  }
  disc(128,128,9,'#664b26')
  ring(128,128,122,5,'#8f6728')

  cell(art.sack,vertical('#8c7451','#c3ad7c','#b5a26d','#826e4c'))
  for(let i=0;i<256;i+=6){
    line(2,'#fff7e254',i,0,i+3,209,i,256)
    line(3,'#30272142',0,i,107,i+2,256,i)
  }
  for(const x of [12,237]){
    rect(x,0,7,256,'#563e2b7a')
    for(let y=0;y<256;y+=14)line(4,'#fbe2b4',x-4,y,x+9,y+7)
  }
  for(const y of [45,175]){
    rect(18,y,221,9,'#4c533bcc');rect(18,y+13,221,3,'#4c533bcc')
  }
  text('N° 36',128,140,66,'#404531cc',170);wear(420,'#e5cc9b82')

  cell(art.freight,'#222c2f')
  frame(9,9,238,238,5,'#999f8e')
  text('GCRU 543281',128,59,33,cream)
  rect(17,76,222,4,cream)
  text('22G1',73,125,40,cream,90)
  rect(139,95,88,38,'#e5a449')
  text('CAUTION',184,120,17,ink,84)
  for(const [i,s] of ['MAX   30 480 KG','TARE   2 340 KG','NET   28 140 KG'].entries())
    text(s,128,168+27*i,19,cream,205)
  wear(127,'#6752448f')

  cell(art.iron,vertical('#525754','#878880','#555950','#46483e'))
  for(let j=0;j<50;j++){
    const x=r()*255
    rect(x,0,3+r()*6,13+r()*184,j%2?'#67412455':'#472d2354')
    rect(x+3,r()*214,.9,r()*48,'#caa9858f')
  }
  wear(650,'#6e382a99')
  line(6,iron,0,26,256,26);line(3,'#d7ceaa90',0,32,256,32)
  for(const x of [18,96,158,238])stud(x,15,8)
  for(let j=0;j<12;j++)rect(0,j*21,6+r()*26,22,'#67371f51')

  cell(art.medallion,'#213333')
  disc(128,128,121,'#9e6331');disc(128,128,105,'#263b42')
  radial(12,i=>{
    c.beginPath();c.moveTo(-17,-61);c.quadraticCurveTo(-17,-93,0,-99)
    c.quadraticCurveTo(17,-93,17,-61);c.lineTo(0,-31);c.closePath()
    c.fillStyle=i%2?'#cc6134':'#4c99b1';c.fill()
    line(3,'#fac469',0,-95,0,-45)
    disc(0,-73,7,'#f8dda5')
  })
  ring(128,128,102,5,'#efc56c');ring(128,128,37,6,'#cda250')
  disc(128,128,25,'#f8d390')
  radial(16,()=>disc(0,-113,4,'#ffe3a1'))

  cell(art.leaves,'#51574b')
  for(let i=0;i<95;i++){
    const x=r()*256,y=r()*256,l=13+r()*17
    const base=91+r()*114
    for(let j=0;j<16;j++){
      const a=j*2.4,t=j/16
      const value=Math.floor(base*(.67+.59*t))
      c.fillStyle='rgb('+value+','+value+','+Math.floor(value*.88)+')'
      c.beginPath()
      c.ellipse(x+Math.cos(a)*l*t,y+Math.sin(a)*l*t,l*.411,l*.202,a+.462,0,TAU)
      c.fill()
    }
  }
}
