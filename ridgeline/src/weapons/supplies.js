import {tint} from '../mesh.js'
import {ink,black,poly,steel,edge,white,brass,olive,rubber,sides,nickel} from './parts.js'

const amber=0xe3af43,thread=0xb8ac8e
// The support tools are held with the broad face towards +Z. Their grip
// spacing and centre of mass match the two-handed carry animation.
function stencil(b,x,y,z,word,size,c=white){
  const start=b.positions.length
  b.label(0,0,0,word,size,c,1)
  for(let j=start;j<b.positions.length;j+=3){
    b.positions[j]=x*.001-b.positions[j+2]
    b.positions[j+1]+=y*.001
    b.positions[j+2]=z*.001
    b.normals[j]=0;b.normals[j+2]=1
  }
}
function seam(b,x,y,z,w,h,c){
  if(!b.fine)return
  const count=Math.ceil(Math.hypot(w,h)/5)
  for(let j=0;j<count;j++){
    const t=(j+.5)/count
    b.box((x+t*w)*.001,(y+t*h)*.001,z*.001,w?.003:.001,h?.003:.001,.0009,c)
  }
}
function satchel(b,field){
  const fabric=field?0x796a50:0x505e46,strap=field?0x504634:0x303930
  const trim=tint(fabric,1.16),gusset=tint(fabric,.77)
  b.finish(.93,.03)
  b.block(0,0,0,.235,.147,.118,fabric,.022)
  b.block(0,0,.055,.219,.121,.024,strap,.015)
  b.block(0,.003,.068,.2,.113,.017,gusset,.013)
  b.block(0,.003,.073,.193,.11,.011,fabric,.013)
  b.block(0,.072,0,.219,.01,.099,strap)
  // Bound edges on the outer pocket and reinforced lower corners.
  for(const s of sides){
    b.block(0,s*.067,0,.201,.009,.121,gusset)
    b.block(s*.108,-.045,0,.023,.042,.12,strap,.007)
    b.block(s*.109,-.04,0,.023,.019,.123,gusset)
    b.block(s*.108,.011,0,.024,.075,.115,fabric,.006)
    b.block(s*.113,.012,.005,.016,.012,.106,strap)
    b.block(s*.082,0,0,.024,.156,.122,strap)
    b.block(s*.082,.004,.073,.023,.128,.015,strap)
    b.block(s*.082,.002,-.061,.024,.132,.008,strap)
    b.block(s*.084,.088,0,.024,.033,.046,strap,.003)
    b.block(s*.085,.086,0,.021,.021,.05,gusset,.003)
    b.block(s*.082,.028,.081,.032,.032,.013,rubber,.005)
    b.block(s*.082,.028,.087,.026,.023,.004,steel)
    b.block(s*.082,.028,.09,.02,.017,.004,black)
    b.box(s*.082,.028,.092,.014,.012,.003,strap)
    for(let i=0;i<3;i++)b.box(s*.082,.024+.004*i,.094,.013,.001,.001,trim)
    for(const k of sides)seam(b,s*82+k*8,-55,81,0,61,trim)
    if(b.fine){
      b.block(s*.082,-.031,.081,.025,.022,.005,gusset)
      for(const k of sides)b.box(s*.082,-.031,.084,.027,.0014,.001,trim,0,0,k*.68)
      for(let i=0;i<8;i++)b.box(s*.121,.036-i*.006,0,.001,.001,.089,trim)
    }
  }
  b.block(0,.102,0,.166,.015,.04,strap)
  b.block(0,.103,0,.119,.02,.044,gusset)
  b.block(0,.102,0,.111,.018,.047,fabric)
  seam(b,-50,106,24,100,0,thread)
  for(const y of [-47,53])seam(b,-65,y,78.6,130,0,trim)
  b.block(0,.059,.06,.161,.009,.019,strap)
  b.block(0,.063,.061,.155,.006,.017,ink)
  if(!b.fine)return
  b.finish(.58,.59)
  for(let i=0;i<36;i++){
    const s=i%2?1:-1
    b.box((i-17.5)*.0042,.065,.061+s*.003,.0025,.0025,.009,steel)
  }
  // Zipper slider, pull and short cord.
  b.block(-.042,.068,.065,.019,.008,.018,steel)
  b.block(-.042,.073,.069,.01,.005,.016,edge)
  b.bar([-74,-72,-42],[-85,-65,-40],1.85,black)
  b.bar([-85,-65,-40],[-91,-38,-54],1.6,black)
  b.bar([-75,-70,-42],[-88,-41,-58],1.9,poly)
  b.block(-.056,.036,.09,.009,.016,.009,rubber,.002)
  // Ladder webbing on the reverse stays visible when the bag rotates.
  b.finish(.94,.02)
  for(let j=0;j<3;j++){
    const y=.041-j*.041
    b.block(0,y,-.062,.198,.024,.009,strap)
    for(let k=-2;k<=2;k++){
      b.block(k*.035,y,-.067,.031,.024,.005,gusset)
      b.box(k*.035-.013,y,-.07,.0014,.021,.001,trim)
    }
  }
}

export function medkit(b){
  satchel(b,true)
  b.block(0,.002,.08,.085,.084,.006,0x373d32,.007)
  b.block(0,.002,.084,.074,.074,.005,0xa4472c,.006)
  b.box(0,.002,.087,.051,.017,.003,0xe6dfc6)
  b.box(0,.002,.087,.017,.051,.003,0xe6dfc6)
  for(const s of sides){
    b.box(s*.052,0,.079,.007,.081,.004,thread)
    seam(b,s*39,-32,83,0,67,thread)
    seam(b,-34,s*39+2,83,68,0,thread)
  }
  stencil(b,1,-41,79,'IFAK',6)
}
export function ammo(b){
  satchel(b,false)
  b.block(0,.005,.08,.115,.088,.009,0x2b352a,.007)
  b.finish(.43,.77)
  for(let i=-2;i<=2;i++){
    const x=.018*i
    b.turn(x,0,.085,[[0,-.037],[.0076,-.037,brass],[.0076,-.033,brass],
      [.0063,-.032,0x95733a],[.0063,-.03,0xb19050],[.0074,-.029,brass],
      [.0068,.021,brass],[.0048,.027,0xc09b55],[.0048,.033,brass],
      [.0043,.034,0xbb7647],[.0037,.044,0xbc7545],[.0014,.051,0xd4956c],[0,.052,brass]
    ],b.fine?18:8,1)
  }
  b.finish(.89,.02)
  for(let i=-2;i<=2;i++){
    b.block(.018*i,-.011,.092,.018,.024,.009,olive)
    b.box(.018*i+.008,-.011,.096,.002,.022,.002,thread)
  }
  b.block(0,-.012,.097,.066,.014,.003,0x273026)
  stencil(b,0,-8,99,'RESERVE',7)
}

export function scanner(b){
  const field=0x516059
  b.finish(.66,.27)
  b.block(0,-.001,0,.226,.129,.116,field,.015)
  b.block(0,0,.056,.197,.113,.018,rubber,.013)
  b.block(0,.006,.067,.166,.079,.008,0x1c3034,.008)
  b.block(0,.006,.072,.157,.072,.004,0x213e45,.005)
  b.finish(.53,.56)
  for(const s of sides){
    b.lathe(-9,[[135,30],[168,31,ink],[168,38,steel],[165,41,black],[112,41,poly],
      [108,40,steel],[94,39,field],[87,41,black],[43,41,field]],s*65,32)
    for(let j=0;j<3;j++)b.tubeZ(151-j*12,-9,6,44,rubber,s*65,32)
    b.tubeZ(148,-9,6,34,0x17323e,s*65,32)
    b.tubeZ(151,-16,2,13,0x345766,s*65+10)
    b.tubeZ(152,-21,2,6,0x588e99,s*65+10)
    b.block(s*.109,.004,.003,.028,.118,.123,black,.008)
    for(let j=0;j<5;j++)b.block(s*.109,.039-.016*j,.065,.019,.007,.007,steel,.002)
    for(let j=0;j<7;j++)b.block(s*.123,.045-.014*j,0,.005,.007,.079,rubber)
    for(let j=0;j<4;j++)b.box(s*(.012+.014*j),.006,.075,.003,j?.008:.017,.001,0x77c5ae)
    b.box(0,.006+s*.017,.075,.002,.012,.001,0x80deb4)
    for(const y of [-.042,.042]){
      b.barrel(s*.088,y,.066,.0048,.005,nickel,12)
      b.barrel(s*.088,y,.069,.0027,.002,ink,6)
    }
    b.block(s*.059,.064,0,.061,.018,.076,black,.004)
    b.tube(s*.059,.076,0,.019,.012,steel,1,24)
    b.tube(s*.059,.084,0,.015,.006,s<0?poly:amber,1,24)
  }
  b.block(0,.051,0,.047,.071,.082,field,.007)
  b.tube(0,.093,0,.02,.016,black,1,24)
  b.turn(0,0,0,[[.019,.09],[.022,.093,steel],[.022,.103,poly],[.019,.105,steel],[0,.105,black]],30,1,.0013)
  for(let i=0;i<6;i++)b.box(-.041+.016*i,-.044,.066,.009,.006,.003,i<3?amber:edge)
  b.box(0,.006,.075,.004,.004,.002,amber)
  stencil(b,-49,37,75,'DAY',6.4,0x7abfa1)
  stencil(b,48,37,75,'RNG',6.4,0x7abfa1)
}
