// Original schematic drawing excerpts. Geometry is in drawing units, dimensions in mm.
const Draw = (() => {
  const path = (d, c='') => `<path class="${c}" d="${d}"/>`;
  const line = (x,y,a,b,c='') => path(`M${x} ${y}L${a} ${b}`,c);
  const circle = (x,y,r,c='') => `<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`;
  const rect = (x,y,w,h,c='') => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
  const text = (x,y,s,c='') => `<text class="${c}" x="${x}" y="${y}">${s}</text>`;
  const group = (s,c='',t='') => `<g class="${c}" transform="${t}">${s}</g>`;
  const at = (s,x,y,c='',angle=0) => group(s,c,`translate(${x} ${y}) rotate(${angle})`);
  const arrow = (x,y,a,b,c='dim thin',both=false) => {
    const angle = Math.atan2(b-y,a-x)*180/Math.PI;
    const head = path('M0 0l-13 -3.3v6.6Z','solid');
    return group(line(x,y,a,b)+at(head,a,b,'',angle)+(both?at(head,x,y,'',angle+180):''),c);
  };
  const basic = (x,y,s,lit=false) => {
    const w = String(s).length*11+16;
    return group(rect(x-w/2,y-14,w,28,'box')+text(x,y,s),lit?'hi':'dim');
  };
  const dimX = (a,b,y,from,s,lit=false,box=true) => {
    const dr = Math.sign(y-from);
    return group(line(a,from+dr*6,a,y+dr*8)+line(b,from+dr*6,b,y+dr*8),'dim thin')+
      arrow(a,y,b,y,lit?'hi thin':'dim thin',true)+
      (box?basic((a+b)/2,y-20,s,lit):text((a+b)/2,y-15,s,lit?'hi':'dim'));
  };
  const dimY = (a,b,x,from,s,offset=26) => {
    const dr = Math.sign(x-from);
    return group(line(from+dr*6,a,x+dr*8,a)+line(from+dr*6,b,x+dr*8,b),'dim thin')+
      arrow(x,a,x,b,'dim thin',true)+basic(x+dr*offset,(a+b)/2,s);
  };
  function datum(x,y,name,angle=0,lit=false){
    return at(path('M-10 0H10L0 14Z','solid')+line(0,10,0,31,'thin')+
      rect(-15,31,30,30,'box')+at(text(0,0,name),0,46,'',-angle),x,y,lit?'hi':'',angle);
  }
  const marks = {
    position: circle(0,0,8)+path('M-12 0H12M0 -12V12'),
    flatness:path('M-12 7H5L12 -7H-5Z'), straightness:line(-11,0,11,0),
    circularity:circle(0,0,9), cylindricity:circle(0,0,8)+path('M-13 10L-2 -10M2 10L13 -10'),
    perpendicularity:path('M-10 9H10M0 -10V9'), parallelism:path('M-10 10L2 -10M-2 10L10 -10'),
    angularity:path('M10 8H-10L4 -9'),
    surface:path('M-11 6A11 11 0 0 1 11 6Z'), line:path('M-11 6A11 11 0 0 1 11 6'),
    runout:path('M-8 10L7 -9')+path('M8 -10L-1 -4L4 0Z','solid'),
    total:path('M-11 8H-2L10 -8M-11 8L1 -8')+path('M2 -10L-6 -4L-1 0ZM11 -10L3 -4L8 0Z','solid'),
    diameter:circle(0,0,8)+path('M-8 11L8 -11')
  };
  function cell(value){
    const parts = value.split(' ');
    const width = p => p.startsWith('@') ? 26 : p.length*10.7;
    const w = Math.max(35,parts.reduce((a,p)=>a+width(p)+3,11));
    let x = parts.length===1 ? (w-width(parts[0]))/2 : 7, body = '';
    for(const p of parts){
      const cx = x+width(p)/2;
      body += p.startsWith('@') ? circle(cx,18,11,'thin')+text(cx,18,p.slice(1)):text(cx,18,p);
      x += width(p)+3;
    }
    return {w,body};
  }
  function frame(x,y,sym,values,lit=false,lower=null,composite=true){
    const h = lower && composite ? 72:36;
    const rows = lower ? [values,lower]:[values];
    let result = rect(0,0,38,h,'box')+at(marks[sym],19,h/2);
    if(lower && !composite) result+=rect(0,36,38,36,'box')+at(marks[sym],19,54);
    const data = rows.map(row=>row.split('|').map(cell));
    data.forEach((row,i)=>{
      let left = 38;
      row.forEach(({body},j)=>{
        const w = Math.max(...data.map(r=>r[j]?.w||0));
        result += at(rect(0,0,w,36,'box')+body,left,i*36);
        left+=w;
      });
    });
    return at(result,x,y,lit?'hi':'');
  }
  const cross=(x,y,r)=>line(x-r,y,x+r,y,'center')+line(x,y-r,x,y+r,'center');
  const bore=(x,y,r)=>circle(x,y,r,'hole')+cross(x,y,r+13);
  const note=(s,y=393,x=300,c='dim')=>text(x,y,s,c+' note');
  const fig=(title,view,alt,body)=>({title,view,alt,body});
  const reg=path('M23 23h15m-7.5 -7.5v15M562 23h15m-7.5 -7.5v15M23 427h15m-7.5 -7.5v15M562 427h15m-7.5 -7.5v15','reg');
  const describe = s => s.replaceAll('@M','circled M').replaceAll('@L','circled L');
  const svg = f=>`<svg class="art" viewBox="0 0 600 450" role="img" xmlns="http://www.w3.org/2000/svg"><title>${describe(f.alt)}</title>${reg}${f.body}</svg>`;
  function plate(lit='pitch',left=20,pitch=60,refs='ABC'){
    const ref = lit==='ref';
    return fig('Mounting plate','Top view',
      `Four Ø10 ±0.1 through holes. Position Ø0.20 relative to ${refs.split('').join(', ')}. First column at boxed ${left} from C. `+
      (ref?`Reference pitch (${pitch}), second column at boxed ${left+pitch} from C.`:`Boxed pitch ${pitch}.`)+' Rows at 14 and 42 from B. A is the rear face.',
      path('M132 112H468L492 136V304L468 328H132L108 304V136Z','face')+
      circle(300,220,65,'hole')+circle(300,220,49)+cross(300,220,83)+
      [185,415].map(x=>bore(x,166,20)+bore(x,274,20)+line(x,96,x,301,'center')).join('')+
      line(155,166,450,166,'center')+line(155,274,450,274,'center')+
      dimX(108,185,80,112,left)+dimX(185,415,80,112,ref?'('+pitch+')':pitch,lit==='pitch'||ref,!ref)+
      (ref?dimX(108,415,39,80,left+pitch):'')+
      dimY(166,328,548,492,'42',24)+dimY(274,328,502,492,'14',23)+
      line(442,166,486,166,'dim thin')+line(442,274,486,274,'dim thin')+
      datum(108,220,'C',90,lit==='order')+datum(185,328,'B',0,lit==='order')+
      arrow(343,383,404,291,'thin')+line(343,383,553,383,'thin')+
      text(455,369,'4X Ø10 ±0.1 THRU')+frame(343,383,'position','Ø0.20|'+refs.split('').join('|'),lit==='pos'||lit==='order')+
      note('A = REAR FACE',410,170));
  }
  function sizes(pinMin='11.94',pinMax='11.98',holeMin='12.00',holeMax='12.08'){
    return fig('Dowel fit','Detail views',`Pin Ø${pinMin} to ${pinMax}. Hole Ø${holeMin} to ${holeMax}.`,
      circle(156,207,75,'face')+cross(156,207,100)+
      rect(330,96,208,222,'face')+bore(434,207,76)+
      note('PIN',58,156)+note('BORE',58,434)+
      arrow(76,338,123,274,'thin')+line(76,338,224,338,'thin')+
      arrow(354,338,399,274,'thin')+line(354,338,510,338,'thin')+
      text(154,360,`Ø${pinMin} – ${pinMax}`,'hi')+text(432,360,`Ø${holeMin} – ${holeMax}`,'hi'));
  }
  function beam(type,tol,top='A',bottom='B',info=''){
    const wavy=type==='flatness'||type==='straightness';
    const edge = wavy?'M95 165Q155 149 230 165T376 165T505 165':'M95 165H505';
    return fig('Ground spacer','Side view',type+' '+tol+' on top face. '+(top?'Base is datum A. ':'')+info,
      path(edge+'V304H95Z','face')+path(edge,'hi')+
      arrow(337,85,270,wavy?171:165,'thin')+line(337,85,353,85,'thin')+frame(353,67,type,tol+(top?'|A':''))+
      (top?datum(229,304,'A'):'')+(bottom?datum(95,238,'B',90):'')+note(info||'SURFACE DETAIL',400));
  }
  function pin(tol){
    const legend='Ø20 ±0.1',type='perpendicularity';
    return fig('Locating boss','Front view',legend+'. '+type+' '+tol+' relative to A.',
      path('M79 328V249H232V126H368V249H521V328Z','face')+
      line(232,249,368,249)+line(300,98,300,282,'center')+datum(158,328,'A')+
      dimX(232,368,78,126,legend,false,false)+line(368,78,396,78,'thin')+frame(396,60,type,tol+'|A',true));
  }
  function bowed(axis=false,local='10.04',env='10.12',tol='0.08'){
    return fig('Guide pin','Side view','Pin Ø10.00 to 10.10. '+(axis?`Straightness Ø${tol} at MMC on the size dimension.`:`All local diameters ${local}. Smallest full-length circumscribed cylinder Ø${env}.`),
      path('M123 182Q297 118 456 182V273Q297 209 123 273Z','face')+
      path('M97 227Q297 158 482 227','center')+path('M95 150H478M95 273H478','hidden')+
      text(376,78,'Ø10.00 – 10.10')+line(301,94,451,94,'thin')+arrow(301,94,240,153,'thin')+
      (axis?frame(301,94,'straightness','Ø'+tol+' @M',true):
        note('LOCAL Ø'+local,336)+note('ENCLOSING CYLINDER Ø'+env,365,300,'hi'))+note('BOW EXAGGERATED',408));
  }
  function taper(end='20.12',tol='0.04'){
    return fig('Valve stem','Side view',`Conical taper. Left section Ø20.00, right Ø${end}. Each normal section is circular. Cylindricity ${tol}.`,
      path('M130 157L470 126V290L130 259Z','face')+line(90,208,510,208,'center')+
      arrow(322,69,279,143,'thin')+line(322,69,338,69,'thin')+frame(338,51,'cylindricity',tol,true)+
      arrow(94,157,94,259,'dim thin',true)+arrow(506,126,506,290,'dim thin',true)+
      path('M124 157H86M124 259H86M476 126H514M476 290H514','dim thin')+
      text(93,285,'Ø20.00')+text(506,316,'Ø'+end)+note('PERFECTLY ROUND SECTIONS',395));
  }
  function wedge(){
    return fig('Guide wedge','Side view','Slope is at a basic angle of 30 degrees to A. Angularity 0.10 relative to A.',
      path('M110 313V275L448 80H490V313Z','face')+line(110,275,448,80,'hi')+
      line(110,275,424,275,'center')+path('M254 275A144 144 0 0 0 234.7 203','thin dim')+
      basic(294,228,'30°')+datum(275,313,'A')+arrow(156,96,227,207,'thin')+
      frame(68,60,'angularity','0.10|A')+note('INCLINED FACE',408));
  }
  function fixture(targets=false){
    const base = path('M65 205L263 91L535 217L337 331Z','face')+
      path('M65 205V258L337 384V331Z M337 384L535 270V217L337 331Z','face');
    const spots = [[137,211],[264,138],[348,291]];
    const contacts = spots.map(([x,y],i)=>{
      if(!targets) return circle(x,y,6,'hi solid');
      const a=[79,204,440][i],b=[83,60,337][i];
      return group(at(path('M-7 -7L7 7M-7 7L7 -7'),x,y)+line(x,y,a,b,'thin')+
        circle(a,b,26,'box')+line(a-26,b,a+26,b,'thin')+text(a,b+11,'A'+(i+1)),'hi');
    }).join('');
    return fig('Fixture layout','Isometric',targets?'Three point targets A1, A2, A3 on a cast pad.':
      'Setup sketch with primary A on the XY plane, secondary B parallel to XZ, tertiary C parallel to YZ.',
      base+contacts+(targets?'':circle(128,260,6,'hi solid')+circle(294,337,6,'hi solid')+
        circle(440,299,6,'hi solid')+text(261,219,'A')+text(209,296,'B')+text(474,280,'C')+
        arrow(459,108,459,40)+arrow(459,108,525,139)+arrow(459,108,523,71)+
        text(459,25,'Z')+text(541,143,'X')+text(539,63,'Y'))+
      note(targets?'POINT TARGETS ON CAST FACE':'SIMULATOR CONTACTS',411));
  }
  function pilot(slot=false,mode='',boreSize='20.08',pinSize='20.00'){
    const size=mode==='shift';
    return fig('Pilot flange','Top view','Primary seating face A. Central bore B'+
      (size?` is a perfect Ø${boreSize} on a fixed Ø${pinSize} simulator.`:' is perpendicular to A.')+
      (slot?' Tertiary radial slot C extends along X.':'')+(mode==='rmb'?' B is referenced without a modifier.':''),
      (slot?path('M420 235A156 156 0 1 1 420 199','face'):circle(265,217,156,'face'))+bore(265,217,70)+
      [0,90,180,270].map(angle=>!angle&&slot?'':at(bore(119,0,14),265,217,'',angle)).join('')+
      line(83,217,470,217,'center')+line(265,37,265,398,'center')+
      (slot?path('M420 199H374A18 18 0 0 0 374 235H420','hi')+
        text(476,220,'C','hi')+note('X →',267,484):'')+
      text(238,184,'B','hi')+note('A = REAR FACE',417,195)+
      (size?note('BORE Ø'+boreSize,79,463,'hi')+note('PIN Ø'+pinSize,105,462)+
        frame(389,332,'position','Ø0.20|A|B @M')+text(485,316,'4X Ø5 ±0.1')+arrow(389,332,385,231,'thin'):'')+
      (mode==='rmb'?arrow(388,65,277,94,'thin')+text(476,48,'4X Ø5 ±0.1')+frame(388,65,'position','Ø0.25|A|B'):''));
  }
  function offset(dx,dy,tol,size=''){
    const shift=dy==='0.00';
    const x=shift?340:320, y=shift?241:dx==='+0.03'?165:182;
    const refs=shift?'|A|B @M|C':'|A|B|C';
    return fig('Bore location','Deviation plot','Position '+tol+' relative to A, B'+(shift?' at MMB':'')+', C. Center deviations ΔX '+dx+', ΔY '+dy+'. '+size,
      frame(154,31,'position',tol+refs)+
      circle(261,241,97,'hidden')+circle(x,y,90,'face')+
      cross(261,241,151)+group(at(path('M-10 0H10M0 -10V10')+circle(0,0,4,'solid'),x,y)+
      line(261,241,x,y,'thin')+(shift?'':path('M261 241H320V'+y,'thin')),'hi')+
      arrow(134,327,255,246)+note('BASIC',347,115)+arrow(466,142,x+8,y-3,'hi thin')+
      note('MEASURED',122,484,'hi')+note('ΔX '+dx,274,487,'hi')+note('ΔY '+dy,302,487,'hi')+
      note(size||'OFFSETS EXAGGERATED',411));
  }
  function tilt(top='0.10',bottom='0.02'){
    return fig('Through bore','Axis section',`Position Ø0.16 RFS to A, B, C. X deviations at top +${top}, bottom −${bottom}. Y zero.`,
      frame(188,35,'position','Ø0.16|A|B|C')+rect(82,134,436,191,'face')+
      path('M239 134L171 325M435 134L367 325','hidden')+line(280,95,280,366,'center')+
      line(349,101,258,356,'hi')+circle(337,134,5,'hi solid')+circle(269,325,5,'hi solid')+
      note('X +'+top,111,417,'hi')+note('X −'+bottom,350,180,'hi')+datum(446,325,'A')+note('Y = 0 THROUGHOUT',408));
  }
  function pair(mode,info,lower='0.10',lowerRefs='A'){
    const composite = mode==='composite'||mode==='single';
    const shift = mode==='shift';
    return fig('Two-hole pattern','Top view',composite?
      'Two Ø10 holes. '+(mode==='single'?'Two separate position frames':'Composite position')+
      `, upper Ø0.60 to A B C and lower Ø${lower} to ${lowerRefs.replaceAll('|',', ')}. Basic pitch 60.`:
      'Two bores on a basic 60 pitch. '+info,
      path('M102 146H498L515 163V287L498 304H102L85 287V163Z','face')+bore(166,225,43)+bore(434,225,43)+
      dimX(166,434,93,146,'60')+line(166,104,166,170,'center')+line(434,104,434,170,'center')+
      line(95,225,505,225,'center')+
      (composite?datum(85,225,'C',90)+datum(176,304,'B')+arrow(325,351,409,260,'thin')+
        text(411,337,'2X Ø10 ±0.1')+frame(325,351,'position','Ø0.60|A|B|C',true,'Ø'+lower+'|'+lowerRefs,mode==='composite')+
        note('A = REAR FACE',403,155):
        at(arrow(0,0,37,0,'hi'),166,225)+at(arrow(0,0,shift?-37:37,0,'hi'),434,225)+
        note(info,362,300,'hi')+note('DEVIATIONS ALONG X',395)));
  }
  function hole(tol,limit,actual,external=false){
    return fig(external?'Press stud':'Clearance bore',external?'Side view':'Top view',
      (external?'Pin ':'Hole ')+limit+'. Position '+tol+' to A, B, C. '+actual,
      (external?path('M84 312V259H195V130H327V259H516V312Z','face')+line(195,259,327,259)+
        line(261,96,261,287,'center')+datum(158,312,'A')+datum(84,282,'B',90)+
        dimX(195,327,75,130,limit,false,false)+line(327,75,342,75,'thin')+
        frame(342,57,'position',tol+'|A|B|C',true)+note('C = END FACE',346,400):
        rect(101,148,396,171,'face')+bore(282,234,58)+
        datum(101,238,'C',90)+datum(174,319,'B')+arrow(330,69,303,180,'thin')+
        text(436,51,limit)+frame(330,69,'position',tol+'|A|B|C',true)+note('A = REAR FACE',347,395))+
      note(actual,407,300,'hi'));
  }
  function profile(mode,width=mode==='unequal'?'0.60':'0.40',outside='0.10'){
    const unequal = mode==='unequal';
    const values = unequal?width+' @U '+outside:width;
    // Offset the section along unit normals, including on the sloping flanks.
    function curve(offset){
      const points=[];
      for(let x=85;x<=515;x+=2){
        const t=Math.min(1,Math.max(-1,(x-300)/166))*Math.PI;
        const slope=55*Math.PI/166*Math.sin(t);
        const d=offset/Math.hypot(1,slope);
        points.push((x-slope*d).toFixed(2)+' '+(213-55*Math.cos(t)+d).toFixed(2));
      }
      return 'M'+points.join('L');
    }
    const trace=curve(0);
    const top = unequal?-42*outside/width:-21, low=42+top;
    return fig('Cam surface','Profile section','External surface with material below. '+(mode==='line'?'Line profile':'Surface profile')+
      ' '+(unequal?width+', circled U '+outside:width)+' relative to A, B, C. Dashed lines indicate limits.',
      path(trace+'V345H85Z','face')+path(curve(top),'hidden')+path(curve(low),'hidden')+
      path(trace,'hi')+datum(182,345,'A')+arrow(190,88,259,174,'thin')+
      frame(104,52,mode==='line'?'line':'surface',values+'|A|B|C')+note('MATERIAL',316)+
      note('TRUE PROFILE',120,446,'hi')+arrow(406,126,351,182,'hi thin')+note('ZONE EXAGGERATED',399,411));
  }
  function runout(mode,info){
    const face = mode==='face';
    return fig('Bearing journal','Indicator setup','Stepped shaft rotating around datum axis A. '+
      (face?'Axial indicator on shoulder. ':'Radial indicator. ')+info,
      path('M75 207H171V169H437V207H514V292H437V330H171V292H75Z','face')+
      path('M171 207V292M437 207V292')+line(44,250,562,250,'center')+
      path('M96 187C52 141 40 302 94 311','dim thin')+arrow(85,309,100,310)+
      (face?line(447,187,500,187,'hi')+circle(442,187,5,'hi')+circle(519,187,20)+arrow(519,187,526,171,'hi thin'):
       circle(275,94,36)+circle(275,94,3,'solid')+arrow(275,94,293,71,'hi thin')+
       path('M270 130V157H280V130')+circle(275,163,6,'hi'))+
      (face?arrow(489,95,438,173,'thin'):arrow(393,95,355,169,'thin'))+
      frame(face?367:393,59,mode==='total'?'total':'runout','0.05|A')+
      note('A = AXIS OF LEFT JOURNAL',366)+note(info,402,300,'hi'));
  }
  function projection(height=18){
    return fig('Threaded insert','Assembly section',`Position Ø0.20 at MMC, projected height ${height} above the joint, relative to A B C. Joint plane A.`,
      path('M90 265H510V352H90Z','face')+path('M261 352V265M339 352V265M252 352V265M348 352V265','hidden')+
      path('M132 265V104H233V265M367 265V104H468V265','face')+
      line(300,51,300,375,'center')+path('M273 265V104H327V265','hi')+line(273,104,327,104,'hi')+
      dimY(104,265,512,468,height)+datum(113,265,'A',180)+
      frame(161,32,'position','Ø0.20 @M @P '+height+'|A|B|C',true)+
      note('MATING',141,182)+note('PART',163,182)+note('JOINT',306,421)+note('PROJECTED ZONE ENLARGED',410));
  }
  function stack(fixed,bolt='8.00',opening='8.50'){
    return fig('Bolted joint','Assembly section',(fixed?'Stud fixed in lower part.':'Free bolt through both parts.')+
      ` Maximum fastener diameter ${bolt}. Minimum clearance hole diameter ${opening}.`,
      path('M91 135H226V227H91ZM374 135H509V227H374Z','face')+
      path(fixed?'M91 227H244V319H91ZM356 227H509V319H356Z':'M91 227H226V319H91ZM374 227H509V319H374Z','face')+
      path('M244 135H356V362H244Z')+path('M206 135V85H394V135Z M236 85V135 M364 85V135')+
      (fixed?path('M234 234V312M366 234V312','hidden'):path('M203 319H397V357H203ZM235 319V357M365 319V357','face'))+
      line(300,48,300,386,'center')+arrow(469,83,374,151,'hi thin')+text(486,64,'Ø'+opening+' MIN','hi')+
      arrow(126,78,244,185)+text(124,60,'Ø'+bolt+' MAX','dim')+note(fixed?'FIXED STUD':'FLOATING BOLT',406));
  }
  function roundness(inner='8.00',outer='8.04'){
    const trace=[];
    for(let i=0;i<180;i++){
      const t=i*Math.PI/90,r=112+13*Math.cos(3*t);
      trace.push((278+r*Math.cos(t)).toFixed(2)+' '+(223+r*Math.sin(t)).toFixed(2));
    }
    return fig('Journal section','End view',`Circularity 0.05. Minimum-zone radii ${inner} and ${outer}.`,
      circle(278,223,99,'hidden')+circle(278,223,125,'hidden')+cross(278,223,149)+
      path('M'+trace.join('L')+'Z','hi')+arrow(364,70,338,134,'thin')+frame(364,34,'circularity','0.05')+
      note('R '+outer,207,491)+arrow(447,208,403,223)+note('R '+inner,299,492)+arrow(448,292,364,272)+
      note('MINIMUM-ZONE CIRCLES',408));
  }
  function wall(tol='0.08'){
    return fig('Machined step','Side view',`Right vertical face, perpendicularity ${tol} to base A.`,
      path('M98 306V238H197V107H365V306Z','face')+line(365,107,365,306,'hi')+
      datum(199,306,'A')+arrow(428,152,365,198,'thin')+
      frame(428,134,'perpendicularity',tol+'|A')+note('CONTROLLED FACE',403));
  }
  return {roundness,wall,marks,svg,plate,sizes,beam,pin,bowed,taper,wedge,fixture,pilot,offset,tilt,pair,hole,profile,runout,projection,stack};
})();
