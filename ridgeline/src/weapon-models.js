// Item meshes only. No hands or skeleton. The same geometry drives the
// armory preview and the first-person view, including the moving magazine.
import * as T from 'three'
import {inflateSync,strFromU8} from 'fflate'
import {PI,TAU} from './world.js'
import {Batch,tint} from './mesh.js'

const black=0x252b2c,steel=0x525957,oxide=0x34393b,ink=0x121719,edge=0x757b76
const alloy=0x464949,bronze=0x8e7b50,white=0xcac4a7

// The muzzle points down -Z. Keep real dimensions throughout, including
// the clear bore of the optic, so the inner wall occludes at oblique angles.
export class Hardware extends Batch{
  constructor(){super();this.surface=[];this.grain=[];this.finish(.48,.76)}
  finish(r,m){
    while(this.surface.length*3<this.positions.length*2)this.surface.push(this.rough,this.metal)
    this.rough=r;this.metal=m
    return this
  }
  // The material expects UV and atlas layer in a single attribute. Only
  // meshes carrying fabric need this buffer. Untouched hardware stays plain.
  map(u,v,layer){
    while(this.grain.length+3<this.positions.length)this.grain.push(0,0,-1)
    this.grain.push(u,v,layer)
  }
  geometry(){
    this.finish(1,0)
    const g=super.geometry()
    if(this.grain.length){
      while(this.grain.length<this.positions.length)this.grain.push(0,0,-1)
      g.setAttribute('grain',new T.Float32BufferAttribute(this.grain,3))
    }
    g.setAttribute('surface',new T.Float32BufferAttribute(this.surface,2))
    return g
  }
  // A turned profile. Each row runs around a section of the part, with
  // independent face normals for milled steps and polished bevels. An
  // optional final gain grades the metal along the length of the section.
  turn(x,y,z,rows,n=24,axis=2,knurl=0){
    const pos=this.positions,nor=this.normals,cols=this.colors,ids=this.indices
    for(let j=1;j<rows.length;j++){
      const [r0,d0]=rows[j-1],[r1,d1,col=oxide,rough,metal=.82,fade=1]=rows[j]
      const baseR=this.rough,baseM=this.metal
      const dr=r1-r0,dd=d1-d0,l=Math.hypot(dr,dd)
      if(!l)continue
      if(rough!=null)this.finish(rough,metal)
      const start=pos.length/3
      for(let i=0;i<n;i++){
        const a=TAU*i/n,s=Math.sin(a),c=Math.cos(a)
        const nx=c*dd/l,ny=s*dd/l,nz=-dr/l
        const wear=1+Math.sin(i*9.7+3*j)*.032+(knurl?(i%2?-.09:.066):0)
        for(let k=0;k<2;k++){
          const r=(k?r1:r0)+(i%2?knurl:0),d=k?d1:d0
          if(axis===2){pos.push(x+c*r,y+s*r,z+d);nor.push(nx,ny,nz)}
          else if(axis===1){pos.push(x+c*r,y+d,z-s*r);nor.push(nx,nz,-ny)}
          else{pos.push(x+d,y+s*r,z-c*r);nor.push(nz,ny,-nx)}
          const gain=(k?fade:1)*wear/255
          cols.push((col>>16)*gain,(col>>8&255)*gain,(col&255)*gain)
        }
        const a0=start+i*2,b0=start+(i+1)%n*2
        ids.push(a0,b0,b0+1,a0,b0+1,a0+1)
      }
      if(rough!=null)this.finish(baseR,baseM)
    }
  }
  // Extrude an octagonal cross-section, leaving a small chamfer for highlights.
  block(x,y,z,w,h,d,c,r=.003,rolled=false){
    const a=w/2,t=h/2,l=z-d/2,f=z+d/2
    r=Math.min(r,a*.85,t*.85)
    const row=[[a-r,t],[-a+r,t],[-a,t-r],[-a,-t+r],[-a+r,-t],[a-r,-t],[a,-t+r],[a,t-r]]
    const st=this.positions.length/3
    for(let i=0;i<8;i++){
      const u=row[i],v=row[(i+1)%8]
      const dx=v[0]-u[0],dy=v[1]-u[1],inv=1/Math.hypot(dx,dy)
      const col=i%2?tint(c,1.18):c
      for(const [p,b] of [[u,l],[v,l],[v,f],[u,f]]){
        this.positions.push(x+p[0],y+p[1],b)
        // Roll the top highlight toward the eye on the worn rail teeth.
        // The millimetre-wide ridge fits between pixels when sighting.
        if(rolled&&i===0){
          const angle=b===f?.38:.21
          this.normals.push(0,Math.cos(angle),Math.sin(angle))
        }else this.normals.push(dy*inv,-dx*inv,0)
        const gain=(rolled&&i===0&&b===l?.84:1)/255
        this.colors.push((col>>16)*gain,(col>>8&255)*gain,(col&255)*gain)
      }
      const k=st+4*i
      this.indices.push(k,k+1,k+2,k,k+2,k+3)
    }
    for(const k of [-1,1]){
      const start=this.positions.length/3
      for(const p of row){
        this.positions.push(x+p[0],y+p[1],k===1?f:l);this.normals.push(0,0,k)
        this.colors.push((c>>16)/255,(c>>8&255)/255,(c&255)/255)
      }
      for(let j=1;j<7;j++)this.indices.push(start,start+j+(k<0?1:0),start+j+(k<0?0:1))
    }
  }
  barrel(x,y,z,r,d,c,n=16){this.tube(x,y,z,r,d,c,1,n,PI/2)}
}

function upper(b){
  b.finish(.52,.5)
  // Same sand finish as the squad carbine. Keep the rail, optic and
  // controls dark. The larger view model catches more of the sky.
  b.block(0,-.093,-.293,.076,.081,.448,0x948055,.013)
  b.block(0,-.117,-.294,.073,.05,.407,0x736446,.007)
  b.block(0,-.138,-.426,.074,.064,.132,0x80704a,.006)
  b.block(0,-.166,-.427,.078,.014,.141,0x504a36,.004)
  b.block(0,-.083,-.076,.068,.071,.172,black,.017)
  b.block(0,-.076,-.167,.083,.047,.031,oxide,.009)
  b.block(0,-.066,-.144,.093,.019,.018,0x2e3634,.005)
  b.block(0,-.066,-.132,.051,.015,.008,ink,.004)
  for(const sign of [-1,1]){
    b.block(sign*.037,-.088,-.259,.009,.022,.15,0x2d3131,.003)
    b.block(sign*.041,-.088,-.25,.003,.014,.111,ink,.001)
    b.block(sign*.042,-.089,-.267,.004,.012,.064,edge,.001)
    b.block(sign*.04,-.114,-.304,.006,.011,.316,0x31352f,.001)
    b.block(sign*.039,-.067,-.337,.005,.012,.116,black,.001)
    b.block(sign*.045,-.069,-.158,.032,.018,.03,black,.004)
    for(let i=0;i<4;i++)b.box(sign*.059,-.069,-.148-i*.006,.006,.014,.002,steel)
    for(let i=0;i<3;i++){
      const z=-.194-i*.138
      b.tube(sign*.04,-.12,z,.0065,.008,black,1,10,0,0,PI/2)
      b.tube(sign*.044,-.12,z,.0046,.001,steel,1,10,0,0,PI/2)
      b.tube(sign*.0446,-.12,z,.0023,.001,ink,1,6,0,0,PI/2)
    }
  }
  b.block(0,-.085,-.638,.072,.067,.258,bronze,.016)
  b.barrel(0,-.085,-.639,.033,.267,ink)
  for(const sign of [-1,1]){
    b.block(sign*.036,-.085,-.637,.003,.027,.246,0x393b32,.001)
    for(let i=0;i<7;i++){
      const z=-.536-i*.034
      b.block(sign*.038,-.082,z,.002,.012,.023,ink,.001)
      b.box(sign*.025,-.053,z,.012,.0025,.022,black,0,0,-sign*.54)
    }
  }
  // The milled bevels around the side covers carry a few bright nicks
  // where the support glove rubs the paint during a reload.
  b.block(-.038,-.083,-.419,.002,.024,.128,0x706243,.0008)
  b.block(-.039,-.083,-.419,.0015,.02,.118,0x86754d,.0004)
  b.box(-.04,-.074,-.424,.001,.0013,.066,0xb2a679)
  for(const z of [-.374,-.464]){
    b.tube(-.04,-.083,z,.004,.003,oxide,1,10,0,0,PI/2)
    b.tube(-.0418,-.083,z,.0018,.001,ink,1,6,0,0,PI/2)
  }
  for(const [z,w] of [[-.164,.006],[-.238,.012],[-.307,.008],[-.363,.016],[-.483,.01]]){
    b.box(-.0382,-.066,z,.0007,.0017,w,0xb9a875)
  }
  // Recessed plate on the left side of the magazine well.
  b.block(-.038,-.136,-.429,.003,.032,.078,0x343832,.001)
  b.box(-.040,-.136,-.429,.001,.022,.065,0x776e54)
  for(let i=0;i<9;i++){
    const w=i%3===1?.003:.0016
    b.box(-.041,-.133,-.447+i*.0044,.0006,.008,w,0x242927)
  }
  b.box(-.041,-.141,-.429,.0006,.0014,.045,0x85836e)
  // Interrupted rail with machined shoulders and teeth worn at the corners.
  b.finish(.66,.45)
  b.block(0,-.051,-.458,.036,.014,.612,0x272d2d)
  for(let i=0;i<32;i++){
    const z=-.166-i*.019
    if((z<-.285&&z>-.398)||(z<-.176&&z>-.232))continue
    b.block(0,-.044,z,.045,.01,.0118,i%4===1?0x464c49:0x414746,.0031,true)
  }
  // A folded backup sight. The hinge, serrated plate and two fasteners
  // are close to the eye in ADS, so broad surfaces get restrained glints.
  b.finish(.58,.43)
  b.block(0,-.039,-.205,.052,.01,.063,0x252a2c,.002)
  b.block(0,-.034,-.206,.046,.008,.049,0x343937,.003)
  b.finish(.69,.31)
  b.block(0,-.0304,-.204,.027,.003,.037,ink,.001)
  b.block(0,-.0292,-.206,.019,.0026,.029,0x3c403e,.001)
  for(let i=0;i<5;i++){
    b.block(0,-.0279,-.198-i*.0045,.017,.0015,.0019,0x545850,.00065)
  }
  b.finish(.44,.72)
  b.tube(0,-.032,-.18,.0046,.047,black,1,14,0,0,PI/2)
  for(const s of [-1,1]){
    b.tube(s*.009,-.032,-.18,.00486,.0098,0x3d4241,1,14,0,0,PI/2)
    b.tube(s*.016,-.032,-.18,.00496,.0023,0x202425,1,14,0,0,PI/2)
    b.block(s*.018,-.03,-.205,.008,.005,.037,0x404646,.0017)
    b.tube(s*.018,-.027,-.199,.0033,.0016,0x555b58,1,12)
    b.tube(s*.018,-.0261,-.199,.0018,.0005,0x212525,1,6)
    b.barrel(.019*s,-.036,-.174,.0028,.002,steel,12)
    b.barrel(.019*s,-.036,-.172,.0015,.002,ink,6)
    b.box(.009*s,-.0375,-.1732,.005,.00065,.0005,0x99957a)
  }
  // The suppressor uses a single continuous profile, including a dark
  // attachment collar and thin, raised welds on the outer sleeve.
  b.finish(.565,.56)
  const tube=[[.013,-1.073],[.023,-1.073,ink],[.026,-1.069,steel],[.0265,-1.063,oxide]]
  for(let j=0;j<4;j++){
    const end=-1.028+j*.039
    // Use a shallow roll and a continuous heat stain. A sharp 1 mm
    // step disappears between pixels as the sleeve moves across the view.
    tube.push([.0265,end,0x303433],[.02672,end+.006,0x303433,.56,.56,.7],
      [.0265,end+.012,0x222424,.56,.56,1.41])
  }
  tube.push([.0265,-.884,0x363937],[.026,-.88,steel],[.023,-.878,black],[.014,-.877,ink],[.014,-.748,0x242628])
  b.turn(0,-.085,0,tube,16)
  b.turn(0,-.085,0,[[.019,-.882],[.023,-.878,steel],[.023,-.852,black],[.021,-.85,0x777865],[.014,-.85,oxide]],24,2,.00065)
  b.barrel(0,-.085,-.785,.019,.034,0x282c2b)
  b.finish(.78,.12)
  b.box(0,-.195,-.218,.047,.14,.053,black,.245)
  b.block(0,-.161,-.29,.017,.009,.119,black)
  b.block(0,-.148,-.348,.017,.037,.012,black)
  b.box(0,-.144,-.27,.011,.027,.014,ink,-.24)
}
function magazine(b){
  b.finish(.74,.15)
  b.block(0,-.218,-.427,.052,.15,.111,0x303431,.006)
  b.block(0,-.295,-.427,.059,.016,.118,black)
  for(const s of [-1,1])for(let i=0;i<3;i++){
    b.block(s*.026,-.232,-.398-.03*i,.004,.104,.012,0x454843,.002)
  }
}

export const sightZ=-.348
function optic(b){
  const z=sightZ
  b.finish(.52,.69)
  b.block(0,-.041,z,.07,.017,.104,black,.004)
  b.block(0,-.0345,z,.065,.009,.074,0x40443e,.003)
  b.block(0,-.038,z+.047,.047,.009,.017,0x181e1c,.003)
  for(const s of [-1,1]){
    b.box(s*.031,-.027,z,.009,.027,.045,0x363c3d,0,0,-s*.41)
    b.block(s*.033,-.045,z,.012,.019,.089,oxide,.003)
    for(const x of [-.026,.026]){
      b.tube(s*.04,-.045,z+x,.009,.006,ink,1,10,0,0,PI/2)
      b.tube(s*.043,-.045,z+x,.0068,.003,0x6c6f65,1,10,0,0,PI/2)
      b.tube(s*.045,-.045,z+x,.0039,.001,ink,1,6,0,0,PI/2)
    }
    b.barrel(s*.029,-.041,z+.052,.0038,.004,edge,12)
    b.barrel(s*.029,-.041,z+.0546,.0022,.0014,ink,6)
  }
  b.finish(.465,.72)
  // Hollow annulus. The diagonal interior wall expands toward the target.
  b.turn(0,0,z,[
    [.037,-.036],[.040,-.036,black],[.0415,-.034,edge],[.0415,-.029,oxide],
    [.0408,-.028,ink],[.0408,.016,0x30363a],[.0419,.017,0x555c60],[.042,.021,black],
    [.0408,.022,ink],[.0408,.023,steel],[.042,.024,0x626967],[.042,.029,0x393f40],
    [.0402,.0308,0x777c77,.47,.69],[.0365,.0308,0x3b4143],[.0353,.0293,black],
    [.0353,.027,ink,.72,.29],[.034,.0267,0x454b50,.58,.48],[.0335,.024,0x182226,.67,.37],
    [.0339,.020,0x131c21,.81,.17],[.036,-.014,0x171e22,.85,.13],[.036,-.016,black,.81,.17],[.037,-.036,ink,.84,.15]
  ],44)
  // Small elevation and windage caps with a milled grip and recessed seals.
  b.block(0,.039,z-.004,.039,.009,.035,black,.002)
  b.block(.04,0,z-.004,.011,.035,.037,0x2b3235,.004)
  b.finish(.51,.57)
  for(const axis of [0,1]){
    b.turn(0,0,z-.004,[[.014,.042],[.0165,.043,edge],[.0165,.045,0x394045],[.014,.046,ink],[.014,.048,ink]],24,axis)
    b.turn(0,0,z-.004,[[.0138,.047],[.016,.048,steel],[.016,.055,0x383e40],[.014,.056,steel],[0,.056,0x2c3337]],24,axis,.00083)
  }
  b.box(0,.0565,z-.004,.019,.0009,.0027,ink)
  b.box(.0565,0,z-.004,.001,.003,.018,ink)
  // A protected brightness dial faces the player on the left flank.
  b.finish(.57,.51)
  b.turn(0,0,z,[[.014,-.057],[.014,-.05,oxide],[.017,-.048,0x4c5358],[.017,-.043,black],[.013,-.043,steel],[.013,-.037,oxide]],20,0)
  b.turn(0,0,z,[[0,-.064],[.016,-.064,0x303538],[.018,-.062,steel],[.018,-.051,0x383e42],[.016,-.05,alloy]],30,0,.00078)
  b.turn(0,0,z,[[0,-.0649],[.013,-.0649,0x1d2529],[.013,-.064,oxide]],20,0)
  b.box(-.0653,0,z,.001,.004,.017,0x474e50)
  b.box(-.0654,0,z,.001,.017,.004,0x474e50)
  b.finish(.63,.22)
  b.box(-.054,.0005,z+.0193,.005,.0019,.001,0xd0b36d)
  b.box(-.045,.0005,z+.0173,.003,.0014,.001,0xd6d0bd)
  for(let i=-3;i<=3;i++){
    const a=i*.36
    b.box(i===0?0:.016*Math.sin(a),.0439,z-.004+.016*Math.cos(a),.0011,.00165,.001,i?0xa19e93:0xe6a655,0,a)
  }
  // Engraved witness marks on the rear bezel, with a tiny alpine crest.
  for(const sign of [-1,1]){
    for(let j=0;j<4;j++){
      const a=sign*(.24+.125*j)
      b.box(Math.sin(a)*.0385,Math.cos(a)*.0385,z+.0311,.00087,j===3?.0027:.00175,.00034,0xbcb9a2,0,0,-a)
    }
    b.box(.0011*sign,.0386,z+.0311,.00093,.0035,.00042,white,0,0,sign*.65)
    b.box(sign*.0384,0,z+.03103,.0025,.00093,.0005,0x9f9e88)
  }
  b.box(0,-.038,z+.0558,.013,.0012,.0007,black)
  b.box(0,-.038,z+.0563,.0058,.00086,.0007,0xa4735a)
}

function blade(b){
  // A double bevel, spine and dropped point, with a short fuller.
  b.finish(.32,.8)
  for(const sign of [1,-1]){
    const bevel=.004*sign
    b.tri(-.018,.068,0,.003,.068,bevel,.003,.205,bevel,0x858d8b)
    b.tri(-.018,.068,0,.003,.205,bevel,-.017,.18,0,0xc4c9b9)
    b.tri(-.017,.18,0,.003,.205,bevel,.009,.251,0,0xced1c9)
    b.tri(.003,.068,bevel,.017,.068,0,.017,.216,0,0x4b5556)
    b.tri(.003,.068,bevel,.017,.216,0,.003,.205,bevel,0x58605f)
    b.tri(.003,.205,bevel,.017,.216,0,.009,.251,0,0x9ea8a6)
    b.box(.005,.138,.0036*sign,.003,.098,.001,0x303a3b)
  }
  b.block(0,.064,0,.087,.013,.029,black)
  b.finish(.75,.04)
  b.tube(0,-.004,0,.019,.128,0x303328)
  b.tube(0,-.074,0,.022,.014,oxide)
}

const amber=0xe19643, brass=0xc79854, olive=0x747552, pine=0x465342, rubber=0x24292a
function stock(b,color,open=false){
  b.finish(.76,.09)
  b.block(0,-.091,-.018,.061,.063,.073,black,.009)
  b.block(0,-.103,.047,.062,.054,.092,color,.012)
  if(open){
    for(const y of [-.075,-.123])b.block(0,y,.126,.037,.017,.131,black)
  }else{
    b.block(0,-.103,.114,.055,.06,.122,color,.008)
    b.block(0,-.068,.107,.06,.021,.143,oxide,.006)
    b.box(0,-.145,.127,.044,.024,.152,color,.52)
  }
  b.block(0,-.122,.174,.055,.121,.026,color,.005)
  b.block(0,-.124,.192,.061,.132,.018,rubber)
  for(let j=0;j<6;j++)b.block(0,-.076-.019*j,.202,.061,.005,.002,alloy)
}
function lower(b,color){
  b.finish(.74,.09)
  b.box(0,-.179,-.22,.046,.145,.056,rubber,.205)
  for(let j=0;j<5;j++)b.box(0,-.168-j*.015,-.218-j*.003,.049,.006,.058,oxide,.205)
  b.block(0,-.156,-.298,.02,.012,.112,black)
  b.block(0,-.143,-.345,.019,.03,.014,black)
  b.box(0,-.139,-.27,.01,.029,.012,ink,-.28)
  b.block(0,-.114,-.246,.078,.033,.253,color,.004)
}
function rail(b,start,count){
  b.finish(.53,.48)
  b.block(0,-.052,start-(count-1)*.01,.036,.012,.02*count,black)
  for(let j=0;j<count;j++){
    const z=start-.02*j
    b.block(0,-.045,z,.044,.012,.012,j%3?0x3d4644:oxide)
    b.box(0,-.039,z+.005,.036,.001,.0014,edge)
  }
}
function bolts(b,x,y,z){
  for(const s of [-1,1]){
    b.tube(s*x,y,z,.006,.006,ink,1,10,0,0,PI/2)
    b.tube(s*(x+.003),y,z,.0043,.002,edge,1,10,0,0,PI/2)
    b.tube(s*(x+.004),y,z,.0022,.001,black,1,6,0,0,PI/2)
  }
}
// A broad window and a cast metal hood give the compact and the support
// rifle a different silhouette even when both are raised to the shoulder.
function windowSight(b,heavy){
  const z=sightZ,side=heavy?olive:alloy,d=heavy?.078:.036
  b.finish(.46,.74)
  b.block(0,-.043,z,.076,.022,.106,black,.005)
  b.block(0,-.033,z,.083,.018,d+.014,side)
  for(const s of [-1,1]){
    b.block(s*.041,.003,z,.009,.066,d,side,.002)
    b.block(s*.039,.003,z+.003,.009,.064,d,black,.002)
    b.block(s*.041,.003,z+.009,.005,.064,d-.006,oxide,.002)
    b.block(s*.043,-.033,z,.018,.023,.058,black)
    b.barrel(s*.043,-.033,z+.031,.006,.004,alloy)
    b.barrel(s*.043,-.033,z+.034,.003,.002,ink,6)
    b.box(s*.034,.027,z,.009,.018,d,black,0,0,s*.68)
    b.box(s*.041,.003,z+d*.5+.007,.003,.001,.001,white)
    if(heavy){
      b.block(s*.047,-.005,z,.008,.034,.06,olive,.002)
      for(let j=0;j<3;j++)b.block(s*.051,-.015+.009*j,z,.002,.004,.042,black,.0007)
    }
  }
  b.block(0,.035,z,.081,.009,d,side,.002)
  b.block(0,.03,z+.004,.076,.006,d,ink)
  for(const x of [-.015,0,.015])b.box(x,.032,z+d*.5+.005,.002,.002,.001,x?white:amber)
  b.block(0,-.026,z+.014,.072,.005,d-.008,black)
  b.block(0,-.031,z+.051,.042,.013,.03,oxide)
  b.block(0,-.031,z+.067,.027,.008,.004,ink)
  for(let j=0;j<4;j++)b.box(-.009+.006*j,-.031,z+.07,.003,.003,.001,j<3?amber:steel)
}
function compact(b){
  const khaki=0x9b8463
  stock(b,khaki,true);lower(b,khaki)
  b.finish(.71,.16)
  b.block(0,-.089,-.268,.083,.083,.469,khaki,.016)
  b.block(0,-.126,-.398,.074,.067,.095,black,.007)
  b.block(0,-.089,-.589,.069,.068,.196,alloy,.013)
  b.block(0,-.074,-.13,.079,.036,.151,oxide,.006)
  for(const s of [-1,1]){
    b.block(s*.041,-.086,-.32,.005,.023,.129,ink)
    b.block(s*.044,-.086,-.34,.003,.015,.068,steel)
    b.block(s*.046,-.067,-.226,.02,.019,.047,black,.004)
    for(let i=0;i<4;i++)b.box(s*.055,-.067,-.21-i*.01,.005,.013,.004,alloy)
    for(let i=0;i<5;i++)b.box(s*.035,-.081,-.513-i*.034,.004,.025,.019,ink,.21)
    b.box(s*.042,-.113,-.465,.003,.014,.042,oxide)
    b.box(s*.044,-.113,-.466,.002,.006,.028,amber)
  }
  for(let j=0;j<4;j++)bolts(b,.041,-.108,-.113-j*.093)
  b.finish(.45,.65)
  rail(b,-.238,21)
  b.block(0,-.048,-.188,.051,.015,.085,black)
  b.block(0,-.038,-.186,.036,.012,.042,khaki)
  b.box(0,-.032,-.189,.024,.002,.021,black)
  for(let j=-1;j<=1;j++)b.box(.008*j,-.031,-.194,.004,.001,.01,amber)
  b.barrel(0,-.085,-.7,.017,.1,black)
  b.barrel(0,-.085,-.753,.024,.064,oxide)
  for(let j=0;j<4;j++)b.barrel(0,-.085,-.731-.015*j,.0255,.005,j===0?khaki:black)
  windowSight(b,false)
}
function compactMag(b){
  b.finish(.69,.14)
  b.block(0,-.205,-.397,.043,.152,.062,0x54544b,.006)
  for(let j=0;j<3;j++)b.block(0,-.2-j*.018,-.397,.045,.01,.065,alloy)
  b.block(0,-.267,-.397,.045,.009,.065,amber)
  b.block(0,-.285,-.397,.05,.016,.069,rubber)
}
function support(b){
  stock(b,pine);lower(b,pine)
  b.finish(.45,.64)
  b.block(0,-.095,-.291,.107,.086,.474,pine,.012)
  b.block(0,-.069,-.353,.118,.04,.346,olive,.009)
  b.block(0,-.056,-.351,.084,.021,.31,0x515642,.004)
  b.block(0,-.084,-.668,.075,.068,.299,0x4d5845,.018)
  b.block(0,-.07,-.17,.113,.043,.037,black,.008)
  b.block(0,-.062,-.155,.097,.019,.013,alloy)
  for(const s of [-1,1]){
    b.block(s*.055,-.101,-.274,.007,.019,.186,black)
    b.block(s*.059,-.101,-.242,.003,.012,.103,steel)
    b.block(s*.046,-.082,-.685,.014,.055,.241,black)
    b.block(s*.04,-.066,-.693,.015,.032,.241,alloy)
    for(let j=0;j<7;j++)b.box(s*.047,-.064,-.585-j*.032,.006,.021,.019,ink,.18)
    b.block(s*.035,-.114,-.8,.023,.041,.035,black)
    b.rod(s*.035,-.12,-.794,s*.034,-.126,-1.015,.009,black)
    b.block(s*.035,-.124,-1.013,.027,.025,.045,rubber)
    for(let j=0;j<3;j++)b.box(s*(.025+j*.009),-.044,-.208,.005,.002,.023,amber)
  }
  for(let j=0;j<5;j++)bolts(b,.054,-.121,-.119-j*.092)
  rail(b,-.274,24)
  b.block(0,-.043,-.21,.061,.013,.076,oxide)
  for(let i=0;i<4;i++)b.block(0,-.036,-.188-i*.014,.051,.006,.006,alloy)
  b.barrel(0,-.085,-.946,.016,.29,black)
  for(let i=0;i<6;i++)b.barrel(0,-.085,-.827-.016*i,.024,.01,steel)
  b.barrel(0,-.085,-1.102,.026,.102,oxide)
  for(let i=0;i<4;i++)b.barrel(0,-.085,-1.065-.022*i,.027,.009,ink)
  windowSight(b,true)
}
function beltBox(b){
  b.finish(.79,.06)
  b.block(-.052,-.189,-.398,.205,.137,.135,0x676c4e,.016)
  b.block(-.052,-.148,-.398,.216,.047,.146,0x51573c,.011)
  b.block(-.052,-.171,-.398,.216,.01,.149,ink)
  for(const x of [-.126,.023]){
    b.block(x,-.21,-.398,.027,.101,.142,0x363c2c)
    b.block(x,-.198,-.398,.032,.023,.144,oxide)
  }
  b.box(-.057,-.207,-.328,.067,.03,.004,0x35382e)
  for(let i=0;i<5;i++)b.box(-.079+i*.011,-.207,-.325,.006,.018,.002,0xb5a572)
  // A short visible loop of brass links, carried down with the box.
  b.finish(.47,.74)
  for(let i=0;i<9;i++){
    const a=i/8*PI/2,x=-.051-.09*Math.sin(a),y=-.153+.065*Math.cos(a)
    b.barrel(x,y,-.392,.0076,.081,brass,10)
    b.barrel(x,y,-.351,.0081,.005,0xedc678,10)
    b.barrel(x,y,-.348,.003,.001,0x907344,8)
    b.barrel(x,y,-.382,.0085,.018,oxide,10)
    b.box(x,y-.006,-.381,.015,.01,.017,black,0,0,a)
  }
}
function sniper(b){
  const fog=0x939687
  stock(b,0x5f685d);lower(b,0x5e6759)
  b.finish(.49,.66)
  b.block(0,-.105,-.284,.073,.062,.494,0x485448,.009)
  b.barrel(0,-.079,-.32,.029,.424,alloy)
  b.block(0,-.124,-.413,.071,.055,.145,fog,.009)
  b.block(0,-.094,-.724,.066,.067,.407,0x7f8874,.012)
  for(const s of [-1,1]){
    b.block(s*.033,-.089,-.728,.004,.029,.382,0x4d584c)
    for(let i=0;i<9;i++)b.block(s*.035,-.084,-.555-i*.042,.004,.013,.031,black)
    b.rod(s*.02,-.13,-.838,s*.044,-.132,-1.127,.008,oxide)
    b.block(s*.044,-.134,-1.12,.028,.026,.043,rubber)
  }
  for(const z of [-.131,-.343,-.384,-.46])bolts(b,.037,-.119,z)
  b.barrel(0,-.092,-1.132,.014,.443,black)
  b.barrel(0,-.092,-1.287,.025,.164,0x4f574e)
  for(const z of [-1.216,-1.34,-1.36])b.barrel(0,-.092,z,.027,.009,oxide)
  b.rod(.021,-.078,-.245,.081,-.119,-.217,.012,black)
  b.oval(.082,-.118,-.222,.017,.018,.026,alloy,true)
  rail(b,-.218,29)
  // Long scope with rubber eyecup, stepped rings and elevation dial.
  b.turn(0,0,0,[
    [.036,-.721],[.043,-.721,rubber],[.044,-.714,steel],[.044,-.599,oxide],
    [.027,-.545,black],[.027,-.354,black],[.036,-.324,oxide],[.036,-.248,rubber],
    [.038,-.243,steel],[.038,-.231,black],[.035,-.228,edge],[.03,-.228,rubber],
    [.028,-.243,ink],[.027,-.301,0x15303a],[0,-.302,0x214049]
  ],36)
  for(const z of [-.398,-.527]){
    b.block(0,-.035,z,.059,.025,.048,black)
    b.turn(0,0,z,[[.027,-.015],[.034,-.014,steel],[.034,.014,0x444a4a],[.027,.015,edge]],28)
    bolts(b,.035,-.022,z)
  }
  for(const axis of [0,1]){
    b.turn(0,0,-.46,[[.02,.018],[.019,.03,oxide],[.021,.032,edge],[.021,.049,black],[.02,.05,steel],[0,.05,oxide]],28,axis,.0012)
  }
  b.turn(0,0,-.297,[[.036,-.016],[.039,-.015,steel],[.04,.012,0x3c4543],[.036,.014,rubber]],44,2,.0013)
  for(let i=-6;i<=6;i++)b.box(.038*Math.sin(i*.16),.038*Math.cos(i*.16),-.281,.0015,i%3===0?.005:.002,.002,i?white:amber,0,0,-i*.16)
  b.barrel(0,0,-.277,.03,.003,0x1d3943,36)
  b.barrel(0,0,-.274,.024,.003,0x122a32,36)
  b.barrel(-.012,.014,-.27,.005,.002,0x63919b,12)
}
function shortMag(b){
  b.finish(.64,.36)
  b.block(0,-.178,-.419,.061,.07,.115,oxide,.005)
  b.block(0,-.211,-.419,.064,.012,.118,black)
  for(const z of [-.384,-.406,-.428,-.45])b.block(0,-.175,z,.063,.044,.009,steel)
}

function rocket(b){
  b.finish(.69,.28)
  b.barrel(0,-.086,-.422,.068,1.06,olive,20)
  b.barrel(0,-.086,-.063,.074,.214,0x4e5942,20)
  for(const z of [-.936,-.769,-.476,-.206,.065]){
    b.barrel(0,-.086,z,.075,.039,black,20)
    b.barrel(0,-.086,z+.015,.076,.005,alloy,20)
  }
  for(const z of [-.882,-.847,-.256])b.barrel(0,-.086,z,.069,.021,0xd6ae5b,20)
  b.finish(.42,.73)
  b.block(0,-.021,-.428,.085,.03,.262,alloy)
  b.block(-.017,.003,-.42,.088,.061,.185,0x464d3f,.009)
  b.block(-.017,.002,-.328,.072,.046,.012,ink)
  b.block(-.017,.002,-.319,.063,.038,.007,0x25464a)
  for(const s of [-1,1]){
    b.box(-.017+s*.018,.002,-.315,.016,.002,.001,0x91d6b2)
    b.box(-.017,.002+s*.01,-.315,.002,.009,.001,0x91d6b2)
  }
  b.barrel(-.017,.002,-.314,.002,.001,amber)
  for(let i=0;i<3;i++)b.barrel(.045,-.039-.011*i,-.277,.004,.005,i===2?amber:alloy,8)
  b.box(-.069,-.085,-.33,.004,.021,.089,black)
  for(let i=0;i<4;i++)b.box(-.072,-.085,-.369+.02*i,.003,.013,.008,white)
  b.box(0,-.189,-.215,.053,.137,.06,rubber,.21)
  b.block(0,-.169,-.105,.08,.053,.141,oxide)
}
function heavyRocket(b){
  const slate=0x485659,orange=0xde763c,x=.029,y=-.105
  // A broad faceted pod, raised carry rail and offset circular display.
  b.finish(.66,.32)
  b.block(x,y,-.523,.185,.177,1.243,slate,.039)
  b.block(x,y,-.339,.198,.187,.481,0x62685e,.045)
  for(const z of [-1.139,-1.015,-.59,-.095,.09]){
    b.block(x,y,z,.219,.216,.063,rubber,.043)
    b.block(x,y,z+.021,.221,.218,.008,alloy,.043)
  }
  for(const z of [-1.087,-.946,-.899])b.block(x,y,z,.189,.181,.026,orange,.039)
  b.finish(.4,.67)
  b.barrel(x,y,-1.175,.091,.038,steel,20)
  b.barrel(x,y,-1.196,.081,.007,ink,20)
  b.block(x,y,-1.203,.199,.196,.026,oxide,.042)
  b.barrel(x,y,-1.218,.082,.007,ink,20)
  for(const s of [-1,1]){
    b.block(x+s*.091,y,-.78,.015,.036,.324,black)
    b.block(x+s*.097,y,-.383,.012,.075,.295,alloy)
    for(let i=0;i<6;i++)b.box(x+s*.104,y,-.47+i*.032,.004,.045,.017,ink)
  }
  b.block(x,-.016,-.78,.075,.018,.233,oxide)
  b.block(x,.027,-.78,.051,.018,.221,black)
  for(const z of [-.88,-.68])b.block(x,.008,z,.051,.052,.025,black)
  b.block(.015,-.009,-.438,.145,.062,.222,0x575e56,.023)
  b.block(.048,.017,-.425,.06,.044,.123,oxide)
  for(let i=0;i<3;i++)b.box(.031+.016*i,.018,-.362,.009,.011,.005,i===2?orange:edge)
  const ox=-.034,oy=.028
  b.barrel(ox,oy,-.448,.053,.196,oxide,20)
  for(const z of [-.543,-.39,-.34])b.barrel(ox,oy,z,.058,.033,rubber,20)
  b.barrel(ox,oy,-.371,.054,.012,orange,20)
  b.barrel(ox,oy,-.323,.046,.008,steel,24)
  b.barrel(ox,oy,-.316,.042,.008,0x142738,24)
  b.barrel(ox,oy,-.311,.031,.004,0x245064,24)
  for(const s of [-1,1]){
    b.box(ox,oy+s*.023,-.308,.002,.018,.002,0xb1ece4)
    b.box(ox+s*.023,oy,-.308,.018,.002,.002,0xb1ece4)
    b.box(ox+s*.006,oy,-.308,.004,.004,.002,amber)
  }
  b.finish(.83,.04)
  b.box(0,-.226,-.225,.056,.132,.066,rubber,.21)
  b.block(.014,-.201,-.029,.117,.049,.214,black,.019)
}
function grenade(b){
  stock(b,oxide,true);lower(b,0x625e4c)
  b.finish(.58,.59)
  b.block(0,-.088,-.227,.08,.084,.351,0x575343,.018)
  b.block(0,-.063,-.443,.068,.042,.366,black,.007)
  b.barrel(0,-.103,-.695,.044,.267,alloy,20)
  for(let j=0;j<7;j++)b.barrel(0,-.103,-.597-j*.029,.048,.015,j===2?amber:black)
  b.barrel(0,-.103,-.804,.051,.04,oxide)
  b.finish(.42,.75)
  b.barrel(0,-.162,-.451,.109,.189,ink,24)
  for(let i=0;i<8;i++){
    const a=i*PI*.25,x=.079*Math.cos(a),y=-.162+.079*Math.sin(a)
    b.barrel(x,y,-.452,.041,.169,0x514f43,12)
    b.barrel(x,y,-.36,.028,.021,0x8a7346,12)
    b.barrel(x,y,-.348,.016,.004,0x544636,12)
  }
  for(const z of [-.533,-.37])b.barrel(0,-.162,z,.121,.018,oxide,24)
  b.barrel(0,-.162,-.51,.122,.015,amber,24)
  b.block(0,-.039,-.442,.049,.019,.289,alloy)
  b.block(0,-.022,-.345,.057,.019,.066,black)
  for(const s of [-1,1]){
    b.block(s*.021,.011,-.358,.011,.072,.019,oxide)
    b.box(s*.021,.042,-.347,.005,.006,.002,amber)
    for(let j=0;j<4;j++)b.box(s*.018,-.002+.009*j,-.348,.005,.002,.001,white)
  }
  b.block(0,-.011,-.645,.012,.044,.013,black)
  b.box(0,.007,-.636,.008,.006,.002,amber)
  bolts(b,.04,-.108,-.291)
}
function caseBody(b,field){
  const fabric=field?0x726951:0x505e46,strap=field?0x504634:0x2f3b31
  b.finish(.85,.03)
  b.block(0,0,0,.235,.147,.118,fabric,.022)
  b.block(0,0,.055,.215,.119,.024,strap,.015)
  b.block(0,.003,.068,.196,.11,.017,fabric,.013)
  b.block(0,.072,0,.224,.01,.099,strap)
  b.block(0,.008,.06,.23,.014,.006,ink)
  for(const s of [-1,1]){
    b.block(s*.083,0,0,.023,.156,.122,strap)
    b.block(s*.083,.004,.074,.023,.128,.011,strap)
    b.block(s*.083,.027,.08,.032,.029,.014,rubber,.004)
    b.block(s*.083,.027,.087,.025,.016,.004,edge)
    b.block(s*.083,.027,.09,.02,.01,.003,black)
    b.block(s*.085,.09,0,.024,.03,.047,strap)
    for(let i=0;i<8;i++)b.box(s*(.054-i*.006),.059,.069,.003,.002,.002,0xafa180)
  }
  b.block(0,.102,0,.164,.015,.04,strap)
}
function medkit(b){
  caseBody(b,true)
  b.block(0,.001,.078,.081,.081,.008,0x3b4334,.007)
  b.block(0,.001,.083,.072,.072,.005,0xc65e37,.006)
  b.box(0,.001,.086,.051,.017,.003,0xf0e6c7)
  b.box(0,.001,.086,.017,.051,.003,0xf0e6c7)
  for(const s of [-1,1])b.box(s*.052,0,.078,.007,.085,.004,0xbbb190)
}
function ammo(b){
  caseBody(b,false)
  b.block(0,.005,.078,.114,.087,.008,0x2b352a,.007)
  b.finish(.49,.67)
  for(let i=-2;i<=2;i++){
    const x=.018*i
    b.tube(x,0,.084,.007,.068,brass,1,10)
    b.tube(x,.037,.084,.005,.022,0xbd7552,.22,10)
    b.tube(x,-.035,.084,.0075,.006,0xf0c975,1,10)
  }
  b.finish(.89,.02)
  b.block(0,-.011,.092,.107,.024,.007,olive)
  for(let i=-2;i<=2;i++)b.box(.018*i,-.011,.096,.003,.022,.003,0xcfc18b)
}
function scanner(b){
  b.finish(.66,.27)
  b.block(0,-.001,0,.226,.129,.116,0x516059,.015)
  b.block(0,0,.056,.197,.113,.018,rubber,.013)
  b.block(0,.006,.067,.166,.079,.008,0x1c3034,.008)
  b.block(0,.006,.072,.157,.072,.004,0x24464e,.005)
  b.finish(.53,.56)
  for(const s of [-1,1]){
    b.barrel(s*.065,.009,-.099,.041,.132,alloy)
    for(let j=0;j<3;j++)b.barrel(s*.065,.009,-.148+j*.012,.045,.007,rubber)
    b.block(s*.109,.004,.003,.028,.118,.123,black,.008)
    for(let j=0;j<5;j++)b.block(s*.109,.039-.016*j,.065,.019,.007,.007,alloy,.002)
    for(let j=0;j<4;j++)b.box(s*(.012+.014*j),.006,.075,.003,j? .008:.017,.001,0x77c5ae)
    b.box(0,.006+s*.017,.075,.002,.012,.001,0x80deb4)
  }
  for(let i=0;i<6;i++)b.box(-.041+.016*i,-.044,.066,.009,.006,.003,i<3?amber:edge)
  b.box(0,.006,.075,.004,.004,.002,amber)
  b.block(.047,.071,0,.042,.022,.066,rubber)
  b.tube(.047,.084,0,.016,.011,amber,1,12)
}
function mine(b){
  b.finish(.69,.19)
  b.barrel(0,0,0,.111,.08,olive,16)
  b.barrel(0,0,.034,.114,.023,black,16)
  b.barrel(0,0,.049,.102,.018,pine,16)
  b.barrel(0,0,.059,.072,.014,rubber)
  b.barrel(0,0,.067,.06,.009,alloy)
  b.barrel(0,0,.073,.04,.009,black)
  b.barrel(0,0,.079,.023,.007,amber)
  for(let i=0;i<8;i++){
    const a=i*PI*.25
    b.box(.095*Math.sin(a),.095*Math.cos(a),.058,.023,.03,.015,i%2?alloy:amber,0,0,-a)
    b.barrel(.087*Math.sin(a),.087*Math.cos(a),.069,.004,.004,black,8)
  }
}

function carbine(b){upper(b);optic(b);stock(b,0x55574d)}
// Provisional first-person grips. The optional empties in a replacement
// GLB override individual points. Each uses model-space metres and an
// XYZW rotation from the glove's neutral grasp, with no inherited scale.
const hold=(x,y,z)=>[x,y,z,0,0,0,1]
const reloadAt=(x,y,z)=>[x,y,z,Math.SQRT1_2,0,0,Math.SQRT1_2]
const handholds={
  carbine:{GripReload:reloadAt(0,-.233,-.427)},
  lmg:{GripReload:reloadAt(-.124,-.223,-.398)},
  sniper:{GripReload:reloadAt(0,-.183,-.419)},
  pdw:{GripReload:reloadAt(0,-.213,-.397)},
  rocket:{GripLeft:hold(-.021,-.101,-.614)},
  heavyrocket:{GripLeft:hold(-.045,-.127,-.679)},
  grenade:{GripLeft:hold(-.007,-.092,-.628)}
}
function gripPoints(id,handheld,custom){
  let points
  if(id==='knife')points={GripRight:hold(0,0,0)}
  else if(handheld){
    // Both thumbs turn in towards the near corners of the case.
    const palm=side=>{
      const rotation=new T.Quaternion().setFromEuler(new T.Euler(.13,side*.45,0))
      const p=new T.Vector3(0,-.076,-.604).applyQuaternion(rotation)
      return [p.x+side*.18,p.y-.014,p.z+.555,...rotation.toArray()]
    }
    points={GripLeft:palm(1),GripRight:palm(-1)}
  }else points={GripLeft:hold(0,-.076,-.604),GripRight:hold(0,-.183,-.223),...handholds[id]}
  for(const name of Object.keys(points))points[name]=(custom?.[name]??points[name]).slice()
  return points
}

// Replacement point for the whole arsenal. Distances are in model space.
// Shoulder pieces face -Z, hand-held items face +Z. Sights align to (0,0).
// Meshes use the supplied material and position, normal, color, surface
// attributes. Keep the detachable magazine separate for the reload motion.
const items={
  carbine:{draw:carbine,mag:magazine,lens:'round',muzzle:-1.084},
  lmg:{draw:support,mag:beltBox,lens:'panel',muzzle:-1.17},
  sniper:{draw:sniper,mag:shortMag,muzzle:-1.38},
  pdw:{draw:compact,mag:compactMag,lens:'panel',muzzle:-.798},
  rocket:{draw:rocket},heavyrocket:{draw:heavyRocket},grenade:{draw:grenade},
  medkit:{draw:medkit,handheld:true},ammo:{draw:ammo,handheld:true},
  scanner:{draw:scanner,handheld:true},mine:{draw:mine,handheld:true},
  knife:{draw:blade}
}
// Builds without replacement GLBs use the procedural models directly.
// Return fresh geometry for the preview, field view and placed mines.
const custom=typeof __EQUIPMENT__==='undefined'?null:__EQUIPMENT__
export function itemModel(id,material=new T.MeshBasicMaterial({vertexColors:true})){
  if(!Object.hasOwn(items,id))throw Error('Unknown equipment model')
  const {draw,mag,lens,muzzle,handheld}=items[id]
  let model,box,grips
  if(custom?.[id]){
    const bytes=Uint8Array.from(atob(custom[id]),c=>c.charCodeAt(0))
    const mesh=JSON.parse(strFromU8(inflateSync(bytes)))
    grips=mesh.grips
    const loader=new T.BufferGeometryLoader()
    model=new T.Mesh(loader.parse({data:mesh.body}),material)
    if(mesh.mag)box=new T.Mesh(loader.parse({data:mesh.mag}),material)
  }else{
    const part=build=>{
      const b=new Hardware()
      build(b)
      return b.mesh(material)
    }
    model=part(draw)
    if(mag)box=part(mag)
  }
  model.name=id
  if(box){box.name='Magazine';model.add(box)}
  // Keep exported metadata serializable. The moving child is named so an
  // imported replacement can preserve the reload animation.
  model.userData={lens,muzzle,handheld:!!handheld,grips:gripPoints(id,handheld,grips)}
  return model
}
