import {hasVillage,villageShadows} from './canal-village.js'
import * as T from 'three'
import {TAU,alpine,edgeDist,heightRows,size} from './world.js'
import {makeTexture} from './mesh.js'
import {lighting} from './light.js'
import {direction} from './sun.js'
import {verge} from './high/materials.js'
import {bakeStreets,disturbedSoil,pavingTile} from './paving.js'
import {reshapesGround} from './earthworks.js'
import {groundTones,sandy,surfaceFor} from './regions.js'
import {banks,moistureField} from './ecology.js'
import {registerTiles} from './ridge.js'

// The software renderer samples a single light map. Bake the grazing
// sunrise into it so the two sides of a ridge no longer light identically.
// Sample at roughly the mesh spacing, then interpolate over the light map.
const slopes=new WeakMap()
export function slopeLight(terrain=alpine){
  if(slopes.has(terrain))return slopes.get(terrain)
  const n=terrain.generated?Math.max(128,terrain.bound):128
  const step=terrain.span/n,origin=-terrain.span/2-step
  const row=heightRows(n+3,step,origin,terrain.height)
  const grid=Array.from({length:n+3},(_,i)=>row(origin+i*step).slice())
  const light=new Float32Array((n+1)**2)
  for(let j=1;j<=n+1;j++)for(let i=1;i<=n+1;i++){
    const dx=grid[j][i+1]-grid[j][i-1],dz=grid[j+1][i]-grid[j-1][i]
    const incidence=direction.y-(direction.x*dx+direction.z*dz)/(2*step)
    light[(j-1)*(n+1)+i-1]=Math.min(1,.49+2.35*Math.max(0,incidence))
  }
  slopes.set(terrain,light)
  return light
}

// Siesta's texels are wider than a tire. Store distance from the road
// centre and reconstruct the narrow tracks *after* filtering. A maximum
// combines connecting segments without double-darkening the junction.
export function bakeRoads(pixels,w,span,roads){
  const step=span/w,origin=(step-span)/2
  const lo=v=>Math.max(0,Math.ceil((v-3.4-origin)/step))
  const hi=v=>Math.min(w-1,Math.floor((v+3.4-origin)/step))
  for(const line of roads)for(let j=1;j<line.length;j++){
    const a=line[j-1],b=line[j]
    const x0=lo(Math.min(a.x,b.x)),x1=hi(Math.max(a.x,b.x))
    const z0=lo(Math.min(a.z,b.z)),z1=hi(Math.max(a.z,b.z))
    for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){
      // A slight drift in both wheel paths. Use world coordinates so
      // there is no seam where two roads share a bend or fork.
      const u=origin+x*step,v=origin+z*step
      const dx=.105*Math.sin(.47*v+.23*u)+.045*Math.sin(v*1.6-u)
      const dz=.1*Math.sin(.55*u-.18*v)+.042*Math.sin(u*1.4+v)
      const d=edgeDist(a,b,u+dx,v+dz),i=(z*w+x)*4
      pixels[i]=Math.max(pixels[i],255*(1-d/3.2))
    }
  }
}

// Blend the grade before selecting rock. A hard material threshold per
// triangle traces the mesh diagonal even on a smoothly sculpted bank.
// Take the RMS of the opposing slopes so a crest with equal heights
// either side still shows stone. Centred differences would cancel there.
export function exposedRock(terrain,high=false){
  const n=terrain.span/2,side=n+1
  const slope=new Float32Array(side*side)
  // Sample each vertex only once, even on the full kilometre grid.
  const row=heightRows(side+2,2,-n-2,terrain.height)
  let north=row(-n-2).slice(),middle=row(-n).slice(),south=new Float64Array(side+2)
  for(let j=0,k=0;j<=n;j++){
    south.set(row(2*j-n+2))
    for(let i=1;i<=side;i++){
      const y=middle[i]
      slope[k++]=Math.sqrt(((y-middle[i-1])**2+(y-middle[i+1])**2+
        (y-north[i])**2+(y-south[i])**2)/8)
    }
    const spare=north
    north=middle;middle=south;south=spare
  }
  return (x,z)=>{
    const u=(x+n)/2,v=(z+n)/2,i=Math.min(n-1,Math.floor(u)),j=Math.min(n-1,Math.floor(v))
    const a=u-i,b=v-j,k=i+j*side
    const top=slope[k]*(1-a)+slope[k+1]*a,bottom=slope[k+side]*(1-a)+slope[k+side+1]*a
    const grade=top*(1-b)+bottom*b
    const t=Math.max(0,Math.min(1,high?(grade-.46)/.87:(grade-.65)/1.25))
    return t*t*(3-2*t)
  }
}

// Shared light and trail mask. Baked once per generated, edited or loaded map.
// R = road coverage and rutting. G = low-end sun proxy. B = local contact AO.
// Alpha falls from 255 to 128 on cliffs, retaining RGB during canvas upload.
export function groundMask(map,poles=[],terrain=map.terrain??alpine,high=false){
  let samples
  const growth=high&&!terrain.arid?moistureField(map.landform?.seed??map.seed,terrain.span,1024):null
  const soil=banks(terrain,disturbedSoil(map,terrain.span),growth)
  const out=makeTexture(1024,1024,(ctx,w)=>{
    const span=terrain.span,scale=w/span
    const make=(white=false)=>{
      const page=document.createElement('canvas');page.width=page.height=w
      const g=page.getContext('2d',{willReadFrequently:true})
      g.fillStyle=white?'white':'black';g.fillRect(0,0,w,w)
      g.scale(scale,scale);g.translate(span/2,span/2);g.lineCap='round';g.lineJoin='round'
      return g
    }
    const road=make(),shade=make(true),ao=make(true),paved=surfaceFor(map)&&map.theater.roads!=='trail'
    if(hasVillage(map))villageShadows(ao,shade,map)
    if(!terrain.arid&&!paved)for(const line of map.roads){
      road.beginPath()
      for(const p of line)road.lineTo(p.x,p.z)
      const profile=high?
        [[6.75,.062],[5.35,.137],[4.78,.321],[4.18,.55],[3.76,.683],[3.33,.74],[2.63,.841],[2.257,1],[1.773,.916],[1.43,.591],[.956,.41],[.433,.318]]:
        [[6.75,.08],[5.35,.18],[4.78,.32],[4.18,.61],[3.76,.79],[3.33,.94],[2.35,.84],[1.81,.69],[1.03,.54],[.42,.48]]
      for(const [width,v] of profile){
        road.strokeStyle='rgb('+Math.round(v*255)+' 0 0)'
        road.lineWidth=width;road.stroke()
      }
    }
    // A narrow band of turned soil and contact shade below each row.
    for(const row of terrain.field?.rows??[]){
      const first=row[0],length=row.at(-1).z-first.z+1.4
      road.fillStyle='#720000'
      road.fillRect(first.x-.66,first.z-.7,1.32,length)
      ao.fillStyle='#0008'
      ao.fillRect(first.x-.46,first.z-.7,.92,length)
    }
    for(const o of map.items){
      const {x,z,k,s}=o,{w:a,d:b,h}=size(o)
      if(!h||k==='jeep'||reshapesGround(k))continue
      ao.save();ao.translate(x,z);shade.save();shade.translate(x,z)
      const crown=k==='oak'||k==='poplar'
      const ell=crown||k==='fir'||k==='bush'||k==='rock'||k==='banana'||k==='blaze'
      if(ell){
        const r=(k==='fir'?2.43:k==='bush'?1.42:k==='oak'?3.71:k==='poplar'?1.71:k==='blaze'?.92:2.28)*s
        const grad=ao.createRadialGradient(0,0,0,0,0,1.45*r)
        grad.addColorStop(0,'rgba(0,0,0,.83)');grad.addColorStop(.51,'rgba(0,0,0,.47)');grad.addColorStop(1,'rgba(0,0,0,0)')
        ao.fillStyle=grad;ao.fillRect(-r*1.5,-r*1.5,r*3,r*3)
        shade.rotate(.371)
        if(k==='fir'){
          shade.fillStyle='rgba(0,0,0,.68)'
          shade.fillRect(-.22,0,.44,30*s)
          shade.beginPath()
          for(let j=0;j<14;j++){
            const y=s*(5.4+2.87*j)
            shade.lineTo(-r*(1-j/15),y);shade.lineTo(-r*(.47-j/33),y+2*s)
          }
          for(let j=13;j>=0;j--){
            const y=s*(5.4+2.87*j)
            shade.lineTo(r*(.97-j/15),y+.7*s);shade.lineTo(r*(.53-j/32),y-.87*s)
          }
          shade.closePath();shade.fill()
        }else if(crown){
          shade.fillStyle='rgba(0,0,0,.66)'
          shade.fillRect(-.21*s,0,.42*s,h*3)
          shade.beginPath()
          shade.ellipse(0,h*2.82,r,h*1.52,0,0,TAU);shade.fill()
        }else if(k!=='blaze'){
          shade.fillStyle='rgba(0,0,0,.65)';shade.beginPath()
          shade.ellipse(0,r*2,r,r*2.85,0,0,TAU);shade.fill()
        }
      }else{
        for(const [extra,dark] of [[1.62,.08],[.8,.15],[.39,.29],[.12,.48]]){
          ao.fillStyle='rgba(0,0,0,'+dark+')'
          ao.fillRect(-a/2-extra,-b/2-extra,a+2*extra,b+2*extra)
        }
        const dx=-h*1.61,dz=h*4.1
        shade.fillStyle='rgba(0,0,0,.69)';shade.beginPath()
        shade.moveTo(-a/2,-b/2);shade.lineTo(a/2,-b/2);shade.lineTo(a/2,b/2)
        shade.lineTo(a/2+dx,b/2+dz);shade.lineTo(-a/2+dx,b/2+dz);shade.lineTo(-a/2+dx,-b/2+dz)
        shade.closePath();shade.fill()
      }
      ao.restore();shade.restore()
    }
    // Soft contact at the foot of each post. The software map also gets
    // a narrow shadow along the same bearing as the WebGL sun.
    ao.fillStyle='rgba(0,0,0,.82)'
    shade.strokeStyle='rgba(0,0,0,.68)';shade.lineWidth=.205
    const reach=5.82/direction.y
    shade.beginPath()
    for(const line of poles)for(const {x,z} of line){
      ao.fillRect(x-.35,z-.35,.7,.7)
      shade.moveTo(x,z);shade.lineTo(x-direction.x*reach,z-direction.z*reach)
    }
    shade.stroke()
    // Keep shadow and road softening at world scale on extended fields.
    const blur=terrain.generated?alpine.span/span:1
    const read=(g,k)=>{
      ctx.filter='blur('+k*blur+'px)';ctx.drawImage(g.canvas,0,0)
      return ctx.getImageData(0,0,w,w)
    }
    const combined=read(road,1.0),pixels=combined.data
    if(terrain.arid)bakeRoads(pixels,w,span,map.roads)
    if(paved)bakeStreets(pixels,w,span,map.roads)
    const sun=read(shade,1.45).data,contact=read(ao,1.3).data
    const slope=slopeLight(terrain),side=Math.sqrt(slope.length),step=(side-1)/w
    const rock=terrain.generated&&exposedRock(terrain,high)
    for(let y=0,i=0;y<w;y++)for(let x=0;x<w;x++,i+=4){
      const a=(x+.5)*step,b=(y+.5)*step,k=Math.floor(b)*side+Math.floor(a)
      const u=a-Math.floor(a),v=b-Math.floor(b)
      const near=slope[k]*(1-u)+slope[k+1]*u,far=slope[k+side]*(1-u)+slope[k+side+1]*u
      pixels[i+1]=Math.max(39,sun[i]*.84*(near+(far-near)*v)+contact[i]*.16)
      pixels[i+2]=contact[i]
      pixels[i+3]=rock?255-127*rock((x+.5)/scale-span/2,(y+.5)/scale-span/2):255
    }
    if(high)verge(pixels,w,span,terrain.arid||paved)
    // The hardware shader calculates direct light from shadow maps. Put
    // moisture in G on the GPU only. CPU lighting still needs the bake.
    samples=growth?pixels.slice():pixels
    if(growth)for(let i=0;i<growth.length;i++)pixels[4*i+1]=growth[i]
    ctx.putImageData(combined,0,0)
  })
  out.userData.samples=samples
  out.userData.soil=soil
  out.userData.growth=growth
  return out
}

// Large fields are culled as 128 m patches. They share one shader and use
// world coordinates throughout. Compute shared edge normals from neighbouring
// heights across the tile boundary, not from only one tile's triangles.
function terrainTiles(terrain,mat,n,edge,stretch,step=64){
  const heights=new Float32Array((n+1)**2)
  const coord=Float32Array.from({length:n+1},(_,i)=>stretch(2*i-n))
  for(let z=0,k=0;z<=n;z++)for(let x=0;x<=n;x++)
    heights[k++]=terrain.height(coord[x],coord[z])
  let root
  for(let z=0;z<n;z+=step)for(let x=0;x<n;x+=step){
    const w=Math.min(step,n-x),h=Math.min(step,n-z)
    const p=new Float32Array(3*(w+1)*(h+1)),normal=new Float32Array(p.length)
    const indices=new Uint16Array(6*w*h)
    for(let j=0,k=0,t=0;j<=h;j++)for(let i=0;i<=w;i++,k+=3){
      const u=x+i,v=z+j,id=u+v*(n+1)
      p[k]=coord[u];p[k+1]=heights[id];p[k+2]=coord[v]
      const l=u?1:0,r=u<n?1:0,a=v?1:0,b=v<n?1:0
      const dx=(heights[id-l]-heights[id+r])/(coord[u+r]-coord[u-l])
      const dz=(heights[id-a*(n+1)]-heights[id+b*(n+1)])/(coord[v+b]-coord[v-a])
      const ny=1/Math.sqrt(1+dx*dx+dz*dz)
      normal[k]=dx*ny;normal[k+1]=ny;normal[k+2]=dz*ny
      if(i===w||j===h)continue
      const nw=i+j*(w+1),sw=nw+w+1
      indices[t++]=nw;indices[t++]=sw;indices[t++]=nw+1
      indices[t++]=sw;indices[t++]=sw+1;indices[t++]=nw+1
    }
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.BufferAttribute(p,3))
    g.setAttribute('normal',new T.BufferAttribute(normal,3))
    // Most of the district tiles are perfectly level. Retain the full
    // shared border to avoid cracks, plus one centre point for a fan.
    // Never simplify slopes, canals or a hand-edited patch.
    if(terrain.districts&&w>2&&h>2&&p.every((a,i)=>i%3!==1||a===p[1])&&normal.every((a,i)=>i%3===1||!a)){
      const ring=[],stride=w+1
      for(let j=0;j<h;j++)ring.push(j*stride)
      for(let i=0;i<w;i++)ring.push(h*stride+i)
      for(let j=h;j>0;j--)ring.push(j*stride+w)
      for(let i=w;i>0;i--)ring.push(i)
      const centre=(w>>1)+stride*(h>>1)
      const fan=ring.flatMap((i,j)=>[centre,i,ring[(j+1)%ring.length]])
      g.setIndex(new T.BufferAttribute(new Uint16Array(fan),1))
    }else g.setIndex(new T.BufferAttribute(indices,1))
    g.computeBoundingBox()
    const tile=new T.Mesh(g,mat)
    if(root)root.add(tile)
    else root=tile
  }
  registerTiles(root,heights,n,edge)
  return root
}

function terrainMesh(terrain,mat,high){
  // Even a 2× church centred at the map limit must stay on the same 2 m
  // lattice as placement and collision. Stretch only the distant backdrop.
  const edge=terrain.bound+(terrain.arid?2:terrain.graded||terrain.generated?24:12),n=edge+26
  const stretch=t=>Math.abs(t)>edge?Math.sign(t)*(edge+(Math.abs(t)-edge)*4.6):t
  // In Siesta, a camera inside a room used to transform all 133,225
  // terrain vertices, including the mountains behind it. Keep the exact
  // two metre lattice and split the upload into immutable 48 m patches.
  if(terrain.districts)return terrainTiles(terrain,mat,n,edge,stretch,16)
  if(high&&terrain.arid&&terrain.bound>=256)return terrainTiles(terrain,mat,n,edge,stretch,24)
  if(terrain.generated&&terrain.bound>=256)return terrainTiles(terrain,mat,n,edge,stretch)
  const geo=new T.PlaneGeometry(2*n,2*n,n,n)
  if(Number.isInteger(edge))geo.userData.gridEdge=edge
  geo.index.setUsage(T.DynamicDrawUsage)
  geo.rotateX(-Math.PI/2)
  const verts=geo.attributes.position
  for(let i=0;i<verts.count;i++){
    const x=stretch(verts.getX(i)),z=stretch(verts.getZ(i))
    verts.setXYZ(i,x,terrain.height(x,z),z)
  }
  geo.computeVertexNormals()
  return new T.Mesh(geo,mat)
}

function bindSurface(mat,settings){
  const {region,roads,detail}=settings
  const highAssets=!!mat.uniforms.paintTex
  // Geometry-only consumers build the same triangles without the light map.
  const {growth,soil}=mat.uniforms.shadowTex?.value?.userData??{}
  mat.userData.surface=highAssets?{...settings,highAssets,growth}:settings
  const tones=groundTones[region].map(c=>new T.Vector3(c>>16,c>>8&255,c&255).multiplyScalar(1/255))
  mat.defines.REGIONAL=1
  if(mat.userData.surface.growth)mat.defines.BIOME_FIELD=1
  mat.uniforms.fieldLo={value:tones[0]};mat.uniforms.fieldHi={value:tones[1]}
  mat.uniforms.dirtTint={value:tones[2].multiplyScalar(2.32)}
  mat.uniforms.fieldGrain={value:new T.Vector2(sandy(region)?.483:.419,region==='snow'?.48:1.41)}
  if(soil){
    const mask=new T.DataTexture(soil,1024,1024,T.RedFormat)
    mask.minFilter=mask.magFilter=T.LinearFilter;mask.needsUpdate=true
    mat.defines.DISTURBED=1
    mat.uniforms.soilMask={value:mask}
    mat.addEventListener('dispose',()=>mask.dispose())
  }
  if(roads==='trail')return
  const tex=new T.DataTexture(pavingTile(roads,region,highAssets),512,512)
  tex.wrapS=tex.wrapT=T.RepeatWrapping
  tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter
  tex.anisotropy=detail==='high'?4:1;tex.needsUpdate=true
  mat.defines.STREETS=1
  if(detail==='high')mat.defines.STONE_RELIEF=1
  mat.uniforms.paving={value:tex}
  mat.addEventListener('dispose',()=>tex.dispose())
}

export function makeTerrain(uniforms,grass,terrain=alpine,settings=null){
  const mat=new T.ShaderMaterial({
    defines:terrain.generated?{GENERATED_TERRAIN:1}:{},
    uniforms:{...uniforms,ground:{value:grass}},
    vertexShader:`varying vec3 wp;varying vec3 normalW;
      void main(){
        wp=position;normalW=normal;
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,
    fragmentShader:lighting+`
      uniform sampler2D ground;
      #ifdef REGIONAL
      uniform vec3 fieldLo,fieldHi,dirtTint;
      uniform vec2 fieldGrain;
      vec3 meadowColor(vec3 photo,float dry){
        return mix(fieldLo,fieldHi,dry)*(1.+(photo.g-fieldGrain.x)*fieldGrain.y);
      }
      #ifdef BIOME_FIELD
      vec3 groundCover(vec2 p,vec2 bend,float dry){
        vec2 a=mat2(.928,-.414,.414,.928)*p;
        vec2 b=mat2(.289,.695,-.695,.289)*p;
        vec3 grass=texture2D(ground,a*.253+bend).rgb;
        vec3 straw=texture2D(ground,b*.273-bend.yx).rgb;
        return mix(grass,straw,.18+.50*dry);
      }
      #endif
      #endif
      #ifdef DISTURBED
      uniform sampler2D soilMask;
      vec3 cutEarth(vec2 uv,vec3 color){
        float amount=texture2D(soilMask,uv/groundSpan+.5).r;
        vec2 dx=dFdx(uv)*.44,dy=dFdy(uv)*.44;
        if(amount<.01)return color;
        vec3 mud=textureGrad(uPhoto,vec3(uv*.44,8.),dx,dy).rgb;
        float charred=smoothstep(.45,.95,amount);
        vec3 soil=mix(mud*vec3(1.4,1.36,1.34)+vec3(.05,.041,.038),mud*.52,charred);
        return mix(color,soil,smoothstep(.02,.37,amount));
      }
      #endif
      #ifdef STREETS
      uniform sampler2D paving;
      void pave(vec2 uv,inout vec3 color,inout vec2 grit,inout float tread){
        // Resolve the curb after filtering distance, never a prepainted
        // colour. This keeps the walk visible even on a 2 km map.
        float q=texture2D(shadowTex,uv/groundSpan+.5).r*255.;
        float span=clamp(fwidth(q)*.55,1.,5.);
        vec2 p=uv/6.4,dx=dFdx(p),dy=dFdy(p);
        float cover=smoothstep(80.-span,80.+span,q);
        if(cover<=0.)return;
        vec4 tile=textureGrad(paving,p,dx,dy);
        float walk=1.-smoothstep(119.-span,119.+span,q);
        float curb=smoothstep(122.-span,122.+span,q)*(1.-smoothstep(128.-span,128.+span,q));
        float street=smoothstep(134.-span,134.+span,q);
        float tone=mix(.265,tile.g,walk)+.48*curb;
        tone=mix(tone,tile.r,street);
        vec3 rock=mix(vec3(.97,.99,1.),vec3(1.14,.97,.82),tile.a);
        vec3 stone=textureGrad(uPhoto,vec3(uv*.48,1.),dx*3.072,dy*3.072).rgb;
        color=mix(color,rock*tone*(.76+.4*stone),cover);
        tread=max(tread,cover);
        #ifdef STONE_RELIEF
        float a=textureGrad(paving,p+vec2(.00195,0.),dx,dy).b;
        float b=textureGrad(paving,p+vec2(0.,.00195),dx,dy).b;
        grit=mix(grit,.98*(vec2(tile.b)-vec2(a,b)),cover*street);
        #endif
      }
      #endif
      // Project the existing boulder texture up the face. A top-down
      // meadow lookup would stretch a single texel up a near-vertical wall.
      vec3 cliff(vec3 color,float alpha){
        #ifdef GENERATED_TERRAIN
        // Project at different angles and scales. Slow changes in colour
        // and bedding follow the hillside through the texture boundaries.
        vec2 cut=wp.xz+wp.y*vec2(.56,-.85);
        vec2 gx=dFdx(cut),gy=dFdy(cut);
        vec2 st=vec2(dot(wp,vec3(.283,.06,.098)),dot(wp,vec3(-.051,.273,.031)));
        vec2 uv=vec2(dot(wp,vec3(-.082,.047,.207)),dot(wp,vec3(.041,.141,.066)));
        vec2 sx=dFdx(st),sy=dFdy(st),ux=dFdx(uv),uy=dFdy(uv);
        vec3 face=abs(normalize(normalW));
        float exposure=max(1.-smoothstep(.49,.71,face.y),sat((1.-alpha)*1.85));
        if(exposure>.001){
          vec3 veins=textureGrad(grainTex,cut*.00091,gx*.00091,gy*.00091).rgb-.45;
          vec3 fleck=textureGrad(grainTex,cut*.0037,gx*.0037,gy*.0037).rgb-.45;
          vec2 drift=veins.xy*.23+fleck.yz*.045;
          exposure=smoothstep(.0,1.,exposure+(.48*veins.g+.34*fleck.x)*exposure*(1.-exposure)*3.);
          vec3 a=textureGrad(uPhoto,vec3(st+drift,1.),sx,sy).rgb;
          vec3 b=textureGrad(uPhoto,vec3(uv-drift.yx,1.),ux,uy).rgb;
          float seam=smoothstep(-.19,.14,veins.y+.42*fleck.z+.22*(b.g-a.g));
          vec3 rock=mix(a,b,.15+.37*seam+.34*smoothstep(.2,.8,face.x));
          rock*=mix(vec3(.69,.71,.69),vec3(1.04,.956,.88),seam)*(1.+.33*veins.z+.16*fleck.x);
          color=mix(color,rock,exposure);
        }
        #endif
        return color;
      }
      // Two shallow, compacted channels 1.7 m apart, with loose earth
      // on the lips. Fade the small relief as it falls below a pixel.
      float rut(float profile,float grain){
        float width=fwidth(profile);
        float offset=abs(profile-.735);
        float groove=1.-smoothstep(.008,.088,offset);
        float lip=1.-smoothstep(.0,.049,abs(offset-.081));
        return (.18*groove-.048*lip)*(1.+.58*grain)*(1.-smoothstep(.05,.23,width));
      }
      void main(){
        vec2 uv=wp.xz;
        vec3 ray=cameraPosition-wp;
        float d=max(.01,length(ray));
        vec3 v=ray/d;
        vec3 geom=normalize(normalW);
        #ifdef BIOME_FIELD
        // An axis-aligned normal field shows its interpolation grid in
        // grazing light. Keep small blade highlights distinct from the
        // slower changes in soil colour and exposure.
        vec2 local=mat2(.957,-.289,.289,.957)*uv;
        vec3 scatter=texture2D(grainTex,local*.081).rgb-.5;
        #else
        vec3 scatter=texture2D(grainTex,uv*.037).rgb-.5;
        #endif
        vec3 big=texture2D(grainTex,uv*.00042).rgb-.5;
        #ifdef ENHANCED
        // Metre-scale hummocks break up the broad fields. Filter the small
        // relief by its projected footprint, preserving detail through a scope.
        vec2 dx=dFdx(uv),dy=dFdy(uv);
        float footprint=max(dot(dx,dx),dot(dy,dy));
        float detail=1.-smoothstep(.001,.024,footprint);
        vec3 patchNoise=texture2D(grainTex,uv*.0031).rgb-.5;
        vec2 path=(uv+.19*patchNoise.xy+.08*scatter.xy)/groundSpan+.5;
        vec4 mask=textureGrad(shadowTex,path,dx/groundSpan,dy/groundSpan);
        float track=rut(mask.r,patchNoise.y+scatter.z);
        float road=aridTerrain?smoothstep(.21,.54,mask.r):mask.r;
        #ifdef STREETS
        road=0.;
        #endif
        float wear=road+.18*patchNoise.x+.21*scatter.z;
        float tread=smoothstep(.37,.87,wear);
        float roots=1.-smoothstep(.22,.96,mask.b);
        float verge=smoothstep(.135,.68,wear);
        float gravel=max(verge,sat(roots*1.35+max(0.,patchNoise.y+.7*big.b-.19)));

        // A rotated second layer keeps the grass from repeating. Cooler
        // clumps survive close to the roots and ochre tufts on exposed banks.
        mat2 turn=mat2(.8,-.6,.6,.8);
        vec2 bend=big.xy*.32+patchNoise.yz*.043;
        #ifdef BIOME_FIELD
        vec3 spots=texture2D(grainTex,mat2(.6,-.8,.8,.6)*uv*.0168).rgb-.5;
        float dry=smoothstep(.035,.93,1.-mask.g+.32*patchNoise.g+.18*big.r);
        vec3 color=groundCover(uv,bend*.48+spots.yx*.006,dry);
        gravel=max(gravel,smoothstep(.75,1.28,dry+.53*patchNoise.x+.39*spots.z+.19*scatter.r)*.84);
        #else
        vec3 field=texture2D(ground,uv*.225+bend).rgb;
        vec3 straw=texture2D(ground,turn*uv*.122-bend.yx).rgb;
        float dry=smoothstep(-.25,.27,big.r+.38*patchNoise.g-.34*roots);
        vec3 color=mix(field,straw,.19+.57*dry);
        #endif
        #ifdef BIOME_FIELD
        color=meadowColor(color,dry)*(.991+.29*big.g+.18*patchNoise.b+.10*spots.r);
        vec2 grit=scatter.xy*.154+spots.xy*.058+patchNoise.zx*.044;
        float cavity=(1.+scatter.b*.142+spots.y*.087)*(1.+.2*patchNoise.z);
        #else
        #ifdef REGIONAL
        color=meadowColor(color,dry)*(.998+.23*big.g+.11*patchNoise.b);
        #else
        color*=(aridTerrain?mix(vec3(.75,.77,.71),vec3(1.04,1.01,.93),dry):mix(vec3(.63,.85,.72),vec3(1.04,1.02,.75),dry))*(.98+.51*big.g+.22*patchNoise.b);
        #endif
        vec2 grit=scatter.xy*.48+patchNoise.zx*.12;
        float cavity=1.+scatter.b*.10;
        #endif
        if(gravel>0.){
          // Stony soil catches in the verge and gives way to a dark, damp
          // forest floor under the pines. Rotate its tangent normal back.
          vec3 st=vec3(turn*uv*.34+bend,8.);
          vec2 px=turn*dx*.34,py=turn*dy*.34;
          vec3 soil=textureGrad(uPhoto,st,px,py).rgb;
          vec3 bump=textureGrad(relief,st,px,py).rgb;
          soil=soil*mix(vec3(1.17,1.31,1.31),vec3(.74,.90,.88),roots)+vec3(.088,.083,.079);
          color=mix(color,soil,gravel);
          grit=mix(grit,(bump.xy*2.-1.)*turn,gravel);
          cavity=mix(cavity,.29+.78*bump.b,gravel);
        }
        float bank=0.;
        if(tread>0.){
          vec3 st=vec3(uv*.41-bend.yx,7.);
          vec3 dirt=textureGrad(uPhoto,st,dx*.41,dy*.41).rgb;
          #ifdef REGIONAL
          dirt=dirtTint*dirt.g;
          #endif
          vec3 bump=textureGrad(relief,st,dx*.41,dy*.41).rgb;
          dirt*=vec3(.97,.99,1.07)*(.92+.20*big.r+.15*patchNoise.b);
          color=mix(color,dirt,tread*.81);
          grit=mix(grit,bump.xy*2.-1.,tread);
          cavity=mix(cavity,.25+.98*bump.b,tread);
          // A short difference along the sun lights the opposing banks.
          float reach=(aridTerrain?.19:.196)/groundSpan;
          float toward=textureGrad(shadowTex,path+lightDir.xz*reach,dx/groundSpan,dy/groundSpan).r;
          bank=aridTerrain?(mask.r-toward)*clamp((mask.r-.735)*24.,-1.,1.)*1.9*(1.-smoothstep(.04,.14,abs(mask.r-.735)))
                              :(toward-mask.r)*.52*verge*sat(5.*tread);
        }
        #ifdef STREETS
        pave(uv,color,grit,tread);
        #endif
        #ifdef DISTURBED
        color=cutEarth(uv,color);
        #endif
        vec3 n=normalize(geom+vec3(grit.x,0.,grit.y)*detail);
        float nl=max(0.,dot(n,lightDir)+bank);
        float vis=nl>0.?sunlight(wp,geom):0.;
        if(vis>0.&&d<30.)vis*=castLight(wp,geom);
        float ao=(.26+.74*mask.b)*cavity;
        if(aridTerrain)color*=mix(vec3(1.),vec3(1.55,1.37,1.12)*(1.-track),road);
        color*=1.-.37*smoothstep(73.,132.,d);
        vec3 albedo=linearize(cliff(color,mask.a));
        float sheen=.002+fifth(max(0.,dot(-v,lightDir)))*mix(.021,.055,tread);
        vec3 light=(albedo+vec3(.026,.016,.008))*skyIrradiance(n)*ao+(albedo+sheen)*(nl*vis)*sunColor;
        #else
        vec2 trail=uv+(aridTerrain?scatter.xy*.07+big.xy*.25:scatter.xy*.35+big.xy*.58);
        vec4 mask=texture2D(shadowTex,trail/groundSpan+.5);
        float track=rut(mask.r,big.x+scatter.z);
        float road=aridTerrain?smoothstep(.21,.54,mask.r):mask.r;
        #ifdef STREETS
        road=0.;
        #endif
        float earth=smoothstep(.18,.91,road+scatter.z*.53);
        float thin=smoothstep(.06,.49,road+scatter.x*.18)*(1.-earth);
        float litter=clamp((1.-mask.b)*1.45+thin*.67+max(0.,big.b-.11)*1.15,0.,1.);
        vec2 stretch=mat2(.885,-.465,.465,.885)*uv;
        #ifdef BIOME_FIELD
        vec3 motes=texture2D(grainTex,stretch*.0031).rgb-.5;
        float meadow=smoothstep(.035,.93,1.-mask.g+.32*motes.g+.18*big.r);
        vec3 color=groundCover(uv,big.xy*.12+motes.yz*.025,meadow);
        litter=max(litter,smoothstep(.82,1.32,meadow+.7*motes.x)*.72);
        #else
        vec3 color=texture2D(ground,(aridTerrain?uv:stretch)*.213+big.xy*.13).rgb;
        float meadow=smoothstep(-.25,.36,big.r);
        #ifndef NATIVE_FAST
          vec3 other=texture2D(ground,(aridTerrain?stretch:uv)*.105).rgb;
          color=mix(color,other,meadow*.68);
        #endif
        #endif
        #ifdef REGIONAL
        color=meadowColor(color,meadow)*(.996+big.g*.24);
        #else
        color*=(aridTerrain?mix(vec3(.73,.77,.73),vec3(1.04,1.04,.98),meadow):mix(vec3(.72,.90,.72),vec3(1.08,1.00,.737),meadow))*(.97+big.g*.48);
        #endif
        // Only fetch peat and dirt where visible. Take gradients before
        // branching so distant verges keep their mip at path boundaries.
        vec2 peatUV=stretch*.31,px=dFdx(peatUV),py=dFdy(peatUV);
        vec2 trailUV=uv*.26,dx=dFdx(trailUV),dy=dFdy(trailUV);
        if(litter>0.&&earth<1.){
          vec3 peat=textureGrad(uPhoto,vec3(peatUV,8.),px,py).rgb*vec3(1.48,1.54,1.32);
          color=mix(color,peat,litter);
        }
        vec3 st=vec3(trailUV,7.);
        if(earth>0.){
          vec3 dirt=textureGrad(uPhoto,st,dx,dy).rgb;
          #ifdef REGIONAL
          dirt=dirtTint*dirt.g;
          #endif
          dirt=mix(vec3(dot(dirt,vec3(.24,.6,.16))),dirt,.86);
          dirt*=vec3(1.12,1.035,.956)*(.81+.27*mask.r+.26*big.r);
          color=mix(color,dirt,earth);
        }
        #ifdef NATIVE_FAST
          // Recover grit from the same mip-filtered scatter as the verge.
          vec3 bump=vec3(.5+.18*scatter.xy,.698);
        #else
          // High still uses the full cavity map even off the path.
          vec3 bump=vec3(.5,.5,.698);
          if(earth>0.||detailLevel>1.5)bump=textureGrad(relief,st,dx,dy).rgb;
        #endif
        float near=1.-smoothstep(7.,29.,d);
        #ifdef BIOME_FIELD
        vec2 grit=mix(scatter.xy*.25+motes.yz*.09,bump.rg*2.-1.,earth);
        #else
        vec2 grit=mix(scatter.xy*.71,bump.rg*2.-1.,earth);
        #endif
        #ifdef STREETS
        pave(uv,color,grit,earth);
        #endif
        #ifdef DISTURBED
        color=cutEarth(uv,color);
        #endif
        vec3 n=normalize(geom+vec3(grit.x,0.,grit.y)*near*(detailLevel<.5?.31:.72));
        float nl=max(dot(n,lightDir),0.);
        float vis=nl>0.?sunlight(wp,geom):0.;
        if(vis>0.&&d<30.)vis*=castLight(wp,geom);
        float ao=(.36+.64*mask.b)*(.89+.11*bump.b);
        if(aridTerrain)color*=mix(vec3(1.),vec3(1.55,1.37,1.12)*(1.-track),road);
        color*=1.-.37*smoothstep(73.,132.,d);
        // Broad grazing sheen for matte verges and worn paths. Avoid the
        // narrow metal highlight and microfacet work on every ground pixel.
        vec3 albedo=linearize(cliff(color,mask.a));
        float sheen=.007+fifth(max(0.,dot(-v,lightDir)))*mix(.018,.042,earth);
        vec3 light=(albedo+.006)*skyIrradiance(n)*ao+(albedo+sheen)*(nl*vis)*sunColor;
        #endif
        #ifdef ENHANCED
        // Terrain already carries baked contact occlusion in the ground mask.
        // Tag it in the resolve target so nearby foliage cannot outline a
        // transparent tuft on the ground and the depth kernel can skip it.
        gl_FragColor=vec4(aerial(finish(light),d,v),thermal?1.:.5);
        #else
        gl_FragColor=vec4(aerial(finish(light),d,v),1.);
        #endif
      }`})
  mat.name='Meadow, verge and trail'
  if(settings)bindSurface(mat,settings)
  else if(!terrain.arid)bindSurface(mat,{region:'classic',roads:'trail'})
  if(terrain.waters?.length)mat.userData.surface={...mat.userData.surface,water:true}
  return terrainMesh(terrain,mat,!!uniforms.paintTex)
}
