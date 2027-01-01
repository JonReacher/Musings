// Siesta's architectural kit. The same batches feed both renderers and
// the ballistics mesh, so a glimpse through a gap is a real firing lane.
import {Matrix4} from 'three'
import {PI,TAU,rng} from './world.js'
import {BARK,PLASTER,STONE,TILE,PLANK,STEEL,GLASS,LAMP,ROCK,FLAT,CARDON} from './scenery.js'
import {blades,cardon} from './desert.js'
import {tint} from './mesh.js'
import {masonry} from './wall-ground.js'
import {courtyard,checkpointTrim,roadSign,terminal} from './high/cover.js'
import {palmTrunk,pinnae,frond,cardonBloom,waxedStem,waxedLeaf,nopalSpines,blossom} from './high/nature.js'
import {tentcloth,facadeTrim,houseTrim,missionTrim,fieldTent} from './high/village.js'
import {market,relay,chimney,fountainTrim,cutPaper,campFlag} from './high/landmarks.js'

const cream=0xe9dac1,iron=0x342f30,cedar=0x68493e,clay=0xa76d54
// Limewash, lower protective coat and painted joinery.
const homes=[
  [0xc7a97b,0x8a5441,0x345e69],[0x7bb0ba,0x365e6a,0x643e40],
  [0xc59a89,0x94514c,0x355664],[0xecdfc6,0x84443f,0x3f515e],
  [0x88acc9,0x435d7e,0x6d483d],[0xd2baa2,0xa77159,0x3b6a78],
  [0xb27f70,0x7c3b42,0x3f585d],[0xddcf9e,0x925e49,0x344c62]
]
// Simple stroke lettering on painted boards. Keep signs legible on both
// software and WebGL without texture swaps or a dependency on system fonts.
const glyphs={
  0:'0004242000',1:'031410 0020',2:'042422020020',3:'04242000 0222',4:'040222 2420',
  5:'240402222000',6:'24140300202202',7:'042410',8:'0004242000 0222',9:'002024040222',
  A:'0003142320 0121',B:'000414231202 1212211000',C:'241403011020',D:'00041423211000',
  E:'24040020 0212',F:'000424 0212',G:'2414030110202212',H:'0004 2024 0222',
  I:'0424 1410 0020',L:'040020',M:'0004122420',N:'00042024',O:'0004242000',
  J:'0424 24211001',K:'0004 240220',P:'0004242202',Q:'0004242000 1120',
  R:'0004242202 1220',S:'240402222000',T:'0424 1410',U:'0401102124',V:'0402102224',
  W:'0400122024',X:'0420 0024',Y:'041224 1210',Z:'04240020','>':'032201','<':'230221'
}
export function paint(b,word,x,y,z,h,col){
  const unit=h*.25
  b.use(FLAT)
  for(let i=0;i<word.length;i++){
    const paths=glyphs[word[i]]
    if(!paths)continue
    const left=x+(3.55*(i-(word.length-1)/2)-1)*unit
    for(const stroke of paths.split(' '))for(let j=2;j<stroke.length;j+=2){
      const a=+stroke[j-2],c=+stroke[j-1],dx=+stroke[j]-a,dy=+stroke[j+1]-c
      b.box(left+(a+dx*.5)*unit,y+(c+dy*.5-2)*unit,z,(Math.hypot(dx,dy)+.47)*unit,
        .55*unit,.018,col,0,0,Math.atan2(dy,dx))
    }
  }
}
function arch(b,x,y,z,r,width,depth,col,n=11){
  b.use(PLASTER,.55)
  for(let i=0;i<n;i++){
    const a=(i+.5)*PI/n
    b.box(x+r*Math.cos(a),y+r*Math.sin(a),z,width,2*(r+width*.49)*Math.tan(PI/(2*n)),depth,
      tint(col,.93+i%3*.037),0,0,a)
  }
}
function grille(b,x,y,z,w,h,n){
  const f=b.use(STEEL).fine()
  for(let i=0;i<=n;i++)f.box(x+w*(i/n-.5),y,z,.035,h,.044,iron)
  for(const dy of [-.29,.29])f.box(x,y+h*dy,z+.012,w+.08,.046,.056,iron)
}
// Each wall is cut into masonry piers, window sills and lintels. Doorways
// and the spaces between the rejas are empty in the projectile mesh too.
function facade(b,o,face,color,base,trim){
  const {width,z,gap,depth:t,windows,r}=face,{h}=o.plan
  const church=o.k==='iglesia',tent=o.k==='tent',shop=o.k==='posada'
  const w=width/2,mid=z-t/2,top=tent?2.04:church?2.43:shop?2.52:2.19
  const openings=windows.slice()
  if(gap)openings.push({x:0,w:gap,bottom:0,top,door:true})
  const panel=(left,right,lo,hi)=>{
    if(right<=left||hi<=lo)return
    const x=(left+right)/2,d=right-left
    b.use(tent?FLAT:PLASTER)
    if(hi-lo>1.6&&d>.42)b.solid(x,(hi+lo)/2,mid,d,hi-lo,t,color)
    else b.box(x,(hi+lo)/2,mid,d,hi-lo,t,color)
    if(b.high&&tent)tentcloth(b,x,(hi+lo)/2,z,d,hi-lo,color)
  }
  let from=-w
  for(const hole of openings.sort((a,b)=>a.x-b.x)){
    const {x,bottom,top,w}=hole,left=x-w/2,right=x+w/2
    panel(from,left,-.21,h)
    panel(left,right,-.21,bottom)
    if(hole.door&&!tent){
      // Continuous extrados, including the inside of the reveal. The
      // surrounding masonry meets the trim on both faces of the wall.
      b.use(PLASTER)
      const n=14,arc=i=>[x-w*.5*Math.cos(PI*i/n),top+w*.5*Math.sin(PI*i/n)]
      for(let i=0;i<n;i++){
        const [a,y]=arc(i),[c,u]=arc(i+1)
        b.tri(a,y,z,c,u,z,c,h,z,color)
        b.tri(a,y,z,c,h,z,a,h,z,color)
        b.tri(a,y,z-t,c,h,z-t,c,u,z-t,color)
        b.tri(a,y,z-t,a,h,z-t,c,h,z-t,color)
        b.tri(a,y,z-t,c,u,z-t,c,u,z,cream)
        b.tri(a,y,z-t,c,u,z,a,y,z,cream)
      }
    }else panel(left,right,top,h)
    from=right
  }
  panel(from,w,-.21,h)
  if(tent)return
  // Two-tone limewash ends either side of the opening. The same dado
  // continues around the room inside.
  for(const s of [-1,1]){
    const x=s*(w/2+gap/4),d=w-gap/2
    b.use(STONE).box(x,.013,z+.012,d,.39,.082,0xa0907f)
    b.use(PLASTER).box(x,.51,mid,d,.846,t+.038,base)
    b.box(x,.94,mid,d,.079,t+.076,cream)
  }
  b.use(PLASTER).box(0,h-.122,mid,width+.095,.19,t+.162,cream)
  if(gap){
    for(const s of [-1,1]){
      const x=s*(gap/2+.1)
      b.use(PLASTER).box(x,top/2,z+.075,.221,top,.239,cream)
      b.box(x,top,z+.096,.35,.175,.286,cream)
      b.use(PLANK).box(x,top/2,z-t-.04,.149,top,.104,trim)
      if(!church&&(!r||r===2)){
        // Double panel doors folded back flat against the facade.
        const leaf=gap*.36,dx=s*(gap/2+leaf/2+.23)
        b.box(dx,top/2,z+.164,leaf,top-.07,.105,trim)
        for(const y of [.26,.74])b.box(dx,y*top,z+.22,leaf-.154,top*.398,.048,tint(trim,1.3))
        for(const y of [.19,.79])b.use(STEEL).box(dx-s*.165,top*y,z+.262,leaf*.56,.056,.052,iron)
        b.fine().oval(dx+s*leaf*.31,1.15,z+.277,.048,.057,.059,0xcab48e)
      }
    }
    arch(b,0,top,z+.095,gap/2+.071,.259,.225,cream,14)
    arch(b,0,top,z-t-.03,gap/2+.058,.143,.108,trim,14)
    b.use(ROCK).box(0,.022,z+.096,gap+.32,.12,.53,0xcbb8a0)
  }
  for(const {x,w,bottom:lo,top:hi} of windows){
    const y=(lo+hi)/2
    for(const s of [-1,1]){
      b.use(PLASTER).box(x+s*(w/2+.052),y,mid,.108,hi-lo+.19,t+.14,cream)
      b.use(PLANK).box(x+s*w/2,y,mid,.083,hi-lo,t*.74,trim)
      if(!church&&r%2===0&&hi-lo>1.2&&s*x>0){
        b.box(x+s*(w/2+.37),y,z+.11,.46,hi-lo,.099,trim)
        for(const dy of [-.38,.38])b.box(x+s*(w/2+.37),y+dy*(hi-lo),z+.171,.48,.082,.08,tint(trim,1.31))
      }
    }
    b.use(PLASTER).box(x,hi+.049,mid,w+.27,.125,t+.196,cream)
    b.use(ROCK).box(x,lo-.042,mid+.014,w+.371,.143,t+.302,0xcab8a3)
    if(church){
      b.use(STEEL).box(x,y,mid,.05,hi-lo,.06,iron)
      b.box(x,y+.33,mid,w,.062,.065,iron)
      for(const s of [-1,1])b.use(GLASS).box(x+s*w*.4,y,mid,w*.19,hi-lo,.079,0x3b708e)
    }else if(r%2===0||lo>1.72)grille(b,x,y,z+.1,w,hi-lo,Math.ceil(w/.3))
  }
  if(b.high)facadeTrim(b,o,face,top,base,trim)
}
function shell(b,o,color,base,trim){
  const original=b.location.clone(),rot=new Matrix4()
  for(const f of o.plan.faces){
    b.location.copy(original).multiply(rot.makeRotationY(-PI*.5*f.r))
    facade(b,o,f,color,base,trim)
  }
  b.location.copy(original)
}
function roof(b,w,d,h,col){
  const slope=.25,peak=h+w*.5*Math.tan(slope)
  for(const s of [-1,1]){
    const edge=w*.5+.45
    b.use(PLASTER).tri(-s*w/2,h,s*d/2,s*w/2,h,s*d/2,0,peak,s*d/2,col)
    b.use(TILE,.9).box(s*edge/2,peak-edge*.5*Math.tan(slope),0,edge/Math.cos(slope),.17,d+.84,
      clay,0,0,-s*slope)
    b.use(PLANK).box(s*edge,h-.2,0,.11,.18,d+.91,cedar)
    // Segmented convex ridge and fascia at the eaves.
    b.use(TILE).box(s*edge/2,peak-edge*.5*Math.tan(slope),s*(d/2+.424),edge/Math.cos(slope),.23,.1,
      0xb28265,0,0,-s*slope)
  }
  b.use(TILE).tube(0,peak+.072,0,.145,d+.98,0xb4876d,1,8,PI/2)
}
function building(b,o){
  const {w,d,h,variant,site}=o.plan,shop=o.k==='posada',shed=o.k==='bodega'
  const [color,base,trim]=site==='A'?[0xba9678,0x713b37,0x245055]:
    site==='B'?[0x71adbb,0x2c5366,0x7b4a3d]:site==='C'?[0xd9cdad,0x5b6768,0x394253]:
    shed?[0xd7c4ac,0x804a42,0x6b5440]:homes[variant]
  const flat=shop||site==='C'||!shed&&variant%3===1
  shell(b,o,color,base,trim)
  if(flat){
    b.use(PLASTER).box(0,h+.15,0,w,.47,d,color)
    b.box(0,h+.43,0,w+.18,.13,d+.18,clay)
    if(!site&&(shop||variant===4)){
      b.use(STEEL).tube(-w*.23,h+1.02,-d*.23,.69,1.25,0x423739,.88,12)
      for(const y of [.56,1.44])b.tube(-w*.23,h+y,-d*.23,.7,.071,0x272729,1,12)
      b.tube(-w*.23,h+1.69,-d*.23,.32,.14,0x302d2a)
    }
    for(let i=-3;i<=3;i++)b.use(PLANK).box(i*1.06,h-.38,d*.5+.11,.17,.19,.29,cedar)
  }else roof(b,w,d,h,color)
  const sign=site==='A'?'MEZCAL':site==='B'?'MERCADO':site==='C'?'RADIO':o.plan.sign
  const z=d*.5
  if(o.plan.address){
    // Glazed number tile and a wrought-iron lantern flank the main arch.
    const f=b.fine()
    f.use(FLAT).box(1.49,2.51,z+.027,.487,.343,.064,0x314970)
    f.box(1.49,2.51,z+.062,.424,.283,.028,0xefe4ca)
    paint(f,String(o.plan.address),1.49,2.51,z+.089,.182,0x273d63)
    f.use(STEEL).box(-1.49,2.8,z+.166,.047,.047,.338,iron)
    f.tube(-1.49,2.71,z+.271,.137,.152,iron,.39,6)
    b.night?.add(b,'lantern',-1.49,2.54,z+.271)
    f.use(LAMP).tube(-1.49,2.54,z+.271,.093,.211,0xffc864,1,6)
    f.use(STEEL).tube(-1.49,2.392,z+.271,.057,.097,iron,1.98,6)
  }
  if(shop){
    // High single-storey shop halls with corbelled canopies and fascia.
    b.use(TILE).box(0,3.47,z+.81,w+.1,.17,1.79,clay,.28)
    b.use(PLANK).box(0,3.14,z+1.626,w+.17,.175,.11,cedar)
    for(const s of [-1,1])for(let i=0;i<3;i++){
      const x=s*(1.32+i*1.42)
      b.box(x,3.39,z+.83,.156,.174,1.85,cedar,.28)
      b.box(x,2.95,z+.51,.142,.132,1.36,cedar,-.65)
    }
  }
  if(site==='A'){
    // The mezcalera has a brick parapet, arched coping and copper finials.
    for(const [y,width] of [[4.44,6.18],[4.96,4.65],[5.47,3.38]]){
      b.use(PLASTER).box(0,y,z+.23,width,.654,.48,color)
      b.box(0,y+.316,z+.23,width+.147,.112,.621,cream)
    }
    for(const s of [-1,1]){
      b.use(PLASTER).box(s*4.99,2.11,z+.15,.487,4.52,.471,color)
      for(const y of [.51,4.36])b.box(s*4.99,y,z+.131,.684,.39,.629,cream)
      b.use(STEEL).oval(s*4.99,4.8,z+.181,.219,.26,.219,0xb39a7a)
    }
    b.use(PLASTER).tube(0,5.19,z+.47,.492,.128,cream,1,16,PI/2)
    for(let i=-2;i<=2;i++)b.use(FLAT).box(i*.089,5.14,z+.56,.093,.481,.028,trim,0,0,-i*.573)
  }else if(site==='B'){
    for(let i=-9;i<=9;i++){
      const c=i%2?0x9e4740:0xefe3c9
      b.use(PLASTER).box(i*.57,3.169,z+.97,.573,.098,2.089,c,.233)
      b.box(i*.57,2.799,z+1.979,.57,.326,.079,c)
    }
    for(const s of [-1,1])b.use(PLANK).box(s*5.03,2.64,z+.69,.152,.14,1.863,cedar,-.484)
  }else if(site==='C'){
    // An exposed roof-mounted receiving dish and bundled conduit.
    b.use(STEEL).tube(2.94,5.26,-1,.143,1.67,iron)
    b.tube(2.94,6.08,-1,1.24,.572,0xd4d4c7,.44,16,-1.12,-.591)
    b.tube(2.94,6.08,-.93,1.125,.59,0x989fa0,.225,16,-1.12,-.591)
    b.rod(2.94,6.08,-1,3.383,6.59,-.152,.049,iron)
    for(const s of [-1,1]){
      b.box(s*4.73,3.028,z+.161,.772,1.206,.448,0x718284)
      for(let i=0;i<6;i++)b.box(s*4.73,2.83+i*.117,z+.394,.554,.048,.058,iron)
      for(let i=0;i<2;i++)b.box(s*(4.69+i*.139),1.237,z+.117,.068,2.44,.085,iron)
    }
  }
  if(sign){
    const y=shop?4.095:site==='A'?4.129:3.792,board=sign.length>7?5.71:4.79
    const front=z+(site==='A'?.33:0)
    b.use(PLANK).box(0,y,front+.24,board,.77,.15,site==='B'?0x7b3935:0x2f4c54)
    for(const dy of [-.355,.355])b.box(0,y+dy,front+.316,board,.042,.034,0xd4b38a)
    paint(b,sign,0,y,front+.33,.46,cream)
  }
  if(b.high)houseTrim(b,o,flat,sign,trim)
}
function cross(b,x,y,z,scale){
  b.use(STEEL)
  b.box(x,y,z,.10*scale,1.5*scale,.12*scale,iron)
  b.box(x,y+.24*scale,z,.86*scale,.108*scale,.13*scale,iron)
}
function church(b,o){
  // A stepped, limewashed mission facade with twin open bell chambers.
  const gold=0xd6b888,white=0xeee2c8,blue=0x3e7285
  shell(b,o,gold,0xa78a69,0x624032)
  roof(b,8.68,13.69,5.49,gold)
  const z=7
  b.use(PLASTER).box(0,5.88,6.72,8.9,.89,.56,gold)
  b.box(0,6.52,6.72,5.7,.75,.56,gold)
  b.box(0,7.14,6.72,4.07,.73,.56,gold)
  b.box(0,7.86,6.72,2.53,.73,.56,gold)
  for(const [y,w] of [[5.94,6.04],[6.88,5.8],[7.51,4.19],[8.24,2.71]])
    b.box(0,y,6.76,w,.19,.77,white)
  cross(b,0,9,6.8,1.1)
  arch(b,0,2.42,z+.157,1.49,.29,.36,white,15)
  for(const s of [-1,1]){
    b.use(PLASTER).tube(s*1.49,1.2,z+.142,.161,2.48,white,1,10)
    b.box(s*1.49,2.42,z+.15,.49,.2,.46,white)
    b.box(s*1.49,.42,z+.15,.47,.82,.46,0xbba28d)
    const x=s*3.45,t=5.73
    b.solid(x,6.984,t,2.17,3.16,2.34,gold)
    for(const dx of [-1,1])b.box(x+.92*dx,4.22,t+1.16,.24,8.38,.16,white)
    for(const y of [5.98,8.35,8.7,11.33,11.66])
      b.box(x,y,t,2.56,.23,2.68,white)
    b.box(x,6.94,t+1.17,.84,.92,.14,blue,0,0,PI/4)
    b.box(x,6.94,t+1.27,.42,.46,.09,white,0,0,PI/4)
    for(const dx of [-.83,.83])for(const dz of [-.86,.86]){
      b.box(x+dx,10,t+dz,.44,2.68,.5,white)
      b.box(x+dx,10,t+dz,.49,2,.55,gold)
    }
    for(const face of [-1,1])arch(b,x,10.28,t+face*.93,.83,.39,.49,white)
    b.use(PLANK).box(x,10.71,t,1.88,.15,.21,cedar)
    b.use(STEEL).tube(x,10.41,t,.092,.66,iron)
    b.tube(x,9.78,t,.49,.86,0x9c7e56,.6,12)
    b.tube(x,9.36,t,.58,.175,0xbda479,.88,12)
    b.oval(x,9.16,t,.104,.182,.104,iron)
    b.use(PLASTER).tube(x,11.96,t,1.09,.57,blue,.86,12)
    b.use(TILE).oval(x,12.19,t,.99,1.27,.99,clay,true)
    b.use(ROCK).tube(x,13.43,t,.17,.42,cream)
    cross(b,x,14.07,t,.87)
    // Deep buttresses flank the nave.
    for(const sideZ of [-5.76,-3.24,3.24,5.76])
      b.use(PLASTER).box(s*4.55,2.38,sideZ,.43,4.9,.71,white)
  }
  for(const [r,d,col] of [[.85,.08,white],[.69,.145,blue],[.51,.2,iron]])
    b.use(PLASTER).tube(0,4.92,z+d,r,.14,col,1,20,PI/2)
  for(let i=0;i<4;i++)b.box(0,4.92,z+.29,.052,1.05,.063,cream,0,0,i*PI/4)
  b.use(PLASTER).tube(0,6.68,-2.44,2.72,2.35,white,1,16)
  b.tube(0,7.7,-2.44,2.84,.32,blue,1,16)
  b.use(TILE).oval(0,8.065,-2.44,2.71,2.345,2.71,0xb98462,true)
  cross(b,0,10.74,-2.44,1.16)
  if(b.high)missionTrim(b)
}
function fountain(b,skirt){
  for(const [r,y,h,color] of [[2,.1-skirt/2,.48+skirt,0x9e8f7e],[1.91,.42,.41,0xab9986],[1.98,.65,.17,0xdcccb5],
    [.6,.96,.81,0xc5b79e],[.86,1.39,.15,cream],[.24,1.66,.54,0xb8aa92],[.51,1.97,.12,cream]])
    b.use(ROCK).tube(0,y,0,r,h,color,1,16)
  b.use(GLASS).tube(0,.74,0,1.77,.025,0x4c8294,1,16)
  b.oval(0,2.13,0,.115,.19,.115,0x80c3d6)
  if(b.high)return fountainTrim(b)
  for(let i=0;i<8;i++){
    const a=TAU*i/8,x=Math.cos(a),z=Math.sin(a)
    b.rod(x*.81,1.44,z*.81,x*1.12,.73,z*1.12,.024,0x9ecbce,1,4)
  }
}
// Open-sided puestos have an accessible vendor aisle behind the counter.
function stall(b,o,r,skirt){
  const kind=Math.abs(Math.round(o.x)+Math.round(o.z))%4
  const stripe=[0xb05d4f,0x3d7b82,0xc6aa77,0x457095][Math.abs(Math.round(o.x)*7+Math.round(o.z))%4]
  const light=0xd9c9ae
  b.use(PLANK).solid(0,.356-skirt/2,0,3.4,.976+skirt,1.06,0x7f5845)
  b.box(0,.85,0,3.58,.152,1.154,0x9e8266)
  for(const x of [-1.61,1.61]){
    for(const z of [-.49,.49])b.box(x,1.33-skirt/2,z,.096,2.78+skirt,.096,cedar)
    b.box(x,2.508,-.46,.098,.123,2.369,cedar)
    b.box(x,2.199,-.918,.09,.109,1,cedar,.62)
  }
  for(let i=0;i<9;i++){
    const x=(i-4)*.43,col=i%2===0?stripe:cream
    for(const s of [-1,1]){
      b.use(PLASTER,.64).box(x,2.69,s*.57-.46,.432,.085,1.265,col,s*.389)
      b.box(x,2.29,s*1.147-.46,.428,.316,.068,col)
    }
  }
  if(kind===1){
    // Bright folded textiles, with a sarape hanging over the counter.
    for(let i=0;i<3;i++)for(let j=0;j<3;j++){
      const x=(i-1)*.94,y=.996+j*.131,col=papers[(i*3+j)%papers.length]
      b.use(FLAT).box(x,y,0,.851,.135,.958,col)
      for(const s of [-1,1])b.box(x+s*.282,y,.009,.073,.146,.986,light)
    }
    b.box(-.86,.53,.593,.935,.836,.031,stripe)
    for(const y of [.26,.32,.804])b.box(-.86,y,.616,.93,.046,.023,light)
    b.box(-.86,.57,.616,.25,.25,.026,cream,0,0,.785)
    b.box(-.86,.57,.631,.135,.135,.026,0xac6c53,0,0,.785)
  }else if(kind===2){
    for(let i=0;i<6;i++){
      const x=(i-2.5)*.52,z=(i%2-.5)*.43,col=[0x335476,0xad775f,0x3f737d][i%3],h=1.13+i%2*.063
      b.use(PLASTER).tube(x,h-.09,z,.159,(h-.926)*1.19,col,1.55,10)
      b.tube(x,h+.092,z,.246,.163,col,.55,10)
      b.tube(x,h+.199,z,.132,.076,cream,1.08,10)
      b.use(FLAT).tube(x,h+.247,z,.121,.015,iron,1,10)
      b.tube(x,h+.01,z,.252,.052,light,1,10)
    }
  }else for(let i=0;i<4;i++){
    const x=(i-1.5)*.771
    b.use(PLANK).box(x,.994,0,.743,.158,1.021,light)
    const col=[0xc69d6d,0x727d42,0xb45c4a,0x5e8552][i]
    for(let j=-1;j<=1;j++)for(const s of [-1,1]){
      const dx=s*.166+r()*.04-.02
      b.use(FLAT).oval(x+dx,1.16+r()*.036,j*.296,.162,.143,.156,tint(col,.95+r()*.18),b.high)
    }
    b.oval(x,1.323,0,.155,.144,.149,col,b.high)
  }
  if(b.high)market(b,kind,stripe)
}
function tent(b,o){
  const [roof,cloth]=o.z< -90?[0x7c8176,0x5f635d]:o.z<0?[0x969683,0x60685f]:
    o.x<0?[0xaa9b7e,0x80745d]:[0x898e73,0x5a6b55]
  shell(b,o,cloth)
  for(const s of [-1,1]){
    b.use(FLAT).tri(-s*2.5,2.05,s*2,s*2.5,2.05,s*2,0,3.02,s*2,cloth)
    b.tri(s*2.5,2.05,s*2,-s*2.5,2.05,s*2,0,3.02,s*2,cloth)
    b.box(s*1.29,2.508,0,2.79,.095,4.33,roof,0,0,-s*.366)
    for(const z of [-2,2]){
      b.use(PLASTER).box(s*1.27,1.02,z,.356,2.13,.25,roof,0,0,s*.138)
      b.use(PLANK).box(s*1.27,1.02,z,.415,.132,.272,0x423a2a)
      b.use(STEEL).box(s*2.47,1,z,.079,2.16,.105,iron)
    }
    b.use(PLASTER).box(s*2.5,1.81,0,.211,.27,1.663,roof)
  }
  b.use(STEEL).box(0,2.9,0,.11,.11,4.21,iron)
  // Stencilled bars face both approaches, above the open canvas flaps.
  for(const s of [-1,1]){
    b.use(FLAT).box(0,2.379,s*2.018,1.16,.293,.052,0x673936)
    for(const x of [-.235,0,.235])b.box(x,2.379,s*2.053,.103,.214,.036,0xbeb587,0,0,-.392)
  }
  if(b.high)fieldTent(b,roof)
}
function radio(b,skirt){
  b.use(STONE).solid(0,.35-skirt/2,0,3.6,1.13+skirt,3.6,0x909899)
  const tintAt=j=>j%2?0xd5d5d1:0x90443f
  for(let j=0;j<7;j++){
    const lo=.9+j*2.53,hi=lo+2.53,r=1.39-.137*j,t=r-.137,col=tintAt(j)
    b.use(STEEL)
    for(const s of [-1,1]){
      for(const q of [-1,1]){
        b.rod(s*r,lo,q*r,s*t,hi,q*t,.087,col,1,5)
        b.rod(s*r,lo,q*r,-s*t,hi,q*t,.047,col,1,4)
        b.rod(s*r,lo,q*r,s*t,hi,-q*t,.047,col,1,4)
      }
      b.box(0,hi,s*t,t*2,.11,.11,col)
      b.box(s*t,hi,0,.11,.11,t*2,col)
    }
  }
  for(const [y,s] of [[7,-1],[12.5,1],[16,1]]){
    b.rod(0,y,0,1.76*s,y,0,.115,iron)
    b.tube(1.68*s,y,.16,.97,.45,0xc4c6cb,1,16,PI*.5,s*.65)
    b.tube(1.83*s,y,.36,.86,.22,0xaba99f,1,16,PI*.5,s*.65)
  }
  b.rod(0,18.6,0,0,21,0,.073,iron)
  b.use(LAMP).oval(0,21,0,.18,.27,.18,0xfe5537)
  if(b.high)relay(b)
}

function checkpoint(b){
  b.night?.checkpoint(b)
  b.use(PLASTER).solid(0,.26,0,4,.79,.72,0xb9ac9d)
  b.box(0,.83,0,4,.5,.41,0xccb781)
  if(b.high)checkpointTrim(b)
  else for(const z of [-.21,.21])for(let i=-3;i<=3;i++)
    b.use(FLAT).box(i*.52,.835,z,.265,.438,.043,iron,0,0,-.59)
}
function sign(b,text){
  const stop=text==='ALTO',width=stop?1.32:3.09
  const checkpoint=text.startsWith('CP ')
  b.use(STEEL).tube(0,1.32,0,.087,3.05,iron,1,6)
  if(stop){
    b.tube(0,2.41,.063,.69,.136,cream,1,8,PI/2,PI/8)
    b.tube(0,2.41,.096,.62,.126,0xde311e,1,8,PI/2,PI/8)
  }else{
    b.box(0,2.41,.075,width,.9,.1,cream)
    b.box(0,2.41,.124,width-.12,.79,.063,checkpoint?0xf9ae2d:0x11645b)
    if(text==='SIESTA')b.night?.sign(b)
  }
  if(!stop||!b.high)paint(b,text,0,2.41,.17,Math.min(.44,width/(text.length*.96)),checkpoint?0x231f1b:0xfffada)
  if(b.high)roadSign(b,width,stop)
}
function desk(b,code){
  // A high-contrast amber flight case, binders and site-specific contents.
  b.use(PLANK).solid(0,.36,0,1.98,.94,1.05,0x5f5142)
  b.box(0,.86,0,2.06,.143,1.14,0x988168)
  for(const x of [-.88,-.53,.53,.88])b.use(STEEL).box(x,.476,0,.075,.894,1.102,iron)
  b.box(.18,.996,.091,.98,.17,.664,0xffb029)
  b.box(.18,1.341,-.21,.98,.632,.099,0xffb029,-.17)
  b.box(.18,1.351,-.157,.84,.499,.058,iron,-.17)
  // Status bars and matching site letter on the rugged terminal.
  const screen=code==='A'?0x2a454b:code==='B'?0x2e445c:0x282f38
  b.use(FLAT).box(.18,1.357,-.123,.69,.347,.045,screen,-.17)
  paint(b,code,-.015,1.36,-.063,.178,0xffb320)
  for(let i=0;i<4;i++)b.use(LAMP).box(.314-i*.013,1.454-i*.061,-.082+i*.011,.303-i*.028,.022,.014,0x90eaa9,-.17)
  for(const z of [-.016,.045,.106,.167])b.use(FLAT).box(.179,1.112,z,.666,.018,.031,0x53595c)
  b.use(STEEL).box(.18,1.087,.103,.83,.038,.51,0x353533)
  for(const x of [-.17,.53])b.box(x,1.018,.43,.095,.143,.042,iron)
  b.use(FLAT).box(-.485,.963,.13,.36,.058,.54,0xe9dec4,0,.27)
  b.box(-.49,1.002,.131,.289,.028,.448,cream,0,.11)
  if(code==='C'){
    b.use(STEEL).box(-.79,1.187,-.04,.229,.54,.271,iron)
    b.tube(-.85,1.62,-.074,.017,.389,iron)
  }else b.box(-.782,1.035,-.267,.3,.181,.46,code==='A'?0x7b4137:0x3f6175,0,-.13)
  if(b.high)terminal(b,code)
}
const cardonColors=[[0x577853,0xc7e5c6],[0x6d7d4e,0xebdfb7],[0x56806e,0xb6d3e6],[0x5e754a,0xd6cb9e]]
function cactus(b,r){
  // Pair the solid colour with the dye for the textured stem.
  const [green,dye]=cardonColors[Math.floor(r()*cardonColors.length)]
  const h=3.8+r()*1.67
  if(b.high)cardonBloom(b,h)
  const far=b.high&&b.distant?.()
  const stem=(ribs,path,yaw=0)=>{
    if(b.high)waxedStem(b,ribs,path,dye,yaw)
    else b.use(PLASTER,1,CARDON).put(cardon(ribs,path),0,0,0,1,1,1,green,0,yaw)
    if(far){
      const rings=ribs===12?[0,2,4,7]:[0,2,4,5,8]
      far.use(PLASTER,1,CARDON).put(cardon(3,rings.map(i=>path[i])),0,0,0,1,1,1,green,0,yaw)
    }
  }
  stem(12,[[0,-.45,0,.29,.55],[0,.33,0,.28,.74],[0,1.4,0,.255,.95],
    [0,h-.55,0,.213,1.08],[0,h,0,.19,1.16],[0,h+.12,0,.154,1.21],
    [0,h+.184,0,.091,1.26],[0,h+.21,0,0,1.33]])
  for(const s of [-1,1]){
    const a=1.36+r()*(h*.44),x=.54+r()*.51,y=Math.min(h-.26,a+.82+r()*.97)
    const yaw=(s<0?PI:0)+.36*Math.sin(a*9)
    stem(8,[[.08,a,1.36,.17,.68],[x-.31,a+.05,1.28,.162,.85],
      [x-.14,a+.14,.85,.155,.95],[x-.035,a+.31,.38,.15,1],
      [x,a+.5,0,.146,1.05],[x,y,0,.13,1.16],[x,y+.096,0,.102,1.23],
      [x,y+.14,0,.05,1.3],[x,y+.15,0,0,1.33]],yaw)
    if(x>.84){
      const f=b.use(FLAT).fine()
      for(let i=0;i<3;i++){
        const t=yaw+i*2.4
        f.oval(x*Math.cos(yaw)+.084*Math.sin(t),y+.139,-x*Math.sin(yaw)+.084*Math.cos(t),
          .043,.075,.044,i===1?0xe6d7b5:0x9f5646)
      }
    }
  }
}
function palm(b,r){
  b.use(BARK).tube(0,3.38,0,.32,7.36,0x9a8675,.61,8)
  b.tube(0,6.63,0,.39,1.15,0x765542,1.32,8)
  b.use(FLAT).oval(0,7.18,0,.64,.81,.64,0x4f5c34)
  if(b.high)palmTrunk(b)
  const far=b.high&&b.distant?.()
  if(far){
    far.use(BARK).tube(0,3.38,0,.32,7.36,0x9a8675,.61,6)
    far.use(FLAT).oval(0,7.05,0,.61,.91,.61,0x615a3b)
  }
  // Crown built as curved, ribbed leaves, including hanging dry fronds.
  for(let i=0;i<19;i++){
    const a=i*2.4,dx=Math.cos(a),dz=Math.sin(a),h=i<6?-.81:i<12?.87:2.15
    const length=2.72+r()*.81,light=.86+r()*.31
    const green=tint(i<6?0x877048:i<12?0x405d33:0x55713b,light)
    const path=(t,q=0,len=length,c=dx,s=dz)=>{
      const w=.55*Math.sin(PI*t)*q,l=len*t
      return [c*l-w*s,7.09+h*t+1.34*Math.sin(PI*t)-.71*t*t-Math.abs(w)*.7,s*l+w*c]
    }
    if(b.high){
      pinnae(b,path,i,green,length,a,light)
      if(far)frond(far,path,green)
      continue
    }
    for(let k=0;k<5;k++)for(const s of [-1,1]){
      const u=k*.2,v=u+.2,p=path(u),end=path(v),left=path(u,s),right=path(v-.014,s)
      const color=tint(green,s===1?1.21:1)
      for(const [a,b1,c] of [[p,left,right],[p,right,end]]){
        b.tri(...a,...b1,...c,color)
        b.tri(...c,...b1,...a,tint(color,.84))
      }
    }
  }
}

export function villageProp(b,o,r,fit,skirt=0){
  switch(o.k){
    case 'casa':case 'posada':case 'bodega':building(b,o);break
    case 'iglesia':church(b,o);break
    case 'fountain':fountain(b,skirt);break
    case 'kiosk':stall(b,o,r,skirt);break
    case 'tent':tent(b,o);break
    case 'mast':radio(b,skirt);break
    case 'desk':desk(b,o.code??'A');break
    case 'barrier':checkpoint(b);break
    case 'sign':sign(b,o.board??o.text??'ALTO');break
    case 'palm':palm(b,r);break
    case 'cactus':cactus(b,r);break
    case 'kiln':
      b.use(STONE).solid(0,1.29-skirt/2,0,2.74,3.51+skirt,2.74,0x875e4e)
      b.use(STONE,.6).tube(0,7.66,0,1.23,10,0xa2725c,.49,14)
      for(const h of [3.05,7.7,12.52,12.91])b.tube(0,h,0,1.515-.063*h,.25,0x935341,1,14)
      if(b.high)chimney(b)
      break
    case 'adobe':
      for(const {left,right,y,drop} of masonry(fit,true).runs){
        const x=(left+right)/2,w=right-left
        b.use(PLASTER).solid(x,y+.886-drop/2,0,w,3.18+drop,.616,0xc9ae91)
        b.box(x,y+.245-drop/2,0,w,.56+drop,.71,0x9a6151)
        b.use(TILE).box(x,y+2.54,0,w+.05,.18,.78,0xa96b54)
        if(b.high)courtyard(b,x,y,w)
      }
      break
    default:return false
  }
  return true
}

// Permeable dressing. These leaves, paving stones and paper banners do
// not intercept bullets. All hard cover above is built by villageProp.
function agave(b,r){
  b.use(FLAT)
  const far=b.high&&b.distant?.()
  for(let i=0;i<13;i++){
    const h=.31+i*.061+r()*.19,c=tint(i<7?0x658f94:0x86adb6,.76+r()*.37)
    const blade=blades[i<4?0:i<8?1:2]
    b.put(b.high?waxedLeaf(blade):blade,0,-.07,0,.136-i*.003,h,.94-i*.05,c,0,i*2.4)
    if(far){
      // Two-sided tapered spears retain the individual crop rows even
      // when a folded leaf is only a pixel or two across.
      const x=Math.sin(i*2.4),z=Math.cos(i*2.4),u=x*(.94-i*.05),v=z*(.94-i*.05)
      const left=[.18*z,-.061,-.18*x],right=[-.18*z,-.061,.18*x]
      far.tri(...left,u,h-.07,v,...right,c)
      far.tri(...right,u,h-.07,v,...left,tint(c,.87))
    }
  }
}
const papers=[0xbc6864,0xd3b677,0x38909e,0xb86681,0x638945,0xefe3cb,0x517ab4]
function garland(b,x0,z0,y0,x1,z1,y1){
  const dx=x1-x0,dz=z1-z0,n=Math.floor(Math.hypot(dx,dz)/.92)
  for(let i=0;i<n;i++){
    const t=(i+.5)/n,x=x0+t*dx,z=z0+t*dz,y=y0+t*(y1-y0)-1.12*Math.sin(t*PI)
    const angle=-Math.atan2(dz,dx),swing=.18*Math.sin(i*.64)+.18
    b.at(x,y,z,angle).use(FLAT)
    b.box(0,0,0,1.22,.026,.026,0x3f3430,0,0,Math.atan2(y1-y0-3.52*Math.cos(PI*t),Math.hypot(dx,dz)))
    const col=papers[i%papers.length]
    if(b.high){cutPaper(b,swing,col);continue}
    b.box(0,-.265,-.25*swing,.71,.54,.018,col,swing)
    for(const a of [-.224,0,.224])b.box(a,-.54,-.53*swing,.17,.13,.024,col,swing,0,.73)
    b.box(0,-.27,-.27*swing,.156,.156,.029,0xebdfbe,swing,0,.78)
  }
}
// Low nopal pads, a few ripe tunas and a blue-green bloom at the crown.
function nopal(b,r){
  b.use(FLAT)
  const color=r()>.5?0x59724b:0x59705a
  b.oval(0,.184,0,.28,.49,.131,color)
  if(b.high)nopalSpines(b)
  for(const s of [-1,1]){
    const y=.526+r()*.28,x=s*(.289+r()*.109)
    b.oval(x,y,0,.222,.394,.109,tint(color,1.13),false,0,s*.357,-s*.64)
    b.oval(x+s*.171,y+.405,0,.175,.306,.116,tint(color,1.27),false,0,s*.414,-s*.229)
    if(r()<.65)for(const side of [-1,1])
      b.oval(x+s*.236+side*.077,y+.694,0,.047,.074,.058,side>0?0x954553:0xb46561)
    b.oval(x+s*.217,y+.095,s*.126,.169,.292,.103,tint(color,.92),false,s*.84,s*.93,-s*.86)
  }
}
function flowers(b,o,r){
  const {w,d,h,variant}=o.plan,x=w/2-.23,z=d/2+.12
  const side=variant%2?1:-1,col=variant%3?0xaf4c71:0xbd7558
  b.use(BARK).rod(x*side,.02,z,(x-.33)*side,h-.25,z,.045,0x6a5343,.46)
  // Trailing bougainvillea along a lintel, clear of the actual shutters.
  for(let i=0;i<17;i++){
    const dx=i<6?.14*r():(i-6)*.219,y=i<6?.58+.451*i:h-.46+Math.sin(i*.863)*.14
    const a=(x-dx)*side,c=z+r()*.18
    b.use(FLAT).oval(a,y,c,.32,.319,.238,tint(0x415e35,.65+r()*.52))
    const f=b.fine()
    for(let j=0;j<3;j++){
      const u=a+(r()-.51)*.49,v=y+(r()-.39)*.514
      f.oval(u,v,c+.178,.121,.099,.148,tint(col,.79+r()*.44))
      if(b.high)blossom(b,u,v,c+.178)
    }
  }
}
function pennant(b){
  // A repeated painted jackal emblem links the canvas camps, roadblocks
  // and radio relay, even from the opposite rim of the valley.
  b.use(STEEL).tube(0,1.915,0,.048,4.03,iron,1,6)
  b.use(FLAT).box(.857,3.31,0,1.732,1.071,.057,0x6c3433)
  if(b.high)campFlag(b)
  for(const y of [2.84,3.798])b.box(.852,y,0,1.72,.066,.075,0x312527)
  for(const s of [-1,1]){
    const z=s*.042
    b.tri(.851+s*.461,3.612,z,.851-s*.461,3.612,z,.851,2.887,z,0xbea474)
    for(const q of [-1,1]){
      b.box(.851+q*.262,3.556,z,.162,.326,.029,iron,0,0,q*.502)
      b.box(.851+q*.147,3.332,z,.207,.076,.031,iron,0,0,q*.388)
    }
    b.box(.851,3.061,z,.14,.083,.027,iron)
  }
}
export function dressVillage(sim,tile){
  const {height}=sim.world,{west,east}=sim.map.camps,r=rng(429)
  // Herringbone-coloured limestone, following every triangle in the plaza.
  const stone=tile(7,-2).at(0,0,0).use(STONE)
  for(let x=-1;x<15;x++)for(let z=-9;z<7;z++){
    const p=(a,b)=>[x+a,height(x+a,z+b)+.03,z+b]
    const col=tint((x===0||x===13||z===-8||z===5)?0x946e5d:0xb8a793,.85+r()*.21)
    stone.tri(...p(0,0),...p(0,1),...p(1,0),col)
    stone.tri(...p(0,1),...p(1,1),...p(1,0),col)
  }
  for(const line of [
    [-8.5,2,5.24,12.5,4,5.22],[-8.5,0,5.21,15,.5,5.17],
    [-8.5,-1,5.16,7,-10,6.2],[19.54,-13,5.21,12.62,-17,5.49],
    [26.44,-12,5.21,43,-21.55,5.19],[26.44,-18,5.21,50,-16,4.16],
    [25.7,-19.44,5.21,40,-21.56,4.51],[-40.5,10,5.21,-54.5,10,4.1]
  ])garland(tile(line[0],line[1]),...line)
  // Fly the same colors at the western camp, east camp, gate, relay
  // and the three pickets north of town. Attach the poles to real cover.
  for(const [x,z,a] of [[west.x-.9,west.z+9,.21],[east.x-7.53,east.z+8,-.34],[-13.22,34,0],
    [-16.82,-57,.21],[16.8,-221,-.2],[31.44,-301,.28],[-16.61,-303,.07]]){
    pennant(tile(x,z).at(x,height(x,z),z,a,1.26))
  }
  for(const o of sim.map.rooms){
    if(o.k==='posada'||o.k==='casa'&&o.plan.variant%3===0||o.plan.site==='A')
      flowers(tile(o.x,o.z).at(o.x,height(o.x,o.z),o.z,-o.r*PI*.5),o,r)
  }
  // Continuous rows of mature blue agave. Vary the plants, keeping the
  // wider alleys between rows clear for harvest.
  const {field}=sim.world.terrain
  for(const row of field.rows)for(const {x,z} of row)
    agave(tile(x,z,'agave').at(x,height(x,z),z,r()*TAU,.96+.18*r()),r)
  function plant(x,z,size){
    if(field.edge(x,z)<1.5||sim.world.blocked(x,z,.37)||sim.world.roomAt(x,z,.74)||sim.world.roadDistance(x,z)<2.48)return
    agave(tile(x,z,'agave').at(x,height(x,z),z,r()*PI,size),r)
  }
  for(const o of sim.map.items){
    if(o.k!=='cactus'&&o.k!=='rock')continue
    const angle=r()*TAU,d=o.k==='cactus'?1.21:2.61*o.s
    plant(o.x+Math.sin(angle)*d,o.z+Math.cos(angle)*d,.52+r()*.57)
  }
  for(let i=0;i<160;i++){
    const x=r()*274-137,z=r()*340-168
    if(field.edge(x,z)<1.5||Math.abs(x)<66&&z<36&&z>-82||sim.world.blocked(x,z,.78)||sim.world.roomAt(x,z,1)||sim.world.roadDistance(x,z)<3.06)continue
    nopal(tile(x,z).at(x,height(x,z),z,r()*TAU,.56+r()*.72),r)
  }
  for(let i=0;i<180;i++){
    const x=r()*122-61,z=32+r()*149
    plant(x,z,r()*.74+.53)
  }
}
