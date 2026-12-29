// Alpine joinery is sized off the existing walls and gable slopes. These
// pieces never consume a scenery roll or become projectile surfaces.
import {PI} from '../world.js'
import {PLANK,STEEL,ROCK,TILE,FLAT,LAMP} from '../scenery.js'
import {tint} from '../mesh.js'
import {art,panel} from './paint.js'

const sides=[-1,1],iron=0x343734,copper=0x997055,oak=0x694632,cream=0xe0c6a2

export function glazing(b,x,y,z,w,h,yaw,lit,church){
  // Keep the two-triangle glass in the facade at valley distances.
  panel(b,lit?art.amber:art.window,x,y,z,w,h,yaw)
  if(church){
    const f=b.fine()
    const dx=Math.sin(yaw),dz=Math.cos(yaw)
    for(const sign of sides){
      f.use(ROCK).box(x+dx*.03,y+sign*(h*.5+.079),z+dz*.03,w+.34,.135,.2,cream,0,yaw)
    }
    // Lancet tracery on the long windows, behind the raised mullions.
    if(h>2)panel(f,art.rose,x+dx*.014,y+.68,z+dz*.014,.68,.68,yaw,0xffffff,0,0,12)
  }
}
export function alpineTrim(b,k,w,d,h,wall,roof){
  const f=b.fine(),close=b.detail()
  const chapel=k==='chapel',barn=k==='barn',hut=k==='shed'
  const half=w/2,z=d/2,slope=chapel?.64:.425
  const peak=h+half*Math.tan(slope),eave=h-.54*Math.tan(slope)
  const stain=chapel?0x847769:barn?0x593329:0x4f352a
  const accent=wall===0xb78f70?0x516959:wall===0xc7baa4?0x7b4030:0x395253
  for(const side of sides){
    // Copper gutter, rafter ends, and the shoe at the foot of the pipe.
    const edge=side*(half+.545),x=side*(half+.121),back=-z+.36
    f.use(STEEL).rod(edge,eave-.094,-z-.6,edge,eave-.094,z+.6,.098,copper,1,6,true)
    f.rod(x,.28,back,x,eave-.47,back,.06,copper,1,6,true)
    f.rod(x,eave-.47,back,edge,eave-.12,back,.06,copper,1,6,true)
    close.use(STEEL).rod(x,.28,back,x+side*.18,.145,back,.062,iron,1,5,true)
    for(const y of [.65,eave-.68])close.box(x,y,back,.155,.063,.171,iron)
    const steps=Math.ceil(d/1.21)
    for(let j=0;j<=steps;j++){
      const zz=d*(j/steps-.5)
      close.use(PLANK).box(side*(half+.234),eave-.09,zz,.54,.158,.131,stain,0,0,-side*slope,5)
    }
    // Boxed eaves, fascia and the shadow line immediately underneath.
    f.use(PLANK).box(side*(half+.022),h-.37,0,.129,.228,d+.14,stain)
    f.box(side*(half+.1),h-.465,0,.042,.048,d+.15,tint(oak,1.33),0,0,0,1)
    for(const face of sides){
      const len=(half+.575)/Math.cos(slope)
      f.use(PLANK).box(side*(half+.55)/2,(peak+eave)/2-.073,face*(z+.588),len,.204,.107,stain,0,0,-side*slope)
      close.use(PLANK).box(side*(half+.55)/2,(peak+eave)/2-.131,face*(z+.648),len,.052,.022,cream,0,0,-side*slope,4)
      if(!chapel){
        const length=half*(barn?.64:.54),rise=(peak-h)*.53
        f.box(side*length*.5,h+rise*.5+.022,face*(z+.109),Math.hypot(length,rise),.12,.12,oak,0,0,side*Math.atan2(rise,length))
        f.box(side*length,h+rise*.5,face*(z+.116),.118,rise,.137,stain)
      }else{
        // Alternating dressed corner stones against rough plaster.
        for(let i=0;i<8;i++){
          const q=i%2?.407:.247
          close.use(ROCK).box(side*(half-q/2+.128),.994+i*.57,face*(z-.075),q,.535,.39,tint(cream,.89+.054*(i%3)))
        }
      }
    }
    if(!chapel){
      const y=peak-.412
      f.use(PLANK).box(0,y,side*(z+.126),.465,.465,.11,stain,0,0,PI/4)
      f.use(FLAT).box(0,y,side*(z+.19),.278,.278,.048,cream,0,0,PI/4)
      close.use(FLAT).box(0,y,side*(z+.22),.161,.161,.042,accent,0,0,PI/4)
    }
    if(!barn&&!chapel){
      for(let zz=-z+1.4;zz<z-.6;zz+=2.58){
        for(const a of sides){
          const u=zz+a*.824
          if(Math.abs(u)>z-.23)continue
          f.use(PLANK).box(side*(half+.082),1.88,u,.103,1.48,.392,accent)
          panel(f,art.shutter,side*(half+.143),1.88,u,.351,1.39,side*PI/2,tint(accent,1.65))
        }
      }
    }
  }
  if(chapel){steeple(b,f,close,z);return}
  // Stone flue with an open, soot-dark cap.
  f.use(ROCK).box(-w*.28,h+2.122,-d*.28,.554,.09,.55,0x392f2a)
  for(const s of sides)f.use(TILE).tube(-w*.28+s*.126,h+2.29,-d*.28,.122,.34,0x9a5341,.86,7)
  if(barn){
    // Sliding split leaf with a black track and a braced lower door.
    f.use(STEEL).box(0,3.34,z+.37,5.28,.127,.112,iron)
    for(const side of sides){
      const x=.858*side
      f.use(PLANK).box(x,1.605,z+.254,1.692,3.126,.076,0x85513c)
      for(const dx of [-.775,.775])f.box(x+dx,1.62,z+.315,.117,3.09,.108,0xa67551)
      for(const y of [.136,1.56,3.086])f.box(x,y,z+.32,1.62,.113,.134,0xac8056)
      for(const [y,ang] of [[.833,-.752],[2.31,.78]])f.box(x,y,z+.345,2.014,.135,.094,0xa77c58,0,0,side*ang)
      for(const dx of [-.57,.57]){
        close.use(STEEL).box(x+dx,3.18,z+.403,.083,.39,.071,iron)
        close.tube(x+dx,3.36,z+.435,.092,.087,0x5c594c,1,8,PI/2)
      }
      close.use(STEEL).box(side*.183,1.254,z+.411,.053,.38,.071,iron)
    }
  }else{
    // A small pitched porch shelters the door without adding posts.
    const canopy=hut?1.87:2.32
    f.use(TILE).box(0,2.733,z+.471,canopy,.125,1.007,roof,.285)
    f.use(PLANK).box(0,2.563,z+.947,canopy+.074,.153,.12,oak)
    for(const side of sides){
      const x=side*(canopy*.5-.21)
      f.box(x,2.327,z+.393,.107,.113,.872,oak,-.663)
      f.box(x,2.306,z+.096,.118,.709,.149,stain)
      f.use(STEEL).box(-.415,1.193+side*.764,z+.297,.259,.069,.062,iron)
    }
    if(!hut)for(const side of sides){
      const x=side*w*.31
      for(const sign of sides)panel(f,art.shutter,x+sign*.86,2.01,z+.161,.377,1.462,0,tint(accent,1.63))
      f.use(PLANK).box(x,1.061,z+.32,1.46,.287,.29,oak)
      f.box(x,1.21,z+.32,1.49,.053,.33,tint(oak,1.32))
      // Geranium clusters in the chalet window boxes.
      for(let j=-2;j<=2;j++){
        const a=x+j*.26
        close.use(FLAT).oval(a,1.248,z+.341,.202,.12,.142,j%2?0x4f632b:0x647433)
        close.oval(a+.052,1.345+.055*Math.sin(a*14),z+.417,.091,.086,.08,j%2?0xe8bc7e:0xce4535)
      }
    }
  }
}

function steeple(main,f,b,z){
  panel(main,art.rose,0,4.59,z+.221,1.218,1.218,0,0xffffff,0,0,24)
  f.use(ROCK).tube(0,9.133,4.874,.657,.186,cream,1,20,PI/2)
  panel(main,art.clock,0,9.133,4.976,1.172,1.172,0,0xffffff,0,0,24)
  for(const s of sides){
    panel(main,art.clock,s*1.49,9.133,3.37,1.175,1.175,s*PI/2,0xffffff,0,0,20)
    for(const t of sides){
      const x=s*1.396,zz=3.37+t*1.396
      f.use(ROCK).box(x,9.94,zz,.236,3.43,.236,cream)
      f.box(x,11.47,zz,.343,.241,.35,cream)
      f.use(STEEL).tube(x,12.077,zz,.173,.668,0x8b6740,.13,6)
      b.use(STEEL).oval(x,12.459,zz,.083,.129,.083,0xe2bf69)
    }
    f.use(ROCK).box(s*1.386,4.184,z+.046,.374,3.255,.274,cream)
    f.box(s*1.386,5.584,z+.085,.544,.242,.391,0xab9479)
  }
  for(const [y,w] of [[8.17,3.12],[9.82,3.09],[11.63,3.19]])f.use(ROCK).box(0,y,3.37,w,.151,w,cream)
  f.use(STEEL).oval(0,15.932,3.37,.182,.224,.182,0xd5a244,true)
  // A brass rim, wire cage and luminous core for the original lantern.
  for(const y of [1.806,2.053])b.use(STEEL).tube(1.338,y,z+.365,.142,.033,0xa88147,1,8)
  b.use(LAMP).oval(1.338,1.922,z+.431,.061,.101,.064,0xffe3a5)
  for(const s of sides)b.use(STEEL).box(1.338+s*.103,1.93,z+.345,.02,.245,.024,iron)
}
