import { sun, light } from './math.js'
export function setupGPU({ off, stage, view, art, meshes }) {
  const g = off.getContext('webgl2', {
    alpha: false,
    antialias: true,
    preserveDrawingBuffer: true,
    failIfMajorPerformanceCaveat: false,
  })
  if (!g) return null
  const dbg = g.getExtension('WEBGL_debug_renderer_info')
  if (dbg && /swiftshader|llvmpipe|software/i.test(g.getParameter(dbg.UNMASKED_RENDERER_WEBGL))) return null
  const W = off.width,
    H = off.height
  function program(v, f) {
    let a = g.createProgram()
    for (let [src, k] of [
      [v, g.VERTEX_SHADER],
      [f, g.FRAGMENT_SHADER],
    ]) {
      let s = g.createShader(k)
      g.shaderSource(
        s,
        '#version 300 es' +
          String.fromCharCode(10) +
          'precision highp float;precision highp int;precision highp sampler2DShadow;' +
          String.fromCharCode(10) +
          src,
      )
      g.compileShader(s)
      if (!g.getShaderParameter(s, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(s))
      g.attachShader(a, s)
    }
    g.linkProgram(a)
    if (!g.getProgramParameter(a, g.LINK_STATUS)) throw Error(g.getProgramInfoLog(a))
    const U = {}
    for (let i = 0; i < g.getProgramParameter(a, g.ACTIVE_UNIFORMS); i++) {
      let n = g.getActiveUniform(a, i).name
      U[n.split('[')[0]] = g.getUniformLocation(a, n)
    }
    return { a, U }
  }
  const base = program(
    `layout(location=0) in vec3 vertex;
 uniform mat4 light,model;
 void main(){gl_Position=light*model*vec4(vertex,1.);}`,
    `void main(){}`,
  )
  const main = program(
    `layout(location=0) in vec3 vertex;
 layout(location=1) in vec3 norm;
 layout(location=2) in vec2 uv;
 layout(location=3) in vec4 attr;
 out vec3 pos,nor,loc;
 out vec2 tex;
 out vec4 shade;
 out vec3 base;
 flat out int kind;
 uniform vec4 info;
 uniform mat4 model,proj,light;
 void main(){
 pos=(model*vec4(vertex,1.)).xyz;loc=vertex;
 mat3 nm=mat3(model);
 nor=nm*(norm/vec3(dot(nm[0],nm[0]),dot(nm[1],nm[1]),dot(nm[2],nm[2])));
 tex=uv;shade=light*vec4(pos,1.);
 base=attr.rgb;kind=int(attr.a+.5);
 if(info.x>.5&&base.g>base.r*1.5)base=vec3(.72,.118,.065);
 if(info.y>.5){
  if(kind==11)kind=5;
  if(kind==4){kind=5;base=info.z>.5?vec3(.215,.163,.121):info.x>.5?vec3(.49,.102,.052):vec3(.11,.345,.19);}
  if(info.z>.5&&(kind==1||kind==2)){kind=6;base=vec3(.23,.128,.065);}
 }
 if(info.w>.5&&kind==3&&info.x>.5){kind=1;base=vec3(.68,.67,.61);}
 gl_Position=proj*vec4(pos,1.);
 }`,
    `in vec3 pos,nor,loc;
in vec2 tex;
in vec4 shade;
out vec4 frag;
uniform sampler2DShadow sm;
uniform sampler2D grain;
uniform vec3 sun,eye;
in vec3 base;
flat in int kind;
uniform vec2 feet[4];
float noise(vec2 p){return texture(grain,p/512.).r;}
float sat(float v){return clamp(v,0.,1.);}
vec3 env(vec3 r,float rough){
 float sky=smoothstep(-.05-rough,.28+rough,r.z);
 vec3 ground=mix(vec3(.43,.33,.23),vec3(.09,.065,.052),smoothstep(-.92,-.01,r.z));
 vec3 color=mix(ground,mix(vec3(1.16,1.16,1.12),vec3(.25,.35,.48),sat(r.z)),sky);
 float a=atan(r.x,r.y);float b=sin(a*6.+r.z)+.4*sin(a*23.+.5)+.6*sin(a*3.);
 color*=1.-.75*smoothstep(.28+rough,.0,abs(r.z-.19))*smoothstep(.3,1.3,b);
 color+=vec3(.95,.76,.45)*(pow(sat(dot(r,sun)),20.)*1.7+pow(sat(dot(r,sun)),110.)*2.);
 return color;
}
void main(){
 vec3 view=normalize(eye-pos);vec3 n=normalize(nor);if(dot(n,view)<0.)n=-n;
 vec3 al=base;
 vec2 st=loc.xz+loc.y*vec2(1.7,.35);
 float dirt=noise(st*36.),grain1=noise(st*340.),small=noise(st*1400.);
 float rough=.1,metal=0.,gloss=.11,ao=1.;
 float h=length(pos-eye);
 if(kind==1||kind==2||kind==3||kind==10){
  metal=1.;rough=kind==2?.21:.09;
  if(kind==10)rough=.025;
  vec2 p=vec2(loc.x*1.2+loc.y,loc.z);
  float streak=noise(p*vec2(29.,1650.));
  float scuff=.55*grain1+.45*dirt;
  al*=.75+.26*scuff+.16*streak+.08*small;
  if(kind!=10)n=normalize(n+(vec3(grain1,dirt,streak)-.5)*.046);
  gloss=.95;
 }else if(kind==4){
  vec2 q=tex*vec2(80.,130.);
  q.x+=mod(floor(q.y),2.)*.5;
  vec2 a=fract(q)-.5;
  float ring=length(a*vec2(1.,.91));float wire=1.-smoothstep(.08,.17,abs(ring-.344));
  float smoothness=sat(length(fwidth(q))*.32);
  float lightRing=wire*(.55+.6*sat(a.y*2.-a.x));
  al*=mix(.25+1.2*lightRing,.78,smoothness)*(.85+.3*grain1);
  n=normalize(n+vec3(a.x,-a.x*.4,a.y)*1.3*wire*(1.-smoothness));
  rough=.25;metal=.62;gloss=.25;
 }else if(kind==5||kind==6||kind==11){
  if(kind==11){
   float v=abs(loc.y),w=loc.z;
   if(abs(loc.x)>.078){
    if(base.g>base.r){
     if(v<.14&&min(abs(w-.241+.59*v),abs(w-.342+.59*v))<.024)al=vec3(.91,.798,.572);
    }else if((v<.028&&w>.135&&w<.405)||(v<.137&&abs(w-.295)<.026))al=vec3(.91,.798,.572);
   }
  }
  al*=.75+.25*dirt+.19*grain1+.04*small;gloss=.055;
  if(kind==5)al*=.75+.25*smoothstep(-.1,.05,loc.z);
  if(kind==6)al*=.86+.26*noise(st*vec2(380.,7.));
 }else if(kind==7){
  vec2 fl=pos.xy;
  al*=.61+.46*noise(fl*5.)+.23*noise(fl*30.)+.25*noise(fl*110.)+.15*noise(fl*380.);
  for(int j=0;j<4;j++)ao*=.46+.54*smoothstep(.01,.32,length((fl-feet[j])*vec2(.8,1.2)));
  ao*=.71+.29*smoothstep(0.,1.4,abs(pos.y));gloss=.01;
 }else if(kind==8){
  al*=.70+.42*noise(vec2(loc.y*350.,loc.z*6.))+.16*grain1;
  if(noise(st*vec2(350.,150.))>.947)al=vec3(.57,.41,.26);
  gloss=.09;
 }else if(kind==9){
  al*=.8+.38*dirt;gloss=.015;
 }
 float vis=1.;
 vec3 s=shade.xyz*.5+.5;float l=dot(n,sun);
 if(max(abs(s.x-.5),abs(s.y-.5))<.496&&s.z<1.){
   s.z-=.00072+.00071*(1.-max(l,0.));
   vis=0.;
   for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)vis+=texture(sm,s+vec3(i,j,0)*.00064)/9.;
 }
 float diff=sat(l),fres=pow(1.-sat(dot(n,view)),4.);
 vec3 key=vec3(1.03,.86,.64);vec3 ref=reflect(-view,n);
 vec3 bounce=mix(vec3(.38,.29,.21),vec3(.54,.66,.83),sat(n.z*.6+.5));
 vec3 lit=al*(bounce+.1+key*diff*vis*.84+.17*sat(dot(n,normalize(vec3(1.,-1.,.3)))));
 lit+=gloss*key*(.14*fres+.65*vis*pow(sat(dot(ref,sun)),30.));
 vec3 steel=al*(.105+bounce*.32+env(ref,rough)*.99)+fres*vec3(.52,.49,.45);
 steel+=key*pow(sat(dot(ref,sun)),200.)*vis;
 vec3 c=mix(lit,steel,metal)*ao;
 if(kind!=7&&pos.y<1.5){
  c*=.9+.12*smoothstep(.2,1.65,pos.z);
  c+=vec3(1.,.77,.46)*sat(dot(n,sun))*.15*vis;
  c+=vec3(.41,.30,.17)*pow(1.-abs(dot(view,n)),3.4)*sat(dot(n,sun))*vis;
 }
 c*=.9+.1*smoothstep(0.,1.,pos.z);
 c=mix(c,vec3(.86,.79,.67),1.-exp(-.021*max(pos.y-.8,0.)));
 frag=vec4(c*vec3(1.065,1.082,1.081)+vec3(-.01,.002,.027),1.);
}
`,
  )
  const back = program(
    `out vec2 uv;
 void main(){uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(uv*2.-1.,0.,1.);}`,
    `in vec2 uv;
 uniform vec3 eye,pt;
 uniform vec4 framing;
 uniform vec2 feet[4];
 uniform mat4 light;
 uniform sampler2D field;
 uniform sampler2DShadow sm;
 out vec4 frag;
 void main(){
 vec2 tuv=(uv-.5)*framing.x+.5+framing.yz;
 vec3 col=texture(field,clamp(tuv,.001,.999)).rgb;
 if(uv.y<.47){
  vec3 forward=normalize(pt-eye);
  vec3 right=normalize(cross(forward,vec3(0.,0.,1.)));
  vec3 ray=pt-eye+framing.w*((uv.x-.5)*right+(.5625*uv.y-.28125)*cross(right,forward));
  vec3 p=eye-ray*(eye.z/min(-.001,ray.z));
  vec3 s=(light*vec4(p,1.)).xyz*.5+.5;
  float vis=0.;
  if(all(lessThan(abs(s.xy-.5),vec2(.497)))&&s.z<1.){
   for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)vis+=(1.-texture(sm,s+vec3(i,j,0)*.00165))/9.;
  }
  col*=mix(vec3(1.),vec3(.54,.59,.66),vis);
  for(int j=0;j<4;j++)col*=.40+.60*smoothstep(.045,.34,length((p.xy-feet[j])*vec2(.7,1.1)));
 }
 frag=vec4(col,1.);
 }`,
  )
  const mat = (u, m) =>
    g.uniformMatrix4fv(u, false, [
      m[0],
      m[4],
      m[8],
      m[12],
      m[1],
      m[5],
      m[9],
      m[13],
      m[2],
      m[6],
      m[10],
      m[14],
      m[3],
      m[7],
      m[11],
      m[15],
    ])
  for (const mesh of Object.values(meshes)) {
    mesh.arr = g.createVertexArray()
    g.bindVertexArray(mesh.arr)
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer())
    g.bufferData(g.ARRAY_BUFFER, mesh.v, g.STATIC_DRAW)
    g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, g.createBuffer())
    g.bufferData(g.ELEMENT_ARRAY_BUFFER, mesh.ix, g.STATIC_DRAW)
    ;[3, 3, 2, 4].forEach((n, i) => {
      g.enableVertexAttribArray(i)
      g.vertexAttribPointer(i, n, g.FLOAT, false, 48, [0, 12, 24, 32][i])
    })
  }
  g.bindVertexArray(null)
  const T = g.TEXTURE_2D
  function texture(unit, repeat = false) {
    g.activeTexture(g.TEXTURE0 + unit)
    const t = g.createTexture()
    g.bindTexture(T, t)
    for (const k of [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T])
      g.texParameteri(T, k, repeat ? g.REPEAT : g.CLAMP_TO_EDGE)
    for (const k of [g.TEXTURE_MIN_FILTER, g.TEXTURE_MAG_FILTER]) g.texParameteri(T, k, g.LINEAR)
    return t
  }
  const res = 768,
    map = texture(0)
  g.texImage2D(T, 0, g.DEPTH_COMPONENT24, res, res, 0, g.DEPTH_COMPONENT, g.UNSIGNED_INT, null)
  g.texParameteri(T, g.TEXTURE_COMPARE_MODE, g.COMPARE_REF_TO_TEXTURE)
  g.texParameteri(T, g.TEXTURE_COMPARE_FUNC, g.LEQUAL)
  const fb = g.createFramebuffer()
  g.bindFramebuffer(g.FRAMEBUFFER, fb)
  g.framebufferTexture2D(g.FRAMEBUFFER, g.DEPTH_ATTACHMENT, T, map, 0)
  g.drawBuffers([g.NONE])
  g.readBuffer(g.NONE)
  if (g.checkFramebufferStatus(g.FRAMEBUFFER) !== g.FRAMEBUFFER_COMPLETE) return null
  texture(1, true)
  g.texImage2D(
    T,
    0,
    g.R8,
    512,
    512,
    0,
    g.RED,
    g.UNSIGNED_BYTE,
    Uint8Array.from({ length: 512 * 512 }, () => Math.random() * 256),
  )
  g.generateMipmap(T)
  g.texParameteri(T, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR)
  g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, true)
  art.forEach((im, i) => {
    if (!im) return
    texture(2 + i)
    g.texImage2D(T, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, im)
  })
  const use = (o) => {
    g.useProgram(o.a)
    mat(o.U.light, light)
    return o.U
  }
  let u = use(main)
  g.uniform1i(u.sm, 0)
  g.uniform1i(u.grain, 1)
  g.uniform3fv(u.sun, sun)
  u = use(back)
  g.uniform1i(u.sm, 0)
  return (f) => {
    if (g.isContextLost()) return false
    function figures(u) {
      for (const item of f.items) {
        mat(u.model, item.m)
        if (u.info) g.uniform4fv(u.info, item.info)
        const mesh = meshes[item.part]
        g.bindVertexArray(mesh.arr)
        g.drawElements(g.TRIANGLES, mesh.ix.length, g.UNSIGNED_SHORT, 0)
      }
    }
    g.enable(g.DEPTH_TEST)
    g.bindFramebuffer(g.FRAMEBUFFER, fb)
    g.viewport(0, 0, res, res)
    g.clear(g.DEPTH_BUFFER_BIT)
    figures(use(base))
    g.bindFramebuffer(g.FRAMEBUFFER, null)
    g.viewport(0, 0, W, H)
    g.bindVertexArray(null)
    g.disable(g.DEPTH_TEST)
    let u = use(back)
    g.uniform1i(u.field, 2 + f.set)
    g.uniform2fv(u.feet, f.feet)
    g.uniform3fv(u.eye, f.eye)
    g.uniform3fv(u.pt, f.target)
    g.uniform4fv(u.framing, f.frame)
    g.drawArrays(g.TRIANGLES, 0, 3)
    g.enable(g.DEPTH_TEST)
    g.clear(g.DEPTH_BUFFER_BIT)
    u = use(main)
    mat(u.proj, f.proj)
    g.uniform3fv(u.eye, f.eye)
    figures(u)
    view.drawImage(off, 0, 0, stage.width, stage.height)
    return true
  }
}
