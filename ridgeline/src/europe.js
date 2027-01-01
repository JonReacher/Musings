// European street fronts. Like the Siesta kit, the renderer and projectile
// tracer instantiate these same panels. The downstairs sashes are open.
import {Matrix4} from 'three'
import {europeanForm} from './europe-types.js'
import {previewRoom} from './rooms.js'
import {PLASTER,STONE,PLANK,STEEL,GLASS,LIT_GLASS,FLAT} from './scenery.js'
import {tint} from './mesh.js'
import {paint} from './village.js'
import {roofline} from './europe-roofs.js'
import {streetFace,townFront} from './high/europe.js'
import {art,panel as enamel} from './high/paint.js'
import {facade,timbers} from './street-wear.js'

const sides=[-1,1],char=0x403837,iron=0x292e32,cream=0xdbcdaf,stone=0xb9ad9e
// Limewash, painted joinery, hung tiles. Keep the regional materials on
// the architecture even when an editor places it outside a preset map.
const colors=[
  [0xc9c3ab,0x435d68,0x596573],[0xc7b599,0x4c6657,0x84574c],
  [0xacae99,0x5c413c,0x685453],[0xb39786,0x3c515a,0x4c5663],
  [0xb9ad98,0x434940,0x6c534b],[0xafbeb9,0x4d4954,0x7a4f40],
  [0xaf957c,0x3c5050,0x506471],[0xd6cab1,0x78463f,0x96654a]
]
function palette(plan,region){
  const {family,variant,home}=plan
  let [wall,trim,roof]=colors[variant]
  if(family==='factory')[wall,trim,roof]=[0x88594c,0x453e3b,0x606963]
  if(family==='warehouse')[wall,trim,roof]=[0x937564,0x465c57,0x60656a]
  if(family==='church')[wall,trim,roof]=[0xb6a997,0x72645c,0x485865]
  if(home){
    if(region==='country')[wall,trim,roof]=[variant%2?0xd1c0a5:0xb5a995,0x47563f,0x93604e]
    if(region==='coast'||region==='tropical')[wall,trim,roof]=[0xdce2cb,0x345c6b,0x8a5e52]
    if(region==='desert')[wall,trim,roof]=[0xd4c1a2,0x7b4e3d,0xa58367]
    if(region==='alpine'||region==='forest'||region==='snow')[wall,trim,roof]=[0xd9cfac,0x754332,0x4d4a47]
  }
  return {wall,trim,roof,snow:region==='snow'}
}

function plasterScar(b,x,y,z,w,h,reverse){
  // A fan of torn render around an exposed patch of the brick substrate.
  const color=0x7b564b,dx=reverse?-w:w
  const p=[[0,0],[.27,.09],[.35,.31],[.72,.42],[.66,.61],[1,.78],[.38,.84],[.21,1],[0,.91]]
  b.use(PLASTER)
  for(let i=1;i<p.length-1;i++){
    const [a,c]=p[reverse?i+1:i],[e,f]=p[reverse?i:i+1]
    b.tri(x,y,z,x+a*dx,y+c*h,z,x+e*dx,y+f*h,z,color)
  }
  const flat=b.fine().use(FLAT)
  for(let i=0;i<4;i++){
    const span=[.28,.49,.57,.43][i]
    flat.box(x+dx*span*.5,y+h*(.26+i*.17),z+.01,w*span,.022,.016,0xac927f,0,0,0,4)
  }
}
function brokenFrame(b,x,lo,hi,mid,w,depth,high){
  // Lost sash. Recess the remaining rails into the opening so the view
  // through the upper room is the same from the alley and the street.
  b.use(PLANK)
  const h=hi-lo
  for(const s of sides)b.box(x+s*(w/2-.049),(lo+hi)/2,mid,.136,h,depth+.09,char)
  b.box(x,hi-.034,mid,w,.132,depth+.19,0x544036)
  b.box(x,lo+.014,mid,w+.31,.118,depth+.23,0x6e5547)
  b.box(x-.206,lo+h*.177,mid+.048,.082,h*.52,.114,char,0,0,.61)
  if(high){
    b.box(x+w*.337,hi-.237,mid-.24,.168,.654,.187,0x684d3c,0,.1,.42)
    b.use(STEEL).box(x-w*.34,hi-.147,mid-.243,.263,.053,.037,iron)
  }
}
function panel(b,plan,f,colors,high){
  const {spans,windows,z,depth,r,top,gap}=f,{wall,trim}=colors
  const {h,home,hall,upper,damage,family}=plan
  const church=family==='church',shop=family==='shop',work=shop&&r===0
  const mid=z-depth/2,material=home?PLASTER:STONE
  function fill(a,c,lo,hi,col=wall){
    const d=c-a,height=hi-lo
    if(d<.001||height<.001)return
    b.use(material,hall?.6:1)
    if(d>.43&&height>1.5)b.solid((a+c)/2,(lo+hi)/2,mid,d,height,depth,col)
    else b.box((a+c)/2,(lo+hi)/2,mid,d,height,depth,col)
  }
  function course(a,c,y,d,thickness,col,surface=STONE){
    b.use(surface).box((a+c)/2,y,mid,c-a,d,depth+thickness,col)
  }
  for(const span of spans){
    const {a,b:end,h:height,broken}=span
    let from=a
    for(const {x,w,bottom,top:y} of windows){
      if(x<=a||x>=end)continue
      fill(from,x-w/2,-.19,height)
      fill(x-w/2,x+w/2,-.19,bottom)
      if(home&&height===h&&(damage===2||damage&&r===2&&x<0)){
        const lo=upper+.36,hi=h-.572
        fill(x-w/2,x+w/2,y,lo)
        fill(x-w/2,x+w/2,hi,height)
        brokenFrame(b,x,lo,hi,mid,w,depth,high)
      }else fill(x-w/2,x+w/2,y,height)
      from=x+w/2
    }
    fill(from,end,-.19,height,broken?tint(wall,.75+.12*Math.sin(a*33)):wall)
    course(a,end,.078,.34,.068,home?0x88796c:0x70655b)
    if(broken){
      const c=(a+end)/2
      b.use(STONE,.38).box(c,height-.04,mid,end-a,.16,depth+.048,0x694b43)
      b.use(STONE,.4).box(c-.06,height+.064,mid,.59*(end-a),.16,depth*.88,0x896556,.08,.16,.19)
      if(high){
        b.box(c+.097,height+.033,mid+.07,.41*(end-a),.137,.22,0x9f8675,-.19,-.16,-.38)
        if(height>1.5)plasterScar(b,a,height-1.28,z+.011,(end-a)*.94,.95,false)
      }
      continue
    }
    if(home){
      course(a,end,.396,.37,.039,work?trim:tint(wall,.78),work?PLANK:PLASTER)
      course(a,end,.605,.084,.104,work?trim:stone)
    }
    if(height<h){
      course(a,end,height-.07,.15,.05,0x6f5952)
      for(let i=0;i<4;i++){
        const size=(end-a)*.247
        b.use(STONE).box(a+size*(i+.5),height+.088*i,mid,size,.16+.18*i,depth,0x75554a)
      }
    }
    if(damage===2&&height===h){
      const n=Math.ceil(end-a),length=(end-a)/n
      for(let i=0;i<n;i++){
        const x=a+(i+.5)*length,u=.08+.238*Math.abs(Math.sin(i*5+r))
        b.use(STONE).box(x,h+u*.438,mid,length,u,depth,0x68534c)
        if(high)b.box(x+.049,h+u,mid,length*.46,.169,depth*.86,0x865e4d,0,.117,i*.04)
      }
      if(high)plasterScar(b,end-.04,h-1.863,z+.009,.59,1.834,true)
    }
    if(high&&hall){
      const f=b.fine().use(FLAT)
      for(let y=.45;y<height-.12;y+=.225){
        if(windows.some(win=>win.x>a&&win.x<end&&y>win.bottom&&y<win.top))continue
        f.box((a+end)/2,y,z+.009,end-a,.014,.014,tint(wall,1.25),0,0,0,4)
      }
    }
  }
  if(f.lintel)fill(-gap/2,gap/2,top,h)
  const whole=!damage||damage===1&&(r===1||r===2)
  const a=-f.width/2,end=whole?-a:r===0&&damage===1?gap/2+.32:null
  if(end!==null){
    course(a,end,h-.136,.25,.167,hall?0x6e574c:stone)
    if(high)course(a,end,h-.31,.069,.092,home?cream:tint(wall,.76))
    if(home){
      course(a,end,upper,.181,.123,work?trim:stone)
      if(high)course(a,end,upper+.135,.075,.073,cream)
    }
    if(!r||r===2){
      for(const s of sides){
        if(s>0&&!whole)continue
        const x=s*(-a-.157)
        b.use(material).box(x,h*.5,z+.057,.34,h,.145,hall?tint(wall,.77):stone)
        if(high)for(let i=0;i<10;i++){
          b.box(x-s*.06,.38+i*.545,z+.117,.46,.235,.101,hall?tint(wall,1.12):cream)
        }
      }
    }
  }
  if(gap&&f.lintel){
    const width=gap/2
    const color=hall?iron:shop?trim:cream
    b.use(hall?STEEL:STONE)
    for(const s of sides)b.box(s*(width+.088),top/2,mid,.192,top,depth+.19,color)
    b.box(0,top+.088,mid,gap+.49,.193,depth+.24,color)
    b.use(STONE).box(0,.01,z,gap+.23,.089,.54,stone)
    if(hall&&r%2===0){
      // Sliding loading doors park on either side of the working bay.
      for(const s of sides){
        if(s>0&&damage&&r===0)continue
        const x=s*(width+.56)
        b.use(PLANK).box(x,top/2,z+.148,.83,top-.116,.173,trim)
        for(const y of [.27,top-.26])b.use(STEEL).box(x,y,z+.235,.86,.119,.061,iron)
        if(high)b.box(x,top/2,z+.241,.089,top-.37,.077,iron,0,0,-s*.2)
      }
      b.use(STEEL).box(!r&&damage?-.5:0,top+.31,z+.17,gap+(!r&&damage?1.21:2.24),.134,.172,iron)
    }
    if(!r&&(!home||!shop))b.night?.porch(b,top+.47,z)
  }
  for(const win of windows)casement(b,plan,f,win,trim,high)
  if(f.sashes)upperWindows(b,plan,f,trim,high)
  if(high&&damage&&(r===0||r===2))plasterScar(b,-f.width/2+.21,.79,z+.018,.81,1.9,false)
}

function casement(b,plan,f,win,trim,high){
  const {x,w,bottom:lo,top:hi}=win,{z,depth,r}=f
  const {hall,home,family}=plan,church=family==='church'
  const t=hi-lo,y=(hi+lo)/2,mid=z-depth/2,frame=hall?iron:home?trim:0x84786b
  b.use(hall?STEEL:PLANK)
  for(const s of sides)b.box(x+s*(w/2+.006),y,mid,.097,t,depth+.103,frame)
  b.use(STONE).box(x,lo-.045,mid,w+.34,.135,depth+.289,hall?0x5e4841:stone)
  b.box(x,hi+.067,mid,w+.29,.142,depth+.157,hall?0x67504b:cream)
  // The clear lower opening is deliberately wider than a rifle barrel.
  // Only the upper transom has glass. Sashes do not cross the eye line.
  const cut=Math.max(1.83/plan.scale,hi-(church?1.97:hall?1.04:.37))
  if(hi-cut>.11){
    const n=church?3:hall?4:2
    const led=(r===0||r===1)&&hall&&x<0&&!plan.damage
    const color=church?0x4c7588:led&&b.night?0xe1c398:0x42525a
    b.use(led&&b.night?LIT_GLASS:GLASS).box(x,(hi+cut)/2,mid,w-.09,hi-cut,.067,color)
    if(led)b.night?.add(b,'window',x,(hi+cut)/2,z+.052,0,1)
    b.use(STEEL).box(x,cut,mid,w,.068,.124,frame)
    for(let i=1;i<n;i++)b.box(x+w*(i/n-.5),(hi+cut)/2,mid,.053,hi-cut,.114,frame)
    if(church){
      b.use(GLASS).box(x,(hi+cut)/2,mid,w*.269,hi-cut,.082,0x9d6b4d)
      for(let i=1;i<4;i++)b.use(STEEL).box(x,cut+(hi-cut)*i/4,mid,w,.052,.131,iron)
    }
    if(high&&hall)b.use(STEEL).box(x,(hi+cut)/2,mid,w,.053,.124,frame)
  }
  if(church){
    for(const s of sides){
      b.use(STONE).box(x+s*.342,hi+.338,z+.071,.947,.172,.221,cream,0,0,-s*.78)
      b.box(x+s*.699,y,z+.059,.144,t+.255,.172,cream)
    }
  }
  if(high&&home&&family==='terrace'&&r%2===0){
    for(const s of sides){
      const sx=x+s*(w/2+.292)
      b.use(PLANK).box(sx,y,z+.082,.423,t,.107,trim)
      for(const dy of [-.35,.35])b.box(sx,y+dy*t,z+.146,.428,.068,.045,tint(trim,1.3))
      for(let i=1;i<5;i++)b.fine().box(sx,y+(i-2.5)*.156,z+.156,.36,.059,.027,tint(trim,.66),0,0,0,4)
    }
  }
}

function upperWindows(b,plan,f,trim,high){
  const {r,z,sashes}=f,{damage}=plan
  const {lo,hi}=sashes[0],y=(lo+hi)/2,t=hi-lo
  for(const pane of sashes){
    const {x,lit}=pane
    const burning=b.night?.burning?.has(pane)
    b.use(STONE).box(x,y,z+.049,1.51,t+.28,.129,cream)
    b.use(PLANK).box(x,y,z+.126,1.295,t+.106,.073,trim)
    const glass=burning?0x552c21:lit&&b.night?0xe1c397:0x394956
    b.use(burning||lit&&b.night?LIT_GLASS:GLASS).box(x,y,z+.169,1.127,t,.052,glass)
    if(lit)b.night?.add(b,'window',x,y,z+.21,0,1)
    if(b.high&&!burning)enamel(b.fine(),lit&&b.night?art.amber:art.window,x,y,z+.201,1.117,t-.012)
    b.use(PLANK).box(x,y,z+.203,.06,t,.053,burning?char:cream)
    b.box(x,lo+t*.66,z+.204,1.15,.06,.059,burning?char:cream)
    if(high){
      b.use(STONE).box(x,lo-.12,z+.146,1.76,.145,.337,stone)
      if(!r)b.box(x,hi+.212,z+.131,1.8,.131,.266,cream)
    }
  }
  if(r||damage||plan.scale<.7)return
  // Wrought iron Juliet balcony astride the main entrance.
  b.use(STONE).box(0,lo-.235,z+.293,2.22,.144,.63,stone)
  b.use(STEEL).box(0,lo+.483,z+.568,2.1,.066,.078,iron)
  for(let i=-4;i<=4;i++){
    b.box(i*.25,lo+.161,z+.568,.038,.67,.044,iron)
    if(high&&i%2)b.box(i*.25,lo+.192,z+.568,.153,.15,.044,iron,0,0,.785)
  }
}

function shopfront(b,plan,trim,high){
  const {d,w,upper,variant,damage,scale}=plan,z=d/2
  const board=damage?4.4:7.4,x=damage?-1.35:0
  b.use(PLANK).box(x,upper-.074,z+.182,board,.65,.256,trim)
  for(const y of [-.278,.278])b.box(x,upper-.074+y,z+.328,board,.043,.061,cream)
  paint(b.fine(),['HOTEL','CAFE','POSTE','MARCHE'][variant%4],x,upper-.07,z+.34,.352,cream)
  for(const s of sides){
    if(s>0&&damage)continue
    const x=s*(w/2+1.24)/2,red=variant%2?0x844740:0x3c5d63
    const y=Math.max(2.54,1.95/scale)
    for(let i=-3;i<=3;i++){
      const col=i%2?red:cream
      b.use(PLASTER).box(x+.45*i,y+.085,z+.67,.452,.066,1.43,col,.28)
      b.box(x+.45*i,y-.216,z+1.332,.451,.229,.063,col)
    }
    if(high)for(const a of sides)b.use(STEEL).box(x+a*1.44,y-.294,z+.563,.047,.058,1.35,iron,-.48)
  }
}

export function europeBuilding(b,o,high=true,region='europe',random){
  if(!europeanForm(o.k))return false
  const plan=o.plan?.family?o.plan:previewRoom(o)
  const colors=palette(plan,region),origin=b.location.clone(),turn=new Matrix4()
  const worn=high&&region==='europe'&&!b.collision&&random
  for(const face of plan.faces){
    b.location.copy(origin).multiply(turn.makeRotationY(-Math.PI*.5*face.r))
    panel(b,plan,face,colors,high)
    if(worn)facade(b.fine(),plan,face,colors,random)
    if(b.high)streetFace(b,plan,face,colors,high,worn)
  }
  b.location.copy(origin)
  if(plan.family==='shop'&&plan.damage!==2)shopfront(b,plan,colors.trim,high)
  roofline(b,plan,colors,high)
  if(worn)timbers(b.fine(),plan,random)
  b.location.copy(origin)
  if(b.high)townFront(b,plan,colors)
  return true
}
