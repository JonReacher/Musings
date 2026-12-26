import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

export function seeded(seed:number){
 return ()=>{seed=(seed*16807)%2147483647;return seed/2147483647}
}

// Preserve the sampler and its colour space on a failed download. An empty
// WebGL sampler would turn stone black or point a normal into the wood.
export function workshopImage(file: string, fallback: string) {
 const texture = new T.TextureLoader().load('textures/' + file, undefined, undefined, () => {
   const pixel = document.createElement('canvas')
   pixel.width = pixel.height = 1
   const c = pixel.getContext('2d')!
   c.fillStyle = fallback
   c.fillRect(0, 0, 1, 1)
   texture.image = pixel
   texture.needsUpdate = true
   console.warn('Workshop texture unavailable', file)
 })
 return texture
}

export function canvasTex(width,height,draw){
 const c=document.createElement('canvas')
 c.width=width;c.height=height
 draw(c.getContext('2d'))
 const t=new T.CanvasTexture(c)
 t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4
 return t
}
// Periodic value noise for stone relief and metal roughness.
export function surfaces(){
 const r=seeded(321)
 const field=Float32Array.from({length:65536},()=>r()-.5)
 function noise(x,y,n){
 x*=n;y*=n
 const a=Math.floor(x),b=Math.floor(y),i=a&(n-1),j=(a+1)&(n-1),u=(b&(n-1))*256,v=((b+1)&(n-1))*256
 x-=a;y-=b;x=x*x*(3-2*x);y=y*y*(3-2*y)
 return (field[i+u]*(1-x)+field[j+u]*x)*(1-y)+(field[i+v]*(1-x)+field[j+v]*x)*y
 }
 const stone=canvasTex(512,512,c=>{
 const img=c.createImageData(512,512)
 for(let k=0;k<512*512;k++){
 const x=k%512/512,y=(k>>9)/512
 const large=noise(x,y,4)*.4+noise(x,y,8)*.3+noise(x,y,16)*.19
 const mid=noise(x,y,32)*.2+noise(x,y,64)*.16+noise(x,y,128)*.22
 const h=.68+large+mid+noise(x,y,256)*.27+(r()-.5)*.27
 const i=k*4
 img.data[i]=img.data[i+1]=img.data[i+2]=h*255
 img.data[i+3]=255
 }
 c.putImageData(img,0,0)
 for(let i=0;i<3300;i++){
 c.strokeStyle=r()<.5?'#140d0744':'#fff5dc27';c.lineWidth=r()*1.4
 let x=r()*512,y=r()*512;c.beginPath();c.moveTo(x,y)
 c.lineTo(x+4*r(),y+(r()-.5)*3);c.stroke()
 }
 })
 const timber=new T.MeshStandardMaterial({roughness:.84,vertexColors:true})
 const brick=new T.MeshStandardMaterial({map:stone,bumpMap:stone,bumpScale:.004,roughness:.92,vertexColors:true})
 // Bluing between hammer marks, scattered oxide and fine dressing lines.
 const scale = canvasTex(512, 512, c => {
   const image = c.createImageData(512, 512)
   for (let i = 0; i < 512 * 512; i++) {
     const x = (i % 512) / 512,
       y = (i >> 9) / 512
     const large = noise(x, y, 8) * 0.68 + noise(x, y, 16) * 0.57 + noise(x, y, 64) * 0.22
     const h = 0.72 + 0.12 * large + 0.11 * noise(x, y, 128) + 0.07 * noise(x, y, 256) + (r() - 0.5) * 0.12
     const oxide = Math.max(0, large + 0.15 * r() - 0.27)
     image.data[4 * i] = (h + 0.27 * oxide) * 255
     image.data[4 * i + 1] = (h - 0.41 * oxide) * 255
     image.data[4 * i + 2] = (h - 0.66 * oxide) * 255
     image.data[4 * i + 3] = 255
   }
   c.putImageData(image, 0, 0)
   for (let i = 0; i < 1200; i++) {
     const x = r() * 512,
       y = r() * 512
     c.strokeStyle = r() < 0.5 ? '#fff8e242' : '#38251471'
     c.lineWidth = 0.35 + r() * 0.84
     c.beginPath()
     c.moveTo(x, y)
     c.lineTo(x + r() ** 3 * 26, y + (r() - 0.5) * 6)
     c.stroke()
   }
 })
 const metal = new T.MeshStandardMaterial({
   map: scale,
   bumpMap: scale,
   bumpScale: 0.0018,
   roughnessMap: scale,
   roughness: 0.54,
   metalness: 0.79,
   vertexColors: true,
 })
 metal.color.setScalar(1.33)
 const flat = new T.MeshLambertMaterial({ vertexColors: true })
 const lit = new T.MeshBasicMaterial({ vertexColors: true })
 const glow = canvasTex(128, 128, c => {
   const g = c.createRadialGradient(64, 64, 0, 64, 64, 64)
   for (const [v, a] of [
     [0, 1],
     [0.12, 0.65],
     [0.36, 0.21],
     [0.66, 0.06],
     [1, 0],
   ])
     g.addColorStop(v, 'rgba(255,255,255,' + a + ')')
   c.fillStyle = g
   c.fillRect(0, 0, 128, 128)
 })
 return { timber, brick, metal, flat, lit, glow }
}

// Four small, scrolling noise lookups replace the per-pixel hash octaves.
// The fire dies away below the coal bed and at the top of each sheet.
export function flames(scene: T.Scene, x: number, y: number, z: number) {
 const time = { value: 0 }
 const random = seeded(108)
 const noise = new T.DataTexture(
   Uint8Array.from({ length: 128 * 128 }, () => 256 * random()),
   128,
   128,
   T.RedFormat,
 )
 noise.magFilter = T.LinearFilter
 noise.minFilter = T.LinearMipmapLinearFilter
 noise.generateMipmaps = true
 noise.wrapS = noise.wrapT = T.RepeatWrapping
 noise.needsUpdate = true
 const fire = new T.ShaderMaterial({
   transparent: true,
   depthWrite: false,
   side: T.DoubleSide,
   forceSinglePass: true,
   uniforms: { time, field: { value: noise } },
   vertexShader: `
     attribute float seed;
     varying vec2 q;
     varying float layer;
     void main(){
       layer = seed;
       q = uv;
       gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
     }`,
   fragmentShader: `
     varying vec2 q;
     varying float layer;
     uniform float time;
     uniform sampler2D field;
     float n(vec2 p){ return texture2D(field, (p+.5)/128.).r; }
     void main(){
       vec2 p = q*vec2(8., 3.2);
       p.y += 13.41*layer - time*2.42;
       p.x += (n(p*.54)-.5)*(1.+4.*q.y)+.13*sin(q.y*6.-time*3.);
       p.y += .23*sin(2.*p.x+time*1.6);
       float f = .58*n(p)+.29*n(p*2.3+time*.5)+.13*n(p*6.2-time);
       float taper = pow(abs(q.x-.5)*2.,3.);
       float heat = f + .18 - q.y*.91 - taper*.64;
       float fade = smoothstep(0.,.14,q.y)*(1.-smoothstep(.83,1.,q.y));
       fade *= 1.-smoothstep(.37,.5,abs(q.x-.5));
       vec3 col = mix(vec3(.72,.039,.001),vec3(1.45,.34,.009),smoothstep(.04,.31,heat));
       col = mix(col,vec3(2.9,1.35,.37),smoothstep(.27,.71,heat));
       gl_FragColor = vec4(col, fade*smoothstep(-.045,.24,heat));
       #include <colorspace_fragment>
     }`,
 })
 fire.addEventListener('dispose', () => noise.dispose())
 // Keep the noise coordinates local to a sheet. Using the rotated Z
 // coordinate here would shear the flame detail into diagonal stripes.
 const sheets = [0, 1, 2].map(i => {
   const sheet = new T.PlaneGeometry(1.78 - i * 0.18, 1.26 - i * 0.26)
     .rotateY((i - 1) * 0.24)
     .translate((i - 1) * 0.075, 0.63 - i * 0.13, i * 0.158)
   sheet.setAttribute('seed', new T.Float32BufferAttribute([i, i, i, i], 1))
   return sheet
 })
 const body = new T.Mesh(mergeGeometries(sheets), fire)
 body.position.set(x, y, z)
 scene.add(body)
 return time
}

// The tops of the coals are cool, flaky charcoal. Light leaks through
// the gaps and the occasional exposed fissure, all in one opaque batch.
export function emberBed(map: T.Texture, heat: { value: number }) {
 const coals = new T.MeshBasicMaterial({ map, vertexColors: true })
 coals.onBeforeCompile = shader => {
   shader.uniforms.heat = heat
   shader.vertexShader =
     'varying vec3 coal;\n' +
     shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\ncoal = position;')
   shader.fragmentShader =
     'uniform float heat; varying vec3 coal;\n' +
     shader.fragmentShader.replace(
       '#include <color_fragment>',
       `
       float crust = sampledDiffuseColor.g + 2.8*(coal.y-.85) + .24*abs(coal.x);
       float glow = 1.-smoothstep(.34,.82,crust - vColor.r*.41);
       float hot = clamp(glow*(.68+.28*heat),0.,1.);
       vec3 ash = vec3(.046,.031,.029)*sampledDiffuseColor.g;
       diffuseColor.rgb = mix(ash, vec3(1.26,.078,.004), hot);
       diffuseColor.rgb += vec3(1.16,.67,.072)*pow(hot,4.);
     `,
     )
 }
 return coals
}
