import {Hardware} from './hardware.js'
import {grenades} from '../grenades.js'

// A painted band and a different shoulder profile distinguish the round
// fragmentation body from the longer smoke and fire canisters.
export function canister(index){
  const b=new Hardware(),{band}=grenades[index],frag=index===0
  const shell=frag?0x68663a:0x545e54,rim=0x91968e,iron=0x424542
  b.finish(.63,.38)
  b.turn(0,0,0,frag?[
    [0,-.035],[.014,-.035,iron],[.026,-.023,shell],[.034,-.01,shell],[.038,.012,shell],
    [.036,.032,shell],[.03,.045,shell],[.025,.052,band],[.018,.057,shell],[0,.057,iron]
  ]:[
    [0,-.06],[.032,-.06,iron],[.033,-.056,rim],[.031,-.053,shell],
    [.031,.039,shell],[.031,.05,band],[.031,.058,shell],[.033,.06,rim],
    [.032,.063,iron],[.016,.065,shell],[0,.065,shell]
  ],28,1)
  const y=frag?.057:.065
  b.finish(.4,.78)
  b.tube(0,y+.004,0,.016,.011,iron,1,20)
  b.tube(0,y+.01,0,.014,.006,rim,1,20)
  b.block(0,y+.02,0,.028,.017,.024,iron)
  b.block(.009,y+.029,0,.046,.004,.022,rim)
  b.box(.035,y+.016,0,.004,.031,.021,rim,0,0,.38)
  b.box(.04,y-.017,0,.004,.043,.021,rim)
  b.barrel(-.012,y+.02,0,.0024,.037,rim)
  for(let i=0;i<18;i++){
    const x=t=>-.027+.016*Math.cos(t*Math.PI/9)
    const h=t=>y+.011+.016*Math.sin(t*Math.PI/9)
    b.rod(x(i),h(i),.018,x(i+1),h(i+1),.018,.0015,0xcac8af)
  }
  return b
}
