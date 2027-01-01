import * as T from 'three'
import {lighting} from './light.js'
import {staticBounds} from './visibility.js'
import {waterTriangles} from './water.js'
import {innerRadius,profileWidth,ringGap,shoreProfiles} from './water-reflection.js'

// Keep the interior opaque for early depth rejection. Only the shallow
// fringe needs the actual gravel and shadows underneath. The partitions
// touch at shared bed vertices, with no extra refraction pass or target.
export function waterSurface(scene,scenery,terrain,uniforms,map){
  if(!terrain.waters?.length)return
  const rows=3*terrain.waters.length
  let material
  for(const [i,lake] of terrain.waters.entries()){
    const deep=[],edge=[]
    waterTriangles(lake,terrain.height,(a,b,c)=>{
      const group=Math.min(a.depth,b.depth,c.depth)<.3?edge:deep
      group.push(a,b,c)
    })
    if(deep.length)patch(deep,lake,i,false)
    if(edge.length)patch(edge,lake,i,true)
  }
  if(!material)return
  const profiles=material.uniforms.shoreProfile
  // Only Enhanced WebGL uses the bank reflection. Software, Basic and
  // off-screen water pay no cost for the bake. Retain it across frames.
  material.onBeforeRender=()=>{
    if(profiles.value||!material.defines.ENHANCED||!material.defines.HIGH_ASSETS)return
    const tex=new T.DataTexture(shoreProfiles(terrain,map.items),profileWidth,rows)
    tex.minFilter=tex.magFilter=T.LinearFilter
    tex.wrapS=T.RepeatWrapping
    tex.needsUpdate=true
    profiles.value=tex
  }
  material.addEventListener('dispose',()=>profiles.value?.dispose())
  return material

  function patch(points,lake,row,shallow){
    const p=[],normal=[],color=[],grain=[],shore=[],index=[],ids=new Map()
    for(const point of points){
      if(ids.has(point)){index.push(ids.get(point));continue}
      const {x,z,depth}=point
      ids.set(point,p.length/3)
      index.push(p.length/3)
      p.push(x,lake.level,z);normal.push(0,1,0);color.push(.29,.38,.48)
      shore.push(lake.x,lake.z,innerRadius(lake),(row*3+.5)/rows)
      // Static layer 27 follows the nine village layers (18..26).
      grain.push(depth,z,27)
    }
    const g=new T.BufferGeometry()
    for(const [name,data] of Object.entries({position:p,normal,color,grain}))
      g.setAttribute(name,new T.Float32BufferAttribute(data,3))
    g.setAttribute('shore',new T.Float32BufferAttribute(shore,4))
    g.setIndex(index)
    const mesh=staticBounds(new T.Mesh(g,material??=waterMaterial(uniforms,rows)))
    mesh.userData.water=true
    mesh.userData.shallow=shallow
    mesh.renderOrder=shallow?1:-1
    scene.add(mesh);scenery.push(mesh)
  }
}

function waterMaterial(uniforms,rows){
  return new T.ShaderMaterial({uniforms:{...uniforms,shoreProfile:{value:null},farRow:{value:1/rows}},
    blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor,
    blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor,
    vertexShader:`attribute vec3 grain;
      attribute vec4 shore;
      varying vec4 basin;
      varying float depth;
      varying vec3 wp;
      varying vec3 normalW;
      void main(){
        wp=position;
        basin=shore;
        normalW=normal;
        depth=grain.x;
        gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
      }`,
    fragmentShader:lighting+`
      uniform float frameClock;
      uniform sampler2D shoreProfile;
      uniform float farRow;
      varying vec4 basin;
      varying float depth;
      // Intersect the reflected ray with each cylinder, correcting the
      // apparent azimuth and elevation for distance from the lake centre.
      vec3 shoreLight(vec3 sky,vec2 dir,float slope,float radius,float row,float haze){
        vec2 p=wp.xz-basin.xy;
        float s=dot(p,dir);
        float inside=radius*radius-dot(p,p)+s*s;
        float travel=sqrt(max(.0,inside))-s;
        float visible=smoothstep(0.,3.,travel)*smoothstep(.0,4.,inside);
        vec2 hit=p+dir*travel;
        vec4 h=texture2D(shoreProfile,vec2(atan(hit.y,hit.x)*.159154943,row));
        float y=slope*travel/radius*.627451;
        float land=1.-smoothstep(h.r-.015,h.r+.015,y);
        float shape=(1.-smoothstep(h.g-.01,h.g+.01,y))*smoothstep(h.b-.01,h.b+.01,y);
        vec3 leaves=mix(vec3(.022,.028,.038),vec3(.063,.081,.096),sat(h.a*2.65));
        vec3 tint=mix(leaves,vec3(.11,.098,.091),smoothstep(.6,.95,h.a));
        vec3 bank=mix(vec3(.049,.062,.076),tint,shape);
        return mix(sky,mix(bank,vec3(.32,.42,.49),haze),max(land,shape)*visible*.91);
      }
      void main(){
        vec3 view=cameraPosition-wp;
        float d=max(.001,length(view));
        vec3 v=view/d;
        vec2 p=wp.xz;
        float t=frameClock*.12;
        // Crossing capillary waves, stretched across the prevailing wind.
        vec2 a=vec2(.86*p.x+.5*p.y,.86*p.y-.5*p.x);
        vec2 w=texture2D(grainTex,a*vec2(.016,.07)+vec2(.02,-.08)*t).gb;
        vec2 r=texture2D(grainTex,p*vec2(.083,.16)+vec2(-.07,.06)*t+w*.004).gb;
        vec2 slope=(w-.45)*.11+(r-.45)*.075;
        slope.y+=.024*sin(a.y*7.+sin(p.x*2.)+t*6.);
        float bank=smoothstep(.0,.11,depth);
        vec3 n=normalize(vec3(slope.x*bank,1.,slope.y*bank));
        float sun=sunlight(wp,normalW)*castLight(wp,normalW);
        float nv=sat(dot(n,v));
        float fresnel=.055+.8*fifth(1.-nv);
        float deep=smoothstep(0.,.7,depth/max(.45,nv));
        vec3 bed=mix(vec3(.157,.136,.113),vec3(.036,.072,.105),deep);
        vec3 body=bed*(vec3(.46,.63,.79)+sun*vec3(.66,.51,.33));
        vec3 ray=reflect(-v,n);
        vec3 env=probe(ray,.16)*vec3(2.28,1.01,.40);
        #if defined(ENHANCED) && defined(HIGH_ASSETS)
        float horizontal=max(.0001,length(ray.xz));
        vec2 dir=ray.xz/horizontal;
        float rise=ray.y/horizontal;
        env=shoreLight(env,dir,rise,basin.z+${(ringGap*3).toFixed(1)},basin.w+farRow*2.,.25);
        env=shoreLight(env,dir,rise,basin.z+${ringGap.toFixed(1)},basin.w+farRow,.14);
        env=shoreLight(env,dir,rise,basin.z,basin.w,.06);
        #endif
        vec3 color=mix(body,env,fresnel);
        float gleam=pow(sat(dot(normalize(lightDir+v),n)),780.);
        color+=sunColor*sun*gleam*(.09+.87*fresnel);
        color+=vec3(.04,.046,.039)*(w.r+r.g-.85)*bank;
        color=aerial(color,d,v);
        float wet=smoothstep(.0,.24,depth*(1.12+.32*(w.r+r.g-.85)));
        gl_FragColor=vec4(thermal?vec3(.15):finish(color),wet);
      }`
  })
}
