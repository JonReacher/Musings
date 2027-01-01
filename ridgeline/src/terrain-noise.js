// Continuous fields in metres. Do not consume scenery RNG or normalise to
// the map extent. Cropping a map must leave every surviving sample in place.
export const ramp=t=>t<=0?0:t>=1?1:t*t*(3-2*t)

function gradient(seed,i,j,x,z){
  let h=seed^Math.imul(i,0x9e3779b1)^Math.imul(j,0x85ebca77)
  h=Math.imul(h^(h>>>16),0x7feb352d)
  h=Math.imul(h^(h>>>15),0x846ca68b)
  const a=h&1?x:z,b=h&1?z:x
  return (h&2?a:-a)+.41421356*(h&4?b:-b)
}
const fade=t=>t*t*t*(t*(6*t-15)+10)
export function noise2(seed,x,z,scale){
  x=x/scale+13.38;z=z/scale-9.17
  const i=Math.floor(x),j=Math.floor(z),a=x-i,b=z-j,u=fade(a),v=fade(b)
  return 1.52*((1-v)*((1-u)*gradient(seed,i,j,a,b)+u*gradient(seed,i+1,j,a-1,b))+
    v*((1-u)*gradient(seed,i,j+1,a,b-1)+u*gradient(seed,i+1,j+1,a-1,b-1)))
}

// Fold the ridge field *after* warping it. Shorter spurs follow the
// parent ridge instead of breaking a mountain into isolated cones.
export function uplands(seed,x,z,valley){
  const sweep=noise2(seed,x,z,121),cross=noise2(seed+1,z,-x,76)
  const bend=noise2(seed+2,x+.62*z,z-.62*x,31)
  const u=x+22*cross+5*bend,v=z+25*sweep-4*bend
  const district=noise2(seed+3,.8*u+.6*v,.8*v-.6*u,185)
  const spine=noise2(seed+4,u,v,66)
  const spur=noise2(seed+5,.86*u-.51*v,.51*u+.86*v,27)
  const grain=noise2(seed+6,x,z,10)+.42*noise2(seed+7,z+.4*x,x-.4*z,5)
  const ridge=1-Math.sqrt(spine*spine+.012)
  const folds=ridge*ridge*(1.1+.56*spur)+.2*bend+.1*grain
  if(!valley){
    const exposure=ramp((district+.64*sweep+.52*spine+.55)*.89)
    const plain=4+5.8*district+2.9*cross+.86*bend+.21*grain
    return plain+exposure*(6.5+12*folds+2.8*spur)
  }
  // A connected sinuous floor flanked by asymmetric ridges. Let the
  // valley widen into building sites, then tighten into passes.
  const axis=31*noise2(seed+8,5,z,118)+9*noise2(seed+9,-8,z,45)
  const floor=2.3+3*district+.93*cross+.35*bend+.11*grain
  const bank=Math.abs(x-axis)-14-10*cross+3.7*bend
  const shoulder=ramp((bank+6)/51)
  const peaks=ramp((bank-14)/74)
  // Cut secondary valleys through the outer high ground. Keep the
  // primary pass continuous while opening buildable basins further out.
  const tributary=noise2(seed+10,.7*x+17*cross,z+28*sweep+6*bend,169)
  const cleft=ramp((Math.abs(tributary)-.06)/.445)
  const rise=1-ramp((bank-21)/117)*(1-cleft)*.92
  return floor+rise*(shoulder*(9+5.6*sweep+3.5*spur+8*folds)+peaks*(7+10*folds+4*district))
}
