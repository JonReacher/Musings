import {tint} from '../mesh.js'
import {ink,black,poly,carbon,steel,edge,white,red,rubber,sides} from './parts.js'
import {pullTab} from './furniture.js'

// Sidearms sit farther down the sight line at full extension. Each frame
// has its own grip rake, dust cover, guard curve and moving slide silhouette.
const frames={
  // tip, rail end, width, heel, grip depth, guard front, frame, slide, panels
  m17:[672,650,48,474,70,598,0x99835e,0x857050,0x806743],
  g19:[636,628,45,463,66,584,0x343838,0x363a3e,0x282e30],
  m9:[693,639,47,479,72,596,0x8d785c,0x9b845c,0x544536],
  mk23:[737,695,52,476,79,625,0x383d3c,0x424849,poly],
  five:[700,684,54,485,83,608,0x826e50,0x3a3e3f,0x69553e],
  p226:[669,639,48,470,69,594,0x42484a,0x343b3d,0x24282a]
}
const profile={
  // From the bottom of the trigger arch around the heel to the beavertail.
  g19:[[530,120],[511,181],[497,223],[502,230],[425,230],[431,212],
    [444,159],[452,125],[448,108],[434,100],[416,95],[420,82],[433,69]],
  m17:[[531,121],[528,138],[513,193],[509,216],[516,230],[433,230],[439,206],
    [440,172],[451,127],[452,113],[445,104],[417,99],[409,87],[423,82],[435,67]],
  m9:[[534,120],[513,196],[517,231],[438,231],[441,209],[446,150],
    [453,123],[450,111],[436,104],[411,99],[410,89],[424,86],[436,66]],
  mk23:[[535,126],[523,179],[515,215],[518,230],[429,230],[438,207],
    [439,158],[446,113],[436,101],[412,94],[409,83],[422,77],[435,65]],
  five:[[546,124],[540,153],[526,208],[531,231],[438,231],[444,207],[449,155],
    [455,119],[450,103],[437,97],[417,93],[418,80],[434,76],[438,68]],
  p226:[[535,123],[531,132],[508,207],[510,231],[430,231],[435,216],[434,187],
    [442,149],[451,117],[444,108],[430,102],[411,100],[410,93],[422,82],[433,68]]
}
const cuts={
  g19:[[430,24],[435,18],[627,18],[633,24],[633,62],[431,62]],
  m17:[[425,29],[434,18],[627,18],[654,22],[663,32],[663,57],[655,63],[432,63],[425,56]],
  mk23:[[424,23],[433,15],[671,15],[693,19],[714,22],[714,65],[445,65],[424,56]],
  five:[[419,37],[425,26],[435,17],[611,17],[667,21],[688,26],[691,53],[681,65],[430,65],[420,60]],
  p226:[[431,32],[442,18],[645,18],[660,25],[660,54],[647,62],[438,62],[428,54]]
}
const marks={m17:'M17',g19:'19',m9:'M9A3',mk23:'MK 23',five:'FIVE-SEVEN',p226:'P226'}
function slide(b,id,tip,w,c){
  const beretta=id==='m9',hk=id==='mk23',glock=id==='g19',sig=id==='p226',fn=id==='five'
  const nose=beretta?tip-24:cuts[id].reduce((m,[d])=>Math.max(m,d),0)
  const rear=beretta?431:cuts[id][0][0],x=w*.5
  b.finish(fn?.67:.45,fn?.22:.76)
  if(beretta){
    b.slab(502,40,141,45,w,c,0,9)
    b.slab(nose-12,40,24,44,w,c,0,7)
    for(const s of sides){
      b.face([[561,29],[578,43],[640,43],[648,28],[652,28],[652,61],[561,61]],10,c,2,s*(x-4))
      b.strip(600,44,78,2,9,tint(c,1.34),s*(x-4))
    }
    b.slab(607,60,114,8,43,black)
  }else{
    b.face(cuts[id],w,c,glock?3:fn?8:5)
    if(!glock&&!fn)b.slab((rear+nose)/2-2,hk?18:21,nose-rear-33,10,w-13,c,0,4)
    if(sig)b.slab(558,29,187,23,w-5,tint(c,1.09),0,5)
  }
  if(!b.mid)return
  b.slab(rear,41,5,32,w-12,black,0,6)
  if(!b.near)return
  if(!beretta){
    b.slab(548,32,61,20,10,ink,x-1,3)
    b.slab(550,32,56,16,9,steel,x,2)
    b.slab(548,18,62,5,35,black)
    b.slab(548,16,57,2,31,steel,0,.6)
  }
  b.tubeZ(nose-8,57,18,7,carbon)
  const n=glock?7:hk?10:fn?8:11,slant=glock?0:hk?.12:fn?-.25:.22
  for(const s of sides){
    for(let i=0;i<n;i++){
      const a=i*(glock?5.7:hk?5.2:fn?6.4:4.8)
      b.strip(rear+19+a,41,fn?4.5:2.9,fn?26:30,2,ink,s*x,slant)
      if(b.fine)b.strip(rear+20.7+a,41,1.1,28,2.2,tint(c,1.43),s*x,slant)
      if(i<6&&id==='m17')b.strip(nose-19-a,42,2.8,26,1.5,ink,s*x,.22)
    }
    if(b.fine){
      b.strip((rear+nose)/2,58,nose-rear-26,1,1.7,tint(c,1.32),s*x)
      b.strip((rear+nose)/2,62,nose-rear-22,1.5,1.4,ink,s*x)
      if(beretta){
        b.tubeX(466,41,7,8,black,s*x)
        b.strip(452,40,31,8,6,carbon,s*(x+4),.1)
        b.tubeX(476,39,3,2,red,s*x)
      }
      if(sig||hk)b.strip((nose+489)/2,28,nose-501,3,2,tint(c,1.3),s*x)
      if(fn){
        b.strip(638,40,77,12,3,tint(c,.68),s*x,.04)
        for(let i=0;i<7;i++)b.strip(618+i*8,40,4,10,4,tint(c,1.24),s*x)
      }
    }
  }
  if(!b.fine)return
  b.slab(rear-3,39,2,21,23,carbon)
  for(let j=0;j<6;j++)b.slab(rear-5,31+j*3,2,1.4,18,black,0,.6)
  const center=beretta?530:hk?598:fn?554:538
  b.label(center,34,x+1.35,marks[id],fn?7:8.7,white,-1)
  b.label(center,46,x+1.35,hk?'.45 ACP':fn?'5.7 X 28':glock?'MOD 2':'9 X 19',5.6,edge,-1)
  if(glock||sig)b.label(nose-38,36,x+.9,glock?'9X19':'MK 25',7,white)
}
function arch(b,id,d){
  const hk=id==='mk23',slab=id==='g19'||id==='m9'||hk,h=hk?139:130
  b.face([[516,h-16],[540,h-8],[d-17,h-8],[d-10,h-(slab?12:18)],[d-10,85],
    [d+2,85],[d+(slab?2:-1),h-(slab?8:15)],[d-7,h-2],[d-17,h],[521,h]],21,tint(b.body,.84),2)
  if(!b.near)return
  b.face([[547,93],[563,94],[553,108],[553,114],[563,h-10],[558,h-10],
    [545,117],[544,109]],12,black,1.3)
  if(id==='g19')b.strip(544,109,4,23,8,steel,0,.2)
  if(b.fine&&slab)for(let i=0;i<7;i++)b.strip(d+2,97+i*2.9,2,1.2,16,poly)
}
function furniture(b,id,low,g){
  const sig=id==='p226',hk=id==='mk23',nine=id==='m9',fn=id==='five',glock=id==='g19'
  const separate=sig||nine,mark=separate?29:27
  const x=26,mid=(low+495)*.5
  for(const s of sides){
    const panel=separate?
      [[458,113],[471,103],[506,104],[520,118],[low+g/2,219],[low-g/2,219],
        [low-g/2,190],[450,148]]:
      [[464,128],[479,121],[518,127],[low+g/2-6,212],[low-g/2+8,212],[458,152]]
    b.face(panel,separate?8:3,b.stock,separate?3:1.2,x*s)
    if(!b.near)continue
    b.strip(502,67,130,1.8,1,ink,s*x)
    if(glock){
      b.slab(483,80,17,9,4,black,s*x)
      b.strip(551,78,10,12,2,black,s*x,.16)
      b.slab(514,105,15,10,4,poly,s*x)
    }else{
      b.strip(481,80,46,9,5,black,s*x,.04)
      b.tubeX(517,103,7,7,black,s*x)
      b.slab(512,104,13,8,4,steel,s*29)
      b.slab(554,75,16,9,6,black,s*x)
      for(let i=0;i<5;i++)b.strip(468+i*5,80,2,7,1,steel,s*29)
    }
    if(!b.fine)continue
    if(hk||id==='m17'){
      b.tubeX(451,79,9,9,black,s*26)
      b.strip(437,82,32,11,7,poly,s*31,-.27)
      for(let i=0;i<5;i++)b.strip(430+i*4,84-i*.96,2,8,1,steel,s*35,-.17)
      b.tubeX(463,73,3,1.9,red,s*26)
    }
    if(fn){
      b.tubeX(546,91,8,11,black,s*26)
      b.strip(556,92,29,9,7,poly,s*28)
      b.tubeX(554,81,9,2,red,s*26)
    }
    if(sig){
      b.strip(515,92,28,8,6,black,s*28,.05)
      b.tubeX(523,89,5,7,steel,s*29)
      b.slab(501,93,17,9,5,poly,s*31)
    }
    const n=glock?18:fn?22:24
    for(let i=0;i<n;i++){
      const t=i/(n-1),h=132+t*73,d=495+(low-495)*t
      const len=g-(glock?27:separate?16:24)
      if(!glock)b.strip(d,h,len,1.5,1.6,tint(b.stock,1.26),s*mark,fn?.12:.025)
      if(!b.hero)continue
      const pitch=glock?4.5:6,count=Math.floor(len/pitch)
      for(let j=0;j<count;j++){
        const z=d+(j-(count-1)*.5)*pitch
        b.strip(z,h,glock?2.2:2,glock?2:2.6,1.7,tint(b.stock,glock?1.44:.66),s*(mark+.48),glock?0:.54)
      }
    }
    if(glock)b.strip(mid,171,34,15,1.6,poly,s*29,-.04)
    else{
      b.tubeX(mid,170,2,14,poly,s*(mark+1))
      b.tubeX(mid,170,2,11,b.stock,s*(mark+2))
    }
  }
  if(!b.near)return
  if(separate){b.screw(490,119,29);b.screw(low,209,29)}
  if(!glock)b.screw(526,79,x)
  b.screw(492,75,x,glock?2.9:4)
  if(!b.fine)return
  if(hk||fn)for(let j=0;j<18;j++)b.slab(533-j*.83,143+j*4,7,2,36,carbon)
  if(glock)for(let i=0;i<3;i++)b.slab(521-i*7,145+22*i,10,9,37,poly,0,4)
  b.label(mid,166,glock?30:mark+3.2,fn?'FN':glock?'19':hk?'HK':nine?'M9':sig?'25':'US',8,white)
}
export function pistol(b){
  const {id,slots}=b.gun,[tip,end,w,low,g,front,body,steelTop,grip]=frames[id]
  const hammer=['p226','m9','mk23'].includes(id),hk=id==='mk23',nine=id==='m9'
  b.paint(body,steelTop,grip)
  b.finish(nine||id==='p226'?.57:.75,nine||id==='p226'?.57:.12)
  b.face([[440,64],[end-6,64],[end,71],[end,88],[front,89],[front-12,95],
    [546,100],...profile[id]],52,b.body,5)
  b.tubeZ((536+tip)*.5,39,tip-536,13,black)
  if(hammer){
    b.face([[418,85],[409,67],[396,54],[400,43],[413,46],[433,68],[438,82]],17,carbon,2)
    if(b.near)b.screw(410,55,8,5)
  }
  if(b.mid){
    arch(b,id,front)
    furniture(b,id,low,g)
    b.slab((front+end)/2,87,end-front,10,49,b.body)
    b.slab(low,228,g+11,8,56,black)
  }
  if(b.near){
    b.lathe(39,[[tip-9,6],[tip+1,6,ink],[tip+1,12,steel],[tip-3,13,carbon],[tip-17,13,black]])
    b.tubeZ(tip+1.4,39,1,7,ink)
    for(let j=0;j<(id==='g19'?1:4);j++)b.slab(end-7-j*10,89,4,5,50,poly)
    if((hk||nine)&&b.fine)for(let i=0;i<5;i++)b.tubeZ(tip-5-3*i,39,1.6,13.7,carbon)
  }
  const extended=slots.feed==='extended'
  return {tip,end,bore:39,frontSight:tip-(hk||nine?36:28),mag:[low,231],right:[0,-.163,-.484,0,0,0,1],left:[-.019,-.151,-.506,Math.SQRT1_2,0,0,Math.SQRT1_2],
    drawSlide:m=>slide(m,id,tip,w,b.fore),
    drawMag:m=>{
      m.finish(.62,.35)
      m.face([[466,104],[525,104],[low+g/2-6,238],[low-g/2+6,238]],32,carbon,2)
      if(extended)m.strip(low,245,g-7,37,41,poly)
      const h=extended?265:238
      m.slab(low,h,g+9,14,53,b.stock,0,3)
      if(m.near)m.slab(low,h+5,g-5,6,41,rubber)
      if(slots.feed==='fast')pullTab(m,low,h,43)
    }}
}
