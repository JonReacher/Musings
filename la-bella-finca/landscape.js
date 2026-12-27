'use strict';

// The simulation owns the island. All measurements here are in isometric world
// pixels, except the labels (screen pixels) and atlas rectangles (source pixels).
function createLandscape({
  ctx, map, cam, T, iso, ELEV, NC, NR_FARM, mulberry32, mix,
  buildings, cityB, BTYPES, shopOfLid, listingOf, extColors, TOWN_LID, shoreY,
  lots, staff, workerOf, leafColor, stageOf, PRIM, WINDOW, fmt
}) {
  const terrain = new Map();
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let view, clock, world, size, water, meadow, shore;
  let chart=null;
  const art = {}, mips = {};
  const images = {
    farm: 'map/farm', town: 'map/town', city: 'map/city', landmarks: 'map/landmarks', quarters: 'map/quarters',
    districts: 'map/districts', promenade: 'map/promenade', coast: 'map/coast',
    trees: 'map/trees', leaves: 'map/leaves', life: 'map/life', clients: 'scenes/clients',
    meadow: 'map/meadow', water: 'map/water',
  };
  for (const [name, path] of Object.entries(images)) {
    const image = new Image();
    image.onload = () => {
      art[name] = image;
      chart=null;
      if (name === 'meadow' || name === 'water') {
        // Mirror alternate repetitions so there are no hard seams at tile edges.
        const tile = document.createElement('canvas');
        const w = name === 'water' ? 768 : 600;
        const h = name === 'water' ? 492 : 360;
        tile.width = w*2;
        tile.height = h*2;
        const g = tile.getContext('2d');
        for (const sx of [1,-1]) for (const sy of [1,-1]){
          g.setTransform(sx,0,0,sy,sx === 1 ? 0 : 2*w, sy === 1 ? 0 : 2*h);
          g.drawImage(image,0,0,w,h);
        }
        const pattern = ctx.createPattern(tile, 'repeat');
        pattern.setTransform(new DOMMatrix().scale(.6));
        if (name === 'meadow') meadow = pattern;
        else water = pattern;
        terrain.clear();
      } else {
        // Filter once at progressively smaller scales. It keeps roof tiles,
        // foliage and fine shutters from sparkling as the camera moves.
        const levels=mips[name]=[];
        let source=image;
        while(source.width>=224) {
          const level=document.createElement('canvas');
          level.width=level.height=Math.floor(source.width/2);
          const g=level.getContext('2d');
          g.imageSmoothingQuality='high';
          g.drawImage(source,0,0,level.width,level.height);
          levels.push(level);
          source=level;
        }
      }
    };
    image.src = 'art/' + path + '.webp';
  }

  // Three by three atlases, measured to the feet of each cutout. In particular,
  // the hull of a boat and the crown of a palm aren't centered in the same way.
  const frames = {
    farm: [[22,63,410,400],[422,42,830,405],[843,25,1248,410],
      [0,436,422,820],[427,425,826,825],[833,460,1254,810],
      [0,845,420,1230],[422,845,828,1233],[831,854,1254,1235]],
    town: [[39,16,411,399],[442,80,811,389],[846,76,1216,393],
      [25,429,399,810],[412,426,829,815],[846,453,1245,802],
      [10,873,420,1214],[440,882,813,1213],[839,856,1249,1210]],
    city: [[50,63,383,407],[454,24,775,422],[850,35,1205,436],
      [53,429,365,834],[453,425,787,832],[864,441,1203,827],
      [37,847,372,1248],[478,833,766,1253],[866,826,1182,1254]],
    quarters: [[16,7,396,391],[449,30,809,402],[856,41,1239,383],
      [104,421,324,826],[422,430,822,825],[863,423,1229,818],
      [63,839,355,1245],[447,841,796,1238],[899,840,1171,1251]],
    districts: [[37,4,401,420],[445,16,817,420],[873,3,1205,420],
      [78,427,342,829],[435,442,819,830],[921,424,1166,830],
      [32,851,403,1239],[444,842,809,1236],[848,872,1229,1235]],
    promenade: [[164,10,262,405],[440,58,809,385],[870,30,1222,395],
      [80,425,345,811],[448,424,806,815],[879,424,1214,815],
      [11,901,410,1161],[427,845,824,1201],[852,840,1238,1182]],
    landmarks: [[0,68,424,383],[438,17,829,404],[830,38,1254,409],
      [10,419,410,827],[425,433,826,833],[829,438,1254,812],
      [0,912,415,1236],[418,845,830,1236],[834,830,1254,1254]],
    trees: [[72,6,382,411],[455,0,782,415],[844,15,1245,404],
      [0,424,415,810],[437,427,814,817],[817,447,1254,804],
      [10,864,412,1203],[429,870,828,1200],[828,840,1248,1220]],
    coast: [[56,6,364,412],[427,30,801,395],[841,128,1246,326],
      [26,425,393,817],[428,485,824,777],[842,508,1245,731],
      [50,874,373,1209],[433,866,794,1198],[838,838,1220,1230]],
    life: [[18,65,404,354],[428,60,818,345],[840,57,1245,356],
      [20,385,389,797],[410,406,846,779],[854,462,1226,770],
      [15,837,413,1179],[424,805,820,1220],[837,802,1246,1221]],
    leaves: [[45,80,375,370],[447,58,788,390],[845,0,1228,412],
      [51,415,385,832],[464,424,781,832],[891,413,1194,830],
      [40,846,398,1228],[423,891,821,1201],[893,849,1197,1238]],
    clients: [[63,0,330,404],[501,0,753,407],[899,0,1183,403],
      [98,409,340,832],[521,412,734,832],[939,405,1141,830],
      [90,832,342,1254],[547,832,711,1254],[916,831,1188,1254]]
  };
  function sprite(sheet, index, x, y, width, height, anchor = .5) {
    let img = art[sheet];
    if (!img) return;
    const [l,t,r,b] = frames[sheet][index];
    const needed=1254*view.dpr*cam.z*Math.max(width/(r-l),height/(b-t));
    for(const level of mips[sheet]){
      if(level.width<needed) break;
      img=level;
    }
    const s=img.width/1254;
    ctx.drawImage(img,l*s,t*s,(r-l)*s,(b-t)*s,x-width*anchor,y-height,width,height);
  }
  function line(g, x1, y1, x2, y2, color, w) {
    g.beginPath(); g.moveTo(x1,y1); g.lineTo(x2,y2);
    g.strokeStyle = color; g.lineWidth = w; g.stroke();
  }
  function oval(g,x,y,w,h,color) {
    g.fillStyle = color; g.beginPath(); g.ellipse(x,y,w,h,0,0,2*Math.PI); g.fill();
  }
  function fill(g,points,color) {
    g.beginPath(); g.moveTo(points[0],points[1]);
    for (let i=2; i<points.length; i+=2) g.lineTo(points[i],points[i+1]);
    g.closePath(); g.fillStyle = color; g.fill();
  }
  const sides = [[-1,0],[0,1],[1,0],[0,-1]];
  const groundY = t => (t.c+t.r+1)*16 - (t.h||0)*ELEV;
  const wet = t => t && (t.t==='water' || t.t==='pier' || t.t==='bridge');
  const road = t => t && (t.t==='street' || t.t==='road' || t.t==='bridge' || t.t==='cobble');
  const detail = t => mulberry32((t.r+1)*13291 + t.c*117);

  // Continuous brush textures run across the parcel boundaries. The elevations
  // and riverbanks still follow the actual tile edges used for picking.
  function cliffs(g,t,x,y,random) {
    for (const s of [-1,1]) {
      const n = s===1 ? T(t.r,t.c+1) : T(t.r+1,t.c);
      const h = n ? (t.h-n.h)*ELEV : 14 + t.h*ELEV;
      if (h<=0 || t.sea) continue;
      const l = x-32, r = x+32;
      const ax = s===1 ? x : l, ay = s===1 ? y+16 : y;
      const by = ay-16*s;
      const colors = s===1 ? ['#4a4432','#685334','#7a5a37','#8d7147'] :
        ['#825933','#95643c','#a87a47','#c1965c'];
      fill(g,[ax,ay,ax+32,by,ax+32,by+h+1,ax,ay+h+1], colors[1]);
      for(let i=0;i<32;){
        const dx = Math.min(32-i,3+random()*9), px=ax+i, py=ay-s*i/2;
        const end=py-s*dx/2;
        fill(g,[px,py,px+dx,end,px+dx*.88,end+h*.76,px+dx*.23,py+h*.96],colors[Math.floor(random()*4)]);
        line(g,px,py+2,px+dx,end+2, s===1?'#24432d':'#4e6128',2.3+random()*2);
        line(g,px,py,px+dx,end, s===1?'#649237':'#b2be4b',2.2);
        if (random()>.53) oval(g,px+1,py+2,1.5,2.4+random()*h*.44,'#45722e');
        i+=dx;
      }
      if(n && !wet(n)) line(g,ax,ay+h,ax+32,by+h,'#332d1c52',2.6);
    }
  }
  function surface(g,t) {
    if (wet(t)) return;
    const x=(t.c-t.r)*32, y=groundY(t), random=detail(t);
    const paved=t.town || (t.city && t.t!=='park');
    cliffs(g,t,x,y,random);
    // Slight overlap avoids thin blue lines when diamonds meet at a subpixel.
    const shape=[x,y-16.7,x+33.1,y,x,y+16.7,x-33.1,y];
    if (paved) {
      const key = t.t;
      const color = {plaza:'#efce94',town:'#e2bf86',street:'#ccad84',walk:'#ebcd9c',cobble:'#c9a183',lot:'#ccb58d'}[key];
      fill(g,shape, mix(color||'#dfbf91', '#a47d5c',t.n*.16));
      if(key!=='lot') {
        const n = key==='cobble' ? 7 : 4;
        for(let i=0;i<n;i++){
          const a=i/n;
          line(g,x-32*a,y-16+16*a,x+32*(1-a),y+16*a,'#83634262',.68);
          line(g,x+32*a,y-16+16*a,x-32*(1-a),y+16*a,'#91694f60',.68);
        }
      }
      if(key==='plaza' || key==='town') {
        for(let i=0;i<8;i++){
          const a=random(), b=random();
          oval(g,x+32*(a-b),y-16+16*(a+b),1.6,.6,'#fff0c184');
        }
      }
      return;
    }
    fill(g,shape, meadow || '#93b84a');
    // Broad warm/cool areas keep the valley legible even at maximum zoom out.
    const patch = Math.sin(t.r*.43+t.c*.15)*.055 + Math.cos(t.c*.6)*.045;
    g.globalAlpha = (t.t==='forest' ? .57 : t.t==='scrub' ? .37 : .28) + patch;
    g.fillStyle = '#0a5148'; g.fill();
    g.globalAlpha = 1;
    if(t.owned && !t.work) { g.fillStyle = '#ffda6636'; g.fill(); }
    if(t.t==='field' || t.t==='cleared' || t.work || t.b) {
      const fallow = t.t==='field' && !t.work;
      const plowed = t.work || fallow;
      const base = fallow ? '#ba9c57' : plowed ? '#915332' : '#c3965a';
      fill(g,shape,mix(base,'#f0c770',t.n*.1));
      if(plowed){
        for(let i=0; i<4;i++) {
          const a=(i+.5)*8;
          line(g,x-a,y-16+a/2+1,x-a+32,y+a/2+1,fallow?'#866335':'#663921',2.6);
          line(g,x-a,y-16+a/2-.5,x-a+32,y+a/2-.5,fallow?'#d7bb61':'#c17b4a',1.6);
        }
      }
      for(let i=0;i<29;i++){
        const u=random(),v=random();
        oval(g,x+(u-v)*30,y-15+(u+v)*15,.35+random()*1.2,.45,i%3?'#4c2d1a66':'#ffdf8e7a');
      }
      if (t.t==='cleared' && !t.b && !t.work) for (const dx of [-11,10]){
        const dy = -1+random()*6;
        oval(g,x+dx+1,y+dy,4.5,2,'#52331f6e');
        oval(g,x+dx,y+dy-1,3.2,2,'#62401d');
        oval(g,x+dx,y+dy-2.6,3,1.5,'#ebbd77');
      }
    } else {
      for(let i=0; i<5; i++) {
        const u=random(),v=random(), px=x+(u-v)*30, py=y-15+(u+v)*15;
        line(g,px-1,py-1.9,px,py,'#2456357a',.72);
        line(g,px+1,py,px+2,py-2.6,'#f7dc7291',.86);
      }
    }
  }

  function escarpment(g,t) {
    if(road(t) || t.town || t.city) return;
    const x=(t.c-t.r)*32, y=groundY(t), random=detail(t);
    for(const i of [1,2]){
      const [dr,dc]=sides[i], next=T(t.r+dr,t.c+dc);
      if(next && (next.h>=t.h || road(next) || wet(next))) continue;
      const dh=next ? (t.h-next.h)*ELEV : 14+t.h*ELEV;
      const s=i===1 ? 1 : -1;
      // Moss at the top, exposed stones lower down and a fine contact shadow.
      line(g,x,y+dh+15,x+s*32,y+dh,'#23160935',2.4);
      if(!next) {
        // Broken strata below the grass line on the seaward bluffs.
        for(let j=0;j<dh;j+=5) for(let k=3;k<=29;k+=6){
          const px=x+s*k, py=y+16-k/2+j, w=3+random()*3, h=1+random()*2.4;
          oval(g,px,py+h,w,h,i===1?'#392e26a3':'#644621a3');
          oval(g,px,py,w,h,random()>.4?'#926736':'#765631');
          line(g,px-2,py-h*.55,px,py-h,'#edc27b85',.84);
        }
      }
      for(let k=1;k<32;k+=1+random()*2.65){
        const px=x+s*k, py=y+16-k/2;
        const drop=random()*dh*.78;
        oval(g,px,py+drop,1.6+random(),2,random()>.67?'#ac814a':'#654e2e');
        oval(g,px,py+1,3,1+random()*2.6,random()>.5?'#395826':'#537934');
        oval(g,px,py-.7,1.6+random(),.7+random(),random()>.5?'#7daa3b':'#c4c85b');
        if(random()>.58) {
          line(g,px,py+.8,px+.8,py+drop+1.6,'#32591d',1.2);
          oval(g,px+.8,py+drop+1.5,1.1,.74,'#80a33d');
        }
      }
    }
  }

  // Sample a continuous shoreline in coordinates along each edge. Only
  // the beach moves. The cliff and the parcels above it stay on the grid.
  function sand(side,u) {
    const a=u+side*17;
    return Math.max(0,15+11*Math.sin(a*.61)+8*Math.cos(a*1.43)+5*Math.sin(3.56*a)+2*Math.sin(6.1*a));
  }
  function bank(g,t) {
    const x=(t.c-t.r)*32, y=groundY(t), random=detail(t);
    const points = [[x,y-16],[x+32,y],[x,y+16],[x-32,y]];
    sides.forEach(([dr,dc],i)=>{
      const n = T(t.r+dr,t.c+dc);
      if ((n && !wet(n)) || (!n && t.t==='walk')) return;
      const [ax,ay] = points[i], [bx,by] = points[(i+1)%4];
      const coast=!n, wall=t.city || t.town;
      const drop=coast && (i===1 || i===2) ? 14+ELEV*t.h : 0;
      const dx=(bx-ax)/8, dy=(by-ay)/8, xo=(dc-dr)*.8, yo=(dc+dr)*.4;
      if (wall) {
        line(g,ax,ay,bx,by,'#816847',4.6);
        line(g,ax,ay-1.4,bx,by-1.4,'#ffe7bb',3.7);
        for (const k of [0,4]) {
          oval(g,ax+k*dx,ay+k*dy-1,2.7,2,'#8b7051');
          oval(g,ax+k*dx,ay+k*dy-4,2.7,1.8,'#fff1ce');
        }
        return;
      }
      if(coast) {
        const noise=Array.from({length:9},(_,k)=>{
          const u=(i%2?t.r:t.c)+(i<2?k/8:1-k/8);
          return sand(i,u)+Math.sin(k*Math.PI/8)*(2.8*(t.n-.5)+2*(random()-.5));
        });
        const start=i===0 ? T(t.r,t.c-1) : T(t.r+1,t.c);
        const end=i===0 ? T(t.r,t.c+1) : T(t.r-1,t.c);
        const level=k=>drop || ELEV*.5*(t.h-((start?.h??t.h)*(1-k/8)+(end?.h??t.h)*k/8));
        const strip=(inner,outer,ink)=>{
          const edge=(k,s)=>{
            const d=s+noise[k]*Math.max(0,Math.min(1,s/10));
            return [ax+dx*k+xo*d,ay+dy*k+level(k)+yo*d];
          };
          const points=[];
          for(let i=0;i<=8;i++) points.push(...edge(i,outer));
          for(let i=8;i>=0;i--) points.push(...edge(i,inner));
          fill(g,points,ink);
        };
        strip(7,59,'#5af5d91e');
        strip(7,40,'#52ebce3b');
        strip(7,27,'#8defcf56');
        strip(7,18,'#a9fff494');
        strip(7,14,'#fffde8ce');
        strip(-1.5,11,'#d9b477');
        strip(-1.5,9,'#ebcd88');
        strip(-1.5,7,'#ffe1a3');
        strip(-1.5,2,'#b78850');
        for(let i=0;i<75;i++){
          const at=random()*8, w=10+noise[Math.round(at)], foam=i%2;
          const d=foam ? w+random()**2*15 : random()*w;
          oval(g,ax+at*dx+xo*d,ay+level(at)+at*dy+yo*d,random()*1.4+.18,random()*.58+.12,
            foam?'#fffde5bf':random()>.65?'#90501d57':'#fffcc68f');
        }
      }
      for (let k=0;k<9;k++){
        const px=ax+dx*k, py=ay+dy*k+drop;
        if(!coast){
          oval(g,px+xo*6,py+yo*6,6+random()*4,2+random()*3,'#123b3847');
          oval(g,px+xo*5,py+yo*5,3+random()*4,1.2+random()*2,'#71dcd27a');
        }
        const s=1+random()*2;
        if(!drop) {
          oval(g,px+xo*1.6,py+yo*1.6,s+3,s*.6+1.5,'#835c34');
          oval(g,px,py-.6,s+3,s*.65+1,'#4b7f2d');
          oval(g,px-1,py-1,s+2,s*.56,'#9fbc46');
        }
        if(random()>(coast ? .85 : .7)) {
          const rx=px+xo*6,ry=py+yo*6;
          oval(g,rx,ry,s+1,s*.73,'#4d5948');
          oval(g,rx-.5,ry-1.2,s,s*.6,'#b9b58d');
          oval(g,rx-s*.4,ry-1.8,s*.56,s*.27,'#f0d597');
        }
      }
    });
  }

  function route(g,t,pass) {
    const x = (t.c-t.r)*32, y = groundY(t);
    const pier=t.t==='pier', deck=t.t==='bridge' || pier, street=t.t==='street';
    if(deck) {
      if(pass!==4) return;
      g.save(); g.translate(x,y); g.transform(1,pier?-.5:.5,pier?1:-1,.5,0,0);
      const extent = pier ? 16 : 12;
      g.fillStyle = '#493326'; g.fillRect(-16,-extent,32,extent*2);
      for(let i=0;i<8;i++){
        g.fillStyle = t.city&&!pier ? (i%2?'#a59980':'#b6ab93') : (i%3?'#b6753d':'#c58849');
        g.fillRect(i*4-16,-extent,3.6,extent*2);
      }
      if (!pier) for(const d of [-1,1]){
        line(g,-16,d*12,16,d*12,'#553b29',2.5);
        line(g,-16,d*12-1,16,d*12-1,'#ffe4ad',1.4);
        if(!t.city) for(let plank=-14;plank<16;plank+=4) {
          oval(g,plank,d*9,.5,.5,'#69412b');
          line(g,plank-1,d*7,plank-.9,d*2,'#3d170f56',.46);
          line(g,plank+1,d*7,plank+.95,d*2,'#ffdc8f8f',.44);
        }
      }
      g.restore();
      if(!pier && !t.city) for(const d of [-1,1]){
        const bx=x-d*12, by=y+d*6;
        for(const p of [-16,0]) {
          line(g,bx+p,by+p*.5+1,bx+p,by+p*.5-5,'#573c2a',2.2);
          oval(g,bx+p,by+p*.5-5,1.45,.8,'#ecc67d');
        }
        line(g,bx-16,by-12,bx+16,by+4,'#6f472d',1.45);
        line(g,bx-16,by-12.7,bx+16,by+3.3,'#ffe19b',.65);
      }
      return;
    }
    const joins = [];
    for(const [row,dc] of sides){
      // The Malecón curves with the coastline. Join the diagonal parcels,
      // even where the procedural shore shifts by a whole tile.
      let dr=row;
      if (street && dc && t.r===NR_FARM+shoreY(t.c)-2)
        dr=shoreY(t.c+dc)-shoreY(t.c);
      const n=T(t.r+dr,t.c+dc);
      if (!road(n) && !(dr && t.c===4 && !n) && !(!n && dc && t.r<NR_FARM)) continue;
      const dx=(dc-dr)*16, dy=(dc+dr)*8+((t.h||0)-(n?.h||0))*ELEV/2;
      joins.push({dx,dy});
    }
    if(!joins.length) return;
    const draw=(color,width,offset=0)=>{
      g.beginPath();
      for(const {dx,dy} of joins) {
        g.moveTo(x,y+offset); g.lineTo(x+dx,y+dy+offset);
      }
      g.strokeStyle=color; g.lineWidth=width; g.stroke();
    };
    g.lineCap='round'; g.lineJoin='round';
    if(pass===0) draw(street?'#63584a':'#5447244d',street?24:23);
    else if(pass===1) draw(street?'#f0d7a1':'#ad753f',street?22:20);
    else if(pass===2) draw(street?'#78807a':'#dda366',street?19:18);
    else if(pass===3) draw(street?'#586562':'#e8b675',16);
    else if (street){
      for(const {dx,dy} of joins){
        if(joins.length===2) line(g,x+dx*.2,y+dy*.2,x+dx*.83,y+dy*.83,'#ffe9b3af',.9);
        if(joins.length>2) {
          // Zebra stripes at the edge of the intersection.
          const u=x+dx*.81, v=y+dy*.81;
          for(let a=-.32;a<=.34;a+=.16) line(g,u-dy*a,v+dx*a,u-dy*a+dx*.15,v+dx*a+dy*.15,'#fff4cfb8',1.26);
        }
      }
    } else {
      draw('#ecc288',12);
      const random=detail(t);
      for(const d of [-1,1]){
        draw('#b575416e',1.9,d*4.3);
        draw('#fff1ab88',.8,d*4.3-.9);
      }
      for (const {dx,dy} of joins) for(let i=0;i<21;i++){
        const f=random(), off=(random()-.5)*21;
        const px=x+f*dx, py=y+f*dy+off;
        oval(g,px,py,random()*1.4+.15,random()*.58+.1,i%2?'#92532866':'#fff6bd99');
        if(i%5===1) oval(g,px, y+f*dy+(off<0?-1:1)*(9+random()*3),1.6,.8,'#9473397d');
      }
    }
    g.lineCap='butt';
  }

  // Cache the expensive stonework, roads and brush details in bounded chunks.
  // Only changed parcels dirty adjacent chunks. Seeds and crop heights live
  // above this layer, so growth doesn't continuously repaint the terrain.
  const CHUNK = 512;
  const previous = new WeakMap();
  const key = (x,y) => y*32+x;
  function syncGround(){
    if(world !== map[0] || size !== map.length) {
      terrain.clear(); world = map[0]; size = map.length;
      shore = headlands();
    }
    for (const row of map) for (const t of row) {
      if(t.city) break;
      const state = previous.get(t);
      if(state && state.kind===t.t && state.h===t.h && state.tilled===!!t.work &&
          state.owner===t.owned && state.building===t.b) continue;
      previous.set(t,{kind:t.t,h:t.h,tilled:!!t.work,owner:t.owned,building:t.b});
      if(!state || !terrain.size) continue;
      const x=(t.c-t.r)*32, y=groundY(t);
      for(let i=Math.floor((x-124)/CHUNK);i<=Math.floor((x+124)/CHUNK);i++)
        for(let j=Math.floor((y-82)/CHUNK);j<=Math.floor((y+103)/CHUNK);j++) terrain.delete(key(i,j));
    }
  }
  function makeChunk(x0,y0,res){
    // A 2px gutter on each side keeps bilinear sampling inside the picture.
    const canvas=document.createElement('canvas');
    canvas.width=canvas.height=CHUNK*res+4;
    const g=canvas.getContext('2d');
    g.setTransform(res,0,0,res,2-x0*res,2-y0*res);
    const tiles=[], paths=[];
    for(let d=Math.max(0, Math.floor((y0-103)/16));d<Math.min(NC+size-1,(y0+CHUNK+82)/16);d++){
      for(let r=Math.max(0,d-NC+1);r<=Math.min(size-1,d);r++){
        const c=d-r, x=(c-r)*32;
        if(x<x0-124 || x>x0+CHUNK+124) continue;
        const t = map[r][c];
        if(!wet(t)) { tiles.push(t); surface(g,t); }
        if((road(t) && t.t!=='cobble') || t.t==='pier') paths.push(t);
      }
    }
    for(const t of tiles){ escarpment(g,t); bank(g,t); }
    // Stroke each layer across the whole network to avoid a ring at each joint.
    for(let pass=0;pass<=4;pass++) for(const t of paths) route(g,t,pass);
    return {canvas,res};
  }
  function drawTerrain() {
    syncGround();
    const z = cam.z, pixel = z*view.dpr;
    const x0 = -cam.x/z, y0 = -cam.y/z;
    const x1 = x0 + view.width/z, y1 = y0 + view.height/z;
    ctx.fillStyle = water || '#1a97a3';
    ctx.fillRect(x0-2,y0-2,x1-x0+4,y1-y0+4);
    if(z<.85){
      // A deeper blue offshore keeps the mirrored water texture from
      // overpowering the island when it fits on screen.
      const p=iso(NC/2,size/2);
      const shade=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,2450);
      shade.addColorStop(0,'#00786e30'); shade.addColorStop(.45,'#036b8375');
      shade.addColorStop(1,'#002b49db');
      ctx.globalAlpha=Math.min(1,(.85-z)*2);
      ctx.fillStyle=shade; ctx.fillRect(x0-2,y0-2,x1-x0+4,y1-y0+4);
      ctx.globalAlpha=1;
    }
    // A large viewport at overview zoom must fit in the cache even on Retina.
    const visible = (Math.ceil((x1-x0)/CHUNK)+1)*(Math.ceil((y1-y0)/CHUNK)+1);
    const res=pixel<.55 || visible>88 ? .5 : pixel<1.2 || visible>24 ? 1 : 2;
    for(let j=Math.max(-1,Math.floor(y0/CHUNK));j<=Math.min(Math.floor(((size+NC)*16+64)/CHUNK),Math.floor(y1/CHUNK));j++){
      for(let i=Math.max(-7,Math.floor(x0/CHUNK));i<=Math.min(4,Math.floor(x1/CHUNK));i++){
        const x=i*CHUNK, y=j*CHUNK;
        // Skip chunks entirely beyond the coastline.
        if(x+y*2 < -CHUNK*3-160 || x+y*2 > NC*64+160 ||
           y*2-x < -CHUNK*2-160 || y*2-x > size*64+CHUNK+160) continue;
        const id=key(i,j);
        let cached=terrain.get(id);
        if(!cached || cached.res!==res) cached=makeChunk(x,y,res);
        terrain.delete(id);
        terrain.set(id,cached);
        // Snap the shared boundaries to the same device pixel at fractional zoom.
        const snapX=v=>(Math.round((cam.x+v*z)*view.dpr)-cam.x*view.dpr)/pixel;
        const snapY=v=>(Math.round((cam.y+v*z)*view.dpr)-cam.y*view.dpr)/pixel;
        const left=snapX(x), top=snapY(y);
        ctx.drawImage(cached.canvas,2,2,CHUNK*res,CHUNK*res,left,top,snapX(x+CHUNK)-left,snapY(y+CHUNK)-top);
      }
    }
    // Allocate more slots for the overview, where each one is much smaller.
    const limit = res===2 ? 24 : 88;
    while(terrain.size>limit) terrain.delete(terrain.keys().next().value);
  }

  const shade = document.createElement('canvas');
  shade.width = 160; shade.height = 80;
  {
    const g=shade.getContext('2d');
    g.scale(2,1);
    const grad=g.createRadialGradient(40,40,0,40,40,40);
    grad.addColorStop(0,'#08262698');
    grad.addColorStop(.55,'#0b282361');
    grad.addColorStop(1,'#0b2a2200');
    g.fillStyle=grad;
    g.fillRect(0,0,80,80);
  }
  function shadow(x,y,w,h) {
    ctx.drawImage(shade,x-w/2,y-h/2,w,h);
  }
  function tree(i,x,y,h) {
    const w=h*[.76,.76,1.05,1.05,.96,1.19][i];
    shadow(x+h*.17,y+1,h*1.18,h*.46);
    shadow(x,y,w*.52,h*.2);
    sprite('trees',i,x,y+2,w,h,i===0?.36:.5);
  }
  function bush(i,x,y,w) {
    shadow(x+2,y,w*1.2,w*.37);
    sprite('trees',i,x,y+2,w,w*(i===7?.67:.77));
  }
  function plants(t,x,y) {
    const n=t.n, f=t.n2;
    if (t.t==='forest') {
      const canopy=n<.2 ? 1 : n<.35 ? 0 : n<.73 ? 3 : f>.85 ? 5 : 4;
      if (cam.z>.48) {
        if(n>.34 && f<.38) tree(n<.65?1:0,x+9,y-5,58+19*n);
        else if(n<.35) tree(3,x-10,y-4,35+11*f);
        else bush(6,x-9,y-5,29);
      }
      tree(canopy,x+f*14-8,y+4,(canopy<2?53:34)+15*n+9*f);
      if(cam.z>.5) bush(f<.24?8:6,x+12-22*n,y+10,16+8*f);
    } else if(t.t==='scrub'){
      if (cam.z>.45) bush(n>.78?8:6,x-11+f*8,y+2,14+15*f);
      if (f>.77) tree(2,x+7,y+5,23+n*12);
      else bush(n<.11 ? 8 : 6,x+7,y+5,19+11*n);
      if (cam.z>.78 && f<.6) bush(7,x-7,y+10,10+f*12);
    } else if(t.t==='park'){
      if (n>.47) tree(f<.4 ? 1 : f<.7 ? 3 : 5,x,y,34+n*14);
      else bush(n>.21?6:8,x-4,y+2,16+15*f);
    } else if(t.t==='grass' && !t.owned && !t.neighbor) {
      if(n>.948) tree(f<.66?0:1,x,y,35+25*f);
      if(cam.z<.5) return;
      if (f<.065 && t.h>0){
        shadow(x+2,y+3,29,8);
        sprite('life',7,x,y+3,15+12*n,11+10*n);
      } else if (n<.35) bush(7,x+12-24*f,y+2,8+13*n);
      if (f>.88 && n<.8) bush(8,x+4,y+6,9+5*n);
    }
  }
  const leafOrder = [[0,0],[0,1],[1,0],[2,0],[1,1],[0,2],[2,1],[1,2],[2,2]];
  function crop(t,x,y) {
    const s=stageOf(t.g), cover=t.work==='cover', stalk=t.work==='stalks';
    const pr=t.pr||0, ripe=s===6;
    const wilt=t.shankHit || (ripe && pr<3 && t.g>PRIM[pr].start+WINDOW);
    const frame=cover?7 : wilt?8 : ripe?3+Math.min(pr,2) : s<2?0 : s===2?1 : 2;
    const variety={criollo:1,corojo:.92,broadleaf:1.21,habano:1.06,aurelio:1.13}[t.v]||1;
    for (let i=0;i<leafOrder.length;i++){
      const [u,v]=leafOrder[i], a=x+(u-v)*9.64, b=y+(u+v-2)*4.82;
      const f=(i*.137+t.n)%1, k=(.87+.25*f)*(.78+.22*t.hp);
      if(stalk){
        line(ctx,a,b,a+f,b-10-k*4,'#866539',1.6);
        line(ctx,a,b,a+f,b-11-k*4,'#bc914c',.65);
        line(ctx,a,b-2,a-3,b-4,'#a38940',1.4);
        continue;
      }
      const h=cover ? 10*Math.min(1,.3+t.g/60) : [6,10,15,20,24,26,26][s]*k;
      const w=cover?h*1.66:h*variety*(ripe && pr===2?.69:.89);
      shadow(a+1.7,b,w*1.6,w*.58);
      sprite('leaves',frame,a,b+1.4,w,h);
      if(s>=4 && !cover && !t.top && !wilt) sprite('leaves',6,a,b-h+3,s===4?5:7,s===4?6:8);
      if(t.bmold>.05){
        oval(ctx,a-2,b-h*.54,3.2,1.8,'#85959bcc');
        oval(ctx,a+2,b-h*.66,2,1,'#dde3d5aa');
      }
      if(t.worm>.12 && s>=2){
        for(let j=0;j<Math.ceil(t.worm*4);j++) oval(ctx,a+(j%2?1:-1)*(3+.45*j),b-h*(.4+.11*j),1,.85,'#382513');
        if(t.worm>.35 && f<.45) line(ctx,a-4,b-h*.64,a-1,b-h*.6,'#d9f57b',1.6);
      }
    }
  }
  function person(i,x,y,h) {
    shadow(x+1,y,h*.82,h*.29);
    const [l,t,r,b] = frames.clients[i];
    sprite('clients',i,x,y,h*(r-l)/(b-t),h);
  }
  function plotFence(t,x,y,front) {
    const points = [[x,y-16],[x+32,y],[x,y+16],[x-32,y]];
    for(const i of front?[1,2]:[0,3]){
      const [dr,dc]=sides[i], next=T(t.r+dr,t.c+dc);
      if(next?.owned) continue;
      const [a,b]=points[i], [c,d]=points[(i+1)%4];
      line(ctx,a+2,b+1,c+2,d+1,'#1d391c66',2.8);
      line(ctx,a,b,c,d,'#e1bb5f',1.7);
      if(cam.z<.46) continue;
      // Leave a gate where the public road reaches the farmhouse.
      if (next?.t!=='road') {
        for(const h of [2.2,5.5]){
          line(ctx,a,b-h,c,d-h,'#704829',2.25);
          line(ctx,a,b-h-.75,c,d-h-.75,'#fff1bc',1.28);
        }
      }
      for(const k of [0,.5,1]){
        const px=a+(c-a)*k,py=b+(d-b)*k;
        line(ctx,px,py,px,py-8,'#63391e',2.9);
        line(ctx,px-.65,py-.6,px-.65,py-8,'#d69b52',1.2);
        oval(ctx,px,py-8,1.5,.9,'#ffecc2');
      }
    }
  }
  function glint(x,y,phase,w) {
    const a=Math.sin(clock*1.5+phase);
    if(a<.07) return;
    ctx.globalAlpha = a*.72;
    const cx=x+Math.cos(clock*.83+phase)*3;
    oval(ctx,cx,y,w*a,.6,'#f2fff1');
    if(a>.89) oval(ctx,cx,y,.55,2.2,'#fffdec');
    ctx.globalAlpha=1;
  }
  function waterLife(t,x,y) {
    if (t.t!=='water') return;
    if(cam.z>.48) {
      glint(x+14*t.n-10,y-1,t.n*31,3+t.n*4);
      glint(x+11-22*t.n2,y+4,t.n2*29,4.4);
      if(t.n<.32) {
        for (const [dr,dc] of sides) {
          const n = T(t.r+dr,t.c+dc);
          if (n && !wet(n) && !n.city) {
            sprite('life',6,x+14*(dc-dr),y+8*(dc+dr)+3,12+9*t.n2,9+6*t.n2);
            break;
          }
        }
      }
    }
    if (t.r===9 && t.c===46 || t.r===40 && t.c===56) vessel(5,x,y,36);
    if (t.sea && t.c===49 && t.r===NR_FARM+30) {
      shadow(x,y,61,11);
      sprite('promenade',8,x,y+4+Math.sin(clock*1.35)*1.2,64,51);
    }
    if (t.sea && t.c===54 && t.r===NR_FARM+29) vessel(4,x,y,150);
  }
  // Low reefs follow the shore. Set pieces sit beyond the buildable land:
  // the lighthouse marks the eastern end, a landing caps each hill road.
  function headlands() {
    const sites=[], random=mulberry32(1924);
    const add=(i,x,y,w)=>sites.push({i,x,y,w});
    const place=(i,c,r,w,dy=0)=>{
      const {x,y}=iso(c,r);
      add(i,x,y+dy,w);
    };
    for (let side=0;side<4;side++) {
      if(side===2 && map.length>NR_FARM) continue;
      const [dr,dc]=sides[side];
      for (let u=1.2;u<NC-1;u+=.7+random()*2.5) {
        const c=dc===0?u:dc<0?0:NC, r=dr===0?u:dr<0?0:NR_FARM;
        const t=T(Math.min(NR_FARM-1,Math.floor(r)),Math.min(NC-1,Math.floor(c)));
        if(wet(t)||road(t)||t.town) continue;
        const ledge=side===1 || side===2;
        const {x,y}=iso(c,r);
        const w=sand(side,u), d=5+w*.18+random()*7;
        const sx=x+(dc-dr)*d, sy=y+(dc+dr)*d*.5+(ledge?14:-t.h*ELEV);
        const index=random()<.11?3:random()<.5?2:4;
        add(index,sx,sy+4,index===3?41:19+random()*28);
        if(random()<.35) add(4,sx-15,sy+7,12+random()*12);
        if(w<13 && random()<.63){
          const k=34+random()*75;
          add(random()<.65?5:4,x+(dc-dr)*k,y+(dc+dr)*k*.5+6,23+random()*45);
        }
      }
    }
    place(2,NC+.6,1,82,17);
    place(3,NC+.1,.05,54,14);
    place(5,NC+1,-.75,64,28);
    place(0,NC+.8,-.37,88,19);
    place(4,NC+.7,.35,28,23);
    for(const r of [4.5,44.5]) place(8,NC+1.08,r,95,29);
    place(1,-4.4,20,132);
    place(5,-3.8,21.5,45);
    place(3,39,-3,75);
    place(5,40.7,-2.4,52);
    place(1,NC+4,32,110);
    place(4,NC+4.3,33.4,42);
    place(7,28,-4.4,80);
    place(6,NC+3.7,12.6,55);
    place(7,NC+5,46.1,84);
    place(6,13,map.length+3.1,63);
    place(5,-2,7,46);
    if(map.length>NR_FARM) {
      place(7,-5.7,81,72);
      place(6,NC+3,66,60);
      place(5,NC+1.1,70,64);
      place(1,NC+3.8,84,113);
      place(5,NC+2,85.1,44);
    }
    return sites.sort((a,b)=>a.y-b.y);
  }
  function coastDetail({i,x,y,w}) {
    const [l,t,r,b]=frames.coast[i], h=w*(b-t)/(r-l);
    const boat=i===6||i===7;
    const offshore=boat || i===5 || i===1 || i===8;
    const base=y-h*(boat?.084:i===1?.16:i===8?.1:.125);
    if(offshore){
      oval(ctx,x,base,w*.56,w*.12,'#74ead53b');
      for(let k=0;k<8;k++){
        const a=k*5.53+x, flicker=Math.sin(clock*1.5+k*.76);
        oval(ctx,x+Math.cos(a)*w*.5,base+Math.sin(a)*w*.14,w*(.06+flicker*.04),.6,'#edffecaf');
      }
      if(cam.z>.51) glint(x+w*.62,base+5,y,w*.068);
    }
    shadow(x+w*.053,base,w*1.12,w*(boat?.26:.45));
    if(boat) y+=Math.sin(clock*1.4+y)*1.6;
    sprite('coast',i,x,y,w,h);
    if(i===0){
      const bx=x-w*.045, by=y-h*.859;
      const glow=ctx.createRadialGradient(bx,by,0,bx,by,23);
      glow.addColorStop(0,'#ffffe3'); glow.addColorStop(.32,'#ffc647b0'); glow.addColorStop(1,'#ff9b2000');
      ctx.globalAlpha=.35+.65*Math.max(0,Math.cos(clock*1.75))**6;
      oval(ctx,bx,by,23,23,glow);
      ctx.globalAlpha=1;
    }
  }
  function vessel(i,x,y,w) {
    const h=w*(i===4?.77:i===3?1.13:.73);
    shadow(x,y-w*.05,w*.98,w*.25);
    oval(ctx,x-w*.28,y-1,w*.15,1,'#d4fff2b8');
    sprite('life',i,x,y+2+Math.sin(clock*1.3+x)*1.3,w,h);
  }
  function streetProp(i,x,y,h){
    const [l,t,r,b]=frames.promenade[i];
    const w=h*(r-l)/(b-t);
    shadow(x+2,y,Math.max(14,w*1.2),Math.min(h*.28,10));
    sprite('promenade',i,x,y+1,w,h);
  }
  function townLife(t,x,y) {
    const n=t.n, f=t.n2, plaza=t.t==='plaza';
    if ((plaza && t.c===25 && t.r===NR_FARM+16) || (t.town && t.c===1 && t.r===3)) {
      shadow(x+6,y,41,18); sprite('life',8,x,y+8,38,37);
      glint(x-3,y-15,3,2.4);
      return;
    }
    if(t.t==='street') {
      if(n>.88){
        const across = road(T(t.r,t.c-1));
        if(!across && f<.46) streetProp(6,x,y+6,16);
        else {
          shadow(x+2,y+1,28,10);
          sprite('life',across?1:0,x,y+6,23,16);
        }
      } else if(cam.z>.5 && n<.025 && t.dist==='casco' && road(T(t.r+1,t.c))) {
        streetProp(7,x,y+7,26);
      }
      return;
    }
    if(t.t==='walk' && t.c%3===0) tree(1,x-5,y+4,40+9*f);
    if(cam.z<.5 || t.t==='pier' || t.t==='bridge') return;
    const px=x+(f>.5?13:-12);
    if(t.t==='walk') {
      if(t.c%4===1) streetProp(0,x-7,y+5,36);
      else if(n<.18) streetProp(1,x-6,y+3,15);
      else if(n<.3) streetProp(2,x+7,y+3,13);
    } else if(plaza){
      if(t.c===23 && t.r%2===1) streetProp(5,x-4,y+4,26);
      else if(t.c===27 && t.r===NR_FARM+15) streetProp(3,x+3,y,36);
      else if(t.c===27 && t.r%2===0) streetProp(1,x+10,y+5,14);
      else if(t.c===25 && t.r===NR_FARM+17) streetProp(4,x+2,y-1,21);
      else if(t.r===NR_FARM+15) streetProp(2,x-6,y-2,14);
      else streetProp(0,x-18,y-3,30);
    } else if(t.town){
      if(t.c===1 && t.r===4) streetProp(4,x+6,y-4,24);
      else if(t.c===0 && t.r===2) streetProp(3,x,y+3,34);
      else if(t.c===2 && t.r===1) streetProp(5,x,y+6,25);
      else if(t.c===0 || (t.c===3 && t.r===6)) streetProp(0,x,y+1,30);
      else if(n<.35) streetProp(2,px,y+6,13);
    } else if(t.t==='cobble') {
      if((t.c+t.r)%5===0) streetProp(0,x+13,y+3,29);
      else if(n<.1) streetProp(2,x-9,y+3,11);
    }
    if(n>.55) person(Math.floor(f*9),x+(f-.5)*10,y+3,13.5+n*2);
  }

  // Follow the actual road elevation, including the ramps between levels.
  function traffic(t,x,y) {
    let f=-1, i=0, dx=0,dy=1;
    if(t.c===4) {
      f=(clock*.79+8)%NR_FARM-t.r;
      i=2;
    } else if(t.r===4 || t.r===44){
      f=(clock*1.05+(t.r===4?9:38))%(NC-5)+5-t.c;
      dx=1; dy=0; i=1;
    }
    if(f<0 || f>=1) return;
    const next=T(t.r+dy,t.c+dx);
    const px=x+32*(dx-dy)*f;
    const py=y+16*f+(t.h-(next?.h||0))*ELEV*f;
    shadow(px+1,py+1,32,12);
    sprite('life',i,px,py+7,29,i===1?20:22);
  }

  const farmArt = {
    shack: ['farm',0,55,47], house:['farm',1,62,53], nbarn:['farm',2,54,51],
    barn: ['farm',3,115,99], ferm:['farm',4,108,96], ware:['farm',5,114,78],
    galera: ['farm',6,116,99], stand:['farm',7,52,44], oldBarn:['farm',8,117,90],
    church:['town',0,62,69], cottage:['town',1,52,43], tienda:['town',2,57,49],
    factory:['town',3,110,104], chouse:['town',4,78,73], cbarn:['town',5,94,73],
    oldWare:['town',6,114,85], pink:['town',7,54,45], build:['town',8,100,81]
  };
  const cityArt = {
    market:['landmarks',0,200,131], cathedral:['landmarks',1,118,122],
    office:['landmarks',2,61,58], hotel:['landmarks',3,116,137],
    miramar:['landmarks',4,116,120], club:['landmarks',5,65,55],
    customs:['landmarks',6,120,80], villa:['landmarks',7,95,78],
    fort:['landmarks',8,163,150],
  };
  // Listed addresses have recognizable rooflines even before they are bought.
  // Pick the surrounding structures from distinct district palettes and use
  // the building seed so the street never changes as you move the camera.
  const addresses = {
    1:['districts',0,59,67], 2:['districts',1,58,61], 3:['districts',2,54,63],
    4:cityArt.miramar, 5:['quarters',8,96,158], 6:['districts',3,49,73],
    7:['quarters',2,54,46], 8:cityArt.market, 9:['quarters',4,100,89],
    10:['quarters',3,42,73], 11:cityArt.customs, 12:['quarters',7,57,67]
  };
  const cottage=[['city',0],['quarters',2],['districts',6],['districts',7],['districts',8]];
  const marketHouse=[['districts',4],['districts',7],['city',2],['districts',6],['city',1]];
  const oldTown=[['city',1],['city',2],['quarters',0],['quarters',1],['districts',1],['districts',4],['districts',7]];
  const terraces=[['city',3],['city',4],['quarters',3],['quarters',0],['districts',5],['districts',1]];
  const office=[['city',6],['quarters',7],['districts',3],['districts',5]];
  const seafront=[['city',5],['quarters',6],['districts',3],['districts',4],['districts',5]];
  const buildingArt = new WeakMap();
  function citySprite(b,t) {
    if (b.lid) return addresses[b.lid];
    if (buildingArt.has(b)) return buildingArt.get(b);
    const variant=chooseBuilding(b,t);
    buildingArt.set(b,variant);
    return variant;
  }
  function chooseBuilding(b,t){
    if (b.kind==='villa' && b.seed%3) return ['quarters',4+b.seed%2,86+(b.seed%11),78+b.seed%9];
    if (cityArt[b.kind]) return cityArt[b.kind];
    if (b.kind==='tower') {
      if(b.seed%4===0) return ['quarters',8,90,53+b.floors*6];
      return ['city',b.seed%2?7:8,96,58+b.floors*6];
    }
    if(b.acc) return ['city',1,53,51];
    // Leave a little headroom for the marked shop immediately behind a house.
    const neighbour = (r,c) => cityB[T(r,c)?.cb-1];
    const overlook=[neighbour(t.r-1,t.c), neighbour(t.r,t.c-1), neighbour(t.r-1,t.c-1)]
      .some(house=>house?.lid || house?.acc || house?.kind==='office');
    const floors=overlook?1:b.floors;
    const pool=floors===1 ? cottage :
      b.kind==='block' ? (b.balcony?seafront:office) :
      t.dist==='mercado' ? marketHouse : floors===3 ? terraces : oldTown;
    let choice=(b.seed+t.r+3*t.c)%pool.length;
    // Stagger identical façades along a street, independent of draw order.
    const repeats=other=>other && other.kind===b.kind && other.floors===b.floors &&
      (other.seed+other.r+3*other.c)%pool.length===choice;
    if(repeats(neighbour(t.r-1,t.c)) || repeats(neighbour(t.r,t.c-1))) choice=(choice+1)%pool.length;
    const [sheet,index]=pool[choice];
    const [l,top,r,bottom]=frames[sheet][index];
    const aspect=(r-l)/(bottom-top);
    const w=floors>3 ? 49 : floors===1 ? 46 : 52;
    const h=floors>3 ? 24+floors*8 :
      floors===1 ? (overlook?33:41) : 30+floors*10+(b.seed%5);
    return [sheet,index,Math.min(w,aspect*h*1.08),h];
  }
  function farmSprite(b) {
    if(b.worn) return farmArt[b.type==='ware'?'oldWare':'oldBarn'];
    if(b.type==='cottage') {
      if(b.r===7) return ['districts',6,47,43];
      if(b.r===0) return ['districts',4,51,54];
      if(b.r===3) return ['districts',8,48,42];
      if(b.id%2) return farmArt.pink;
    }
    if(b.type==='tienda' && shopOfLid(TOWN_LID)) return ['city',1,59,62];
    return farmArt[b.type];
  }
  function vapor(x,y,color) {
    for(let i=0;i<5;i++){
      const a=(i/5+.35*clock)%1;
      ctx.globalAlpha=(1-a)*.43;
      oval(ctx,x+Math.sin(a*7)*2+11*a,y-29*a,2+6*a,3+4*a,color);
    }
    ctx.globalAlpha=1;
  }
  // Tint a copy of the miniature when the player repaints the plaster. A
  // colour blend preserves the original lighting. Keep the roof and the
  // transparent silhouette intact and invalidate only the affected address.
  const painted=new WeakMap();
  function shopBuilding(shop,sheet,index,x,y,w,h) {
    const F=shop.plan||shop.fit, image=art[sheet];
    if(!image || !F.wall) return sprite(sheet,index,x,y,w,h);
    const C=extColors(listingOf(shop.lid),F);
    let record=painted.get(shop);
    if(!record || record.wall!==C.wall || record.image!==image || record.index!==index) {
      const [l,t,r,b]=frames[sheet][index], k=image.width/1254;
      const card=document.createElement('canvas');
      const W=card.width=Math.round((r-l)*k), H=card.height=Math.round((b-t)*k);
      const g=card.getContext('2d');
      const paint=()=>g.drawImage(image,l*k,t*k,(r-l)*k,(b-t)*k,0,0,W,H);
      paint();
      g.globalCompositeOperation='color';
      g.globalAlpha=.9;
      const wall=[0,H*.15,W*.5,H*.28,W,H*.13,W,H,0,H];
      fill(g,wall,C.wall);
      g.globalAlpha=.15; g.fillStyle=C.wall; g.fill();
      g.globalAlpha=1; g.globalCompositeOperation='destination-in'; paint();
      record={card,wall:C.wall,image,index}; painted.set(shop,record);
    }
    ctx.drawImage(record.card,x-w/2,y-h,w,h);
  }
  function awning(b,x,y,shop,width) {
    const F=shop.plan||shop.fit;
    const colors=extColors(listingOf(shop.lid),F);
    const w=Math.min(36,width*.36);
    const base=x-w-1, top=y-w*.33-15;
    // Project the canopy onto the shop's sunlit façade.
    ctx.save(); ctx.translate(base,top); ctx.transform(1,.33,0,1,0,0);
    if(F.trim){
      ctx.fillStyle=colors.trim;ctx.fillRect(0,1,w,13);
      ctx.fillStyle='#291c12';ctx.fillRect(1,1,w-2,11);
      for(let i=0;i<3;i++) {
        ctx.fillStyle=i===1?'#3b5543':'#f5bb61';
        ctx.fillRect(2+i*(w-3)/3,4,w/3-3,6);
        line(ctx,1+i*(w-3)/3,2,1+i*(w-3)/3,13,colors.trim,1.4);
      }
    }
    if(F.awn || F.facade==='restored'){
      const step=w/9;
      for(let k=0;k<9;k++){
        const a=k*step;
        const color=k%2?colors.awn2:colors.awn;
        fill(ctx,[a,0,a+step+.1,0,a+step-3.9,5,a-4,5],color);
        line(ctx,a-4,5.4,a+step-4,5.4,color,2);
        line(ctx,a-4,6.3,a+step-4,6.3,'#291c1669',1.2);
      }
    } else {
      ctx.fillStyle=colors.awn; ctx.fillRect(0,0,w,3.7);
      line(ctx,0,3.8,w,3.8,colors.awn2,.9);
      line(ctx,0,-.2,w,-.2,'#f2cb78',.9);
    }
    ctx.restore();
    oval(ctx,base-2,top+1,3.3,3.3,'#eac879');
    oval(ctx,base-2,top+1,2.5,2.5,colors.awn);
    if(!shop.built) {
      for(const d of [0,-w/2,-w]){
        line(ctx,x+d,y+d*.48,x+d,y+d*.48-31,'#e0b878',2);
      }
      line(ctx,x,y-27,x-w,y-14,'#b88251',1.5);
    } else if(shop.busy>0) {
      person(3,x-13,y+3,16);
      if(shop.busy>8) person(7,x+8,y+3,16);
    }
  }
  // Render labels in a last pass, after nearby trees, with their own hit targets.
  const labels=[], hits=[];
  function label(tile,x,y,text,theme='green',marker=null) {
    labels.push({tile,x:cam.x+x*cam.z,y:cam.y+y*cam.z,text,theme,marker});
  }
  function facade(b,t,ghost=false) {
    const downtown=!!b.kind;
    const center=iso(b.c+b.w/2,b.r+b.h/2);
    const x=center.x, y=center.y-(t.h||0)*ELEV;
    const [sheet,index,w,h] = downtown ? citySprite(b,t) : farmSprite(b);
    const foot=y+Math.min(14*(b.w+b.h)/2,w*.21);
    const top=foot-h;
    if(ghost){ sprite(sheet,index,x,foot,w,h); return; }
    const lid = b.type==='tienda' ? TOWN_LID : b.lid;
    const shop = lid && shopOfLid(lid);
    const keyBuilding=lid || b.acc || b.kind==='office' || b.kind==='cathedral' ||
      b.kind==='fort' || b.name || !downtown;
    shadow(x+w*.12,y+1,w*1.37,w*.59);
    if (!downtown && !b.built) {
      const pr=b.prog/BTYPES[b.type].days;
      sprite('town',8,x,foot,w,h*.84);
      if(pr>.4) {
        ctx.globalAlpha=(pr-.4)*1.4;
        sprite(sheet,index,x,foot,w,h);
        ctx.globalAlpha=1;
      }
      ctx.fillStyle='#13352c';ctx.fillRect(x-25,foot,50,6);
      ctx.fillStyle='#eac164';ctx.fillRect(x-24,foot+1,48*pr,4);
    } else if(shop) shopBuilding(shop,sheet,index,x,foot,w,h);
    else sprite(sheet,index,x,foot,w,h);
    if(keyBuilding) {
      const target=map[b.r][b.c];
      hits.push({tile:target,x:cam.x+(x-w*.42)*cam.z,y:cam.y+(top+h*.15)*cam.z,
        w:w*.84*cam.z,h:h*.85*cam.z});
    }
    if(shop) awning(b,x,foot,shop,w);
    if(b.kind==='fort') {
      const lx=x-w*.016, ly=top+h*.13;
      ctx.globalAlpha=.23+.18*Math.cos(clock*2);
      oval(ctx,lx,ly,13,9,'#ffe490');
      ctx.globalAlpha=1;
    }
    if(b.type==='factory') vapor(x-w*.31,top+6,'#efe6d4');
    if(b.type==='ferm' && b.built) {
      const hot=lots.find(l=>b.piles.includes(l.id) && l.stage==='fermenting');
      if(hot) vapor(x+w*.33,top+5,hot.temp>112?'#ff9a60':'#f7eee2');
      if(hot && workerOf('turner')) person(8,x-w*.25,foot-2,17);
    }
    if(b.type==='barn' && b.built && b.owned) {
      const leaf=lots.find(l=>l.loc===b.id && ['curing','cured'].includes(l.stage));
      if(leaf) {
        const tint=leafColor(leaf);
        for(let i=0;i<5;i++) oval(ctx,x-.22*w+i*3,foot-h*.35+i*.5,1.6,8,tint);
      }
      if(staff.tender) person(0,x-w*.24,foot-3,17);
    }
    if(b.type==='ware' && b.built && b.owned && workerOf('baler') && lots.some(l=>l.stage==='fermented')) person(1,x-w*.25,foot-1,18);
    if(b.type==='stand' && b.built && b.busy>0) {
      person(4,x-16,foot,16); person(7,x,foot+3,17);
    }
    if (!keyBuilding) return;
    const origin=map[b.r][b.c];
    const inspected=view.hover===origin;
    if(lid) {
      const L=listingOf(lid);
      const line=shop ? view.brand?.name||'Tabacos' : (L.lease?fmt(L.lease)+'/mo':fmt(L.buy));
      const counted=view.city.dd[lid]?.count;
      label(origin,x,top,line,shop?'green':'gold',shop?'shop':counted?'check':'sale');
    } else if (b.forSale && cam.z>.58) label(origin,x,top,'For sale','gold','sale');
    else if (view.tool==='inspect'){
      if(b.type==='shack' && cam.z>.5) label(origin,x,top,'Your farm');
      if(b.type==='house') label(origin,x,top,'Don Aurelio','cream','talk');
      if(b.type==='chouse' && cam.z>.55) label(origin,x,top,'Don Celestino','cream');
      if(b.kind==='office') label(origin,x,top,'Doña Victoria','cream','talk');
      if(b.type==='factory' && cam.z>.75) label(origin,x,top,'Tabacalera','green');
      if(b.type==='church' && cam.z>.53) label(origin,x,top,'San Rafael','cream');
      if(b.acc && view.city.accounts.some(a=>a.k===b.acc && a.status==='buying')) label(origin,x,top,b.name,'green','shop');
      else if(b.name && b.kind!=='office' && (inspected || cam.z>1.8)) label(origin,x,top,b.name,'cream');
      if(b.owned && b.built && (b.type==='galera'||b.type==='stand') && cam.z>.84)
        label(origin,x,top,b.type==='stand'?'Stand':'Workshop');
    }
  }

  function drawObject(t) {
    const x=(t.c-t.r)*32, y=groundY(t);
    if(t.owned) plotFence(t,x,y,false);
    if(t.b || t.cb){
      const b = t.cb ? cityB[t.cb-1] : buildings.find(b=>b.id===t.b);
      if(t.c===b.c+b.w-1 && t.r===b.r+b.h-1) facade(b,t);
      if(t.owned) plotFence(t,x,y,true);
      return;
    }
    if(t.t==='water') waterLife(t,x,y);
    else if(t.work && t.work!=='plowed') crop(t,x,y);
    else if(t.t==='road' || t.t==='bridge') traffic(t,x,y);
    else if(t.town || (t.city && t.t!=='park')) townLife(t,x,y);
    else if(!t.work) plants(t,x,y);
    if(t.pick>0) person(t.work==='seeded'?8:0,x+6,y+9,18);
    if(t.owned) plotFence(t,x,y,true);
    if(t.r===NR_FARM-1 && t.c===4) label(t,x,y-18,'Puerto Celeste',view.city.unlocked?'green':'cream');
  }

  // At island scale, replace crowded property names with a handful of
  // destinations. Their callouts are clickable and retain tile-sized pins.
  const waypoints=[];
  function regions(){
    const {width,height,dpr,hover}=view;
    const small=width<700 || height<460;
    const places=[
      ['Your farm',12,13,'farm'],['San Rafael',2,4,'town'],
      ...(view.city.unlocked?[['Puerto Celeste',27,78,'city']]:[]),
      ['Eastern hills',48,11],['Herrera fields',10,38],
      ['Lowlands',45,52],['Don Celestino',43,20]
    ];
    ctx.save();
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.font=`620 ${small?11:15}px Fraunces, Georgia, serif`;
    const h=small?23:31, gap=small?12:20;
    const pins=places.map(([name,c,r,place])=>{
      const tile=T(r,c), p=iso(c+.5,r+.5);
      const pinX=Math.round(cam.x+cam.z*p.x), pinY=Math.round(cam.y+cam.z*groundY(tile));
      return {tile,name,place,pinX,pinY};
    }).filter(p=>p.pinX>=0 && p.pinX<width && p.pinY>=0 && p.pinY<height);
    for(const p of pins){
      const {tile,name,pinX,pinY}=p, w=Math.ceil(ctx.measureText(name).width)+(small?18:28);
      const candidates=[[0,-gap-h],[0,gap],[-w/2-gap,-h/2],[w/2+gap,-h/2],
        [0,-2*h-2*gap],[0,h+2*gap],[-w-gap,-h-gap],[w+gap,-h-gap],
        [-w-gap,gap],[w+gap,gap],[-w/2-gap,-2*h-gap],[w/2+gap,-2*h-gap]];
      for(const [dx,dy] of candidates){
        const x=Math.max(8,Math.min(width-w-8,pinX-w/2+dx)), y=pinY+dy;
        if(y<0 || y+h>height ||
            waypoints.some(b=>x<b.x+b.w+4 && b.x<x+w+4 && y<b.y+h+4 && b.y<y+h+4) ||
            pins.some(b=>b.pinX>x-6 && b.pinX<x+w+6 && b.pinY>y-6 && b.pinY<y+h+6)) continue;
        const toX=Math.max(x+6,Math.min(x+w-6,pinX)), toY=Math.max(y,Math.min(y+h,pinY));
        line(ctx,pinX,pinY,toX,toY,'#192e26',3.6);
        line(ctx,pinX,pinY,toX,toY,'#ffd887',1.5);
        waypoints.push({...p,x,y,w,h});
        break;
      }
    }
    for (const dest of waypoints){
      const {x,y,w,pinX,pinY,tile,name}=dest, paper=tile===hover || name==='Your farm';
      const accent=paper?'#ffe4a1':'#173d35', ink=paper?'#243124':'#fff1c8';
      oval(ctx,pinX,pinY,5,5,'#193329');
      oval(ctx,pinX,pinY,3,3,'#ffd16e');
      ctx.beginPath(); ctx.roundRect(x,y,w,h,6);
      ctx.lineWidth=4;ctx.strokeStyle='#14241ee0';ctx.stroke();
      ctx.fillStyle=accent;ctx.fill();
      ctx.lineWidth=1.25;ctx.strokeStyle='#f8c978';ctx.stroke();
      ctx.fillStyle=ink; ctx.fillText(name,x+w/2,y+h/2+.8);
      hits.push(dest);
    }
    ctx.restore();
  }
  function waypoint(x,y){
    if(!currentCamera()) return null;
    return waypoints.find(p=>(x>=p.x && y>=p.y && x<=p.x+p.w && y<=p.y+p.h) ||
      Math.hypot(x-p.pinX,y-p.pinY)<8);
  }

  function markers() {
    const placed=[];
    ctx.save();
    ctx.setTransform(view.dpr,0,0,view.dpr,0,0);
    ctx.font='750 12px "DM Sans", sans-serif';
    ctx.textAlign='center'; ctx.textBaseline='middle';
    // At overview scale use compact pins, and expand the one under the pointer.
    labels.sort((a,b)=>Number(b.tile===view.hover)-Number(a.tile===view.hover));
    for(const p of labels) {
      const {tile,text,theme,marker}=p;
      const hover=view.hover===tile;
      const dark=theme==='green', sale=theme==='gold';
      const color=hover?'#fff9ce':dark?'#123d33':sale?'#fbd17d':'#fff3d2';
      const ink=dark && !hover?'#ffedba':'#28372c';
      const x=Math.round(p.x), w=Math.ceil(ctx.measureText(text).width)+20+(marker?16:0);
      let y=Math.round(p.y)-31;
      if(x+w/2<0 || x-w/2>view.width || y+28<0 || y>view.height) continue;
      const overlaps=()=>placed.some(b=>Math.abs(b.x-x)<(b.w+w)/2+3 && Math.abs(b.y-y)<28);
      const pin=cam.z<.58 && !hover;
      if(!pin && overlaps() && cam.z>.75) y-=28;
      if(pin || overlaps()){
        const r=Math.max(4,Math.min(8,cam.z*12)), py=p.y-7;
        oval(ctx,x,py,r+1.5,r+1.5,'#13322b');
        oval(ctx,x,py,r,r,color);
        oval(ctx,x,py,r*.46,r*.46,dark?'#f0bd61':'#76482d');
        hits.push({tile,x:x-r-2,y:py-r-2,w:r*2+4,h:r*2+4});
        continue;
      }
      placed.push({x,y,w});
      hits.push({tile,x:x-w/2,y,w,h:31});
      if(y<p.y-32) line(ctx,x,y+24,x,p.y-2,'#20362e',1.5);
      ctx.beginPath();ctx.roundRect(x-w/2,y,w,24,6);
      ctx.fillStyle='#09231c88'; ctx.fill();
      ctx.lineWidth=3;ctx.strokeStyle='#123027b3';ctx.stroke();
      ctx.fillStyle=color;ctx.fill();
      ctx.lineWidth=1.2;ctx.strokeStyle=dark?'#e0b568':'#8d6031';ctx.stroke();
      fill(ctx,[x-5,y+23,x+5,y+23,x,y+29], color);
      if(marker){
        const u=x-w/2+14,v=y+12;
        if(marker==='talk'){
          oval(ctx,u,v-1,6.7,5.1,ink);
          fill(ctx,[u-4,v,u-4,v+7,u+3,v],ink);
          for(const i of [-3,0,3]) oval(ctx,u+i,v-1,.82,.82,color);
        } else if(marker==='check'){
          oval(ctx,u,v,7,7,'#306349');
          line(ctx,u-3,v,u-1,v+2,'white',1.6);line(ctx,u-1,v+2,u+4,v-3,'white',1.6);
        } else {
          fill(ctx,[u-7,v-1,u,v-7,u+7,v-1,u+5,v-1,u+5,v+5,u-5,v+5,u-5,v-1],ink);
          ctx.fillStyle=color;ctx.fillRect(u-1.6,v,3.2,5);
        }
      }
      ctx.fillStyle=ink; ctx.fillText(text,x+(marker?8:0),y+12.5);
    }
    ctx.restore();
  }

  // The weather runs on the visual clock, independently of the simulated
  // forecast. Three planes of rain give the downpour some depth. Reusing
  // seeded positions keeps a reduced-motion view completely still.
  const rainRandom = mulberry32(733);
  const rain = Array.from({length:820},()=>({
    x:rainRandom(), y:rainRandom(), speed:.75+rainRandom()*.5, phase:rainRandom()
  }));
  let cloud=0;
  function weather(w,h) {
    const storm=view.wx==='Storm', wet=storm || view.wx==='Rain';
    const target=storm ? 1 : wet ? .63 : view.wx==='Cloudy' ? .31 : 0;
    cloud += (target-cloud)*(reducedMotion.matches ? 1 : Math.min(1,view.dt*2.4));
    if(cloud<.005) return;
    const shade=ctx.createLinearGradient(0,0,w*.23,h);
    shade.addColorStop(0,'#001636b8');
    shade.addColorStop(.55,'#112e5480');
    shade.addColorStop(1,'#173a4855');
    ctx.globalAlpha=cloud;
    ctx.fillStyle=shade; ctx.fillRect(0,0,w,h);
    if(!wet) return;

    const gust=storm ? .41+.11*Math.cos(clock*.97) : .17;
    const count=Math.min(Math.floor(rain.length/3),Math.ceil((w+200)*h/(storm ? 6500 : 11200)));
    for(let p=0;p<3;p++){
      ctx.beginPath();
      for(let i=0;i<count;i++){
        const drop=rain[i*3+p];
        const speed=(storm ? 630 : 460)*drop.speed*(1+p*.35);
        const x=((drop.x*(w+80)+clock*speed*(storm?.41:.17))%(w+80))-40;
        const y=((drop.y*(h+50)+clock*speed)%(h+50))-20;
        const length=(storm ? 13 : 9)*drop.speed*(1+p*.53);
        ctx.moveTo(x,y); ctx.lineTo(x+gust*length,y+length);
      }
      ctx.globalAlpha=.21-p*.033;
      ctx.lineWidth=.8+p*.39;
      ctx.strokeStyle='#dcf5ff'; ctx.stroke();
    }
    // Small surface ripples break up the streaks. Avoid the bright flashing
    // screen of a lightning effect so the terrain remains easy to read.
    ctx.lineWidth=1;
    for(let i=0;i<count;i++){
      const drop=rain[i*2];
      const phase=(clock*.83+drop.phase)%1;
      if(phase>.25) continue;
      const x=drop.x*w, y=drop.y*h;
      ctx.beginPath();
      ctx.ellipse(x,y,1+phase*22,.7+phase*7,0,0,Math.PI*2);
      ctx.globalAlpha=(.25-phase)*1.2;
      ctx.stroke();
    }
  }

  function atmosphere(){
    const {width:w,height:h,dpr}=view;
    ctx.save(); ctx.setTransform(dpr,0,0,dpr,0,0);
    // Gentle moving shade and a cool falloff toward the edge of the island.
    const gradient=ctx.createRadialGradient(.46*w,.46*h,h*.14,.47*w,.46*h,Math.hypot(w,h)*.58);
    gradient.addColorStop(0,'#ffdf7b09');
    gradient.addColorStop(.58,'#06282302');
    gradient.addColorStop(1,'#00213650');
    ctx.fillStyle=gradient;ctx.fillRect(0,0,w,h);
    ctx.globalAlpha=.42;
    for(let i=0;i<3;i++){
      const x=((clock*14+i*643)%(w+850))-425, y=h*(.2+i*.31)+Math.sin(i*7+clock*.07)*120;
      ctx.drawImage(shade,x-370,y-220,740,440);
    }
    weather(w,h);
    ctx.restore();
  }

  function drawLandscape(groundOverlays) {
    const {dpr,width,height}=view, z=cam.z;
    ctx.setTransform(dpr*z,0,0,dpr*z,cam.x*dpr,cam.y*dpr);
    drawTerrain();
    hits.length=0;
    labels.length=0;
    drawnCamera={...cam};
    for(let i=0;i<5;i++) {
      const p=iso(i*15+2,map.length+4+(i%3)*2);
      vessel(3,p.x,p.y,58+(i%3)*17);
      const q=iso(-4,9+i*17);
      vessel(i%2?5:3,q.x,q.y,50+(i%2)*5);
    }
    for(const site of shore){
      const x=cam.x+site.x*z, y=cam.y+site.y*z, pad=site.w*z;
      if(x>-pad && x<width+pad && y>-pad && y<height+pad*1.5) coastDetail(site);
    }
    groundOverlays();
    const left=-cam.x/z-148, right=(width-cam.x)/z+148;
    const near=Math.max(0, Math.floor((-cam.y/z-64)/16));
    const far=Math.min(size+NC-1,Math.ceil(((height-cam.y)/z+212)/16));
    for(let d=near;d<far;d++){
      for(let r=Math.max(0,d-NC+1);r<=Math.min(size-1,d);r++){
        const c=d-r, x=(c-r)*32;
        if(x<left || x>right) continue;
        drawObject(map[r][c]);
      }
    }
  }

  function draw(options,groundOverlays,selection) {
    view=options;
    clock=reducedMotion.matches ? 1 : options.time;
    waypoints.length=0;

    // The chart can cover over 6,000 parcels. Reuse its unlabelled painting
    // between changes, keeping the weather, hover and clickable pins live.
    // A new day, camera, view size or asset load forces a fresh painting.
    const {canvas}=ctx;
    const overview=options.tool==='inspect' && cam.z<.55;
    const cacheable=overview && canvas.width*canvas.height<=8500000;
    const same=cacheable && chart && currentCamera() && size===map.length &&
      chart.image.width===canvas.width && chart.image.height===canvas.height &&
      chart.day===options.day && chart.motion===reducedMotion.matches;
    if(same && options.time-chart.time<.32){
      ctx.resetTransform();
      ctx.drawImage(chart.image,0,0);
      hits.length=chart.hitCount;
    }else{
      drawLandscape(groundOverlays);
      if(cacheable){
        const image=chart?.image || document.createElement('canvas');
        if(image.width!==canvas.width) image.width=canvas.width;
        if(image.height!==canvas.height) image.height=canvas.height;
        image.getContext('2d').drawImage(canvas,0,0);
        chart={image,hitCount:hits.length,time:options.time,day:options.day,motion:reducedMotion.matches};
      }else chart=null;
    }
    atmosphere();
    selection();
    if(overview) regions();
    else if(!options.selecting && (options.tool==='inspect'||options.tool==='buy')) markers();
  }

  let drawnCamera=null;
  const currentCamera=()=>world===map[0] && drawnCamera?.z===cam.z && drawnCamera.x===cam.x && drawnCamera.y===cam.y;
  function pick(x,y) {
    if(!currentCamera()) return null;
    for (let i=hits.length-1;i>=0;i--){
      const h=hits[i];
      if(x>=h.x && x<h.x+h.w && y>=h.y && y<h.y+h.h) return h.tile;
    }
    return null;
  }
  function ghost(t,type) {
    ctx.save(); ctx.globalAlpha=.63;
    facade({c:t.c,r:t.r,type,...BTYPES[type]},t,true);
    ctx.restore();
  }
  return {draw, pick, ghost, waypoint};
}
