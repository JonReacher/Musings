'use strict';

// Vector printing stays sharp at every size, from a tiny band to a shop sign.
// All four ink colors, the typeface and the insignia are supplied by the save.
function createStudio({esc, brand, sizes, names, fonts}){
  let next=0;
  const range=n=>Array.from({length:n},(_,i)=>i);
  const fontFor=B=>fonts.some(f=>f.k===B.font)?B.font:'Fraunces';
  const initial=B=>(B.name||'').split(/\s+/).filter(w=>w && !/^(la|el|de|del|los|las|y|the|of)$/i.test(w))
    .map(w=>w[0].toUpperCase()).slice(0,2).join('')||'C';
  const star=(n,outer,inner)=>range(n*2).map(i=>{
    const a=i*Math.PI/n,r=i%2?inner:outer;
    return (i?'L':'M')+(Math.sin(a)*r).toFixed(2)+' '+(-Math.cos(a)*r).toFixed(2);
  }).join('')+'Z';
  const radial=(n,body)=>range(n).map(i=>`<g transform="rotate(${360*i/n})">${body}</g>`).join('');
  const mirror=body=>body+`<g transform="scale(-1 1)">${body}</g>`;

  function emblemSVG(k,c,ink,initials,font){
    const line=(d,w=2)=>`<path stroke="${ink}" stroke-width="${w}" fill="none" d="${d}"/>`;
    const leaf=`<path d="M0 -41C8 -30 24 -23 22 -1Q19 20 0 38C-15 26 -23 5 -21 -10Q-20 -23 0 -41Z"/>
      ${line('M0 -33V38M0 -15L10 -24M0 -5L16 -17M0 5L17 -6M0 16L14 6M0 25L9 18 M0 -19L-8 -25M0 -8L-14 -20M0 1L-16 -10M0 11L-15 0M0 21L-10 13',2.2)}`;
    let g='';
    switch(k){
      case 'leaf': g=`<g transform="rotate(12)">${leaf}</g>`; break;
      case 'leaves': g=mirror(`<g transform="rotate(39 0 32) translate(0 -4) scale(.67 .91)">${leaf}</g>`)
        +`<path d="M0 31L-10 40M0 31L10 40" stroke-width="4" stroke="${c}"/>`; break;
      case 'palm': g=`<path d="M-11 33Q3 21 -1 -18Q10 8 -1 33H19Q24 33 28 38H-32Q-26 33 -11 33Z"/>
        ${line('M-2 6L3 5 M-3 13L3 12 M-4 20L2 19 M-7 27L-1 26',1.6)}
        ${mirror(`<path d="M0 -15Q16 -43 37 -17L24 -20L29 -16L15 -17L18 -14Z M3 -16Q34 -21 37 8L28 0L29 5L19 -4L20 1L12 -9L11 -5Z M5 -12Q28 -3 18 21L15 11L13 15L12 4L9 9Z"/>`)}
        <path d="M0 -15Q-22 -35 -8 -43L-3 -36L-4 -41Q3 -36 0 -15Z"/>`; break;
      case 'sun': g=radial(12,'<path d="M0 -42L5 -24L0 -21L-5 -24Z M9 -27L12 -19L8 -20Z"/>')+
        `<circle r="17"/><path d="M-10 5Q-12 -9 3 -12" stroke="${ink}" stroke-width="3" fill="none"/>`; break;
      case 'crown': g=`<path d="M-32 15L-39 -14L-21 -2L-18 -21L-5 -7L0 -31L5 -7L18 -21L21 -2L39 -14L32 15Z"/>
        <rect x="-32" y="18" width="64" height="10" rx="3"/>
        ${mirror('<circle cx="38" cy="-17" r="4"/><circle cx="18" cy="-25" r="3"/>')}<circle cy="-33" r="4"/>
        <path fill="${ink}" d="M0 -4L6 5L0 13L-6 5Z M-16 0L-12 6L-16 11L-20 6Z M16 0L20 6L16 11L12 6Z"/>`; break;
      case 'rooster': g=`<path d="M5 -21C5 -30 14 -34 20 -32L29 -31L32 -27L42 -23L31 -20Q36 -6 25 -11L21 -16C20 -8 37 4 23 17Q7 35 -12 19L-21 -2L-6 2Q3 -2 5 -21Z"/>
        <path d="M13 -34Q2 -43 15 -42L22 -38Q19 -48 28 -42L33 -36Q35 -32 31 -33Z M-6 16Q-29 -29 -40 15Q-43 -27 -17 -14Q-4 -12 1 9Z M-14 -14Q-36 -26 -42 -7Q-37 -35 -17 -22Z"/>
        <path d="M15 21L8 35L18 36 M3 22L-9 35H1" stroke="${c}" stroke-width="3" fill="none"/>
        ${line('M-7 7Q8 8 13 0Q13 12 0 13 M18 -15L11 -4 M21 -11L19 -2')}<circle cx="24" cy="-25" r="2.6" fill="${ink}"/>`; break;
      case 'bird': g=`<path d="M46 -22L28 -11Q17 -14 12 -8L5 -6C-3 -28 -18 -33 -40 -38Q-34 -26 -25 -20L-35 -22L-17 -8L-25 -10Q-16 6 -4 5L-38 25L-21 22L-32 35C-6 27 7 21 12 8L21 -1Q26 0 29 -7Z"/>
        <path d="M5 -13L-2 -38Q12 -32 11 -14Z"/>${line('M-27 -29Q-6 -16 0 -6M-28 -18Q-13 -9 -8 -4 M6 3Q14 3 17 -4')}
        <circle fill="${ink}" cx="22" cy="-7" r="1.6"/>`; break;
      case 'ship': g=`<path d="M-41 15L39 13L26 27L-30 29Z M-4 -36V9L-32 11Q-23 -22 -4 -36Z M3 -31Q31 -15 31 9L3 8Q8 -12 3 -31Z M0 -40H22L13 -35L22 -30L0 -33Z"/>
        <path d="M-37 35Q-29 31 -19 35T0 35T19 35T37 35" stroke="${c}" stroke-width="3" fill="none"/>
        ${line('M-28 20H26 M-7 -26Q-15 -16 -23 6 M10 -22Q24 -9 24 4')}`; break;
      case 'house': g=`<path d="M-44 -4L-31 -23H-12L0 -34L12 -23H32L44 -4ZM-36 0H36V25H-36Z M-40 29H40V35H-40Z"/>
        <path d="M-9 25V15A9 9 0 0 1 9 15V25Z M-28 6H-18V17H-28Z M18 6H28V17H18Z" fill="${ink}"/>
        ${line('M-22 -6L0 -26L22 -6 M-9 -8H9',3)}`; break;
      case 'cigar': g=`<g transform="rotate(-25)"><path d="M-38 -4H25Q42 -4 36 7Q31 13 25 13H-38Z"/>
          ${line('M9 -4V13M18 -4V13M-31 -4V13',3)}<circle cx="13" cy="4" r="3" fill="${ink}"/></g>
          <path d="M-31 9C-12 -6 -39 -19 -19 -37C-31 -14 -4 -6 -31 9Z M-23 5Q-7 -6 -16 -22Q1 -10 -23 5Z"/>`; break;
      case 'star': g=`<path d="${star(5,43,21)}"/><path fill="none" stroke="${ink}" stroke-width="2" d="${star(5,31,15)}"/><path fill="${ink}" d="${star(5,15,6)}"/>`; break;
      case 'anchor': g=`<circle cy="-29" r="9" stroke="${c}" fill="none" stroke-width="6"/>
         <path d="M0 -21V37M-18 -12H18M-33 10Q-24 30 0 36Q24 30 33 10" stroke="${c}" stroke-width="6" fill="none"/>
         ${mirror('<path d="M37 -1L20 11L39 17Z"/>')}<circle cy="-12" r="5.5" fill="${ink}"/>`; break;
      case 'horse': g=`<path d="M-12 32H-31V20Q-48 -40 0 -40Q48 -40 31 20V32H12V23Q33 -23 0 -23Q-33 -23 -12 23Z"/>
        ${mirror([[-26,10],[-28,-3],[-25,-16],[-14,-27]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="${ink}"/>`).join(''))}
        <circle cy="-32" r="3" fill="${ink}"/>`; break;
      case 'initials': g=`<text y="16" text-anchor="middle" font-size="47" font-weight="700" font-family="${esc(font)}">${esc(initials)}</text>`; break;
    }
    return `<g fill="${c}" stroke-linejoin="round" stroke-linecap="round">${g}</g>`;
  }


  function ornament(k,color){
    switch(k){
      case 'laurel': return mirror(`<path d="M7 84Q82 63 80 -11" stroke="${color}" stroke-width="1.8" fill="none"/>
        ${range(10).map(i=>`<path transform="rotate(${-4-i*9})" fill="${color}" d="M0 83Q2 73 15 71Q13 78 0 83Q9 84 16 81Q12 90 0 83"/>`).join('')}`);
      case 'dots': return radial(48,`<circle cy="-82" r="2.2" fill="${color}"/>`);
      case 'rays': return radial(32,`<path d="M0 -91L3 -76L0 -70L-3 -76Z" fill="${color}"/>`);
      case 'stars': return radial(10,`<path fill="${color}" transform="translate(0 -82)" d="${star(5,6,3)}"/>`);
      case 'scrolls': return mirror(`<path d="M52 59C90 53 70 16 86 3Q97 -4 91 -15Q86 -21 82 -12Q82 -8 87 -9 M63 46Q94 44 91 26Q88 18 83 28 M52 -55Q81 -47 87 -27" stroke="${color}" stroke-width="3" stroke-linecap="round" fill="none"/>`);
      default: return '';
    }
  }

  const framePaths={
    circle:'M0 -71a71 71 0 1 1 0 142a71 71 0 1 1 0 -142Z',
    oval:'M0 -76a59 76 0 1 1 0 152a59 76 0 1 1 0 -152Z',
    square:'M-59 -65H59Q65 -65 65 -59V59Q65 65 59 65H-59Q-65 65 -65 59V-59Q-65 -65 -59 -65Z',
    diamond:'M0 -80L73 0L0 80L-73 0Z',
    octagon:'M-39 -68H39L67 -40V40L39 68H-39L-67 40V-40Z',
    shield:'M-66 -55Q-27 -55 0 -73Q27 -55 66 -55V-5Q66 51 0 78Q-66 51 -66 -5Z',
    seal:star(28,76,68),
  };
  function stamp(B,uid) {
    const {c1:base,c2:gold,c4:paper}=B;
    const border=framePaths[B.frame];
    const mark=emblemSVG(B.emblem,border?gold:base,border?base:paper,initial(B),fontFor(B));
    const foil=`<linearGradient id="${uid}foil" x1=".1" y1="0" x2=".5" y2="1">
      <stop stop-color="#fff8b5" stop-opacity=".33"/><stop offset=".4" stop-color="#ffe5a5" stop-opacity="0"/>
      <stop offset=".78" stop-color="#310d00" stop-opacity=".2"/><stop offset="1" stop-color="#ffc266" stop-opacity=".18"/></linearGradient>`;
    return `<defs>${foil}</defs>${ornament(B.ornament,gold)}
      ${border?`<path d="${border}" fill="${base}" stroke="${gold}" stroke-width="4"/>
        <path d="${border}" transform="scale(.915)" stroke="${gold}" fill="none" stroke-width="1.6"/>
        <path d="${border}" transform="scale(.844)" stroke="${gold}" stroke-width="1.8" stroke-dasharray="1.3 4.6" fill="none"/>`:''}
      ${mark}${border?`<path d="${border}" fill="url(#${uid}foil)"/>`:''}`;
  }
  function frameSVG(B,frame){
    return `<svg viewBox="-90 -90 180 180" class="chipsvg" aria-hidden="true">
      ${stamp({...B,frame,ornament:'none'},'frame'+frame)}
    </svg>`;
  }
  // Long words and wide faces such as Rye need very different settings.
  // Use the same font metrics that are used to draw the lettering.
  const measure=document.createElement('canvas').getContext('2d');
  function fit(text,font,max,line,spacing=0) {
    measure.font=`600 100px "${font}"`;
    const width=measure.measureText(text).width*.01;
    return Math.max(1,Math.min(max,(line-text.length*spacing)/Math.max(1,width))).toFixed(2);
  }
  function logoSVG(B,size,cls,id){
    const uid=id||'lg'+(++next), font=fontFor(B);
    const name=B.name||'Your brand', est=(B.est||'').toUpperCase();
    const caps=['Lobster','Great Vibes','Caveat'].includes(font)?name:name.toUpperCase();
    const {c1,c2,c3}=B;
    const below=B.layout==='below', arc=B.layout==='arc';
    let g=`<svg viewBox="0 0 200 ${below?240:200}" class="${cls||'logo'}" ${size?`width="${size}"`:''}>
      <g transform="translate(100 ${below?90:100}) scale(${arc?.72:.92})">${stamp(B,uid)}</g>`;
    const title=esc(caps), detail=esc(est);
    if(arc){
      g+=`<defs>
          <path id="${uid}a" d="M20 100A80 80 0 0 1 180 100"/>
          <path id="${uid}b" d="M10 100A90 90 0 0 0 190 100"/>
        </defs>
        <g text-anchor="middle" fill="${c3}" font-weight="600">
          <text font-size="${fit(caps,font,17,220,1.1)}" letter-spacing="1.1" font-family="${font}"><textPath href="#${uid}a" startOffset="50%">${title}</textPath></text>
          <text font-size="${fit(est,'DM Sans',11,214,1.8)}" letter-spacing="1.8"><textPath href="#${uid}b" startOffset="50%">${detail}</textPath></text>
        </g>
        <path d="M13 94L17 101L13 108L9 101Z M187 94L191 101L187 108L183 101Z" fill="${c2}"/>`;
    } else if(below) {
      g+=`<g text-anchor="middle" fill="${c3}"><text x="100" y="201" font-size="${fit(name,font,24,192)}" font-family="${font}">${esc(name)}</text>
        <text x="100" y="224" font-size="${fit(est,'DM Sans',10,183,1.4)}" letter-spacing="1.4">${detail}</text></g>`;
    } else {
      g+=`<path d="M28 147L2 150L12 161L2 175L46 170V146Z M172 147L198 150L188 161L198 175L154 170V146Z" fill="${c1}" stroke="${c2}" stroke-width="1.5"/>
        <path d="M21 133Q100 125 179 133V168Q100 160 21 168Z" fill="${c2}" stroke="${c1}" stroke-width="2"/>
        <text x="100" y="153" font-family="${font}" font-weight="600" text-anchor="middle" font-size="${fit(caps,font,17,147)}" fill="${c3}">${title}</text>
        <text x="100" y="188" text-anchor="middle" font-size="${fit(est,'DM Sans',10,178,1)}" letter-spacing="1" fill="${c3}">${detail}</text>`;
    }
    return g+'</svg>';
  }


  // The wrapper has a 2172 × 724 artboard with clear space above and below.
  function wrapper(x,y,w,h) {
    return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="8 236 2156 254" overflow="hidden" preserveAspectRatio="none">
      <image href="art/scenes/wrapper.webp" width="2172" height="724"/></svg>`;
  }
  function bandSVG(B) {
    const {c1,c2,c3,c4}=B, font=fontFor(B);
    const name=B.name||'Tabacos', est=(B.est||'HECHO A MANO').toUpperCase();
    return `<svg class="bandsvg" viewBox="0 0 540 120" role="img" aria-label="Cigar band">
      <defs>
        <linearGradient id="fold" x2="0" y2="1">
          <stop stop-color="#170700" stop-opacity=".59"/><stop offset=".23" stop-color="#ffffd9" stop-opacity=".28"/>
          <stop offset=".47" stop-color="#fff" stop-opacity="0"/><stop offset=".87" stop-color="#140c08" stop-opacity=".27"/><stop offset="1" stop-color="#100500" stop-opacity=".52"/>
        </linearGradient>
        <pattern id="filigree" width="11" height="11" patternUnits="userSpaceOnUse">
          <path d="M0 0L11 11M11 0L0 11" fill="none" stroke="${c2}" stroke-width=".8"/>
        </pattern>
      </defs>
      ${wrapper(7,28,526,64)}
      <rect x="119" y="27" width="302" height="66" rx="4" fill="${c1}" stroke="${c3}" stroke-width="2"/>
      <rect x="121" y="28" width="298" height="64" fill="url(#filigree)" opacity=".32"/>
      <path d="M122 31H418V89H122Z M128 42H412V78H128Z" fill="none" stroke="${c2}" stroke-width="2.5"/>
      <path d="M128 42H412V78H128Z" fill="${c1}"/>
      <rect x="119" y="27" width="302" height="66" fill="url(#fold)"/>
      <text x="175" y="64" text-anchor="middle" font-family="${font}" font-weight="600" font-size="${fit(name,font,13,84)}" fill="${c4}">${esc(name)}</text>
      <text x="365" y="64" text-anchor="middle" font-size="${fit(est,'DM Sans',10,84,.4)}" letter-spacing=".4" font-weight="750" fill="${c4}">${esc(est)}</text>
      <g transform="translate(270 60)"><circle r="53" fill="${c4}" stroke="${c2}" stroke-width="4"/>
        <circle r="49" fill="none" stroke="${c1}" stroke-width="1.3"/>
        <g transform="scale(.535)">${stamp(B,'cigarBand')}</g>
      </g>
    </svg>`;
  }
  function boxSVG(B){
    const {c1,c2,c3,c4}=B, font=fontFor(B);
    const name=B.name||'Your brand', tag=B.tagline||'Totalmente a mano', est=(B.est||'').toUpperCase();
    const bands=range(16).map(i=>{
      const x=210+(i-7.5)*18.3;
      return `<g transform="translate(${x} 166) rotate(${(7.5-i)*.86})">
        <rect x="-9" y="-6" width="18" height="12" fill="${c1}" rx="2"/>
        <path d="M-9 -4Q0 -6 9 -4M-9 5Q0 3 9 5" stroke="${c2}" fill="none"/>
        <circle r="5" fill="${c2}"/>
        <path d="M0 -4Q5 -1 0 4Q-5 -1 0 -4" fill="${c1}"/>
        <rect x="-9" y="-6" width="18" height="12" fill="url(#boxShade)"/>
      </g>`;
    }).join('');
    return `<svg class="boxsvg" viewBox="0 0 420 263" role="img" aria-label="${esc(name)} cedar box">
      <defs><linearGradient id="boxShade">
        <stop stop-color="#2b1204" stop-opacity=".7"/><stop offset=".43" stop-color="#fff" stop-opacity=".21"/>
        <stop offset=".66" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#220b00" stop-opacity=".56"/>
      </linearGradient></defs>
      <image width="420" height="263" href="art/scenes/humidor.webp" preserveAspectRatio="none"/>
      <path d="M79 39Q88 40 91 27H328Q330 38 340 39V103Q329 103 328 116H91Q91 104 79 102Z" fill="${c4}" opacity=".56" style="mix-blend-mode:multiply"/>
      <g transform="translate(123 70) scale(.432)">${stamp(B,'cedar')}</g>
      <g text-anchor="middle">
        <text x="245" y="61" font-family="${font}" font-weight="700" fill="${c1}" font-size="${fit(name,font,23,161)}">${esc(name)}</text>
        <path d="M173 69H316" stroke="${c2}"/>
        <text x="245" y="83" font-family="Fraunces" font-style="italic" fill="${c3}" font-size="${fit(tag,'Fraunces',10,158)}">${esc(tag)}</text>
        <text x="245" y="99" letter-spacing="1.5" font-size="${fit(est,'DM Sans',9,157,1.5)}" font-weight="700" fill="${c3}">${esc(est)}</text>
      </g>
      ${bands}
    </svg>`;
  }
  function cigarSVG(vit,w,col){
    const V=sizes[vit], k=(w-6)/7.5, L=V.len*k, D=V.ring/64*k*1.22;
    const B=brand(), main=B?.c1||'#872312', accent=B?.c2||'#ebc056';
    const uid='wrapper'+(++next), pointed=vit==='torpedo';
    const path=pointed ? `M0 0H${L-k}Q${L-.36*k} 1 ${L} ${D/2}Q${L-.36*k} ${D-1} ${L-k} ${D}H0Z` :
      `M0 0H${L-D*.5}A${D/2} ${D/2} 0 0 1 ${L-D*.5} ${D}H0Z`;
    return `<svg width="${w}" height="26" viewBox="0 0 ${w} 26" role="img" aria-label="${names[vit].name}">
      <defs><clipPath id="${uid}"><path d="${path}"/></clipPath></defs>
      <g transform="translate(3 ${13-D/2})">
        <g clip-path="url(#${uid})">${wrapper(0,0,L,D)}<path d="${path}" fill="${col}" opacity=".4"/></g>
        <ellipse cy="${D*.5}" cx=".8" rx="1.3" ry="${D*.45}" fill="#4c2713"/>
        <g transform="translate(${L*.69} ${D/2})"><rect x="-5" y="${-.55*D}" width="10" height="${D*1.1}" rx=".8" fill="${main}" stroke="${accent}"/>
          <circle r="4.3" fill="${accent}"/><circle r="2.6" fill="${main}"/></g>
      </g></svg>`;
  }
  return {logoSVG,emblemSVG,frameSVG,bandSVG,boxSVG,cigarSVG,fitLettering:fit};
}
