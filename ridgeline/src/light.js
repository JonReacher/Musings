// Fixed exposure at sunrise. Albedo maps are stored in sRGB. Light, bounce,
// rough reflections and occlusion are accumulated in linear space.
import * as T from 'three'

export const atmosphere=`
  uniform vec3 lightDir;
  float sat(float x){return clamp(x,0.,1.);}
  // rgb is the light scattered into a ray and w is transmittance. For
  // foliage this can be interpolated across the card, before its alpha test.
  vec4 haze(float y,float d,float forward){
    float f2=forward*forward;
    float warm=f2*f2*f2*forward;
    float f8=warm*forward,f24=f8*f8*f8;
    float a=1.-exp(-max(0.,d-2.)*(.0038+.0023*warm));
    float ground=sat((15.-y)*.072);
    float valley=ground*smoothstep(12.,98.,d);
    vec3 sky=mix(vec3(.46,.576,.72),vec3(1.,.73,.494),warm*.72);
    float scatter=min(.86,a*(.72+.16*ground)+valley*.087);
    // A tight forward lobe catches backlit silhouettes through the mist.
    float glare=f24*f24*(.23*f24+.77*smoothstep(2.,72.,d));
    return vec4(sky*scatter+vec3(.205,.097,.026)*glare,1.-scatter);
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
    return mix(vec3(.184,.131,.093),vec3(.39,.55,.81),h)
      +vec3(.054,.047,.046)*(1.-abs(n.y));
  }
  const vec3 sunColor=vec3(3.92,2.34,1.13);
  vec3 shade(vec3 albedo,vec3 n,vec3 v,vec3 sun,float visible,float ao,float rough,float metal){
    float nl=max(0.,dot(n,sun)),nv=clamp(dot(n,v),.015,1.);
    vec3 f0=mix(vec3(.037),max(albedo,vec3(.088)),metal);
    vec3 rim=f0+(max(vec3(1.-rough),f0)-f0)*fifth(1.-nv);
    vec3 diffuse=(albedo+rim*(1.-rough*.87))*skyIrradiance(n)*ao;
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
  const gun=variant==='gun',moving=variant==='mobile',fixed=variant==='static'
  const mat=new T.ShaderMaterial({
    // These are closed meshes, including the inner wall of the sight.
    uniforms,side:T.FrontSide,
    vertexShader:`
      attribute vec3 color;
      ${moving?'attribute vec3 bindPoint;varying vec3 cloth;':''}
      ${gun?'attribute vec2 surface;varying vec2 alloy;':''}
      ${fixed?'attribute vec3 grain;varying vec2 tile;flat out float layer;':''}
      varying vec3 tint;
      varying vec3 wp;
      varying vec3 normalW;
      void main(){
        wp=(modelMatrix*vec4(position,1.)).xyz;
        normalW=normalize(mat3(modelMatrix)*normal);
        tint=color;
        ${moving?'cloth=bindPoint;':''}
        ${gun?'alloy=surface;':''}
        ${fixed?'tile=grain.xy;layer=grain.z;':''}
        gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
      }`,
    fragmentShader:lighting+`
      varying vec3 tint;
      ${moving?'varying vec3 cloth;':''}
      ${gun?'varying vec2 alloy;uniform vec3 handSun;uniform float handShade;uniform mat3 handRight;':''}
      ${fixed?'varying vec2 tile;flat in float layer;':''}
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
          vec2 st=vec2(wp.z+.83*wp.x,wp.y+.47*wp.x);
          vec3 wear=texture2D(grainTex,st*2.75).rgb-.5;
          #ifdef NATIVE_FAST
          float grain=wear.x*.105;
          #else
          vec3 wide=texture2D(grainTex,st*.31).rgb-.5;
          float grain=wear.x*.105+wide.y*.094;
          #endif
          c*=1.+grain;
          n=normalize(n+wear*(.026+.037*(1.-metal)));
          vec3 sun=handSun;
          // The hands are rendered against a different FOV but reflect the world.
          float edge=cube(1.-sat(dot(n,v)));
          vec3 albedo=linearize(c);
          vec3 lit=shade(albedo,n,v,sun,handShade,.99,rough,metal);
          vec3 r=handRight*reflect(-v,n);
          #ifdef NATIVE_FAST
          vec3 sky=mix(vec3(.074,.059,.037),vec3(.39,.5,.66),smoothstep(-.21,.65,r.y));
          #else
          vec3 sky=probe(r,rough);
          #endif
          lit+=sky*(.021+.095*edge+metal*(.044+edge*.18))*(1.14-rough)*(.41+.59*handShade);
          lit+=albedo*(.12+.29*sat(n.y));
          lit*=.87+.13*smoothstep(-.16,.026,wp.y);
          gl_FragColor=vec4(finish(lit),1.);
        `:`
          vec4 local=texture2D(shadowTex,wp.xz/196.+.5);
          float ao=.63+.37*local.b;
          float rough=.83,metal=0.;
          vec3 glow=vec3(0.);
          ${fixed?`
            vec3 geom=n;
            // Interpolating an ID can switch the plaster/dye formulas
            // between adjacent pixels on the very same triangle.
            float idx=layer;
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
              n=reliefNormal(n,st.xy,pbr.xy*2.-1.,(idx==4.||idx==1.?1.48:1.07)*strength);
              ao*=.48+.53*pbr.b;
              rough=clamp(pbr.b-.028,.57,.97);
              if(idx==1.||idx==0.)c*=mix(vec3(.70,.735,.70),vec3(1.),local.b);
            }else if(idx< -1.5&&idx> -3.5){
              vec3 r=reflect(-v,n);
              float edge=1.-sat(dot(n,v));
              float f=.13+.42*edge*edge*edge*edge;
              glow=probe(r,.18)*f;
              vec2 border=min(tile,1.-tile);
              if(idx< -2.5){
                // Let the light drop toward each wooden frame. Widen just
                // the penumbra as the frame shrinks below a pixel.
                vec2 rail=abs(tile-vec2(.5,.595))-vec2(.012,.008);
                vec2 open=smoothstep(vec2(0.),vec2(.089,.061)+fwidth(tile),min(border,rail));
                float energy=.084+(.92+.27*tile.y)*open.x*open.y;
                glow+=vec3(1.95,1.14,.48)*tint*energy;
              }else{
                // A dark recess and soft skylight through the upper pane.
                float inset=smoothstep(0.,.086,min(border.x,border.y));
                float sky=smoothstep(.04,.94,tile.y+tile.x*.16);
                glow=(glow+vec3(.006,.016,.029)*sky)*(.27+.92*inset);
              }
              c=vec3(.096,.146,.156);metal=.12;rough=.24;
            }else if(idx< -3.5){rough=.47;metal=.6;}
            // Compare the atlas using the original receiver bias, and only
            // when the final (normal-mapped) surface can see the sun.
            float vis=dot(n,lightDir)>0.?sunlight(wp,geom):0.;
          `:`
            // Small warm edge transmission on fabric, with cool fill on shaded troops.
            float vis=sunlight(wp,n);
            float rim=cube(1.-sat(dot(n,v)));
            glow=vec3(.18,.098,.034)*rim*vis*max(.0,dot(v,-lightDir));
            rough=.8;ao=mix(.88,1.,ao);c=tint*1.04;
            // Bind-space yarn and dye keep the fabric grain attached to the rig.
            vec2 tex=vec2(cloth.x+.69*cloth.z,cloth.y-.55*cloth.z);
            vec3 fiber=texture2D(grainTex,tex*1.29).rgb-.5;
            #ifdef NATIVE_FAST
            c*=1.+fiber.y*.22;
            #else
            vec3 dye=texture2D(grainTex,tex*.32).rgb-.5;
            c*=1.+fiber.y*.22+dye.x*.19;
            #endif
            n=normalize(n+.081*fiber);
          `}
          vec3 radiance=shade(linearize(c),n,v,lightDir,vis,ao,rough,metal)+glow;
          vec3 toLamp=lantern-wp;
          float fall=dot(toLamp,toLamp);
          if(fall<6.25){
            float soft=max(dot(normalize(toLamp),n),0.)+.12;
            radiance+=c*c*vec3(1.24,.47,.139)*soft*(1.-fall*.16)/(.25+fall);
          }
          gl_FragColor=vec4(aerial(finish(radiance),d,v),1.);
        `}
      }`
  })
  mat.name='First light · '+variant
  return mat
}
