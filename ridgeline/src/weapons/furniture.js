import {tint} from '../mesh.js'
import {PLATFORMS} from '../arsenal.js'
import {ink,poly,black,carbon,steel,edge,nickel,white,sand,mud,olive,brass,rubber,sides} from './parts.js'

// Shoulder furniture. The stock's raised comb is kept below the sight axis.
export function stock(b,style='sopmod',rear=-136,neck=154){
  const c=b.stock,d=rear,hi=style==='prs'||style==='ai',room=neck-d
  const bottom=style==='wire'?153:181
  b.finish(.82,.06)
  if(style==='wire'||style==='slide'){
    const slide=style==='slide'
    if(slide){
      for(const s of sides)b.slab((neck+d)/2,85,room,14,8,steel,s*32,2)
    }else{
      b.strip((d+neck)/2,70,room,18,33,c)
      b.strip(d+room*.47,125,room*.97,15,21,c,0,-.27)
    }
    b.face([[d,61],[d+51,61],[d+53,94],[d+28,111],[d+21,153],[d,153]],49,c,4)
    if(b.near)b.screw(d+26,82,25,6)
  }else if(style==='fixed'){
    b.face([[d,54],[neck-9,56],[neck+5,72],[neck,113],[neck-42,119],[d+22,176],[d,176]],59,c,6)
    if(b.fine)for(const s of sides){
      b.strip(d+room*.42,137,room*.72,2,1.6,tint(c,.6),s*29.45,-.24)
      b.slab(d+34,155,35,8,3,black,s*29)
    }
  }else if(style==='fold'){
    b.face([[d,58],[d+room*.53,55],[neck-31,66],[neck,64],[neck,121],[neck-38,130],[d+34,145],[d+20,177],[d,177]],63,c,5)
    b.face([[d+7,65],[d+20,46],[neck-72,46],[neck-52,65],[neck-85,92],[d+20,98]],67,tint(c,1.09),5)
    b.slab(neck-5,90,30,82,67,tint(c,.83),0,6)
    if(b.near){
      b.tubeY(neck-2,93,85,13,black,34)
      b.screw(neck-35,102,32,10)
      b.slot(d+86,116,94,9,31)
      if(b.fine)for(let i=0;i<5;i++)for(const s of sides)b.strip(d+39+i*7,73,2,29,1,tint(c,.73),s*33.6,.34)
    }
  }else if(hi){
    b.slab(d+26,116,27,109,50,c,0,4)
    b.slab(d+room*.58,98,room*.88,38,50,c,0,6)
    b.slab(d+room*.38,154,room*.56,17,40,black)
    b.strip(d+room*.76,128,room*.48,29,45,c,0,-.49)
    b.slab(neck-10,88,38,66,59,c,0,5)
    b.face([[d+31,70],[d+44,49],[neck-72,49],[neck-57,61],[neck-62,74],[d+31,74]],57,poly,6)
    if(b.mid)for(const h of [81,136])b.tubeZ(d+12,h,39,7,steel)
    if(b.near){
      for(const t of [.32,.63]){
        b.tubeY(d+room*t,76,23,6,nickel)
        b.screw(d+room*t,97,26,8)
      }
      b.slab(d+72,170,38,18,36,carbon)
      b.slot(neck-66,94,54,9,25)
      for(let i=0;i<4;i++)b.slab(d+6+i*6,114,3,116,49,i%2?steel:black)
    }
  }else{
    const light=style==='ctr'
    b.tubeZ(neck-52,86,127,19,carbon)
    b.face([[d,56],[d+room*.62,56],[d+room*.74,71],[d+room*.74,105],[d+12,115]],58,c,7)
    b.strip(d+room*.34,140,room*.71,18,34,c,0,-.359)
    b.face([[d,92],[d+(light?45:99),95],[d+(light?42:88),139],[d+25,174],[d,177]],45,c,4)
    if(b.mid){
      b.tubeZ(d+room*.318,77,room*.63,19,tint(c,1.09))
      b.slab(d+room*.55,114,75,15,27,black)
      b.strip(d+room*.49,126,61,9,37,poly,0,-.15)
    }
    if(b.near){
      for(const s of sides){
        b.slab(d+room*.337,82,room*.65,25,12,tint(c,1.09),s*26,5)
        b.tubeX(d+28,125,3,13,ink,s*23)
        b.tubeX(d+28,125,1.5,9.4,steel,s*25)
        b.tubeX(d+28,125,1.5,7.3,ink,s*26)
      }
      b.slot(d+67,106,34,7,29)
      b.screw(d+room*.56,112,18,3)
      if(b.fine){
        for(let j=0;j<6;j++)b.slab(neck-9-j*4,86,1.8,41,41,j%2?steel:ink,0,13)
        for(const s of sides)for(let i=0;i<4;i++)b.strip(d+room*.487+i*8,82,3,12,2,tint(c,.73),s*32,.3)
      }
    }
  }
  const height=bottom-53
  b.slab(d-4,53+height/2,19,height,54,rubber,0,6)
  if(b.near){
    b.slab(d+3,53+height/2,4,height+2,56,carbon,0,4)
    if(b.fine)for(let i=0;i<10;i++)b.slab(d-14,61+(height-16)*i/9,3,5,42,black)
  }
}

// A swept handle, finger saddle, textured palm pads and open trigger bow.
export function grip(b,style='ar',d=222,h=122,c=poly){
  const vertical=style==='straight'||style==='pdw'
  const rise=vertical?10:style==='ergo'?35:28
  const t=d-rise
  b.finish(.83,.05)
  b.face([[d-33,h-8],[d+31,h-8],[d+21,h+31],[t+22,h+121],[t+30,h+132],[t-28,h+132],
    [t-31,h+114],[d-21,h+35],[d-35,h+18]],44,c,5)
  if(b.near){
    const pad=[[d-18,h+40],[d+14,h+34],[t+13,h+114],[t-21,h+117]]
    for(const s of sides)b.face(pad,2.5,tint(c,.78),1,s*22)
    b.slab(t,h+131,56,7,47,tint(c,.76))
    if(b.fine){
      for(let j=0;j<13;j++)for(const s of sides){
        const k=j/13
        b.strip(d-4-rise*k*.93,h+42+j*5.55,27,1.45,1.85,tint(c,1.19),s*23,-.16)
      }
      for(let i=0;i<3;i++)b.strip(d+18-rise*.76*i/3,h+40+i*23,9,6,36,tint(c,1.08))
      b.screw(d-6,h+25,22,3.2)
    }
  }
}
export function trigger(b,d=222,h=122,width=97,c=carbon){
  const e=d+width+20
  b.finish(.52,.69)
  if(!b.mid)return
  b.face([[d+16,h+24],[d+43,h+30],[e-14,h+30],[e-7,h+20],[e-7,h-12],[e+1,h-13],
    [e+1,h+25],[e-9,h+39],[d+23,h+39]],18,c,1.6)
  if(b.near){
    b.face([[d+39,h-7],[d+54,h-7],[d+45,h+8],[d+45,h+15],[d+54,h+24],[d+48,h+24],
      [d+37,h+15],[d+36,h+9]],10,black,1.2)
    b.screw(d+30,h+31,10,2.4)
  }
}
export function rail(b,from,to,h=45,x=0){
  const length=to-from
  b.finish(.53,.62)
  b.slab((from+to)/2,h+5,length,10,33,black,x,2)
  if(!b.near)return
  const pitch=b.fine?14.6:25
  for(let i=0;i<Math.floor(length/pitch);i++){
    const d=from+pitch*(i+.5)
    if(b.fine)b.block(x*.001,-(h-.5)*.001,-d*.001,.041,.008,.009,i%4===2?steel:carbon,.002,true)
    else b.slab(d,h,16,7,39,carbon,x)
    if(b.hero&&i%4===3)b.slab(d,h-4.58,3,.4,6,edge,x-11,0)
  }
}
export function backup(b,d,h=39,wide=false){
  if(!b.near)return
  b.slab(d,h-4,wide?62:39,10,49,poly)
  b.slab(d-1,h-10,35,6,38,carbon)
  b.tubeX(d-19,h-5,49,6,black)
  if(!b.fine)return
  for(const s of sides){
    b.slab(d+3,h-14,29,6,6,steel,s*16)
    b.tubeX(d-19,h-5,8,6.5,steel,s*14)
    b.tubeY(d-6,h-17,1,2,black,s*16,8)
    b.tubeZ(d-26,h-5,3,2.2,nickel,s*19,8)
  }
  for(let i=0;i<6;i++)b.slab(d-11+i*4.6,h-14,2.6,2,22,steel,0,.8)
}
export function gasBlock(b,d,h=85,high=false){
  b.slab(d,h-8,39,55,41,black,0,7)
  if(high){
    b.strip(d-41,h-35,76,11,17,carbon,0,-.76)
    b.strip(d-5,h-42,55,14,19,carbon,0,-1.52)
    b.slab(d-12,h-62,24,10,25,carbon)
    for(const s of sides)b.slab(d-12,h-67,12,11,5,carbon,s*10)
    b.slab(d-12,h-68,4,8,3,black)
  }
  if(!b.near)return
  b.tubeX(d,h+13,47,4,steel)
  b.tubeZ(d+17,h-27,11,8,carbon)
  b.screw(d-9,h-15,21,3.6)
}
export function nose(b,d,h,end,r=13){
  b.finish(.45,.81)
  const len=end-d
  b.tubeZ((d+end)/2,h,len,r,carbon)
  if(!b.near||len<22)return
  b.lathe(h,[[end,r],[end-5,r+1,steel],[end-13,r+1,carbon],[end-18,r,black],[d+8,r,black],[d+6,r+2,steel],[d,r+2,carbon]])
}
export function magBox(b,d,h,depth,height,width,style='stanag',color=carbon,curve=0,rake=0){
  const {slots,mag}=b.gun,fast=slots.feed==='fast'
  const ext=slots.feed==='extended'?mag/PLATFORMS[b.gun.id].mag:1
  const count=style==='stanag'?3:style==='smg'?2:4
  const bottom=h+height*ext
  const path=(t,offset=0)=>[d+rake*t+curve*t*t+offset,h+t*height*ext-(rake+2*curve*t)*offset/(height*ext)]
  const profile=(left,right,start=0,end=1)=>{
    const p=[],n=curve&&b.near?6:1
    for(let i=0;i<=n;i++)p.push(path(start+(end-start)*i/n,right))
    for(let i=n;i>=0;i--)p.push(path(start+(end-start)*i/n,left))
    return p
  }
  b.finish(style==='poly'?.74:.52,style==='poly'?.09:.58)
  b.face(profile(-depth/2,depth/2),width,color,4)
  b.strip(d+rake+curve,bottom,depth+8,11,width+5,rubber,0,-Math.atan((rake+2*curve)/(height*ext)))
  if(b.near){
    for(const s of sides){
      const dark=tint(color,.63),rim=tint(color,1.28)
      if(style==='poly'||style==='smg'){
        b.face(profile(-depth*.42,depth*.42,.26,.43),3,dark,1,s*width/2)
        if(b.fine)for(let i=0;i<3;i++)b.face(profile(-depth*.47,depth*.47,.56+i*.142,.607+i*.142),4.2,rim,1,s*width/2)
      }
      for(let i=0;i<count;i++){
        const x=(i+.5-count/2)*depth/(count+1),t=depth*.045
        b.face(profile(x-t,x+t,style==='poly'?.42:.19,.92),3.8,tint(color,i%2?1.23:1.3),1.4,s*width/2)
      }
      if(b.hero&&style==='poly'){
        b.face(profile(-depth*.22,depth*.22,.46,.78),1.7,ink,.4,s*(width/2+2.2))
        b.face(profile(-depth*.2,depth*.2,.47,.77),1.5,0x564e39,.2,s*(width/2+2.65))
        for(let i=0;i<4;i++)b.face(profile(-depth*.175,depth*.175,.51+i*.058,.538+i*.058),.8,brass,.3,s*(width/2+3.3))
      }
    }
    if(b.fine)b.label(d+curve*.14,h+height*.325,width/2+2,String(mag),7,edge)
  }
  if(fast)pullTab(b,d+rake+curve,bottom,width)
}
export function pullTab(b,d,h,w){
  b.finish(.81,.05)
  b.slab(d,h+3,40,16,w+9,olive)
  for(const s of sides)b.bar([d+s*15,h+4,0],[d+s*11,h+31,0],5,olive)
  b.slab(d,h+31,28,9,11,olive)
}
