import {FLAT,PLANK,PLASTER,STEEL,GLASS,LAMP} from './scenery.js'
import {tint} from './mesh.js'

// Local metres, +Z toward the room. Cases and frames stay in the main
// batch. The close-up batch carries hardware, embroidery and small wares.
const timber=[0x8f4f31,0x744331,0xa06438,0x85402a]
const enamel=[0x447f7a,0xc47435,0x396c92,0x9c4134,0x6c8760,0xe1b96b,0x297386,0x914337]
const cloth=[0xb54134,0x256c78,0xce8634,0x87405a,0x355889,0x537354,0xbd5b31,0x94453b]
const cotton=0xffedce,indigo=0x245387,ochre=0xf0b349,clay=0xc65a32,teal=0x228c89
const dark=0x362822,iron=0x373436,brass=0xd4a254,chrome=0xbfc7c2,china=0xf1eee0
const sides=[-1,1],diagonal=Math.PI/4

function feet(b,x,z,h,w,col){
  b.use(PLANK,.6)
  for(const u of sides)for(const v of sides)b.box(u*x,h/2,v*z,w,h,w,col)
}

// Painted stripes on a vessel only need side faces.
function band(f,x,y,z,r,h,col,top=1,n=8){
  f.use(FLAT).rod(x,y-h*.5,z,x,y+h*.5,z,r,col,top,n,true)
}

// Flush paint on the front face. Spare the four unseen pairs of edge
// triangles on every tile, door and shop sign.
function paintFront(f,x,y,z,w,h,col,angle=0){
  f.box(x,y,z-.004,w,h,.008,col,0,0,angle,4)
}

function bed(b,v,wood){
  const spread=[0xe2bd7c,0xaec5c4,0xd8d7b2,0xe1a98b][v%4]
  b.use(PLANK,.62)
  b.box(0,.255,.02,1.55,.19,2,wood)
  b.box(0,.609,-.995,1.43,.55,.105,wood)
  b.box(0,.909,-.992,1.5,.069,.116,tint(wood,1.2))
  for(const s of sides){
    b.box(s*.74,.5,-.987,.112,1,.124,wood)
    b.box(s*.733,.211,.963,.107,.422,.11,wood)
    const f=b.fine().use(PLANK,.55)
    f.box(s*.34,.708,-.936,.604,.249,.03,tint(wood,.68))
    f.box(s*.34,.708,-.916,.536,.19,.021,tint(wood,1.21))
    f.box(s*.34,.708,-.899,.112,.112,.021,ochre,0,0,diagonal)
  }
  b.use(FLAT).box(0,.442,.054,1.498,.213,1.94,cotton)
  for(const s of sides){
    b.box(s*.356,.607,-.654,.633,.143,.39,cotton,.128,s*.052)
    b.fine().box(s*.356,.671,-.66,.53,.049,.302,0xfff5dd,.128,s*.052)
  }
  b.box(0,.454,.337,1.564,.283,1.398,spread)
  b.box(0,.598,-.299,1.567,.058,.168,cotton)
  // A folded sarape. Each stripe wraps the foot of the bed, right down
  // both hanging ends. Leave a central field for a stepped diamond.
  b.box(0,.419,.641,1.592,.425,.615,cloth[v])
  const f=b.fine().use(FLAT)
  for(const s of sides)for(const [offset,size,col] of [
    [.135,.033,indigo],[.172,.029,cotton],[.215,.044,ochre],[.264,.038,teal],[.295,.014,cotton]
  ])f.box(0,.419,.641+s*offset,1.6,.432,size,col)
  for(const x of [-.49,0,.49]){
    f.box(x,.632,.641,.16,.006,.16,cotton,0,diagonal,0,2)
    f.box(x,.634,.641,.102,.007,.102,indigo,0,diagonal,0,2)
    f.box(x,.636,.641,.049,.008,.049,ochre,0,diagonal,0,2)
  }
}

function nightstand(b,v,wood){
  feet(b,.19,.19,.092,.067,wood)
  b.box(0,.105,0,.495,.061,.486,wood)
  b.box(0,.303,-.216,.46,.385,.044,dark)
  for(const s of sides)b.box(s*.221,.311,0,.046,.384,.463,wood)
  b.box(0,.426,0,.407,.146,.461,tint(wood,1.18))
  b.box(0,.53,0,.54,.062,.54,wood)
  const f=b.fine().use(PLANK,.56)
  f.box(0,.426,.233,.35,.093,.023,tint(wood,.9))
  f.use(STEEL).box(0,.426,.253,.044,.036,.032,brass)
  // Worn paperbacks tucked into the open shelf.
  for(let j=0;j<3;j++){
    f.use(FLAT).box(-.096+.015*j,.16+.046*j,.064,.178,.045,.257,[cloth[v],indigo,ochre][j],0,.04*j)
    f.box(-.096+.015*j,.16+.046*j,.193,.156,.03,.014,0xe6cd9e)
  }
  const x=v%2?.067:-.067,z=-.065
  b.use(STEEL).tube(x,.58,z,.092,.038,brass,.9,8)
  b.use(FLAT).tube(x,.676,z,.085,.158,enamel[v],.56,8)
  band(f,x,.657,z,.079,.032,cotton,.87)
  f.use(STEEL).box(x,.782,z,.032,.101,.032,brass)
  b.use(LAMP).tube(x,.892,z,.152,.19,0xffcb78,.655,10)
  band(f,x,.807,z,.156,.02,0xc58140,.96,10)
  f.tube(x,.984,z,.106,.021,0xe4ab65,1,10)
  // A small alarm clock in front of the lamp.
  f.box(-x*2,.613,.147,.15,.104,.068,iron)
  f.use(GLASS).box(-x*2,.613,.184,.126,.075,.013,0x263338)
  for(const dx of [-.036,-.012,.02,.044])f.use(FLAT).box(-x*2+dx,.613,.194,.012,.032,.006,0xfa9661)
}

function wardrobe(b,v,wood){
  feet(b,.596,.207,.139,.1,wood)
  b.box(0,.144,-.009,1.417,.103,.583,tint(wood,.78))
  b.box(0,1.14,-.04,1.361,1.91,.523,tint(wood,.69))
  b.box(0,2.089,-.016,1.39,.091,.56,wood)
  b.box(0,2.161,0,1.45,.078,.61,tint(wood,1.16))
  const paint=v%3===1?enamel[v]:tint(wood,1.24)
  for(const s of sides){
    const x=s*.309
    b.use(PLANK,.55)
    b.box(s*.649,1.119,.232,.057,1.842,.095,wood)
    b.box(x,1.258,.234,.611,1.552,.046,wood)
    b.box(x,.339,.233,.61,.254,.046,paint)
    const f=b.fine().use(PLANK,.6)
    for(const [y,h] of [[.768,.409],[1.492,.916]]){
      f.box(x,y,.256,.488,h,.028,tint(wood,.67))
      f.box(x,y,.273,.428,h-.067,.023,paint)
      paintFront(f,x,y,.289,.157,.157,wood,diagonal)
      paintFront(f,x,y,.293,.086,.086,ochre,diagonal)
    }
    f.use(STEEL).box(s*.054,1.121,.266,.049,.222,.024,iron)
    f.box(s*.054,1.121,.287,.024,.15,.032,brass)
    f.box(x,.339,.274,.132,.026,.044,brass)
    for(const y of [.609,1.91])f.box(s*.603,y,.274,.116,.036,.02,iron)
  }
}

// Glazed earthenware with a contrasting painted band and rolled lip.
function jar(f,x,y,z,r,h,col){
  f.use(FLAT).tube(x,y+h*.43,z,r,h*.86,col,.83,7)
  band(f,x,y+h*.52,z,r*.941,h*.17,cotton,.96,7)
  f.tube(x,y+h*.92,z,r*.66,h*.16,indigo,1.13,7)
}
function tap(f,x,y,z){
  f.use(STEEL).box(x,y+.11,z,.036,.22,.037,chrome)
  f.box(x,y+.214,z+.069,.038,.033,.169,chrome)
  f.box(x,y+.189,z+.136,.038,.064,.038,chrome)
  for(const s of sides)f.box(x+s*.102,y+.025,z,.05,.05,.056,s===1?0x68859a:0xb06e59)
}
function kitchen(b,v,wood){
  const door=v%2?enamel[v]:wood
  b.use(PLANK,.7)
  b.box(0,.066,-.027,2.59,.132,.592,dark)
  b.box(-.373,.474,-.028,1.893,.744,.623,tint(door,.56))
  for(let i=0;i<3;i++){
    const x=-.997+.618*i
    b.use(PLANK,.6).box(x,.474,.292,.607,.704,.058,door)
    const f=b.fine().use(PLANK,.54)
    f.box(x,.474,.322,.49,.575,.023,tint(door,1.19))
    f.use(STEEL).box(x+(i===1?-.241:.241),.735,.342,.046,.041,.033,brass)
  }
  b.use(PLASTER,.58).box(0,.865,0,2.7,.077,.72,0xe7d2ac)
  // The hutch backs onto both masonry and window bays. A tiled panel
  // carries its shelf and cupboards without relying on the room wall.
  b.box(0,1.419,-.332,2.685,1.036,.052,cotton)
  b.use(PLANK,.62).box(-.441,1.926,-.301,1.81,.064,.115,wood)
  for(const x of [-1.307,.437])b.box(x,1.401,-.299,.074,1.005,.113,wood)
  const f=b.fine().use(FLAT)
  for(const y of [.948,1.2])paintFront(f,0,y,-.302,2.67,.04,indigo)
  for(let j=-4;j<=4;j++)paintFront(f,j*.296,1.072,-.302,.119,.119,j%2?teal:indigo,diagonal)
  for(const y of [1.412,1.623])paintFront(f,-.457,y,-.303,1.632,.011,0xbda589)
  for(let j=0;j<6;j++)paintFront(f,-1.035+j*.232,1.528,-.303,.011,.611,0xbda589)
  f.use(STEEL).box(-.797,.909,.037,.74,.026,.462,chrome)
  f.box(-.797,.921,.037,.637,.019,.367,0x444e4c)
  tap(f,-.797,.903,-.23)
  // Enamel range with a glass oven, brass controls and a lidded cazuela.
  const x=.949
  b.use(STEEL).box(x,.469,-.02,.751,.775,.65,china)
  b.box(x,.919,0,.761,.042,.659,iron)
  f.use(GLASS).box(x,.436,.309,.616,.44,.035,0x28343a)
  f.use(STEEL).box(x,.652,.339,.641,.046,.04,chrome)
  for(let i=-1;i<=1;i++)f.box(x+i*.23,.771,.322,.081,.081,.052,iron)
  f.tube(x+.176,.946,0,.145,.022,0x171d20,1,8)
  f.use(FLAT).tube(x-.176,1.035,0,.117,.157,clay,1.22,8)
  f.tube(x-.176,1.123,0,.151,.031,0x974528,.79,8)
  f.box(x-.176,1.15,0,.064,.045,.063,dark)
  // A crockery shelf with a rail for the cook's pans.
  b.use(PLANK,.6).box(-.453,1.865,-.18,1.761,.065,.358,wood)
  for(const dx of [-1.157,.209])b.box(dx,1.783,-.27,.057,.223,.147,wood)
  f.use(STEEL).box(-.473,1.742,-.211,1.291,.033,.034,iron)
  for(const dx of [-.79,-.39]){
    f.box(dx,1.639,-.193,.04,.228,.027,iron)
    f.tube(dx,1.421,-.191,.131,.065,iron,.86,9,Math.PI/2)
  }
  jar(f,-1.071,1.897,-.17,.125,.339,clay)
  jar(f,-.706,1.897,-.17,.11,.286,teal)
  for(let j=0;j<3;j++)f.box(-.107,1.935+j*.075,-.173,.492-.028*j,.075,.288,j===1?enamel[v]:cotton)
  b.use(PLANK,.6).box(.915,1.908,-.175,.861,.871,.363,tint(door,.62))
  for(const s of sides){
    b.box(.915+s*.21,1.903,.02,.409,.823,.053,door)
    f.use(STEEL).box(.915+s*.048,1.611,.057,.033,.137,.042,brass)
  }
}

function fridge(b,v){
  const color=[0xeee7cb,0x81b2a4,0xd8dccf,0xe7c582][v%4]
  b.use(STEEL)
  b.box(0,.06,-.015,.723,.12,.641,iron)
  b.box(0,.968,-.062,.78,1.797,.592,tint(color,.91))
  b.box(0,.147,.268,.706,.088,.081,iron)
  b.box(0,1.009,.23,.756,1.658,.06,iron)
  b.box(0,.757,.271,.767,1.143,.09,color)
  b.box(0,1.609,.271,.767,.522,.09,color)
  const f=b.fine().use(STEEL)
  for(const y of [.09,.128,.164])f.box(0,y,.313,.679,.017,.024,0x5a5b55)
  for(const [y,h] of [[1.044,.459],[1.513,.221]]){
    f.box(-.292,y,.327,.056,h,.021,iron)
    f.box(-.292,y,.345,.034,h+.015,.029,chrome)
  }
  f.box(.256,1.784,.322,.136,.038,.014,chrome)
  // A list under a magnet and a miniature snapshot of the sierra.
  f.use(FLAT).box(.118,1.129,.321,.174,.236,.01,cotton,0,0,-.067)
  for(let j=0;j<4;j++)paintFront(f,.119,1.17-j*.035,.329,.111-.011*(j%2),.009,0x827357,-.067)
  f.box(.095,1.238,.337,.05,.041,.024,cloth[v],0,0,.193)
  f.box(-.037,1.572,.32,.22,.17,.012,cotton,0,0,.045)
  paintFront(f,-.037,1.579,.329,.182,.118,0x75b5c5)
  paintFront(f,-.037,1.541,.332,.18,.036,0x879554)
  paintFront(f,.02,1.605,.333,.044,.044,ochre,.52)
  f.box(-.102,1.641,.341,.047,.04,.018,teal,0,0,-.125)
}

function dining(b,v,wood){
  feet(b,.791,.316,.737,.089,wood)
  b.box(0,.684,0,1.638,.125,.723,tint(wood,.75))
  b.box(0,.775,0,1.95,.076,.883,wood)
  // Painted ladder-back chairs with woven rush seats.
  const paint=enamel[v]
  for(const s of sides){
    const x=s*.091
    b.use(PLANK,.53)
    for(const k of sides){
      b.box(x+k*.207,.216,s*.364,.053,.432,.054,paint)
      b.box(x+k*.207,.513,s*.735,.053,1.026,.054,paint)
    }
    b.box(x,.446,s*.533,.468,.066,.464,0xcc9854)
    for(const y of [.851,.994])b.box(x,y,s*.737,.407,.111,.048,paint)
    b.fine().box(x,.994,s*.738,.071,.071,.072,ochre,0,0,diagonal)
  }
  // Two blue-rimmed place settings and a bowl of limes and mandarins
  // on a handwoven runner.
  const f=b.fine().use(FLAT),x=v%2?-.612:.583
  f.box(x,.736,0,.379,.174,.898,cloth[v])
  for(const s of sides){
    f.box(x+s*.137,.737,0,.032,.182,.904,cotton)
    f.tube(s*.091,.834,s*.226,.129,.041,indigo,1.21,10)
    f.tube(s*.091,.855,s*.226,.128,.009,china,1,10)
    const cup=s*.091+(x>0?-.257:.257)
    f.tube(cup,.873,s*.206,.054,.12,clay,.94,6)
    f.tube(cup,.934,s*.206,.043,.008,dark,1,6)
  }
  f.tube(x,.874,0,.122,.098,0xe78e3f,1.44,8)
  for(let i=0;i<5;i++)f.oval(x+.092*Math.sin(i*2.4),.939+.048*(i===4),.09*Math.cos(i*2.4),
    .066,.064,.066,i%2?0xb0c636:0xff9827)
}

function sofa(b,v,wood){
  const color=[0x618881,0xb57c4e,0x915243,0x57738e,0x98854d,0xc4a97d,0x696e4f,0x86493f][v]
  feet(b,.922,.322,.15,.101,wood)
  b.box(0,.16,0,2.028,.115,.794,tint(wood,.71))
  b.use(FLAT)
  b.box(0,.288,0,2.051,.194,.833,tint(color,.76))
  b.box(0,.622,-.315,2.031,.584,.177,tint(color,.8),-.083)
  for(const s of sides){
    b.box(s*.923,.469,.018,.245,.394,.818,color)
    b.box(s*.923,.678,.018,.254,.111,.832,tint(color,1.12))
  }
  for(let j=-1;j<=1;j++){
    b.box(j*.531,.456,.119,.518,.171,.622,color)
    b.box(j*.531,.71,-.191,.517,.414,.186,tint(color,1.06),-.162)
  }
  // Cushions lean against the arms, the throw falls down the front.
  const f=b.fine().use(FLAT)
  for(const s of sides){
    const x=s*.59
    f.box(x,.707,.059,.319,.328,.133,s===1?cloth[v]:ochre,-.257,-s*.153,s*.209)
    f.box(x-s*.011,.723,.127,.169,.169,.019,cotton,-.257,-s*.153,s*.209+diagonal)
    f.box(x-s*.014,.728,.141,.091,.091,.015,s===1?ochre:cloth[v],-.257,-s*.153,s*.209+diagonal)
  }
  const x=v%2?-.219:.251
  f.box(x,.546,.184,.366,.023,.496,cloth[v])
  f.box(x,.37,.427,.366,.369,.021,cloth[v])
  for(const dx of [-.127,-.078,.078,.127]){
    const col=Math.abs(dx)>.1?cotton:ochre
    f.box(x+dx,.557,.184,.025,.011,.499,col)
    f.box(x+dx,.371,.436,.025,.374,.008,col)
  }
}

function consoleTable(b,v,wood){
  feet(b,.718,.18,.112,.077,wood)
  b.box(0,.141,0,1.585,.073,.472,wood)
  b.box(0,.342,-.206,1.569,.394,.04,dark)
  b.box(0,.549,0,1.64,.07,.52,tint(wood,1.21))
  for(const s of sides){
    b.use(PLANK,.61).box(s*.581,.348,0,.416,.35,.471,wood)
    b.box(s*.581,.348,.24,.332,.267,.028,v%2?enamel[v]:tint(wood,.78))
    b.fine().use(STEEL).box(s*.461,.409,.246,.049,.047,.028,brass)
  }
  b.use(PLANK,.55).box(0,.327,0,.772,.042,.46,wood)
  const f=b.fine().use(FLAT)
  for(let j=0;j<4;j++)f.box(-.173,.192+j*.03,.08,.273,.029,.268,[ochre,indigo,teal,cotton][j])
  f.use(STEEL).box(0,.399,.042,.523,.107,.329,iron)
  f.use(GLASS).box(-.057,.401,.211,.249,.042,.018,0x427478)
  f.use(STEEL).box(.161,.401,.215,.062,.066,.031,chrome)
  // The set is off. A tinted pane and a tiny standby lamp catch the light.
  b.use(STEEL).box(0,.608,-.044,.55,.047,.238,iron)
  b.box(0,.673,-.044,.199,.131,.097,iron)
  b.box(0,1.066,-.044,1.277,.748,.083,0x1d2120)
  b.use(GLASS).box(0,1.07,0,1.219,.681,.018,0x22363f)
  f.use(FLAT).box(.552,.71,.004,.018,.009,.01,0xfe5343)
  f.box(0,.711,.004,.077,.008,.01,chrome)
  f.box(.461,.604,.136,.199,.04,.065,iron,0,.229)
  for(let i=0;i<4;i++)f.box(.4+.038*i,.627,.149-.009*i,.018,.008,.035,i?0x78807d:0xbd3f3f,0,.229)
}

function counter(b,v,wood){
  const paint=enamel[v]
  b.use(PLANK,.67)
  b.box(0,.074,.006,2.593,.148,.662,tint(wood,.7))
  b.box(0,.484,.281,2.584,.752,.117,wood)
  for(const s of sides)b.box(s*1.221,.459,-.045,.141,.797,.567,wood)
  b.box(0,.454,-.032,2.431,.063,.634,wood)
  b.box(0,.875,0,2.68,.107,.76,0xb57a4f)
  for(let j=-1;j<=1;j++){
    const x=j*.826
    b.box(x,.481,.344,.731,.571,.033,paint)
    const f=b.fine().use(PLANK,.5)
    f.box(x,.481,.362,.659,.509,.014,tint(paint,.8))
    paintFront(f,x,.481,.373,.201,.201,ochre,diagonal)
    paintFront(f,x,.481,.377,.13,.13,cotton,diagonal)
    for(const s of sides)paintFront(f,x+s*.218,.481,.373,.079,.079,cotton,diagonal)
  }
  // Till with customer display, paper roll and sloping keypad.
  const x=v%2?-.749:.749
  b.use(STEEL).box(x,.981,0,.436,.105,.371,iron)
  b.box(x,1.092,.067,.396,.133,.189,0xc2c4ba)
  const f=b.fine().use(STEEL)
  f.use(GLASS).box(x,1.099,.166,.25,.069,.014,0x1a4142)
  f.use(FLAT).box(x+.051,1.097,.175,.091,.021,.006,0x7dd7a3)
  f.box(x-.135,1.137,-.041,.088,.039,.035,china,-.12)
  for(let j=0;j<3;j++)f.box(x,1.05+.017*j,-.157+.041*j,.338,.026,.033,j===2?0xb3966c:chrome,-.29)
  // A woven basket of bolillos.
  f.use(PLANK,.27).box(-x,.975,.042,.552,.095,.351,0xbe7c34)
  f.box(-x,1.03,.042,.578,.045,.372,0xe6b46c)
  for(let j=-1;j<=1;j++)f.oval(-x+.16*j,1.07,.046,.083,.08,.159,0xe8a75b,false,.154,-.147*j)
  f.oval(-x+.014,1.108,.047,.193,.05,.069,0xf4c27a,false,0,.177)
  f.use(PLANK,.5).box(-x,.631,-.041,.622,.295,.441,0xb78055)
  f.use(FLAT).box(-x,.636,-.27,.267,.111,.024,cotton)
  for(let i=0;i<3;i++)f.box(x,.512+i*.054,-.064,.424,.054,.369,i===1?paint:cotton)
}

function stock(b,v,wood){
  b.use(PLANK,.7)
  b.box(0,1.067,-.239,2.283,2.104,.054,tint(wood,.48))
  for(const s of sides)b.box(s*1.124,1.067,0,.087,2.134,.525,wood)
  for(let j=0;j<=4;j++)b.box(0,.068+.508*j,0,2.35,.08,.54,tint(wood,1.2))
  const f=b.fine().use(FLAT)
  if(v%3===0){
    // Bolts of folded cotton in stacks of differing heights.
    for(let i=0;i<3;i++)for(let j=0;j<4;j++){
      const n=2+((v+i+j)%2)
      for(let k=0;k<n;k++){
        const x=.713*(i-1)+.022*(k%2),y=.172+.508*j+.126*k
        f.box(x,y,.027,.61-.031*k,.126,.417,cloth[(j*5+i+k+v)%8])
        if(k===n-1)f.box(x-.141,y,.027,.047,.132,.424,cotton)
      }
    }
    return
  }
  // Cardboard cartons, rows of tin cans and returnable glass bottles.
  for(let j=0;j<2;j++)for(let i=0;i<4;i++){
    const x=.529*(i-1.5),h=.337-.071*((i+j)%2),y=.108+.508*j+h/2
    f.use(PLANK,.29).box(x,y,.021,.482,h,.422,j?0xbf8547:0xb19263)
    f.use(FLAT).box(x,y,.234,.277,.145,.017,j?cloth[(v+i)%8]:cotton)
  }
  for(let i=0;i<4;i++){
    const x=i*.262-.89
    f.use(STEEL).tube(x,1.252,.096,.092,.258,chrome,1,6)
    band(f,x,1.252,.096,.095,.216,i<2?cloth[v]:ochre,1,6)
    f.use(GLASS).tube(x,1.762,.114,.071,.26,i<2?0x425d37:0x743d28,.92,6)
    f.tube(x,1.933,.114,.036,.098,0x3b4534,.71,6)
    f.use(FLAT).box(x,1.766,.181,.099,.103,.022,i<2?cotton:cloth[v])
  }
  for(let i=0;i<3;i++){
    const x=.203+i*.322
    f.box(x,1.283,.056,.278,.318,.292,ochre)
    f.box(x,1.261,.208,.232,.107,.027,cloth[v])
    f.box(x,1.813,.038,.277,.362,.316,teal)
    f.box(x,1.829,.197,.234,.181,.025,cotton)
  }
}

function basin(b,v,wood){
  b.use(FLAT)
  b.box(0,.055,-.043,.318,.11,.337,china)
  b.tube(0,.425,-.056,.134,.677,china,.89,8)
  b.tube(0,.753,.016,.176,.156,china,1.47,10)
  b.box(0,.852,-.004,.679,.104,.547,china)
  const f=b.fine().use(FLAT)
  f.box(0,.849,.002,.69,.031,.552,indigo)
  f.tube(0,.905,.061,.177,.016,0x728c88,1.02,10)
  f.tube(0,.915,.061,.147,.009,0xc4d5cd,1,10)
  f.tube(0,.923,.061,.032,.008,iron,1,7)
  tap(f,0,.904,-.164)
  // Tile the upright between the basin and its mirror. Both are mounted
  // on a single washstand, including in houses with inset windows.
  b.use(PLASTER,.5).box(0,1.012,-.246,.628,.246,.059,cotton)
  for(const s of sides)b.use(PLANK,.53).box(s*.302,1.007,-.234,.043,.25,.082,wood)
  b.box(0,1.511,-.24,.658,.778,.076,wood)
  b.use(GLASS).box(0,1.519,-.195,.567,.679,.023,0x98b9b9)
  b.use(PLANK,.52).box(0,1.142,-.196,.69,.055,.168,enamel[v])
  for(const s of sides)for(const y of [1.19,1.86])
    f.use(FLAT).box(s*.301,y,-.201,.033,.033,.016,ochre,0,0,diagonal)
  f.box(-.262,.923,.073,.111,.035,.077,teal)
  f.tube(.231,1.236,-.188,.048,.134,indigo,1.15,7)
  for(const s of sides)f.box(.231+s*.02,1.32,-.188,.014,.161,.015,s===1?cotton:clay,0,0,-s*.117)
}

function wc(b,v){
  b.use(FLAT)
  b.box(0,.056,-.054,.299,.112,.409,china)
  b.box(0,.222,-.102,.249,.325,.32,china)
  b.tube(0,.293,.126,.117,.248,china,1.99,10)
  b.box(0,.47,-.24,.328,.501,.197,china)
  b.box(0,.708,-.252,.484,.398,.23,china)
  b.box(0,.915,-.25,.52,.05,.24,0xfffbec)
  b.box(0,.391,-.033,.43,.136,.218,china)
  b.tube(0,.427,.126,.23,.037,0xa8b1a9,1,10)
  b.tube(0,.459,.126,.235,.039,0xfffcf3,.965,10)
  const f=b.fine().use(STEEL)
  for(const s of sides)f.box(.094*s,.462,-.108,.069,.045,.061,chrome)
  f.box(v%2?.15:-.15,.815,-.126,.098,.034,.041,chrome)
  f.box(.179,.357,-.277,.023,.301,.023,chrome)
  f.box(.179,.207,-.311,.03,.03,.103,chrome)
}

function plant(b,v){
  // Hand-thrown barro pot, a glazed band and a rosette of sword leaves.
  const pot=v%2?clay:enamel[v]
  b.use(FLAT)
  b.tube(0,.029,0,.196,.058,clay,1.12,9)
  b.tube(0,.211,0,.159,.334,pot,1.38,9)
  b.tube(0,.374,0,.234,.051,tint(pot,1.22),1,9)
  b.tube(0,.401,0,.206,.016,dark,1,9)
  const f=b.fine().use(FLAT)
  band(f,0,.271,0,.204,.049,cotton,1.046,9)
  band(f,0,.271,0,.209,.024,indigo,1.022,9)
  for(let j=0;j<14;j++){
    const angle=j*2.4+.81*v,x=Math.sin(angle),z=Math.cos(angle)
    const reach=.317-.016*j,h=.746+.029*j
    const color=tint(v%2?0x60843d:0x568665,.82+.134*(j%4))
    const foot=[.089*x,.402,.089*z],tip=[reach*x,h,reach*z]
    const fold=[reach*x*.61,.414+.47*(h-.414),reach*z*.61]
    for(const s of sides){
      const edge=[fold[0]+s*z*.045+.017*x,fold[1]+.051,fold[2]-s*x*.045+.017*z]
      const face=tint(color,s===1?1.26:.82)
      for(const [a,c] of [[foot,fold],[fold,tip]]){
        f.tri(...a,...c,...edge,face)
        f.tri(...edge,...c,...a,face)
      }
    }
  }
}

const pieces={bed,nightstand,wardrobe,kitchen,fridge,dining,sofa,console:consoleTable,counter,stock,basin,wc,plant}
export function furnish(b,{kind,variant=0}){
  if(!Object.hasOwn(pieces,kind))return false
  pieces[kind](b,variant,timber[variant%4])
  return true
}
