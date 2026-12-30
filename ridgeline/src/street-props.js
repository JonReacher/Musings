// Street kit. The same transforms build the thumbnail, world mesh and
// projectile surfaces. Decorative fragments use a private random stream.
import {BARK,FLAT,GLASS,LAMP,PLANK,ROCK,SLATE,STEEL,STONE} from './scenery.js'
import {tint} from './mesh.js'
import {sandbag} from './high/streets.js'

const pi=Math.PI,tau=pi*2
const brick=[0x884631,0x966550,0xb1866a,0x8e8171,0xafa28e,0x615c51]
const soot=0x272421,iron=0x423f38
const mix=(a,b,q)=>a+(b-a)*q

function barricade(b,rnd,high){
  b.use(FLAT)
  for(let row=0;row<5;row++){
    const n=row%2?6:5
    for(let j=0;j<n;j++){
      const a=Math.max(-2.06,(j-n/2)*.82),u=Math.min(2.06,(j+1-n/2)*.82)
      const w=u-a,x=(u+a)/2+.03*(rnd()-.5),y=.086+row*.231,z=(rnd()-.5)*.075
      const col=tint(row===4?0xa39570:0x958763,.82+rnd()*.23),rot=(rnd()-.5)*.15
      if(b.high)sandbag(b,x,y,z,w,col,rot,(j+row*2)%5===1)
      else b.oval(x,y,z,w*.72,.195,.427,col,false,0,rot,0)
      if(high){
        const seam=b.fine().use(PLANK)
        for(const side of [-1,1]){
          seam.rod(x-w*.31,y-.03,z+side*.294,x,y-.04,z+side*.36,.011,tint(col,.65),1,4)
          seam.rod(x,y-.04,z+side*.36,x+w*.29,y-.025,z+side*.29,.011,tint(col,.65),1,4)
        }
        seam.box(x-w*.43,y+.025,z+.06,.082,.19,.4,tint(col,1.03),0,rot,.23)
      }
    }
  }
}
export function rubbleCore(mat){
  mat.oval(-.28,.15,.05,1.96,.91,1.27,0x756b60,false,.07,-.08,-.1)
  mat.oval(.99,.11,-.22,1.19,.79,.96,0x80786e,false,-.14,.23,.19)
}
function rubble(b,rnd,high){
  rubbleCore(b.use(ROCK))
  b.use(STONE)
  for(let i=0;i<(high?53:17);i++){
    const a=rnd()*tau,r=Math.sqrt(rnd()),x=Math.cos(a)*r*1.9,z=Math.sin(a)*r*1.13
    const h=(1-r*r)*.92+(i<9?.17:.02)+rnd()*.1
    const size=i<9?.45+rnd()*.41:.22+rnd()*.29
    b.box(x,h,z,size,size*(.31+rnd()*.25),size*.62,brick[i%brick.length],rnd()-.55,rnd()*pi,rnd()*1.5-.8)
  }
  b.use(PLANK).box(-.52,.82,-.12,2.6,.15,.18,0x523d2c,0,.49,.34)
  b.box(.35,.71,.34,2.1,.22,.21,0x805d43,.05,-.38,-.48)
  if(high){
    const fine=b.fine().use(STEEL)
    for(let i=0;i<4;i++)fine.rod(.8+i*.21,.37,.27,1.2+i*.18,1.09-i*.07,.12,.022,0x593c31)
  }
}
function hedgeTrap(b,high){
  b.use(STEEL)
  // Three crossed angle irons meet at the fastening plate.
  for(const a of [-pi*.25,pi*.25]){
    b.box(0,.66,0,.16,2.18,.064,iron,0,0,a)
    b.box(0,.66,.068,.06,2.18,.166,tint(iron,.8),0,0,a)
  }
  b.box(0,.66,0,.17,.063,1.91,iron)
  b.box(.06,.71,0,.054,.16,1.91,tint(iron,1.1))
  for(const s of [-1,1]){
    b.box(0,.66,.179*s,.45,.45,.038,0x583e2d,0,0,.17)
    if(high)for(const x of [-.13,.13])for(const y of [-.13,.13])
      b.fine().tube(x,.66+y,s*.22,.041,.052,0x827b6d,1,6,pi/2)
  }
}
function saloon(b,high){
  // Abandoned period car. Windows are open and the chassis stays below
  // the roof line. The engine, boot and doors still stop projectiles.
  const paint=0x4e5149,rust=0x764b34,chrome=0x9f9b87,rubber=0x262724
  b.use(STEEL)
  b.box(0,.425,0,1.68,.46,4.1,0x403b32)
  b.box(0,.674,1.26,1.38,.6,1.49,paint)
  b.box(0,.625,-1.62,1.67,.43,.84,rust,-.15)
  b.box(0,1.518,-.43,1.49,.13,1.9,tint(paint,.72),.028,.02,-.03)
  b.box(0,.49,-.37,1.58,.43,2.08,soot)
  for(const s of [-1,1]){
    for(const z of [-1.37,1.37]){
      b.use(FLAT).tube(.835*s,.333,z,.368,.295,rubber,1,12,0,0,pi/2)
      b.use(STEEL).tube(.986*s,.333,z,.212,.022,0x704b34,1,10,0,0,pi/2)
      b.tube(1.008*s,.333,z,.078,.048,0x303129,1,7,0,0,pi/2)
      b.box(s*.821,.741,z,.39,.112,1.01,paint)
      if(high)for(const q of [-1,1])b.box(s*.821,.612,z+q*.52,.38,.118,.394,tint(paint,.8),q*.87)
    }
    b.box(s*.853,.42,0,.246,.112,1.92,rust)
    b.box(s*.76,.694,-.32,.122,.488,2.03,paint)
    b.rod(s*.738,.884,.725,s*.676,1.503,.402,.063,paint)
    b.rod(s*.74,.91,-1.54,s*.682,1.466,-1.28,.071,paint)
    b.rod(s*.76,.91,-.38,s*.714,1.47,-.38,.047,rust)
    b.tube(s*.692,.83,1.967,.148,.18,0x383428,1,10,pi/2)
    b.use(GLASS).tube(s*.692,.83,2.073,.11,.04,s>0?0x75644d:0xb9ab88,1,9,pi/2)
    b.use(STEEL).box(0,.32,s*2.111,1.93,.12,.14,chrome,0,s*.045,.07)
    b.use(PLANK).box(0,.912,s*.497-.36,1.26,.455,.165,0x50372d,-.16)
    if(high){
      const f=b.fine().use(STEEL)
      for(const z of [-.54,.39])f.box(.835*s,.83,z,.049,.045,.154,chrome)
      for(let i=0;i<9;i++)f.box(s*.705,.819,1.26+i*.062,.029,.202,.027,soot,.18)
      f.box(s*.78,.94,-.369,.038,.04,1.986,chrome)
      f.box(s*.834,.662,-.374,.03,.55,.028,soot)
    }
  }
  b.use(STEEL).box(0,.741,2.021,.831,.565,.112,0x22231d)
  b.box(0,.966,1.307,1.36,.091,1.527,rust,-.066,0,.019)
  if(high){
    const f=b.fine().use(STEEL)
    for(let i=-6;i<=6;i++)f.box(i*.06,.723,2.081,.021,.471,.034,chrome)
    for(const x of [-.418,.418])f.box(x,.72,2.08,.052,.53,.031,chrome)
    f.box(0,.505,-2.079,.406,.123,.032,0x8c8874)
    f.rod(.77,1,.646,.924,1.189,.641,.015,chrome)
    f.oval(.929,1.201,.639,.073,.092,.024,0x6a7773)
  }
}
function post(b,broken,high){
  if(broken){
    b.use(BARK).rod(0,-.38,0,.11,2.843,0,.207,0x674936,.72)
    for(let i=0;i<6;i++){
      const a=i*2.4
      b.rod(.11+.117*Math.cos(a),2.72,.119*Math.sin(a),.08+.2*Math.cos(a),3.14+.31*Math.sin(a),.19*Math.sin(a),.073,0x977656,.08,4)
    }
    b.use(PLANK).box(.07,2.238,.18,2.17,.159,.14,0x48342a,0,0,-.46)
    if(high)for(let j=0;j<2;j++){
      const x=j?1:-.87,y=j?1.91:2.87
      b.use(GLASS).tube(x,y,.18,.076,.177,0x586c5c)
      b.fine().use(STEEL).rod(x,y,.18,x+.072,y-.972,.226,.022,soot)
      b.fine().rod(x+.072,y-.972,.226,x-.064,.45+j*.35,.279,.022,soot)
    }
    return
  }
  const metal=0x37443c
  b.use(STEEL).tube(0,1.85,0,.089,4.25,metal,.67,8)
  b.tube(0,.17,0,.202,.63,metal,.73,8)
  for(const y of [.47,.61,3.63,3.88])b.tube(0,y,0,y<1?.174:.116,.085,metal,.95,10)
  b.tube(0,3.999,0,.1,.244,metal,2.1,6)
  b.use(b.night?LAMP:GLASS).tube(0,4.29,0,.18,.387,b.night?0xffdda3:0xd8d6c2,1.27,6)
  b.night?.add(b,'road',0,4.33,0)
  b.use(STEEL).tube(0,4.593,0,.302,.219,metal,.1,6)
  b.oval(0,4.756,0,.059,.075,.059,metal)
  if(high)for(let i=0;i<6;i++){
    const x=Math.cos(i*pi/3),z=Math.sin(i*pi/3)
    b.fine().rod(.18*x,4.068,.18*z,.247*x,4.516,.247*z,.018,metal,1,4)
  }
}
function embers(b,rnd,high){
  b.use(SLATE).oval(0,.018,0,.96,.113,.715,soot)
  for(let i=0;i<(high?20:6);i++){
    const a=rnd()*tau,r=rnd()*.64,x=r*Math.cos(a),z=r*.77*Math.sin(a)
    b.use(i%2?PLANK:ROCK).box(x,.096+rnd()*.094,z,.226+rnd()*.486,.186,.215,i%2?0x362b21:0x46423d,rnd()-.46,a,rnd()-.5)
  }
}
// Lay loose stones on the actual reshaped surface. Use short triangular
// pieces so there is no rigid disc spanning a hollow or a raised bank.
function earth(b,rnd,high,ground,raised){
  const soil=raised?0x8b704e:0x4e4333,n=high?32:18
  ground??=()=>0
  b.use(ROCK)
  function edge(i,t){
    const a=i*tau/n,c=Math.cos(a),s=Math.sin(a)
    const r=raised?5.74/Math.max(Math.abs(c),Math.abs(s)):4.1+.27*Math.sin(a*5)
    const x=c*r*t,z=s*r*t
    return [x,ground(x,z)+.041,z]
  }
  for(let i=0;i<n;i++){
    // The terrain renderer paints the actual graded surface. Only the
    // isolated studio cutout needs a disc.
    if(b.catalog)for(const [u,v] of [[0,.28],[.28,.58],[.58,.78],[.78,1]]){
      const p=edge(i,u),q=edge(i+1,u),a=edge(i,v),d=edge(i+1,v)
      const color=tint(soil,mix(.72,1.36,u)*(.97+.06*rnd()))
      if(u)b.tri(...p,...q,...a,color)
      b.tri(...a,...q,...d,color)
    }
    const [x,y,z]=edge(i,.76+rnd()*.24)
    const r=.12+rnd()*.27
    b.oval(x,y,z,r,r*.67,r*.95,tint(soil,.89+rnd()*.62))
  }
}
// Armour plates hug the earthwork. Keep the service hatch and the
// drain covers flush so they never imply hard cover above the roof.
function casemate(b,rnd,high,ground){
  const y=(x,z)=>b.catalog||!ground?-5*Math.max(0,(Math.max(Math.abs(x),Math.abs(z))-4)/6):ground(x,z)
  const vertex=(x,z)=>[x,y(x,z)+.055,z]
  b.use(STONE)
  for(let x=-10;x<10;x+=2)for(let z=-10;z<10;z+=2){
    const p=vertex(x,z),q=vertex(x+2,z),t=vertex(x,z+2),u=vertex(x+2,z+2)
    const edge=Math.max(Math.abs(x+1),Math.abs(z+1))
    const color=tint(edge===5?0x58534d:edge>5?0x807d71:0x979688,.89+.17*rnd())
    // Preserve the ground mesh diagonal after a quarter turn.
    if(Math.abs(b.location.elements[0])<.01){
      b.tri(...p,...t,...u,color)
      b.tri(...p,...u,...q,color)
    }else{
      b.tri(...p,...t,...q,color)
      b.tri(...u,...q,...t,color)
    }
  }
  b.use(STEEL).box(0,.073,0,1.9,.08,1.9,iron)
  b.box(0,.119,0,1.61,.049,1.61,0x546353)
  if(high)for(let i=-4;i<=4;i++)b.box(i*.144,.154,0,.076,.03,1.15,iron)
  for(const s of [-1,1]){
    b.box(.82*s,.145,0,.094,.088,.52,soot)
    if(high){
      for(let j=-3;j<=3;j++)b.box(3*s,y(3*s,j*.17)+.076,j*.17,.79,.04,.1,soot)
    }
  }
}
export function streetProp(b,k,rnd,high,ground){
  switch(k){
    case 'casemate':casemate(b,rnd,high,ground);break
    case 'rubble':rubble(b,rnd,high);break
    case 'sandbags':barricade(b,rnd,high);break
    case 'wreck':saloon(b,high);break
    case 'hedgehog':hedgeTrap(b,high);break
    case 'wire':case 'lampPost':post(b,k==='wire',high);break
    case 'blaze':embers(b,rnd,high);break
    case 'crater':case 'redoubt':earth(b,rnd,high,ground,k==='redoubt');break
    default:return false
  }
  return true
}
