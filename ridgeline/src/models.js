import * as T from 'three'
import {PI,TAU,lerp,clamp} from './world.js'
import {Batch,tint} from './mesh.js'
import {uniforms,animate} from './infantry.js'
import {markers} from './rig.js'
import {RELOAD} from './sim.js'
import {KNIFE_TIME} from './combat.js'
import {outfit} from './scout.js'

const black=0x252b2c,steel=0x525957,oxide=0x34393b,ink=0x121719,edge=0x757b76
const alloy=0x464949,bronze=0x6a6250,white=0xcac4a7
const smooth=(x,a,b)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)}

// The muzzle points down -Z. Keep real dimensions throughout, including
// the clear bore of the optic, so the inner wall occludes at oblique angles.
class Hardware extends Batch{
  constructor(){super();this.surface=[];this.finish(.48,.76)}
  finish(r,m){
    while(this.surface.length*3<this.positions.length*2)this.surface.push(this.rough,this.metal)
    this.rough=r;this.metal=m
    return this
  }
  geometry(){
    this.finish(1,0)
    const g=super.geometry()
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
  b.finish(.48,.66)
  // Receiver and barrel shroud in bead-blasted bronze with dark furniture.
  b.block(0,-.093,-.293,.076,.081,.448,0x55574d,.013)
  b.block(0,-.117,-.294,.073,.05,.407,0x474b43,.007)
  b.block(0,-.138,-.426,.074,.064,.132,0x52534a,.006)
  b.block(0,-.166,-.427,.078,.014,.141,0x373a34,.004)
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
    b.block(sign*.036,-.085,-.637,.003,.027,.246,0x393c36,.001)
    for(let i=0;i<7;i++){
      const z=-.536-i*.034
      b.block(sign*.038,-.082,z,.002,.012,.023,ink,.001)
      b.box(sign*.025,-.053,z,.012,.0025,.022,black,0,0,-sign*.54)
    }
  }
  // Recessed plate on the left side of the magazine well.
  b.block(-.038,-.136,-.429,.003,.032,.078,0x343832,.001)
  b.box(-.040,-.136,-.429,.001,.022,.065,0x50544a)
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

const sightZ=-.348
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
// The same glass geometry is recognized by the software renderer. The GPU
// shades a low-contrast AR coating, with its sky reflection strongest off-axis.
function glass(){
  const mat=new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:`
      varying vec2 st;varying vec3 eye;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        st=uv*2.-1.;
        eye=(-p.xyz)*mat3(modelViewMatrix);
        gl_Position=projectionMatrix*p;
      }`,
    fragmentShader:`
      varying vec2 st;varying vec3 eye;
      void main(){
        vec3 ray=normalize(eye);
        float rim=smoothstep(.62,1.,length(st));
        float tilt=1.-ray.z;
        float band=abs(st.y-.26*st.x-.48+ray.x*.62);
        float sheen=(1.-smoothstep(.01,.34,band))*.35;
        vec3 sky=mix(vec3(.036,.09,.114),vec3(.32,.51,.56),smoothstep(-.44,.7,st.y));
        vec3 c=mix(sky,vec3(.09,.30,.35),rim)+vec3(.18,.275,.36)*sheen;
        gl_FragColor=vec4(c,.045+rim*.175+tilt*.78+sheen*(.12+tilt*.9));
      }`
  })
  mat.color=new T.Color(0x568f97)
  const lens=new T.Mesh(new T.CircleGeometry(.035,48),mat)
  lens.position.z=sightZ+.018
  lens.renderOrder=1
  return lens
}
function emitter(){
  const mat=new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:`varying vec2 st;
      void main(){
        st=uv*2.-1.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`varying vec2 st;
      void main(){
        float r=length(st);
        float a=1.-smoothstep(.37,.57,r);
        float halo=.45*(1.-smoothstep(.17,1.,r));
        gl_FragColor=vec4(1.,.085+.28*a,.028+.08*a,min(1.,a+halo));
      }`
  })
  mat.color=new T.Color(0xff451c)
  const red=new T.Mesh(new T.CircleGeometry(.00129,16),mat)
  red.position.z=sightZ+.023
  red.renderOrder=2
  return red
}

function sleeve(b,side){
  const cloth=side?[0x5a6859,0x33453e,0x8b9279,0x4d5043,0x4e6656]:
    [0x767858,0x3b4937,0x978f69,0x624d3b,0x5d6947]
  const a=new T.Vector3(-.398,-.294,-.087),w=new T.Vector3(-.115,-.14,-.501)
  const axis=w.clone().sub(a).normalize(),u=axis.clone().cross(new T.Vector3(0,1,0)).normalize(),v=axis.clone().cross(u)
  const N=20,M=25,grid=[]
  b.finish(.89,.01)
  // Tailored sleeve with slant folds. Split colours at the dye boundaries,
  // keeping continuous normals so each fold catches light as one surface.
  for(let j=0;j<=M;j++)for(let i=0;i<N;i++){
    const t=j/M,angle=i*TAU/N
    const wave=t*29+Math.sin(angle*2+5*t)*1.74
    const r=.101-t*.037+.005*Math.sin(wave)+.0026*Math.sin(7*angle+11*t)-.0026*Math.cos(1.9*wave)-.014*smooth(t,.72,.94)
    const p=a.clone().lerp(w,t).addScaledVector(u,r*Math.cos(angle)).addScaledVector(v,r*.96*Math.sin(angle))
    grid.push(p)
  }
  const get=(i,j)=>grid[(i+N)%N+clamp(j,0,M)*N]
  const normals=grid.map((_,k)=>{
    const i=k%N,j=Math.floor(k/N)
    return get(i+1,j).clone().sub(get(i-1,j)).cross(get(i,j+1).clone().sub(get(i,j-1))).normalize()
  })
  const id=(i,j)=>(i+N)%N+j*N
  for(let i=0;i<N;i++)for(let j=0;j<M;j++){
    const noise=Math.sin(i*1.24+Math.sin(j*.68)*1.87)+Math.cos(j*.82+i*.89)+Math.sin(i*2.71-j*.87)*.58
    const color=cloth[noise>1.23?2:noise<-.98?1:noise<-.45?3:noise>.4?0:4]
    const start=b.positions.length/3
    for(const k of [id(i,j),id(i+1,j),id(i+1,j+1),id(i,j+1)]){
      const p=grid[k],n=normals[k]
      b.positions.push(p.x,p.y,p.z);b.normals.push(n.x,n.y,n.z)
      const strength=.95+.05*Math.sin(i*2+j*1.3)-.22*smooth(j,21,25)
      b.colors.push((color>>16)*strength/255,(color>>8&255)*strength/255,(color&255)*strength/255)
    }
    b.indices.push(start,start+1,start+2,start,start+2,start+3)
  }
  const band=(lo,hi,r,c,end=1)=>{
    const l=a.clone().lerp(w,lo),h=a.clone().lerp(w,hi)
    b.rod(l.x,l.y,l.z,h.x,h.y,h.z,r,c,end,18)
  }
  b.finish(.79,0)
  band(.78,.88,.076,0x3c4231,.94)
  band(.793,.806,.076,tint(cloth[2],.86))
  band(.852,.866,.073,0x9c916f)
  band(.88,.999,.069,0x282b25,.93)
  band(.89,.915,.069,0x4f5344)
  band(.928,.942,.069,markers[side])
  band(.97,.986,.066,0x4c5140)
  band(.983,1.092,.058,0x3a3c31,.91)
  // A tab stitched to the upper surface of the cuff.
  b.location.makeBasis(u,v,axis).setPosition(a.clone().lerp(w,.833))
  b.box(0,-.0725,0,.047,.008,.023,0x403e31)
  b.box(0,-.076,0,.039,.003,.016,0x66634b)
  b.finish(.69,.08)
  b.box(-.013,-.078,0,.006,.001,.01,0x262c25)
  b.box(.004,-.078,0,.015,.001,.002,0x383b32)
  b.location.identity()
}

// Loft the glove from wrist to knuckles. Neighbouring profiles share their
// shading normals, with separate dye boundaries for suede and rubber panels.
function leather(b,rows,N,colors){
  const points=[]
  for(const [x,y,z,w,d] of rows)for(let i=0;i<N;i++){
    const a=TAU*i/N
    points.push(new T.Vector3(x+w*Math.cos(a),y+d*Math.sin(a),z))
  }
  const index=(i,j)=>clamp(j,0,rows.length-1)*N+(i+N)%N
  const get=(i,j)=>points[index(i,j)]
  const norm=points.map((p,k)=>{
    const i=k%N,j=Math.floor(k/N)
    return get(i,j+1).clone().sub(get(i,j-1)).cross(get(i+1,j).clone().sub(get(i-1,j))).normalize()
  })
  for(let j=0;j<rows.length-1;j++)for(let i=0;i<N;i++){
    const start=b.positions.length/3
    const [col,type]=colors(i,j)
    const r=(col>>16)/255,g=(col>>8&255)/255,a=(col&255)/255
    for(const k of [index(i,j),index(i,j+1),index(i+1,j+1),index(i+1,j)]){
      const p=points[k],n=norm[k]
      b.positions.push(p.x,p.y,p.z);b.normals.push(n.x,n.y,n.z)
      b.colors.push(r,g,a)
      b.surface.push(type,.015)
    }
    b.indices.push(start,start+1,start+2,start,start+2,start+3)
  }
  return (i,j,offset=.0006)=>get(i,j).clone().addScaledVector(norm[index(i,j)],offset)
}
function glove(b,side){
  sleeve(b,side)
  const fabric=0x766c55,rubber=0x363730,hide=0x615942,seam=0x9d906d
  b.finish(.8,.02)
  const palm=leather(b,[
    [-.128,-.149,-.46,.05,.051],
    [-.115,-.138,-.492,.062,.058],
    [-.103,-.126,-.511,.064,.058],
    [-.098,-.119,-.523,.063,.058],
    [-.09,-.114,-.535,.062,.055],
    [-.084,-.111,-.549,.059,.054],
    [-.076,-.113,-.564,.058,.052],
    [-.068,-.113,-.581,.053,.047],
    [-.063,-.116,-.594,.051,.045],
    [-.056,-.119,-.614,.047,.039],
    [-.049,-.121,-.635,.042,.031],
    [-.041,-.122,-.65,.024,.016],
    [-.04,-.122,-.654,.001,.001]
  ],20,(i,j)=>{
    if(j<2)return [0x353832,.77]
    if(i<3||i>12)return [hide,.76]
    if(j===2||j===8||i>9)return [0x39392f,.69]
    if(j>3&&j<8&&i>=6&&i<=8)return [0x474b3b,.87]
    return [0x69654d,.89]
  })
  const thumb=leather(b,[
    [-.102,-.116,-.487,.018,.01],
    [-.094,-.099,-.499,.024,.024],
    [-.087,-.085,-.517,.029,.031],
    [-.079,-.074,-.535,.031,.031],
    [-.072,-.066,-.552,.029,.028],
    [-.067,-.061,-.565,.026,.025],
    [-.063,-.058,-.578,.023,.022],
    [-.059,-.055,-.586,.023,.021],
    [-.055,-.052,-.594,.02,.02],
    [-.05,-.05,-.606,.019,.019],
    [-.043,-.048,-.622,.019,.016],
    [-.036,-.046,-.633,.014,.013],
    [-.033,-.045,-.64,.005,.007],
    [-.032,-.045,-.641,.0001,.0001]
  ],16,(i,j)=>{
    if(i<2||i>7)return [0x474437,.71]
    if(j>9||j===7)return [0x414437,.69]
    if(i===7||i===2)return [0x554e3a,.79]
    return [j<4?0x786f50:0x75684a,.81]
  })
  const stitch=(a,c,r,col)=>b.rod(a.x,a.y,a.z,c.x,c.y,c.z,r,col,1,5)
  for(let j=3;j<9;j++){
    stitch(thumb(6,j),thumb(6,j+1),.00065,seam)
    stitch(palm(9,j),palm(9,j+1),.00085,seam)
  }
  for(let i=3;i<6;i++)for(const j of [5,6,7]){
    stitch(thumb(i,j),thumb(i+1,j),.00135,0x4b4534)
  }
  b.finish(.66,.018)
  for(const j of [4,5,6])for(let i=6;i<9;i++){
    stitch(palm(i,j,.00095),palm(i+1,j,.00095),.0023,0x292e26)
  }
  for(let i=0;i<4;i++){
    const z=-.642+.028*i,y=-.135+.003*Math.cos(i*1.31)
    b.rod(-.055,y,z,.021,y+.006,z+.003,.0147,fabric,.92,8)
    b.rod(.021,y+.006,z+.003,.042,-.109,z+.004,.0138,hide,.96,8)
    b.rod(.042,-.109,z+.004,.041,-.082,z+.002,.013,0x484337,.93,8)
    b.oval(.04,-.081,z+.002,.012,.014,.012,rubber,true)
  }
}
function grip(b){
  b.finish(.79,.03)
  b.rod(.073,-.181,-.186,.215,-.312,.044,.065,0x454738,1.26,10)
  b.oval(.048,-.168,-.205,.058,.072,.062,0x615941,true,-.2)
  b.oval(.061,-.165,-.222,.05,.052,.052,0x3c3c30,true)
  b.rod(.023,-.142,-.211,-.017,-.149,-.232,.022,0x675e48,.8,9)
  for(let i=0;i<3;i++){
    const y=-.165-i*.024
    b.rod(.039,y,-.234,-.028,y-.003,-.239,.013,0x605640,.9,8)
    b.rod(-.028,y-.003,-.239,-.027,y,-.206,.012,0x494638,.9,8)
  }
}

function combatKnife(mat,side){
  const b=new Hardware()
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
  // Glove, curled fingers and sleeve stay on the hilt throughout the draw.
  b.rod(.047,-.046,.01,.176,-.196,.151,.051,0x434637,1.25,12)
  b.rod(.082,-.087,.05,.094,-.101,.061,.059,markers[side],1,12)
  b.oval(.028,-.009,.009,.046,.061,.043,0x585540,true)
  for(let j=0;j<4;j++){
    const y=.031-j*.024
    b.rod(-.017,y,.019,.033,y-.006,.036,.013,0x746d52,.94,9)
    b.rod(-.017,y,.019,-.014,y-.001,-.015,.012,0x474739,.88,8)
  }
  b.rod(.04,.009,.039,-.014,.04,.028,.016,0x615d48,.85,10)
  return b.mesh(mat)
}

export function weapon(mat,side=0){
  const group=new T.Group(),body=new Hardware(),support=new Hardware(),mag=new Hardware()
  upper(body);optic(body);grip(body)
  glove(support,side);magazine(mag)
  const main=body.mesh(mat),hand=support.mesh(mat),box=mag.mesh(mat)
  const optics=glass(),red=emitter()
  red.visible=false
  const flare=new T.Mesh(new T.IcosahedronGeometry(.022),new T.MeshBasicMaterial({color:0xffce84,transparent:true,opacity:.74,depthWrite:false}))
  flare.position.set(0,-.085,-1.084)
  flare.visible=false
  const knife=combatKnife(mat,side)
  knife.visible=false
  group.add(main,hand,box,optics,red,flare,knife)
  group.userData={main,knife,flare,optics,red,hand,box,sprint:0,previous:0,followX:0,followY:0}
  return group
}

const eyeRay=new T.Vector3(),inverse=new T.Quaternion()
export function positionWeapon(g,aim,kick,walk,t,p,time,swayX,swayY){
  const state=g.userData,{main,knife,red,hand,box,flare,optics}=state
  const dt=clamp(time-state.previous,0,.2)
  state.previous=time
  knife.visible=p.melee>0
  main.visible=hand.visible=box.visible=optics.visible=!knife.visible
  if(knife.visible){
    red.visible=flare.visible=false
    const phase=1-p.melee/KNIFE_TIME
    const draw=smooth(phase,0,.23)*(1-smooth(phase,.71,1))
    const drive=smooth(phase,.24,.48)*(1-smooth(phase,.48,.82))
    g.position.set(.19-.115*drive,-.37+.26*draw+.05*drive,-.39-.21*drive)
    g.rotation.set(-.23-.81*drive,-.24,.42+.39*drive,'YXZ')
    return
  }
  state.sprint=lerp(state.sprint,p.sprinting?clamp(p.moving/5,0,1):0,1-Math.exp(-dt*11))
  state.followX=lerp(state.followX,swayX||0,1-Math.exp(-dt*21))
  state.followY=lerp(state.followY,swayY||0,1-Math.exp(-dt*21))
  const hip=1-aim,sprint=state.sprint*hip
  const pace=walk*(hip+.035),breath=hip*Math.sin(time*1.93)
  const phase=clamp(1-(p.reload||0)/RELOAD,0,1)
  const reload=p.reload>0?smooth(phase,0,.24)*(1-smooth(phase,.74,1)):0
  const release=smooth(phase,.16,.33)*(1-smooth(phase,.67,.88))
  const draw=smooth(phase,.28,.46)*(1-smooth(phase,.53,.705))
  const reach=Math.sin(PI*release)
  const seat=Math.exp(-Math.pow((phase-.71)*35,2))
  const mx=state.followX*hip,my=state.followY*hip
  // Short rearward impulse with a delayed rise. The return passes just below
  // neutral, then settles. Reloading and sprinting use eased shoulder arcs.
  const rear=kick*kick, lift=kick*(1.57-.57*kick)-.23*(Math.sqrt(kick)-kick)
  const step=Math.sin(t),heel=Math.cos(2*t-.3)
  g.position.set(
    .176*hip+.011*step*pace+.013*sprint-.021*reload+mx*.00012,
    -.126*hip+.006*heel*pace-.0025*breath-.028*sprint+.036*reload+.008*draw+my*.00011+.006*lift-.005*seat,
    -.053*hip+.093*aim+.035*rear+.021*reload+.004*pace*heel)
  g.rotation.set(
    .033*hip+.03*lift+.049*reload-.085*sprint-.005*heel*pace+my*.00013+.005*seat,
    .104*hip+.009*step*pace+.35*sprint+.34*reload-.016*draw+mx*.00014+.004*lift,
    -.116*hip-.013*Math.cos(t)*pace-.93*reload-.34*sprint-.092*aim*hip-.003*breath+.008*lift,'YXZ')
  if(p.lift){g.position.y-=p.lift*.056;g.rotation.z-=p.lift*.35}
  hand.position.set(-.008*release-.021*draw-.032*reach,-.076*release-.193*draw+.012*seat-.042*reach,.141*release+.013*draw)
  hand.rotation.z=.128*release
  box.position.set(-.021*draw,-.193*draw+.01*seat,.013*draw)
  flare.visible=kick>.57
  if(flare.visible)flare.scale.setScalar(.81+kick*.27)
  // A collimated dot follows the camera axis, while the tube and lens are
  // free to move. Let the dot appear only when the eye is inside the bore.
  red.visible=false
  if(aim>.77){
    eyeRay.set(0,0,sightZ+.023).applyQuaternion(g.quaternion).add(g.position)
    eyeRay.x=eyeRay.y=0
    red.position.copy(eyeRay).sub(g.position).applyQuaternion(inverse.copy(g.quaternion).invert())
    red.visible=red.position.x**2+red.position.y**2<.029**2
  }
}

export function soldierModels(sim,material){
  const soldier=uniforms(material)
  return sim.units.map(u=>u.side===3?outfit(soldier(u),material):soldier(u))
}
export function pose(model,u,dt,time,level){
  animate(model,u,dt,time,level)
}
