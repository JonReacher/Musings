import {planInteriors} from './rooms.js'
import {Scenario,item,pos,round,rng,dist2,roadDist,size} from './world.js'

// A dry basin, enclosed by two broken ridges. The village and the tables
// under the camps are deliberately level. North is -Z throughout.
const smooth=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
const rise=(d,start,end)=>smooth((d-start)/(end-start))
function relief(x,z){
  const hill=(cx,cz,w,d)=>smooth(1-((x-cx)/w)**2-((z-cz)/d)**2)
  const ax=Math.abs(x),edge=Math.max(ax,Math.abs(z))
  // The reverse slope at insertion hides the whole formation, even from
  // the far lookout. The south lip has two shoulders and a lower saddle.
  let h=17*rise(z,86,137)-11*rise(z,145,166)
  h+=5*hill(-34,139,24,30)+6*hill(43,140,31,43)
  h+=3.3*rise(z,29,60)
  // West terraces, a dry wash east of the plaza and high flanking spurs.
  h+=13*hill(-104,49,36,89)+8*hill(-94,-35,29,47)
  h+=16*hill(108,-3,42,87)+7*hill(83,92,40,36)
  h-=2.6*hill(61,47,15,58)+1.8*hill(-67,102,15,52)
  // Radio Hill is a plateau. A fold across the exit road screens the
  // second checkpoint from the first without closing either side trail.
  h+=8.6*rise(-z,37,58)*(1-rise(-z,79,98))*(1-rise(ax,37,75))
  h+=4*rise(-z,63,95)+5.8*hill(14,-121,39,15)
  h+=14*hill(-45,-122,34,74)+15*hill(72,-133,35,65)
  h-=1.9*hill(44,-115,12,36)
  const wild=rise(ax,66,142)
  h+=wild*(13+7*Math.sin(.053*x+.031*z)+4*Math.cos(.096*z)+2*Math.cos(.16*x))
  h+=rise(edge,156,232)*(17+10*Math.sin(.039*x-.052*z)+4*Math.cos(.126*x+.07*z))
  h+=.13*Math.sin(.18*x-.037*z)+.095*Math.cos(.21*z+.06*x)
  h+=Math.max(wild,rise(z,87,127),rise(-z,137,167))*(.52*Math.cos(.19*x+.14*z)+.4*Math.sin(.23*z))
  return h
}

// Sample once at the render grid's two-metre pitch. Use the same diagonal
// as the renderer and the projectile sweep, including on steep approaches.
const half=192,side=2*half+1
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
    const y=o.z>=-43&&o.z<=32?0:o.z>=-80&&o.z<=-54?8.75:
      o.z>=60&&o.z<=92?3.38:relief(o.x,o.z)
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
const sierra={bound:half,span:420,sight:260,sniperRange:220,height,arid:true}
export const siestaName='Siesta Village'

export function siestaMap(){
  const m=new Scenario(siestaName,7129,sierra)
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
    [[-6,75],[-5,48],[-3,28],[-3,8],[-3,-12],[-3,-35],[-6,-49],[-6,-72],[0,-91],[8,-101]],
    [[-16,203],[-15,172],[-24,159],[-27,147],[-21,135],[-19,120],[-26,104],[-27,85],[-19,77],[-6,75]],
    [[14,203],[15,172],[25,156],[24,144],[13,128],[5,109],[-5,98],[-6,75]],
    [[-6,75],[12,81],[28,76],[38,64],[39,48],[32,31],[31,9],[31,-7],[31,-29],[23,-40],[11,-47],[-6,-49]],
    [[-24,159],[-46,147],[-59,123],[-66,98],[-67,75],[-58,50],[-54,31],[-47,21],[-47,11]],
    [[25,156],[50,139],[64,119],[69,95],[63,72],[59,52],[64,31],[62,5],[59,-19],[61,-45],[49,-68],[29,-80],[0,-91]],
    [[-19,77],[-31,60],[-37,41],[-47,21],[-27,19],[-3,17],[14,17],[31,19],[64,31]],
    [[-67,75],[-86,58],[-98,39],[-100,17],[-87,0],[-67,-4],[-46,-4],[-24,-5],[-3,-5],[16,-7],[31,-7],[59,-9]],
    [[-67,-4],[-65,-24],[-55,-39],[-39,-45],[-24,-55],[-6,-49]],
    [[-27,19],[-24,-5],[-24,-24],[-22,-39],[-24,-55],[-25,-66]],
    [[-65,-24],[-42,-24],[-24,-24],[-3,-25],[18,-25],[31,-29],[59,-29]],
    [[-55,-39],[-64,-65],[-59,-86],[-42,-94],[-20,-96],[0,-91]],
    [[-39,-45],[-45,-62],[-37,-78],[-20,-85],[0,-91]],
    [[8,-101],[7,-111],[15,-122],[28,-134],[28,-149],[18,-163],[12,-172],[9,-203]],
    [[-20,-96],[-26,-115],[-18,-128],[-13,-147],[2,-157],[18,-163]],
    [[29,-80],[38,-97],[45,-111],[47,-132],[43,-148],[28,-149]]
  ].map(line=>line.map(([x,z])=>pos(x,z)))
  add('alpha',-15,172).heading=-.44
  add('bravo',15,172).heading=.43
  add('extract',12,-172)
  for(const site of m.intel)add('desk',site.x,site.z-2).code=site.code

  // Insertion, the continuous crest and protected shooting shelves.
  group('rock',[[-24,174,0,1.6],[-8,167,0,1.7],[-5,163,0,1.8],[0,165,1,2],
    [6,165,0,1.9],[10,162,1,1.4],[23,172,1,1.65],[-32,162,0,1.48],[34,159,0,1.6],
    [-31,144,0,1.45],[-17,146,1,1.84],[-14,145,0,1.13],[6,141,0,1.68],
    [-42,135,0,1.49],[-36,132,0,.78],[-28,131,1,1.05],[-13,132,0,.76],[-11,131,1,1.24],
    [28,134,1,1.55],[35,131,0,.71],[45,130,0,1.12],[1,127,0,1.51],[4,126,0,.94],
    [-42,111,0,1.7],[-38,110,1,.95],[-13,110,0,1.07],[20,108,1,1.25],[51,106,1,1.5],
    [-61,89,0,1.8],[-52,74,1,1.45],[68,79,0,1.68]])
  group('bush',[[-21,166],[-9,164],[12,164],[25,168],[-32,143],[-16,144],
    [-30,133],[6,139],[29,132],[34,133],[44,128],[24,109],[-15,112],[-35,111]])
  group('cactus',[[-11.7,169],[6,169,2,1.22],[-30,157,1,.87],[28,156,2,1.25],
    [-34,138],[-11,146,0,.74],[30,139],[48,131,2,1.16],[-43,115]])
  group('wall',[[-23,132,0,.77],[18,133,0,.79],[-5,129,0,.76],[-39,102,1,.9],[14,102,0,.85]])

  // Two independent camps. The tents block the ridge's view of the rear
  // sentries. Moving down the wash exposes their flanks.
  group('tent',[[-39,91,1],[-41,82,1,1.2],[31,69],[46,61,3,1.2]])
  group('truck',[[-34,79,1],[44,73,2]])
  group('crate',[[-35,87],[-34,95,1],[-21,85,1],[-40,76],[32,76,1],[42,66,1],[34,60]])
  group('barrier',[[-31,98],[-24,93],[-29,81],[38,77],[29,64],[42,57]])
  group('guard',[[-31,96,2],[-36,83,1],[39,74,2],[41,61,3]])
  lookout(-23,87,2);lookout(30,73,3)
  patrol(-46,89,-47,72);patrol(17,80,32,73)
  group('rock',[[-2,93,0,1.5],[-1,91,0,1.19],[16,90,1,1.44],[-12,69,1,1.16],
    [-41,58,1,1.37],[-42,55,0,1.02],[20,51,1,1.55],[23,52],[51,42,0,1.52],
    [-8,50,1,.86],[2,55,0,1.3],[-27,39,1,1.35],[-26,36],[17,38,1,.88]])
  group('bush',[[-35,96],[-43,86],[23,75],[42,78],[45,57],[-12,71],[21,54],
    [-39,56],[-29,40],[-21,40],[2,52],[50,45],[9,43],[-17,33]])
  group('fence',[[-56,42,1],[-56,36,1],[-50,30],[-43,30],[52,35,1],[52,29,1],
    [-77,18,1],[-77,12,1],[-77,6,1],[55,39],[62,39]])

  // South roadblock. Leave a gap for each squad and a long shot down
  // Calle Real. The east and west lanes lead to different courtyards.
  group('barrier',[[-8,36],[-1,35],[3,35],[-5,30],[7,31,1]])
  group('tent',[[11.5,39.5]])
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
  group('adobe',[[-64.75,8,1],[-62,16],[-54,16],[-40,16],[-32,14,1],[-32,2,1],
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
  group('adobe',[[51.6,-26.8,1],[32,-17,1,.82],[47.75,-6],[57,-9,1,.85]])
  group('wall',[[41,-13,0,.75],[52,-10,0,.8],[35,-26,1,.88],[56,-25,1]])
  group('crate',[[36,-16],[46,-20],[50,-2],[34,6],[51,-8]])
  group('barrier',[[29,1],[33,-3]])
  group('truck',[[58,-3,2]])
  group('palm',[[34.48,-8.9],[52,-28],[60,4],[66,16,0,1.27]])
  group('guard',[[43,-15,2],[39.84,-24,1],[37,-22,1],[49,-11,1],[28,-19,0]])
  patrol(29,14,29,-12);patrol(61,-28,61,0)
  lookout(46,-30,1)

  // C · Hilltop relay. Stepped approaches and an armoured gate overlook
  // the plaza. The west path reaches the mast behind the generator shed.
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

  // Two staggered northern checkpoints with a dip and a saddle between.
  // A patrol covers each bypass. Neither the case nor the LZ is a kill quota.
  group('truck',[[1,-104,2],[35,-140,1]])
  group('tent',[[16,-107,1],[19,-143]])
  group('barrier',[[5,-100],[12,-101],[9,-106],[14,-111],[-3,-99],
    [24,-135],[31,-137],[38,-137],[26,-142],[18,-138]])
  group('crate',[[-5,-103],[10,-104,1],[16,-101],[32,-145,1],[23,-145],[15,-140]])
  group('guard',[[5,-102,2],[12,-108,3],[24,-138,2],[34,-142,1]])
  lookout(13,-105,2);lookout(30,-139,2)
  patrol(-15,-103,-13,-117);patrol(44,-122,43,-146)
  group('rock',[[-10,-98,1,1.5],[-9,-95,0,1.78],[29,-106,1,1.55],
    [1,-116,0,1.45],[23,-115,1,1.76],[-7,-126,0,1.5],[6,-132,0,1.46],
    [11,-134,1,1.19],[40,-126,1,1.62],[44,-133,0,1.18],[13,-149,0,1.68],
    [30,-156,1,1.88],[34,-160,1,1.29],[-1,-168,1,1.32],[-3,-174,1,1.72],[26,-175,0,1.48]])
  group('bush',[[-8,-101],[27,-106],[2,-113],[21,-116],[-9,-126],[7,-133],
    [38,-129],[45,-132],[35,-158],[-1,-171],[27,-172]])
  group('wall',[[-22,-106,1],[26,-93],[11,-118,0,.86],[19,-121,0,.82],[40,-112,1],[14,-154]])
  // The old track around the western spur rejoins the exit beyond the
  // barricades. A small outpost keeps this from being a free run to the LZ.
  group('barrier',[[-16,-143],[-9,-145]])
  add('truck',-6,-147,1)
  group('crate',[[-17,-147,1],[-11,-149]])
  add('guard',-13.5,-146,2)
  add('truck',22,-170,1)

  for(const [x,z,text,r=0] of [[-19,160,'SIESTA'],[20,154,'SIESTA'],[-7,40,'ALTO'],[-29,16,'HACIENDA',3],
    [33,-8,'MERCADO'],[-10,-52,'RADIO'],[4,-97,'ALTO'],[26,-131,'ALTO'],[19,-166,'NORTE'],[-11,-140,'ALTO']])
    add('sign',x,z,r).text=text

  // Keep the cross-valley lanes open. Scatter broken stone, thorn scrub
  // and cardones on the shoulders and distant rim with a repeatable seed.
  const random=rng(m.seed)
  for(let i=0,n=0;i<3100&&n<520;i++){
    const x=round(random()*376-188),z=round(random()*376-188)
    if(Math.abs(x)<(z>110?54:z>35?47:z<-86?39:69)||roadDist(m.roads,x,z)<3.7)continue
    if(m.items.some(o=>dist2(o,{x,z})<(o.k==='bush'?3.4:o.k==='cactus'?4.5:7)**2||o.to&&dist2(o.to,{x,z})<25))continue
    const k=random()<.45?'bush':random()<.54?'rock':'cactus'
    add(k,x,z,Math.floor(random()*4),round(.66+random()*(k==='rock'?1.33:.82)))
    n++
  }
  planInteriors(m)
  prepareTerrain(m.rooms)
  return m
}
