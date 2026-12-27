import * as T from 'three'

// Small gas pockets in bore space, from the hot core to the cooler edge.
// Centre, radius and additive RGB are shared with the software renderer.
export const plume=[
  [0,0,-.014,.036,.98,.75,.49],
  [0,0,-.024,.021,1.14,.88,.59],
  [0,0,-.044,.028,.85,.40,.11],
  [0,0,-.064,.021,.44,.18,.043],
  [.009,.022,-.033,.018,.41,.18,.047],
  [-.018,-.012,-.029,.016,.38,.17,.039],
  [.013,-.018,-.023,.013,.51,.21,.058],
  [0,0,-.029,.079,.17,.068,.017]
]

export function muzzleFlash(){
  const g=new T.BufferGeometry()
  const p=[],corner=[],tint=[],index=[]
  for(const [x,y,z,r,red,green,blue] of plume){
    const i=p.length/3
    for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
      p.push(x,y,z)
      corner.push(a,b,r)
      tint.push(red,green,blue)
    }
    index.push(i,i+1,i+2,i,i+2,i+3)
  }
  g.setAttribute('position',new T.Float32BufferAttribute(p,3))
  g.setAttribute('corner',new T.Float32BufferAttribute(corner,3))
  g.setAttribute('heat',new T.Float32BufferAttribute(tint,3))
  g.setIndex(index)
  g.boundingSphere=new T.Sphere(new T.Vector3(0,0,-.03),.08)
  const material=new T.ShaderMaterial({
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
      attribute vec3 corner,heat;
      varying vec2 uv0;varying vec3 glow;
      void main(){
        vec4 centre=modelViewMatrix*vec4(position,1.);
        centre.xy+=corner.xy*corner.z*length(modelViewMatrix[0].xyz);
        gl_Position=projectionMatrix*centre;
        uv0=corner.xy;glow=heat;
      }`,
    fragmentShader:`
      varying vec2 uv0;varying vec3 glow;
      void main(){
        float f=max(0.,1.-dot(uv0,uv0));
        gl_FragColor=vec4(glow,f*f*f);
      }`
  })
  return new T.Mesh(g,material)
}
