import {village} from './village'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {canvasTex,flames,seeded,surfaces} from './surfaces'

export function interior(scene:T.Scene,software=false){
 const rand=seeded(587),pi=Math.PI,V=T.Vector3
 const {timber,brick,metal,flat,lit,shade,glow}=surfaces()
 const oak=0xdba57c,beam=0x9c7352,rock=0x878179,iron=0x484748,brass=0xa4794d
 const batches=new Map()
 function piece(geometry,m,c,x,y,z,rx=0,ry=0,rz=0){
 const g=geometry.index?geometry.toNonIndexed():geometry
 const {position:a,normal:n,uv}=g.attributes
 const color=new T.Color(c),colors=[],u=rand(),v=rand()
 const wood=m===timber
 for(let i=0;i<a.count;i++){
 const X=a.getX(i),Y=a.getY(i),Z=a.getZ(i)
 const up=Math.abs(n.getY(i))>.65,side=Math.abs(n.getX(i))>.65
 const vertical=wood&&geometry.parameters?.height>geometry.parameters?.width
 const A=side?Z:X,B=up?Z:Y
 uv.setXY(i,u+(wood?(vertical?A:B)*.69:A*.41),v+(wood?(vertical?B:A)*.37:B*.41))
 colors.push(color.r,color.g,color.b)}
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.rotateZ(rz);g.rotateX(rx);g.rotateY(ry);g.translate(x,y,z)
 if(!batches.has(m))batches.set(m,[])
 batches.get(m).push(g)
 }
 function box(x,y,z,w,h,d,m=timber,c=oak,r=0,ry=0,rz=0,rx=0){
 piece(r&&!(software&&m===brick&&r<=.025)?new RoundedBoxGeometry(w,h,d,1,r):new T.BoxGeometry(w,h,d),m,c,x,y,z,rx,ry,rz)}
 function cyl(x,y,z,rt,rb,h,m=metal,c=iron,rx=0,rz=0,N=16){
 piece(new T.CylinderGeometry(rt,rb,h,N),m,c,x,y,z,rx,0,rz)}
 function lump(x,y,z,w,h,d,m=brick,c=rock){
 piece(new T.DodecahedronGeometry(1,0).scale(w,h,d),m,c,x,y,z,0,rand()*6,rand()*.4)}
 function plane(tex,x,y,z,w,h,ry=0){
 const o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,side:T.DoubleSide,transparent:true,depthWrite:false}))
 o.position.set(x,y,z);o.rotation.y=ry;scene.add(o);return o}
 function shadow(x,z,w,d,y=.012,opacity=.91){
 const o=plane(shade,x,y,z,w,d);o.rotation.x=-pi/2;o.material.opacity=opacity}
 function halo(x,y,z,size,color,opacity){
 const o=new T.Sprite(new T.SpriteMaterial({map:glow,color,opacity,depthWrite:false,blending:T.AdditiveBlending}))
 o.position.set(x,y,z);o.scale.setScalar(size);scene.add(o);return o}
 function light(x,y,z,c,power,range){
 const l=new T.PointLight(c,power,range,1.65);l.position.set(x,y,z);scene.add(l);return l}
 // Packed earth across the threshold and the lane. Bake patches of soot and
 // softer daylight into the ground, including contact shadows under the eaves.
 const loader=new T.TextureLoader()
 function map(name:string){
 const tex=loader.load('textures/'+name+'.jpg')
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=software?1:6;return tex}
 timber.map=map('rough_woodDiffuse')
 
 const rubble=new T.MeshLambertMaterial({map:map('old_stone_wallDiffuse'),vertexColors:true})
 const yard=village(scene,map,glow)
 const mud=map('brown_mud_02Diffuse'),grass=map('sparse_grassDiffuse')
 mud.colorSpace=grass.colorSpace=T.SRGBColorSpace
 const earth=map('dirt_floorDiffuse'), relief=map('dirt_floornor_gl')
 earth.colorSpace=T.SRGBColorSpace;earth.repeat.set(13,13);relief.repeat.copy(earth.repeat)
 const soil=new T.PlaneGeometry(64,64,144,144)
 soil.rotateX(-pi/2)
 const attr=soil.attributes.position,soilColors=[]
 for(let i=0;i<attr.count;i++){
 const x=attr.getX(i),z=attr.getZ(i)
 const lane=Math.max(Math.min((x-1.75)*2,(-z-3.6)*1.1),Math.min((x-4)*1.2,(-z+.42)*2))
 const outside=T.MathUtils.smoothstep(Math.max(lane,z-3.9,Math.abs(x)-5,-z-4),-1.25,1.25)
 const soot=Math.exp(-.83*x*x-.52*(z+2.48)**2)
 const l=.64+.16*Math.sin(3*x+z)*Math.cos(2*z)+rand()*.16-soot*.42
 const fire=Math.exp(-.44*x*x-.46*(z+2.74)**2)
 soilColors.push(l*(.169+outside*.59)+fire*.74,l*(.146+outside*.66)+fire*.22,l*(.133+outside*.71)+fire*.06)
 attr.setY(i,-.006+rand()*.009+outside*.004*Math.sin(4*z+x))}
 soil.computeVertexNormals();soil.setAttribute('color',new T.Float32BufferAttribute(soilColors,3))
 const ground=new T.MeshBasicMaterial({vertexColors:true,map:earth})
 ground.onBeforeCompile=shader=>{
 shader.uniforms.grain={value:relief}
 shader.uniforms.sod={value:grass};shader.uniforms.mud={value:mud};shader.uniforms.ao={value:yard.shade}
 shader.fragmentShader='uniform sampler2D grain,mud,sod,ao;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
 #include <map_fragment>
 vec2 uv=vMapUv/13.;
 vec2 w=(uv-.5)*vec2(64.,-64.);
 vec3 wet=texture2D(mud,vMapUv*.84).rgb;
 vec3 lawn=texture2D(sod,vMapUv*1.4).rgb;
 float path=abs(w.x+sin(w.y*.47)*.55);
 float verge=max(smoothstep(1.5,5.8,path+wet.r*9.)*smoothstep(4.,5.,w.y),smoothstep(7.,10.,max(abs(w.x),abs(w.y))));
 float lane=max(w.y-3.,max(-w.y-4.,abs(w.x)-5.));
 vec3 marks=texture2D(ao,uv).rgb;
 float rut=1.-smoothstep(.03,.19,abs(path-.76)+.12*wet.r);
 vec3 outdoor=mix(wet*2.24+vec3(.058,.046,.037),lawn*1.85+vec3(.041,.026,.012),verge);
 outdoor*=1.-.32*rut;
 float pool=smoothstep(.04,.085,wet.g)*smoothstep(.3,.76,rut);
 outdoor+=vec3(.19,.2,.22)*pool;
 outdoor*=.82+.18*sin(26.*wet.g+1.14*w.x+1.02*w.y);
 diffuseColor.rgb=mix(diffuseColor.rgb,outdoor,smoothstep(-.84,1.71,lane));
 diffuseColor.rgb*=mix(vec3(1.),marks,smoothstep(-.64,.9,lane));
 vec3 grainN=texture2D(grain,vMapUv).rgb*2.-1.;
 diffuseColor.rgb*=clamp(1.+1.52*grainN.x+1.74*grainN.y,.17,1.96);
 `)}
 const terrain=new T.Mesh(soil,ground);terrain.renderOrder=4;scene.add(terrain)
 for(let i=0;i<780;i++){
 const x=rand()*10-5,z=rand()*8.7-4.35
 if(Math.abs(x)<2.8&&Math.abs(z)<2.8&&rand()<.88)continue
 if(rand()<.48)box(x,.006,z,.005+rand()*.008,.004,.06+rand()*.18,flat,rand()<.5?0xb18b4a:0x816637,0,rand()*pi)
 else{const r=.009+rand()**3*.055;lump(x,.003,z,r,r*.45,r*.71,brick,rand()<.65?0x685340:0x302925)}}
 // Boards with open joints, mismatched ends, and a low sloping roof
 const boards=[0x985d34,0x996944,0x835437,0x735137,0xa37956]
 const plank=()=>boards[Math.floor(rand()*boards.length)]
 for(const s of [-1,1]){
 for(let i=0;i<36;i++){
 const x=(i-17.5)*.29
 if(s===1||x>1.66)continue
 const h=3.55+rand()*.11
 box(x,h/2-.04,s*(4.46+rand()*.034),.289,h,.089,timber,plank(),0,0,(rand()-.5)*.002)}
 for(let i=0;i<31;i++){
 const z=(i-15)*.29
 if(s===1&&z<.04)continue
 box(s*(5.14+rand()*.036),1.76,z,.29,3.65,.088,timber,plank(),0,pi/2)}
 for(const x of [-5,-1.74,1.74,5]){
 box(x,1.79,s*4.29,.222,3.65,.24,timber,beam,.009)
 box(x,.145,s*4.29,.285,.31,.295,brick,rock,.025)}
 for(const z of [-4.25,-.07,4.25]){
 box(s*5,1.8,z,.235,3.65,.24,timber,beam,.014)
 box(s*4.52,2.92,z,.147,1.67,.169,timber,beam,.008,0,s*.79)}
 box(0,3.38,s*4.25,10.4,.26,.25,timber,beam)
 box(s*5,3.38,0,.25,.26,9,timber,beam)
 box(-1.67,.24,-4.32,6.56,.14,.12,timber,beam)
 if(s<0)shadow(0,s*4.34,17,2.45);shadow(4.8*s,0,2,12)
 }
 for(let j=-12;j<=12;j++)box(j*.46,3.74,0,.455,.1,10.32,timber,plank(),0,0,0,-.044)
 for(let z of [-4.25,-2,0,2,4.25]){
 box(0,3.375+.044*z,z,10.4,.216,.22,timber,beam,.01)}
 for(let i=-5;i<=5;i++)box(i,3.58,0,.13,.167,10.18,timber,beam,0,0,0,-.044)
 // Small soot-blackened hood and irregular fieldstone base
 box(0,.37,-3.63,2.35,.76,1.51,rubble,0xab8870)
 box(0,1.44,-4.075,2.35,1.59,.56,rubble,0x504643)
 box(0,.745,-3.53,2.43,.138,1.56,brick,0x493e35,.024)
 for(let x of [-1.066,1.066]){
 box(x,1.375,-3.635,.208,1.192,1.275,rubble,0x755743)
 box(x,1.475,-3.03,.074,1.38,.074,metal,iron)}
 const hood=new T.CylinderGeometry(.39,1,1.08,4,1,false,pi/4)
 hood.scale(1.92,1,1.21)
 piece(hood,metal,0x362d28,0,2.63,-3.62)
 box(0,2.073,-3.62,2.77,.149,1.763,metal,iron,.019)
 box(0,3.418,-3.62,1.06,.77,.685,metal,0x292324)
 for(let x=-1.27;x<1.34;x+=.19)cyl(x,2.072,-2.73,.018,.018,.034,metal,0x87817a,pi/2,0,8)
 for(let i=0;i<110;i++){
 let x=rand()*1.86-.93,z=-2.88-rand()*.47
 lump(x,.82+rand()*.07,z,.1,.069,.081,rand()<.32?lit:brick,rand()<.5?0xe43f08:0x482016)}
 const clock=flames(scene,0,.81,-3.26)
 const fire=light(0,1.26,-2.78,0xff7826,8,6)
 const blaze=halo(0,1.18,-2.7,3.6,0xff6515,.58)
 shadow(0,-3.04,5,2.4)
 // Sawn oak tables with pegs and bracing
 function table(x,z){
 shadow(x,z,3.6,1.95)
 for(let s of [-1,1]){
 for(let k of [-1,1]){
 box(x+.96*s,.43,z+k*.31,.125,.86,.125,timber,beam,.01)
 shadow(x+.96*s,z+k*.31,.51,.51)}
 box(x,.73,z+s*.32,2.16,.17,.09,timber,beam)
 box(x+.96*s,.28,z,.1,.12,.81)}
 box(x,.22,z,2.11,.1,.11)
 for(let i=-2;i<=2;i++)box(x,.87,z+i*.193,2.32,.125,.19,timber,oak,.009)
 for(let s of [-1,1])cyl(x+.96*s,.74,z+.38,.025,.025,.04,metal,iron,pi/2)}
 function barrel(x,z,s=1){
 shadow(x,z,1.46*s,1.46*s)
 cyl(x,.23*s,z,.434*s,.369*s,.46*s,timber,beam,0,0,14)
 cyl(x,.69*s,z,.37*s,.434*s,.46*s,timber,oak,0,0,14)
 for(const y of [.09,.36,.57,.84]){
 const r=(y>.2&&y<.7?.438:.398)*s
 cyl(x,y*s,z,r,r,.062*s,metal,iron,0,0,14)}
 cyl(x,.923*s,z,.357*s,.357*s,.02,timber,beam)
 }
 table(-3.25,-3.65);table(3.25,-3.65)
 barrel(-4.45,-2.74);barrel(-4.34,-1.78,.84);table(3.73,2.9)
 box(3.73,.942,2.9,2.21,.014,.85,brick,0x5d251c)
 for(const z of [2.5,3.3])box(3.73,.952,z,2.2,.006,.014,metal,brass)
 for(const y of [1.52,2.12])box(4.99,y,1.63,.1,.125,2.95,timber,beam)
 box(-4.57,.87,.54,.78,.125,1.24,timber,oak)
 for(const x of [-4.83,-4.31])for(const z of [.04,1.05])box(x,.42,z,.09,.85,.09,timber,beam)
 box(-4.57,.65,.54,.75,.15,1.13,timber,beam)
 for(let y=0;y<4;y++)for(let j=0;j<5-y;j++){
 let x=-4.1+j*.19+y*.09,z=-3.53+rand()*.15
 cyl(x,1.02+y*.16,z,.097,.094,.67,timber,beam,pi/2,0,9)
 cyl(x,1.02+y*.16,z+.338,.082,.082,.01,timber,0xcba173,pi/2,0,9)}
 for(let k of [-1,1]){
 box(-2.76+k*.38,1.06,-3.61,.049,.26,.74)
 box(-2.76,1.06,-3.61+k*.36,.8,.26,.045)}
 for(let i=0;i<35;i++)lump(-3.03+rand()*.54,1.19+rand()*.1,-3.87+rand()*.51,.104,.113,.098,brick,rand()<.5?0x323333:0x686361)
 for(let z of [-3.98,-3.74])for(let i=0;i<3;i++)box(-3.05,1.92+i*.33,-4.17,2.12,.137,.081,timber,beam)
 for(let i=0;i<7;i++){
 let x=-3.96+i*.282,y=1.95+rand()*.25
 cyl(x,y,-4.03,.022,.025,.7,timber,oak)
 box(x,y+.31,-4.03,.216,.131,.12,metal,iron,.015)
 cyl(x,2.25,-4.07,.015,.015,.19,metal,brass,pi/2)}
 // Forging station
 const ax=-1.72,az=.46
 shadow(ax,az,2.2,1.8)
 cyl(ax,.325,az,.38,.444,.65,timber,beam,0,0,13)
 for(let y of [.095,.58])cyl(ax,y,az,y<.4?.46:.404,y<.4?.46:.404,.054)
 box(ax,.69,az,.68,.126,.361,metal,iron,.024)
 box(ax,.812,az,.378,.23,.29,metal,iron,.03)
 box(ax,.953,az,.832,.179,.338,metal,0x595859,.028)
 box(ax,1.055,az,.876,.065,.342,metal,0xaaa5a1,.012)
 cyl(ax-.62,.975,az,.017,.145,.473,metal,0x706c67,0,pi/2)
 box(ax+.45,.93,az,.25,.134,.282,metal,iron,.02)
 box(ax+.12,1.105,az+.12,.066,.056,.58,timber,oak,.012,-.53)
 box(ax+.22,1.158,az-.057,.32,.138,.136,metal,0x615c55,.016,-.53)
 for(let i=0;i<5;i++)for(let k=0;k<5-i;k++)cyl(-4.5+k*.38+i*.19,.19+i*.33,3.51,.19,.19,1+rand()*.21,timber,oak,pi/2,0,10)
 // Iron trade sign hanging below the crossbeam
 box(0,2.86,4.49,1.16,.57,.088,timber,0x935e38,.012)
 for(let x of [-.442,.442]){
 box(x,3.21,4.459,.045,.36,.048,metal,iron)
 for(let y of [2.67,3.05])cyl(x,y,4.55,.024,.022,.04,metal,0x958574,pi/2)}
 shoe(0,2.875,4.553,.19,0)
 // Cot
 shadow(4.21,1.12,2.52,3.6)
 box(4.29,.392,1.12,1.32,.19,2.31,timber,beam,.027)
 for(let a of [-1,1])for(let b of [-1,1])box(4.29+a*.598,.34,1.12+b*1.08,.126,.681,.126,timber,oak,.019)
 box(4.29,.552,1.12,1.21,.231,2.17,brick,0xe1c5a1,.087)
 box(4.29,.696,.421,.94,.222,.491,brick,0xe6d1aa,.1,.062)
 box(4.29,.652,1.52,1.237,.125,1.374,brick,0x664534,.04)
 for(let z of [1.01,1.07,1.98,2.04])box(4.29,.715,z,1.212,.013,.032,brick,0x876542)
 // Crooked plaster houses on both faces of the lane
 const streetWood=new T.MeshBasicMaterial({map:timber.map,vertexColors:true})
 const streetStone=new T.MeshBasicMaterial({map:rubble.map,vertexColors:true})
 scene.background=new T.Color(0xada99c);scene.fog=new T.FogExp2(0xaca391,.018)
 // A cooper's deliveries wait across the lane.
 for(const [x,z,r] of [[6.8,-7.73,.46],[7.72,-7.86,.38],[9.35,-.87,.49],[9.11,.04,.4],[1.48,-8.45,.46]]){
 shadow(x,z,1.83,1.68,.023,.7)
 cyl(x,.55*r,z,r,.83*r,1.1*r,streetWood,oak)
 cyl(x,1.65*r,z,.83*r,r,1.1*r,streetWood,beam)
 for(let y of [.24,1,1.95])cyl(x,y*r,z,(y===1?1.01:.89)*r,(y===1?1.01:.89)*r,.06,lit,0x443832)}
 for(let i=0;i<5;i++){
 const x=2.37+(i%3)*.75,y=i<3?.332:.98
 box(x,y,-8.43,.721,.635,.619,streetWood,oak)
 for(let sign of [-1,1])box(x,y+.269*sign,-8.1,.732,.073,.054,streetWood,beam)
 box(x,y,-8.086,.818,.067,.041,streetWood,beam,0,0,.658)}
 piece(new T.TorusGeometry(.682,.05,7,44),streetWood,beam,3.42,.69,-7.93,.18)
 for(let i=0;i<7;i++)box(3.42,.69,-7.93,.034,1.39,.036,streetWood,beam,0,0,i*pi/7,.18)
 cyl(3.42,.69,-7.93,.104,.104,.25,streetWood,oak,pi/2)
 shadow(3.13,-8.47,4.3,2.26,.023,.8)
 for(let j=0;j<350;j++){
 const x=1.69+rand()*8.04,z=-4.7-rand()*3.92,r=.023+rand()**3*.086
 lump(x,.002,z,r,r*.49,r*.695,streetStone,rand()<.6?0x826845:0x75655a)}
 // Hanging rope loops
 for(let i=0;i<5;i++){
 piece(new T.TorusGeometry(.162+i*.011,.011,6,22).scale(.79,1.82,1),timber,0xefbe78,-2.024,2.47,-3.993+i*.018,0,.21,i*.046)}
 // Shoes on pegs and small repair orders
 function shoe(x,y,z,r,roll){
 const g=new T.TorusGeometry(r,.024,6,26,pi*1.52)
 g.scale(1,1.19,.48);g.rotateZ(pi*.746+roll)
 piece(g,metal,0x95908a,x,y,z)
 cyl(x,y+r*1.01,z-.03,.017,.017,.132,metal,iron,pi/2)
 for(let i=0;i<7;i++){
 const a=roll+pi*(.84+.22*i)
 cyl(x+r*Math.cos(a),y+1.19*r*Math.sin(a),z+.014,.009,.009,.004,flat,0x15110e,pi/2,0,6)}}
 box(-3.01,2.73,-4.177,2.55,.203,.119,timber,oak)
 for(let i=0;i<6;i++)shoe(-4.02+i*.388,2.62,-4.044,.121+rand()*.03,rand()*.37-.18)
 for(const x of [-1.74,1.74])for(let j=0;j<2;j++)shoe(x,1.59+j*.39,-4.109,.127,rand()*.27-.145)
 box(-1.54,.079,-.586,.66,.128,.512,timber,oak)
 for(let d of [-1,1]){
 box(-1.54+d*.312,.18,-.586,.04,.19,.51,timber,beam)
 box(-1.54,.18,-.586+d*.24,.635,.19,.042,timber,beam)}
 for(let j=0;j<47;j++){
 const x=-1.74+rand()*.4,z=-.73+rand()*.31,y=.153+j*.0019
 cyl(x,y,z,.01,.001,.137,metal,0x837c71,0,pi/2,6)
 cyl(x-.065,y,z,.02,.02,.011,metal,0xaaa297,0,pi/2,6)}
 shadow(-1.54,-.61,1.03,.93)
 for(let j=0;j<1;j++)box(3.98,.982+j*.092,-3.78,.396,.088,.48,brick,[0x742e21,0x27403a,beam,0x7e4224][j],.016,j*.113)
 for(let s of [-1,1]){
 box(3.17+s*.161,.954,-3.42,.31,.046,.432,flat,0xead6b0,.008,0,s*.062)
 for(let i=0;i<10;i++)box(3.17+s*.161,.988,-3.57+i*.033,.172+rand()*.059,.003,.006,flat,beam)}
 cyl(2.61,1.279,-3.65,.022,.028,.68,metal,brass)
 cyl(2.61,.97,-3.65,.114,.165,.075,metal,brass)
 box(2.61,1.57,-3.65,.674,.027,.034,metal,brass)
 for(let s of [-1,1]){
 const x=2.61+s*.27
 cyl(x,1.21,-3.65,.144,.083,.056,metal,brass)
 for(let k of [-1,1])box(x+.053*k,1.4,-3.65,.008,.361,.008,metal,brass,0,0,k*.32)}
 function lamp(x,y,z){
 for(let j=y+.23;j<3.42;j+=.114)piece(new T.TorusGeometry(.047,.009,5,10).scale(.73,1.6,1),metal,iron,x,j,z,0,j%.228<.114?0:pi/2)
 cyl(x,y,z,.106,.106,.298,lit,0xffca6a)
 for(let j=0;j<6;j++)box(x+.112*Math.sin(j*pi/3),y,z+.112*Math.cos(j*pi/3),.018,.341,.018,metal)
 cyl(x,y+.205,z,.052,.175,.131);cyl(x,y-.167,z,.142,.119,.058)
 halo(x,y,z,.99,0xffaa4d,.53)
 light(x,y,z,0xffa250,1.64,4)}
 lamp(-2.33,2.34,-2.96);lamp(-1.87,2.54,3.26)
 scene.add(new T.HemisphereLight(0xc4cedb,0xad927a,.345))
 light(3.59,2.2,-4.75,0xf0f4ff,6.8,6)
 light(5.46,2.51,-1.18,0xd9ebff,6.21,6)
 light(0,2.24,5.43,0xffdda4,10.6,6)
 light(-1.4,2.7,.7,0xffb574,1.32,4.8)
 // Software renderers can bake static diffuse lights into the scenery once.
 const lights=scene.children.filter(o=>o.isPointLight)
 for(const [m,geos] of batches){
 const geometry=mergeGeometries(geos)
 if(m===streetStone||m===streetWood){
 const {position,normal,color}=geometry.attributes
 for(let k=0;k<position.count;k++){
 const l=.46+.35*Math.min(1,position.getY(k)*.52)+.16*normal.getZ(k)+.19*normal.getY(k)
 color.setXYZ(k,l*color.getX(k),l*color.getY(k),l*color.getZ(k))}
 }
 geos.forEach(g=>g.dispose())
 let material=m
 if(software&&!m.isMeshBasicMaterial){
 const {position,normal,color}=geometry.attributes
 const point=new V(),N=new V(),L=new V()
 for(let i=0;i<position.count;i++){
 point.fromBufferAttribute(position,i);N.fromBufferAttribute(normal,i)
 let r=.060+.009*N.y,g=.052+.018*N.y,b=.048+.031*N.y
 for(const bulb of lights){
 L.subVectors(bulb.position,point)
 const d=L.length()
 if(d>=bulb.distance)continue
 const diffuse=Math.max(0,N.dot(L)/d)
 const energy=bulb.intensity*diffuse*(1-(d/bulb.distance)**4)**2/(pi*Math.max(.05,d**1.65))
 r+=bulb.color.r*energy;g+=bulb.color.g*energy;b+=bulb.color.b*energy}
 color.setXYZ(i,r*color.getX(i),g*color.getY(i),b*color.getZ(i))}
 if(m.map)m.map.anisotropy=1
 material=new T.MeshBasicMaterial({map:m.map,vertexColors:true})
 }
 scene.add(new T.Mesh(geometry,material))
 }
 const dust=new T.BufferGeometry(),pts=[],colors=[]
 for(let i=0;i<300;i++){
 pts.push(rand()*8-4,rand()*3.5,rand()*7-3.5)
 colors.push(.85,.65,.31)}
 dust.setAttribute('position',new T.Float32BufferAttribute(pts,3));dust.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 const motes=new T.Points(dust,new T.PointsMaterial({size:.023,map:glow,vertexColors:true,transparent:true,opacity:.62,depthWrite:false}))
 scene.add(motes)
 const sparks=new T.BufferGeometry(),sparksPos=new T.Float32BufferAttribute(new Float32Array(135),3)
 sparks.setAttribute('position',sparksPos)
 scene.add(new T.Points(sparks,new T.PointsMaterial({size:.016,color:0xffad47})))
 return t=>{
 yard.update(t);clock.value=t;const working=document.getElementById('working')?1:0;motes.position.y=.13*Math.sin(t*.47)
 for(let i=0;i<45;i++){
 const a=(t*(.5+.24*Math.cos(i))+i*.3351)%1
 sparksPos.setXYZ(i,Math.cos(i*74)*.79+.065*Math.sin(t*3+i),.86+a*(1+working*.6),-2.78-.14*Math.sin(i))}
 sparksPos.needsUpdate=true
 fire.intensity=7.8+working*(4+3*Math.sin(t*10))+.64*Math.sin(12*t)+.42*Math.sin(18.4*t)
 blaze.material.opacity=.56+.055*Math.sin(12*t)
 }
}
