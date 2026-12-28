import {planInteriors} from './rooms.js'
import {Scenario,item,pos,round,rng,dist2,roadDist,size} from './world.js'

// North is -Z. Reserve the whole plot, including space at the ends to
// turn around. The terrain, planting, wild vegetation and map share it.
const field={
  x:-76,z:40,
  edge(x,z){return Math.max(Math.abs(x-this.x),Math.abs(z-this.z))-18}
}
field.rows=Array.from({length:14},(_,i)=>Array.from({length:25},(_,j)=>
  pos(field.x+(i-6.5)*2.4,field.z+(j-12)*1.35)))
const camps={west:pos(-54,206),east:pos(54,197)}
const {west,east}=camps
const half=336,side=2*half+1
const pads=Object.values(camps)
const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
const rise=(d,start,end)=>smooth((d-start)/(end-start))
function relief(x,z){
  const hill=(cx,cz,w,d)=>smooth(1-((x-cx)/w)**2-((z-cz)/d)**2)
  const ax=Math.abs(x),edge=Math.max(ax,Math.abs(z))
  // The streets sit on the lip of a broad terrace. Coming up from the
  // south or either wash reveals rooftops before it reveals the plaza.
  const south=rise(z,52,96)+rise(z,119,171)
  const flank=rise(ax,68,112)+rise(ax,112,170)
  let h=-9.5*south
  h-=2.7*hill(61,56,15,58)+2.4*hill(-59,94,18,41)
  // Radio Hill stands above the pass, a step down from the town.
  h-=4.8*rise(-z,39,57)+10.2*rise(-z,80,108)
  h-=2*hill(44,-115,12,36)+8*rise(-z,130,199)
  // Break up the long descent and the approach to the extraction fork.
  h+=7.5*hill(-4,-172,108,30)+5*hill(14,-259,52,18)-2*hill(-18,-274,15,36)
  h-=7.5*flank*(1-.32*rise(Math.abs(z),66,121))
  h-=3.2*hill(-103,-31,24,59)+3.9*hill(106,12,30,67)
  // Both squads start in a hollow, with two tracks out to the camps.
  h-=7*rise(z,270,301)*(1-rise(ax,24,58))
  h+=4.5*hill(0,227,27,62)
  h-=8*rise(ax,183,284)
  h+=rise(ax,95,192)*(2.6*Math.sin(.058*x+.031*z)+1.7*Math.cos(.084*z))
  h+=.13*Math.sin(.18*x-.037*z)+.095*Math.cos(.21*z+.06*x)
  h+=rise(edge,72,118)*(.52*Math.cos(.19*x+.14*z)+.4*Math.sin(.23*z))
  // Keep the craggy skyline outside the playable ground.
  h+=rise(edge,half,half+66)*(36+9*Math.sin(.029*x-.017*z)+7*Math.cos(.073*x+.044*z)+4*Math.sin(.123*z-.109*x))
  h=-3.6+(h+3.6)*rise(field.edge(x,z),0,16)
  for(const camp of pads)
    h=-19+(h+19)*rise(Math.max(Math.abs(x-camp.x)-17,Math.abs(z-camp.z)-14),0,10)
  return h
}

// Sample once at the render grid's two-metre pitch. Use the same diagonal
// as the renderer and the projectile sweep, including on steep approaches.
let elevations
function prepareTerrain(rooms){
  if(elevations)return
  elevations=new Float32Array(side*side)
  for(let j=0;j<side;j++)for(let i=0;i<side;i++)
    elevations[i+j*side]=relief((i-half)*2,(j-half)*2)
  // Level each foundation, then grade its apron into the hillside. The
  // actual ground triangles carry feet, pathfinding, floors and bullets.
  for(const o of rooms){
    const {w,d}=size(o),a=w/2+2,b=d/2+2
    const y=o.z>=-43&&o.z<=32?0:o.z>=-80&&o.z<=-54?-4.8:relief(o.x,o.z)
    for(let j=Math.floor((o.z-b-4)/2);j<=(o.z+b+4)/2;j++)
      for(let i=Math.floor((o.x-a-4)/2);i<=(o.x+a+4)/2;i++){
        const k=i+half+(j+half)*side
        const f=rise(Math.max(Math.abs(i*2-o.x)-a,Math.abs(j*2-o.z)-b),0,4)
        elevations[k]=y+(elevations[k]-y)*f
      }
  }
}
function height(x,z){
  if(Math.max(Math.abs(x),Math.abs(z))>half*2)return relief(x,z)
  x=x*.5+half;z=z*.5+half
  let i=Math.min(side-2,Math.floor(x)),j=Math.min(side-2,Math.floor(z)),u=x-i,v=z-j,d=1
  if(u+v>1){i++;j++;u=1-u;v=1-v;d=-1}
  const k=i+j*side,h=elevations[k]
  return h+u*(elevations[k+d]-h)+v*(elevations[k+d*side]-h)
}
const sierra={field,bound:half,span:2*half+36,sight:260,sniperRange:220,height,arid:true}
export const siestaName='Siesta Village'

export function siestaMap(){
  const m=new Scenario(siestaName,7129,sierra)
  m.camps=camps
  m.intel=[
    {id:-2,code:'A',name:'Hacienda',file:'Ledger',x:-47,z:-.5},
    {id:-3,code:'B',name:'Mercado',file:'Manifest',x:43,z:-24},
    {id:-4,code:'C',name:'Radio Hill',file:'Codes',x:-20,z:-74}
  ]
  const add=(k,x,z,r=0,s=1)=>{const o=item(k,x,z,r,s);m.items.push(o);return o}
  const group=(k,points)=>{for(const p of points)add(k,...p)}
  const patrol=(x,z,a,b)=>{add('patrol',x,z).to=pos(a,b)}
  const lookout=(x,z,r)=>{add('guard',x,z,r).lookout=true}
  // The first line carries power between the pueblo and the relay.
  m.roads=[
    [[-6,75],[-5,55],[1,48],[-2,43],[-3,40],[-3,28],[-3,8],[-3,-12],[-3,-35],[-6,-49],[-6,-72],[0,-91],[8,-101]],
    [[-16,348],[-15,310],[-24,297],[-33,278],[-32,260],[-45,237],[-47,211],[-55,193],[-50,180],[-48,173],[-46,155],[-59,123],[-66,98],[-67,75]],
    [[-46,155],[-27,147],[-21,135],[-19,120],[-26,104],[-27,85],[-19,77],[-6,75]],
    [[14,348],[15,310],[25,294],[42,271],[38,247],[46,225],[52,211],[53,190],[50,180],[52,170],[50,153],[25,143],[13,128],[5,109],[-5,98],[-6,75]],
    [[-6,75],[12,81],[28,76],[38,64],[39,48],[32,31],[31,9],[31,-7],[31,-29],[23,-40],[11,-47],[-6,-49]],
    [[-67,75],[-55,63],[-53,49],[-52,31],[-47,21],[-47,11]],
    [[50,153],[50,139],[64,119],[69,95],[63,72],[59,52],[64,31],[62,5],[59,-19],[61,-45],[49,-68],[29,-80],[0,-91]],
    [[-19,77],[-31,60],[-37,41],[-47,21],[-27,19],[-3,17],[14,17],[31,19],[64,31]],
    [[-67,75],[-89,66],[-100,58],[-100,24],[-91,15],[-87,0],[-67,-4],[-46,-4],[-24,-5],[-3,-5],[16,-7],[31,-7],[59,-9]],
    [[-67,-4],[-65,-24],[-55,-39],[-39,-45],[-24,-55],[-6,-49]],
    [[-27,19],[-24,-5],[-24,-24],[-22,-39],[-24,-55],[-25,-66]],
    [[-65,-24],[-42,-24],[-24,-24],[-3,-25],[18,-25],[31,-29],[59,-29]],
    [[-55,-39],[-64,-65],[-59,-86],[-42,-94],[-20,-96],[0,-91]],
    [[-39,-45],[-45,-62],[-37,-78],[-20,-85],[0,-91]],
    [[8,-101],[7,-122],[-4,-148],[-5,-173],[8,-197],[8,-221],[7,-241],[15,-262],[28,-290],[28,-305],[18,-319],[12,-324],[9,-348]],
    [[-20,-96],[-26,-115],[-39,-139],[-36,-172],[-18,-207],[7,-241]],
    [[29,-80],[38,-97],[45,-111],[47,-132],[43,-166],[32,-203],[7,-241]],
    [[7,-241],[-12,-261],[-18,-284],[-13,-303],[2,-313],[18,-319]]
  ].map(line=>line.map(([x,z])=>pos(x,z)))
  add('alpha',-15,310).heading=-.44
  add('bravo',15,310).heading=.43
  add('extract',12,-324)
  for(const site of m.intel)add('desk',site.x,site.z-2).code=site.code

  // The two exits from the hollow and broken cover along the farm tracks.
  group('rock',[[-24,312,0,1.6],[-8,305,0,1.7],[-5,301,0,1.8],[0,303,1,2],
    [6,303,0,1.9],[10,300,1,1.4],[23,310,1,1.65],[-32,300,0,1.48],[34,297,0,1.6],
    [-39,279,1,1.8],[-20,267,0,1.3],[14,281,0,1.8],[36,270,1,1.4],[51,249,1,1.7],
    [-43,253,0,1.7],[-51,235,1,1.45],[-31,228,1,1.1],[31,236,0,1.55],[54,222,0,1.4],
    [-31,144,0,1.45],[-17,146,1,1.84],[-14,145,0,1.13],[6,141,0,1.68],
    [-42,135,0,1.49],[-36,132,0,.78],[-28,131,1,1.05],[-13,132,0,.76],[-11,131,1,1.24],
    [28,134,1,1.55],[35,131,0,.71],[45,130,0,1.12],[1,127,0,1.51],[4,126,0,.94],
    [-42,111,0,1.7],[-38,110,1,.95],[-13,110,0,1.07],[20,108,1,1.25],[51,106,1,1.5],
    [-61,89,0,1.8],[-52,74,1,1.45],[68,79,0,1.68]])
  group('bush',[[-21,304],[-9,302],[12,302],[25,306],[-36,279],[-50,239],[41,251],[33,237],[-32,143],[-16,144],
    [-30,133],[6,139],[29,132],[34,133],[44,128],[24,109],[-15,112],[-35,111]])
  group('cactus',[[-11.7,307],[6,307,2,1.22],[-30,295,1,.87],[28,294,2,1.25],
    [-34,138],[-11,146,0,.74],[30,139],[48,131,2,1.16],[-43,115]])
  group('wall',[[-23,132,0,.77],[18,133,0,.79],[-5,129,0,.76],[-39,102,1,.9],[14,102,0,.85]])

  // Overlapping outcrops run to the boundary. Both gaps in the south
  // lead through a camp. The three exit trails converge at North Pass.
  // Rocks block both movement and vaulting.
  const stone=rng(94)
  function spur(x0,z0,x1,z1){
    const n=Math.ceil(Math.hypot(x1-x0,z1-z0)/11)
    for(let j=0;j<=n;j++){
      const t=j/n
      const x=round(x0+(x1-x0)*t),z=round(z0+(z1-z0)*t+3*(stone()-.5))
      add('rock',x,z,j%2,round(4.5+stone()*2.6))
    }
  }
  spur(-half,214,-212,173);spur(-212,173,-143,199);spur(-143,199,-65,174)
  spur(-31,174,4,201);spur(4,201,34,173)
  spur(70,173,171,135);spur(171,135,half,209)
  spur(-half,-186,-174,-256);spur(-174,-256,-16,-242)
  spur(31,-242,182,-187);spur(182,-187,half,-252)
  // The final fork lies in the lee of the pass. Close the shoulders of
  // the landing zone so either roadblock can defend the last approach.
  spur(-48,-247,-30,-half);spur(66,-236,45,-half)

  // Keep the tents, supplies and patrol routes together at each fork.
  const camp=(point,k,items)=>group(k,items.map(([x,z,...args])=>[point.x+x,point.z+z,...args]))
  camp(west,'tent',[[-5,5,1],[-7,-4,1,1.2]])
  camp(east,'tent',[[-8,1],[7,-7,3,1.2]])
  camp(west,'truck',[[0,-7,1]])
  camp(east,'truck',[[5,5,2]])
  camp(west,'crate',[[-1,1],[0,9,1],[13,-1,1],[-6,-10]])
  camp(east,'crate',[[-7,8,1],[3,-2,1],[-5,-8]])
  camp(west,'barrier',[[3,12],[10,7],[5,-5]])
  camp(east,'barrier',[[-1,9],[-10,-4],[3,-11]])
  camp(west,'guard',[[3,10,2],[-2,-3,1]])
  camp(east,'guard',[[0,6,2],[2,-7,3]])
  lookout(west.x+11,west.z+1,2);lookout(east.x-9,east.z+5,2)
  patrol(west.x-12,west.z+3,west.x-13,west.z-14)
  patrol(east.x-22,east.z+12,east.x-7,east.z+5)
  lookout(-45,167,2);lookout(52,165,2)
  patrol(-76,222,-44,218);patrol(48,213,78,202)
  group('guard',[[-52,185,2],[57,183,2]])
  camp(west,'bush',[[-1,10],[-9,0]])
  camp(east,'bush',[[-16,7],[3,10],[6,-11]])
  group('rock',[[-2,93,0,1.5],[-1,91,0,1.19],[16,90,1,1.44],[-12,69,1,1.16],
    [-41,58,1,1.37],[-42,55,0,1.02],[20,51,1,1.55],[23,52],[51,42,0,1.52],
    [-8,50,1,.86],[2,55,0,1.3],[-27,39,1,1.35],[-26,36],[17,38,1,.88]])
  group('bush',[[-12,71],[21,54],
    [-39,56],[-29,40],[-21,40],[2,52],[50,45],[9,43],[-17,33]])
  group('fence',[[-56,42,1],[-50,30],[-43,30],[52,35,1],[52,29,1],
    [-77,18,1],[-77,12,1],[-77,6,1],[55,39],[62,39]])

  // Stagger the cover so each bend has to be cleared from a new angle.
  group('rock',[[-43,188,0,2.1],[44,184,0,2.2],[-54,163,0,2.3],[58,157,1,1.9],
    [-28,113,1,2.2],[8,102,1,2.1],[-47,78,1,2.25],[30,66,0,1.9],
    [-6,-137,0,1.8],[-15,-185,1,2.6],[13,-189,0,1.8],[6,-270,0,2.4]])
  group('adobe',[[-50,192],[-44,177],[56,179],[46,161],[27,46],[34,46],
    [-12,48],[-5,48],[3,43],[6,-212],[18,-264],[-11,-274],
    [-55,27,1],[-55,34,1],[-26,42,1],[-26,35,1]])
  // Cross patrols watch the farm, the wash and the bends in the road.
  patrol(-54,120,-18,104);patrol(19,93,54,82)
  lookout(-66,66,2);lookout(64,62,2)
  patrol(-96,48,-96,23);patrol(77,29,75,-9)
  group('guard',[[-63,21,3],[64,-14,1]])

  // South roadblock. The east and west lanes lead to different courtyards.
  group('barrier',[[-8,36],[-1,35],[3,35],[-5,30],[7,31,1]])
  group('tent',[[11.5,89.5]])
  group('barrier',[[-7,91],[1,89],[13,96]])
  group('crate',[[6,86],[16,93]])
  lookout(-3,87,2)
  patrol(18,85,-15,81)
  group('truck',[[-11,30,2]])
  group('crate',[[4,28],[-14,34]])
  group('guard',[[-8,34,2],[4,33,2]])
  patrol(-17,24,7,24)
  lookout(-2,28,2)

  // A · Distillery. A vaulted loading wall on the south, two offset
  // gates on the sides, a blind barrel yard and a narrow north exit.
  group('bodega',[[-58,7,1],[-47,-1.3],[-37,-14,1],[-54,-15]])
  group('posada',[[-37,9,3]])
  group('kiln',[[-60.8,-.5]])
  group('adobe',[[-72,7,1],[-72,0,1],[-72,-10,1],[-67,17],[-64.75,8,1],[-62,16],[-54,16],[-40,16],[-32,14,1],[-32,2,1],
    [-44,-19],[-61,-19],[-64,-12,1],[-31.5,-20]])
  group('wall',[[-47,16,0,.96],[-50,9,1,.92],[-40,1,1],[-56,-7],[-43,-8],[-37,24,0,.91]])
  group('crate',[[-53,12],[-43,11],[-44.48,3.3],[-52,-9,1],[-32,-8],[-57,19]])
  group('truck',[[-44.5,-11.9,0]])
  group('guard',[[-53,6,1],[-43,7,2],[-35,4,1],[-43.45,-1.09,3]])
  lookout(-44,14,2)
  patrol(-60,-5,-31,-5)
  patrol(-66,14,-66,-14)
  group('palm',[[-59,14],[-34,15,0,1.28],[-55.5,-2.8],[-62,-20]])

  // Plaza and church. A low fountain gives the crossing a covered middle
  // stop. Parallel back lanes run the length of the central street.
  group('casa',[[-18,28,2],[18,26,2],[25,13,1],[-17,11],[-14,-9.4,1],
    [7,12,1],[-18,-30],[-13,-40],[9.25,-36,3],[19,-33,2],[-32,-31,1],
    [44,18,2],[53,3,3],[69,-13,3],[52,-37],[18,-54,1]])
  group('posada',[[-12,2,1],[17,4,2],[-14,-19,1],[23,-15,1],[42,-35],[-37,-40]])
  add('iglesia',8,-17)
  add('fountain',7,-2)
  group('kiosk',[[15,-12,1],[17,-18,3],[-18,-3,2],[25,3,2]])
  group('wall',[[-8,19],[12,21],[22,20],[-6.8,-7],[0,-16,1],[12.9,-8.36],
    [3,-30],[-14,-34],[23.75,-28],[2,-40,1],[-30,-23,1],[27,25],[44,25]])
  // A dogleg by the church closes the view along Calle Real from the pass.
  add('adobe',-4,-33)
  group('crate',[[-19,18],[6,20],[20,9],[0,1],[-6,-14],[15,-23],[3,-34],[-7,-39]])
  group('truck',[[0,10,0],[24,-4,1],[-22.5,-24,1]])
  group('palm',[[11,2,0,1.2],[1,-6],[0,-23],[16,21],[-20,23],[-8,-25],[29,16]])
  group('guard',[[12,-6,2],[-6,-23,1]])
  patrol(-22,12,-23,-20);patrol(28,-3,6,-5)
  // B · Mercado. The loading alley behind the shops is open at both
  // ends. The nearest rifleman is masked by an awning from the square.
  group('bodega',[[43,-25],[44,3]])
  group('casa',[[53,-18,3],[38.5,-5.55,1],[54,13,1]])
  group('kiosk',[[35,-13],[41,-11],[48,-14,1],[34,-21,1],[46,-17.6,1]])
  group('adobe',[[35,-36],[28,-40],[51.6,-26.8,1],[32,-17,1,.82],[47.75,-6],[57,-9,1,.85]])
  group('wall',[[41,-13,0,.75],[52,-10,0,.8],[35,-26,1,.88],[56,-25,1]])
  group('crate',[[36,-16],[46,-20],[50,-2],[34,6],[51,-8]])
  group('barrier',[[29,1],[33,-3]])
  group('truck',[[58,-3,2]])
  group('palm',[[34.48,-8.9],[52,-28],[60,4],[66,16,0,1.27]])
  group('guard',[[43,-15,2],[39.84,-24,1],[37,-22,1],[49,-11,1],[28,-19,0]])
  patrol(29,14,29,-12);patrol(61,-28,61,0)
  lookout(46,-30,1)

  // C · Radio relay. The west path reaches the mast behind the generator shed.
  group('rock',[[-35,-55,0,1.72],[-31,-51,1,1.45],[-38,-58,0,1.06],
    [-13,-49,0,1.43],[2,-47,1,1.58],[6,-48,1,1.18],[29,-49,0,1.85],
    [37,-63,0,1.76],[-42,-74,1,1.52],[-42,-70,0,1.68],[3,-80,0,1.4]])
  group('bush',[[-30,-47],[-39,-56],[-40,-60],[4,-50],[-14,-47],[26,-53],[-41,-76]])
  add('mast',-30,-70)
  group('bodega',[[-20,-75],[-10,-65,1]])
  group('tent',[[-32,-61,1],[8,-62,1]])
  group('adobe',[[-35,-69,1],[-31,-76],[-17,-60],[-24,-60,0,.81],
    [-8,-75],[-4,-68,1],[-8,-56],[-15,-56],[2,-59,1]])
  group('wall',[[-28,-65,1,.9],[-15,-69,1,.82],[-26,-56],[-2,-53],[6,-55],[13,-64,1]])
  group('barrier',[[-21,-55],[0,-68,1],[2,-73],[-6,-77],[-18,-81]])
  group('crate',[[-23,-69],[-23,-64],[-28,-73],[-16,-57],[-1,-57],[5,-66],[12,-57]])
  add('armor',-3,-61,0)
  group('guard',[[-20,-62,2],[-22.5,-75.4,2],[-25,-69,3],[-9,-72,0],[1,-56,2]])
  lookout(-21,-57,2);lookout(8,-57,2)
  patrol(-38,-67,-38,-83);patrol(-27,-81,-8,-81)

  // North Pass and the two arms of the final fork. Guards face back
  // down the tracks so a sprint along the outer edge still draws fire.
  group('truck',[[1,-224,2],[35,-296,1]])
  group('tent',[[16,-227,1],[19,-299]])
  group('barrier',[[5,-220],[12,-221],[9,-226],[14,-231],[-3,-219],
    [24,-291],[31,-293],[38,-293],[26,-298],[18,-294]])
  group('crate',[[-5,-223],[10,-224,1],[16,-221],[32,-301,1],[23,-301],[15,-296]])
  group('guard',[[5,-222,2],[12,-228,3],[24,-294,2],[34,-298,1]])
  lookout(13,-225,2);lookout(30,-295,2)
  patrol(-15,-223,-3,-234);patrol(36,-275,40,-300)
  patrol(-37,-153,4,-150);patrol(44,-173,7,-172)
  lookout(-21,-205,2);lookout(29,-204,2)
  lookout(4,-251,2);patrol(-4,-246,20,-244)
  group('rock',[[-10,-98,1,1.5],[-9,-95,0,1.78],[29,-106,1,1.55],
    [1,-116,0,1.45],[23,-115,1,1.76],[-7,-126,0,1.5],[6,-132,0,1.46],
    [11,-134,1,1.19],[40,-126,1,1.62],[44,-133,0,1.18],[13,-149,0,1.68],
    [-20,-162,1,1.7],[3,-170,0,1.3],[-34,-189,1,1.7],[22,-191,0,1.69],
    [15,-208,1,1.2],[-11,-215,0,1.7],[-6,-260,0,1.62],[22,-272,1,1.32],
    [-24,-282,1,1.18],[5,-286,0,3.1],[6,-294,1,3.6],[4,-302,0,3.1],[30,-312,1,1.88],[34,-316,1,1.29],
    [-1,-320,1,1.32],[-3,-326,1,1.72],[26,-327,0,1.48]])
  group('bush',[[-8,-221],[27,-226],[2,-233],[21,-236],[-9,-270],[7,-289],
    [38,-285],[45,-288],[35,-314],[-1,-323],[27,-324]])
  group('wall',[[-22,-226,1],[26,-213],[11,-238,0,.86],[19,-257,0,.82],[40,-268,1],[14,-310]])
  group('barrier',[[-16,-299],[-9,-301]])
  add('truck',-6,-303,1)
  group('crate',[[-17,-303,1],[-11,-305]])
  add('guard',-13.5,-302,2)
  lookout(-19,-305,2);patrol(-20,-316,12,-312)
  add('truck',22,-322,1)

  for(const [x,z,text,r=0] of [[-19,298,'SIESTA'],[20,292,'SIESTA'],[-7,40,'ALTO'],[-29,16,'HACIENDA',3],
    [33,-8,'MERCADO'],[-10,-52,'RADIO'],[4,-217,'ALTO'],[26,-287,'ALTO'],[19,-318,'NORTE'],[-11,-296,'ALTO']])
    add('sign',x,z,r).text=text

  // Keep the farm and tracks clear of wild scrub and boulders.
  const random=rng(m.seed)
  for(let i=0,n=0;i<4800&&n<930;i++){
    const x=round((random()*2-1)*(half-4)),z=round((random()*2-1)*(half-4))
    if(field.edge(x,z)<3||Math.abs(x)<(z>110?80:z>35?47:z<-86?52:69)||roadDist(m.roads,x,z)<3.7)continue
    if(m.items.some(o=>dist2(o,{x,z})<(o.k==='bush'?3.4:o.k==='cactus'?4.5:7)**2||o.to&&dist2(o.to,{x,z})<25))continue
    const k=random()<.45?'bush':random()<.54?'rock':'cactus'
    add(k,x,z,Math.floor(random()*4),round(.66+random()*(k==='rock'?1.33:.82)))
    n++
  }
  planInteriors(m)
  prepareTerrain(m.rooms)
  return m
}
