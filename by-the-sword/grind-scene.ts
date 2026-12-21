// Orthographic view along the spindle. The edge runs along the axle. Its
// contact line stays put while the spine rolls and each pass feeds new steel.
export const bevelDegrees = (angle:number) => angle * .4

export function grindScene(canvas: HTMLCanvasElement, bands: {angle:number, bronzeAngle:number}) {
  canvas.width = 1200
  canvas.height = 420
  const ctx = canvas.getContext('2d')!
  ctx.scale(2, 2)
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const { sin, cos, PI } = Math
  const x = 282, y = 103, r = 91, half = 43
  const ax = .83, ay = -.135, zx = .56, zy = .20, up = .97
  const hub = y + up * r
  const frontX = x - half * ax, frontY = hub - half * ay

  // Seeded mineral inclusions and scratches, generated once per visit.
  let seed = 17
  function rand() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  const grit = document.createElement('canvas')
  grit.width = grit.height = 512
  const gc = grit.getContext('2d')!
  const grain = gc.createImageData(512,512)
  for (let i=0; i<grain.data.length; i+=4) {
    grain.data.fill(rand() < .5 ? 255 : 0, i, i+3)
    grain.data[i+3] = rand() * 66
  }
  gc.putImageData(grain, 0, 0)
  const texture = ctx.createPattern(grit, 'repeat')!
  function metal(x0:number, y0:number, x1:number, y1:number, ...colors:string[]) {
    const gradient = ctx.createLinearGradient(x0,y0,x1,y1)
    colors.forEach((c,i) => gradient.addColorStop(i/(colors.length-1), c))
    return gradient
  }
  function shape(fill:string|CanvasGradient|CanvasPattern, ...points:number[]) {
    ctx.beginPath()
    for (let i=0; i<points.length; i+=2) ctx.lineTo(points[i],points[i+1])
    ctx.closePath()
    ctx.fillStyle = fill
    ctx.fill()
  }
  function disc(radius:number, fill:string|CanvasGradient|CanvasPattern) {
    ctx.beginPath()
    ctx.arc(0,0,radius,0,2*PI)
    ctx.fillStyle = fill
    ctx.fill()
  }
  function glow(radius:number, center:string, edge:string) {
    const g = ctx.createRadialGradient(0,0,0,0,0,radius)
    g.addColorStop(0,center)
    g.addColorStop(.4,edge)
    g.addColorStop(1,'transparent')
    disc(radius,g)
  }

  // Draw the tread between the two silhouette tangents. Its grain travels
  // toward the viewer at exactly the angular speed of the stone's end face.
  const tangent = -Math.atan2(zy - ay*zx/ax,up)
  const rim = (t:number) => [x + r*zx*sin(t), hub + r*(zy*sin(t) - up*cos(t))]
  const gritLines = Array.from({length:360}, () => [rand()*PI*2,rand(),rand()*13+1,rand()])
  function wheel(spin:number) {
    const dx = ax*half, dy = ay*half
    const rock = metal(x, y-6, x-ay*135, y+105,
      '#fff2c7','#bcaa8d','#a5967d','#706a60','#625849','#3e3a35','#292623')
    ctx.beginPath()
    for (let i=0;i<=40;i++) {
      const [u,v] = rim(tangent + PI*i/40)
      ctx.lineTo(u+dx,v+dy)
    }
    for (let i=40;i>=0;i--) {
      const [u,v] = rim(tangent + PI*i/40)
      ctx.lineTo(u-dx,v-dy)
    }
    ctx.closePath()
    ctx.fillStyle = rock
    ctx.fill()
    ctx.save()
    ctx.clip()
    ctx.save()
    ctx.transform(.5,ay/ax*.5,0,.5,x,y)
    ctx.fillStyle = texture
    ctx.fillRect(-250,-100,500,550)
    ctx.restore()
    for (const lane of [-.95,-.87,-.74,-.15,.68,.91,.98]) {
      ctx.beginPath()
      for (let i=0;i<=32;i++) {
        const [u,v] = rim(tangent + PI*i/32)
        ctx.lineTo(u+lane*dx,v+lane*dy)
      }
      ctx.strokeStyle = lane === -.95 || lane === .98 ? '#ffefd282' : '#2a1d122c'
      ctx.lineWidth = 1
      ctx.stroke()
    }
    for (const [t,s,length,shade] of gritLines) {
      const a = (t + spin) % (2*PI) + tangent
      if (a > PI) continue
      const [u,v] = rim(a), [u1,v1] = rim(a+length/r)
      ctx.strokeStyle = shade < .5 ? '#241f1a40' : '#ffebc53b'
      ctx.lineWidth = .3+shade*.6
      ctx.beginPath()
      ctx.moveTo(u+(2*s-1)*dx,v+(2*s-1)*dy)
      ctx.lineTo(u1+(2*s-1)*dx,v1+(2*s-1)*dy)
      ctx.stroke()
    }
    ctx.restore()
    ctx.save()
    ctx.transform(zx,zy,0,up,frontX,frontY)
    disc(r,metal(0,-r,0,r,'#f7dfad','#46392d','#77634f'))
    disc(r-2,metal(0,-r,0,30,'#9f8f77','#716858','#514c42','#332d27'))
    ctx.save()
    ctx.rotate(spin)
    ctx.scale(.55,.55)
    disc((r-2)/.55,texture)
    ctx.restore()
    for (const size of [87,84,78,67,66,50,43,42]) {
      ctx.beginPath()
      ctx.arc(0,0,size,0,2*PI)
      ctx.strokeStyle = size%2 ? '#21190e55' : '#eedaba35'
      ctx.lineWidth = 1
      ctx.stroke()
    }
    disc(38,'#251d17')
    disc(36,metal(0,-36,0,36,'#fed090','#69513b','#32271d'))
    disc(33,metal(-20,-30,4,35,'#62605a','#131515','#615748'))
    ctx.rotate(spin)
    for (let i=0;i<6;i++) {
      ctx.rotate(PI/3)
      ctx.translate(0,-26)
      disc(4,'#141516')
      disc(3,'#aa8a61')
      ctx.translate(0,26)
    }
    ctx.restore()
    // Iron arbor and oak bearing post.
    ctx.save()
    ctx.translate(frontX,frontY)
    ctx.transform(ax,ay,0,1,0,0)
    ctx.fillStyle = metal(0,-19,0,19,'#171717','#a39170','#53483c','#1f1916','#0a0908')
    ctx.fillRect(-150,-19,150,38)
    ctx.fillStyle = metal(-123,0,-55,0,'#281910','#87502a','#3f2114')
    ctx.fillRect(-123,-25,68,80)
    ctx.fillStyle = metal(0,-42,0,0,'#f6bd72','#725641','#231917','#614737')
    ctx.fillRect(-126,-42,74,41)
    ctx.fillStyle = '#d5a574'
    ctx.fillRect(-126,-42,74,2)
    for (const bolt of [-111,-66]) {
      ctx.save()
      ctx.translate(bolt,-25)
      disc(7,'#201812')
      disc(5,metal(0,-5,0,4,'#cfb98f','#594b3d','#2f271e'))
      ctx.restore()
    }
    ctx.restore()
  }
  const scratches = Array.from({length:95}, () => [rand()*405,rand()*48,rand()*52])
  function blade(section:number, angle:number, contact:boolean) {
    const tilt = bevelDegrees(angle) * PI / 180
    const base = -[77,226,350][section]
    ctx.save()
    ctx.transform(ax,ay,-zx*cos(tilt),-zy*cos(tilt)-up*sin(tilt),x,y-(contact ? 0 : 20))
    ctx.translate(base,0)
    shape(metal(0,10,0,36,'#282728','#968974','#46433e','#b9a990'),
      -140,14,0,9,0,39,-140,34)
    // The cutting bevel meets the stone at local y=0. The last 15% curves to a point.
    shape(metal(0,0,0,49,'#fff4d0','#666864','#abb8ba','#73808b','#434f58','#b0b9b9','#fef1cb'),
      0,0,390,0,430,6,475,22,400,43,0,49)
    ctx.clip()
    shape('#1b2d3a91',8,19,380,19,425,24,389,29,8,32)
    shape('#e6f6ff90',8,31,389,28,425,24,389,30,8,33)
    shape(metal(0,0,0,10,'#fff6dc','#dbe5e8','#9eadaf','#6f797b'),
      0,0,390,0,430,6,475,22,388,8,0,10)
    ctx.fillStyle = '#f8ffff'
    ctx.fillRect(0,0,397,1.8)
    ctx.fillStyle = '#fffbe438'
    for (const [u,v,len] of scratches) ctx.fillRect(u,v,len,.42)
    ctx.fillStyle = metal(-base-95,0,-base+78,60,
      '#0000004d','#ffce8028','#fffef065','#1424350a','#0208125e')
    ctx.fillRect(0,0,480,50)
    ctx.restore()
  }
  const sparks = Array.from({length:74}, () => [rand(),rand()*72-36,rand()*190+48,rand()*105-21])
  // A true side view makes changes in pitch legible despite foreshortening.
  function profile(angle:number) {
    ctx.save()
    ctx.translate(130,65)
    ctx.scale(.76,.76)
    ctx.fillStyle = '#e2ccb482'
    ctx.fillRect(-125,0,143,1)
    function sector(half:number, color:string) {
      ctx.beginPath()
      ctx.moveTo(0,0)
      ctx.arc(0,0,126,PI+bevelDegrees(50-half)*PI/180,PI+bevelDegrees(50+half)*PI/180)
      ctx.fillStyle = color
      ctx.fill()
    }
    sector(bands.bronzeAngle,'#a45b39')
    sector(bands.angle,'#f9bb4c')
    ctx.beginPath()
    ctx.arc(0,0,103,PI,PI+bevelDegrees(angle)*PI/180)
    ctx.strokeStyle = '#e6bc79'
    ctx.lineWidth = 2
    ctx.stroke()
    ctx.rotate(bevelDegrees(angle)*PI/180)
    shape(metal(0,0,0,-13,'#fffbe5','#7c8f97','#304353','#c3d1d4'),
      0,0,-87,0,-87,-13,-19,-5)
    shape('#fff9df',0,0,-19,-5,-19,-3)
    disc(3.5,'#fff0bd')
    ctx.restore()
  }
  function grind(elapsed:number) {
    ctx.save()
    ctx.translate(x,y)
    ctx.globalCompositeOperation = 'lighter'
    glow(68,'#ffa028cc','#ec581451')
    for (const [offset,u,reach,fall] of sparks) {
      const t = (offset + elapsed / (180+reach)) % 1
      const point = (age:number) => [u*ax+reach*age,u*ay+fall*age+38*age*age]
      const [a,b] = point(t), [c,d] = point(Math.max(0,t-.09))
      ctx.globalAlpha = 1-t*t
      ctx.lineWidth = offset*1.6+.4
      ctx.strokeStyle = t < .23 ? '#fff7ad' : t < .55 ? '#ffb736' : '#ff6112'
      ctx.beginPath()
      ctx.moveTo(c,d)
      ctx.lineTo(a,b)
      ctx.stroke()
    }
    ctx.globalAlpha = 1
    ctx.transform(ax,ay,0,.16,0,0)
    glow(55,'#ffffec','#ffbd38')
    ctx.restore()
  }
  return (section:number, angle:number, contact:boolean, elapsed:number) => {
    ctx.clearRect(0,0,600,210)
    const ms = still ? 0 : elapsed
    wheel(ms*.012)
    blade(section,angle,contact)
    if (contact) grind(ms)
    profile(angle)
  }
}
