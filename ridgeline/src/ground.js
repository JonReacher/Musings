import * as T from 'three'
import {TAU,height,size} from './world.js'
import {makeTexture} from './mesh.js'
import {lighting} from './light.js'

// Shared light and trail mask. Baked once per generated, edited or loaded map.
// R = road coverage and rutting. G = low-end sun proxy. B = local contact AO.
export function groundMask(map){
  let samples
  const out=makeTexture(1024,1024,(ctx,w)=>{
    const scale=w/196
    const make=(white=false)=>{
      const page=document.createElement('canvas');page.width=page.height=w
      const g=page.getContext('2d',{willReadFrequently:true})
      g.fillStyle=white?'white':'black';g.fillRect(0,0,w,w)
      g.scale(scale,scale);g.translate(98,98);g.lineCap='round';g.lineJoin='round'
      return g
    }
    const road=make(),shade=make(true),ao=make(true)
    for(const line of map.roads){
      road.beginPath()
      for(const p of line)road.lineTo(p.x,p.z)
      for(const [width,v] of [[6.75,.08],[5.35,.18],[4.78,.32],[4.18,.61],[3.76,.79],[3.33,.94],[2.35,.84],[1.81,.69],[1.03,.54],[.42,.48]]){
        road.strokeStyle='rgb('+Math.round(v*255)+' 0 0)'
        road.lineWidth=width;road.stroke()
      }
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
    const read=(g,k)=>{
      ctx.filter='blur('+k+'px)';ctx.drawImage(g.canvas,0,0)
      return ctx.getImageData(0,0,w,w)
    }
    const combined=read(road,1.0),pixels=combined.data
    const sun=read(shade,1.45).data,contact=read(ao,1.3).data
    for(let i=0;i<pixels.length;i+=4){
      pixels[i+1]=Math.max(39,sun[i]*.84+contact[i]*.16)
      pixels[i+2]=contact[i];pixels[i+3]=255
    }
    samples=pixels
    ctx.putImageData(combined,0,0)
  })
  out.userData.samples=samples
  return out
}

export function makeTerrain(uniforms,grass){
  const geo=new T.PlaneGeometry(216,216,108,108)
  geo.rotateX(-Math.PI/2)
  const verts=geo.attributes.position
  const stretch=t=>Math.abs(t)>82?Math.sign(t)*(82+(Math.abs(t)-82)*4.6):t
  for(let i=0;i<verts.count;i++){
    const x=stretch(verts.getX(i)),z=stretch(verts.getZ(i))
    verts.setXYZ(i,x,height(x,z),z)
  }
  geo.computeVertexNormals()
  const mat=new T.ShaderMaterial({
    uniforms:{...uniforms,ground:{value:grass}},
    vertexShader:`varying vec3 wp;varying vec3 normalW;
      void main(){wp=position;normalW=normal;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
    fragmentShader:lighting+`
      uniform sampler2D ground;
      void main(){
        vec2 uv=wp.xz;
        vec3 ray=cameraPosition-wp;
        float d=max(.01,length(ray));
        vec3 v=ray/d;
        vec3 geom=normalize(normalW);
        vec3 scatter=texture2D(grainTex,uv*.037).rgb-.5;
        vec3 big=texture2D(grainTex,uv*.00042).rgb-.5;
        vec2 trail=uv+scatter.xy*.48+big.xy*.48;
        vec3 mask=texture2D(shadowTex,trail/196.+.5).rgb;
        float earth=smoothstep(.18,.91,mask.r+scatter.z*.53);
        float thin=smoothstep(.06,.49,mask.r+scatter.x*.18)*(1.-earth);
        float litter=clamp((1.-mask.b)*1.64+thin*.83+max(0.,big.b-.11)*1.31,0.,1.);
        vec2 stretch=mat2(.885,-.465,.465,.885)*uv;
        vec3 lawn=texture2D(ground,uv*.213+big.xy*.13).rgb;
        vec3 other=texture2D(ground,stretch*.105).rgb;
        vec3 field=mix(lawn,other,smoothstep(-.33,.57,big.r)*.68);
        field*=vec3(.84,.963,.73)*(.96+big.g*.38);
        vec3 peat=texture(uPhoto,vec3(stretch*.31,8.)).rgb*vec3(1.43,1.56,1.39);
        vec3 color=mix(field,peat,litter);
        // Off trail the grit comes entirely from scatter. Use the trail
        // layer's mean cavity value there, keeping full sampling on High.
        // Take the mip gradients before lanes diverge at trail edges.
        vec2 trailUV=uv*.26;
        vec2 dx=dFdx(trailUV),dy=dFdy(trailUV);
        vec3 bump=vec3(.5,.5,.698);
        if(earth>0.||detailLevel>1.5){
          vec3 st=vec3(trailUV,7.);
          vec3 dirt=textureGrad(uPhoto,st,dx,dy).rgb;
          dirt=mix(vec3(dot(dirt,vec3(.24,.6,.16))),dirt,.76);
          dirt*=vec3(1.12,1.07,1.005)*(.84+.26*mask.r+.23*big.r);
          color=mix(color,dirt,earth);
          bump=textureGrad(relief,st,dx,dy).rgb;
        }
        float near=1.-smoothstep(10.,39.,d);
        vec2 grit=mix(scatter.xy*.84,bump.rg*2.-1.,earth);
        vec3 n=normalize(geom+vec3(grit.x,0.,grit.y)*near*(detailLevel<.5?.34:.84));
        float vis=dot(n,lightDir)>0.?sunlight(wp,geom):0.;
        if(vis>0.&&d<30.)vis*=castLight(wp,geom);
        float ao=(.36+.64*mask.b)*(.89+.11*bump.b);
        color*=1.-.37*smoothstep(73.,132.,d);
        vec3 light=shade(linearize(color),n,v,lightDir,vis,ao,mix(.92,.69,earth),.0,1.);
        gl_FragColor=vec4(aerial(finish(light),d,v),1.);
      }`})
  mat.name='Meadow, verge and trail'
  return new T.Mesh(geo,mat)
}
