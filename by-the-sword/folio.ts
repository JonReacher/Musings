import { dyes } from './estates'
import { emblems, names } from './marks'
import { partName } from './partNames'
import { treatment } from './rare-stock'
import { seasonDays, seasonName } from './seasons'
import { materials, types } from './smithy'
import { heading, leafNote, type Leaf } from './visitors'

const gold='#f6d38d', shadow='#180b05', ink='#401e0d', light='#fff1ce'
async function load(url:string) {
  const img=new Image()
  img.src=url
  await img.decode()
  return img
}

// A single leaf is composed on request from the rendered model in the
// open book. No GPU context, portrait data or bitmap lives on the save.
export async function illuminate(leaf:Leaf,portrait:HTMLImageElement) {
  const cloth=await load('textures/guild/binding.webp')
  await Promise.all([portrait.decode(),document.fonts.ready])
  const {guest:g,exhibit:p,arms:a}=leaf
  const {trim,cloth:dye}=dyes[a.dye]
  const page=document.createElement('canvas')
  const width=page.width=1800, height=page.height=1080
  const ctx=page.getContext('2d')!
  ctx.textAlign='center'
  ctx.textBaseline='middle'
  const wide='Cinzel,serif', body='"EB Garamond",serif'
  function write(s:string,x:number,y:number,colour:string,px:number,limit:number,font=wide) {
    ctx.fillStyle=colour
    const face=(size:number)=>(font===wide?'600 ':'')+size+'px '+font
    ctx.font=face(px)
    if (ctx.measureText(s).width>limit)
      ctx.font=face(Math.max(20,Math.floor(px*limit/ctx.measureText(s).width)))
    ctx.fillText(s,x,y,limit)
  }
  function box(x:number,y:number,w:number,h:number,colour:string,size:number) {
    ctx.lineWidth=size;ctx.strokeStyle=colour;ctx.strokeRect(x,y,w,h)
  }
  function lozenge(x:number,y:number,r:number,color:string) {
    ctx.save()
    ctx.translate(x,y);ctx.rotate(Math.PI/4)
    ctx.fillStyle=color;ctx.fillRect(-r,-r,2*r,2*r)
    ctx.restore()
  }
  function rule(x:number,y:number,w:number,c:string) {
    ctx.fillStyle=c
    for (const sign of [-1,1]) {
      ctx.fillRect(x+sign*44,y,sign*(w/2-44),2)
      lozenge(x+sign*30,y,4,c)
    }
    lozenge(x,y,9,c)
  }
  function corner(x:number,y:number,sx:number,sy:number) {
    ctx.save();ctx.translate(x,y);ctx.scale(sx,sy)
    ctx.strokeStyle=trim;ctx.lineWidth=2
    ctx.stroke(new Path2D('M0 115V42Q0 0 42 0H115M4 6H49L63 21H21V63L6 49V4M35 35Q84 20 52 52Q20 84 35 35ZM9 83Q9 65 25 79Q38 91 9 104ZM83 9Q65 9 79 25Q91 38 104 9Z'))
    lozenge(12,12,5,gold);lozenge(40,40,5,trim)
    ctx.restore()
  }
  function stamp(x:number,y:number,r:number,m:number) {
    ctx.save();ctx.translate(x,y)
    for (const [scale,colour] of [[1,shadow],[.976,trim],[.936,dye],[.84,trim],[.823,dye]] as const) {
      ctx.fillStyle=colour
      ctx.beginPath();ctx.arc(0,0,r*scale,0,2*Math.PI);ctx.fill()
    }
    for (let i=0;i<36;i++) {
      const angle=i*Math.PI/18
      lozenge(.89*r*Math.cos(angle),.89*r*Math.sin(angle),1.8,gold)
    }
    ctx.scale(r/65,r/65);ctx.translate(-50,-50)
    ctx.strokeStyle=trim;ctx.lineJoin='round';ctx.lineWidth=5
    ctx.stroke(new Path2D('M'+emblems[m].join(' L')))
    ctx.restore()
  }
  const front=Math.floor(cloth.height*.49)
  ctx.drawImage(cloth,0,cloth.height-front,cloth.width,front,0,0,width,height)
  ctx.fillStyle='#10050191';ctx.fillRect(0,0,width,height)
  for (const [padding,colour,size] of [[13,trim,3],[20,'#d59c54',2],[37,trim,2],[44,shadow,4]] as const)
    box(padding,padding,width-2*padding,height-2*padding,colour,size)
  const left=493,right=1333
  const shade=ctx.createRadialGradient(left,483,54,left,495,604)
  shade.addColorStop(0,dye+'c9')
  shade.addColorStop(1,'#0e0906e3')
  ctx.fillStyle=shade;ctx.fillRect(53,54,880,972)
  box(53,54,880,972,'#aa7c47',2)
  box(65,66,856,948,'#c99e5e',1.5)
  for (const sx of [1,-1]) for (const sy of [1,-1])
    corner(sx===1?65:921,sy===1?66:1014,sx,sy)
  write('BY THE SWORD     •     RIVER GATE',left,128,trim,22,570)
  write(a.name,left,198,light,49,660)
  rule(left,254,678,trim)
  ctx.save()
  ctx.shadowColor='#000c';ctx.shadowOffsetX=7;ctx.shadowOffsetY=12;ctx.shadowBlur=16
  ctx.drawImage(portrait,58,242,870,497)
  ctx.restore()
  write(p.name,left,778,light,62,762)
  write('№ '+p.id+'   ·   '+p.quality+' '+types[p.type]+'   ·   '+materials[p.material],left,845,trim,27,710)
  write('Hammer '+p.scores[0]+'     •     Quench '+p.scores[1]+'     •     Grind '+p.scores[2],left,898,light,31,730,body)
  rule(left,949,486,trim)
  ctx.drawImage(cloth,0,0,cloth.width,front,951,54,795,972)
  ctx.fillStyle='#ffedc04f';ctx.fillRect(951,54,795,972)
  box(963,65,771,950,'#6b3414',3)
  box(971,73,755,934,'#87481c',1)
  const centre=right+16
  write('THE VISITORS’ BOOK     •     DAY '+leaf.day,centre,136,'#83411b',23,650)
  write(heading(leaf),centre,209,ink,48,658)
  rule(centre,265,560,'#83411b')
  const words=('“'+leafNote(leaf)+'”').split(' ')
  let rows:string[]=[],size=42
  do {
    rows=['']
    ctx.font=size+'px '+body
    for (const word of words) {
      const line=rows.at(-1)!
      if (line && ctx.measureText(line+' '+word).width>620) rows.push(word)
      else rows[rows.length-1]=line?line+' '+word:word
    }
    if (rows.length*size*1.2<=275) break
    size--
  } while (size>28)
  rows.forEach((row,i)=>write(row,centre,431+(i-(rows.length-1)/2)*size*1.2,ink,size,650,body))
  write('— '+g.person,centre,617,'#692d13',33,655)
  write(g.town+'   ·   Bought #'+g.purchase+' on day '+g.sold,centre,667,ink,30,650,body)
  rule(centre,712,502,'#83411b')
  write('Forged on day '+p.day+'   ·   '+(treatment(p.treatment)?.name ?? 'Tier '+p.tier),centre,761,ink,25,626)
  write(p.parts.map((n,i)=>partName(p.type,i,n)).join('   ·   '),centre,806,ink,30,651,body)
  stamp(centre,908,72,a.m)
  write([p.initials,names[p.m]].filter(Boolean).join(' · '),centre-197,908,ink,25,212)
  write(seasonName(leaf.day)+'   '+Math.ceil(leaf.day/(seasonDays*4)),centre+197,908,ink,25,214)
  return page
}

export async function saveLeaf(leaf:Leaf,portrait:HTMLImageElement) {
  const canvas=await illuminate(leaf,portrait)
  const file=await new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error('No image'))))
  const link=document.createElement('a')
  link.href=URL.createObjectURL(file)
  link.download='by-the-sword-'+leaf.exhibit.id+'-day-'+leaf.day+'.png'
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),30000)
}
