import {ballisticProfile} from './trajectory.js'

// Keep the platform and part IDs stable. Saved builds refer to them by name.
const dot=['comp','micro','exps','mro','romeo']
const glass=['acog','elcan','razor','atacr']
const precision=['mk5','pmii']
const pairs=['g33','t2pair']
const rifleSights=[...dot,...glass,...pairs],supportSights=[...dot,...glass,'mgo',...pairs]
const dmrSights=[...glass,...precision,'exps'],boltSights=['atacr',...precision]
const grips=['bare','stop','angled','stub','vertical','bipod']
const shortGrips=grips.slice(0,-1)
const rail=['bare','peq','ngal','scout','mawl']
const common={optic:rifleSights,under:grips,rail,muzzle:['flash','brake','warcomp','rc2'],feed:['issue','fast'],finish:['issue','carbon','fde','ranger','arctic','bronze','woodland','desert']}
const large=['flash','brake','warcomp','rc762'],long=['brake','ultra338']
const compact=['flash','qd9']
const hg={optic:['iron','rmr','acro','dpp'],under:['bare'],rail:['bare','x300','tlr','x400'],muzzle:['plain','omega']}
const smg={optic:dot,under:shortGrips,rail,muzzle:compact}
const fixed={optic:['iron'],under:['bare'],rail:['bare'],muzzle:['plain'],feed:['issue'],finish:['issue']}
const belt={optic:supportSights,under:['bare','stub','vertical','bipod'],muzzle:['flash','nt4'],feed:['issue','box']}
const precisionKit={optic:boltSights,under:['bare','stop','bipod'],muzzle:long}
const presets={
  rifleman:{type:'Assault rifle',voice:'carbine',mode:'auto',aiCool:.49,noise:22,handling:1,spares:5},
  support:{type:'Light machine gun',voice:'lmg',mode:'auto',aiCool:.22,noise:27,handling:.8,spares:3,belt:true},
  recon:{type:'Sniper rifle',voice:'sniper',mode:'bolt',aiCool:.87,noise:29,handling:.76,spares:7},
  engineer:{type:'Submachine gun',voice:'pdw',mode:'auto',aiCool:.34,noise:15,handling:1.18,spares:4},
  sidearm:{type:'Pistol',voice:'pdw',mode:'semi',aiCool:.42,noise:14,handling:1.4,spares:3,pistol:true},
  guard:{type:'Assault rifle',voice:'carbine',mode:'auto',aiCool:.49,noise:24,handling:1,spares:5}
}
const dmr={type:'Marksman rifle',mode:'semi',aiCool:.68,spares:4}
const pdw={type:'Personal defense weapon'}
const standard={optic:'comp',muzzle:'flash',under:'bare',rail:'bare',feed:'issue',finish:'issue'}
export const SLOTS=Object.freeze(Object.keys(standard))
const list=[]
// All platforms use the same compact balance sheet. Accuracy figures are
// thousandths of a radian in the game simulation. The host owns every shot.
// Automatic profiles are [cyclic rpm, kick recovery per second, climb per
// follow-up in mrad, soft ceiling in mrad, lateral fraction]. See GUNPLAY.md.
// Other actions keep a simple lockout in seconds.
function auto(rpm,recovery,climb,ceiling,lateral){
  return Object.freeze({rpm,recovery,climb:climb/1000,ceiling:ceiling/1000,lateral})
}
function add(role,id,name,caliber,trait,
  [mag,extra,cycle,reload,speed,range,spread,ads,aiSpread,kick],
  options,optic,muzzle,under='bare',data={}){
  const automatic=typeof cycle==='number'?null:cycle
  const cool=automatic?60/automatic.rpm:cycle
  if(!!automatic!==((data.mode??presets[role].mode)==='auto'))throw Error('Missing fire profile '+id)
  const compatible={...common,...options}
  if(extra)compatible.feed=[...compatible.feed,'extended']
  const slots={...standard,optic,muzzle,under}
  for(const s of SLOTS)if(!compatible[s].includes(slots[s]))throw Error('Invalid issue part '+id+'/'+s)
  for(const options of Object.values(compatible))Object.freeze(options)
  Object.freeze(compatible);Object.freeze(slots)
  list.push(Object.freeze({...presets[role],role,id,name,caliber,trait,mag,extra,cool,automatic,reload,range,
    ...ballisticProfile(caliber,speed,role),spread:spread/1000,ads:ads/1000,aiSpread:aiSpread/1000,kick,compatible,slots,...data}))
}

// Rifleman
add('rifleman','carbine','M4A1','5.56 NATO','Quiet all-rounder',
  [30,40,auto(800,15.5,.86,18,.17),2.15,865,60,6,1.25,14,1],{},'comp','rc2')
add('rifleman','mk18','Mk 18 CQBR','5.56 NATO','Fast to shoulder',
  [30,40,auto(850,15,.98,20,.20),1.94,785,55,5.4,1.54,14.5,1.11],{under:shortGrips},'exps','flash','stub',{handling:1.16,type:'Carbine'})
add('rifleman','hk416','HK416 A5','5.56 NATO','Tight automatic fire',
  [30,40,auto(850,16.4,.80,17,.14),2.27,850,65,6.3,1.14,13,.94],{},'micro','flash','angled')
add('rifleman','m16','M16A4','5.56 NATO','Three-round burst',
  [30,40,.081,2.32,920,76,7.9,.91,12,.92],{},'acog','flash','vertical',{mode:'burst',handling:.92})
add('rifleman','scar','Mk 17 SCAR-H','7.62 NATO','Heavy impact',
  [20,25,auto(600,11.3,1.32,24,.23),2.5,790,80,8.5,1.16,16,1.39],{muzzle:large},'elcan','brake','stop',{type:'Battle rifle',handling:.92})
add('rifleman','m7','M7','6.8×51','Strong at distance',
  [20,25,auto(750,13.2,1.10,21,.20),2.48,885,85,7.6,1.05,13.1,1.27],{muzzle:['flash','slx']},'razor','slx','stop',{type:'Battle rifle',handling:.93})
add('rifleman','bren','CZ BREN 2','5.56 NATO','Short recovery',
  [30,40,auto(850,16.8,.91,18,.16),2.08,815,63,6.5,1.34,14,.85],{},'mro','warcomp')
add('rifleman','aug','Steyr AUG A3','5.56 NATO','Compact bullpup',
  [30,42,auto(680,14.8,.86,17,.14),2.62,890,72,5.5,1.12,12.6,.96],{under:['bare','vertical'],rail:['bare','peq','scout']},'acog','flash','vertical',{handling:1.09})

// Support
add('support','lmg','M249 Para','5.56 NATO','Mobile suppression',
  [100,0,auto(775,14.2,.89,18,.20),3.8,850,72,11,2.6,18,1.25],belt,'exps','flash','bipod',{box:200,noise:20})
add('support','m240','M240B','7.62 NATO','Heavy sustained fire',
  [100,0,auto(600,12.4,1.01,20,.19),4.96,850,90,14,2.8,20,1.53],{...belt,muzzle:['flash','rc762']},'mgo','flash','bipod',{box:200,type:'General-purpose MG',handling:.67})
add('support','mk46','Mk 46 Mod 1','5.56 NATO','Fast belt feed',
  [100,0,auto(730,14.7,.86,18,.21),4.07,830,71,9.4,2.46,17,1.17],belt,'micro','nt4','stub',{box:200,handling:.89})
add('support','mk48','Mk 48 Mod 1','7.62 NATO','Compact heavy belt',
  [100,0,auto(730,13.3,1.06,21,.23),4.46,795,84,12,2.64,19,1.45],{...belt,muzzle:['flash','rc762']},'elcan','flash','bipod',{box:150})
add('support','m27','M27 IAR','5.56 NATO','Precision automatic',
  [30,40,auto(800,16.4,.76,16,.13),2.36,875,78,6.9,1.18,12.5,.95],{optic:supportSights},'acog','rc2','bipod',{belt:false,type:'Automatic rifle',spares:8,handling:.97})
add('support','m250','M250','6.8×51','Sustained reach',
  [50,0,auto(775,15.4,.84,18,.16),4.13,872,94,10.5,1.86,15.7,1.32],{...belt,muzzle:['flash','slx']},'razor','slx','bipod',{box:100,spares:5})
add('support','mg5','HK MG5','7.62 NATO','Steady from cover',
  [50,0,auto(720,14.1,.88,19,.16),4.61,835,88,13,2.12,17.2,1.42],{...belt,muzzle:['flash','rc762']},'mgo','flash','bipod',{box:120,spares:5,type:'General-purpose MG'})
add('support','negev','Negev NG7','7.62 NATO','Long belts',
  [100,0,auto(700,13.4,.97,20,.20),4.81,810,86,11.8,2.36,18.4,1.36],{...belt,muzzle:['flash','rc762']},'mro','flash','vertical',{box:125})

// Recon
add('recon','sniper','Mk 13 Mod 7','.300 Win Mag','Long-range precision',
  [5,10,1.12,2.9,885,115,22,.35,3.5,1.65],{...precisionKit,muzzle:['brake','ultra']},'mk5','ultra','bipod',{noise:32})
add('recon','mk22','Mk 22 MRAD','.338 Norma Mag','High energy',
  [10,0,1.31,3.24,825,132,23,.29,3.4,1.81],precisionKit,'pmii','brake','bipod',{spares:4})
add('recon','l115','L115A3','.338 Lapua Mag','Fine control',
  [5,0,1.26,2.84,915,134,21,.25,3.1,1.74],{...precisionKit,under:['bare','bipod'],rail:['bare','peq']},'pmii','ultra338','bipod')
add('recon','mk12','Mk 12 Mod 1','5.56 NATO','Quick follow-up',
  [20,30,.203,2.24,912,96,8,.81,8.4,.95],{optic:dmrSights},'razor','rc2','bipod',{...dmr,handling:.96})
add('recon','m110','M110 SASS','7.62 NATO','Rapid precision',
  [20,25,.314,2.69,850,109,12,.58,6.5,1.26],{optic:dmrSights,muzzle:large},'mk5','rc762','bipod',dmr)
add('recon','mk20','Mk 20 SSR','7.62 NATO','Stable marksman',
  [20,25,.367,2.73,872,113,13.2,.5,5.8,1.31],{optic:dmrSights,muzzle:large},'atacr','brake','bipod',dmr)
add('recon','ebr','Mk 14 EBR','7.62 NATO','Hard-hitting semi-auto',
  [20,0,.282,2.92,825,103,10,.74,7.7,1.44],{optic:dmrSights,muzzle:large},'elcan','flash','vertical',dmr)
add('recon','m107','Barrett M107A1','.50 BMG','Anti-materiel',
  [10,0,.88,3.86,855,144,28,.42,4.2,2.05],{...precisionKit,under:['bare','bipod'],muzzle:['tank','qdl'],rail:['bare','peq','ngal']},'pmii','tank','bipod',
  {type:'Anti-materiel rifle',mode:'semi',spares:3,handling:.56,noise:46})

// Engineer
add('engineer','pdw','HK MP7A2','4.6×30','Fastest draw',
  [40,0,auto(950,19.6,.65,14,.16),1.75,720,48,5,2,17,.72],{...smg,muzzle:['flash','mp7can']},'exps','flash','stop',{...pdw,noise:10,handling:1.28})
add('engineer','mp5','HK MP5A5','9×19','Low recoil',
  [30,0,auto(800,18.8,.64,13,.11),2.02,405,47,4.6,1.84,15,.63],smg,'micro','flash')
add('engineer','sd','HK MP5SD6','9×19','Integrally suppressed',
  [30,0,auto(800,19.4,.59,12,.10),2.13,310,41,4.2,1.78,14,.62],{...smg,under:['bare'],rail:['bare'],muzzle:['integral']},'mro','integral','bare')
add('engineer','ump','HK UMP45','.45 ACP','Heavy close impact',
  [25,0,auto(600,13.8,1.03,19,.22),1.87,310,42,5.3,2.13,16,1.08],{...smg,muzzle:['flash','tirant']},'comp','flash','vertical')
add('engineer','p90','FN P90','5.7×28','Top-fed bullpup',
  [50,0,auto(900,19.8,.61,13,.12),2.51,715,53,4.5,1.92,16,.69],{...smg,under:['bare'],rail:['bare','peq','scout'],muzzle:['flash','p90can']},'micro','flash','bare',pdw)
add('engineer','apc','B&T APC9K','9×19','Compact handling',
  [30,0,auto(1080,21.4,.63,14,.14),1.81,370,43,4.1,2.17,16.5,.77],smg,'romeo','qd9','stop')
add('engineer','m1014','Benelli M1014','12 gauge','Eight-pellet pattern',
  [7,0,.345,.59,380,31,14,3.6,18,1.57],{optic:dot,rail:['bare','scout'],under:['bare'],muzzle:['plain'],feed:['issue']},'comp','plain','bare',
  {type:'Combat shotgun',mode:'semi',pellets:8,pattern:.0165,voice:'lmg',handling:.93,noise:29,spares:4,aiCool:.62})
add('engineer','rattler','MCX Rattler','.300 Blackout','Short suppressed carbine',
  [30,0,auto(800,15.6,.91,18,.18),2.22,580,60,5.1,1.53,14,1.02],{...smg,muzzle:['flash','slh']},'exps','slh','stop',{type:'Carbine',voice:'carbine',handling:1.07})

// A separately supplied sidearm stays with each soldier, including when
// the primary is on its last round or a reload is interrupted.
add('sidearm','m17','M17','9×19','Service pistol',
  [17,21,.192,1.42,365,38,7.6,2.8,22,.83],{...hg,muzzle:['plain']},'dpp','plain')
add('sidearm','g19','Mk 27 Mod 2','9×19','Compact service pistol',
  [15,17,.164,1.31,355,37,7.1,3.1,22,.76],hg,'rmr','plain')
add('sidearm','m9','Beretta M9A3','9×19','Smooth follow-up',
  [17,20,.201,1.51,380,42,7.9,2.6,21,.8],{...hg,optic:['iron']},'iron','plain')
add('sidearm','mk23','HK Mk 23','.45 ACP','Quiet heavy pistol',
  [12,0,.243,1.73,285,45,8.8,2.4,19,1.12],{...hg,optic:['iron'],rail:['bare','lam'],muzzle:['plain','kac45']},'iron','kac45')
add('sidearm','five','FN Five-seveN','5.7×28','High capacity',
  [20,0,.149,1.54,620,51,7.2,2.25,18,.61],{...hg,optic:['iron'],muzzle:['plain']},'iron','plain')
add('sidearm','p226','Mk 25 P226','9×19','Accurate service pistol',
  [15,20,.196,1.49,370,44,7.5,2.37,19,.87],{...hg,optic:['iron']},'iron','plain')

// Guards never borrow a player's equipment. Map order also determines
// their weapons on a guest who joined after the start of the mission.
add('guard','ak47','AK-47','7.62×39','Patrol rifle',
  [30,0,auto(600,11.8,1.26,24,.26),2.52,715,60,7,1.6,18,1.13],fixed,'iron','plain')
add('guard','ak74','AK-74M','5.45×39','Service rifle',
  [30,0,auto(650,14.6,.91,18,.17),2.43,885,65,6,1.4,17,.96],fixed,'iron','plain')
add('guard','aks','AKS-74U','5.45×39','Compact carbine',
  [30,0,auto(730,14,1.09,20,.22),2.29,735,49,6,1.8,20,.94],fixed,'iron','plain','bare',{type:'Carbine'})
add('guard','rpk','RPK-74','5.45×39','Patrol support',
  [45,0,auto(600,15,.84,17,.16),2.86,920,75,8,1.6,19,1.15],{...fixed,under:['bipod']},'iron','plain','bipod',{type:'Light machine gun',voice:'lmg',aiCool:.37})
add('guard','pkm','PKM','7.62×54R','Belt-fed support',
  [100,0,auto(650,12.3,1.08,21,.22),4.22,820,83,10,2,21,1.43],{...fixed,under:['bipod']},'iron','plain','bipod',{type:'General-purpose MG',voice:'lmg',belt:true,aiCool:.35,spares:2})
add('guard','svd','SVD','7.62×54R','Marksman',
  [10,0,.36,2.79,830,110,11,.94,14,1.39],{...fixed,optic:['pso']},'pso','plain','bare',{...dmr,voice:'sniper'})
export const PLATFORMS=Object.freeze(Object.fromEntries(list.map(p=>[p.id,p])))
export const platformsFor=role=>list.filter(w=>w.role===role)

export const SIGHTS={
  iron:{name:'Iron sights',style:'iron',fov:41},
  comp:{name:'Aimpoint CompM4',style:'dot',fov:34},
  micro:{name:'Aimpoint Micro T-2',style:'dot',fov:38,handling:1.07},
  exps:{name:'EOTech EXPS3',style:'ring',fov:37},
  mro:{name:'Trijicon MRO',style:'dot',fov:36,handling:1.04},
  romeo:{name:'SIG ROMEO4T',style:'ring',fov:39,handling:1.06},
  rmr:{name:'Trijicon RMR',style:'dot',fov:38,handling:1.04},
  acro:{name:'Aimpoint ACRO P-2',style:'dot',fov:36},
  dpp:{name:'Leupold DeltaPoint Pro',style:'dot',fov:37,handling:1.03},
  acog:{name:'Trijicon ACOG',style:'chevron',power:4,handling:.94},
  elcan:{name:'ELCAN SpecterDR',style:'cross',power:4,low:1,handling:.89},
  razor:{name:'Vortex Razor HD',style:'horseshoe',power:6,low:1,handling:.85},
  atacr:{name:'Nightforce ATACR',style:'grid',power:8,low:1,handling:.82},
  mgo:{name:'Trijicon MGO',style:'horseshoe',power:6,handling:.91},
  mk5:{name:'Leupold Mark 5HD',style:'mil',power:10,low:3.6,handling:.82},
  pmii:{name:'S&B PM II',style:'grid',power:12,low:5,handling:.77},
  g33:{name:'EOTech EXPS3 + G33',style:'ring',power:3,low:1,flip:true,open:'exps',handling:.92},
  t2pair:{name:'Aimpoint T-2 + 3X-C',style:'dot',power:3,low:1,flip:true,open:'micro',handling:.95},
  pso:{name:'PSO-1',style:'chevron',power:4}
}
export const PARTS={
  optic:Object.fromEntries(Object.entries(SIGHTS).map(([id,s])=>[id,[s.name,
    (s.low?s.low+' / ':'')+(s.power||1)+'× · '+({iron:'Open sights',dot:'Red dot',ring:'Circle dot',chevron:'Chevron',mil:'Mil hash',grid:'Precision grid',cross:'Crosshair',horseshoe:'Horseshoe'}[s.style])]])),
  muzzle:{
    plain:['Standard muzzle','Factory profile'],
    flash:['Flash hider','Reduced flash'],
    brake:['Muzzle brake','Lower recoil · louder'],
    warcomp:['SureFire WARCOMP','Control · reduced flash'],
    tank:['Barrett brake','Heavy recoil control'],
    rc2:['SOCOM556-RC2','Rifle suppressor'],
    rc762:['SOCOM762-RC2','Heavy suppressor'],
    slx:['SIG SLX','Low flash suppressor'],
    slh:['SIG SLH','Compact suppressor'],
    nt4:['KAC NT4','Belt-fed suppressor'],
    ultra:['TBAC Ultra 9','Precision suppressor'],
    ultra338:['TBAC 338 Ultra','Magnum suppressor'],
    qdl:['Barrett QDL','Heavy suppressor'],
    qd9:['B&T QD','9 mm suppressor'],
    tirant:['AAC Ti-RANT 45','.45 suppressor'],
    mp7can:['B&T Rotex-II','PDW suppressor'],
    p90can:['B&T P90 QD','PDW suppressor'],
    integral:['Integral suppressor','Fixed to receiver'],
    omega:['SilencerCo Omega 9K','Pistol suppressor'],
    kac45:['KAC Mk 23','.45 suppressor']
  },
  under:{
    bare:['Standard handguard','Fast handling'],
    stop:['Arisaka Finger Stop','Faster aim'],
    angled:['Magpul AFG-2','Moving accuracy'],
    stub:['BCM Gunfighter','Better hip accuracy'],
    vertical:['KAC Vertical Grip','Lower recoil'],
    bipod:['Folding bipod','Brace crouched or aim over low cover']
  },
  rail:{
    bare:['Clear rail','No accessory'],
    peq:['AN/PEQ-15','Red laser · hip accuracy'],
    ngal:['L3Harris NGAL','Laser · moving accuracy'],
    mawl:['B.E. Meyers MAWL','Green laser · hip accuracy'],
    scout:['SureFire Scout Light','Light · quick acquisition'],
    x300:['SureFire X300U','Light · quick acquisition'],
    tlr:['Streamlight TLR-8','Light and red laser'],
    x400:['SureFire X400V','Light and laser'],
    lam:['Insight LAM','Light and laser']
  },
  feed:{issue:['Standard','Issued capacity'],fast:['Pull tab','Quicker reload'],
    box:['Large belt box','Longer reload'],extended:['Extended','Longer reload']},
  finish:{issue:['Factory','Original finish'],carbon:['Graphite','Black anodized'],
    fde:['Flat dark earth','Desert tan'],ranger:['Ranger green','Olive drab'],
    arctic:['Alpine','Winter grey'],bronze:['Burnt bronze','Satin metallic'],
    woodland:['Woodland','Forest camouflage'],desert:['Desert','Sand camouflage']}
}
export const SLOT_NAMES={optic:'Optic',muzzle:'Muzzle',under:'Underbarrel',rail:'Accessory',feed:'Magazine',finish:'Finish'}
export function partLabel(gun,slot,id){
  const [name,detail]=PARTS[slot][id]
  if(slot!=='feed')return [name,detail]
  const count=id==='extended'?gun.extra:id==='box'?gun.box:PLATFORMS[gun.id].mag
  return [name+' · '+count,(gun.belt?'Belt':gun.pellets?'Tube':'Magazine')+' · '+detail]
}
const round=n=>Math.round(n*100)/100
const configs=new Map(),issued=new Map()
for(const sight of Object.values(SIGHTS))Object.freeze(sight)
export function configure(id,parts={}){
  if(typeof id!=='string'||!Object.hasOwn(PLATFORMS,id)||!parts||typeof parts!=='object'||
    Array.isArray(parts)||Object.keys(parts).some(key=>!SLOTS.includes(key)))return null
  const base=PLATFORMS[id],slots={...base.slots}
  for(const s of SLOTS){
    if(parts[s]!==undefined){
      if(!base.compatible[s].includes(parts[s]))return null
      slots[s]=parts[s]
    }
  }
  const key=[id,...SLOTS.map(s=>slots[s])].join('.')
  if(issued.has(key))return issued.get(key)
  if(configs.has(key))return configs.get(key)
  const {optic,muzzle,under,rail,feed}=slots
  const sight=SIGHTS[optic],power=sight.power||1
  const w={...base,slots:Object.freeze(slots),key,sight,power,
    fov:sight.fov||scopeFov(power),reserve:base.mag*base.spares,
    flash:1,motionSpread:2.15,brace:1,laser:null,light:false}
  w.handling*=sight.handling||1
  if(muzzle==='flash')w.flash=.75
  else if(muzzle==='warcomp'){w.kick*=.88;w.flash=.64;w.noise*=1.08}
  else if(muzzle==='brake'||muzzle==='tank'){w.kick*=.76;w.noise*=1.25;w.flash=1.17}
  else if(muzzle!=='plain'){
    w.suppressed=true
    w.noise*=muzzle==='integral'?.33:.55
    w.handling*=muzzle==='integral'?1:.91
    w.flash=.24
    w.kick*=.94
  }
  if(under==='stop')w.handling*=1.09
  if(under==='angled'){w.motionSpread=1.55;w.kick*=.95}
  if(under==='stub'){w.spread*=.78;w.handling*=1.04}
  if(under==='vertical'){w.kick*=.81;w.handling*=.96}
  if(under==='bipod'){w.brace=.58;w.handling*=.93}
  if(rail!=='bare'){
    w.light=['scout','x300','tlr','x400','lam'].includes(rail)
    if(w.light)w.handling*=rail==='tlr'?1.04:1.08
    if(rail!=='scout'&&rail!=='x300'){
      w.laser=rail==='mawl'||rail==='ngal'?'#76ff92':'#ff4934'
      w.spread*=rail==='mawl'?.61:rail==='ngal'?.84:.72
      if(rail==='ngal')w.motionSpread*=.75
      if(rail==='mawl')w.handling*=.94
    }
  }
  if(feed==='fast')w.reload*=.86
  if(feed==='box'||feed==='extended'){
    w.mag=feed==='box'?base.box:base.extra
    w.reload*=feed==='box'?1.22:1.15
    w.handling*=feed==='box'?.84:.91
  }
  w.reload=round(w.reload);w.kick=round(w.kick);w.noise=Math.round(w.noise)
  w.handling=round(w.handling)
  w.aiSpread*=Math.sqrt(w.spread/base.spread)
  w.aiCool/=Math.sqrt(w.handling/base.handling)
  // Match the player's minimum automatic fire interval on a 30 Hz host.
  w.aiCool=Math.max(w.cool,w.aiCool)
  if(configs.size>=256)configs.delete(configs.keys().next().value)
  configs.set(key,Object.freeze(w))
  return w
}
export function scopeFov(power){return power>1?360/Math.PI*Math.atan(Math.tan(67*Math.PI/360)/power):34}
export const powerFor=(w,low)=>low&&w.sight.low||w.power
export const fovFor=(w,low)=>low&&w.sight.low?(w.sight.flip?SIGHTS[w.sight.open].fov:scopeFov(w.sight.low)):w.fov
export const braced=(w,p)=>p.moving>.25||p.lean?1:p.mountHeight&&w.brace<1?.34:p.crouch?w.brace:1
export function readBuild(key){
  if(typeof key!=='string'||key.length>96)return null
  if(issued.has(key))return issued.get(key)
  if(configs.has(key))return configs.get(key)
  const [id,...parts]=key.split('.')
  if(parts.length!==SLOTS.length)return null
  return configure(id,Object.fromEntries(SLOTS.map((s,i)=>[s,parts[i]])))
}
export const ARMORY=Object.freeze(Object.fromEntries(list.map(p=>[p.id,configure(p.id)])))
for(const gun of Object.values(ARMORY))issued.set(gun.key,gun)
configs.clear()
// Preserve the original patrol balance on large maps. A small detachment
// has room for only one of each class before adding another rifleman.
const patrol=['ak47','ak74','aks','rpk','ak47','svd','ak74','pkm']
const detachment=['ak47','aks','svd','rpk','ak74']
export const issueGuard=(i,count=8)=>ARMORY[count>=4&&count<=5?detachment[i]:patrol[i%8]]

// Numeric wire IDs keep a ten-soldier snapshot compact. Both peers must
// share the catalog version. Save data uses named parts to survive reordering.
export function encodeBuild(gun){
  let code=list.indexOf(PLATFORMS[gun.id])
  for(const s of SLOTS)code=code*32+gun.compatible[s].indexOf(gun.slots[s])
  return code
}
export function decodeBuild(code){
  if(!Number.isSafeInteger(code)||code<0)return null
  const index=Math.floor(code/32**SLOTS.length),base=list[index]
  if(!base)return null
  const parts={}
  for(let i=SLOTS.length-1;i>=0;i--){
    const s=SLOTS[i],id=base.compatible[s][code%32]
    if(!id)return null
    parts[s]=id;code=Math.floor(code/32)
  }
  return configure(base.id,parts)
}
