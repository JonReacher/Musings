import {Euler,Quaternion} from 'three'
import {PI,TAU} from '../world.js'
import {wheelSpecs} from '../vehicle-ground.js'
import {STEEL,FLAT,GLASS,PLANK} from '../scenery.js'
import {art,panel} from './paint.js'

const sides=[-1,1],rubber=0x282927,metal=0x41483e,olive=0x626e4f,edge=0x888a70,brass=0xb29a66

function wheels(f,near,kind,fit){
  const armored=kind==='armor'
  const {track,axles,radius,width}=wheelSpecs[kind]
  let i=0
  for(const s of sides)for(const z of axles){
    const h=fit?.wheels[i++]??(armored?radius:.52)
    const x=s*(armored?1.627:1.308)
    panel(f,art.wheel,x,h,z,2*radius,2*radius,s*PI/2,0xffffff,0,0,12)
    f.use(STEEL).tube(x+s*.02,h,z,.123,.068,metal,1,8,0,0,PI/2)
    // Break up the outer wall without pushing a single tread below
    // the original twelve contact points used by the suspension solver.
    const t=radius*Math.cos(PI/12)-.009
    near.use(FLAT)
    for(let j=0;j<12;j++){
      const a=TAU*(j+.5)/12
      near.box(s*track,h+t*Math.cos(a),z+t*Math.sin(a),width+.018,.039,radius*.248,
        j%2?0x353531:rubber,a,s*(j%2?.14:-.14),0,3)
    }
  }
}
export function logisticsTruck(b,fit){
  const f=b.fine(),near=b.detail()
  wheels(f,near,'truck',fit)
  // Split windscreen, a dark rubber gasket and the short cab visor.
  f.use(STEEL).box(0,1.748,-2.541,2.326,.536,.067,metal)
  f.box(0,2.032,-2.587,2.398,.091,.218,olive,-.13)
  f.box(0,1.541,-2.691,2.225,.085,.433,olive,.033)
  f.box(0,.807,-2.906,2.407,.209,.14,metal)
  f.box(0,.649,-2.898,1.15,.102,.161,0x31352f)
  panel(f,art.grille,0,1.222,-2.951,.97,.517,PI)
  panel(f,art.hazard,0,.794,-2.981,.84,.103,PI)
  panel(f,art.gate,0,1.029,2.908,2.288,.682)
  panel(f,art.canvas,0,2.003,2.866,1.869,1.205,0,0x535848)
  panel(f,art.canvas,0,2.382,-.819,1.956,.464,PI,0x858b73)
  panel(f,art.deck,0,2.154,-1.65,2.316,1.782,0,0xc4c8ac,-PI/2)
  panel(f,art.deck,0,1.596,-2.69,2.149,.374,0,0xdedfc5,-PI/2+.033)
  for(let i=0;i<3;i++){
    panel(f,art.canvas,0,2.631,-.184+1.186*i,1.956,1.183,0,0x747867,-PI/2)
  }
  // A raised rolled top hem and the tailgate crossbar.
  f.use(PLANK).rod(-1.118,2.515,2.84,1.118,2.515,2.84,.116,0x5f624b,1,8)
  f.use(STEEL).box(0,.652,2.894,2.38,.107,.135,metal)
  for(const s of sides){
    const a=s*PI/2
    panel(f,art.cab,s*.555,1.774,-2.582,1.035,.411,PI)
    panel(f,art.cab,s*1.18,1.683,-1.644,1.356,.597,a)
    // Keep the wipers on the windshield. The side glass and periscopes
    // use the same reflected skyline.
    near.use(STEEL).rod(s*.875,1.605,-2.596,s*.481,1.752,-2.603,.013,rubber,.72,4,true)
    near.rod(s*.602,1.635,-2.611,s*.399,1.892,-2.611,.017,rubber,1,4,true)
    panel(f,art.scuffed,s*.771,1.222,-2.906,.69,.469,PI,0xede2b4)
    panel(f,art.scuffed,s*1.193,2.101,-1.65,1.793,.079,a,0xc3c5b9)
    // Distinct door surround, step and fuel tank in the space between axles.
    for(const z of [-2.396,-.881])f.use(STEEL).box(s*1.169,1.515,z,.083,1.133,.106,olive)
    f.box(s*1.173,1.367,-1.664,.094,.11,1.559,olive)
    f.box(s*1.181,1.082,-1.202,.122,.501,.603,olive)
    panel(f,art.steel,s*1.249,1.082,-1.202,.581,.477,a,0xd2d5c6)
    f.box(s*1.175,.82,-1.209,.313,.091,.649,metal)
    f.box(s*1.152,.957,-.187,.172,.632,.966,0x464d40)
    panel(f,art.scuffed,s*1.244,.957,-.187,.929,.596,a,0xa1a7a1)
    f.box(s*1.129,1.286,-.189,.248,.11,.993,olive)
    for(const dz of [-.338,.338])f.box(s*1.244,.963,-.195+dz,.046,.582,.058,rubber)
    f.box(s*1.127,1.167,-2,.48,.114,1.357,olive)
    for(const q of sides)f.box(s*1.108,1.015,-2+q*.733,.464,.084,.477,olive,q*.91)
    f.box(s*1.127,1.175,1.483,.512,.104,2.369,olive)
    f.box(s*1.112,.693,2.703,.49,.709,.055,rubber)
    near.use(STEEL).box(s*1.262,1.245,-1.086,.068,.06,.23,edge)
    near.box(s*1.315,.849,-1.21,.062,.024,.625,edge)
    // Round headlamps with deep bezels, indicator and tow lugs.
    f.use(STEEL).tube(s*.771,1.228,-2.951,.182,.105,rubber,1,12,PI/2)
    f.tube(s*.771,1.228,-3.013,.14,.036,0xf0d69a,1,12,PI/2)
    f.box(s*1.021,1.263,-2.928,.13,.103,.071,0xda7a2c)
    near.use(STEEL).box(s*.783,.786,-3.036,.131,.126,.186,brass)
    for(let j=-1;j<=1;j++)near.box(s*.771+j*.075,1.228,-3.042,.014,.241,.018,metal)
    // Brackets for the offset wing mirrors.
    f.rod(s*1.164,1.946,-2.313,s*1.403,1.921,-2.221,.027,metal,1,5)
    f.box(s*1.405,1.797,-2.201,.205,.334,.09,rubber,0,-s*.35)
    f.use(GLASS).box(s*1.419,1.799,-2.15,.159,.292,.024,0x839997,0,-s*.35)
    // The original lashing stations remain visible over these cloth gores.
    for(let j=0;j<3;j++){
      const z=-.038+j
      panel(f,art.canvas,s*1.16,1.875,z,.964,1.219,a,0x7c806f)
      near.use(STEEL).box(s*1.195,1.344,z-.496,.058,.132,.107,brass)
    }
    if(s<0)panel(f,art.stencil,-1.167,1.773,.94,.558,.351,a)
    f.use(STEEL).box(s*1.172,1.263,1.026,.077,.093,3.565,metal)
    for(const z of [-.631,2.587])f.box(s*1.172,1.006,z,.076,.502,.143,metal)
    f.box(s*1.111,1.78,2.845,.087,1.376,.097,olive)
    f.box(s*.734,.685,2.988,.127,.157,.11,metal)
    near.box(s*.793,1.588,2.877,.047,.392,.051,brass)
  }
  f.use(STEEL).tube(-1.193,2.021,-.696,.073,1.682,metal,1,8)
  f.tube(-1.193,2.032,-.696,.116,1.017,0x514c3e,1,8)
  f.tube(-1.193,2.877,-.696,.061,.035,0x1c211d,1,8)
}

export function carrierTrim(b,fit){
  const f=b.fine(),near=b.detail()
  wheels(f,near,'armor',fit)
  f.use(STEEL).tube(0,2.437,-.461,.403,.081,metal,1,14)
  f.tube(0,2.482,-.461,.311,.027,olive,1,14)
  panel(f,art.deck,0,2.504,-.461,.601,.601,0,0xcac5ac,-PI/2,0,14)
  panel(f,art.deck,0,1.722,-2.554,2.324,1.32,PI,0xfffede,PI/2-.359)
  panel(f,art.scuffed,0,1.96,-.407,2.377,2.881,0,0xdcdcc4,-PI/2)
  panel(f,art.deck,0,1.96,1.922,2.365,1.78,0,0xe4e3d3,-PI/2)
  f.box(0,1.605,-2.872,1.348,.053,.373,metal,-.359)
  panel(f,art.grille,0,1.657,-2.871,1.21,.295,PI,0xd2d2ca,PI/2-.359)
  f.use(STEEL).box(0,1.281,-3.233,1.327,.182,.098,0x48503d)
  for(const s of sides){
    // Skirt hinges, amber reflectors and bolts on each section.
    const tilt=new Quaternion().setFromEuler(new Euler(-.637,s*PI/2,0,'YXZ'))
    panel(f,art.cab,s*.594,1.9,-2.367,.72,.253,PI,0xc7d7f2,PI/2-.36)
    for(let j=0;j<4;j++){
      const z=(j-1.5)*1.5
      panel(f,art.scuffed,s*1.627,1.335,z,1.414,.248,s*PI/2,0x989f9b)
      if(j)panel(f,j===3?art.steel:art.scuffed,s*1.427,1.742,z-.14,1.307,.467,0,
        j===2?0xb7c2b2:0xd4cfbd,0,0,0,tilt)
      f.use(STEEL).box(s*1.596,1.488,z,.16,.066,1.464,0x737b67)
      near.use(STEEL).box(s*1.637,1.363,z,.048,.131,.325,metal)
      for(const q of sides)near.box(s*1.636,1.342,z+q*.58,.049,.061,.089,edge)
    }
    f.box(s*1.136,1.467,-3.214,.526,.072,.198,olive)
    near.box(s*1.338,1.331,-3.206,.087,.109,.094,0xd88531)
    // Periscope windows and curved cupola rim.
    f.box(s*.909,1.739,-2.598,.102,.076,1.209,metal,-.359)
    f.box(s*1.11,1.26,-3.233,.748,.06,.106,olive)
    near.box(s*.867,1.539,-3.158,.179,.079,.092,edge)
    near.box(s*1.36,1.061,-3.168,.089,.111,.093,brass)
    near.rod(s*.09,2.523,-.352,s*.18,2.523,-.587,.025,metal,1,5)
    for(let i=0;i<3;i++){
      const a=s*(.63+i*.683)
      f.use(GLASS).box(Math.sin(a)*.594,2.315,-.461-Math.cos(a)*.594,.244,.097,.104,0x172c30,0,-a)
    }
    f.use(STEEL).rod(s*.521,2.228,-.584,s*.868,2.289,-.59,.059,metal,1,6)
    for(let i=0;i<3;i++){
      const z=-.765+.183*i
      f.rod(s*.81,2.202,z,s*.93,2.492,z-.107,.071,olive,1,6)
      near.rod(s*.926,2.487,z-.105,s*.938,2.51,z-.112,.067,rubber,1,6)
    }
    // Stowed rolls and straps on the top deck, clear of the engine vents.
    f.use(PLANK).rod(s*1.05,2.051,.24,s*1.05,2.051,1.7,.167,0x776950,.98,8)
    for(const z of [.47,1.414])f.use(STEEL).tube(s*1.05,2.051,z,.176,.087,rubber,1,8,PI/2)
    f.box(s*.58,1.905,3.012,.704,.078,.167,edge)
    f.box(s*.68,1.744,3.224,.162,.136,.121,olive)
    f.box(s*1.151,1.441,3.152,.36,.047,.124,metal)
    panel(f,art.hazard,s*1.159,1.16,3.178,.423,.094)
    for(const y of [.831,1.039,1.247]){
      near.use(STEEL).box(s*.677,y,3.238,.39,.045,.085,edge)
    }
  }
  panel(f,art.plate,0,1.031,3.216,.552,.518)
  f.use(STEEL).tube(.855,2.064,2.304,.104,.277,metal,1,8)
  f.rod(.855,2.128,2.304,.855,3.743,2.53,.024,0x282e25,.32,5,true)
  f.tube(-.08,2.282,-2.189,.117,.143,rubber,1,10,PI/2)
  f.tube(-.08,2.282,-2.265,.061,.029,0x101315,1,8,PI/2)
}

// The wrecks are dynamic meshes over the existing scene. Cover the new
// glass, reflective paint and lamps without changing wheel contacts.
export function scorchedTruck(b){
  const ash=0x34302b,black=0x161615,oxide=0x503528
  b.box(0,1.754,-2.574,2.3,.5,.052,black)
  b.box(0,1.759,-2.612,.084,.519,.036,ash)
  b.mark(83)
  b.box(0,1.532,-2.714,2.275,.101,.459,ash,.048)
  b.box(0,1.225,-2.945,1.03,.54,.047,black)
  for(let j=-4;j<=4;j++)b.box(j*.108,1.206,-2.978,.047,.434,.031,j%2?ash:oxide,0,0,j*.021)
  b.mark(191)
  b.box(0,1.03,2.907,2.3,.701,.042,ash)
  b.box(0,2.002,2.859,1.911,1.217,.039,0x312a25)
  b.mark(23)
  for(const s of sides){
    b.box(s*1.18,1.68,-1.65,.034,.625,1.401,0x17191b)
    b.box(s*1.245,1.078,-1.203,.041,.491,.589,ash)
    b.mark(83)
    b.tube(s*.771,1.228,-3.039,.151,.035,black,1,12,PI/2)
    b.box(s*1.021,1.263,-2.955,.143,.113,.037,oxide)
    b.oval(s*.671,1.59,-2.73,.395,.07,.314,0x292421)
    b.mark(172)
    // Scorched folds and the uneven edge of a burnt canvas hem.
    const side=s*1.176
    for(let i=0;i<12;i++){
      const z=-.441+i*.265,w=.12+.068*Math.cos(i*3.86)
      const h=1.57+.493*Math.sin(i*.259+.17)+.215*Math.sin(i*2.341)
      b.tri(side,1.3,z-w*s,side,h,z+.037,side,1.3,z+w*s,i%2?0x28231e:0x302925)
      if(i%3===0)b.box(side,1.923,z,.028,1.176,.038,0x1f1d19,.038*Math.sin(i))
    }
    b.box(s*1.179,2.445,1,.037,.052,3.533,0x423833)
    b.box(s*.842,1.038,2.942,.058,.576,.047,oxide)
    b.box(0,1.038+s*.19,2.937,2.245,.051,.033,0x26221f)
    b.mark(23)
    for(let j=0;j<4;j++){
      // Glints from a few shards still attached to the top seal.
      const x=s*(.147+j*.255),low=j%2?1.874:1.925
      b.tri(x-.076,1.97,-2.604,x+.024,1.97,-2.604,x,low,-2.604,0x4a5050)
    }
    b.mark(62)
  }
}

export function scorchedCarrier(b,disabled){
  b.box(0,1.658,-2.863,1.271,.044,.334,0x211e1d,-.359)
  for(const s of sides){
    b.box(s*.594,1.902,-2.358,.758,.064,.278,0x151618,-.36)
    b.box(s*1.339,1.331,-3.204,.104,.115,.082,0x342626)
    b.mark(disabled?166:82)
    if(!disabled)continue
    b.box(s*1.151,1.163,3.17,.45,.105,.041,0x372e28)
    b.tube(s*1.05,2.047,.97,.176,1.47,0x352b25,.97,8,PI/2)
    b.oval(s*.831,2.071,.32,.324,.165,.494,0x2d2825)
    b.mark(55)
  }
  if(disabled)b.tube(0,2.462,-.461,.411,.077,0x252323,1,14)
  b.mark(47)
}
