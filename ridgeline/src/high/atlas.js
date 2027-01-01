// A single, opaque sheet of original hand-drawn materials. The canvas is
// built lazily once, never on a frame or per prop. All three render paths
// read the same texels. Keep labels independent of downloaded fonts.
import {makeTexture} from '../mesh.js'
import {rng,TAU} from '../world.js'
import {art,region} from './paint.js'
import {regionalArt} from './regional-art.js'

let sheet
export function paintedAtlas(){
  if(sheet)return sheet
  let samples
  sheet=makeTexture(1024,1024,(c,w,h)=>{samples=draw(c,w,h)},false,{willReadFrequently:true})
  // Keep the readback out of Three's JSON-based userData copies.
  Object.defineProperty(sheet.userData,'samples',{value:samples})
  sheet.name='Ghost Commander · painted details'
  return sheet
}
function draw(c,width,height){
  const rand=rng(8712)
  function cell(id,background){
    c.restore();c.save()
    const [x,y,size]=region(id)
    c.translate(x,y)
    c.scale(size/256,size/256)
    c.beginPath();c.rect(0,0,256,256);c.clip()
    rect(0,0,256,256,background)
  }
  function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
  function gradient(x,y,u,v,...colors){
    const g=c.createLinearGradient(x,y,u,v)
    colors.forEach((col,i)=>g.addColorStop(i/(colors.length-1),col))
    return g
  }
  function vertical(...colors){return gradient(0,0,0,256,...colors)}
  function disc(x,y,r,col){
    c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()
  }
  function ring(x,y,r,w,col){
    c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(x,y,r,0,TAU);c.stroke()
  }
  function line(w,col,...points){
    c.lineWidth=w;c.strokeStyle=col;c.beginPath()
    for(let i=0;i<points.length;i+=2)c.lineTo(points[i],points[i+1])
    c.stroke()
  }
  function radial(n,fn){
    c.save();c.translate(128,128)
    for(let j=0;j<n;j++){fn(j);c.rotate(TAU/n)}
    c.restore()
  }
  function text(t,x,y,size,color,w=230){
    c.fillStyle=color;c.font='bold '+size+'px monospace';c.textAlign='center'
    c.fillText(t,x,y,w)
  }
  function stud(x,y,r){
    disc(x+1,y+2,r+1,'#090d0dd9');disc(x,y,r,'#888779');disc(x,y,r*.71,'#474b41')
    line(1,'#cec2a7',x-r*.6,y-r*.63,x+r*.55,y-r*.63)
  }
  function frame(x,y,w,h,d,col){
    c.lineWidth=d;c.strokeStyle=col;c.strokeRect(x,y,w,h)
  }

  c.save()
  // Shallow alpine reflections, a deep interior, and a soft shadow at
  // the meeting rail. The actual model supplies the raised timber frame.
  cell(art.window,vertical('#374959','#a9c3cd','#ebbd88','#405265','#26343e'))
  for(let j=0;j<3;j++){
    c.beginPath();c.moveTo(-8,260)
    for(let x=-6;x<267;x+=4)
      c.lineTo(x,117+j*33+16*Math.sin(x*.039+j)+9*Math.cos(x*.081)+rand()*11)
    c.lineTo(262,260);c.fillStyle=['#687789','#475765','#263941'][j];c.fill()
  }
  for(let i=0;i<31;i++){
    const x=rand()*258,h=22+rand()*86
    for(let k=0;k<12;k++)line(3,'#24313abc',x,232-h+k*h/12,x+(k%2?1:-1)*(k+3),236-h+k*h/12)
  }
  for(const x of [19,40,174])line(x===19?24:7,'#e2eee823',x+93,0,x-27,255)
  cell(art.amber,gradient(0,0,52,256,'#483731','#ae8763','#cda777','#d7c18e','#765643'))
  for(const s of [-1,1])for(let i=0;i<6;i++){
    const a=i*13,b=5+i*6
    c.fillStyle=i%2?'#e3d3b581':'#7353439f';c.beginPath()
    c.moveTo(128+s*(128-a),0);c.quadraticCurveTo(128+s*(132-b),138,128+s*(113-b),256)
    c.lineTo(128+s*(99-b),256);c.quadraticCurveTo(128+s*(124-b),135,128+s*(113-a),0)
    c.fill()
  }
  rect(0,219,256,37,'#78371477')
  cell(art.clock,'#233136')
  for(const [r,col] of [[125,'#e6c07f'],[119,'#56402b'],[112,'#ebdab5'],[101,'#f6e4bb']])disc(128,128,r,col)
  ring(128,128,85,2,'#97754e');ring(128,128,46,2,'#a58956')
  radial(60,i=>line(i%5?1.8:6,'#392e28',0,-108,0,i%5?-100:-89))
  for(let i=1;i<=12;i++){
    const a=i*TAU/12
    text(i,128+66*Math.sin(a),136-66*Math.cos(a),23,'#241e1c')
  }
  line(11,'#302929',81,105,128,128,174,66);disc(128,128,10,'#a97c38');disc(128,128,5,'#1d2422')

  cell(art.shutter,'#514b3e')
  for(let i=0;i<13;i++){
    const y=i*19+6,t=176+rand()*42
    rect(9,y,238,17,gradient(0,y,0,y+17,'#54504b','rgb('+t+','+t+','+t+')','#efebd9'))
    for(let j=0;j<22;j++)rect(rand()*235,y+rand()*14,rand()*50,rand()+.5,'#22150824')
    rect(9,y+16,238,1,'#fffffd')
  }
  frame(11,10,234,236,18,'#c0bbad')
  frame(19,16,218,223,3,'#555247')
  for(const x of [12,244])for(const y of [16,240])stud(x,y,4)

  cell(art.wheel,'#27292a')
  for(const [r,col] of [[125,'#363736'],[119,'#1a1d1d'],[111,'#393b39'],[100,'#292c2b'],
    [83,'#1d201d'],[78,'#888573'],[72,'#373e38'],[67,'#646954'],[43,'#2f352e'],[34,'#6b705c'],[25,'#353b34']])disc(128,128,r,col)
  radial(36,i=>{
    line(6,i%2?'#1b1e1e':'#464641',0,-122,4,-112)
    line(2,'#585850',4,-122,7,-113)
  })
  radial(10,()=>{
    disc(0,-58,8,'#191d1b');stud(0,-39,4)
    line(2,'#565752',0,-96,13,-95)
  })
  ring(128,128,94,2,'#181b1b');ring(128,128,75,3,'#acaa8c')
  disc(128,128,16,'#4a5146');ring(128,128,14,1,'#aaa78d')

  cell(art.cab,vertical('#1a292e','#657f86','#9aaca3','#344749','#192929'))
  for(let i=0;i<24;i++){
    const x=i*12
    rect(x,147+Math.sin(i*.46)*18+rand()*16,14,128,'#233336ab')
  }
  for(const s of [-1,1]){
    rect(128+s*79-29,129,58,81,'#0f191ca5');rect(128+s*79-16,105,32,38,'#101a1c80')
  }
  line(48,'#dfefff1b',64,-6,-8,209);line(7,'#dfefff23',103,0,24,234)
  frame(12,11,232,234,17,'#192527');frame(20,18,216,218,3,'#87908a')
  cell(art.canvas,vertical('#f6f1de','#dbd6bf','#c5c4b1','#8b8471'))
  for(let j=0;j<3;j++)for(let i=0;i<256;i++){
    const a=Math.sin(i*.11+j*3)+.77*Math.cos(i*.033-j*5.27)+.26*Math.sin(i*.35)
    line(1.7,a>0?'rgba(90,66,43,'+a*.11+')':'rgba(255,245,224,'+(-a)*.23+')',i,0,i+6*Math.sin(j+i*.13),256)
  }
  for(const x of [16,240]){
    rect(x-4,0,9,256,'#2b251d43');rect(x-2,0,4,256,'#dcd5c2')
    for(let i=0;i<256;i+=5)rect(x,i,1,3,'#655f55')
    for(const y of [12,230])stud(x,y,6)
  }
  rect(0,217,256,2,'#544a3f');rect(0,220,256,3,'#e5debd')
  for(let i=0;i<7;i++)stud(29+33*i,239,4)

  cell(art.gate,vertical('#4e5640','#707659','#454732'))
  frame(10,12,236,224,9,'#303526')
  for(let j=0;j<6;j++){
    const y=22+j*28
    rect(15,y,226,8,'#373a2e');rect(16,y+8,224,4,'#818571')
  }
  for(const x of [12,244,68,188]){
    rect(x-6,0,12,255,'#30372d');rect(x-5,0,8,255,'#636952')
    for(const y of [18,158])stud(x,y,4)
  }
  for(const x of [13,202]){
    rect(x,191,41,42,'#151b19');rect(x+3,196,21,31,'#873d32');rect(x+25,196,12,31,'#c5a36d')
    for(let y=201;y<225;y+=6)rect(x+4,y,33,2,'#ffffff4b')
  }
  rect(84,181,88,46,'#202422');text('GC  614',128,213,24,'#d0c3a5',76)

  cell(art.stencil,'#2b3028')
  frame(12,12,232,232,4,'#d0ba80')
  text('FIELD SUPPLY',128,49,28,'#ddca96')
  rect(14,59,228,3,'#dbbb7d')
  text('07',67,135,81,'#ead39c',94)
  for(const x of [153,201]){
    line(9,'#ead39c',x,136,x,82);line(9,'#ead39c',x-18,98,x,80,x+18,98)
  }
  rect(24,147,208,5,'#c3a776')
  for(let i=0;i<53;i++)rect(29+i*3.8,168,1+rand()*2.1,36,'#edd8aa')
  text('Q 4 8   •   1 5 3 0',128,228,16,'#d6bf8f')
  for(let i=0;i<235;i++)rect(rand()*255,rand()*256,1+rand()*6,rand()*4,'#292c24aa')

  cell(art.grille,'#1c2324')
  for(let i=0;i<13;i++){
    const x=i*20
    rect(x,8,11,240,gradient(x,0,x+11,0,'#1a1d1b','#373a36','#9b9a80','#454841'))
  }
  for(let i=0;i<3;i++)rect(0,26+86*i,256,7,'#161f1b91')
  frame(10,11,236,234,11,'#5f6556');frame(15,16,226,224,2,'#101718')
  for(const x of [12,244])for(const y of [12,244])stud(x,y,5)

  cell(art.hazard,vertical('#fddd87','#ef962c','#ce7824'))
  for(let i=-2;i<6;i++)line(31,'#292b27',i*65,0,i*65+100,256)
  for(let i=0;i<830;i++)rect(rand()*256,rand()*256,rand()*5,rand()*9,'#b9ab8ea3')
  for(const x of [17,239])for(const y of [22,231])stud(x,y,8)

  cell(art.chart,vertical('#142326','#31565a','#08333c'))
  for(let i=0;i<32;i++){
    c.beginPath()
    for(let j=-1;j<34;j++)c.lineTo(j*8,i*9-18+14*Math.sin(j*.4+i*.15)+18*Math.sin(j*.16-i*.29))
    c.strokeStyle=i%4?'#7dd9ac5c':'#9de9bbaf';c.lineWidth=i%4?1:2;c.stroke()
  }
  for(let i=0;i<9;i++){
    rect(0,i*32,256,1,'#d2f4dd55');rect(i*32,0,1,256,'#d2f4dd55')
  }
  line(4,'#ffb94c',51,213,59,161,118,126,141,81,196,62)
  for(const [x,y] of [[51,213],[59,161],[118,126],[141,81],[196,62]]){
    disc(x,y,8,'#112e34');disc(x,y,4,'#ffda83')
  }
  ring(196,62,22,3,'#ffda83');rect(0,0,256,26,'#0a1d22')
  text('RELAY  /  04',71,21,15,'#b8f5df')
  for(let j=0;j<6;j++)rect(187+j*9,19-j*2,6,4+j*2,'#74ffbd')
  frame(9,9,238,238,3,'#8dd5cc')

  cell(art.tile,'#e3d2ae')
  frame(12,12,232,232,12,'#28475b');frame(19,19,218,218,5,'#558d98')
  radial(4,()=>{
    for(const s of [-1,1]){
      line(12,'#274c66',0,-22,s*42,-66,s*86,-81,s*67,-36,s*26,-4)
      disc(s*50,-52,14,'#9d5f3f')
    }
    disc(0,-87,13,'#b48458');disc(0,-87,7,'#25475a')
  })
  disc(128,128,47,'#254a68');ring(128,128,32,13,'#447e87');disc(128,128,16,'#dec597')

  cell(art.rose,'#191d26')
  radial(12,i=>{
    c.beginPath()
    c.moveTo(0,-25);c.bezierCurveTo(-19,-47,-29,-91,0,-110)
    c.bezierCurveTo(29,-91,19,-47,0,-25)
    c.fillStyle=i%2?'#4695a6':'#b35139';c.fill()
    c.strokeStyle='#201f24';c.lineWidth=5;c.stroke()
    disc(0,-82,8,'#efbd5a');disc(0,-56,5,'#f6d79c')
  })
  ring(128,128,114,5,'#d69543');disc(128,128,24,'#d9773d');disc(128,128,14,'#f1cc7c')

  cell(art.rug,'#6e392d')
  for(let j=0;j<6;j++)frame(9+j*5,9+j*5,238-j*10,238-j*10,4,['#75433a','#c9ab7c','#1a3941'][j%3])
  for(let i=0;i<15;i++)for(const s of [20,236]){
    disc(23+i*15,s,4,'#d7bd97');disc(s,23+i*15,4,'#d7bd97')
  }
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){
    c.save();c.translate(68+60*i,68+60*j);c.rotate(TAU/8)
    for(let k=0;k<4;k++){
      const s=21-k*5
      rect(-s,-s,2*s,2*s,['#253e3b','#b48d6a','#dbc6a0','#70352e'][k])
    }
    c.restore()
  }
  for(let j=0;j<256;j+=2)rect(0,j,256,1,'#150b0222')

  cell(art.plate,vertical('#686e5b','#515c4c','#393f34'))
  frame(10,10,236,236,8,'#31382e');frame(17,17,222,222,4,'#7b806a')
  for(let i=0;i<6;i++)for(const s of [18,238]){
    stud(s,33+38*i,5)
    if(i>0&&i<5)stud(33+38*i,s,5)
  }
  text('4',125,182,155,'#e0d7b5');rect(53,194,148,7,'#b9ac94')
  for(let i=0;i<160;i++)rect(rand()*256,rand()*256,1+rand()*14,rand()*3,'#25271a8a')

  cell(art.stop,vertical('#f65336','#d12a19','#a32418'))
  function octagon(r,width,color){
    c.beginPath()
    for(let i=0;i<=8;i++){
      const a=(i+.5)*TAU/8
      c.lineTo(128+r*Math.sin(a),128+r*Math.cos(a))
    }
    c.lineJoin='round';c.strokeStyle=color;c.lineWidth=width;c.stroke()
    c.lineJoin='miter'
  }
  octagon(116,10,'#fff3d2')
  octagon(105,2,'#fff5ce')
  c.fillStyle='#fffbe2';c.font='bold 81px sans-serif';c.textAlign='center'
  c.fillText('ALTO',128,157,174)
  for(let i=0;i<290;i++)rect(rand()*256,rand()*256,rand()*8,rand()*4,i%2?'#522c2445':'#fff6d462')
  for(const y of [48,208])stud(128,y,5)

  for(const id of [art.steel,art.scuffed]){
    cell(id,vertical('#98a68c','#76816a','#696c56'))
    const plain=id===art.scuffed
    for(let i=0;i<32;i++){
      const x=rand()*256
      rect(x,0,2+5*rand(),rand()*215,'#241e100f')
    }
    for(let i=0;i<440;i++){
      const edge=rand()*18,x=rand()*256,y=i%3?i%2?edge:256-edge:rand()*256
      rect(x,y,1+rand()*16,1+rand()*4,i%2?'#211d1463':'#ddcca06e')
    }
    if(!plain){
      frame(10,13,236,230,7,'#262a22')
      frame(16,21,224,216,5,'#96977d')
      for(const x of [22,234])for(const y of [35,221])stud(x,y,6)
      for(let i=0;i<5;i++){
        rect(61,87+i*18,117,8,'#32382d')
        rect(61,95+i*18,117,4,'#91967b')
      }
    }
  }
  // Folded UVs repeat four raised ribs around the stem and follow each
  // elbow. Centre the areoles on the ridges, including both edges.
  const spec=rng(16531)
  cell(art.cardon,'#42664b')
  for(let x=8;x<=248;x+=60){
    rect(x-30,0,60,256,gradient(x-30,0,x+30,0,'#2d5135','#6c916d','#8ba470','#518057','#2d5135'))
    for(let j=0;j<29;j++){
      const a=x+(spec()-.5)*48,y=spec()*256
      line(.8+spec()*2,spec()>.5?'#b4c78457':'#12473547',a,y,a+1,y+8+spec()*45)
    }
    for(let j=0;j<8;j++){
      const y=23+j*30+(spec()-.5)*5
      disc(x,y+1,6,'#24432bcc')
      disc(x,y,4.4,'#8b6b50')
      for(let k=0;k<6;k++){
        const a=k*TAU/6+.4
        line(1.5,'#e7d2ad',x,y,x+10*Math.cos(a),y+8*Math.sin(a))
      }
      disc(x,y-1,3,'#ecdeba')
    }
  }
  // A pinna is much longer than it is wide. Stripes converge along its
  // central vein, with progressively drier yellow margins at the tip.
  cell(art.pinna,vertical('#cacd85','#a1b270','#7f9a57','#44653e'))
  for(let i=0;i<110;i++){
    const x=spec()*256,d=spec()*60
    line(1+spec()*7,i%2?'#e1f08a38':'#294f3636',x,d,128+(x-128)*.73,255-d*.33)
  }
  line(13,'#40712b66',123,0,120,256)
  line(6,'#bebf7ebb',129,2,128,256)
  for(const x of [10,244])line(9,'#b4a777aa',x,0,x,256)

  // Interlocking rolled armour with edge wear, recessed bolts and a
  // narrow anti-slip tread. Repeat at panel scale on the cab and hull.
  cell(art.deck,vertical('#818e74','#75816a','#596650'))
  for(let i=0;i<530;i++){
    const x=spec()*256,y=spec()*256
    rect(x,y,spec()*24+1,spec()*6+1,i%2?'#a4aa7a4b':'#30352336')
  }
  frame(10,10,236,236,7,'#364333')
  frame(15,15,226,226,3,'#d2cda273')
  for(const i of [26,230])for(const j of [26,126,230])stud(i,j,5)
  for(let i=0;i<14;i++)for(const x of [47,209]){
    const y=28+i*15
    line(4,'#45503e89',x-7,y+5,x+7,y-5)
    line(2,'#aaa87bb2',x-7,y+7,x+7,y-3)
  }
  regionalArt(c,{cell,rect,vertical,frame,radial,ring,disc,line,text,stud})
  c.restore()
  for(let j=0;j<2;j++){
    const x=j*256
    frame(x+10,10,236,236,15,'#101c1fc2')
    frame(x+20,19,216,218,4,'#2a191233')
    rect(x+124,0,8,256,'#251d16cf');rect(x,98,256,7,'#251d16cf')
    for(let k=0;k<2;k++){
      rect(x+56+k*136,0,4,256,'#221a19d9')
      rect(x,48+k*128,256,4,'#221a19d9')
    }
  }
  const pixels=c.getImageData(0,0,width,height)
  const d=pixels.data
  for(let j=0;j<d.length;j+=4){
    const grit=(rand()+rand()-1)*21
    for(let i=j;i<j+3;i++)d[i]+=grit
  }
  c.putImageData(pixels,0,0)
  return d
}
