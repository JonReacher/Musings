import {hasVillage,villagePanels,villageStreet} from './canal-village.js'
import * as T from 'three'
import {isMission,rng,TAU,PI} from './world.js'
import {staticBounds,CardOrder,Occluders} from './visibility.js'
import {batchScenery} from './scenery-gl.js'
import {tint,makeTexture} from './mesh.js'
import {Village,materials} from './surfaces.js'
import {populate,ROCK,PLANK,STEEL,LAMP} from './scenery.js'
import {groundMask,makeTerrain} from './ground.js'
import {waterSurface} from './water-surface.js'
import {meadowPatches} from './meadow.js'
import {fieldCover,sandy,surfaceFor} from './regions.js'
import {regionalHorizon,regionalRim} from './horizon.js'
import {sunUniforms} from './sun.js'
import {cables} from './cables.js'
import {tufts,scrubMap,snowPine,tuftData,packCards} from './undergrowth.js'
import {atmosphere as fog,makeMaterial} from './light.js'
import {NightLights,utilityPoles} from './night.js'
import {createFire} from './fire.js'
import {streetSurface} from './theater.js'
import {skyRadius} from './atmosphere.js'
import {larkspurDay} from './color-grade.js'
import {infernoFog,missionAir} from './fog.js'
import {dressVillage} from './village.js'
import {paintedAtlas} from './high/atlas.js'
import {firCrown} from './high/botany.js'
import {broadleafMap,crownCards} from './high/canopy.js'
import {landscapeImage} from './high/materials.js'
import desertSky from '../assets/siesta-sky.webp'
import desertSoil from '../assets/siesta-soil.webp'
import skySrc from '../assets/alps.webp'
import pineSrc from '../assets/fir.webp'
import grassSrc from '../assets/grass.webp'
import villageImage from '../assets/canal-village/atlas.webp'
const files={},detailed={}

// The nine GLB images tile independently. Keep glTF's top-left UV origin
// in all renderers and allocate the array only for maps using this site.
function villageTextures(high){
  const side=high?1024:512,tex=new T.DataArrayTexture(new Uint8Array(36).fill(185),1,1,9)
  tex.wrapS=tex.wrapT=T.RepeatWrapping
  tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter
  tex.generateMipmaps=true;tex.anisotropy=4;tex.needsUpdate=true
  const image=new Image()
  tex.userData.loaded=new Promise(resolve=>{
    image.onload=()=>{
      const canvas=document.createElement('canvas')
      canvas.width=canvas.height=side
      const ctx=canvas.getContext('2d',{alpha:false,willReadFrequently:true})
      const data=new Uint8Array(side*side*4*9)
      for(let i=0;i<9;i++){
        ctx.drawImage(image,(i%3)*1024,(i/3|0)*1024,1024,1024,0,0,side,side)
        data.set(ctx.getImageData(0,0,side,side).data,i*side*side*4)
      }
      tex.dispose()
      tex.image={data,width:side,height:side,depth:9}
      tex.userData.ready=true
      tex.needsUpdate=true
      resolve()
    }
    image.onerror=()=>{tex.userData.failed=true;resolve()}
  })
  image.src=villageImage
  return tex
}
export function preload(map,assetQuality){
  const high=assetQuality==='high',library=high?detailed:files
  materials(high)
  if(hasVillage(map))library.village??=villageTextures(high)
  const desert=!!map?.terrain?.arid
  const assets=desert?{desertSky,desertSoil}:{sky:skySrc,grass:grassSrc}
  if(map?.version>=3&&map.environment.sky==='desert')assets.desertSky=desertSky
  if(!high)assets.pine=pineSrc
  if(sandy(surfaceFor(map)?.region))assets.desertSoil=desertSoil
  for(const [name,src] of Object.entries(assets)){
    if(library[name])continue
    const sky=name==='sky'||name==='desertSky'
    // A Studio sky or quality switch may be the first use of this
    // panorama. Signal readiness only after the High finish is present.
    let done
    const ready=new Promise(resolve=>{done=()=>resolve()})
    const tex=library[name]=new T.TextureLoader().load(src,t=>{
      if(high)t.image=landscapeImage(t.image,sky,name==='desertSky'||name==='desertSoil',{horizon:sky})
      done()
    },undefined,done)
    tex.userData.loaded=ready
    if(sky)tex.wrapS=T.MirroredRepeatWrapping
    if(name==='grass'||name==='desertSoil'){tex.wrapS=tex.wrapT=high&&name==='grass'?T.RepeatWrapping:T.MirroredRepeatWrapping;tex.anisotropy=2}
  }
  return library
}

// Keep narrow trim separate from the large surfaces of a tile. The CPU
// colour cache and the sun bake both see immutable, whole meshes.
const TRIM=.1
const distanceCuts={rock:.176,palm:.105,cactus:.124,agave:.124,banana:.059,reeds:.046}
class Scenery extends Village {
  constructor(blockers,high,range,night,blackout){
    super(high)
    this.blockers=blockers
    this.trim=new Village(high)
    this.range=range
    this.night=this.trim.night=blackout?null:night
    this.blackout=this.trim.blackout=blackout
  }
  // A separate range for small High fittings. Allocate only for decorated
  // tiles, and inherit the full transform, including vehicle suspension.
  detail(){
    const close=this.close??=new Village(true)
    close.night=this.night
    close.blackout=this.blackout
    close.location.copy(this.location)
    return close.use(this.layer,this.repeat)
  }
  distant(){
    if(!this.range)return null
    const far=this.far??=new Village(true)
    far.blackout=this.blackout
    far.location.copy(this.location)
    return far.use(this.layer,this.repeat)
  }
  fine(){
    this.trim.location.copy(this.location)
    return this.trim.use(this.layer,this.repeat)
  }
  solid(x,y,z,w,h,d,col){
    this.box(x,y,z,w,h,d,col)
    // An oversized occluder would hide objects beside a tilted prop.
    if(this.location.elements[1]||this.location.elements[9])return
    const box=new T.Box3(new T.Vector3(x-w/2,y-h/2,z-d/2),new T.Vector3(x+w/2,y+h/2,z+d/2))
    // A rotated prop's enclosing box can extend beyond its actual sides.
    // Only trust aligned, full-size faces when testing moving characters.
    const m=this.location.elements
    const aligned=Math.min(Math.abs(m[0]),Math.abs(m[2]))<.000001
    this.blockers.add(box.applyMatrix4(this.location),aligned&&Math.min(w,h,d)*m[5]>TRIM)
  }
  box(x,y,z,w,h,d,col,rx=0,ry=0,rz=0){
    const e=this.location.elements
    const limit=TRIM/(e[1]||e[9]?Math.hypot(e[4],e[5],e[6]):e[5])
    const keep=(h>limit&&d>limit?1:0)|(w>limit&&d>limit?2:0)|(w>limit&&h>limit?4:0)
    if(keep)super.box(x,y,z,w,h,d,col,rx,ry,rz,keep)
    if(keep!==7)this.fine().box(x,y,z,w,h,d,col,rx,ry,rz,7^keep)
  }
}
export function environment(scene,sim,assetQuality='basic',webgl=false){
  const library=preload(sim.map,assetQuality)
  const high=assetQuality==='high'
  const random=rng(sim.map.seed),{arid,bound,span}=sim.world.terrain
  const options=sim.map.version>=3?sim.map.environment:null
  // The comparison link changes only the renderer, leaving Studio drafts intact.
  const grade=!sim.night&&options?.colorGrade==='larkspur'&&
    new URLSearchParams(globalThis.location?.search).get('grade')!=='original'?larkspurDay():null
  const panorama=arid||options?.sky==='desert'?library.desertSky:library.sky,thermal={value:false}
  const air=missionAir(sim.map,sim.night)
  // Put the panorama on the sphere before interpolation. Its UVs already
  // encode azimuth and elevation, including the wrap at the back. Below
  // -22.5 degrees the terrain fills the view even at the map boundary.
  const sky=new T.Mesh(new T.SphereGeometry(skyRadius,64,20,0,TAU,0,PI*.625),new T.ShaderMaterial({
    depthWrite:false,side:T.BackSide,uniforms:{skyMap:{value:panorama},thermal},
    vertexShader:`varying vec2 st;void main(){
      st=vec2(uv.x*2.+.02,(.5-(1.-uv.y)*.625)*3.361504+.114);
      gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
    }`,
    fragmentShader:`varying vec2 st;uniform sampler2D skyMap;uniform bool thermal;
      void main(){
        float v=st.y;
        vec3 col=texture2D(skyMap,vec2(st.x,clamp(v,.002,.999))).rgb;
        col=mix(col,vec3(.52,.61,.65),smoothstep(.86,1.48,v)*.52);
        col=mix(col,vec3(.725,.722,.66),(1.-smoothstep(-.06,.325,v))*.65);
        // A clear sky is cold even when the visible panorama is bright.
        if(thermal)col=vec3(max(0.,.34-.5*dot(col,vec3(.375,.5,.125))));
        gl_FragColor=vec4(col,1.);
      }`}))
  // The shader centres this dome on the camera. Three's CPU culler sees
  // only a sphere at the origin, behind distant players looking outward.
  sky.frustumCulled=false
  sky.renderOrder=6
  scene.add(sky)
  // A single placement list keeps the cast shadows, posts and spans aligned.
  const poles=sim.world.poleLines??utilityPoles(sim)
  const settings=surfaceFor(sim.map)
  const rim=regionalRim(sim.map,sim.world.terrain,settings)
  const shadows=groundMask(sim.map,poles,rim,high)
  // These three textures use fixed seeds. Share their CPU-side canvas data
  // across drafts just like the artwork, even when GPU resources are freed.
  const detail=files.grain??=grain()
  const {surface,relief}=materials(high)
  const uniform={...sunUniforms(),thermal,groundSpan:{value:span},aridTerrain:{value:!!arid},
    shadowTex:{value:shadows},grainTex:{value:detail},
    uPhoto:{value:surface},relief:{value:relief},panorama:{value:panorama},lantern:{value:new T.Vector3(0,-500,0)}}
  if(high)uniform.paintTex={value:paintedAtlas()}
  if(hasVillage(sim.map))uniform.villageTex={value:library.village}
  const material=makeMaterial(uniform,'static'),mobile=makeMaterial(uniform,'mobile'),gun=makeMaterial(uniform,'gun')
  mobile.userData.highAssets=gun.userData.highAssets=high
  const terrain=makeTerrain(uniform,arid||sandy(settings?.region)?library.desertSoil:library.grass,rim,settings)
  scene.add(terrain)
  // A dark settlement still needs moonlight and the player's flashlight.
  const blackout=sim.night&&options?.fixtures===false
  const night=sim.night?new NightLights(blackout?[]:sim.map.items):null
  const fire=createFire(sim,rim,high)
  if(night)night.burning=fire?.burning
  const trees=[],bushes=[],tiles=new Map(),scenery=[],lights=[],blockers=new Occluders()
  if(hasVillage(sim.map))villagePanels(sim.map,blockers)
  function tile(x,z,kind){
    // Cull a room's contents independently of the streets and roof above.
    const room=kind==='interior'
    const range=high&&distanceCuts[kind]||0
    // Split the high-density groves too. A single nearby plant can pull
    // dozens of crowns into the foreground on a tropical hillside.
    const grove=kind==='palm'||kind==='banana'||kind==='reeds'
    const step=high&&(!range||grove)?13.5:27
    const cell=Math.floor(x/step)+Math.floor(z/step)*256
    const id=room?'room '+x+','+z:range?range+'/'+cell:cell
    if(!tiles.has(id)){
      const batch=new Scenery(blockers,high,range,night,blackout)
      batch.room=room
      batch.key=id
      batch.remaining=0
      tiles.set(id,batch)
    }
    const batch=tiles.get(id)
    // Each 13.5 m tile keeps its own roots and low branches. The small
    // permanent trunks share a 54 m draw, aligned to four tiles per side.
    if(high&&kind==='fir'&&!batch.stems){
      const key='trunks '+Math.floor(x/54)+','+Math.floor(z/54)
      if(!tiles.has(key)){
        const stems=new Village(true)
        stems.key=key
        tiles.set(key,stems)
      }
      batch.stems=tiles.get(key)
    }
    return batch
  }
  // Large maps can use hundreds of megabytes for the expandable arrays
  // alone. Count the placements per tile without sampling the random
  // stream. Pack a finished tile as soon as the next placement starts.
  if(high){
    for(const {k,x,z,plan} of sim.map.items){
      tile(x,z,k).remaining++
      if(plan)tile(x,z,'interior').remaining++
    }
    let finished
    populate(sim.map,random,(x,z,kind)=>{
      if(finished)pack(finished)
      const batch=tile(x,z,kind)
      // Keep the smaller plant and street groups open for authored
      // rows of agave, flowerpots, overhead wires and other road details.
      const substantial=batch.room||kind==='rock'||batch.indexCount+batch.trim.indexCount>12000
      finished=kind!=='canalVillage'&&--batch.remaining===0&&substantial?batch:null
      return batch
    },trees,bushes,lights,!sim.jeeps)
    if(finished)pack(finished)
  }else populate(sim.map,random,tile,trees,bushes,lights,!sim.jeeps)
  regionalHorizon(sim.map,rim,tile,settings)
  if(blackout)lights.length=0
  const authoredTrees=trees.length
  if(arid)dressVillage(sim,tile)
  else for(let j=0;j<670;j++){
    const outer=bound+52,x=random()*2*outer-outer,z=random()*2*outer-outer
    if(Math.max(Math.abs(x),Math.abs(z))<bound+1)continue
    trees.push({x,z,y:rim.height(x,z)-2.3,s:random()*.59+.66,angle:random()*PI,
      hidden:settings?.region==='coast'&&z< -bound})
  }
  const wires=cables(addDetails(sim,random,tile,poles),uniform.lightDir)
  if(wires)scene.add(wires)
  night?.bake(sim.world)
  if(lights.length)uniform.lantern.value.copy(lights[0])
  function pack(main){
    let box
    for(const batch of [main,main.trim,main.close,main.far]){
      if(!batch?.indexCount)continue
      const mesh=staticBounds(batch.mesh(material))
      if(batch===main)box=mesh.geometry.boundingBox
      const info=mesh.userData
      if(batch===main.trim)info.trim=high?(main.room?.057:.081):TRIM
      else if(batch===main.close)info.trim=.026
      else if(high&&main.room)info.trim=.144
      // Use one shared bound for both sides of the cut. The frustum and
      // occlusion tests are still performed on each actual mesh.
      if(main.far&&box){
        info.lodBox=box
        info.range=main.range
        info.distant=batch===main.far
      }
      if(!webgl)scene.add(mesh)
      scenery.push(mesh)
    }
    // Release staging pages as soon as the tile is immutable.
    tiles.delete(main.key)
  }
  for(const batch of tiles.values())pack(batch)
  const pages=webgl?batchScenery(scene,scenery):null
  const water=waterSurface(scene,scenery,sim.world.terrain,uniform,sim.map)
  const treeCount=options?.backdrop==='open'?authoredTrees:trees.length
  const cover=foliage(scene,trees,bushes,sim,uniform,random,high,treeCount)
  return {assetQuality,land:rim,sky,air,grade,infernoGlow:infernoFog(sim.map),night,fire,scenery,pages,water,wires,blockers,uniforms:uniform,surface,relief,mobile,material,gun,lights,cover,shadows,terrain,detail}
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
function foliage(scene,trees,bushes,sim,uniforms,random,high,treeCount){
  const {height,arid,bound,field,generated,span}=sim.world.terrain
  const street=streetSurface(sim.map)
  const settings=surfaceFor(sim.map),region=settings?.region??'classic'
  const basic=settings?.detail==='basic',soil=uniforms.shadowTex.value.userData.soil
  // Root coordinates are packed as signed shorts.
  const patch=20,columns=Math.ceil(2*bound/patch)
  const precision=bound>500?32:bound>112?64:256
  const library=high?detailed:files
  const grassTex=library['tufts-'+(arid?'siesta':region)]??=tufts(region,high,high&&!arid)
  const broadleaf=high&&sim.map.version>=4&&!basic&&sim.map.items.some(o=>
    o.k==='hedge'||o.k==='oak'||o.k==='poplar')
  const scrubTex=broadleaf?(library['crown-'+region]??=broadleafMap(region)):
    (library['scrub-'+region]??=scrubMap(region,high))
  function layer(map,grass){
    // Average only covered colour in the mip chain. Unassociated alpha
    // mixes transparent black into the small blades and needles.
    map.premultiplyAlpha=true
    const p=[],uv=[],color=[],idx=[]
    function quad(x,y,z,w,h,r,l,u=1,v=1,bottom=0,u0=0,raised=false,lean=0,roll=0){
      const c=Math.cos(r),s=Math.sin(r),a=c*w*.5,b=s*w*.5
      const k=p.length/3
      const scrub=map===scrubTex&&isMission(sim.map)
      const surface=scrub?sim.world.meshGround:height
      const slope=!raised&&(grass||scrub)?(surface(x+a,z+b)-surface(x-a,z-b))*.5:roll
      const dx=s*lean*.5,dz=-c*lean*.5
      p.push(x-a-dx,y-slope,z-b-dz,x+a-dx,y+slope,z+b-dz,
        x+a+dx,y+h+slope,z+b+dz,x-a+dx,y+h-slope,z-b+dz)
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
      const brush=map===scrubTex
      const g=new T.BufferGeometry()
      g.setAttribute('position',new T.Float32BufferAttribute(p,3))
      g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
      if(grass)g.setAttribute('tuft',new T.BufferAttribute(tuftData(p,color,precision),4))
      else g.setAttribute('light',new T.Float32BufferAttribute(color,1))
      g.setIndex(idx)
      if(brush)g.computeVertexNormals()
      const m=shared||new T.ShaderMaterial({
        side:T.DoubleSide,transparent:true,forceSinglePass:true,depthWrite:true,
        uniforms:{map:{value:map},...uniforms},
        vertexShader:`${grass?'attribute vec4 tuft;':'attribute float light;'}
        varying vec2 vuv;
        varying vec3 sunCoord;varying vec4 mist;varying vec2 cardLight;
        ${fog}
        uniform float detailLevel;
        uniform float frameClock;
        uniform mat4 sunMatrix;
        ${brush?'varying float facing;':''}
        void main(){
          vec3 wp=position;
          vuv=uv;
          ${grass?`
            float reach=detailLevel<.5?19.:detailLevel>1.5?46.:32.;
            // Collapse a whole tuft together. Moving a single corner to
            // the clip plane stretches a triangle across the viewport.
            vec2 root=tuft.xy*(1./${precision}.);
            float sink=.95*smoothstep(reach*.56,reach,length(root-cameraPosition.xz));
            // Allow 20 cm for the terrain grid, hillside slope and sway.
            if(sink>=tuft.z*(1./16384.)+.20){
              gl_Position=vec4(0.,0.,3.,1.);
              mist=vec4(0.);cardLight=vec2(0.);sunCoord=vec3(0.);return;
            }
            float light=tuft.w*(1./16384.);
            wp.y-=sink;
            float bend=${high&&!arid?'1.-fract(2.*uv.y)':'1.-uv.y'};
            #ifdef ENHANCED
            // Both cards in a clump bend together, anchored at the roots.
            float breeze=sin(frameClock*1.43+dot(root,vec2(1.11,.63)));
            wp.xz+=vec2(.034,.013)*breeze*bend;
            #else
            wp.x+=sin(frameClock*1.56+wp.z*.86+wp.x*1.93)*.025*bend;
            #endif
          `:''}
          // Keep comparison samplers out of the ANGLE D3D11 vertex program.
          sunCoord=(sunMatrix*vec4(wp+vec3(0.,.16,0.),1.)).xyz*.5+.5;
          vec3 ray=wp-cameraPosition;
          float d=max(.01,length(ray));
          ${brush?'facing=smoothstep(.045,.27,abs(dot(normal,ray))/d);':''}
          float forward=max(dot(ray/d,lightDir),0.);
          mist=haze(wp.y,d,forward);
          cardLight=vec2(light*mist.w,forward*forward);
          gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
          ${!grass&&!brush?`
          #ifdef ENHANCED
          // Both crown planes cross the centre of the solid trunk. Bring
          // the needles forward by one branch in depth only, or the top
          // of the trunk sticks out in front of every branch. Ease out
          // near the eye to preserve near-plane clipping.
          float depth=gl_Position.w;
          float branch=.62*uv.y*smoothstep(1.,4.,depth);
          gl_Position.z+=projectionMatrix[3].z*branch/max(.1,depth-branch);
          #endif
          `:''}
        }`,
        fragmentShader:`varying vec2 vuv;uniform sampler2D map;
        varying vec3 sunCoord;varying vec4 mist;varying vec2 cardLight;
        uniform highp sampler2DShadow sunDepth;
        #ifdef ENHANCED
          uniform vec2 shadowStep;
        #endif
        ${brush?'varying float facing;':''}
        void main(){
          vec4 tex=texture2D(map,vuv);
          #ifdef ENHANCED
          // Let the premultiplied mip chain carry partial coverage. Move
          // the discard below the visible knee to avoid popping leaf tips.
          float tip=${grass&&high&&!arid?'1.-fract(2.*vuv.y)':grass||brush?'1.-vuv.y':'vuv.y'};
          float cover=smoothstep(.08,.70,tex.a);
          // Fade the thin edge-on card before it can draw a bright line
          // across the other half of its tuft or crown.
          vec2 dx=dFdx(vuv),dy=dFdy(vuv);
          // Projected area divided by squared height measures the width
          // perpendicular to the stem, even for slanted screen edges.
          float aspect=abs(dx.x*dy.y-dx.y*dy.x)/max(dx.x*dx.x+dy.x*dy.x,1e-10);
          ${grass?`
            cover*=smoothstep(.11,.43,tip)*smoothstep(.15,.78,aspect);
          `:brush&&broadleaf?`
            // A tilted spray can collapse in either direction. Normalize
            // by both axes and skip slivers before they write sky depth.
            float area=abs(dx.x*dy.y-dx.y*dy.x)/max(dot(dx,dx)+dot(dy,dy),1e-10);
            cover*=smoothstep(.106,.238,area);
            if(cover<.24)discard;
          `:brush?`
            cover*=facing*smoothstep(.12,.58,aspect);
          `:`
            cover*=smoothstep(.025,.19,aspect);
          `}
          if(cover<.018)discard;
          #else
          ${grass?`
            float cover=smoothstep(.135,.60,tex.a)*smoothstep(0.,.24,1.-vuv.y);
            if(cover<.035)discard;
          `:`
            if(tex.a<.20)discard;
            float cover=smoothstep(.077,.605,tex.a);
            // Hide the narrow vertical slice from an edge-on scrub card.
            ${brush?`cover*=facing;if(cover<${broadleaf?'.25':'.04'})discard;`:''}
          `}
          #endif
          // Reject empty texels before sampling the shadow atlas.
          #ifdef NO_SUN
          float key=1.;
          #elif defined(ENHANCED)
          // Two bilinear comparisons soften the stationary needles' own
          // shadow without scheduling a second pass or temporal jitter.
          vec3 offset=vec3(shadowStep*vec2(.31,.54),0.);
          float key=.5*(textureLod(sunDepth,sunCoord-offset,0.)+textureLod(sunDepth,sunCoord+offset,0.));
          #else
          float key=textureLod(sunDepth,sunCoord,0.);
          #endif
          #ifdef ENHANCED
          vec3 leaf=tex.rgb/tex.a;
          ${brush?`
            // A filtered neighbour above the leaf catches the exposed lip.
            float lip=tex.g-textureGrad(map,vuv-vec2(.001,.003),dx,dy).g;
            leaf*=mix(vec3(.85,.94,1.06),vec3(1.09,1.06,.82),smoothstep(.2,.51,leaf.g));
            leaf*=1.+clamp(lip,-.16,.28);
          `:''}
          float fringe=1.-tex.a;
          float forward=cardLight.y;
          ${grass?`
            float outer=smoothstep(.13,.8,tip);
            vec3 fill=vec3(.47,.60,.70)+vec3(.16,.14,.07)*outer;
            vec3 beam=vec3(.83,.55,.22)*(.48+.85*outer);
            float thin=(.26+.74*fringe)*outer;
          `:`
            // Retain cool interior greens. Let light through gaps in the
            // crown and warm the outer needles when looking into the sun.
            float wing=abs(vuv.x-.5)*2.;
            float outer=clamp(.52*tip+.81*wing+.36*leaf.g,0.,1.);
            vec3 fill=vec3(.42,.54,.72)+vec3(.21,.16,.08)*outer;
            vec3 beam=vec3(.82,.54,.23)*(.21+.86*outer);
            float thin=(.19+.78*fringe)*outer;
          `}
          vec3 transmission=vec3(.49,.27,.061)*thin*(.16+.84*forward)*(.21+.79*key);
          vec3 rgb=leaf*(fill+beam*key)*cardLight.x+transmission*mist.w+mist.rgb;
          #else
          ${grass?`
            vec3 sun=vec3(.57,.65,.72)+vec3(.75,.52,.29)*key;
            float exposure=key*mist.w;
            vec3 edge=vec3(.28,.158,.055);
            vec3 air=mist.rgb+edge*(.11*exposure);
          `:`
            vec3 sun=vec3(.57,.65,.73)+vec3(.46,.34,.19)*key;
            float exposure=(.24+.76*key)*mist.w;
            vec3 edge=vec3(.19,.125,.038);
            vec3 air=mist.rgb+vec3(.016,.028,.033)*mist.w+edge*(.17*exposure);
          `}
          vec3 rgb=tex.rgb*sun*(cardLight.x/tex.a)+air+edge*((1.-tex.a)*cardLight.y*exposure);
          #endif
          gl_FragColor=vec4(rgb,cover);
        }`})
      const mesh=new T.Mesh(g,m)
      // The solid scene and sky are behind the feathered edges. Keep the
      // depth test for overlapping plants and draw before traces and markers.
      mesh.renderOrder=grass?-1:brush?-2:-3;parent.add(mesh)
      return mesh
    }
    return {quad,pine,add}
  }
  // Empty tree draws still require a sampler for the sun bake.
  let pine=treeCount?(high?firCrown():files.pine):grassTex
  if(treeCount&&region==='snow')pine=library.frost??=snowPine(pine)
  const pines=layer(pine,false),meadows=new Map(),scrub=layer(scrubTex,false)
  // Consume exactly the same draws even when the exterior pines are
  // hidden, keeping every authored tree, thicket and grass clump in place.
  for(const [i,o] of trees.entries()){
    const h=o.s*(.86+random()*.33)*12.7,w=h*(.38+random()*.115)
    for(let j=0;j<2;j++){
      const light=.9+random()*.25
      if(i<treeCount&&!o.hidden)pines.pine(o.x,o.y,o.z,w,h,o.angle+j*PI*.5,light)
    }
  }
  for(const o of bushes){
    for(let j=0;j<4;j++){
      const x=o.x+Math.sin(2*j)*.45,z=o.z+Math.cos(2*j)*.42
      const y=isMission(sim.map)?sim.world.meshGround(x,z):height(x,z)
      scrub.quad(x,y-.17,z,o.s*2.44,o.s*(1.45+random()*.53),j*PI*.25,.81+random()*.28,1,0,broadleaf?.79:1)
    }
  }
  if(sim.map.version>=4&&sim.map.theater.detail==='high'){
    const cards=high?crownCards:packCards
    for(const o of sim.map.items)if(o.k==='hedge'||o.k==='oak'||o.k==='poplar')
      cards(o,sim.world.meshGround,scrub.quad)
  }
  // Keep grass geometry local to the play area. No individually animated meshes.
  function tuft(x,z,scale){
    if(field?.edge(x,z)<1||villageStreet(sim.map,x,z))return
    // Don't stretch decorative grass cards up exposed rock faces.
    if(generated||soil){
      const i=Math.floor((x/span+.5)*1024)+Math.floor((z/span+.5)*1024)*1024
      if(soil?.[i]||uniforms.shadowTex.value.userData.samples[4*i+3]<255)return
    }
    if(arid&&Math.abs(x)<67&&z>-48&&z<31&&random()<.9)return
    const edge=sim.world.roadDistance(x,z)
    if(edge<(street?4.13:1.63)+random()*.41||sim.world.blocked(x,z,.05)||sim.world.roomAt(x,z,.35))return
    const f=edge<4.6?.92:Math.abs(x)<30&&Math.abs(z)<22?.53:1.
    const s=(.28+random()*.28)*f*(.99+Math.sin(x*.31-z*.23)*.25)*scale
    const r=random()*PI,y=height(x,z)-.05,uva=random()>.56?0:.5
    const key=Math.floor((x+bound)/patch)+Math.floor((z+bound)/patch)*columns
    if(!meadows.has(key))meadows.set(key,layer(grassTex,true))
    const meadow=meadows.get(key)
    for(let j=0;j<2;j++)meadow.quad(x,y,z,s*1.95,s,r+PI*.5*j,.87+random()*.26,uva+.498,0,1,uva+.002)
  }
  const grass=new T.Group()
  let updateGrass
  if(arid){
    for(let i=0;i<32000;i++)tuft(random()*2*bound-bound,random()*2*bound-bound,fieldCover[region][1])
  }else{
    updateGrass=meadowPatches(grass,layer(grassTex,true).add,sim,uniforms.shadowTex.value.userData,high,precision)
  }
  // Bunchgrass collects in sheltered pockets around the foot of a rock
  // or cactus. Reuse the existing short-range grass batches and culling.
  if(arid)for(const o of sim.map.items){
    if(o.k!=='rock'&&o.k!=='cactus')continue
    const radius=(o.k==='rock'?2.06:.69)*o.s
    for(let j=0;j<3;j++){
      const a=random()*TAU,d=radius+random()*.95
      const x=o.x+Math.sin(a)*d,z=o.z+Math.cos(a)*d
      for(let i=0;i<4;i++)tuft(x+random()-.5,z+random()-.5,1.57-i*.21)
    }
  }
  let shared
  for(const [key,tile] of meadows){
    const mesh=staticBounds(tile.add(grass,shared),1)
    mesh.userData.half=patch/2+1
    mesh.userData.x=(key%columns+.5)*patch-bound;mesh.userData.z=(Math.floor(key/columns)+.5)*patch-bound
    shared=mesh.material
  }
  scene.add(grass)
  const forest=pines.add(),brush=scrub.add()
  const orders=[new CardOrder(forest,24,true),new CardOrder(brush,24)]
  return {pines:forest,scrub:brush,orders,grass,grassTex,scrubTex,updateGrass}
}
function addDetails(sim,r,tile,poles){
  const spans=[],{height,bound}=sim.world
  for(const line of poles){
    let last=null
    for(let i=0;i<line.length;i++){
      const {x,z,nx=1,nz=0}=line[i]
      const y=height(x,z),b=tile(x,z).at(0,0,0)
      const local=line[i].nx!=null,u=local?0:x,v=local?0:z
      if(local)b.at(x,0,z,-Math.atan2(nz,nx))
      b.use(PLANK).tube(u,y+2.9,v,.102,5.91,0x54483d,.84,6)
      b.box(u,y+5.6,v,1.39,.1,.11,0x635444)
      b.use(STEEL)
      for(const s of [-.56,.56]){
        b.tube(u+s,y+5.76,v,.051,.23,0xa59675,1,5)
        if(b.high){
          const f=b.fine()
          f.rod(u,y+5.081,v,u+s,y+5.578,v,.038,0x424541,1,4,true)
          for(const h of [5.739,5.816])f.tube(u+s,y+h,v,.084,.045,0xb9b08f,.81,6)
        }
        if(last&&!line[i].breakBefore)spans.push([{x:x+s*nx,y:y+5.82,z:z+s*nz},{x:last.x+s*last.nx,y:last.y+5.82,z:last.z+s*last.nz}])
      }
      if(b.high){
        const f=b.fine()
        f.tube(u,y+5.073,v,.123,.148,0x51483c,1,7)
        f.tube(u,y+1.609,v,.119,.326,0xbd873b,1,7)
        for(const h of [1.529,1.687])f.tube(u,y+h,v,.126,.052,0x352f2a,1,7)
      }
      b.night?.street(b,line[i],y,last,line[i+1])
      last={x,y,z,nx,nz}
    }
  }
  const p=sim.extract
  for(const dx of [-3.28,3.28])for(const dz of [-3.28,3.28]){
    const x=p.x+dx,z=p.z+dz,y=height(x,z)
    const b=tile(x,z).at(0,0,0).use(STEEL)
    b.tube(x,y+.44,z,.035,1.04,0x58513b)
    if(b.night){
      b.use(LAMP)
      b.night.add(b,'marker',x,y+.84,z)
    }
    b.box(x,y+.84,z,.113,.24,.12,0x68efad)
    b.box(x,y+.79,z,.135,.063,.14,0xe9f8b6)
    if(b.high){
      const f=b.fine()
      f.tube(x,y+.107,z,.107,.27,0x403d37,.63,7)
      f.tube(x,y+.709,z,.091,.164,0x42403b,1,8)
      f.tube(x,y+.977,z,.092,.052,0x373933,.78,8)
      for(const h of [.233,.481,.731])f.tube(x,y+h,z,.052,.077,0xbca561,1,6)
    }
  }
  for(let i=0;i<500;i++){
    const x=(r()*2-1)*(bound-10),z=(r()*2-1)*(bound-10),y=height(x,z)
    if(sim.world.terrain.field?.edge(x,z)<.3||villageStreet(sim.map,x,z))continue
    const s=r()*.14+.028,tone=tint(0x7d745c,r()*.72+.7)
    if(sim.map.version>=4&&streetSurface(sim.map)&&sim.world.roadDistance(x,z)<4.15)continue
    tile(x,z).trim.at(0,0,0).use(ROCK).oval(x,y,z,s*1.4,s*.65,s,tone)
  }
  if(sim.world.terrain.arid){
    const rand=rng(2809)
    for(const o of sim.map.items){
      if(o.k!=='rock'&&o.k!=='cactus')continue
      const radius=(o.k==='rock'?1.91:.52)*o.s
      for(let i=0;i<6;i++){
        const a=rand()*TAU,d=radius+rand()*1.48,x=o.x+Math.sin(a)*d,z=o.z+Math.cos(a)*d
        if(sim.world.terrain.field?.edge(x,z)<.5||sim.world.roadDistance(x,z)<1.8)continue
        const s=.046+rand()**2*.18
        tile(x,z).trim.at(x,height(x,z),z,a).use(ROCK).oval(0,0,0,s*1.52,s*.74,s,tint(0xaf7955,.75+rand()*.51))
      }
    }
  }
  return spans
}
