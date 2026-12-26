import * as T from 'three'
import {height,rng,TAU,PI} from './world.js'
import {staticBounds,CardOrder,Occluders} from './visibility.js'
import {tint,makeTexture} from './mesh.js'
import {Village,materials} from './surfaces.js'
import {populate,ROCK,PLANK,STEEL} from './scenery.js'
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
  populate(sim.map,random,tile,trees,bushes,lights)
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
