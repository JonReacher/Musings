// Fixed exposure at sunrise. Albedo maps are stored in sRGB. Light, bounce,
// rough reflections and occlusion are accumulated in linear space.
import * as T from 'three'
import {poseVertex} from './pose-gl.js'

export const atmosphere=`
  uniform vec3 lightDir;
  uniform float groundSpan;
  uniform bool aridTerrain;
  float sat(float x){return clamp(x,0.,1.);}
  // rgb is the light scattered into a ray and w is transmittance. For
  // foliage this can be interpolated across the card, before its alpha test.
  vec4 haze(float y,float d,float forward){
    if(aridTerrain){
      float hazeAmount=1.-exp(-max(0.,d-4.)*.0037);
      float glow=pow(forward,16.);
      return vec4(mix(vec3(.73,.69,.64),vec3(.99,.76,.54),glow)*hazeAmount+vec3(.12,.069,.033)*glow*smoothstep(1.,60.,d),1.-hazeAmount);
    }
    float f2=forward*forward;
    float warm=f2*f2*f2*forward;
    float f8=warm*forward,f24=f8*f8*f8;
    #ifdef ENHANCED
    // A cool, shallow layer in the pass. Leave the first few metres clear
    // so a soldier in shade stays distinct against a sunlit building.
    float floorMist=1.-smoothstep(1.,16.,y);
    float path=max(0.,d-5.);
    float distant=smoothstep(28.,128.,d);
    float scatter=1.-exp(-path*(.00195+.0018*floorMist+.0018*distant));
    vec3 sky=mix(vec3(.39,.54,.73),vec3(.96,.64,.427),warm*.74);
    float glow=f24*(.09+.23*f24)*smoothstep(3.,88.,d);
    return vec4(sky*scatter+vec3(1.,.52,.16)*glow,1.-scatter);
    #else
    float a=1.-exp(-max(0.,d-2.)*(.0038+.0023*warm));
    float ground=sat((15.-y)*.072);
    float valley=ground*smoothstep(12.,98.,d);
    vec3 sky=mix(vec3(.46,.576,.72),vec3(1.,.73,.494),warm*.72);
    float scatter=min(.86,a*(.72+.16*ground)+valley*.087);
    // A tight forward lobe catches backlit silhouettes through the mist.
    float glare=f24*f24*(.23*f24+.77*smoothstep(2.,72.,d));
    return vec4(sky*scatter+vec3(.205,.097,.026)*glare,1.-scatter);
    #endif
  }
`
export const lighting=atmosphere+`
  uniform bool thermal;
  uniform highp sampler2DShadow sunDepth;
  uniform highp sampler2DShadow castDepth;
  uniform mat4 castMatrix;
  uniform vec3 castTexel;
  uniform mat4 sunMatrix;
  uniform vec2 shadowStep;
  uniform float detailLevel;
  uniform sampler2D shadowTex;
  uniform sampler2D grainTex;
  uniform highp sampler2DArray uPhoto;
  uniform highp sampler2DArray relief;
  uniform sampler2D panorama;
  uniform vec3 lantern;
  varying vec3 wp;
  varying vec3 normalW;
  vec3 linearize(vec3 c){
    #ifdef NATIVE_FAST
    // Cubic sRGB approximation for the texture and dye inputs.
    return c*(c*(c*.305306+.682171)+.012523);
    #else
    return mix(c/12.92,pow(max((c+.055)/1.055,vec3(.0)),vec3(2.4)),step(.04045,c));
    #endif
  }
  vec3 finish(vec3 v){
    // Gentle highlight shoulder, with a readable floor in deep shade.
    v=max(v,vec3(0.));
    v=v*(1.38+.14*v)/(1.+1.26*v);
    #ifdef NATIVE_FAST
    vec3 a=sqrt(v),b=sqrt(a);
    v=mix(v*12.92,.662002*a+.684122*b-.323584*sqrt(b)-.02254*v,step(.0031308,v));
    #else
    v=mix(v*12.92,1.055*pow(v,vec3(1./2.4))-.055,step(.0031308,v));
    #endif
    return clamp(v,0.,1.);
  }
  float cube(float t){return t*t*t;}
  float fifth(float t){float u=t*t;return u*u*t;}
  vec3 aerial(vec3 color,float d,vec3 v){
    vec4 mist=haze(wp.y,d,max(dot(-v,lightDir),0.));
    return color*mist.w+mist.rgb;
  }
  float sunlight(vec3 p,vec3 n){
    #ifdef NO_SUN
    return 1.;
    #else
    vec4 P=sunMatrix*vec4(p+n*shadowStep.x*186.,1.);
    vec3 uv=P.xyz*.5+.5;
    uv.z-=shadowStep.x*.84;
    if(any(lessThan(uv.xy,vec2(.001)))||any(greaterThan(uv.xy,vec2(.999))))return 1.;
    #ifdef NATIVE_FAST
    // Keep bilinear comparison in the same stationary shadow atlas.
    return textureLod(sunDepth,uv,0.);
    #elif defined(ENHANCED)
    // Integrate a tent over four rows and columns using four hardware
    // bilinear comparisons. Follow the sub-texel position of the receiver
    // so a fine branch stays soft as the camera moves across it.
    vec2 f=fract(uv.xy/shadowStep-.5);
    vec2 a=3.-2.*f,b=1.+2.*f;
    vec2 lo=uv.xy-shadowStep*(f+(1.-f)/a);
    vec2 hi=uv.xy+shadowStep*(1.-f+f/b);
    return (a.y*(a.x*textureLod(sunDepth,vec3(lo,uv.z),0.)
                +b.x*textureLod(sunDepth,vec3(hi.x,lo.y,uv.z),0.))
           +b.y*(a.x*textureLod(sunDepth,vec3(lo.x,hi.y,uv.z),0.)
                +b.x*textureLod(sunDepth,vec3(hi,uv.z),0.)))*(1./16.);
    #else
    if(detailLevel<.5)return textureLod(sunDepth,uv,0.);
    vec2 d=shadowStep*.84;
    vec3 x=vec3(d.x,d.y*.32,0.),y=vec3(-d.x*.36,d.y,0.);
    if(detailLevel<1.5){
      // A centred triangle with the five-tap kernel's second moment.
      // Each lookup still uses the hardware's bilinear depth comparison.
      x*=.89442719; // sqrt(4/5)
      y*=.77459667; // sqrt(4/5) * sin(120 degrees)
      return (textureLod(sunDepth,uv+x,0.)
             +textureLod(sunDepth,uv-x*.5+y,0.)
             +textureLod(sunDepth,uv-x*.5-y,0.))*(1./3.);
    }
    float s=textureLod(sunDepth,uv,0.);
    s+=textureLod(sunDepth,uv+x,0.);
    s+=textureLod(sunDepth,uv-x,0.);
    s+=textureLod(sunDepth,uv+y,0.);
    s+=textureLod(sunDepth,uv-y,0.);
    return s*.2;
    #endif
    #endif
  }
  // Short normal offset prevents a grazing surface from shadowing itself.
  // Hardware comparisons blend four depth texels at each sample.
  float castLight(vec3 p,vec3 n){
    #ifdef NO_SUN
    return 1.;
    #else
    if(castTexel.z==0.)return 1.;
    vec3 uv=(castMatrix*vec4(p+n*castTexel.z*1.23,1.)).xyz*.5+.5;
    if(any(lessThan(uv.xy,vec2(.003)))||any(greaterThan(uv.xy,vec2(.997))))return 1.;
    uv.z-=.0017*castTexel.z+.000002;
    vec3 du=vec3(castTexel.xy*vec2(.74,.17),0.);
    vec3 dv=vec3(castTexel.xy*vec2(-.16,.68),0.);
    float shade=textureLod(castDepth,uv+du,0.)+
                textureLod(castDepth,uv-du*.5+dv,0.)+
                textureLod(castDepth,uv-du*.5-dv,0.);
    return .12+.88*shade/3.;
    #endif
  }
  vec3 probe(vec3 r,float roughness){
    // A blurred panorama supplies the mountains and cloud line reflected in
    // the windows, with a diffuse lower hemisphere for the ground.
    if(r.y<=-.21)return vec3(.074,.059,.037);
    float u=1.-abs(fract(atan(r.x,-r.z)*.159154943+.24)*2.-1.);
    float v=asin(clamp(r.y,-1.,1.))*.97+.114;
    vec3 env=textureLod(panorama,vec2(u,clamp(v,.01,.95)),1.+5.5*roughness).rgb;
    return mix(vec3(.074,.059,.037),linearize(env),smoothstep(-.21,.11,r.y));
  }
  vec3 skyIrradiance(vec3 n){
    float h=n.y*.5+.5;
    // Upper sky, horizon and ground bounce. Preserve cool penumbras.
    #ifdef ENHANCED
    float east=sat(dot(n,lightDir)*.65+.35);
    return mix(vec3(.16,.101,.067),vec3(.346,.52,.86),h)
      +mix(vec3(.029,.043,.062),vec3(.22,.103,.035),east)*(1.-abs(n.y));
    #else
    return mix(vec3(.184,.131,.093),vec3(.39,.55,.81),h)
      +vec3(.054,.047,.046)*(1.-abs(n.y));
    #endif
  }
  #ifdef ENHANCED
  const vec3 sunColor=vec3(4.65,2.75,1.31);
  #else
  const vec3 sunColor=vec3(3.92,2.34,1.13);
  #endif
  vec3 shade(vec3 albedo,vec3 n,vec3 v,vec3 sun,float visible,float ao,float rough,float metal,float scatter){
    float nl=max(0.,dot(n,sun)),nv=clamp(dot(n,v),.015,1.);
    vec3 f0=mix(vec3(.037),max(albedo,vec3(.088)),metal);
    vec3 rim=f0+(max(vec3(1.-rough),f0)-f0)*fifth(1.-nv);
    vec3 diffuse=(albedo+rim*((1.-rough*.87)*scatter))*skyIrradiance(n)*ao;
    #ifdef NATIVE_FAST
    // Plaster, cloth, wood and rock are matte. Reserve the full specular
    // model for metal and polished glass, including the sight.
    if(rough>=.57&&metal==0.)return diffuse+(albedo+.006)*(nl*visible)*sunColor;
    #endif
    // Both microfacet and diffuse direct light vanish in full shade.
    if(nl*visible<=0.)return diffuse;
    vec3 halfv=normalize(v+sun);
    float nh=max(0.,dot(n,halfv)),vh=sat(dot(v,halfv));
    float r=rough*rough,rr=r*r;
    float d=nh*nh*(rr-1.)+1.;
    float ggx=rr/(3.14159*d*d+.00006);
    float k=(rough+1.)*(rough+1.)*.125;
    float gg=.25/(mix(nl,1.,k)*mix(nv,1.,k));
    vec3 fresnel=f0+(1.-f0)*fifth(1.-vh);
    vec3 specular=min(vec3(3.8),fresnel*(ggx*gg));
    return diffuse+(albedo*(1.-metal*.78)+specular)*(nl*visible)*sunColor;
  }
  vec3 reliefNormal(vec3 geom,vec2 st,vec2 xy,float strength){
    vec3 dx=dFdx(wp),dy=dFdy(wp);
    vec2 sx=dFdx(st),sy=dFdy(st);
    vec3 px=cross(dy,geom),py=cross(geom,dx);
    vec3 U=px*sx.x+py*sy.x, V=px*sx.y+py*sy.y;
    float scale=inversesqrt(max(1e-12,max(dot(U,U),dot(V,V))));
    return normalize(geom+(U*xy.x+V*xy.y)*(scale*strength));
  }
`

export function makeMaterial(uniforms,variant='static'){
  const rig=variant==='posed',gun=variant==='gun',moving=rig||variant==='mobile',fixed=variant==='static'
  const item=gun?`
      #if defined(ENHANCED) || defined(HIGH_ASSETS)
      varying vec4 part;
      #endif
  `:''
  const mat=new T.ShaderMaterial({
    // These are closed meshes, including the inner wall of the sight.
    uniforms:rig?{...uniforms,poseRows:{value:null}}:uniforms,side:T.FrontSide,
    vertexShader:`
      ${rig?poseVertex:''}
      attribute vec3 color;
      ${moving?`
        attribute vec3 bindPoint;
        attribute vec4 kit;
        uniform float skinChannel,eyeChannel;
        varying vec3 cloth;
      `:''}
      ${moving||gun?`
        attribute vec3 grain;
        attribute float bodyHeat;
        flat out float heat;
        varying vec4 clothMap;
        flat out float fabric;
      `:''}
      ${gun?'attribute vec2 surface;varying vec2 alloy;':''}
      ${item}
      ${fixed?'attribute vec3 grain;varying vec2 tile;flat out float layer;':''}
      varying vec3 tint;
      varying vec3 wp;
      varying vec3 normalW;
      void main(){
        mat4 transform=modelMatrix;
        #ifdef USE_INSTANCING
        transform=modelMatrix*instanceMatrix;
        #endif
        ${rig?`
          wp=(transform*vec4(posed(vec4(position,1.)),1.)).xyz;
          normalW=normalize(mat3(transform)*posed(vec4(normal,0.)));
        `:`
          wp=(transform*vec4(position,1.)).xyz;
          normalW=normalize(mat3(transform)*normal);
        `}
        tint=color;
        ${moving||gun?'heat=bodyHeat;':''}
        ${moving?`
          cloth=bindPoint;
          clothMap=vec4(grain.xy,kit.z,mod(floor(kit.w*255.+.5),32.)/31.);
          fabric=abs(kit.x-skinChannel)<.001?-2.:abs(kit.x-eyeChannel)<.001?-3.:grain.z;
        `:''}
        ${gun?`
        alloy=surface;clothMap=vec4(grain.xy,0.,0.);fabric=grain.z;
        #if defined(ENHANCED) || defined(HIGH_ASSETS)
        // Keep the finish locked to the part through recoil and reloads.
        // Inward faces near the optical axis receive less ambient light.
        float inward=clamp(-dot(position.xy,normal.xy)*29.,0.,1.);
        part=vec4(position,inward*(1.-smoothstep(.047,.078,length(position.xy))));
        #endif
        `:''}
        ${fixed?'tile=grain.xy;layer=grain.z;':''}
        gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
      }`,
    fragmentShader:lighting+`
      varying vec3 tint;
      ${moving?'varying vec3 cloth;':''}
      ${moving||gun?`
        flat in float heat;
        varying vec4 clothMap;
        flat in float fabric;
        uniform highp sampler2DArray fieldAtlas;
      `:''}
      ${gun?'varying vec2 alloy;uniform vec3 handSun;uniform float handShade;uniform mat3 handRight;':''}
      ${item}
      ${fixed?`
      varying vec2 tile;flat in float layer;
      ${uniforms.villageTex?'uniform highp sampler2DArray villageTex;':''}
      #ifdef HIGH_ASSETS
      uniform sampler2D paintTex;
      #endif
      #ifdef ENHANCED
      // Cargo markings are on the original box faces. Filter the edges in
      // face space so the hardware stays legible through a slow camera pan.
      float panel(vec2 p,float w,float h,vec2 aa){
        vec2 m=1.-smoothstep(-aa,aa,abs(p)-vec2(w,h));
        return m.x*m.y;
      }
      vec3 truck(inout vec3 n,out float rough,out float metal,out vec3 glow){
        vec2 aa=max(vec2(.001),fwidth(tile)*.68);
        vec2 p=vec2(abs(tile.x-.5),tile.y);
        vec3 dirt=texture2D(grainTex,tile*vec2(.47,.21)).rgb-.46;
        float detail=1.-smoothstep(.012,.068,max(aa.x,aa.y));
        glow=vec3(0.);
        if(layer==-9.){
          rough=.8;metal=.09;
          float stitch=panel(p-vec2(.357,.5),.047,.49,aa);
          float cinch=panel(p-vec2(0.,.283),.5,.025,aa);
          return vec3(.17,.178,.137)*(.89+.12*dirt.x+.61*stitch)+.23*cinch;
        }
        if(layer==-8.){
          // Four stamped steel recesses with a raised lower bevel.
          rough=.68;metal=.34;
          vec2 bay=vec2(abs(p.x-.19)-.089,p.y-.535);
          float press=panel(bay,.076,.262,aa);
          float lip=panel(bay+vec2(0.,.021),.079,.27,aa)-press;
          vec3 paint=vec3(.339,.36,.27)*(.83+.24*p.y-.21*press+.26*lip+.12*dirt.x);
          paint*=.68+.32*panel(p-vec2(0.,.54),.49,.425,aa);
          // Capped hinge barrels and a clasp above each rear lamp.
          float hinge=panel(p-vec2(.28,.102),.048,.062,aa);
          float latch=panel(p-vec2(.394,.887),.021,.108,aa);
          paint=mix(paint,vec3(.17,.172,.14)+.32*smoothstep(.065,.154,p.y),hinge);
          paint*=1.-.58*latch;
          paint+=.24*panel(p-vec2(.394,.906),.016,.026,aa);
          vec2 lamp=p-vec2(.431,.326);
          paint=mix(paint,vec3(.09,.102,.094),panel(lamp,.056,.121,aa));
          float lens=panel(lamp,.047,.081,aa);
          float amber=smoothstep(.013-aa.x,.013+aa.x,lamp.x);
          vec3 lensColor=mix(vec3(.61,.069,.046),vec3(.83,.45,.088),amber);
          paint=mix(paint,lensColor,lens);
          glow=lensColor*lens*(.023+.11*smoothstep(.008,.068,lamp.y));
          float reflector=panel(p-vec2(.439,.677),.031,.046,aa);
          return mix(paint,vec3(.71,.68,.53),reflector);
        }

        // Heavy waxed canvas sags between the roof hoops. The rear flap
        // has two webbing straps. The side tarps meet a ribbed bed panel.
        bool rear=layer==-7.;
        float count=rear?6.:10.;
        float span=tile.x*count;
        float bow=sin(6.283*span);
        float drape=sin(3.7*span+1.6*p.y+.63*bow);
        float fold=sin(9.4*span+2.1*drape-6.*p.y);
        float hem=min(.5-p.x,min(p.y,1.-p.y));
        float sag=sin(17.*(p.y-.54*p.x*p.x)+1.13*drape);
        float shade=.93+.12*drape+.067*fold+.046*sag+.129*dirt.g;
        shade*=.71+.29*smoothstep(.018,.12,hem);
        shade*=1.-.28*panel(vec2(hem-.055,0.),.005,1.,aa);
        vec3 cloth=(rear?vec3(.326,.347,.245):vec3(.359,.38,.277))*shade;
        n=reliefNormal(n,tile,vec2(.105*bow+.074*fold,.052*drape),detail);
        rough=.87;metal=.01;
        vec2 strap=vec2(p.x-.31,p.y-.24);
        float web=panel(strap,.016,.85,aa);
        float buckle=panel(strap,.024,.045,aa)-panel(strap,.017,.028,aa);
        if(rear){
          cloth*=1.-.48*web;
          cloth+=vec3(.231,.216,.171)*buckle*detail;
        }else{
          float rib=panel(vec2(0.,fract(p.y*5.)-.5),1.,.083,aa*5.);
          cloth=mix(vec3(.26,.283,.211)*(.93+.14*dirt.r-.24*rib),cloth,smoothstep(-aa.y,aa.y,p.y));
        }
        // Reinforced eyelets and the tie-downs at the bottom of each flap.
        vec2 tie=vec2((fract(span)-.5)*.33,p.y-.09);
        float width=max(aa.x*count*.33,aa.y);
        float ring=1.-smoothstep(.007-min(.007,width),.011+width,abs(length(tie)-.024));
        cloth*=1.-.65*panel(tie+vec2(0.,.043),.009,.052,aa*vec2(count*.33,1.))*detail;
        return cloth+vec3(.26,.245,.199)*ring*detail;
      }
      #endif
      `:''}
      void main(){
        vec3 n=normalize(normalW),ray=cameraPosition-wp;
        float d=max(.01,length(ray));
        vec3 v=ray/d;
        vec3 c=tint;
        ${gun?`
          // Widen highlights where a curved metal surface turns through
          // several normals in a single pixel. Keep broad panels polished.
          vec3 turn=fwidth(normalW);
          float metal=alloy.y,rough=clamp(alloy.x+min(.2,dot(turn,turn)*.9),.15,.98);
          #if defined(ENHANCED) || defined(HIGH_ASSETS)
          float cloth=1.-smoothstep(.07,.29,metal);
          vec2 along=vec2(part.z+.83*part.x,part.y-.61*part.x);
          vec2 fabricUV=vec2(dot(part.xyz,vec3(.54,.29,-.79)),dot(part.xyz,vec3(.79,-.31,.43)));
          // Longitudinal brushing on the receiver, soft dye variation on
          // suede and webbing. Both use the existing mipmapped grain.
          vec2 st=mix(along,fabricUV,cloth);
          vec3 wear=texture2D(grainTex,st*mix(vec2(.57,3.75),vec2(2.36),cloth)).rgb-vec3(.51,.45,.45);
          vec3 wide=texture2D(grainTex,st*.18).rgb-vec3(.51,.45,.45);
          // Fade each direction of the weave before the thread pitch
          // reaches two pixels, including along a foreshortened sleeve.
          vec2 yarn=fabricUV*vec2(436.,392.);
          vec2 fade=1.-smoothstep(vec2(.14),vec2(.43),fwidth(yarn));
          vec2 ribs=(smoothstep(vec2(.07),vec2(.43),abs(fract(yarn)-.5))-.5)*fade;
          float weave=cloth*(ribs.x+ribs.y+.6*ribs.x*ribs.y);
          c*=1.+wide.y*.18+wear.x*.29+weave*.108;
          rough=clamp(rough+metal*(wide.x*.13+wear.y*.18-.081),.34,.97);
          n=normalize(n+wear*(.092-.058*metal));
          #else
          vec2 st=vec2(wp.z+.83*wp.x,wp.y+.47*wp.x);
          vec3 wear=texture2D(grainTex,st*2.75).rgb-.5;
          #ifdef NATIVE_FAST
          float grain=wear.x*.105;
          #else
          vec3 wide=texture2D(grainTex,st*.31).rgb-.5;
          float grain=wear.x*.105+wide.y*.094;
          #endif
          c*=1.+grain;
          #endif
          if(fabric>=0.){
            c*=texture(fieldAtlas,vec3(clothMap.xy,fabric)).rgb;
            if(fabric!=4.&&fabric!=6.){
              rough=max(.78,rough);
              n=normalize(n+wear*.084);
            }
          }
          #if !defined(ENHANCED) && !defined(HIGH_ASSETS)
          n=normalize(n+wear*(.026+.037*(1.-metal)));
          #endif
          vec3 sun=handSun;
          // The hands are rendered against a different FOV but reflect the world.
          float edge=cube(1.-sat(dot(n,v)));
          vec3 albedo=linearize(c);
          vec3 lit=shade(albedo,n,v,sun,handShade,.99,rough,metal,1.);
          vec3 r=handRight*reflect(-v,n);
          #ifdef NATIVE_FAST
          vec3 sky=mix(vec3(.074,.059,.037),vec3(.39,.5,.66),smoothstep(-.21,.65,r.y));
          #else
          vec3 sky=probe(r,rough);
          #endif
          #if defined(ENHANCED) || defined(HIGH_ASSETS)
          // Blue sky on rolled edges and a warm grazing reflection on the
          // milled faces. Keep sight interiors dark even in full sun.
          float open=smoothstep(-.57,.76,n.y);
          float exposure=.65+.43*open;
          vec3 horizon=vec3(.22,.115,.045)*handShade*fifth(sat(dot(r,lightDir)));
          lit+=(sky+horizon)*(.014+.092*edge+metal*(.087+edge*.31))*(1.09-rough)*(.48+.52*handShade);
          lit+=albedo*(.056+.19*open+cloth*.15*edge);
          lit*=exposure*(1.-.74*metal*part.w);
          #else
          lit+=sky*(.021+.095*edge+metal*(.044+edge*.18))*(1.14-rough)*(.41+.59*handShade);
          lit+=albedo*(.12+.29*sat(n.y));
          #endif
          lit*=.87+.13*smoothstep(-.16,.026,wp.y);
          gl_FragColor=vec4(finish(lit),thermal?1.-heat:1.);
        `:`
          vec4 local=texture2D(shadowTex,wp.xz/groundSpan+.5);
          float ao=.63+.37*local.b;
          float rough=.83,metal=0.;
          vec3 glow=vec3(0.);
          ${fixed?`
            vec3 geom=n;
            // Interpolating an ID can switch the plaster/dye formulas
            // between adjacent pixels on the very same triangle.
            float idx=layer;
            ${uniforms.villageTex?`
            if(idx>=18.){
              c*=texture(villageTex,vec3(tile,idx-18.)).rgb;
              rough=.79;
            }else`:''}
            #ifdef HIGH_ASSETS
            if(idx>=7.){
              // The art sheet is top-down in both renderers. Clamp the
              // mip below the point where adjacent motifs could bleed.
              vec2 dx=dFdx(tile),dy=dFdy(tile);
              float lod=clamp(.5*log2(max(1.,1048576.*max(dot(dx,dx),dot(dy,dy)))),0.,5.);
              float size=(tile.y>=.75||(tile.x>=.5&&tile.y>=.5))?.125:.25;
              vec2 cell=floor(tile/size)*size;
              float pad=.5*exp2(ceil(lod))/1024.;
              c*=textureLod(paintTex,clamp(tile,cell+pad,cell+size-pad),lod).rgb;
              if(idx==8.){
                #ifdef AFTER_DARK
                  // Light passes through painted glass, but a thermal
                  // optic sees the cooler pane and its leadwork.
                  gl_FragColor=thermal?vec4(c*vec3(.74,.73,.71),1.):vec4(c*vec3(1.11,1.09,1.06),.25);
                  return;
                #else
                  glow=c*c*1.32;
                #endif
              }
              rough=.66;
            }else
            #endif
            if(idx==-10.){
              // Cardón areoles sit on each raised rib. Filter them out
              // before the rows shrink to a single pixel in the distance.
              float span=max(fwidth(tile.x),fwidth(tile.y));
              vec2 p=fract(tile+.5)-.5;
              float spot=length(p*vec2(1.48,1.));
              float near=1.-smoothstep(.21,.74,span);
              float spine=1.-smoothstep(.07,.15+span*.28,spot);
              c*=1.+near*(texture2D(grainTex,tile*.037).r-.5)*.23;
              c=mix(c,vec3(.95,.81,.47),spine*near*.81);
              rough=.68;
            }else
            #ifdef ENHANCED
            if(idx< -5.5)c=truck(n,rough,metal,glow);
            else
            #endif
            if(idx>-.5){
              vec3 st=vec3(tile,idx);
              vec3 albedo=texture(uPhoto,st).rgb;
              float mean=idx<.5?.337:idx<1.5?.62:idx<2.5?.248:idx<3.5?.42:idx<4.5?.407:idx<5.5?.405:.533;
              float lum=dot(albedo,vec3(.28,.58,.14));
              float amt=idx==3.?.4:.93;
              vec3 dye=mix(vec3(lum),albedo,idx==5.?.41:.39);
              c=clamp(c*mix(vec3(1.),clamp(dye/mean,.17,2.05),amt),.014,.974);
              vec3 pbr=texture(relief,st).rgb;
              float strength=(1.-smoothstep(9.,46.,d))*(detailLevel<.5?.53:.91);
              if(idx==1.&&aridTerrain){
                // Bedding continues across adjacent faces. The broad
                // mineral wash and iron seams stay at world scale even
                // where the rock has been stretched to form a cliff.
                vec2 plane=vec2(wp.x+.63*wp.z,wp.y+.16*wp.z-.08*wp.x);
                float wash=texture(uPhoto,vec3(plane*vec2(.065,.21),1.)).g-.62;
                float bed=wp.y+.074*wp.x-.045*wp.z+.68*wash+.15*(lum-.62);
                float layerTone=sin(bed*3.7+.63*sin(plane.x*.58));
                float seam=1.-smoothstep(.0,.15+fwidth(bed),abs(fract(bed*1.04+.15*layerTone)-.5));
                float face=1.-smoothstep(.6,1.,abs(geom.y));
                c*=1.+wash*.71+face*(layerTone*vec3(.05,.087,.12)-seam*.19);
                ao*=.91+.09*smoothstep(-.5,.55,geom.y);
              }
              #ifdef ENHANCED
              // A second mineral scale breaks up repeated wall courses and
              // stays continuous across the UV seams of adjacent boulders.
              vec2 rock=vec2(wp.x+.57*wp.z,wp.y+wp.z*.64-wp.x*.31);
              vec2 weatherUV=idx==1.?rock*1.23:idx==2.?tile*vec2(1.4,5.7):rock*2.65;
              float mottling=texture(uPhoto,vec3(weatherUV,1.)).g-.62;
              float pit=1.-smoothstep(.49,.95,pbr.b);
              float grain=lum/mean-1.;
              c*=1.+mottling*(idx==1.?.72:.32)+(idx==3.?.1:.17)*grain;
              ao*=1.-pit*.36;
              strength*=1.24;
              if(idx==0.){
                // The bark turns into deep shade inside the lower crown.
                // Prevent the sawn-off top of the stem catching the sun.
                c*=mix(vec3(1.),vec3(.33,.46,.50),smoothstep(1.13,3.57,tile.y));
              }else if(idx==1.){
                // Weathered iron and lichen collect on exposed ledges.
                float ledge=smoothstep(.13,.78,geom.y);
                float stain=smoothstep(.035,.24,mottling-.31*grain)*ledge;
                c*=mix(vec3(.92,.96,1.01),vec3(1.09,1.05,.96),ledge);
                c*=mix(vec3(1.),vec3(.85,.95,.65),stain);
                c+=vec3(.037,.019,.003)*smoothstep(.055,.18,albedo.r-albedo.b);
                ao*=.91+.09*ledge;
              }else if(idx==3.){
                // A cooler undercoat where flaking limewash exposes the wall.
                c=mix(c,c.ggg*vec3(.94,.89,.84),.36*smoothstep(.08,.37,-grain));
              }
              #endif
              n=reliefNormal(n,st.xy,pbr.xy*2.-1.,(idx==4.||idx==1.?1.48:1.07)*strength);
              ao*=.48+.53*pbr.b;
              rough=clamp(pbr.b-.028,.57,.97);
              #ifdef ENHANCED
              // Slate and fired clay catch more of the low sun than plaster.
              rough=clamp(rough+mottling*.31-(idx>4.5?.23:idx==2.?.13:.042),.53,.96);
              #endif
              if(idx==1.||idx==0.)c*=mix(vec3(.70,.735,.70),vec3(1.),local.b);
            }else if(idx< -1.5&&idx> -3.5){
              vec3 r=reflect(-v,n);
              float edge=1.-sat(dot(n,v));
              float f=.13+.42*edge*edge*edge*edge;
              glow=probe(r,.18)*f;
              vec2 border=min(tile,1.-tile);
              #ifdef ENHANCED
              // The reflected sky falls away in the recess behind each
              // sash. Filter against the pane footprint at a distance.
              vec2 pane=abs(tile-vec2(.5,.595));
              vec2 clearance=min(border,pane);
              vec2 reveal=smoothstep(vec2(0.),vec2(.115,.09)+fwidth(tile),clearance);
              glow*=.36+1.16*reveal.x*reveal.y;
              #endif
              if(idx< -2.5){
                // Let the light drop toward each wooden frame. Widen just
                // the penumbra as the frame shrinks below a pixel.
                vec2 rail=abs(tile-vec2(.5,.595))-vec2(.012,.008);
                vec2 open=smoothstep(vec2(0.),vec2(.089,.061)+fwidth(tile),min(border,rail));
                float energy=.084+(.92+.27*tile.y)*open.x*open.y;
                #ifdef ENHANCED
                float center=1.-sat(dot(tile-.5,tile-.5)*2.6);
                energy*=.44+.83*center;
                glow+=vec3(.21,.12,.04)*center*energy;
                // The lantern is a closed cylinder with the light at its
                // centre. Concentrate the glow away from its iron caps.
                vec3 delta=wp-lantern;
                if(dot(delta,delta)<.05){
                  float core=1.-smoothstep(.0,.14,abs(delta.y+.011));
                  energy=.24+.94*core;
                  glow+=vec3(.68,.62,.46)*core;
                }
                #endif
                #ifdef AFTER_DARK
                if(thermal&&idx==-3.25){
                  // A long-wave sensor sees the surface of the window.
                  gl_FragColor=vec4(tint*vec3(.74,.73,.71),1.);
                  return;
                }
                if(!thermal){
                  // Mark lit glass for the resolve. Thermal uses alpha for heat.
                  gl_FragColor=vec4(tint*vec3(1.11,1.09,1.06)*(.87+.15*energy),.25);
                  return;
                }
                #endif
                glow+=vec3(1.95,1.14,.48)*tint*energy;
              }else{
                // A dark recess and soft skylight through the upper pane.
                float inset=smoothstep(0.,.086,min(border.x,border.y));
                float sky=smoothstep(.04,.94,tile.y+tile.x*.16);
                glow=(glow+vec3(.006,.016,.029)*sky)*(.27+.92*inset);
              }
              c=vec3(.096,.146,.156);metal=.12;rough=.24;
            }else if(idx< -3.5){
              rough=.47;metal=.6;
              #ifdef ENHANCED
              // Brass handles and ironwork reflect a broad horizon band.
              float horizon=1.-sat(abs(reflect(-v,n).y-.12)*1.65);
              float brass=sat((c.r-c.b)*3.);
              glow=mix(vec3(.049,.059,.067),vec3(.32,.18,.06),brass)*cube(horizon);
              #endif
            }
            // Compare the atlas using the original receiver bias, and only
            // when the final (normal-mapped) surface can see the sun.
            float vis=dot(n,lightDir)>0.?sunlight(wp,geom):0.;
          `:`

            // Patches, camouflage and portrait have separate mip chains.
            // Fine grain is in bind space, so folds carry it with the cloth.
            float vis=sunlight(wp,n)*castLight(wp,n);
            bool skin=fabric==3.||fabric<-1.5;
            float rim=cube(1.-sat(dot(n,v)));
            float nearDetail=1.-smoothstep(3.,13.,d);
            vec2 st=vec2(cloth.x+.69*cloth.z,cloth.y-.55*cloth.z);
            vec3 fiber=texture2D(grainTex,st*2.62).rgb-.5;
            #ifdef NATIVE_FAST
            vec3 wash=vec3(0.);
            #else
            vec3 wash=texture2D(grainTex,st*.22).rgb-.5;
            #endif
            vec3 surfaceColor=fabric<-.5?vec3(1.):texture(fieldAtlas,vec3(clothMap.xy,fabric)).rgb;
            c=tint*surfaceColor;
            rough=clothMap.z;metal=clothMap.w;
            ao=mix(.82,1.,ao);
            float clothWeight=smoothstep(.60,.91,rough);
            float detail=nearDetail*(skin?.27:.38+.62*clothWeight);
            c*=1.+detail*(fiber.y*.20+wash.x*.17);
            n=normalize(n+(.032+.118*clothWeight)*fiber*detail);
            if(fabric<-2.5){
              vis*=.36;
              ao*=.7;
            }else if(skin){
              // Warm diffuse scatter in shadow, kept off the eye glints.
              glow+=linearize(c)*vec3(.20,.093,.056)*(.64+.36*rim);
              vis*=.55;
            }else{
              #ifdef ENHANCED
              // Keep the sunrise rim on cloth, away from faces and metal.
              float up=sat(n.y*.68+.52);
              float back=sat(dot(v,-lightDir));
              glow+=rim*clothWeight*(vec3(.026,.04,.067)*up+vec3(.31,.142,.045)*back*vis);
              ao*=.79+.23*up;
              c*=1.+fiber.z*.14*detail;
              #else
              float sheen=(.036+.162*max(.0,dot(v,-lightDir)))*vis+.020;
              glow+=vec3(1.,.9,.78)*rim*sheen*clothWeight*(.18+dot(c,vec3(.36)));
              #endif
              vis*=mix(.84,.62,clothWeight);
              if(rough<.56){
                vec3 r=reflect(-v,n);
                glow+=probe(r,rough)*(.022+.1*metal+rim*.24)*(1.-rough)*(.46+.54*vis);
              }
            }
          `}
          vec3 radiance=shade(linearize(c),n,v,lightDir,vis,ao,rough,metal,${moving?'skin?.13:1.':'1.'})+glow;
          vec3 toLamp=lantern-wp;
          float fall=dot(toLamp,toLamp);
          if(fall<6.25){
            float soft=max(dot(normalize(toLamp),n),0.)+.12;
            radiance+=c*c*vec3(1.24,.47,.139)*soft*(1.-fall*.16)/(.25+fall);
          }
          // Store inverse heat alongside the visible surface. Ordinary
          // transparent coverage then attenuates it at leaves and glass.
          gl_FragColor=vec4(aerial(finish(radiance),d,v),${moving?'thermal?1.-heat*(1.-clamp((d-2.)*.87,0.,158.)/512.):1.':'1.'});
        `}
      }`
  })
  if(moving||gun){
    mat.defaultAttributeValues.grain=[0,0,-1]
    mat.defaultAttributeValues.bodyHeat=[0]
  }
  if(moving)mat.defaultAttributeValues.kit=[0,0,.55,8/255]
  mat.name='First light · '+variant
  return mat
}
