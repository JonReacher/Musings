import * as T from 'three'
import {TAU,alpine,edgeDist,heightRows,size} from './world.js'
import {makeTexture} from './mesh.js'
import {lighting} from './light.js'
import {direction} from './sun.js'

// The software renderer samples a single light map. Bake the grazing
// sunrise into it so the two sides of a ridge no longer light identically.
// Sample at roughly the mesh spacing, then interpolate over the light map.
const slopes=new WeakMap()
export function slopeLight(terrain=alpine){
  if(slopes.has(terrain))return slopes.get(terrain)
  const n=128,step=terrain.span/n,origin=-terrain.span/2-step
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

// Shared light and trail mask. Baked once per generated, edited or loaded map.
// R = road coverage and rutting. G = low-end sun proxy. B = local contact AO.
export function groundMask(map,poles=[]){
  let samples
  const out=makeTexture(1024,1024,(ctx,w)=>{
    const terrain=map.terrain??alpine,span=terrain.span,scale=w/span
    const make=(white=false)=>{
      const page=document.createElement('canvas');page.width=page.height=w
      const g=page.getContext('2d',{willReadFrequently:true})
      g.fillStyle=white?'white':'black';g.fillRect(0,0,w,w)
      g.scale(scale,scale);g.translate(span/2,span/2);g.lineCap='round';g.lineJoin='round'
      return g
    }
    const road=make(),shade=make(true),ao=make(true)
    if(!terrain.arid)for(const line of map.roads){
      road.beginPath()
      for(const p of line)road.lineTo(p.x,p.z)
      for(const [width,v] of [[6.75,.08],[5.35,.18],[4.78,.32],[4.18,.61],[3.76,.79],[3.33,.94],[2.35,.84],[1.81,.69],[1.03,.54],[.42,.48]]){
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
      if(!h)continue
      ao.save();ao.translate(x,z);shade.save();shade.translate(x,z)
      const ell=k==='fir'||k==='bush'||k==='rock'
      if(ell){
        const r=(k==='fir'?2.43:k==='bush'?1.42:2.28)*s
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
        }else{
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
    const read=(g,k)=>{
      ctx.filter='blur('+k+'px)';ctx.drawImage(g.canvas,0,0)
      return ctx.getImageData(0,0,w,w)
    }
    const combined=read(road,1.0),pixels=combined.data
    if(terrain.arid)bakeRoads(pixels,w,span,map.roads)
    const sun=read(shade,1.45).data,contact=read(ao,1.3).data
    const slope=slopeLight(terrain)
    for(let y=0,i=0;y<w;y++)for(let x=0;x<w;x++,i+=4){
      const k=(y>>3)*129+(x>>3),u=((x&7)+.5)/8,v=((y&7)+.5)/8
      const near=slope[k]*(1-u)+slope[k+1]*u,far=slope[k+129]*(1-u)+slope[k+130]*u
      pixels[i+1]=Math.max(39,sun[i]*.84*(near+(far-near)*v)+contact[i]*.16)
      pixels[i+2]=contact[i];pixels[i+3]=255
    }
    samples=pixels
    ctx.putImageData(combined,0,0)
  })
  out.userData.samples=samples
  return out
}

export function makeTerrain(uniforms,grass,terrain=alpine){
  // Even a 2× church centred at the map limit must stay on the same 2 m
  // lattice as placement and collision. Stretch only the distant backdrop.
  const edge=terrain.bound+(terrain.arid?2:terrain.graded?24:12),n=edge+26
  const geo=new T.PlaneGeometry(2*n,2*n,n,n)
  geo.rotateX(-Math.PI/2)
  const verts=geo.attributes.position
  const stretch=t=>Math.abs(t)>edge?Math.sign(t)*(edge+(Math.abs(t)-edge)*4.6):t
  for(let i=0;i<verts.count;i++){
    const x=stretch(verts.getX(i)),z=stretch(verts.getZ(i))
    verts.setXYZ(i,x,terrain.height(x,z),z)
  }
  geo.computeVertexNormals()
  const mat=new T.ShaderMaterial({
    uniforms:{...uniforms,ground:{value:grass}},
    vertexShader:`varying vec3 wp;varying vec3 normalW;
      void main(){
        wp=position;normalW=normal;
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,
    fragmentShader:lighting+`
      uniform sampler2D ground;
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
        vec3 scatter=texture2D(grainTex,uv*.037).rgb-.5;
        vec3 big=texture2D(grainTex,uv*.00042).rgb-.5;
        #ifdef ENHANCED
        // Metre-scale hummocks break up the broad fields. Filter the small
        // relief by its projected footprint, preserving detail through a scope.
        vec2 dx=dFdx(uv),dy=dFdy(uv);
        float footprint=max(dot(dx,dx),dot(dy,dy));
        float detail=1.-smoothstep(.001,.024,footprint);
        vec3 patchNoise=texture2D(grainTex,uv*.0031).rgb-.5;
        vec2 path=(uv+.19*patchNoise.xy+.08*scatter.xy)/groundSpan+.5;
        vec3 mask=textureGrad(shadowTex,path,dx/groundSpan,dy/groundSpan).rgb;
        float track=rut(mask.r,patchNoise.y+scatter.z);
        float road=groundSpan>200.?smoothstep(.21,.54,mask.r):mask.r;
        float wear=road+.18*patchNoise.x+.21*scatter.z;
        float tread=smoothstep(.37,.87,wear);
        float roots=1.-smoothstep(.22,.96,mask.b);
        float verge=smoothstep(.135,.68,wear);
        float gravel=max(verge,sat(roots*1.35+max(0.,patchNoise.y+.7*big.b-.19)));

        // A rotated second layer keeps the grass from repeating. Cooler
        // clumps survive close to the roots and ochre tufts on exposed banks.
        mat2 turn=mat2(.8,-.6,.6,.8);
        vec2 bend=big.xy*.32+patchNoise.yz*.043;
        vec3 field=texture2D(ground,uv*.225+bend).rgb;
        vec3 straw=texture2D(ground,turn*uv*.122-bend.yx).rgb;
        float dry=smoothstep(-.25,.27,big.r+.38*patchNoise.g-.34*roots);
        vec3 color=mix(field,straw,.19+.57*dry);
        color*=(groundSpan>200.?mix(vec3(.75,.77,.71),vec3(1.04,1.01,.93),dry):mix(vec3(.63,.85,.72),vec3(1.04,1.02,.75),dry))*(.98+.51*big.g+.22*patchNoise.b);
        vec2 grit=scatter.xy*.48+patchNoise.zx*.12;
        float cavity=1.+scatter.b*.10;
        if(gravel>0.){
          // Stony soil catches in the verge and gives way to a dark, damp
          // forest floor under the pines. Rotate its tangent normal back.
          vec3 st=vec3(turn*uv*.34+bend,8.);
          vec2 px=turn*dx*.34,py=turn*dy*.34;
          vec3 soil=textureGrad(uPhoto,st,px,py).rgb;
          vec3 bump=textureGrad(relief,st,px,py).rgb;
          soil=soil*mix(vec3(1.27,1.29,1.19),vec3(.76,.89,.82),roots)+vec3(.092,.081,.069);
          color=mix(color,soil,gravel);
          grit=mix(grit,(bump.xy*2.-1.)*turn,gravel);
          cavity=mix(cavity,.29+.78*bump.b,gravel);
        }
        float bank=0.;
        if(tread>0.){
          vec3 st=vec3(uv*.41-bend.yx,7.);
          vec3 dirt=textureGrad(uPhoto,st,dx*.41,dy*.41).rgb;
          vec3 bump=textureGrad(relief,st,dx*.41,dy*.41).rgb;
          dirt*=vec3(.97,.99,1.07)*(.92+.20*big.r+.15*patchNoise.b);
          color=mix(color,dirt,tread*.81);
          grit=mix(grit,bump.xy*2.-1.,tread);
          cavity=mix(cavity,.25+.98*bump.b,tread);
          // A short difference along the sun lights the opposing banks.
          float reach=groundSpan>200.?.19/groundSpan:.001;
          float toward=textureGrad(shadowTex,path+lightDir.xz*reach,dx/groundSpan,dy/groundSpan).r;
          bank=groundSpan>200.?(mask.r-toward)*clamp((mask.r-.735)*24.,-1.,1.)*1.9*(1.-smoothstep(.04,.14,abs(mask.r-.735)))
                              :(toward-mask.r)*.52*verge*sat(5.*tread);
        }
        vec3 n=normalize(geom+vec3(grit.x,0.,grit.y)*detail);
        float nl=max(0.,dot(n,lightDir)+bank);
        float vis=nl>0.?sunlight(wp,geom):0.;
        if(vis>0.&&d<30.)vis*=castLight(wp,geom);
        float ao=(.26+.74*mask.b)*cavity;
        if(groundSpan>200.)color*=mix(vec3(1.),vec3(1.55,1.37,1.12)*(1.-track),road);
        color*=1.-.37*smoothstep(73.,132.,d);
        vec3 albedo=linearize(color);
        float sheen=.004+fifth(max(0.,dot(-v,lightDir)))*mix(.021,.055,tread);
        vec3 light=(albedo+.004)*skyIrradiance(n)*ao+(albedo+sheen)*(nl*vis)*sunColor;
        #else
        vec2 trail=uv+(groundSpan>200.?scatter.xy*.07+big.xy*.25:scatter.xy*.35+big.xy*.58);
        vec3 mask=texture2D(shadowTex,trail/groundSpan+.5).rgb;
        float track=rut(mask.r,big.x+scatter.z);
        float road=groundSpan>200.?smoothstep(.21,.54,mask.r):mask.r;
        float earth=smoothstep(.18,.91,road+scatter.z*.53);
        float thin=smoothstep(.06,.49,road+scatter.x*.18)*(1.-earth);
        float litter=clamp((1.-mask.b)*1.45+thin*.67+max(0.,big.b-.11)*1.15,0.,1.);
        vec2 stretch=mat2(.885,-.465,.465,.885)*uv;
        vec3 color=texture2D(ground,uv*.213+big.xy*.13).rgb;
        float meadow=smoothstep(-.25,.36,big.r);
        #ifndef NATIVE_FAST
          vec3 other=texture2D(ground,stretch*.105).rgb;
          color=mix(color,other,meadow*.68);
        #endif
        color*=(groundSpan>200.?mix(vec3(.73,.77,.73),vec3(1.04,1.04,.98),meadow):mix(vec3(.72,.90,.72),vec3(1.08,1.00,.737),meadow))*(.97+big.g*.48);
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
        vec2 grit=mix(scatter.xy*.71,bump.rg*2.-1.,earth);
        vec3 n=normalize(geom+vec3(grit.x,0.,grit.y)*near*(detailLevel<.5?.31:.72));
        float nl=max(dot(n,lightDir),0.);
        float vis=nl>0.?sunlight(wp,geom):0.;
        if(vis>0.&&d<30.)vis*=castLight(wp,geom);
        float ao=(.36+.64*mask.b)*(.89+.11*bump.b);
        if(groundSpan>200.)color*=mix(vec3(1.),vec3(1.55,1.37,1.12)*(1.-track),road);
        color*=1.-.37*smoothstep(73.,132.,d);
        // Broad grazing sheen for matte verges and worn paths. Avoid the
        // narrow metal highlight and microfacet work on every ground pixel.
        vec3 albedo=linearize(color);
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
  return new T.Mesh(geo,mat)
}
