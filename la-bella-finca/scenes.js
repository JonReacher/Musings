'use strict';

// Rooms have a shared 800 × 500 coordinate system. The light, joinery and
// architecture live in the backdrops. Furniture, people, lettering and hit
// areas belong to the active save. No game state is stored in the renderer.
function createScenes({
  esc, fmt, fmt2, mulberry32, brandMark, fitLettering, brand, aurelio, products, stockOf, prodOf,
  WEEKDAYS, MONTHS, STYLES, FIT, mgrOf, shopTotal, extColors
}) {
  // Atlas rectangles [left, top, right, bottom], in the 1254px originals.
  const frames = {
    fixtures: [[54,31,378,391],[429,47,823,365],[863,35,1212,381],
      [33,445,387,796],[449,441,806,793],[877,418,1190,815],
      [19,837,391,1215],[429,894,815,1202],[849,840,1227,1233]],
    counter: [[71,74,384,362],[468,68,797,371],[865,30,1216,371],
      [47,430,393,785],[440,455,811,767],[901,450,1160,776],
      [39,863,418,1210],[464,819,772,1224],[843,812,1223,1227]],
    crew: [[68,15,380,413],[468,12,791,413],[899,18,1199,413],
      [75,431,375,828],[445,434,800,828],[904,425,1188,828],
      [45,842,391,1247],[446,837,806,1247],[883,843,1217,1247]],
    clients: [[80,6,333,406],[510,0,737,407],[908,1,1159,403],
      [117,415,313,830],[527,416,705,826],[977,409,1114,824],
      [101,832,328,1253],[550,833,684,1251],[931,832,1167,1254]],
    travelers: [[93,5,346,413],[507,9,749,411],[921,4,1169,410],
      [92,424,356,831],[491,421,762,831],[919,422,1176,830],
      [61,838,353,1248],[484,842,751,1249],[906,836,1193,1251]],
    rollers: [[24,13,389,410],[441,10,807,413],[862,13,1228,412],
      [24,418,389,832],[442,431,809,832],[862,428,1229,832],
      [24,899,396,1232],[504,832,691,1242],[763,881,1239,1230]],
  };

  const definitions = `<defs>
    <radialGradient id="contact"><stop stop-color="#281409" stop-opacity=".85"/><stop offset="1" stop-color="#20120a" stop-opacity="0"/></radialGradient>
    <radialGradient id="edgeLight" r=".7"><stop offset=".55" stop-color="#231525" stop-opacity="0"/><stop offset="1" stop-color="#20112c" stop-opacity=".36"/></radialGradient>
    <radialGradient id="lampGlow"><stop stop-color="#fff9d0" stop-opacity=".65"/><stop offset=".4" stop-color="#ffc441" stop-opacity=".25"/><stop offset="1" stop-color="#ff982f" stop-opacity="0"/></radialGradient>
    <linearGradient id="gold" x2=".2" y2="1"><stop stop-color="#9a5824"/><stop offset=".23" stop-color="#ffe6a0"/><stop offset=".56" stop-color="#d79440"/><stop offset=".8" stop-color="#f2c266"/><stop offset="1" stop-color="#8e4f14"/></linearGradient>
    <linearGradient id="enamel" x2=".21" y2="1"><stop stop-color="#fff" stop-opacity=".35"/><stop offset=".53" stop-color="#f6ffd1" stop-opacity="0"/><stop offset="1" stop-color="#542413" stop-opacity=".38"/></linearGradient>
  </defs>`;

  const frame = (title, content) => `<svg class="scenesvg" role="group" aria-label="${esc(title)}" viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg">${definitions}${content}
    <rect width="800" height="500" fill="url(#edgeLight)" pointer-events="none"/></svg>`;
  const background = (file,attrs='') => `<image width="800" height="500" preserveAspectRatio="none" href="art/${file}" ${attrs}/>`;
  const glow = (x,y,r) => `<circle class="lamplight" cx="${x}" cy="${y}" r="${r}" fill="url(#lampGlow)" pointer-events="none"/>`;
  const shadow = (x,y,w,h) => `<ellipse cx="${x}" cy="${y}" rx="${w*.69}" ry="${h}" fill="url(#contact)" pointer-events="none"/>`;
  const cut = (text,n) => text.length>n ? text.slice(0,n-1)+'…' : text;

  // Width and height are measured from the centre of the object's footprint.
  function sprite(sheet,i,x,y,w,h,ground=false,flip=false) {
    const [l,t,r,b] = frames[sheet][i];
    const width = w || h*(r-l)/(b-t);
    const height = h || w*(b-t)/(r-l);
    const base = ground ? shadow(x+width*.07,y-4,width,width*.159) : '';
    return base + `<svg x="${x-width/2}" y="${y-height}" width="${width}" height="${height}" viewBox="${l} ${t} ${r-l} ${b-t}" preserveAspectRatio="none" overflow="hidden">
      <image href="art/scenes/${sheet}.webp" width="1254" height="1254"${flip?` transform="translate(${l+r} 0) scale(-1 1)"`:''}/></svg>`;
  }

  const hit = (key, label, x,y,w,h) => `<g class="hot" data-s="${key}" tabindex="0" role="button" aria-label="${esc(label)}"><title>${esc(label)}</title>
    <rect class="hit" x="${x}" y="${y}" width="${w}" height="${h}" rx="7"/></g>`;
  function plaque(x,y,label,width,paint='#143a31'){
    const w=width || label.length*6.8+22;
    const fs=fitLettering(label,'DM Sans',12,w-12);
    return `<g transform="translate(${x} ${y})"><rect x="${-w/2}" y="-11" width="${w}" height="23" rx="5" fill="${paint}" stroke="#f5ca73" stroke-width="1.2"/>
      <text y="4.5" text-anchor="middle" font-size="${fs}" fill="#fff3ce" font-weight="750">${esc(label)}</text></g>`;
  }
  function seal(x,y,r){
    return `<g class="seal"><circle cx="${x}" cy="${y}" r="${r+2}" fill="${brand()?.c4||'#fff3cf'}" stroke="url(#gold)" stroke-width="4"/>
      ${brandMark(x,y,r)}<circle cx="${x}" cy="${y}" r="${r+1}" fill="url(#enamel)"/></g>`;
  }
  function lettering(x,y,w,h,text,mode='painted'){
    const brass=mode==='brass', neon=mode==='neon';
    const fill=brass?'#3c2115':neon?'#fff6e8':'#ffe4a5';
    const font=brand()?.font || 'Fraunces';
    const size=fitLettering(text,font,h*.72,w-4);
    return `<g transform="translate(${x} ${y})" class="sign ${mode}">
      ${brass?`<rect x="${-w/2-4}" y="${-h/2}" width="${w+8}" height="${h}" fill="url(#gold)" stroke="#e6ab42" rx="4"/>`:''}
      <text fill="${fill}" y="${size*.32}" text-anchor="middle" font-size="${size}" font-weight="600" font-family="${esc(font)}">${esc(text)}</text></g>`;
  }

  function shop(S,day) {
    // Plans are live previews. Sales and capacity still use the installed fit.
    const F=S.plan || S.fit, H=F.humidor;
    const style=STYLES[F.style] ? F.style : 'heritage';
    const qty=shopTotal(S), capacity=FIT.humidor.opts[H].cap;
    const stock=H==='cabinets';
    let g=background(`scenes/${style}.webp`);
    let actions=hit('stock','Stock and prices',147,145,500,157);
    if(stock) {
      for(const x of [289,511]) g+=sprite('fixtures',0,x,261,87,122);
      g+=seal(400,190,52);
    } else {
      g+=sprite('fixtures',1,400,261,230,145);
      if(H==='vault') g+=sprite('fixtures',2,404,260,115,123);
      g+=seal(400,328,26);
    }
    if(F.story==='yes') {
      for(const [x,path] of [[280,'art/valley.webp'],[517,aurelio]]) {
        g+=`<g transform="translate(${x} 114)" class="seal"><rect x="-30" y="-21" width="60" height="42" rx="1" fill="#fff0c8" stroke="url(#gold)" stroke-width="3"/>
          <image x="-26" y="-17" width="52" height="34" href="${path}" preserveAspectRatio="xMidYMid slice"/></g>`;
      }
    }
    if(F.acc==='yes'){
      g+=sprite('fixtures',7,154,372,141,108,true);
      actions+=hit('stock','Accessories and inventory',85,265,140,110);
    }
    if(F.power==='yes'){
      g+=sprite('counter',2,44,374,61,59,true);
      actions+=hit('design','Backup power',13,316,62,59);
    }
    if(F.bar==='yes') {
      g+=sprite('fixtures',6,668,362,137,154,true);
      actions+=hit('staff','Coffee and rum bar',602,206,138,153);
    }
    if(S.built) {
      const M=mgrOf(S);
      const looks={dani:0,ruben:1,mireya:2,pilar:3,tomas:4,miami0:1,miami1:3,madrid0:2,madrid1:6,
        berlin0:2,berlin1:0,toronto0:2,toronto1:6,dubai0:1,dubai1:3,hk0:4,hk1:2};
      if(M) {
        g+=sprite('crew',looks[M.k]??0,326,260,null,88);
        actions+=hit('staff',M.name,293,172,66,88);
      }
      for(let i=0;i<Math.min(2,S.clerks);i++){
        g+=sprite('crew',5+i,482+i*54,260,null,80);
        actions+=hit('staff','Shop clerks',455+i*54,180,54,80);
      }
    }
    g+=sprite('counter',F.pos==='yes'?0:1,253,266,43,39,true);
    if(qty>0) {
      const boxes=Math.ceil(Math.min(1,qty/capacity)*4);
      for(let i=0;i<boxes;i++) g+=sprite('counter',i%2?5:4,566+i*25,344,30,33,true);
    }
    actions+=hit('books','Sales and accounts',225,261,350,98)+hit('books','Till',228,226,49,41);
    if(+F.lounge) {
      const chairs=F.lounge>=30?4:F.lounge>=16?3:2;
      if(chairs===4) g+=sprite('fixtures',3,717,405,101,92,true);
      if(chairs>=3) g+=sprite('fixtures',4,604,411,100,93,true);
      g+=sprite('fixtures',style==='library'?4:3,564,464,115,116,true,style==='library');
      g+=sprite('fixtures',4,745,471,122,126,true);
      g+=sprite('fixtures',5,652,467,83,109,true);
      if(S.members) g+=plaque(650,482,`${S.members} members`);
      actions+=hit('staff','Lounge staff and members',509,361,290,136);
    }
    if(F.roller==='yes') {
      const active=S.built && S.roller;
      g+=sprite('rollers',active?0:6,116,482,187,active?171:113,true);
      if(!active && S.built) g+=plaque(116,453,'Hire a roller');
      actions+=hit('staff','Window roller',25,323,183,159);
    }
    const visitors = S.log?.d===day ? S.log.items.filter(e=>e.act==='buy').slice(-3) : [];
    visitors.forEach((e,i)=>{
      const x=[445,248,369][i], y=[410,430,455][i];
      g+=sprite('clients',[5,4,7][i],x,y,null,184+i*13,true);
      actions+=hit('overview','Today’s visitors',x-32,y-180,64,180);
    });
    if(!S.built && S.started) {
      const pct=Math.min(100,Math.round(S.prog/Math.max(1,S.days)*100));
      g+=sprite('counter',6,414,452,97,91,true);
      g+=plaque(414,453,`Fitting out · ${pct}%`);
    }
    if(!['gallery','library'].includes(style)) g+=glow(247,112,44)+glow(553,112,44);
    return frame(STYLES[style].name+' · '+qty+' cigars',g+actions);
  }

  function workshop({date,daily,orders,staff,stock,leaf}) {
    let g=background('scenes/workshop.webp');
    const weekday=WEEKDAYS[date.getUTCDay()];
    const made=daily ? daily.made+daily.made2 : 0;
    const chalk=(x,y,text,size=16,anchor='middle',fill='#fff8d8')=>
      `<text class="chalk" x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${fill}">${esc(text)}</text>`;
    if(brand()) g+=seal(402,144,29);
    else g+=lettering(402,147,201,33,'La Galera');
    g+=`<rect x="219" y="225" width="28" height="26" fill="#ffe8af"/>
      <text x="233" y="244" font-family="Fraunces" fill="#8b2a16" font-size="20" text-anchor="middle" font-weight="700">${date.getUTCDate()}</text>`;
    g+=chalk(337,205,'Rolling orders',19,'middle','#ffdf88')+chalk(472,205,`${made} today`,17);
    g+=`<path d="M279 209 Q395 211 526 209" stroke="#fff4de" opacity=".66" fill="none"/>`;
    if(!orders.length) g+=chalk(400,244,'No orders on the slate',19);
    orders.slice(0,4).forEach((order,i)=>{
      const p=prodOf(order.productId), y=226+i*15;
      g+=chalk(282,y,cut(p?.name||'Order',20),16,'start');
      g+=chalk(521,y,order.stalled?'No leaf':`${order.done} / ${order.qty}`,16,'end',order.stalled?'#ffbd81':'#fff8d8');
    });
    g+=plaque(721,172,`${stock.toLocaleString('en-US')} ready`,106);
    g+=hit('overview',weekday+' · Workshop overview',207,205,50,58);
    g+=hit('stock','Cedar room and stock',650,147,148,202);
    if(staff.lector) {
      g+=sprite('rollers',7,144,383,79,185,true);
      g+=hit('rollers','The lector',104,199,81,186);
    }
    // The front three places fill first, as in the staffing list.
    const places=[[276,389,112,4],[410,385,112,3],[544,389,112,5],
      [219,484,145,1],[394,486,145,0],[570,485,145,2]];
    for(const [x,y,w,i] of places){
      const r=staff.rollers[i];
      const h=r?w*1.07:w*.76;
      const label=r ? cut(r.name,18) : '+ Hire';
      g+=sprite('rollers',r?i:6,x,y,w,h,true);
      if(i<3) g+=plaque(x,y-45,label,r?118:65,r?'#174132':'#734027');
      g+=hit('rollers',r?r.name+' · Rollers':'Hire a roller',x-w/2,y-h,w,h);
    }
    if(staff.rollers.length>6) g+=plaque(524,131,`+${staff.rollers.length-6} in other rooms`);
    g+=sprite('rollers',8,68,493,142,113,true);
    g+=plaque(74,469,'Blending',86);
    g+=hit('blends','Blending table',1,377,144,118);
    if(leaf>0){
      if(leaf>180) g+=sprite('counter',6,713,418,108,97,true);
      g+=sprite('counter',6,736,486,123,114,true);
    }
    g+=plaque(725,465,`${Math.round(leaf).toLocaleString('en-US')} kg of leaf`,110);
    g+=hit('production','Leaf and orders',664,350,132,142);
    g+=hit('production','Rolling orders',260,181,289,112);
    return frame('The rolling workshop',g+glow(259,172,51)+glow(546,172,51));
  }

  function stand({date,open,next,keeper,log,today}) {
    let g=background(open?'scenes/stand.webp':'scenes/closed.webp');
    let actions=hit('prices','Products and prices',277,114,248,61);
    g+=lettering(403,147,218,37,brand()?.name||'La Bella Finca');
    g+=seal(402,360,35);
    const inventory=products().filter(p=>p.batches.length || p.sold)
      .sort((a,b)=>stockOf(b,true)-stockOf(a,true)).slice(0,4);
    if(open){
      g+=sprite('crew',keeper?8:7,400,305,null,110);
      g+=sprite('counter',1,514,310,44,39,true);
      inventory.forEach((p,i)=>{
        const x=i%2?526:274, y=i<2?235:262;
        const count=stockOf(p,true,1),seconds=p.sec && stockOf(p,true,2);
        for(let k=0;k<Math.min(3,Math.ceil(count/25));k++) g+=sprite('counter',4,x-21+k*19,y,20,21);
        if(seconds) g+=sprite('counter',5,x+23,y,13,17);
      });
      if(inventory.some(p=>stockOf(p,true)>0)) g+=sprite('counter',3,292,307,55,51,true);
      else g+=plaque(301,291,'Empty shelves',113);
      actions+=hit('overview','Stand and opening hours',351,192,98,110);
      for(const x of [241,488]) actions+=hit('prices','Stock and prices',x,208,75,88);
    } else {
      g+=`<g transform="rotate(-3 400 245)"><path d="M345 244 L400 206 L455 244" fill="none" stroke="#e7c79e" stroke-width="1.5"/>
        <rect x="333" y="228" width="134" height="50" rx="5" fill="#fff4d4" stroke="#683627" stroke-width="3"/>
        <text x="400" y="250" text-anchor="middle" font-family="Fraunces" font-size="20" font-weight="700" fill="#a03323">Closed</text>
        <text x="400" y="268" text-anchor="middle" font-size="12" font-weight="700" fill="#593826">${next?'Opens '+next:'Closed today'}</text></g>`;
      actions+=hit('overview','Stand hours',332,226,136,52);
    }
    actions+=hit('today','Today’s visitors',225,304,342,99);
    g+=sprite('counter',7,699,474,149,181,true);
    const board=(x,y,label,size=14,align='middle')=>`<text class="chalk" x="${x}" y="${y}" font-size="${size}" text-anchor="${align}" fill="#fff9d8">${esc(label)}</text>`;
    g+=`<g transform="rotate(-4 704 365)">`;
    g+=board(710,327,WEEKDAYS[date.getUTCDay()],18);
    const hours=open?(keeper?'8 – 6':'9 – 5'):'Closed';
    g+=board(709,343,`${MONTHS[date.getUTCMonth()]} ${date.getUTCDate()} · ${hours}`);
    const live=inventory.filter(p=>stockOf(p,true)>0);
    live.forEach((p,i)=>{
      const y=362+14*i;
      g+=board(666,y,cut(p.name,10),13,'start')+board(754,y,fmt2(p.price).replace('.00',''),13,'end');
    });
    if(!live.length) g+=board(709,381,'Sold out',16);
    g+=board(710,424,`${today?.sticks||0} sold today`,14)+'</g>';
    actions+=hit('overview','The week and opening hours',641,298,133,176);
    const entries=log?.items || [];
    const visitors=[...entries.filter(e=>e.act==='buy').slice(-2),...entries.filter(e=>e.act!=='buy').slice(-1)];
    visitors.forEach((e,i)=>{
      const x=[213,582,331][i], y=[450,461,481][i], height=186+i*11;
      g+=sprite('clients',[3,5,4][i],x,y,null,height,true);
      actions+=hit('customers','Customers',x-34,y-height,74,height);
    });
    const speaker=visitors.findLastIndex(e=>e.say);
    if(speaker>=0){
      const x=[213,582,331][speaker];
      const line=cut(visitors[speaker].say.replace(/[“”]/g,''),40);
      g+=plaque(x,244,line,Math.min(270,Math.max(94,14+6.5*line.length)));
    }
    return frame('Roadside stand',g+glow(248,177,33)+glow(546,177,33)+actions);
  }


  // Each street has its own sightline. The sign is [cx,cy,width,height],
  // followed by the two window centres, their width, top and sill, and
  // the architectural extent in which the player can change the paint.
  const streets={
    1:['obispo',[404,225,160,31],[229,573,134,243,373],[111,0,698,429]],
    2:['plaza',[442,247,153,32],[249,636,133,245,381],[144,0,750,425]],
    3:['pier',[420,210,207,32],[252,588,125,235,367],[145,0,693,426]],
    4:['miramar',[401,171,189,34],[224,579,119,193,347],[141,90,666,400]],
    5:['atlantico',[384,215,180,30],[205,557,147,236,372],[106,0,677,420]],
    6:['mercaderes',[402,177,219,31],[179,610,160,199,353],[85,0,738,408]],
    7:['sanjuan',[401,149,238,38],[235,563,128,192,348],[162,78,637,418]],
    8:['mercado',[401,145,284,39],[292,509,181,189,322],[155,50,640,425]],
    9:['villa',[400,180,224,34],[236,564,139,213,364],[155,150,643,425]],
    10:['oficios',[405,110,306,51],[240,566,132,157,329],[151,0,687,425]],
    11:['aduana',[398,184,247,37],[261,537,111,225,355],[189,130,600,416]],
    12:['bolivar',[400,123,307,36],[235,565,154,159,332],[125,74,675,389]],
    20:['ibarra',[396,159,210,36],[181,590,155,186,348],[83,121,680,419]],
    100:['ocho',[399,201,277,36],[247,541,161,235,364],'144,434 144,124 235,124 235,86 286,86 286,65 361,65 361,11 440,11 440,65 510,65 510,86 565,86 565,124 637,124 637,434'],
    101:['brickell',[401,158,308,37],[207,593,181,191,370],[90,127,709,403]],
    102:['alcala',[400,201,329,35],[244,555,127,235,365],[143,0,664,447]],
    103:['salamanca',[400,170,247,33],[181,617,139,202,373],[70,131,731,447]],
    104:['kudamm',[400,174,326,38],[252,548,168,208,371],[124,137,676,444]],
    105:['mitte',[400,162,277,34],[224,574,184,195,365],[109,129,694,427]],
    106:['yorkville',[396,201,269,31],[245,549,139,222,372],[162,0,625,448]],
    107:['king',[399,151,209,38],[236,559,147,186,342],[76,0,723,399]],
    108:['mall',[400,166,260,36],[217,582,148,204,364],[87,109,699,423]],
    109:['gate',[400,173,267,36],[250,546,121,215,351],[171,136,626,415]],
    110:['pedder',[399,144,362,46],[252,548,148,188,331],[133,0,670,409]],
    111:['kowloon',[400,107,238,45],[226,573,166,167,320],[131,32,671,416]],
  };
  const streetName=(id,owned)=>id===20 && owned?'real':streets[id][0];

  // Cyan plaster and scarlet joinery carry the two material masks. Extract
  // chroma from the original, then re-light the selected pigment with the
  // painted highlights. SVG works locally without canvas pixel readback.
  function pigment(key,hex) {
    const wall=key==='wall';
    const tests=wall ? ['-6 6 0 0 -.28','-6 0 6 0 -.28'] : ['6 -10 0 0 -.53','6 0 -8 0 -.53'];
    const rgb=hex.slice(1).match(/../g).map(channel=>parseInt(channel,16)/255);
    const matrix=rgb.map(c=>{
      const gain=.53+.69*c;
      const weights=wall?[.18,.57,.25]:[.8,.13,.07];
      return [...weights.map(k=>k*gain),0,c*.97-gain*(wall?.55:.59)].map(v=>v.toFixed(3)).join(' ');
    }).join(' ');
    return tests.map((test,i)=>`<feColorMatrix in="SourceGraphic" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 ${test}" result="${key}${i}"/>`).join('')+
      `<feComposite in="${key}0" in2="${key}1" operator="in" result="${key}Mask"/>
      <feColorMatrix in="SourceGraphic" values="${matrix} 0 0 0 1 0"/>
      <feComposite in2="${key}Mask" operator="in" result="${key}"/>`;
  }
  function paintFront(path,bounds,colors,prefix=''){
    const [x,y,r,b]=bounds;
    const shape=typeof bounds==='string' ? `<polygon points="${bounds}"/>` :
      `<rect x="${x}" y="${y}" width="${r-x}" height="${b-y}"/>`;
    return `<defs>
      <clipPath id="${prefix}shopFront">${shape}</clipPath>
      <filter id="${prefix}paintShop" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
        ${pigment('wall',colors.wall)}${pigment('trim',colors.trim)}
        <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="wall"/><feMergeNode in="trim"/></feMerge>
      </filter></defs>`+background(path)+background(path,`filter="url(#${prefix}paintShop)" clip-path="url(#${prefix}shopFront)"`);
  }

  function canopy(x,y,w,C) {
    const h=Math.round(w*.205), strips=11;
    let cloth='';
    for(let i=0;i<strips;i++) {
      const top=(i-strips/2)*w/strips, bottom=top*1.16;
      const step=w/strips, wide=step*1.16;
      cloth+=`<path fill="${i%2?C.awn2:C.awn}" d="M${top} 0h${step+.4}L${bottom+wide+.4} ${h}v5q${-wide/2} 11 ${-wide-.4} 0v-5Z"/>`;
    }
    return `<g transform="translate(${x} ${y})" class="canopy">${cloth}
      <path d="M${-w/2} 0h${w}L${w*.58} ${h}h${-w*1.16}Z" fill="url(#enamel)"/>
      <path d="M${-w*.58} ${h}h${w*1.16}" stroke="#532516" opacity=".48" stroke-width="2"/></g>`;
  }

  function facade(L,S,counted,day,mix,abroad) {
    const [,sign,windows,extent]=streets[L.id], [cx,cy,w,h]=sign;
    const plan=S && (S.plan||S.fit);
    const path=`streets/${streetName(L.id,S)}.webp`;
    const C=extColors(L,plan);
    let g=paintFront(path,extent,C);
    if(S){
      const [left,right,ww,y,sill]=windows;
      g+=lettering(cx,cy,w,h,brand()?.name||'Tabacos',plan.sign);
      for(const x of [left,right]){
        if(plan.facade!=='plain') {
          g+=sprite('counter',x===right?3:4,x,sill,ww*.41,ww*.38);
          g+=glow(x,sill-ww*.24,ww*.46);
        }
        if(plan.facade==='restored'||plan.awn) g+=canopy(x,y-3,ww,C);
      }
      const bx=Math.min(746,typeof extent==='string'?646:extent[2]+8), by=cy+41;
      g+=`<path d="M${bx-43} ${by-47} h86 m-53 0 v23 m23 -23 v23" fill="none" stroke="#352117" stroke-width="5"/>
        <path d="M${bx-43} ${by-49} h86" stroke="#fbd38d" stroke-width="1.2"/>`;
      g+=seal(bx,by,34);
      if(plan.sign==='brass') {
        g+=`<g transform="translate(${cx} ${cy-h*.65})"><path d="M0 1V-21" stroke="#552c0d" stroke-width="4"/>
          <path d="M-12 -13L0 -24L12 -13L8 0H-8Z" stroke="#50250a" stroke-width="2" fill="url(#gold)"/>
          <circle cy="-7" r="6" fill="#fffde4"/></g>`+glow(cx,cy-h*.65-6,48);
      }
    } else {
      const label=L.lease ? (abroad?'For lease':'Se alquila') : (abroad?'For sale':'Se vende');
      if(L.id===20) {
        g+=lettering(cx,cy,w,h,'Ferretería Ibarra');
        g+=plaque(594,259,label+' · '+fmt(L.buy),137,'#80311b');
      } else g+=lettering(cx,cy,w,h,label);
    }
    const n=Math.min(12,Math.round((counted ? L.traffic : L.claim)/450));
    const random=mulberry32(L.id*97+day%7);
    // Fill in from the edges. Keep the doorway and sign readable on busy days.
    const positions=[82,683,250,559,148,735,489,321,185,613,45,428];
    const palette={berlin:[0,1,2,3,5],madrid:[3,4,5,7],toronto:[3,5,4,7],dubai:[6,7],hk:[7,8]}[L.region];
    const ground=typeof extent==='string'?435:extent[3];
    // The same listing keeps its crowd while the player compares finishes.
    const offset=L.id*3+day;
    const reverse=random()<.5;
    const people=positions.slice(0,n).map((x,i)=>{
      const executive=random()<(mix.executive||0);
      const localStyle=palette && !(i%3===2 && (L.region==='dubai'||L.region==='hk'));
      const walk=[0,1,6,8,2];
      const k=localStyle?palette[(i+offset)%palette.length]:executive?2:walk[(i+offset)%walk.length];
      const y=Math.min(492,Math.max(424,ground+8)+random()*46);
      const flip=random()<.5;
      return {x:(reverse?800-x:x)+random()*38-19,y,k,flip,sheet:localStyle?'travelers':'clients'};
    }).sort((a,b)=>a.y-b.y);
    for(const p of people) g+=sprite(p.sheet,p.k,p.x,p.y,null,108+(p.y-420)*.77,true,p.flip);
    return frame(L.name,g);
  }

  // Miniatures in Operations and trade routes use the same paint as the street.
  function thumbnail(L,S,group) {
    const path=`streets/${streetName(L.id,S)}.webp`;
    const colors=extColors(L,S && (S.plan||S.fit));
    return `<svg viewBox="0 0 800 500" aria-hidden="true">
      ${paintFront(path,streets[L.id][3],colors,group+L.id)}
    </svg>`;
  }

  // Each illustrated plate holds three 4:1 strips. The pilón instrument is
  // painted into the middle scene. Replace its face with the current reading.
  const strips={
    barn:['cellars',0], ferm:['cellars',1], ware:['cellars',2],
    capital:['places',0], market:['places',1], factory:['places',2],
  };
  const dialRotation=t=>`rotate(${Math.min(135,Math.max(-135,(t-80)*6-135))})`;
  function thermometer(temp){
    const dial=Array.from({length:46},(_,i)=>{
      const ink=i>=35?'#a43019':i>=25?'#17643c':'#683b20';
      return `<path d="M0 -41v${i%5?4:10}" stroke="${ink}" stroke-width="${i%5?1.3:2.4}" transform="${dialRotation(i+80)}"/>`;
    }).join('');
    return `<g transform="translate(728 468)">
      <circle r="44" fill="#f6dca4" stroke="#5b331d" stroke-width="2"/>
      <circle r="34" fill="#fff0c4"/>${dial}
      <path class="dial-hand" transform="${dialRotation(temp)}" d="M-4 7L0 -39L4 7Z" fill="#ae2418"/>
      <circle r="5.5" fill="#3b2216"/><circle cx="-1" cy="-1" r="2" fill="#e6ac53"/>
    </g>`;
  }
  function panorama(key,title,temp){
    let painting;
    if(strips[key]){
      const [plate,row]=strips[key];
      painting=`<svg aria-hidden="true" viewBox="0 ${row*362+3} 1448 356" preserveAspectRatio="xMid${key==='ferm'?'YMin':'YMid'} slice">
        <image width="1448" height="1086" href="art/scenes/${plate}.webp"/>
        ${temp!=null?thermometer(temp):''}
      </svg>`;
    }else{
      const path=key==='farm'?'valley':'scenes/'+key;
      painting=`<img alt="" src="art/${path}.webp">`;
    }
    return `<span class="panorama ${key}">${painting}<span>${esc(title)}</span></span>`;
  }

  return { shop,workshop,stand,facade,thumbnail,panorama,dialRotation };
}
