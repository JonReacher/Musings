// Fixed exposure at sunrise. Albedo maps are stored in sRGB. Light, bounce,
// rough reflections and occlusion are accumulated in linear space.
import * as T from 'three'

export const atmosphere=`
  uniform vec3 lightDir;
  float sat(float x){return clamp(x,0.,1.);}
  vec3 linearize(vec3 c){
    return mix(c/12.92,pow(max((c+.055)/1.055,vec3(.0)),vec3(2.4)),step(.04045,c));
  }
  vec3 finish(vec3 v){
    // Gentle highlight shoulder, with a readable floor in deep shade.
    v=max(v,vec3(0.));
    v=v*(1.38+.14*v)/(1.+1.26*v);
    v=mix(v*12.92,1.055*pow(v,vec3(1./2.4))-.055,step(.0031308,v));
    return clamp(v,0.,1.);
  }
  vec3 haze(vec3 rgb,vec3 wp){
    vec3 ray=wp-cameraPosition;
    float d=max(.01,length(ray));
    float forward=max(dot(ray/d,lightDir),0.);
    float warm=pow(forward,7.);
    float a=1.-exp(-max(0.,d-2.)*(.004+.0021*warm));
    float ground=sat((15.-wp.y)*.072);
    float valley=ground*smoothstep(12.,98.,d);
    vec3 sky=mix(vec3(.48,.58,.69),vec3(.941,.72,.53),warm*.76);
    vec3 c=mix(rgb,sky,min(.86,a*(.72+.16*ground)+valley*.067));
    c+=vec3(.153,.077,.027)*pow(forward,55.)*smoothstep(2.,72.,d);
    return c;
  }
`
export const lighting=atmosphere+`
  uniform highp sampler2DShadow sunDepth;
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
  float sunlight(vec3 p,vec3 n){
    vec4 P=sunMatrix*vec4(p+n*shadowStep.x*186.,1.);
    vec3 uv=P.xyz*.5+.5;
    uv.z-=shadowStep.x*.84;
    if(any(lessThan(uv.xy,vec2(.001)))||any(greaterThan(uv.xy,vec2(.999))))return 1.;
    float s=texture(sunDepth,uv);
    if(detailLevel<.5)return s;
    vec2 d=shadowStep*.84;
    s+=texture(sunDepth,uv+vec3(d.x,d.y*.32,0.));
    s+=texture(sunDepth,uv-vec3(d.x,d.y*.32,0.));
    s+=texture(sunDepth,uv+vec3(-d.x*.36,d.y,0.));
    s+=texture(sunDepth,uv-vec3(-d.x*.36,d.y,0.));
    return s*.2;
  }
  vec3 probe(vec3 r,float roughness){
    // A blurred panorama supplies the mountains and cloud line reflected in
    // the windows, with a diffuse lower hemisphere for the ground.
    float u=1.-abs(fract(atan(r.x,-r.z)*.159154943+.24)*2.-1.);
    float v=asin(clamp(r.y,-1.,1.))*.97+.114;
    vec3 env=textureLod(panorama,vec2(u,clamp(v,.01,.95)),1.+5.5*roughness).rgb;
    return mix(vec3(.074,.059,.037),linearize(env),smoothstep(-.21,.11,r.y));
  }
  vec3 skyIrradiance(vec3 n){
    float h=n.y*.5+.5;
    // Upper sky, horizon and ground bounce. Preserve cool penumbras.
    return mix(vec3(.235,.152,.092),vec3(.32,.495,.76),h)
      +vec3(.042,.053,.06)*(1.-abs(n.y));
  }
  const vec3 sunColor=vec3(3.92,2.34,1.13);
  vec3 shade(vec3 base,vec3 n,vec3 v,vec3 sun,float visible,float ao,float rough,float metal){
    float nl=max(0.,dot(n,sun)),nv=clamp(dot(n,v),.015,1.);
    vec3 halfv=normalize(v+sun);
    float nh=max(0.,dot(n,halfv)),vh=sat(dot(v,halfv));
    vec3 albedo=linearize(base);
    vec3 f0=mix(vec3(.037),max(albedo,vec3(.088)),metal);
    float r=rough*rough,rr=r*r;
    float d=nh*nh*(rr-1.)+1.;
    float ggx=rr/(3.14159*d*d+.00006);
    float k=(rough+1.)*(rough+1.)*.125;
    float gg=.25/(mix(nl,1.,k)*mix(nv,1.,k));
    vec3 fresnel=f0+(1.-f0)*pow(1.-vh,5.);
    vec3 specular=fresnel*(ggx*gg);
    vec3 bounce=skyIrradiance(n);
    vec3 color=albedo*(bounce*ao+(1.-metal*.78)*nl*sunColor*visible);
    color+=min(vec3(3.8),specular)*nl*visible*sunColor;
    vec3 rim=f0+(max(vec3(1.-rough),f0)-f0)*pow(1.-nv,5.);
    color+=rim*bounce*(1.-rough*.87)*ao;
    return color;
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
  const gun=variant==='gun',moving=variant==='mobile',fixed=variant==='static'
  const mat=new T.ShaderMaterial({
    uniforms,side:fixed?T.FrontSide:T.DoubleSide,
    vertexShader:`
      attribute vec3 color;
      ${moving?'attribute vec3 bindPoint;varying vec3 cloth;':''}
      ${gun?'attribute vec2 surface;varying vec2 alloy;':''}
      ${fixed?'attribute vec3 grain;varying vec3 tile;':''}
      varying vec3 tint;
      varying vec3 wp;
      varying vec3 normalW;
      void main(){
        wp=(modelMatrix*vec4(position,1.)).xyz;
        normalW=normalize(mat3(modelMatrix)*normal);
        tint=color;
        ${moving?'cloth=bindPoint;':''}
        ${gun?'alloy=surface;':''}
        ${fixed?'tile=grain;':''}
        gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
      }`,
    fragmentShader:lighting+`
      varying vec3 tint;
      ${moving?'varying vec3 cloth;':''}
      ${gun?'varying vec2 alloy;uniform vec3 handSun;uniform float handShade;uniform mat3 handRight;':''}
      ${fixed?'varying vec3 tile;':''}
      void main(){
        vec3 n=normalize(normalW),v=normalize(cameraPosition-wp);
        float d=length(cameraPosition-wp);
        vec3 c=tint;
        ${gun?`
          float metal=alloy.y,rough=clamp(alloy.x,.15,.98);
          vec2 st=vec2(wp.z+.83*wp.x,wp.y+.47*wp.x);
          vec3 wear=texture2D(grainTex,st*2.75).rgb-.5;
          vec3 wide=texture2D(grainTex,st*.31).rgb-.5;
          float grain=wear.x*.13+wide.y*.083;
          c*=1.+grain;
          n=normalize(n+wear*(.026+.037*(1.-metal)));
          vec3 sun=normalize(handSun);
          // The hands are rendered against a different FOV but reflect the world.
          vec3 r=handRight*reflect(-v,n);
          float edge=pow(1.-sat(dot(n,v)),3.);
          vec3 lit=shade(c,n,v,sun,handShade,.99,rough,metal);
          vec3 sky=probe(r,rough);
          lit+=sky*(.019+.085*edge+metal*(.048+edge*.16))*(1.14-rough)*(.41+.59*handShade);
          lit+=linearize(c)*(.16+.33*sat(n.y));
          lit*=.87+.13*smoothstep(-.16,.026,wp.y);
          gl_FragColor=vec4(finish(lit),1.);
        `:`
          float vis=sunlight(wp,n);
          vec4 local=texture2D(shadowTex,wp.xz/196.+.5);
          float ao=.63+.37*local.b;
          float rough=.83,metal=0.;
          vec3 glow=vec3(0.);
          ${fixed?`
            float idx=tile.z;
            if(idx>-.5){
              vec3 st=vec3(tile.xy,idx);
              vec3 albedo=texture(uPhoto,st).rgb;
              float mean=idx<.5?.337:idx<1.5?.62:idx<2.5?.248:idx<3.5?.42:idx<4.5?.407:idx<5.5?.405:.533;
              float lum=dot(albedo,vec3(.28,.58,.14));
              float amt=idx==3.?.4:.93;
              vec3 dye=mix(vec3(lum),albedo,idx==5.?.41:.39);
              c=clamp(c*mix(vec3(1.),clamp(dye/mean,.17,2.05),amt),.014,.974);
              vec3 pbr=texture(relief,st).rgb;
              float strength=(1.-smoothstep(12.,62.,d))*(detailLevel<.5?.58:1.);
              n=reliefNormal(n,st.xy,pbr.xy*2.-1.,(idx==4.||idx==1.?1.48:1.07)*strength);
              ao*=.48+.53*pbr.b;
              rough=clamp(pbr.b-.028,.57,.97);
              if(idx==1.||idx==0.)c*=mix(vec3(.67,.76,.67),vec3(1.),local.b);
            }else if(idx< -1.5&&idx> -3.5){
              vec3 r=reflect(-v,n);
              float f=.073+.38*pow(1.-sat(dot(n,v)),4.);
              glow=probe(r,.18)*f;
              if(idx< -2.5){
                glow+=vec3(1.04,.433,.103)*(.82+.18*sin(8.41*floor(wp.x)+.91*floor(wp.z)));
              }
              c=vec3(.096,.146,.156);metal=.12;rough=.24;
            }else if(idx< -3.5){rough=.47;metal=.6;}
          `:`
            // Small warm edge transmission on fabric, with cool fill on shaded troops.
            float rim=pow(1.-sat(dot(n,v)),3.);
            glow=vec3(.115,.065,.024)*rim*vis*max(.0,dot(v,-lightDir));
            rough=.8;ao=mix(.88,1.,ao);c=tint*1.04;
            // Bind-space yarn and dye keep the fabric grain attached to the rig.
            vec2 tex=vec2(cloth.x+.69*cloth.z,cloth.y-.55*cloth.z);
            vec3 fiber=texture2D(grainTex,tex*1.29).rgb-.5;
            vec3 dye=texture2D(grainTex,tex*.32).rgb-.5;
            c*=1.+fiber.y*.32+dye.x*.21;
            n=normalize(n+.102*fiber);
          `}
          vec3 radiance=shade(c,n,v,lightDir,vis,ao,rough,metal)+glow;
          vec3 toLamp=lantern-wp;
          float fall=dot(toLamp,toLamp);
          if(fall<6.25){
            float soft=max(dot(normalize(toLamp),n),0.)+.12;
            radiance+=c*c*vec3(1.24,.47,.139)*soft*(1.-fall*.16)/(.25+fall);
          }
          gl_FragColor=vec4(haze(finish(radiance),wp),1.);
        `}
      }`
  })
  mat.name='First light · '+variant
  return mat
}
