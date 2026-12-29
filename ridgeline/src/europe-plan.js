// The broken courses, doorways and window sills below are shared by the
// visual shell, projectile mesh, navigation, floor plans and light bake.
const eaves={terrace:6.18,shop:6.05,church:6.1,factory:5.05,warehouse:5.1}

export function europeanPlan(plan,{family,damage},scale,wall,door,put){
  const {w,d,variant}=plan,h=eaves[family]
  const church=family==='church',factory=family==='factory',warehouse=family==='warehouse'
  const shop=family==='shop',hall=factory||warehouse,home=!hall&&!church,ruin=damage===2
  // Keep entrances and window sight lines useful to a full-sized soldier
  // even at the editor's smallest scale. Floors and lintels move together.
  const upper=Math.max(3.2,2.16/scale)
  const entry=hall?4.8:church?2.8:shop?2.48:2.28
  Object.assign(plan,{family,damage,h,hall,home,upper,scale})
  for(let r=0;r<4;r++){
    const side=r%2===1,front=r===0,right=r===3
    const width=side?d:w,edge=width/2,z=(side?w:d)/2,depth=church?.46:hall?.4:.34
    const gap=side?(hall||church||shop&&!right||damage&&right?2.5:0):entry
    const top=Math.max(hall&&!side?4.08:church?3.32:2.56,1.94/scale)
    const face={r,width,z,gap,depth,top,spans:[],windows:[]}
    // Keep the upstairs sashes and any fire at a sill on the same
    // coordinates. The destroyed corner and full ruins have no glass.
    if(home&&!ruin&&(!damage||r!==3)){
      face.sashes=[]
      for(const n of side?[-1,1]:[-1,0,1]){
        if(damage&&(front&&n===1||r===2&&n===-1))continue
        const x=n*width*(side?.242:.301),lit=r<2&&(n===-1||n===0&&variant%2===1)
        face.sashes.push({x,lit,lo:upper+.42,hi:h-.64})
      }
    }
    plan.faces.push(face)
    const section=(a,b,height)=>{
      wall(r,(a+b)/2,z-depth/2,b-a,depth,height)
    }
    // Slice an intact bay into piers and true low cover. Only the masonry
    // under an open window should cut off light from a nearby lamp.
    function bay(a,b,high){
      const length=b-a
      const count=side&&(warehouse||church)?2:1
      const pitch=length/count
      let from=a
      for(let i=0;i<count;i++){
        const x=a+pitch*(i+.5)
        const size=church?1.24:hall?Math.min(2.6,pitch*.64):shop&&front?2.62:1.47
        const bottom=Math.min(shop&&front?.68:hall?1.12:church?1.18:.98,1.12/scale)
        const top=Math.max(church?4.62:hall?3.55:2.42,1.92/scale)
        // A tall kitchen dresser, shop shelving and the chimney backing
        // need solid wall. Keep the other sills usable from inside.
        if(high<top+.13||factory&&r===2&&x>0||shop&&r===1&&x<0||family==='terrace'&&right&&x>0)break
        const window={x,w:size,bottom,top}
        face.windows.push(window)
        section(from,x-size/2,high)
        section(x-size/2,x+size/2,bottom)
        from=x+size/2
      }
      section(from,b,high)
      face.spans.push({a,b,h:high})
    }
    // The shell has lost its front-right corner. A sheltered left flank
    // survives even on the ruins. The low courses are real crouch cover.
    function broken(a,b,heights){
      const pitch=(b-a)/heights.length
      for(const [i,y] of heights.entries()){
        const left=a+i*pitch,end=left+pitch
        face.spans.push({a:left,b:end,h:y,broken:true})
        section(left,end,y)
      }
    }
    const half=gap/2
    if(gap)door(r,0,z,gap)
    if(damage&&front){
      bay(-edge,-half,ruin?Math.max(top+.45,h*.69):h)
      if(!ruin){
        face.lintel=h
        broken(half,half+.64,[h,h-.93])
        broken(half+.64,edge,[2.46,1.57,.96,1.17,.72])
      }else broken(half,edge,[1.56,.97,.62,.82,.46])
    }else if(damage&&right){
      // No corner post or lintel across this opening. Only advertise
      // the central approach, which is clear of the fallen masonry.
      if(ruin)broken(half,edge,[.71,1.11,.83,1.46,2.43])
      else broken(half,edge,[1.25,1.79,2.44,3.55,h-.86,h])
    }else if(ruin){
      if(r===1){
        bay(-edge,-half,h)
        broken(half,edge,[h-.83,3.41,2.96,2.14,1.26,1.69])
      }else{
        broken(-edge,-half,[2.28,1.3,1.84,1.17,2.75])
        bay(half,edge,h)
      }
    }else{
      bay(-edge,-half,h)
      bay(half,edge,h)
      if(gap)face.lintel=h
    }
  }

  // The centre line stays clear between opposite doors, including a
  // broad loading lane in the two industrial shells.
  if(family==='terrace'){
    put('bed',-2.92,-1.68)
    put('partition',-2.96,0,0,[2.4,.17,2.46])
    put('sofa',-3.48,1.86,3)
    if(!ruin)put('kitchen',3.66,-2.22,1)
    if(!damage)put('dining',2.87,1.96)
  }else if(shop){
    put('stock',-4.27,-2.38,3)
    put('counter',-2.58,-1.66)
    put('fruit',-3.02,2.12)
    if(!ruin)put('dining',3.03,-2)
    if(!damage)put(variant%2?'dining':'fruit',3.06,2.16)
  }else if(church){
    put('altar',-2.67,-5.62)
    put('font',-2.76,5.7)
    if(!ruin)put('candles',3.14,-5.98)
    for(const s of [-1,1])for(const z of [-3.72,-2.26,2.26,3.72]){
      if(s>0&&(ruin||damage&&z>0))continue
      put('pew',s*2.56,z,2)
    }
  }else if(factory){
    put('stack',-4.63,-3.67,0,[2.04,2.04,2.6])
    put('barrels',-3.016,-3.58,1)
    put('press',-4.56,2.91,0,[2.68,1.38,2.52])
    if(!ruin){
      put('cabinet',3.39,-3.76)
      put('locker',4.78,-3.76)
      put('pallet',4.26,-2.31)
    }
    if(!damage)put('barrels',4.91,3.63)
  }else{
    for(const x of [-4.28,4.28]){
      if(x>0&&ruin)continue
      put('pallet',x,-5.95)
      put('supply',x,-3.89)
      if(x>0&&damage)continue
      put('pallet',x,3.1)
      put('barrels',x,5.73)
    }
  }
  if(damage){
    put('wreck',w*.33,d*.285,0,[w*.238,d*.171,ruin?1.13:1.39])
    if(ruin)put('wreck',w*.34,-d*.27,2,[w*.186,d*.135,.94])
  }
}
