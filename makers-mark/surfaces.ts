import * as T from 'three'

export function seeded(seed:number){
 return ()=>{seed=(seed*16807)%2147483647;return seed/2147483647}
}
export function canvasTex(width,height,draw){
 const c=document.createElement('canvas')
 c.width=width;c.height=height
 draw(c.getContext('2d'))
 const t=new T.CanvasTexture(c)
 t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4
 return t
}
// Periodic value noise shared by the plaster, quarried stone, metal and sawn oak.
export function surfaces(){
 const r=seeded(321)
 const field=Float32Array.from({length:65536},()=>r()-.5)
 function noise(x,y,n){
 x*=n;y*=n
 const a=Math.floor(x),b=Math.floor(y),i=a&(n-1),j=(a+1)&(n-1),u=(b&(n-1))*256,v=((b+1)&(n-1))*256
 x-=a;y-=b;x=x*x*(3-2*x);y=y*y*(3-2*y)
 return (field[i+u]*(1-x)+field[j+u]*x)*(1-y)+(field[i+v]*(1-x)+field[j+v]*x)*y
 }
 const surface=(oak:boolean)=>canvasTex(512,512,c=>{
 const img=c.createImageData(512,512)
 for(let k=0;k<512*512;k++){
 const x=k%512/512,y=(k>>9)/512
 const large=noise(x,y,4)*.4+noise(x,y,8)*.3+noise(x,y,16)*.19
 const mid=noise(x,y,32)*.2+noise(x,y,64)*.16+noise(x,y,128)*.22
 let h=.68+large+mid+noise(x,y,256)*.27+(r()-.5)*.27
 if(oak){
 const v=y+.058*large+.004*mid
 const grain=noise(x/16,v,128)*.45+noise(x/32,v,256)*.26
 h=.64+grain+.17*Math.sin(v*490+grain*9)+.38*mid+large*.63+(r()-.5)*.16
 }
 const q=h*255;img.data.set([q,q,q,255],k*4)
 }
 c.putImageData(img,0,0)
 for(let i=0;i<3300;i++){
 c.strokeStyle=r()<.5?'#140d0744':'#fff5dc27';c.lineWidth=r()*1.4
 let x=r()*512,y=r()*512;c.beginPath();c.moveTo(x,y)
 c.lineTo(x+(oak?80:4)*r(),y+(r()-.5)*3);c.stroke()
 }
 })
 const stone=surface(false),wood=surface(true)
 const timber=new T.MeshLambertMaterial({map:wood,vertexColors:true})
 const brick=new T.MeshLambertMaterial({map:stone,vertexColors:true})
 const metal=new T.MeshPhongMaterial({map:stone,vertexColors:true,specular:0x999088,shininess:27})
 const flat=new T.MeshLambertMaterial({vertexColors:true})
 const lit=new T.MeshBasicMaterial({vertexColors:true})
 const shade=canvasTex(128,128,c=>{
 const grad=c.createRadialGradient(64,64,0,64,64,64)
 grad.addColorStop(0,'#000f');grad.addColorStop(.46,'#000b');grad.addColorStop(1,'#0000')
 c.fillStyle=grad;c.fillRect(0,0,128,128)})
 const glow=canvasTex(128,128,c=>{
 const g=c.createRadialGradient(64,64,0,64,64,64)
 for(const [v,a] of [[0,1],[.12,.65],[.36,.21],[.66,.06],[1,0]])g.addColorStop(v,'rgba(255,255,255,'+a+')')
 c.fillStyle=g;c.fillRect(0,0,128,128)})
 return {timber,brick,metal,flat,lit,shade,glow}
}

export function flames(scene,x,y,z){
 const time={value:0}
 const fire=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,uniforms:{time},
 vertexShader:`varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec2 q;uniform float time;
 float hash(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){
 vec2 p=q*vec2(9.,3.);p.y-=time*2.7;
 p.x+=q.y*(n(p*.8)-.5)*3.;
 float f=n(p)*.54+.29*n(p*2.8)+.12*n(p*6.)+.05*n(p*15.);
 float d=(f-q.y*.74-.07-.35*pow(abs(q.x-.5)*2.,4.))*2.;
 vec3 col=vec3(smoothstep(-.09,.24,d),smoothstep(.1,.77,d),smoothstep(.44,.94,d)*.73);
 gl_FragColor=vec4(col,smoothstep(.0,.04,q.y)*smoothstep(.51,.39,abs(q.x-.5)));}
 `})
 for(let i=0;i<3;i++){
 const m=new T.Mesh(new T.PlaneGeometry(1.65-i*.22,1.1-i*.23),fire)
 m.position.set(x+.07*i,y+.55-i*.115,z+i*.19);m.rotation.y=(i-1)*.37;scene.add(m)
 }
 return time
}
