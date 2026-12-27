import * as T from 'three'
import {PI,TAU,lerp,clamp} from './world.js'
import {Batch,tint} from './mesh.js'
import {uniforms,animate} from './infantry.js'
import {muzzleFlash} from './flash.js'
import {RELOAD} from './sim.js'
import {KNIFE_TIME} from './combat.js'

const black=0x252b2c,steel=0x525957,oxide=0x34393b,ink=0x121719,edge=0x757b76
const alloy=0x464949,bronze=0x8e7b50,white=0xcac4a7
const smooth=(x,a,b)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)}

// The muzzle points down -Z. Keep real dimensions throughout, including
// the clear bore of the optic, so the inner wall occludes at oblique angles.
class Hardware extends Batch{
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

// Generate one indexed strip per panel. The duplicated UV seam is under the
// arm, but both sides use the same wrapped tangent so it lights continuously.
function loft(b,rows,n,layer,sample,color,closed=false){
  const first=b.positions.length/3
  const grid=rows.map((row,j)=>Array.from({length:n},(_,i)=>sample(row,TAU*i/n+PI/2,j)))
  const at=(j,i)=>grid[clamp(j,0,rows.length-1)][(i+n)%n]
  for(let j=0;j<rows.length;j++)for(let i=0;i<=n;i++){
    const p=at(j,i),normal=at(j,i+1).clone().sub(at(j,i-1))
    normal.cross(at(j+1,i).clone().sub(at(j-1,i))).normalize()
    const rgb=color(rows[j],i%n,j)
    b.positions.push(p.x,p.y,p.z)
    b.normals.push(normal.x,normal.y,normal.z)
    b.colors.push((rgb>>16)/255,(rgb>>8&255)/255,(rgb&255)/255)
    b.map(.14+.72*i/n,.1+.79*j/(rows.length-1),layer)
    if(i<n&&j+1<rows.length){
      const k=first+j*(n+1)+i
      b.indices.push(k,k+1,k+n+2,k,k+n+2,k+n+1)
    }
  }
  if(closed){
    const last=first+(rows.length-1)*(n+1)
    for(let i=1;i<n-1;i++)b.indices.push(first,first+i+1,first+i,last,last+i,last+i+1)
  }
  return (j,i,depth)=>{
    const k=3*(first+j*(n+1)+i)
    return new T.Vector3().fromArray(b.positions,k).addScaledVector(new T.Vector3().fromArray(b.normals,k),depth)
  }
}

const canvas=0x7c745b,suede=0x665f48,guard=0x444536,welt=0x36382e
// Transport the cross-section down a bent finger. Rows give the centre,
// width, optional thickness and colour of each successive knuckle.
function glovePart(b,rows,color,n=9,axis=[0,0,1]){
  const points=rows.map(row=>new T.Vector3().fromArray(row))
  let cross=new T.Vector3(...axis)
  const frames=points.map((p,j)=>{
    const dir=points[Math.min(j+1,points.length-1)].clone().sub(points[Math.max(0,j-1)]).normalize()
    const up=dir.clone().cross(cross).normalize()
    cross=up.clone().cross(dir)
    return [cross,up]
  })
  return loft(b,rows,n,5,(row,a,j)=>{
    const [x,y]=frames[j]
    return points[j].clone().addScaledVector(x,row[3]*Math.cos(a)).addScaledVector(y,(row[4]??row[3])*Math.sin(a))
  },row=>row[5]??color,true)
}

function stitching(b,path,r,color){
  for(let i=1;i<path.length;i++){
    const p=path[i-1],q=path[i]
    b.rod(p.x,p.y,p.z,q.x,q.y,q.z,r,color,1,5,true)
  }
}

// The face uses the same atlas inset and orientation as the field uniform.
function watch(b,center,forward,normal){
  const right=forward.clone().cross(normal)
  b.location.makeBasis(right,forward,normal).setPosition(center)
  b.finish(.65,.24)
  b.box(0,0,.002,.044,.051,.012,0x353930)
  b.box(0,0,.008,.04,.048,.006,0x484c3c)
  b.tube(0,0,.011,.023,.009,0x242a25,.965,24,PI/2)
  b.finish(.45,.3)
  b.tube(0,0,.015,.021,.002,0x656756,1,24,PI/2)
  for(const sign of [-1,1]){
    b.tube(sign*.022,.008,.006,.0038,.004,steel,1,8,0,0,PI/2)
    b.box(0,sign*.025,0,.03,.003,.008,0x222820)
    for(const x of [-.017,.017]){
      b.tube(x,sign*.021,.011,.002,.0014,0x898978,1,6,PI/2)
    }
  }
  const first=b.positions.length/3
  b.finish(.24,.1)
  for(let i=0;i<24;i++){
    const x=Math.cos(i*TAU/24),y=Math.sin(i*TAU/24)
    const p=new T.Vector3(x*.0198,y*.0198,.0162).applyMatrix4(b.location)
    b.positions.push(p.x,p.y,p.z);b.normals.push(normal.x,normal.y,normal.z)
    b.colors.push(1,1,1)
    b.map((422.5+70*x)/512,(425.5-70*y)/512,4)
    if(i>1)b.indices.push(first,first+i-1,first+i)
  }
  b.location.identity()
}

function sleeve(b,side,start,end,left=false){
  const elbow=new T.Vector3(...start),wrist=new T.Vector3(...end)
  const axis=wrist.clone().sub(elbow),length=axis.length()
  axis.normalize()
  const u=axis.clone().cross(new T.Vector3(0,1,0)).normalize(),v=axis.clone().cross(u)
  const point=(d,a,r)=>wrist.clone().addScaledVector(axis,d).addScaledVector(u,r*Math.cos(a)).addScaledVector(v,r*.93*Math.sin(a))
  // Draw the cloth into the cuff, stacking diagonal folds above the strap.
  const steps=left?22:10,sides=left?16:10
  const rows=Array.from({length:steps},(_,i)=>1-(1-i/(steps-1))**1.23)
  b.finish(.9,0)
  loft(b,rows,sides,side,(t,a)=>{
    const wave=34*t+1.58*Math.sin(2*a+5*t)+.64*Math.sin(3*a-6*t)
    const fold=.0054*Math.sin(wave)-.0021*Math.sin(2*wave+.4)+.0025*Math.cos(6*a-7*t)
    const r=.083-.024*t+fold*(1-.87*smooth(t,.77,.936))+.006*Math.sin(t*PI)-.013*smooth(t,.8,.98)
    return point((t-1)*length-.064,a,r)
  },(t,i)=>tint(0xffffff,.916+.05*Math.cos(2*i+13*t)-.22*smooth(t,.84,1)))
  b.finish(.83,0)
  const band=[
    [-.09,.055,guard],[-.086,.061,welt],[-.081,.061,suede],[-.076,.059,suede],
    [-.073,.059,guard],[-.07,.056,welt],[-.067,.057,guard],[-.041,.055,guard],
    [-.038,.054,welt],[-.035,.053,0x282b24],[-.012,.05,welt],[-.007,.051,guard],
    [.003,.051,guard],[.007,.047,welt],[.01,.039,welt]
  ]
  loft(b,band,sides,5,([d,r],a)=>point(d,a,r),row=>row[2],true)
  if(left){
    const n=u.clone().multiplyScalar(.43).addScaledVector(v,-.903).normalize()
    watch(b,wrist.clone().addScaledVector(axis,-.054).addScaledVector(n,.05),axis,n)
  }
  b.finish(.8,.01)
}

function glove(b,side){
  sleeve(b,side,[-.348,-.221,-.179],[-.106,-.131,-.509],true)
  // Cupped palm against the left side of the fore-end.
  glovePart(b,[
    [-.123,-.138,-.486,.041,.042,welt],[-.107,-.13,-.507,.045,.044,guard],
    [-.096,-.125,-.524,.043,.044,suede],[-.085,-.12,-.538,.038,.045],
    [-.072,-.115,-.557,.034,.046],[-.065,-.111,-.579,.028,.044],
    [-.061,-.111,-.602,.024,.041],[-.057,-.114,-.621,.022,.037],
    [-.051,-.118,-.638,.016,.026],[-.046,-.124,-.649,.005,.008]
  ],canvas,16,[1,0,0])
  glovePart(b,[
    [-.067,-.127,-.542,.014,.01],[-.048,-.133,-.551,.023,.014],
    [-.039,-.137,-.565,.031,.016],[-.036,-.138,-.595,.037,.017],
    [-.031,-.137,-.628,.033,.015],[-.033,-.134,-.643,.014,.008]
  ],suede,10,[1,0,0])
  // Articulated thumb hooked over the bevel, with a rubber tip and
  // a raised knuckle panel. Keep the top edge below the sight line.
  const thumb=glovePart(b,[
    [-.104,-.104,-.52,.015,.018],[-.096,-.093,-.528,.023,.022],
    [-.086,-.08,-.539,.024,.025],[-.077,-.07,-.55,.022,.024],
    [-.066,-.062,-.563,.019,.02],[-.058,-.057,-.578,.018,.018],
    [-.052,-.055,-.589,.016,.016,suede],[-.046,-.052,-.602,.015,.015,suede],
    [-.041,-.05,-.612,.014,.013,guard],[-.035,-.048,-.621,.012,.012,guard],
    [-.032,-.048,-.626,.008,.009,welt],[-.031,-.048,-.629,.002,.002,welt]
  ],canvas,13,[1,0,0])
  // Reinforcement runs along the outside of the thumb. Leave a flexible
  // gap across the joint, with short protective ribs above the crease.
  b.finish(.66,.02)
  for(const i of [4,8])stitching(b,[1,2,3,4,5,6,7,8].map(j=>thumb(j,i,.0006)),.00082,0xaaa083)
  for(const j of [2,3,4,7]){
    stitching(b,[4,5,6,7,8].map(i=>thumb(j,i,.001)),.0027,j===7?welt:guard)
  }
  b.finish(.78,0)
  glovePart(b,[
    [-.126,-.115,-.529,.009,.003],[-.118,-.105,-.543,.023,.007],
    [-.104,-.102,-.558,.023,.008],[-.093,-.101,-.579,.019,.006],
    [-.087,-.101,-.589,.011,.003]
  ],guard,10,[0,1,0])
  for(let i=0;i<4;i++){
    const z=-.633+i*.024,tip=[-.087,-.081,-.089,-.101][i]
    glovePart(b,[
      [-.045,-.136,z,.011],[-.017,-.14,z,.013],[.003,-.136,z,.0126],
      [.019,-.132,z+.001,.012], [.031,-.125,z+.002,.0128,null,suede],
      [.039,-.118,z+.004,.011,null,guard],[.045,tip-.012,z+.006,.011,null,guard],
      [.046,tip,z+.007,.009,null,welt],[.045,tip+.006,z+.007,.003,null,welt]
    ],canvas)
  }
}

// The pistol grip and the blade both close in the right palm. Keep the
// index finger separate on the rifle and curl all four around the hilt.
function grip(b,side,knife=false){
  if(knife)sleeve(b,side,[.275,-.345,-.109],[.065,-.035,.035])
  else sleeve(b,side,[.228,-.334,.106],[.068,-.184,-.168])
  const y=knife?0:-.183,z=knife?0:-.223,w=knife?.02:.024
  const part=(rows,c,n,dir)=>glovePart(b,rows.map(([x,h,d,...r])=>[x,y+h,z+d,...r]),c,n,dir)
  part([knife?[.079,-.055,.026,.036,.038,welt]:[.073,0,.057,.04,.042,welt],
    [.062,knife?-.023:-.005,.036,.038,.042,suede],[.057,-.007,.03,.042,.045],
    [.044,0,.006,.031,.052],[.037,0,-.013,.026,.049],[.027,0,-.024,.015,.04]
  ],suede,12,[1,0,0])
  const thumb=part([[.052,.001,.024,.016],[.04,.019,.033,.019],[.022,.029,.033,.017],
    [.004,.037,.029,.016],[-.014,.037,.019,.014,null,guard],
    [-.024,.03,.007,.011,null,guard],[-.025,.028,.003,.004]],canvas,9,[0,1,0])
  if(knife){
    for(const j of [1,2,3])stitching(b,[3,4,5,6].map(i=>thumb(j,i,.001)),.002,guard)
  }
  if(!knife)part([[.044,.026,-.013,.013],[.036,.034,-.033,.013],[.023,.042,-.047,.011],
    [.006,.044,-.047,.01],[-.006,.041,-.042,.008,null,guard]],suede,8,[0,1,0])
  for(let j=knife?0:1;j<4;j++){
    const h=.033-j*.023,d=knife?0:h*.24
    part([[.045,h,-.011+d,.01],[.031,h,-.024+d,.012],[.016,h,-w-.008+d,.012],
      [-.005,h,-w-.01+d,.012],[-w,h,-.022+d,.011],[-w-.007,h,-.008+d,.011,null,suede],
      [-w-.006,h,.011+d,.01,null,guard],[-w+.001,h,.022+d,.009,null,guard],
      [-w+.007,h,.025+d,.003,null,guard]
    ],canvas,8,[0,1,0])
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
  grip(b,side,true)
  return b.mesh(mat)
}

export function weapon(mat,side=0){
  const group=new T.Group(),rifle=new T.Group()
  const body=new Hardware(),trigger=new Hardware(),support=new Hardware(),mag=new Hardware()
  // Batching the grip with the receiver would send the entire weapon
  // through the textured software path. Only the gloves need the atlas.
  upper(body);optic(body);magazine(mag)
  grip(trigger,side);glove(support,side)
  const main=body.mesh(mat),hand=support.mesh(mat),box=mag.mesh(mat)
  const optics=glass(),red=emitter()
  red.visible=false
  const flare=muzzleFlash()
  flare.position.set(0,-.085,-1.084)
  flare.visible=false
  const knife=combatKnife(mat,side)
  knife.visible=false
  rifle.add(main,trigger.mesh(mat),hand,box,optics,red,flare)
  group.add(rifle,knife)
  group.userData={rifle,main,knife,flare,optics,red,hand,box,low:0,sprint:0,previous:0,followX:0,followY:0}
  return group
}

const eyeRay=new T.Vector3(),inverse=new T.Quaternion()
const foreEnd=new T.Vector3(0,-.076,-.604),magWell=new T.Vector3(0,-.233,-.427)
export function positionWeapon(group,aim,kick,walk,t,p,time,swayX,swayY){
  const state=group.userData,{rifle:g,knife,red,hand,box,flare}=state
  const dt=clamp(time-state.previous,0,.2)
  const low=p.crouch?1:0
  state.low=state.previous?lerp(state.low,low,1-Math.exp(-dt*11)):low
  state.previous=time
  knife.visible=p.melee>0
  let lower=0
  if(knife.visible){
    const phase=1-p.melee/KNIFE_TIME
    // Drop the carbine out of the way before the wrist rises. Both
    // exchanges happen below the frame, with no one-frame equipment cut.
    lower=smooth(phase,0,.2)*(1-smooth(phase,.79,1))
    const draw=smooth(phase,.008,.29)*(1-smooth(phase,.69,.981))
    const drive=smooth(phase,.28,.49)*(1-smooth(phase,.51,.79))
    knife.position.set(.205-.115*drive,-.536+.399*draw+.054*drive,-.338-.264*drive)
    knife.rotation.set(-.22-1.01*drive,.07+.2*drive,.24-.056*drive,'YXZ')
  }
  g.visible=lower<1
  state.sprint=lerp(state.sprint,p.sprinting?clamp(p.moving/5,0,1):0,1-Math.exp(-dt*11))
  state.followX=lerp(state.followX,swayX||0,1-Math.exp(-dt*21))
  state.followY=lerp(state.followY,swayY||0,1-Math.exp(-dt*21))
  const hip=1-aim,sprint=state.sprint*hip
  const pace=walk*(hip+.035)*(1-.22*state.low),breath=hip*Math.sin(time*1.93)
  const phase=clamp(1-(p.reload||0)/RELOAD,0,1)
  const reload=p.reload>0?smooth(phase,0,.24)*(1-smooth(phase,.74,1)):0
  const release=smooth(phase,.105,.305)*(1-smooth(phase,.72,.91))
  const draw=smooth(phase,.306,.46)*(1-smooth(phase,.55,.697))
  const reach=Math.sin(PI*release)
  const seat=Math.exp(-Math.pow((phase-.71)*35,2))
  const mx=state.followX*hip,my=state.followY*hip
  // Short rearward impulse with a delayed rise. The return passes just below
  // neutral, then settles. Reloading and sprinting use eased shoulder arcs.
  const rear=kick*kick, lift=kick*(1.57-.57*kick)-.23*(Math.sqrt(kick)-kick)
  const step=Math.sin(t),heel=Math.cos(2*t-.3)
  g.position.set(
    .176*hip+.011*step*pace+.013*sprint+.009*reload+mx*.00012,
    (-.126+.009*state.low)*hip+.006*heel*pace-.0025*breath-.028*sprint+.062*reload+.008*draw+my*.00011+.006*lift-.005*seat-.51*lower,
    -.053*hip+.093*aim+.035*rear-.025*reload+.004*pace*heel)
  g.rotation.set(
    .033*hip+.03*lift+.049*reload-.085*sprint-.005*heel*pace+my*.00013+.005*seat-.26*lower,
    .104*hip+.009*step*pace+.35*sprint+.34*reload-.016*draw+mx*.00014+.004*lift,
    -.116*hip-.013*Math.cos(t)*pace-.84*reload-.34*sprint-.092*aim*hip-.003*breath+.008*lift-.3*lower,'YXZ')
  if(p.lift){g.position.y-=p.lift*.056;g.rotation.z-=p.lift*.35}
  box.position.set(-.021*draw,-.193*draw+.01*seat,.013*draw)
  // Rotate around the grasp point rather than the weapon origin. The
  // support glove tracks the magazine through extraction and reseating.
  hand.rotation.set(PI*.5*release,0,-.12*reach)
  hand.position.copy(foreEnd).applyQuaternion(hand.quaternion).negate()
    .addScaledVector(foreEnd,1-release).addScaledVector(magWell,release)
    .addScaledVector(box.position,release)
  hand.position.x-=.117*reach
  hand.position.y-=.103*reach
  flare.visible=kick>.57&&!knife.visible
  if(flare.visible)flare.scale.setScalar(.81+kick*.27)
  // A collimated dot follows the camera axis, while the tube and lens are
  // free to move. Let the dot appear only when the eye is inside the bore.
  red.visible=false
  if(aim>.77&&!knife.visible){
    eyeRay.set(0,0,sightZ+.023).applyQuaternion(g.quaternion).add(g.position)
    eyeRay.x=eyeRay.y=0
    red.position.copy(eyeRay).sub(g.position).applyQuaternion(inverse.copy(g.quaternion).invert())
    red.visible=red.position.x**2+red.position.y**2<.029**2
  }
}

export function soldierModels(sim,material,laptop){
  const soldier=uniforms(material,laptop)
  return sim.units.map(u=>{
    const actor=soldier(u)
    actor.sim=sim
    return actor
  })
}
export function pose(model,u,dt,time,level,x,z){
  animate(model,u,dt,time,level,x,z)
}
