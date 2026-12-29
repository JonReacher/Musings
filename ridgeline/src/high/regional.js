import {BARK,PLANK,FLAT,ROCK,STEEL} from '../scenery.js'
import {regionalFoliage} from '../regions.js'
import {tint} from '../mesh.js'
import {art,panel} from './paint.js'

const sides=[-1,1],pi=Math.PI,tau=2*pi
const iron=0x43413d,brass=0xaf8145,line=0xcdb383,red=0x9f4729,chrome=0xa7a99d

// Keep the same stem end, turn and height as the local grove. Clusters
// appear on different sides, including on inclined and rotated terrain.
export function fruit(b,i,x,y,z){
  const f=b.fine(),a=i*2.4,c=Math.cos(a),s=Math.sin(a)
  f.use(BARK).rod(x,y-.19,z,x+c*.397,y-.39,z+s*.397,.064,0x687332,.71,5)
  const u=x+c*.391,v=z+s*.391
  f.rod(u,y-.379,v,u,y-.904,v,.047,0x897737,.67,5)
  for(let j=0;j<9;j++){
    const t=j*2.4,h=y-.412-.041*j
    const a=Math.sin(t),d=Math.cos(t)
    f.use(FLAT).rod(u,h,v,u+.15*a,h-.096,v+.15*d,.049,j%3?0xc9ac3f:0x879634,.84,5)
    f.rod(u+.15*a,h-.096,v+.15*d,u+.203*a,h+.016,v+.203*d,.042,0xdbbf4d,.51,4)
  }
  f.use(FLAT).oval(u,y-.922,v,.079,.124,.087,0x883836)
}
export function cattail(b,x,y,z,h,dx,dz,i){
  const f=b.fine(),a=i*2.399
  for(const side of sides){
    const u=.075*Math.cos(a),v=.075*Math.sin(a)
    const mx=x-dz*side,my=y+.58*h,mz=z+dx*side
    const tip=[x-dz*side*2.11,y+h*(side>0?.996:.84),z+dx*side*2.11]
    const p=[mx+u,my,mz+v],q=[mx-u,my,mz-v]
    f.use(FLAT).tri(x,y,z,...p,...q,0x50683e);f.tri(x,y,z,...q,...p,0x667842)
    f.tri(...q,...p,...tip,0x9eac54);f.tri(...p,...q,...tip,0x7d9b45)
  }
  f.use(FLAT).rod(x+dx,y+h,z+dz,x+dx*1.22,y+h+.244,z+dz*1.22,.016,0xd0ae67,.42,4)
}
export function endgrain(b,x,y,z,hay){
  const f=b.fine()
  for(const s of sides){
    if(hay)panel(f,art.straw,x,y,s*.898,1.508,1.508,s<0?pi:0,0xffefbd,0,0,18)
    else panel(f,art.rings,x*s,y,z,.381,.381,s*pi/2,0xfbe4bc,0,0,10)
  }
}
function orchard(b,tall,region,ground,r){
  const f=b.fine(),q=b.detail(),rad=tall?.29:.465
  const {leaf,tip}=regionalFoliage(region)
  // Vertical strips of peeling bark and fans of secondary roots.
  for(let i=0;i<8;i++){
    const a=i*2.4,x=Math.cos(a)*rad,z=Math.sin(a)*rad,h=1.217+r()*1.543
    f.use(BARK).rod(x*.924,.028,z*.924,x*.754,h,z*.754,.053,
      i%2?0x805534:0x452f23,.361,4,true)
    const t=1.96+r()*.97,u=x*t,v=z*t
    f.rod(.791*x,.481,.791*z,u,ground(u,v)-.139,v,.161,0x5c4031,.191,5,true)
    if(i%3)continue
    const py=h+1.446
    q.use(BARK).rod(.37*x,py-.56,.37*z,2*x,py,2*z,.069,0x51351e,.48,5)
    for(let j=0;j<4;j++){
      const t=1.67+j*.128
      const a=[x*t,py-.072*j,z*t],e=[x*t+z*.62,py+.21-.082*j,z*t-x*.55]
      const m=[x*t+z*.17+x*.25,py+.159-.081*j,z*t-x*.29+z*.35]
      q.use(FLAT).tri(...a,...m,...e,j%2?leaf:tip);q.tri(...e,...m,...a,leaf)
    }
  }
}
function hedgerow(b,r,region,ground){
  const f=b.fine(),{leaf,tip}=regionalFoliage(region)
  for(let j=-12;j<=12;j++){
    const side=j%2?1:-1,x=j*.215,z=side*(.62+r()*.188),y=ground(x,z)+.55+.96*r()
    f.use(BARK).rod(x,y-.407,z*.66,x,y,z,.029,0x67412a,.42,4,true)
    for(let i=-1;i<=1;i++){
      const h=y+Math.abs(i)*.038
      const a=[x,h-.039,z*.974],e=[x+i*.082,h+.061,z*1.065],d=[x+i*.044+.035,h+.038,z*1.038]
      f.use(FLAT).tri(...a,...d,...e,tip);f.tri(...a,...e,...d,leaf)
    }
    if(j%4===0&&region!=='snow'){
      f.oval(x,y,z+.093*side,.038,.038,.038,0xbf4323)
      f.oval(x+.061,y-.031,z+.077*side,.032,.031,.031,0xe5a647)
    }
  }
}
function fuelTank(b){
  const f=b.fine(),q=b.detail()
  for(const s of sides){
    f.use(STEEL).tube(s*.841,.832,2.157,.141,1.967,tint(red,s>0?1:.78),1,9)
    f.tube(s*.841,.311,2.157,.184,.104,iron,1,10)
    f.rod(s*.841,1.732,2.157,s*.841,1.732,1.918,.134,red,1,8)
    f.rod(s*.841,.971,2.157,s*.841,.971,2.473,.044,brass,1,6)
    for(let i=0;i<10;i++){
      const a=i*tau/10,d=a+tau/10
      const p=t=>[s*.841+Math.sin(t)*.201,.971+Math.cos(t)*.201,2.473]
      q.use(STEEL).rod(...p(a),...p(d),.021,red,1,4,true)
      if(i%2===0)q.rod(s*.841,.971,2.473,...p(a),.016,red,1,4,true)
    }
    f.tube(s*.841,1.397,2.315,.128,.194,iron,1,10,pi/2)
    panel(f,art.gauge,s*.841,1.397,2.423,.234,.234,0,0xffffff,0,0,12)
    for(let j=0;j<4;j++){
      const y=1.099+j*1.192
      q.use(STEEL).box(.253*s,y,2.249,.121,.068,.246,iron)
    }
    f.use(STEEL).box(2.24*s,2.533,0,.109,.911,1.059,iron)
    panel(f,art.hazard,2.303*s,2.844,0,.982,.159,s*pi/2)
    panel(f,art.freight,2.303*s,2.43,0,.967,.621,s*pi/2)
  }
  for(let j=0;j<9;j++){
    const a=.741+j*.58
    panel(f,art.iron,2.237*Math.sin(a),.92,2.237*Math.cos(a),.575,1.192,a,0xbcb9a6)
  }
}
function cargo(b){
  const f=b.fine(),q=b.detail()
  for(const s of sides){
    const rot=s<0?pi:0
    for(const x of [-.584,.584]){
      for(const y of [.301,1.001,1.861,2.221]){
        f.use(STEEL).box(x,y,s*3.082,.197,.08,.109,chrome)
        q.box(x,y,s*3.138,.1,.104,.02,iron,0,0,0,4)
      }
      for(const y of [.276,.759,1.831,2.234]){
        f.use(STEEL).box(Math.sign(x)*1.061,y,s*3.04,.247,.083,.084,chrome)
        f.box(Math.sign(x)*1.073,y,s*3.087,.071,.159,.052,iron)
      }
      f.use(STEEL).box(x*.735,1.094,3.119*s,.386,.054,.059,0xc2ba9c,0,0,.151)
      panel(f,art.iron,x,.572,3.028*s,.961,.728,rot,0xe6b19e)
      panel(f,art.hazard,x,2.342,3.041*s,.897,.093,rot)
    }
    panel(f,art.freight,-.856*s,1.517,s*3.034,.316,.432,rot)
    panel(f,art.plate,.361*s,.818,s*3.045,.297,.172,rot)
    f.use(STEEL).box(s*1.213,1.556,-1.617,.046,.901,1.605,iron)
    panel(f,art.freight,s*1.252,1.556,-1.617,1.524,.832,s*pi/2)
    for(const z of [-2.843,2.843]){
      q.use(STEEL).box(s*1.221,.176,z,.082,.223,.221,iron)
      q.use(FLAT).box(s*1.268,.176,z,.021,.099,.101,0x1c1c19)
    }
  }
  for(let j=0;j<18;j++)f.use(STEEL).box(0,2.569,(j-8.5)*.302,2.192,.057,.084,0x594d41)
}
function boat(b,decorated){
  const f=b.fine(),q=b.detail()
  for(const s of sides){
    f.use(PLANK).box(s*.972,.492,-.636,.078,.089,3.972,red)
    f.box(s*.984,.89,-.663,.077,.049,3.931,0xeecfa6)
    panel(f,art.plate,s*.994,.787,.756,.62,.214,s*pi/2)
    for(const z of [-1.59,.291])f.use(STEEL).rod(s*.781,1.12,z,s*1.096,1.12,z,.041,iron,1,6)
    if(decorated)for(const z of [-1.973,.089])
      panel(f,art.wheel,s*1.106,.711,z,.487,.487,s*pi/2,0xb9b9ba,0,0,12)
    for(let j=0;j<10;j++)
      q.use(FLAT).box(s*.966,.673,-2.26+j*.339,.036,.032,.031,brass,0,0,0,1)
  }
  f.use(STEEL).box(0,1.383,-2.729,.473,.346,.439,0xb94832)
  panel(f,art.grille,0,1.326,-2.962,.368,.117,pi)
  f.box(0,.429,-2.908,.107,.443,.209,iron)
  for(const s of sides)q.use(STEEL).box(.086*s,.374-.084*s,-3.013,.251,.121,.076,brass,.29,.32,-.694)
  // Rope coil on the forward seat. Use a short open loop per turn.
  for(let turn=0;turn<2;turn++)for(let i=0;i<12;i++){
    const point=t=>[.416+(.197+turn*.053)*Math.cos(t),1.086+.026*turn,.697+.119*Math.sin(t)]
    q.use(PLANK).rod(...point(i*pi/6),...point((i+1)*pi/6),.026,line,1,4,true)
  }
}

export function regionalFittings(b,k,r,region,ground,decorated){
  ground??=()=>0
  if(k==='oak'||k==='poplar')return orchard(b,k==='poplar',region,ground,r)
  if(k==='hedge')return hedgerow(b,r,region,ground)
  if(k==='cargo')return cargo(b)
  if(k==='boat')return boat(b,decorated)
  if(k==='tank')return fuelTank(b)
  const f=b.fine(),q=b.detail()
  if(k==='bollard'){
    f.use(STEEL).tube(0,.048,0,.421,.114,iron,.868,10)
    panel(f,art.steel,0,.953,0,.546,.546,0,0xdbc59d,-pi/2,0,12)
    for(let j=0;j<6;j++){
      const a=j*pi/3,x=.309*Math.cos(a),z=.309*Math.sin(a)
      q.use(STEEL).tube(x,.131,z,.051,.079,brass,1,6)
    }
    for(let i=0;i<32;i++){
      const p=t=>[Math.cos(t)*.233,.482+.0173*t,Math.sin(t)*.233]
      f.use(PLANK).rod(...p(i*pi/5),...p((i+1)*pi/5),.041,line,1,5,true)
    }
    f.rod(.093,.801,.187,.491,.078,.494,.041,line,1,6)
  }else if(k==='hay'){
    for(const x of [-.93,0,.93])for(const s of sides){
      const y=x===0?1.794:.665
      f.use(PLANK).tube(x,y,s*.527,.811,.026,0xf3ce7d,1,14,pi/2)
      for(let j=0;j<12;j++){
        const a=r()*tau,u=x+.746*Math.sin(a),v=y+.746*Math.cos(a)
        q.use(PLANK).rod(u,v,.792*s,u+.143*r(),v-.21*r(),.952*s,.018,0xc3964d,.23,3,true)
      }
    }
  }else if(k==='logPile'){
    for(const s of sides){
      f.use(STEEL).box(1.129*s,.281,.913,.214,.111,.12,iron)
      f.use(PLANK).rod(1.129*s,.964,.938,1.129*s,1.23,0,.033,line,1,5)
      f.rod(1.129*s,1.23,0,1.129*s,.091,-.916,.033,line,1,5)
    }
  }else if(k==='gabion'){
    for(const s of sides)for(let i=-1;i<=1;i++){
      panel(f,art.net,1.222*i,.853,.602*s,1.182,1.696,s<0?pi:0)
      if(i===0)panel(f,art.net,1.826*s,.853,0,1.173,1.696,s*pi/2)
      for(let j=0;j<7;j++)q.use(ROCK).oval(1.222*i+r()-.5,1.794,r()*.482*s,
        .068+r()*.125,.133,.117,0x94785b)
    }
  }else if(k==='scree'){
    for(let i=0;i<24;i++){
      const a=i*2.4,x=Math.cos(a)*1.966,z=Math.sin(a)*1.097,y=ground(x,z),s=.153+r()*.263
      f.use(ROCK).oval(x,y+.083,z,s*1.311,s*.78,s*.976,
        i%3?0x796855:0xb7a07e,false,r()*.421,a,r()*.513)
      if(i%4===0)q.use(ROCK).oval(x*.78,y+.338,z*.82,.472,.095,.331,0xa68d72,false,.31,a,.12)
    }
    for(let i=0;i<4;i++)f.use(ROCK).oval(-.387,.739+i*.329,.214,1.587-i*.15,.256,1.124-i*.09,
      i%2?0x856f5a:0xa48b71,false,-.073,-.183,.218)
  }
}
