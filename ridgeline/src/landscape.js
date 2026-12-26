import * as T from 'three'
import {height,rng,TAU,PI,types} from './world.js'
import {staticBounds,CardOrder,Occluders} from './visibility.js'
import {tint,makeTexture} from './mesh.js'
import {Village,materials,boulder,BARK,ROCK,PLANK,PLASTER,STONE,TILE,SLATE,FLAT,GLASS,LAMP,STEEL} from './surfaces.js'
import {groundMask,makeTerrain} from './ground.js'
import {sunUniforms} from './sun.js'
import {tufts,scrubMap} from './undergrowth.js'
import {atmosphere as fog,makeMaterial} from './light.js'
import skySrc from '../assets/alps.webp'
import pineSrc from '../assets/fir.webp'
import grassSrc from '../assets/grass.webp'
const files={}
export function preload(){
  materials()
  for(const [name,src] of Object.entries({sky:skySrc,pine:pineSrc,grass:grassSrc})){
    if(files[name])continue
    const tex=files[name]=new T.TextureLoader().load(src)
    if(name==='grass'){tex.wrapS=tex.wrapT=T.MirroredRepeatWrapping;tex.anisotropy=2}
  }
}

// Keep narrow trim separate from the large surfaces of a tile. The CPU
// colour cache and the sun bake both see immutable, whole meshes.
const TRIM=.1
class Scenery extends Village {
  constructor(blockers){
    super()
    this.blockers=blockers
    this.trim=new Village()
  }
  fine(){
    this.trim.location.copy(this.location)
    return this.trim.use(this.layer,this.repeat)
  }
  solid(x,y,z,w,h,d,col){
    this.box(x,y,z,w,h,d,col)
    // Mission items rotate only in quarter turns, so this is an exact box.
    const box=new T.Box3(new T.Vector3(x-w/2,y-h/2,z-d/2),new T.Vector3(x+w/2,y+h/2,z+d/2))
    this.blockers.add(box.applyMatrix4(this.location))
  }
  box(x,y,z,w,h,d,col,rx=0,ry=0,rz=0){
    const limit=TRIM/this.location.elements[5] // uniform scale before rotation
    const keep=(h>limit&&d>limit?1:0)|(w>limit&&d>limit?2:0)|(w>limit&&h>limit?4:0)
    if(keep)super.box(x,y,z,w,h,d,col,rx,ry,rz,keep)
    if(keep!==7)this.fine().box(x,y,z,w,h,d,col,rx,ry,rz,7^keep)
  }
}
export function environment(scene,sim){
  preload()
  const random=rng(sim.map.seed)
  const sky=new T.Mesh(new T.SphereGeometry(290,32,16),new T.ShaderMaterial({
    depthWrite:false,side:T.BackSide,uniforms:{skyMap:{value:files.sky}},
    vertexShader:`varying vec3 vDir;void main(){vDir=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}`,
    fragmentShader:`varying vec3 vDir;uniform sampler2D skyMap;
      void main(){
        vec3 d=normalize(vDir);
        float u=1.-abs(fract((atan(d.x,-d.z)/6.283185+.24))*2.-1.);
        float v=asin(d.y)*1.07+.114;
        vec3 col=texture2D(skyMap,vec2(u,clamp(v,.002,.999))).rgb;
        col=mix(col,vec3(.52,.61,.65),smoothstep(.86,1.48,v)*.52);
        col=mix(col,vec3(.725,.722,.66),(1.-smoothstep(-.06,.325,v))*.65);
        gl_FragColor=vec4(col,1.);
      }`}))
  sky.renderOrder=6
  scene.add(sky)
  const shadows=groundMask(sim.map)
  // These three textures use fixed seeds. Share their CPU-side canvas data
  // across drafts just like the artwork, even when GPU resources are freed.
  const detail=files.grain??=grain()
  const {surface,relief}=materials()
  const uniform={...sunUniforms(),shadowTex:{value:shadows},grainTex:{value:detail},
    uPhoto:{value:surface},relief:{value:relief},panorama:{value:files.sky},lantern:{value:new T.Vector3(0,-500,0)}}
  const material=makeMaterial(uniform,'static'),mobile=makeMaterial(uniform,'mobile'),gun=makeMaterial(uniform,'gun')
  const terrain=makeTerrain(uniform,files.grass)
  scene.add(terrain)
  const trees=[],bushes=[],tiles=new Map(),lights=[],blockers=new Occluders()
  function tile(x,z){
    const id=Math.floor(x/27)+Math.floor(z/27)*16
    if(!tiles.has(id))tiles.set(id,new Scenery(blockers))
    return tiles.get(id)
  }
  for(const o of sim.map.items){
    const {k,x,z,s}=o
    const y=height(x,z)
    const batch=tile(x,z).use(FLAT).at(x,y,z,-o.r*PI*.5,s)
    if(k==='fir'){
      trees.push({x,y,z,s,angle:random()*PI})
      // The ends are buried in the terrain and the crown.
      batch.use(BARK).rod(0,-.59,0,0,7.01,0,.323,0x735d4c,.48,8,true)
      for(let i=0;i<2;i++){
        const h=2+random()*3,az=random()*TAU
        batch.fine().rod(0,h,0,.62*Math.cos(az),h+.13,.62*Math.sin(az),.055,0x513d2d,.3,4,true)
      }
    }
    if(k==='bush')bushes.push(o)
    if(k==='rock')boulder(batch,random,tint)
    if(['wall','fence','crate','truck'].includes(k))prop(batch,k,random)
    if(['chapel','cabin','barn','shed'].includes(k))building(batch,k,random,lights,o)
  }
  for(let j=0;j<670;j++){
    const x=random()*264-132,z=random()*264-132
    if(Math.max(Math.abs(x),Math.abs(z))<81)continue
    trees.push({x,z,y:height(x,z)-2.3,s:random()*.59+.66,angle:random()*PI})
  }
  addDetails(sim,random,tile)
  if(lights.length)uniform.lantern.value.copy(lights[0])
  const scenery=[]
  for(const main of tiles.values())for(const batch of [main,main.trim]){
    if(!batch.indices.length)continue
    const mesh=staticBounds(batch.mesh(material))
    mesh.userData.trim=batch===main.trim?TRIM:0
    scene.add(mesh)
    scenery.push(mesh)
  }
  const cover=foliage(scene,trees,bushes,sim,uniform,random)
  return {sky,scenery,blockers,uniforms:uniform,surface,relief,mobile,material,gun,lights,cover,shadows,terrain,detail}
}
function grain(){
  const rand=rng(12)
  return makeTexture(256,256,(ctx,w,h)=>{
    const pix=ctx.createImageData(w,h)
    for(let i=0;i<pix.data.length;i+=4){
      const v=rand()*170+45
      pix.data[i]=v;pix.data[i+1]=rand()*230;pix.data[i+2]=rand()*230;pix.data[i+3]=255
    }
    ctx.putImageData(pix,0,0)
  },true)
}
function foliage(scene,trees,bushes,sim,uniforms,random){
  const grassTex=files.tufts??=tufts(),scrubTex=files.scrub??=scrubMap()
  function layer(map,grass){
    const p=[],uv=[],color=[],idx=[]
    function quad(x,y,z,w,h,r,l,u=1,v=1,bottom=0,u0=0){
      const a=Math.cos(r)*w*.5,b=Math.sin(r)*w*.5
      const k=p.length/3
      const slope=grass?(height(x+a,z+b)-height(x-a,z-b))*.5:0
      p.push(x-a,y-slope,z-b,x+a,y+slope,z+b,x+a,y+h+slope,z+b,x-a,y+h-slope,z-b)
      uv.push(u0,bottom,u,bottom,u,v,u0,v);color.push(l*.62,l*.62,l,l)
      idx.push(k,k+1,k+2,k,k+2,k+3)
    }
    // Preserve the UVs and projected size of the original card. Follow the
    // painted crown past v=.62 to skip its transparent upper corners.
    function pine(x,y,z,w,h,r,l){
      const a=Math.cos(r)*w,b=Math.sin(r)*w,k=p.length/3
      for(const [v,t] of [[.123,.4],[.62,.4],[1,.078]]){
        const top=y+h*v-.18,light=l*(.62+.38*(v-.123)/.877)
        p.push(x-a*t,top,z-b*t,x+a*t,top,z+b*t)
        uv.push(.5-t,v,.5+t,v);color.push(light,light)
      }
      idx.push(k,k+1,k+3,k,k+3,k+2,k+2,k+3,k+5,k+2,k+5,k+4)
    }
    function add(parent=scene,shared=null){
      const g=new T.BufferGeometry()
      g.setAttribute('position',new T.Float32BufferAttribute(p,3))
      g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
      g.setAttribute('light',new T.Float32BufferAttribute(color,1));g.setIndex(idx)
      const m=shared||new T.ShaderMaterial({side:T.DoubleSide,uniforms:{map:{value:map},...uniforms},
        vertexShader:`attribute float light;varying vec2 vuv;varying float lum;
        varying vec4 mist;varying float rim;
        ${fog}
        uniform float detailLevel;
        uniform float frameClock;
        uniform highp sampler2DShadow sunDepth;
        uniform mat4 sunMatrix;
        varying float key;
        void main(){
          vec3 wp=position;
          lum=light;
          vuv=uv;
          ${grass?`
            float reach=detailLevel<.5?19.:detailLevel>1.5?46.:32.;
            float fade=smoothstep(reach*.56,reach,length(wp-cameraPosition));
            if(fade>=1.){
              gl_Position=vec4(0.,0.,3.,1.);
              key=0.;rim=0.;mist=vec4(0.,0.,0.,1.);return;
            }
            wp.y-=fade*.95;
            wp.x+=sin(frameClock*1.56+wp.z*.86+wp.x*1.93)*.025*(1.-uv.y);
          `:''}
          vec3 st=(sunMatrix*vec4(wp+vec3(0.,.16,0.),1.)).xyz*.5+.5;
          key=textureLod(sunDepth,st,0.);
          vec3 ray=wp-cameraPosition;
          float d=max(.01,length(ray));
          rim=max(dot(ray/d,lightDir),0.);
          mist=haze(wp.y,d,rim);
          gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
        }`,
        fragmentShader:`varying vec2 vuv;varying float lum;uniform sampler2D map;
        varying float key;varying vec4 mist;varying float rim;
        void main(){
          vec4 tex=texture2D(map,vuv);
          if(tex.a<${grass?'.316':'.41'})discard;
          vec3 rgb=tex.rgb*lum;
          float edge=(1.-tex.a)*rim*rim;
          ${grass?`
            rgb*=vec3(.46,.55,.63)+vec3(.81,.57,.35)*key;
            rgb+=vec3(.31,.19,.07)*(edge+.15)*key;
          `:`
            rgb*=vec3(.57,.65,.73)+vec3(.49,.37,.21)*key;
            rgb+=vec3(.016,.029,.034)+vec3(.21,.14,.036)*(edge+.21)*(.24+.76*key);
          `}
          gl_FragColor=vec4(rgb*mist.w+mist.rgb,1.);
        }`})
      const mesh=new T.Mesh(g,m)
      mesh.renderOrder=grass?4:3;parent.add(mesh)
      return mesh
    }
    return {quad,pine,add}
  }
  const pines=layer(files.pine,false),meadows=new Map(),scrub=layer(scrubTex,false)
  for(const o of trees){
    const h=o.s*(.86+random()*.33)*12.7,w=h*(.38+random()*.115)
    for(let j=0;j<2;j++)pines.pine(o.x,o.y,o.z,w,h,o.angle+j*PI*.5,.9+random()*.25)
  }
  for(const o of bushes){
    for(let j=0;j<4;j++){
      const x=o.x+Math.sin(2*j)*.45,z=o.z+Math.cos(2*j)*.42
      scrub.quad(x,height(x,z)-.17,z,o.s*2.44,o.s*(1.45+random()*.53),j*PI*.25,.81+random()*.28,1,0,1)
    }
  }
  // Keep grass geometry local to the play area. No individually animated meshes.
  for(let i=0;i<15500;i++){
    const x=random()*160-80,z=random()*160-80
    const edge=sim.world.roadDistance(x,z)
    if(edge<1.63+random()*.41||sim.world.blocked(x,z,.05))continue
    const f=edge<4.6?.92:Math.abs(x)<30&&Math.abs(z)<22?.53:1.
    const s=(.28+random()*.28)*f*(.99+Math.sin(x*.31-z*.23)*.25)
    const r=random()*PI,y=height(x,z)-.05,uva=random()>.56?0:.5
    const key=Math.floor((x+80)/20)+Math.floor((z+80)/20)*8
    if(!meadows.has(key))meadows.set(key,layer(grassTex,true))
    const meadow=meadows.get(key)
    for(let j=0;j<2;j++)meadow.quad(x,y,z,s*1.95,s,r+PI*.5*j,.87+random()*.26,uva+.498,0,1,uva+.002)
  }
  const grass=new T.Group()
  let shared
  for(const [key,tile] of meadows){
    const mesh=staticBounds(tile.add(grass,shared),1)
    mesh.userData.x=(key%8)*20-70;mesh.userData.z=Math.floor(key/8)*20-70
    shared=mesh.material
  }
  scene.add(grass)
  const forest=pines.add(),brush=scrub.add()
  const orders=[new CardOrder(forest,24),new CardOrder(brush,24)]
  return {pines:forest,scrub:brush,orders,grass,grassTex,scrubTex}
}
function prop(b,k,r){
  if(k==='fence'){
    b.use(PLANK)
    for(let i=-3;i<=3;i+=1.5)b.box(i,.4,0,.13,1.62,.16,0x64523e)
    for(const h of [.44,.88])b.box(0,h,-.08,6.08,.205,.085,0x795c42)
  }else if(k==='wall'){
    b.use(STONE)
    b.solid(0,.426,0,5.985,1.876,.564,0x928775)
    for(let j=0;j<7;j++)b.use(ROCK).box((j-3)*.862,1.429,0,.854,.154,.661,tint(0x9b9182,.9+r()*.17))
  }else if(k==='crate'){
    b.use(PLANK)
    for(let i=0;i<3;i++){
      const x=i===0?-.54:i===1?.54:-.38,y=i===2?1.04:.35
      b.box(x,y,0,1.02,.69,1.37,i%2?0x685136:0x766448)
      for(const z of [-.69,.69]){
        for(const h of [-.27,.27])b.box(x,y+h,z,1.02,.1,.08,0x958265)
        b.box(x,y,z,.99,.084,.064,0x978366,0,0,.51)
      }
      for(const dx of [-.43,.43])b.box(x+dx,y,0,.08,.725,1.43,0x36342b)
    }
  }else if(k==='truck'){
    b.box(0,.64,0,2.12,.49,5.74,0x2a3030)
    b.box(0,1.49,-1.65,2.28,1.31,1.68,0x4e593d)
    b.use(GLASS).box(0,1.68,-1.65,2.33,.64,1.75,0x26353a)
    b.use(STEEL)
    b.box(0,2.09,-1.65,2.36,.11,1.82,0x596145)
    b.box(0,1.25,-2.47,2.29,.52,.85,0x565c3b)
    b.box(0,1.59,1,2.31,1.82,3.6,0x515448)
    b.box(0,2.46,1,1.98,.32,3.59,0x5b6050)
    b.box(0,1.75,2.818,1.9,1.44,.065,0x282e2b)
    b.box(0,1.03,2.85,2.3,.69,.087,0x50543d)
    for(const s of [-1,1]){
      b.box(s*.77,1.23,-2.91,.33,.183,.06,0xcebc8a)
      for(const z of [-1.99,.97,2.08]){
        b.tube(s*1.06,.52,z,.54,.39,0x202421,1,12,0,0,PI/2)
        b.tube(s*1.258,.52,z,.263,.084,0x494b42,1,12,0,0,PI/2)
      }
      for(let j=0;j<4;j++)b.box(s*1.17,1.76,-.53+j, .031,1.54,.06,0x363b36)
    }
    b.box(0,1.18,-2.918,.85,.44,.04,0x212823)
  }
}


function building(b,k,r,lights,obj){
  const [,w,d,roof]=types[k],church=k==='chapel',barn=k==='barn',h=church?5.6:roof-w*.20
  const stucco=[0xd1b891,0xc7baa4,0xb78f70,0xb3a489][Math.floor(r()*4)]
  const wall=church?0xd9c7aa:barn?0x77503b:stucco
  const wood=0x503b2f, dark=0x302c29,glaze=0x29393e
  const tile=church?0x4c5659:[0x884d39,0x95523e,0x624c43,0x615554][Math.floor(r()*4)]
  b.use(STONE).box(0,-.4,0,w+.24,1.67,d+.26,0x766f62)
  b.use(barn?PLANK:PLASTER).solid(0,h*.5,0,w,h,d,wall)
  if(!barn)b.use(STONE).box(0,.43,0,w+.12,.62,d+.12,0x948c80)
  for(let s of [-1,1]){
    b.use(church?ROCK:PLANK)
    for(let t of [-1,1])b.box(s*w/2,h*.5,t*d/2,.18,h,.18,church?0x93816b:wood)
    if(barn)for(let i=-w/2+.34;i<w/2;i+=.38)b.box(i,h*.5,s*d*.5,.043,h,.048,0x423025)
    b.box(0,h-.14,s*d*.5,w,.16,.119,wood)
    b.box(s*w*.5,h*.5,0,.076,.11,d,barn?0x34261c:wall)
    const slope=church?.64:.425, rise=w*.5*Math.tan(slope),len=(w*.5+.54)/Math.cos(slope)
    const peak=h+rise
    b.use(barn?PLANK:PLASTER)
    if(s===1)b.tri(-w*.5,h,d*.5,w*.5,h,d*.5,0,peak,d*.5,wall)
    else b.tri(w*.5,h,-d*.5,-w*.5,h,-d*.5,0,peak,-d*.5,wall)
    b.use(church||tile===0x615554?SLATE:TILE)
    b.box(s*(w*.25+.27),peak-rise*.5-.27*Math.tan(slope),0,len,.18,d+1.05,tile,0,0,-s*slope)
    b.use(PLANK)
    b.box(s*(w*.5+.48),h-.271,0,.12,.245,d+1.16,wood)
    b.box(s*(w*.25+.25),peak-rise*.5-.07,d*.5+.564,len,.24,.113,wood,0,0,-s*slope)
    if(!church){
      const front=s*(d*.5+.07)
      b.box(0,h+.37,front,.58,.64,.075,0x493629)
      b.use(GLASS).box(0,h+.37,front+s*.05,.46,.55,.04,0x2e383e)
      b.use(PLANK)
      for(let k=0;k<3;k++)b.box(0,h+.216+k*.147,front+s*.115,.51,.07,.105,0x684836,-s*.35)
      if(w>5)for(const t of [-1,1]){
        b.box(t*.97,h+.5,front,.112,1.54,.136,wood,0,0,-t*.97)
      }
    }
    // Window recesses and shutters.
    for(let zz=-d*.5+1.4;zz<d*.5-.6;zz+=2.58){
      const y=church?2.39:1.88,sh=church?2.48:1.29
      b.box(s*(w*.5+.04),y,zz,.133,sh+.18,1.16,wood)
      const lit=r()<.19
      b.use(lit?LAMP:GLASS).box(s*(w*.5+.11),y,zz,.09,sh,.98,lit?0xeaa860:glaze)
      b.use(PLANK)
      b.box(s*(w*.5+.165),y,zz,.04,sh,.067,wood)
      b.box(s*(w*.5+.175),y+.13,zz,.04,.05,1.04,wood)
      b.box(s*(w*.5+.1),y-sh*.5-.035,zz,.28,.114,1.32,church?0xc4b79e:wood)
    }
    if(w>5.2)for(const t of [-1,1]){
      const x=t*w*.31,z=s*(d*.5+.04),y=church?2.64:2.01
      b.box(x,y,z,1.34,1.69,.11,wood)
      const lit=r()<.27
      b.use(lit?LAMP:GLASS).box(x,y,z+s*.071,1.12,1.42,.072,lit?0xf4ad66:glaze)
      b.use(PLANK)
      b.box(x,y,z+s*.118,.075,1.43,.042,wood)
      b.box(x,y+.135,z+s*.119,1.19,.068,.04,wood)
      for(const dx of [-1,1]){
        if(church){
          b.use(ROCK).box(x+dx*.64,y,z+s*.08,.14,1.62,.148,0xbcab90)
          continue
        }
        const sx=x+dx*.86
        const color=stucco===0xb78f70?0x49615c:stucco===0xc7baa4?0x674436:0x596050
        b.box(sx,y,z+s*.064,.429,1.64,.095,color)
        for(const yy of [-.6,.6])b.box(sx,y+yy,z+s*.129,.42,.101,.064,tint(color,.7))
        b.box(sx,y,z+s*.131,.074,1.24,.052,tint(color,.82),0,0,dx*.255)
      }
      b.use(ROCK).box(x,y-.851,z+s*.075,1.55,.138,.36,0xb0a188)
      b.use(PLANK)
    }
  }
  b.use(ROCK).box(0,h+w*.5*Math.tan(church?.64:.425)+.059,0,.18,.15,d+1.16,tint(tile,1.18))
  const dw=barn?3.47:church?1.64:1.13,dh=barn?3.17:2.36
  b.use(PLANK).box(0,dh*.5,d*.5+.09,dw+.27,dh+.18,.18,dark)
  b.box(0,dh*.5,d*.5+.194,dw,dh,.08,church?0x71432a:wood)
  for(let x=-dw/2+.14;x<dw/2;x+=.155)b.box(x,dh*.5,d*.5+.237,.014,dh,.02,0x342a22)
  for(const y of [.37,dh-.21])b.box(0,y,d*.5+.25,dw,.094,.051,dark)
  if(!church){
    b.use(STEEL).box(.425,1.13,d*.5+.276,.08,.23,.043,0x3f3830)
    b.box(.37,1.16,d*.5+.32,.17,.045,.071,0xb29461)
    b.use(PLANK).box(0,dh+.12,d*.5+.14,dw+.47,.146,.35,0x604939)
  }
  b.use(ROCK).box(0,.05,d*.5+.24,dw+.35,.33,.58,0x9a8773)
  if(!church){
    b.use(STONE,.52).box(-w*.28,h+.73,-d*.28,.64,2.66,.67,0x835a48)
    b.box(-w*.28,h+2.01,-d*.28,.77,.165,.78,0x9c8067)
  }else{
    chapelFront(b,d*.5,dh,lights)
    b.use(PLASTER).box(0,6.12,3.37,2.95,8.25,2.93,0xcaba9d)
    b.box(0,8.4,3.37,3.21,.28,3.21,0x847864)
    b.box(0,10.63,3.37,2.86,2.28,2.86,0xdac6a7)
    for(const s of [-1,1]){
      b.box(s*1.44,10.68,3.37,.1,1.54,1.09,0x363735)
      b.box(0,10.68,3.37+s*1.438,1.08,1.54,.102,0x363735)
      b.use(PLANK)
      for(let j=0;j<6;j++){
        b.box(s*1.515,10.03+j*.24,3.37,.1,.091,1.1,0x605243,0,0,-s*.3)
        b.box(0,10.03+j*.24,3.37+s*1.52,1.12,.091,.101,0x645447,s*.3)
      }
      b.use(ROCK)
    }
    b.use(SLATE).box(0,11.78,3.37,3.34,.22,3.34,0x3e4848)
    b.tube(0,13.78,3.37,2.27,4.16,0x485259,.019,4,0,PI*.25)
    b.use(STEEL).tube(0,16.18,3.37,.052,1.26,0x292b26)
    b.box(0,16.48,3.37,.7,.083,.1,0x292b26)
  }
}
function chapelFront(b,z,lintel,lights){
  const iron=0x363632,stone=0xc0b199
  // A rounded fanlight, individually cut stones and raised forged hinges.
  b.use(PLANK).tube(0,lintel,z+.12,.912,.18,0x3d2f26,1,24,PI/2)
  b.use(GLASS).tube(0,lintel,z+.144,.78,.151,0x303e3e,1,24,PI/2)
  b.use(ROCK).box(0,.122,z+.285,2.22,.211,.63,0xaa9d89)
  for(const side of [-1,1]){
    for(let j=0;j<6;j++){
      const k=(lintel-.22)/6
      b.box(side*.99,.22+(j+.5)*k,z+.15,.293,k-.011,.34-(j%3)*.014,tint(stone,.87+(j%4)*.039))
    }
    b.box(side*.99,lintel,z+.175,.373,.177,.355,0xdacdb8)
  }
  for(let j=0;j<=12;j++){
    const theta=(j+.5)*PI/13
    b.box(Math.cos(theta)*.99,lintel+Math.sin(theta)*.99,z+.155,.32+(j===6?.11:0),.237,j===6?.413:.329,tint(stone,.9+(j%3)*.065),0,0,theta)
  }
  b.use(PLANK).box(0,lintel,z+.234,1.72,.114,.106,0x422e22)
  b.use(STEEL)
  for(let j=1;j<6;j++){
    const t=PI*j/6
    b.rod(0,lintel,z+.24,Math.cos(t)*.79,lintel+Math.sin(t)*.79,z+.24,.018,iron,1,5)
  }
  for(const s of [-1,1]){
    for(const y of [.57,1.92]){
      b.box(.581*s,y,z+.27,.515,.087,.035,iron)
      b.box(.254*s,y,z+.27,.107,.112,.038,iron,0,0,.785)
      for(const pos of [.26,.477,.694])b.oval(s*pos,y,z+.29,.023,.024,.011,0x8d7c5b)
    }
    b.box(s*.116,1.14,z+.256,.13,.275,.034,iron)
    b.tube(s*.116,1.19,z+.31,.039,.096,0xa48b55,1,10,PI/2)
    b.rod(s*.116,1.19,z+.361,s*.116,1.026,z+.361,.024,0xa78651)
  }
  b.box(0,1.27,z+.246,.02,2.17,.026,0x1c1c18)
  // Local warm light on the sheltered side of the court.
  const lx=1.338,ly=1.93,lz=z+.365
  b.box(lx,ly+.08,z+.07,.176,.356,.151,iron)
  b.box(lx,ly+.224,z+.216,.058,.059,.41,iron)
  b.tube(lx,ly+.158,lz,.191,.133,iron,.31,6)
  b.tube(lx,ly-.174,lz,.097,.105,iron,1.51,6)
  b.use(LAMP).tube(lx,ly-.011,lz,.123,.253,0xffb559,1,6)
  for(const j of [-1,1])b.use(STEEL).box(lx+j*.079,ly,lz+.096,.017,.263,.022,iron)
  lights.push(new T.Vector3(lx,ly,lz).applyMatrix4(b.location))
  b.use(ROCK).tube(0,4.59,z+.059,.743,.23,0xc8bca7,1,24,PI/2)
  b.use(GLASS).tube(0,4.59,z+.17,.625,.083,0x26373a,1,24,PI/2)
  for(let j=0;j<6;j++)b.use(PLANK).box(0,4.59,z+.234,1.251,.061,.062,0x5d5041,0,0,j*PI/6)
  b.use(ROCK).tube(0,4.59,z+.25,.153,.074,0xb4966d,1,12,PI/2)
}
function addDetails(sim,r,tile){
  for(const line of sim.map.roads.slice(0,4)){
    let last=null
    for(const p of line){
      const x=p.x+3.46,z=p.z+.4
      if(sim.world.blocked(x,z,.28))continue
      const y=height(x,z),b=tile(x,z).at(0,0,0)
      b.use(PLANK).tube(x,y+2.9,z,.102,5.91,0x54483d,.84,6)
      b.box(x,y+5.6,z,1.39,.1,.11,0x635444)
      b.use(STEEL)
      for(const s of [-.56,.56]){
        b.tube(x+s,y+5.76,z,.051,.23,0xa59675,1,5)
        if(!last)continue
        const at=t=>[x+s+(last.x-x)*t,y+5.82+(last.y-y)*t-.52*Math.sin(PI*t),z+(last.z-z)*t]
        let a=at(0)
        for(let i=1;i<=5;i++){
          const next=at(i/5)
          const wire=tile((a[0]+next[0])*.5,(a[2]+next[2])*.5)
          wire.at(0,0,0).use(STEEL).rod(...a,...next,.018,0x252927,1,3,true)
          a=next
        }
      }
      last={x,y,z}
    }
  }
  const p=sim.extract
  for(const dx of [-3.28,3.28])for(const dz of [-3.28,3.28]){
    const x=p.x+dx,z=p.z+dz,y=height(x,z)
    const b=tile(x,z).at(0,0,0).use(STEEL)
    b.tube(x,y+.44,z,.035,1.04,0x58513b)
    b.box(x,y+.84,z,.113,.24,.12,0x68efad)
    b.box(x,y+.79,z,.135,.063,.14,0xe9f8b6)
  }
  for(let i=0;i<500;i++){
    const x=r()*140-70,z=r()*140-70,y=height(x,z)
    const s=r()*.14+.028
    tile(x,z).trim.at(0,0,0).use(ROCK).oval(x,y,z,s*1.4,s*.65,s,tint(0x7d745c,r()*.72+.7))
  }
}
