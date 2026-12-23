import {air,framing,masonry} from './reconstruction'
import {buildFurnishings} from './furnishings'
import {buildTerrain} from './terrain'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {daylight,lightWorkshop} from './lighting'
import {canvasTex,flames,seeded,surfaces} from './surfaces'
import {disposeScene, type WorkshopDefinition} from './room'
import {hang} from './broadside'
import {furnishings,showcase} from './exhibits'
import {strawKnight} from './trial'

export const mountRiverGate: WorkshopDefinition['mount'] = context => {
 const {scene,camera,root,software,equipment,signal,sword,style,player,sound,save}=context
 const animate=interior(scene,software,equipment,signal)
 if(equipment.poster)hang(scene,equipment.poster.at)
 const steam=furnishings(scene,equipment.market?.at)
 const display=equipment.display && showcase(scene,sword,style)
 const trial=equipment.knight && strawKnight(scene,camera,root,sword,style,player,sound,save,equipment.knight.at)
 return {
   trial,
   exhibit(items){display?.(items)},
   update(ms){animate(ms*.001,player().shift?.minute ?? 420);steam(ms*.001);trial?.update(ms)},
   dispose(){disposeScene(scene)}
 }
}

function interior(scene:T.Scene,software:boolean,equipment:WorkshopDefinition['equipment'],signal:AbortSignal){
 const rand=seeded(587),pi=Math.PI
 const {timber,brick,metal,flat,lit,shade,glow}=surfaces()
 const oak=0xdba57c,beam=0x9c7352,rock=0x878179,iron=0x484748,brass=0xa4794d
 const batches=new Map()
 function piece(g,m,c,x,y,z,rx=0,ry=0,rz=0){
 const {position:a,normal:n,uv}=g.attributes
 // Keep shared vertices through the lighting bake. Rounded boxes and stones
 // already carry face normals, so give their triangles a sequential index.
 if(!g.index)g.setIndex(Array.from({length:a.count},(_,i)=>i))
 const color=new T.Color(c),colors=new Float32Array(a.count*3),u=rand(),v=rand()
 const wood=m===timber
 const dims=g.parameters
 const alongZ=wood&&dims?.depth>Math.max(dims.width,dims.height)
 const vertical=wood&&dims?.height>dims?.width
 for(let i=0;i<a.count;i++){
 const X=a.getX(i),Y=a.getY(i),Z=a.getZ(i)
 const up=Math.abs(n.getY(i))>.65,side=Math.abs(n.getX(i))>.65
 const A=side?Z:X,B=up?Z:Y
 uv.setXY(i,u+(wood?(alongZ?(side?Y:X):vertical?A:B)*.69:A*.41),v+(wood?(alongZ?Z:vertical?B:A)*.37:B*.41))
 color.toArray(colors,i*3)}
 g.setAttribute('color',new T.BufferAttribute(colors,3))
 if(rz)g.rotateZ(rz)
 if(rx)g.rotateX(rx)
 if(ry)g.rotateY(ry)
 g.translate(x,y,z)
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
 const o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,side:T.DoubleSide,transparent:true,forceSinglePass:true,depthWrite:false}))
 o.position.set(x,y,z);o.rotation.y=ry;scene.add(o);return o}
 function shadow(x,z,w,d,y=.012,opacity=.91){
 const o=plane(shade,x,y,z,w,d);o.rotation.x=-pi/2;o.material.opacity=opacity}
 function halo(x,y,z,size,color,opacity){
 const o=new T.Sprite(new T.SpriteMaterial({map:glow,color,opacity,depthWrite:false,blending:T.AdditiveBlending}))
 o.position.set(x,y,z);o.scale.setScalar(size);scene.add(o);return o}
 function light(x,y,z,c,power,range){
 const l=new T.PointLight(c,power,range,1.65);l.position.set(x,y,z);scene.add(l);return l}
 const sun=daylight(scene)
 const {yard,rubble,hearthLight}=buildTerrain({scene,sun,software,timber,glow,rand,box,flat,lump,brick})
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
 shadow(x,s*4.29,1.05,1.17)
 if(s>0)shadow(x-.24,3.46,.76,3.4,.013,.48)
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
 box(0,.37,-3.63,2.35,.76,1.51,rubble,0x675445)
 box(0,1.44,-4.075,2.35,1.59,.42,rubble,0x231c18)
 box(0,.745,-3.53,2.68,.138,1.67,brick,0x493e35,.024)
 for(let x of [-1.066,1.066]){
 box(x,1.375,-3.635,.208,1.192,1.275,rubble,0x755743)
 box(x,1.475,-3.03,.074,1.38,.074,metal,iron)}
 const fallback=new T.Group()
 const hoodIron=metal.clone()
 scene.add(fallback)
 if(!software)masonry(scene,fallback,timber,signal)
 framing({box,cyl,piece,timber,metal,iron,beam,oak,brick,rand,software,lit,halo})
 const hood=new T.CylinderGeometry(.39,1,1.08,4,1,false,pi/4)
 hood.scale(1.92,1,1.21)
 piece(hood,hoodIron,0x362d28,0,2.63,-3.62)
 box(0,2.073,-3.62,2.77,.149,1.763,hoodIron,iron,.019)
 box(0,3.418,-3.62,1.06,.77,.685,hoodIron,0x292324)
 for(let x=-1.27;x<1.34;x+=.19)cyl(x,2.072,-2.73,.018,.018,.034,hoodIron,0x87817a,pi/2,0,8)
 for(let i=0;i<110;i++){
 let x=rand()*1.86-.93,z=-2.88-rand()*.47
 lump(x,.82+rand()*.07,z,.1,.069,.081,rand()<.32?lit:brick,rand()<.5?0xe43f08:0x482016)}
 for(let i=0;i<90;i++){
 const x=rand()*1.65-.825,z=-3.42+rand()*.48
 lump(x,.865+rand()*.035,z,.057,.024,.044,lit,rand()<.28?0xffba47:0xc92c04)}
// Charcoal fines, spent clinker and pale ash at the work edge.
 if(!software)for(let j=0;j<150;j++){
 const x=(rand()-.5)*2.83,z=-2.69+rand()**2*1.38
 const y=Math.abs(x)<1.47&&z< -1.84?.037:.005
 const r=.009+rand()**4*.044
 lump(x,y,z,r,.45*r,.74*r,brick,rand()<.28?0xaaa49a:0x2a2622)}
 const drift=software?null:air(scene,glow,sun.outside)
 const clock=flames(scene,0,.81,-3.26)
 const fire=light(0,1.26,-2.78,0xff7826,8,6)
 const blaze=halo(0,1.18,-2.7,3.6,0xff6515,.58)
 shadow(0,-3.04,5,2.4)
 buildFurnishings({piece,software,shadow,box,cyl,timber,beam,oak,metal,iron,brick,brass,lump,rand})
 // Forging station
 if(equipment.forge){
   // The anvil face sits two centimetres to the right of its label.
   const [x,,az]=equipment.forge.at,ax=x+.02
   shadow(ax,az,2.2,1.8)
   shadow(ax-.36,az-.24,1.86,1.23,.013,.62)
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
 }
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

 // Crooked plaster houses on both faces of the lane
 const streetWood=new T.MeshBasicMaterial({map:timber.map,vertexColors:true})
 const streetStone=new T.MeshBasicMaterial({map:rubble.map,vertexColors:true})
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
 const lights=lightWorkshop({fallback,hoodIron,scene,sun,software,piece,metal,iron,cyl,lit,box,halo,light,batches,streetStone,streetWood})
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
 return (t:number,minute:number)=>{
 lights.update(minute)
 drift?.(t);yard.update(t);clock.value=t;const working=document.querySelector('#working:not(.dawn)')?1:0;motes.position.y=.13*Math.sin(t*.47)
 for(let i=0;i<45;i++){
 const a=(t*(.5+.24*Math.cos(i))+i*.3351)%1
 sparksPos.setXYZ(i,Math.cos(i*74)*.79+.065*Math.sin(t*3+i),.86+a*(1+working*.6),-2.78-.14*Math.sin(i))}
 sparksPos.needsUpdate=true
 fire.intensity=10.8+working*(4+3*Math.sin(t*10))+.64*Math.sin(12*t)+.42*Math.sin(18.4*t)
 fire.intensity+=.88*Math.sin(6.3*t+Math.sin(4.9*t))
 lights.pulse.value=fire.intensity/8-1
 hearthLight.value=fire.intensity/9
 blaze.material.opacity=.56+.055*Math.sin(12*t)
 }
}
