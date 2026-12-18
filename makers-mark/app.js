(()=>{var Gx={silver:'<circle cx="12" cy="12" r="10.5" fill="#9f5d14" stroke="#ffdf91"/><circle cx="12" cy="12" r="8" stroke="#6e360b" fill="#f4b23b"/><path fill="#fff1ad" d="m12 4 2 6 4 2-4 2-2 6-2-6-4-2 4-2Z"/><path d="M3 10Q7 0 17 4" stroke="#fff8d9" stroke-width="1.5" fill="none"/>',stamina:'<path d="M11 1h8l-6 8h6L6 23l4-11H5Z" fill="#ec9f25" stroke="#ffd989"/><path d="m12 2-5 9h5l-3 7 7-8h-5l6-8Z" fill="#ffe797"/>',time:'<g stroke="currentColor" stroke-width="1.6" fill="none"><circle cx="12" cy="12" r="10"/><path d="M12 5v7l5 3M4 12h2m12 0h2m-8 6v2"/></g>',journal:'<path d="M3 4Q7 2 12 5Q17 2 21 4v15q-5-2-9 1-4-3-9-1Zm9 1v15M1 6v15q5-2 11 1 6-3 11-1V6" stroke="currentColor" stroke-width="1.4" fill="none"/>',bag:'<path d="M5 11q0-6 4-6V2h6v3q4 0 4 6v10H5ZM9 5h6m-9 7h12m-6-2v5M2 12v7m20-7v7" fill="none" stroke="currentColor" stroke-width="1.7"/>',lock:'<rect x="4" y="10" width="16" height="12" rx="2"/><path d="M7 10V7a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M12 14v4" stroke="#3d1c05" stroke-width="2.5"/>',shield:'<path d="M12 2Q7 5 3 5v7q0 6 9 10 9-4 9-10V5q-4 0-9-3Z" stroke="currentColor" fill="none" stroke-width="1.7"/><path d="m12 6 4 6-4 6-4-6Z"/>',hammer:'<path d="m2 19 10-10 3 3L5 22H2ZM7 5l4-4 2 1 1 2 2 1 5 5 2 3-4 4-3-2-1-3-5-5Z"/>',fire:'<path d="M10 1c8 5 3 9 8 10l1-5c7 10-1 16-6 17 4-4 1-8-1-10 0 5-4 4-2 10C-1 20 2 10 6 7c0 3 1 4 2 4 2-1 4-5 2-10Z"/>',smelt:'<path d="m2 10 6 2 10-6 4 1-12 8-7-2Zm2 5 6 2 9-6-4 10-8-1Zm9-9 2-3 2 3Zm-7 2 3-6 2 6Z"/>',trade:'<path d="M12 2v19M6 21h12M3 6h18M6 6l-4 9h8Zm12 0-4 9h8Z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M1 15h10a5 4 0 0 1-10 0m12 0h10a5 4 0 0 1-10 0"/>',anvil:'<path d="M1 8h9V6h13l-1 4h-3q-7 4 1 8v2H6v-2q7-4 2-6-5 0-7-4m6-7 3 3H8ZM16 0l-1 4h-2Z"/>',rest:'<path d="M18 2A10.8 10.8 0 1 0 22 17C11 19 7 7 18 2M18 6l1 3 3 1-3 1-1 3-1-3-3-1 3-1Z"/>',food:'<path d="M2 7h15v6a7 7 0 0 1-7 7H9a7 7 0 0 1-7-7Zm1 14h15v2H3ZM17 9h2a3 3 0 0 1 0 6h-2M6 1l2 2-1 2m5-4 2 2-1 2" stroke="currentColor" stroke-width="1.4" fill="none"/>',sword:'<path d="M21 1 16 3 6 14l4 4 11-12ZM3 11l10 10m-6-4-5 5" stroke="currentColor" stroke-width="2"/>'};function vn(i){return'<svg class="glyph" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">'+Gx[i]+"</svg>"}var Vx=["fire","smelt","trade","anvil","rest","journal","silver","food","sword","shield"],Ns=i=>vn(Vx[i]),cr=i=>'<span class="materialIcon" aria-hidden="true" style="background-position:'+i%3*50+"% "+Math.floor(i/3)*50+'%"></span>';function Us(i){return'<ol class="workStages" aria-label="Crafting progress">'+["Hammer","Quench","Grind"].map((e,t)=>"<li"+(e===i?' aria-current="step"':"")+">"+["I","II","III"][t]+" \xB7 "+e+"</li>").join("")+"</ol>"}var fp=["Straight","Slender","Broad","Tapered","Flared","Curved","Swept","Recurved","Arched","Crescent"],pp=["Plain","Swept","Downswept","Compact","Wide","Short","Hooked","Long","Upswept","Bow"],hu=["Chestnut","Russet","Teal","Ochre","Indigo","Flax","Olive","Black","Crimson","Blue"],mp=hu,gp=["Plain","Rimmed","Twin rim","Engraved","Gilded","Stepped","Ridged","Inlaid","Ornate","Regal"],uu=Array.from({length:10},(i,e)=>e+2+" bands"),xp=hu,Wx=["Compact","Short","Broad","Wide","Great","Twin","Twin short","Twin broad","Twin wide","Twin great"],Xx=["Leaf","Broad leaf","Wide leaf","Great leaf","Slim leaf","Winged","Broad wing","Wide wing","Great wing","Slim wing"],qx=hu,Yx=Array.from({length:10},(i,e)=>e+5+" flutes"),$x=[[fp,pp,mp,gp],[Wx,uu,xp],[Xx,uu,qx],[fp,pp,mp,gp],[Yx,uu,xp]];function Pi(i,e,t){return $x[i]?.[e]?.[t-1]||""}var yn=["Rough","Common","Fine","Masterwork"],wl=[.65,1,1.4,2],Zx=[12,30,70,10,50],Sl=(i,e)=>Zx[i]+(e-1)*15;var Fr=(i,e,t)=>Math.round([85,31,65,19,47][i]*(1+(e-1)*.65)*wl[t]),Bo=(i,e)=>i<e?0:Math.min(3,1+Math.floor((i-e)/25));function Br(i,e,t=Math.random()){let n=Bo(i,e);return{normal:n,q:Math.max(0,Math.min(3,n+(t<.1?-1:t>=.9?1:0))),target:e}}function Li(i){return yn.map((e,t)=>i.filter(n=>n===t).length+" "+e).filter(e=>!e.startsWith("0 ")).join(" \xB7 ")}function vp(i){return'<div class="assay"><b>'+i+'</b><div><i style="height:'+i/1.8+'%"></i><em style="bottom:'+i/1.8+'%"></em></div><small>Skill</small></div>'}function yp(i){return'<svg class="labour" viewBox="0 0 160 104" fill="#b4996c">'+(/Refining|Salvage|Charcoal/i.test(i)?'<path class="flame" fill="#dc5924" d="M37 75Q19 55 45 25Q39 47 55 49Q76 26 69 2Q113 29 105 52L124 30Q147 66 120 82Z"/><path class="flame" fill="#ffca59" d="M55 86Q42 58 69 45L70 64L89 31Q119 73 95 85Z"/><path d="M19 72H141L123 93H37Z"/><path fill="#473429" d="M27 76H133L129 81H31Z"/>':'<path d="M14 59H145Q132 73 106 74L99 85L119 94H40L59 85L52 73Q20 72 14 59"/><path fill="#ffac47" d="M34 53H115V59H34Z"/><g class="mallet"><path fill="#ac733a" d="M79 33H152V42H79Z"/><path d="M57 22H91V53H57Z"/><path fill="#f9de9c" d="M57 22H91V27H57Z"/></g><path class="flash" stroke="#ffbe47" stroke-width="3" d="M49 42L32 32M44 50L21 47M98 49L122 42"/>')+"</svg>"}function Xt(i){return i.lots??=Array.from({length:11},()=>[]),[...i.stock,...i.shift?.goods||[0,0]].forEach((t,n)=>{let r=i.lots[n];for(r.length>t&&r.splice(0,r.length-t);r.length<t;)r.push(1)}),i.lots}function Or(i,e,t,n){Xt(i)[e].fill(n,-t)}function Tl(i,e,t,n){let r=Xt(i)[e].slice(0,t);return Math.round(r.reduce((s,o)=>s+wl[o]*n,0))}var kt=["Hardwood","Charcoal","Iron ore","Crude iron","Wrought iron","Iron","Steel","Fine steel","Thamaskene steel"],Ut=["Sword","Axe","Polearm","Dagger","Mace"],Kn=[["Blade","Guard","Grip","Pommel"],["Head","Shaft","Binding"],["Head","Shaft","Banner"],["Blade","Guard","Grip","Pommel"],["Crown","Shaft","Binding"]],jx=[1,2,3,4,5],dr=i=>(i-1)%5+1;function Al(i){for(;i.parts.length<Kn.length;)i.parts.push(Kn[i.parts.length].map(()=>[1]));return i.serial=Math.max(i.serial??0,...i.items.map(e=>e.id||0)),i.pending??=[],i}var bp=[[10,"Charcoal Burner","Extra charcoal each batch"],[25,"Steel Maker","Direct steel recipe with crude iron returned"],[50,"Journeyman","First mace designs available"],[75,"Curious Smith","Double discovery chance"],[100,"Thamaskene","Refine the highest grade"],[125,"Practical Refiner & Smelter","Half stamina for both tasks"]];function _p(){return{pending:[],day:1,stamina:120,xp:0,end:2,stock:[8,0,5,0,0,0,0,0,0],practice:0,lootDay:0,helper:!1,assistant:!1,energy:100,helperXP:0,parts:Kn.map(i=>i.map(()=>[1])),items:[{type:0,tier:2,name:"River watch relic"},{type:1,tier:2,name:"Abandoned axe"}],equipped:null,serial:0}}var Oo=i=>25+i.end*25,Ke=i=>Math.min(Oo(i),Math.floor(i.xp/10)),El=i=>2+Math.floor(Ke(i)/15)-i.end,zr=i=>i.practice>0&&Ke(i)>=5,Hr=i=>i.assistant?Math.floor(i.helperXP/10):Ke(i),Rl=i=>i.assistant?i.energy:i.stamina,zo=(i,e)=>Hr(i)>=125?e/2:e;function ur(i,e,t,n=!1,r=1/0){if(i.assistant&&!n)return i.energy<e?"":(i.energy-=e,i.helperXP+=t,"Mira +"+t+" XP");if(i.stamina<e)return"";let s=Math.max(0,Math.min(Math.min(Oo(i),r)*10-i.xp,Math.round(t*.5*(1+i.end*.1))));return i.stamina-=e,i.xp+=s,s?"+"+s+" Smithing XP":Ke(i)>=r?"Mastered \xB7 No XP":"Raise Endurance for more XP"}function Ho(i){let e=Hr(i);return[[[0,2],[1,e>=10?4:3],0],[[2,1],[3,2],0],[[3,2],[4,2],0],[[4,2],[5,2],0],[[5,2],[6,2],10],[[6,2],[7,2],40],[[7,2],[8,2],100],[[5,1],[6,1],25]]}function Mp(i,e){let[[t,n],[r,s],o]=Ho(i)[e];if(Hr(i)<o||i.stock[t]<n||e&&!i.stock[1])return"";let a=ur(i,zo(i,10),10+e*2,!1,30+o);return a?(i.stock[t]-=n,i.stock[r]+=s,e&&i.stock[1]--,e===7&&i.stock[3]++,a+" \xB7 +"+s+" "+kt[r]+(e===7?" \xB7 +1 Crude iron":"")):""}function Gr(i,e){let[t]=i.items.splice(e,1);return(t===i.equipped||t.id&&t.id===i.equipped)&&(i.equipped=null),t}function wp(i,e){let t=i.items[e];if(!t||!i.stock[1])return"";let n=ur(i,zo(i,16),14+t.tier*4,!1,20+10*t.tier);if(!n)return"";Gr(i,e),i.stock[1]--;let r=t.id?t.tier+3:Math.max(4,t.tier+2);i.stock[r]+=2,n+=" \xB7 +2 "+kt[r];let s=i.parts[t.type];function o(){let a=s.flatMap((h,p)=>jx.map((g,x)=>[p,x+1]).filter(([,g])=>!h.includes(g)));if(!a.length)return"";let l=Math.min(...a.map(h=>h[1])),c=a.filter(h=>h[1]<=Math.max(l,t.tier)),[d,u]=c[Math.floor(Math.random()*c.length)];return s[d].push(u),s[d].sort()," \xB7 Learned "+Pi(t.type,d,u)+" "+Ut[t.type]+" "+Kn[t.type][d]}return t.tier>1&&(n+=o()),Math.random()<(Hr(i)>=75?.4:.2)&&(n+=o()),n}function Vr(i,e){let t=Math.max(...e.map(dr)),n=Sl(i,t),[r,s,o,a=1]=e.map(l=>dr(l)+(l>5?.5:0));return{tier:t,d:n,mat:t+3,stats:[12+i*3+r*5,48+s*3+o-r,36+o*4+a,45+i*19+r*4+s,(1+(r+s+i)*.15).toFixed(2),28+a*3+o*2+s]}}var Wr=40;function Sp(i,e,t,n,r){if(!Kn[e]||!Number.isInteger(r)||r<1||r>5||i.pending.length)return!1;let{d:s,mat:o}=Vr(e,t);return!!n&&zr(i)&&Ke(i)>=s&&i.stamina>=Wr*r&&i.stock[1]>=r&&i.stock[o]>=2*r&&t.length===Kn[e].length&&t.every((a,l)=>Pi(e,l,a)&&i.parts[e][l].includes(dr(a)))}function Tp(i,e,t,n,r){let{tier:s,stats:o}=Vr(i,e),a=yn[n],l=Math.min(1,[.88,.43,.14,.03][n]+(1-r)*.25),c=Math.round(Fr(i,s,n)*r);return{type:i,tier:s,name:a+" "+Ut[i],quality:a,wear:l,value:c,stats:o,parts:[...e],...t}}var ki="river-gate";function Cl(i,e){let t=i.items.findIndex(n=>n.id&&n.id===e);return t<0?null:Gr(i,t)}function Ap(i,e,t){let n=Cl(i,e);return n&&t.push(n),n}function Xr(i,e){return e===ki?i.shop.shift.rep:i.regions?.[e]??0}function qr(i,e,t){let n=Math.max(0,Xr(i,e)+t);return e===ki?i.shop.shift.rep=n:(i.regions??={})[e]=n,n}var Fs=i=>(i.day-1)*1440+i.shift.minute;function Ep(i,e,t,n,r,s){if(!Number.isSafeInteger(r)||r<0||r>i.silver||!Number.isFinite(s)||s<=Fs(i.shop)||!t||!n)return null;let o=Cl(i.shop,e);if(!o)return null;i.silver-=r;let a={id:"gift-"+e,patronId:t,regionId:n,item:o,fee:r,arrival:s,status:"sent"};return i.shipments??=[],i.shipments.push(a),a}function Il(i){for(let e of i.shipments??[])e.status==="sent"&&e.arrival<=Fs(i.shop)&&(e.status="arrived")}function Rp(i,e,t,n){let r=i.shipments?.find(s=>s.id===e);return r?.status!=="arrived"?!1:(r.reply=t,r.status="answered",qr(i,r.regionId,n),!0)}var Cp=`<svg class="labour dawn" viewBox="0 0 280 100" aria-hidden="true">
<defs><linearGradient id="sunrise" x2="0" y2="1"><stop stop-color="#6483a1"/><stop offset=".67" stop-color="#ffc278"/><stop offset="1" stop-color="#ff9347"/></linearGradient><radialGradient id="halo"><stop stop-color="#fffaca"/><stop offset="1" stop-color="#ffcd5e" stop-opacity="0"/></radialGradient></defs>
<rect width="280" height="100" fill="#101d38"/><g fill="#ffefc6">${Array.from({length:33},(i,e)=>`<circle cx="${e*71%279}" cy="${e*e*7%65}" r="${e%3*.4+.4}"/>`).join("")}</g>
<rect class="daylight" width="280" height="100" fill="url(#sunrise)"/>
<path class="moon" fill="#fff5cb" d="M74 12a17 17 0 1 0 14 26A19 19 0 0 1 74 12"/>
<g class="sun"><circle cx="189" cy="33" r="55" fill="url(#halo)"/><circle cx="189" cy="33" r="16" fill="#fffbd8"/></g>
<path fill="#494044" d="M0 56L32 44L66 60L122 40L160 67L202 56L220 65L258 42L280 53V100H0Z"/>
<path fill="#1e1c20" d="M0 64L41 73V59H35L60 42L82 59H77V77L110 82L157 76L181 81L224 67V52L219 55L231 28L243 55L237 52V68L280 50V100H0Z"/>
<path fill="#edb565" d="M53 62h5v7h-5zM63 62h5v7h-5z"/></svg>`;function Ip(i){for(let e of i.orders)e.patronId??=["osric","edwin","matthias","agnes"][e.id],e.regionId??=ki,e.orderId??="village-"+(i.orderSerial=(i.orderSerial??0)+1)}var Go=4,Kx=15,Rn=[{name:"Nails",count:10,ore:1,energy:8,mastery:10,seconds:3,price:3,xp:18},{name:"Horseshoes",count:4,ore:2,energy:11,mastery:25,seconds:4,price:7,xp:22},{name:"Charcoal",count:3,ore:2,energy:10,seconds:2.5,price:0,xp:10},{name:"Gather hardwood",count:2,ore:0,energy:18,seconds:6,price:0,xp:6}],Pp=[35,51,96,210],ui=[["Osric","Village carpenter","The millwright finally laid the sill. Can you keep my lads in nails until the roof goes on?",100,3,2],["Edwin","Stablemaster","Six horses still stand barefoot. The south road is all flint.",24,2,3],["Matthias","Travelling merchant","Three marked daggers for the river fair. My buyers know good work.",3,2,4],["Agnes","Household steward","His lordship wants a ceremonial sword with a Swept guard for the oath taking.",1,4,8]];function qt(i){i.assistant=!1,Xt(i);let e=i.shift??={minute:420,rep:0,relations:[0,0,0,0],goods:[0,0],queue:[],orders:[],message:"",tools:!1,debt:0};if(e.queueUnit!=="minutes"){for(let t of e.queue)t.left*=Kx;e.queueUnit="minutes"}return!e.visitsStarted&&Ke(i)>=30&&(e.visitsStarted=!0,Di(i).length||e.orders.push({id:0})),Ip(e),e}var fu=[0,2,5,10];function Vo(i,e){return Ke(i)>=30&&i.shift.rep>=fu[e]&&(e!==3||i.shift.relations[2]>0)}var Di=i=>i.shift.orders.filter(e=>e.due||Vo(i,e.id));function Wo(i){if(Ke(i)<30)return"First visitors at Smithing 30";let e=fu.findIndex((t,n)=>n>0&&!Vo(i,n));return e<0?"All visitor ranks unlocked":ui[e][1]+" \xB7 "+fu[e]+" renown"+(e===3&&i.shift.relations[2]<=0?" and merchant trust":"")}var pu=[{name:"Black coffee",gain:8,price:1},{name:"Bread & cheese",gain:15,price:2}];function Lp(i,e){let t=i.shop,n=qt(t),r=pu[e];if(!r||t.stamina>=120||i.silver<r.price||n.meals?.[e]===t.day)return"";let s=Math.min(r.gain,120-t.stamina);return i.silver-=r.price,t.stamina+=s,(n.meals??=[])[e]=t.day,r.name+" \xB7 +"+s+" stamina"}function Pl(i){let e=Ke(i),n=[[5,"Choose your mark"],[10,"First dagger"],[12,"First sword"],[30,"Visiting customers and axes"],[40,"Fine steel"],[50,"First mace"],[70,"First polearm"],[72,"Tier V swords"],[75,"More discoveries"],[122,"Masterwork Tier V swords"],[125,"Lower refining costs"]].find(([r])=>e<r);return e>=25+i.end*25?"Raise Endurance in Perks to keep learning":n?n[1]+" at Smithing "+n[0]:"Next goal \xB7 Earn "+(i.shift.rep+1)+" renown"}function hr(i){let e=Math.floor(qt(i).minute),t=Math.floor(e/60);return[t,e%60].map(n=>String(n).padStart(2,"0")).join(":")+" \xB7 "+(t<6?"Night":t<12?"Morning":t<17?"Afternoon":t<21?"Evening":"Night")}function kp(i){let e=i.shop,t=qt(e),n=t.minute<420?420-t.minute:1860-t.minute;Dp(i,n),t.minute=420,e.energy=100,e.stamina=120}function Xo(i,e,t=!1){return Math.round(e*10*(i.shift?.tools?.9:1)*(1-Math.min(.2,(t?i.helperXP/10:Ke(i))*.002)))/10}function Dp(i,e){if(!Number.isFinite(e)||e<=0)return;let t=e,n=i.shop,r=qt(n);for(r.minute+=e;r.minute>=1440;){if(r.minute-=1440,n.day++,n.energy=100,n.helper){r.debt+=Go;let a=Math.min(r.debt,i.silver);i.silver-=a,r.debt-=a,r.message="Mira received "+a+" silver. Balance due "+r.debt}let s=new Set;r.orders=r.orders.filter(a=>a.due&&a.due<=n.day?(s.add(a.id),r.rep=Math.max(0,r.rep-1),r.relations[a.id]--,r.message=ui[a.id][0]+" left disappointed. \u22121 renown",!1):!0);let o=[3,2,1,0].find(a=>!s.has(a)&&!r.orders.some(l=>l.id===a)&&Vo(n,a));Ke(n)>=30&&o!=null&&Di(n).length<3&&r.orders.push({id:o})}for(Ip(r),Il(i);t>0&&r.queue.length;){let s=r.queue[0],o=Math.min(s.left,t);if(t-=o,s.left-=o,s.left>0)break;if(s.outputs){for(let[c,d]of s.outputs)n.stock[c]+=d;Xt(n),n.helperXP+=s.xp,r.message="Mira finished "+s.name,r.queue.shift();continue}let a=Rn[s.id];s.id===3?n.stock[0]+=s.output:s.id===2?n.stock[1]+=s.output:r.goods[s.id]+=s.output;let l=Br(Math.floor(n.helperXP/10),[0,5,0,0][s.id]).q;Or(n,[9,10,1,0][s.id],s.output,l),n.helperXP+=a.xp,r.queue.shift(),r.message="Mira finished "+yn[l]+" \xB7 "+s.output+" "+a.name+" \xB7 +"+a.xp+" XP"}}function mu(i,e,t){let n=qt(i),r=Rn[e],s=e===2?0:2;if(!r||!i.helper||n.debt||!Number.isInteger(t)||t<1||t>10||i.energy<t*r.energy||i.stock[s]<t*r.ore)return!1;i.energy-=t*r.energy,i.stock[s]-=t*r.ore;for(let o=0;o<t;o++)n.queue.push({id:e,left:[45,60,30,30][e],day:i.day,output:e===2&&i.helperXP>=100?4:r.count});return Xt(i),!0}function gu(i,e){return i.items.filter(t=>t.id&&!t.commission&&t.quality&&t.quality!=="Rough"&&(e===2?t.type===3:t.type===0&&t.parts?.[1]===2)).sort((t,n)=>t.value-n.value)}function Np(i,e){let t=i.shop,n=qt(t),r=e.id,[s,,,o,,a]=ui[r];if(!n.orders.includes(e)||!(e.due>t.day))return"";let l=[];if(r<2){if(n.goods[r]<o)return"";n.goods[r]-=o}else{let c=gu(t,r).slice(0,o);if(c.length<o)return"";for(let d of c)Ap(t,d.id,l)}return i.silver+=e.pay,n.deliveries??=[],n.deliveries.push({...e,items:l,day:t.day}),qr(i,e.regionId,a),n.relations[r]++,n.orders.splice(n.orders.indexOf(e),1),s+" paid "+e.pay+" silver \xB7 +"+a+" renown"}var Jn=null;function Ll(i,e,t,n,r,s=!1){if(Jn)return;let o=e==="Until morning";Jn=i;let a=document.createElement("dialog");a.id="working",a.oncancel=u=>u.preventDefault(),a.innerHTML='<small>RIVER GATE \xB7 AT WORK</small><h2></h2><progress max="1"></progress><p></p>',o&&(a.querySelector("small").textContent="RIVER GATE \xB7 REST"),a.querySelector("h2").textContent=e,a.querySelector("h2").insertAdjacentHTML("afterend",(o?Cp:yp(e))+'<div id="temper"></div>'),document.body.append(a),a.showModal();let l=performance.now();a.querySelector("p").textContent=t.toFixed(1)+" seconds remaining",a.querySelector("progress").value=0;let c=-1,d=setInterval(()=>{let u=(performance.now()-l)/1e3;if(!o&&Math.floor(u*1.6)!==c&&(c=Math.floor(u*1.6),n(/Refining|Salvage/i.test(e)?85+Math.random()*45:c%2?460:290)),a.querySelector("progress").value=u/t,a.querySelector("p").textContent=Math.max(0,t-u).toFixed(1)+" seconds remaining",u<t)return;if(clearInterval(d),a.close(),a.remove(),s){r(()=>{Jn=null});return}Jn=null;let h=[...i.stock],p=i.xp,g=i.serial;if(r(),o){n(530);return}let x=i.stock.map((f,y)=>f===h[y]?"":(f>h[y]?"+":"")+(f-h[y])+" "+kt[y]).filter(Boolean),m=document.createElement("div");m.className="receipt",m.textContent=[i.serial!==g?i.items[0].name:e,...x,"+"+(i.xp-p)+" XP"].join(" \xB7 "),document.body.append(m),setTimeout(()=>m.remove(),3200),n(730)},80)}function Up(i,e){return i<420?420-i+e:i>=1320?1860-i+e:e+(i+e>1320?540:0)}function hi(i,e){let t=qt(i.shop).minute;Dp(i,Up(t,e))}function fi(i,e,t=!1){let n=i.shift.minute+(t?e:Up(i.shift.minute,Math.ceil(e))),r=[Math.floor(n/60)%24,Math.floor(n%60)].map(s=>String(s).padStart(2,"0")).join(":");return e+" min \u2192 "+(n>=1440?"D"+(i.day+Math.floor(n/1440))+" ":"")+r}function Fp(i){let e=Ho(i).slice(1).map(([[t,n],[r,s],o],a)=>({name:"Refine "+kt[r],inputs:[[t,n],[1,1]],outputs:a===6?[[r,s],[3,1]]:[[r,s]],energy:10,minutes:30,min:o,xp:12+a*2,item:null}));for(let t of i.items)t.id||e.push({name:"Smelt "+t.name,inputs:[[1,1]],outputs:[[Math.max(4,t.tier+2),2]],energy:16,minutes:45,min:0,xp:14+t.tier*4,item:t});return e}function Bp(i,e){let t=qt(i);if(!i.helper||t.debt||!e||i.helperXP<e.min*10||i.energy<e.energy||e.inputs.some(([n,r])=>i.stock[n]<r)||e.item&&!i.items.includes(e.item))return!1;e.item&&i.items.splice(i.items.indexOf(e.item),1);for(let[n,r]of e.inputs)i.stock[n]-=r;return i.energy-=e.energy,Xt(i),t.queue.push({...e,day:i.day,left:e.minutes}),!0}function Op(i,e){let t=qt(i);if(!Number.isInteger(e)||e<1||e>=t.queue.length)return!1;let[n]=t.queue.splice(e,1),r=Rn[n.id];for(let[s,o]of n.inputs??[[n.id===2?0:2,r.ore]])i.stock[s]+=o;return n.item&&i.items.push(n.item),n.day===i.day&&(i.energy=Math.min(100,i.energy+(n.energy??r.energy))),Xt(i),!0}var fr=["hammer","quench","grind"];function xu(i){let e=(i-1)*15;return{hammer:95+e,quench:85+e,grind:90+e}}function zp(i,e,t,n,r,s,o){if(!Sp(i,e,t,n,r))return!1;let{d:a,tier:l,mat:c}=Vr(e,t),d=xu(l),u={difficulty:a,ceiling:Bo(Ke(i),a)},h=o&&{patronId:o.patronId,orderId:o.orderId,regionId:o.regionId};return i.pending=Array.from({length:r},()=>({id:++i.serial,type:e,parts:[...t],material:c,stamp:{...n},commission:h,stage:"hammer",results:{},challenges:{hammer:{...u,minutes:d.hammer,stamina:16},quench:{...u,minutes:d.quench,stamina:12},grind:{...u,minutes:d.grind,stamina:12}}})),i.stock[1]-=r,i.stock[c]-=2*r,Xt(i),s(),!0}function Hp(i){return i.pending.reduce((e,t)=>e+fr.slice(fr.indexOf(t.stage)).reduce((n,r)=>n+t.challenges[r].stamina,0),0)}function Gp(i,e,t){return!i.pending.length||i.pending[0].id!==e?!1:(i.pending=[],t(),!0)}function Jx(i){let e=fr.map(r=>i.results[r]),t=Math.min(e.every(r=>r.score>=90)?3:2,i.challenges.hammer.ceiling,...e.map(r=>r.gradeCap??3)),n=Math.min(...e.map(r=>r.valueFactor??1));return{...Tp(i.type,i.parts,i.stamp,t,n),id:i.id,material:i.material,commission:i.commission,results:i.results}}function qo(i,e,t,n,r,s){let o=i.shop,a=o.pending;if(!a.length||a[0].id!==e||a.some(u=>u.stage!==t||u.results[t]))return!1;let l=a.reduce((u,h)=>u+h.challenges[t].stamina,0);if(o.stamina<l)return!1;let c=a.map(u=>n(u,u.challenges[t],r));for(let u of c){let h=u.gradeCap??3,p=u.valueFactor??1;if(!Array.isArray(u.reasons)||!u.reasons.every(g=>typeof g=="string")||!Number.isFinite(u.score)||u.score<0||u.score>100||!Number.isInteger(h)||h<0||h>3||!Number.isFinite(p)||p<0||p>1||!["continue","scrap"].includes(u.disposition))throw Error("Invalid stage result")}let d=fr[fr.indexOf(t)+1];return o.pending=[],a.forEach((u,h)=>{let p=u.results[t]=c[h],{tier:g,d:x}=Vr(u.type,u.parts);ur(o,u.challenges[t].stamina,d?0:28+g*7,!0,x+50),p.disposition!=="scrap"&&(d?(u.stage=d,o.pending.push(u)):o.items.unshift(Jx(u)))}),hi(i,a.reduce((u,h)=>u+h.challenges[t].minutes,0)),s(),!0}var un=["Base","Center","Tip"],Yr=5,Dl=12;function Nl(i){return 3600-200*Math.max(0,i.ceiling-1)}var Yo=(i,e)=>Math.min(100,i*100/e),bu=i=>i===1?-1:1,kl=(i,e,t)=>i+bu(e)*t*.24,vu=5+1e-9,$o=i=>Math.abs(i-50)<=vu;function _u(i,e,t){let n=Yo(i.lift,t),r=i.angle,s=0,o=0,a=100,l=0;if(!Number.isFinite(i.lift)||i.lift<0||!Number.isInteger(r/Yr)||r<0||r>100)throw Error("Invalid contact");function c(m){if(!Number.isFinite(m)||m<s||m>i.lift)throw Error("Invalid contact time");let f=kl(r,e,Yo(s,t))-50,y=kl(r,e,Yo(m,t))-50;(m>s||i.lift===0)&&(a=Math.min(a,f,y),l=Math.max(l,f,y),o+=(m-s)*(f*f+f*y+y*y)/3),s=m}for(let m of i.turns){if(m.at>=t)throw Error("Turn after sweep");if(c(m.at),r+=m.delta,Math.abs(m.delta)!==Yr||r<0||r>100)throw Error("Invalid turn")}s<t&&i.lift>t&&c(t),c(i.lift);let d=[];a<-vu&&d.push("angle-low"),l>vu&&d.push("angle-high"),$o(n)||d.push(n<50?"early":"late");let u=Math.sqrt(o/(i.lift||1)),h=Math.max(0,1-Math.max(0,u-4)/30),p=Math.max(0,1-Math.max(0,Math.abs(n-50)-5)/40),g=(55*h+45*p)*Math.min(1,n/20),x=un[e].toLowerCase();return{score:d.length?Math.min(99,Math.round(g)):100,reasons:(d.length?d:["steady"]).map(m=>x+"-"+m)}}function yu(i,e){let t=i.map((l,c)=>_u(l,c,e)),n=t.map(l=>l.score),r=Math.max(...n)-Math.min(...n),s=t.flatMap(l=>l.reasons);r>=20&&s.push("uneven");let o=n.reduce((l,c)=>l+c)/un.length;return{score:o===100?100:Math.round(.89*(o-r*.15)),reasons:s,weakest:n.indexOf(Math.min(...n))}}var Mu=(i,e,t)=>{if(t.passes.length!==un.length)throw Error("Expected three passes");let n=Nl(e),r=yu(t.passes,n),{score:s,reasons:o}=r;if(t.rework){if(r.score>=90)throw Error("Edge already excellent");let a=[...t.passes];a[r.weakest]=t.rework;let l=yu(a,n);s=Math.min(l.score,r.score+Dl);let c=un[r.weakest].toLowerCase();o=[...l.reasons,"reworked-"+c,...r.reasons.filter(d=>d.startsWith(c+"-")).map(d=>"first-"+d)],s<l.score&&o.push("limited")}return{score:s,reasons:o,disposition:"continue",gradeCap:s>=90?3:s>=75?2:s>=50?1:0,valueFactor:.5+s/200}};function wu(i,e){let t=i.pending,n=yu(e,Nl(t[0].challenges.grind)),r=t.reduce((a,l)=>a+l.challenges.grind.stamina,0),s=t.reduce((a,l)=>a+l.challenges.grind.minutes,0),o=Math.ceil(r/2);return{section:n.weakest,stamina:o,minutes:Math.ceil(s/2),eligible:n.score<90&&i.stamina>=r+o}}function Vp(i,e,t,n){let r=i.shop;if(r.pending[0]?.id!==e||r.pending[0].stage!=="grind")return!1;let s=t.rework&&wu(r,t.passes);return s&&!s.eligible?!1:qo(i,e,"grind",Mu,t,()=>{s&&(ur(r,s.stamina,0,!0),hi(i,s.minutes)),n()})}function Ul(i,e){let t=n=>i.includes(e.toLowerCase()+"-"+n);return[t("angle-low")&&t("angle-high")?"angle unsteady":t("angle-low")?"angle low":t("angle-high")?"angle high":"",t("early")?"ended early":t("late")?"ended late":""].filter(Boolean).join(", ")||"steady"}function qp(i,e=!0){let{score:t,reasons:n}=i,r=t>=90?"Excellent":t>=75?"Good":t>=50?"Fair":"Rough",s=["Edge "+t+"/100",r];e&&s.push(...un.map(a=>a+" "+Ul(n,a))),n.includes("uneven")&&s.push("Uneven edge");let o=un.find(a=>n.includes("reworked-"+a.toLowerCase()));if(o){let a=n.filter(l=>l.startsWith("first-")).map(l=>l.slice(6));s.push(o+" reworked (was "+Ul(a,o)+")"),n.includes("limited")&&s.push("Gain capped at +"+Dl)}return s.join(" \xB7 ")}function Yp(i){return i&&!i.reasons.includes("automatic")?'<p class="edge-report">'+qp(i)+"</p>":""}function $p(i){if(!i||i.reasons.includes("automatic"))return"";if(i.score>=90)return" The edge is even from base to tip.";let e=un.find(r=>Ul(i.reasons,r)!=="steady");if(!e)return" I can still see where the edge was reworked.";let t=r=>i.reasons.includes(e.toLowerCase()+"-"+r),n=" at the "+e.toLowerCase();return t("early")?" The edge looks rushed"+n+".":t("late")?" You lingered too long"+n+".":" The angle wanders"+n+"."}var Wp=i=>$o(i)?Math.round(i):i<45?Math.floor(i):Math.ceil(i),Xp=(i,e)=>`
  <div class="readout">${e}<span class="${i}-text"></span></div>
  <div class="gauge"><b class="${i}"></b></div>`;function Zp(i,e,t){let n=i.pending[0],r=n.challenges.grind,s=Nl(r),o={passes:[]},a=document.createElement("dialog");a.id="grind",a.setAttribute("aria-labelledby","wheel-title"),a.innerHTML=`
    ${Us("Grind")}
    <h2 id="wheel-title"></h2>
    <div class="passes">${un.map(q=>"<div>"+q+"<span></span></div>").join("")}</div>
    <div class="scene" aria-hidden="true">
      <div class="stone"></div><div class="blank"><b></b></div><div class="glint">\u2726</div>
    </div>
    <div class="play">
      ${Xp("angle","Angle")}${Xp("time","Lift")}
      <p>Use \u2190 / \u2192 to keep the angle in the bracket. Hold Space or Contact, then release in the lift bracket. Aim for 45\u201355 on both.</p>
      <div class="keys">
        <button aria-label="Lower angle">\u2190</button>
        <button class="primary" autofocus>Contact</button>
        <button aria-label="Raise angle">\u2192</button>
      </div>
    </div>
    <p role="status"></p>
    <button class="redo" hidden></button>
    <button class="accept primary" hidden>Finish &amp; stock</button>`;let l=q=>a.querySelector(q);l("h2").textContent=e;let c=[...a.querySelectorAll(".passes div")],d=l(".play"),u=l("[role=status]"),h=l(".angle"),p=l(".time"),g=l(".blank"),x=l(".angle-text"),m=l(".time-text"),[f,y,v,_,R]=a.querySelectorAll("button"),A=0,T=0,E=0,M=0,b,S;function k(q){let me=Yo(q,s),ge=Math.max(0,Math.min(100,kl(T,A,me)));h.style.left=ge+"%",p.style.left=me+"%",g.style.transform="rotate("+(ge-50)/5+"deg)",x.textContent=Wp(ge)+" \xB7 "+($o(ge)?"Aligned":ge<45?"Raise \u2192":"\u2190 Lower"),m.textContent=Wp(me)+" \xB7 "+(b===void 0?"Ready":$o(me)?"Lift now":me<45?"Hold":"Late")}function L(q){A=q,T=[30,70,25][A],d.hidden=!1,_.hidden=R.hidden=!0,a.style.setProperty("--section",String(q)),c.forEach((me,ge)=>me.classList.toggle("current",ge===A)),c[A].querySelector("span").textContent=bu(A)>0?"Drifts \u2192":"\u2190 Drifts",u.textContent=(o.passes.length===un.length?"Rework \xB7 ":"")+un[A]+" pass \xB7 Adjust even while holding.",y.focus(),k(0)}function F(){d.hidden=!0,c[A].classList.remove("current");let q=Mu(n,r,o);if(u.textContent=qp(q,!1),R.hidden=!1,R.focus(),o.rework||q.score>=90)return;let me=wu(i,o.passes);_.hidden=!1,_.disabled=!me.eligible,_.textContent="Rework "+un[me.section]+" \xB7 +"+me.minutes+" min \xB7 "+me.stamina+" stamina",u.textContent+=me.eligible?". One retry replaces this pass, even if worse. Gain up to "+Dl+" points.":". Too little stamina for rework.",_.onclick=()=>{!_.hidden&&!_.disabled&&!o.rework&&L(me.section)}}function O(){let q=Math.max(0,performance.now()-E);k(q),q<s&&(M=requestAnimationFrame(O))}function N(q,me){d.hidden||b!==void 0||document.hidden||(b=q,E=me,S={angle:T,turns:[],lift:0},a.classList.add("holding"),O())}function X(q,me){if(d.hidden||document.hidden||T+q<0||T+q>100)return;let ge=b===void 0?0:Math.max(0,me-E);ge>=s||(T+=q,b!==void 0&&S.turns.push({at:ge,delta:q}),k(ge))}function G(){b=void 0,cancelAnimationFrame(M),a.classList.remove("holding")}function Q(){b!==void 0&&(G(),k(0),u.textContent="Contact interrupted. Hold again to restart this pass.")}function se(q,me){if(b!==q)return;if(document.hidden)return Q();G(),S.lift=Math.max(0,me-E);let ge=_u(S,A,s);c[A].querySelector("span").textContent=Ul(ge.reasons,un[A]),o.passes.length===un.length?o.rework=S:o.passes.push(S),o.passes.length<un.length?L(o.passes.length):F()}y.onpointerdown=q=>{q.button!==0||b!==void 0||(y.setPointerCapture(q.pointerId),N(q.pointerId,q.timeStamp))},y.oncontextmenu=q=>q.preventDefault(),y.onpointerup=q=>se(q.pointerId,q.timeStamp),y.onlostpointercapture=q=>{b===q.pointerId&&Q()};for(let q of[f,v]){let me=q===f?-Yr:Yr;q.onpointerdown=ge=>{ge.button===0&&X(me,ge.timeStamp)},q.onclick=ge=>{ge.detail||X(me,ge.timeStamp)}}a.oncancel=q=>q.preventDefault(),a.onkeydown=q=>{if(q.stopPropagation(),q.repeat&&(q.key===" "||q.key==="Enter"))return q.preventDefault();d.hidden||q.altKey||q.ctrlKey||q.metaKey||["ArrowLeft","ArrowRight"," "].includes(q.key)&&(q.preventDefault(),q.key===" "?N("space",q.timeStamp):X(q.key==="ArrowLeft"?-Yr:Yr,q.timeStamp))},a.onkeyup=q=>{q.key===" "&&b==="space"&&(q.preventDefault(),se("space",q.timeStamp))},window.addEventListener("blur",Q),document.addEventListener("visibilitychange",Q),R.onclick=()=>{!a.open||R.hidden||(window.removeEventListener("blur",Q),document.removeEventListener("visibilitychange",Q),a.close(),a.remove(),t(o))},document.body.append(a),a.showModal(),L(0)}var Bm=0,fh=1,Om=2;var ph=1,zm=2,Mi=3,ii=0,jt=1,Rt=2,Ki=0,Qr=1,Ji=2,mh=3,gh=4,Hm=5,br=100,Gm=101,Vm=102,Wm=103,Xm=104,qm=200,Ym=201,$m=202,Zm=203,pc=204,mc=205,jm=206,Km=207,Jm=208,Qm=209,e0=210,t0=211,n0=212,i0=213,r0=214,Bc=0,Oc=1,zc=2,es=3,Hc=4,Gc=5,Vc=6,Wc=7,Xc=0,s0=1,o0=2,Qi=0,a0=1,l0=2,c0=3,d0=4,u0=5,h0=6,f0=7,Qu="attached",p0="detached",xh=300,gs=301,xs=302,po=303,qc=304,qa=306,zt=1e3,mi=1001,_r=1002,Qt=1003,Yc=1004;var vs=1005;var fn=1006,mo=1007;var oi=1008;var wi=1009,vh=1010,yh=1011,go=1012,$c=1013,Er=1014,Hn=1015,er=1016,Zc=1017,jc=1018,xo=1020,bh=35902,_h=1021,Mh=1022,mn=1023,wh=1024,Sh=1025,io=1026,vo=1027,Kc=1028,Jc=1029,Th=1030,Qc=1031;var ed=1033,Ya=33776,$a=33777,Za=33778,ja=33779,td=35840,nd=35841,id=35842,rd=35843,sd=36196,od=37492,ad=37496,ld=37808,cd=37809,dd=37810,ud=37811,hd=37812,fd=37813,pd=37814,md=37815,gd=37816,xd=37817,vd=37818,yd=37819,bd=37820,_d=37821,Ka=36492,Md=36494,wd=36495,Ah=36283,Sd=36284,Td=36285,Ad=36286;var ts=2300,ns=2301,fc=2302,eh=2400,th=2401,nh=2402,m0=2500;var Eh=0,Ja=1,yo=2,g0=3200,x0=3201;var Ed=0,v0=1,tr="",lt="srgb",en="srgb-linear",ua="linear",_t="srgb";var Jr=7680;var ih=519,y0=512,b0=513,_0=514,Rh=515,M0=516,w0=517,S0=518,T0=519,gc=35044;var Ch="300 es",gi=2e3,ha=2001;var Xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jp=1234567,aa=Math.PI/180,is=180/Math.PI;function zn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function it(i,e,t){return Math.max(e,Math.min(t,i))}function Ih(i,e){return(i%e+e)%e}function Qx(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function e1(i,e,t){return i!==e?(t-i)/(e-i):0}function la(i,e,t){return(1-t)*i+t*e}function t1(i,e,t,n){return la(i,e,1-Math.exp(-t*n))}function n1(i,e=1){return e-Math.abs(Ih(i,e*2)-e)}function i1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function r1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function s1(i,e){return i+Math.floor(Math.random()*(e-i+1))}function o1(i,e){return i+Math.random()*(e-i)}function a1(i){return i*(.5-Math.random())}function l1(i){i!==void 0&&(jp=i);let e=jp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function c1(i){return i*aa}function d1(i){return i*is}function u1(i){return(i&i-1)===0&&i!==0}function h1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function f1(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function p1(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),d=o((e+n)/2),u=s((e-n)/2),h=o((e-n)/2),p=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*d,l*u,l*h,a*c);break;case"YZY":i.set(l*h,a*d,l*u,a*c);break;case"ZXZ":i.set(l*u,l*h,a*d,a*c);break;case"XZX":i.set(a*d,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*d,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*d,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ni(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Gn={DEG2RAD:aa,RAD2DEG:is,generateUUID:zn,clamp:it,euclideanModulo:Ih,mapLinear:Qx,inverseLerp:e1,lerp:la,damp:t1,pingpong:n1,smoothstep:i1,smootherstep:r1,randInt:s1,randFloat:o1,randFloatSpread:a1,seededRandom:l1,degToRad:c1,radToDeg:d1,isPowerOfTwo:u1,ceilPowerOfTwo:h1,floorPowerOfTwo:f1,setQuaternionFromProperEuler:p1,normalize:bt,denormalize:ni},ye=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nt=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let d=this.elements;return d[0]=e,d[1]=r,d[2]=a,d[3]=t,d[4]=s,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],u=n[7],h=n[2],p=n[5],g=n[8],x=r[0],m=r[3],f=r[6],y=r[1],v=r[4],_=r[7],R=r[2],A=r[5],T=r[8];return s[0]=o*x+a*y+l*R,s[3]=o*m+a*v+l*A,s[6]=o*f+a*_+l*T,s[1]=c*x+d*y+u*R,s[4]=c*m+d*v+u*A,s[7]=c*f+d*_+u*T,s[2]=h*x+p*y+g*R,s[5]=h*m+p*v+g*A,s[8]=h*f+p*_+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8];return t*o*d-t*a*c-n*s*d+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],u=d*o-a*c,h=a*l-d*s,p=c*s-o*l,g=t*u+n*h+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(r*c-d*n)*x,e[2]=(a*n-r*o)*x,e[3]=h*x,e[4]=(d*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Su.makeScale(e,t)),this}rotate(e){return this.premultiply(Su.makeRotation(-e)),this}translate(e,t){return this.premultiply(Su.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Su=new nt;function Ph(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ro(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function A0(){let i=ro("canvas");return i.style.display="block",i}var Kp={};function Qa(i){i in Kp||(Kp[i]=!0,console.warn(i))}function E0(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function R0(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function C0(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Jp=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qp=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function m1(){let i={enabled:!0,workingColorSpace:en,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===_t&&(r.r=Wi(r.r),r.g=Wi(r.g),r.b=Wi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(r.r=to(r.r),r.g=to(r.g),r.b=to(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===tr?ua:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[en]:{primaries:e,whitePoint:n,transfer:ua,toXYZ:Jp,fromXYZ:Qp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:lt},outputColorSpaceConfig:{drawingBufferColorSpace:lt}},[lt]:{primaries:e,whitePoint:n,transfer:_t,toXYZ:Jp,fromXYZ:Qp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:lt}}}),i}var dt=m1();function Wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function to(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Bs,xc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bs===void 0&&(Bs=ro("canvas")),Bs.width=e.width,Bs.height=e.height;let r=Bs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Bs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ro("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Wi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wi(t[n]/255)*255):t[n]=Wi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},g1=0,so=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:g1++}),this.uuid=zn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Tu(r[o].image)):s.push(Tu(r[o]))}else s=Tu(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Tu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var x1=0,Ht=class i extends Xi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=mi,r=mi,s=fn,o=oi,a=mn,l=wi,c=i.DEFAULT_ANISOTROPY,d=tr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=zn(),this.name="",this.source=new so(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zt:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case _r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zt:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case _r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=xh;Ht.DEFAULT_ANISOTROPY=1;var gt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],d=l[4],u=l[8],h=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(d-h)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,_=(p+1)/2,R=(f+1)/2,A=(d+h)/4,T=(u+x)/4,E=(g+m)/4;return v>_&&v>R?v<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(v),r=A/n,s=T/n):_>R?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=A/r,s=E/r):R<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),n=T/s,r=E/s),this.set(n,r,s,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(h-d)*(h-d));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(h-d)/y,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vc=class extends Xi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Ht(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new so(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends vc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fa=class extends Ht{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yc=class extends Ht{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],d=n[r+2],u=n[r+3],h=s[o+0],p=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u;return}if(a===1){e[t+0]=h,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==h||c!==p||d!==g){let m=1-a,f=l*h+c*p+d*g+u*x,y=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let R=Math.sqrt(v),A=Math.atan2(R,f*y);m=Math.sin(m*A)/R,a=Math.sin(a*A)/R}let _=a*y;if(l=l*m+h*_,c=c*m+p*_,d=d*m+g*_,u=u*m+x*_,m===1-a){let R=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=R,c*=R,d*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],d=n[r+3],u=s[o],h=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+d*u+l*p-c*h,e[t+1]=l*g+d*h+c*u-a*p,e[t+2]=c*g+d*p+a*h-l*u,e[t+3]=d*g-a*u-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(r/2),u=a(s/2),h=l(n/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=h*d*u+c*p*g,this._y=c*p*u-h*d*g,this._z=c*d*g+h*p*u,this._w=c*d*u-h*p*g;break;case"YXZ":this._x=h*d*u+c*p*g,this._y=c*p*u-h*d*g,this._z=c*d*g-h*p*u,this._w=c*d*u+h*p*g;break;case"ZXY":this._x=h*d*u-c*p*g,this._y=c*p*u+h*d*g,this._z=c*d*g+h*p*u,this._w=c*d*u-h*p*g;break;case"ZYX":this._x=h*d*u-c*p*g,this._y=c*p*u+h*d*g,this._z=c*d*g-h*p*u,this._w=c*d*u+h*p*g;break;case"YZX":this._x=h*d*u+c*p*g,this._y=c*p*u+h*d*g,this._z=c*d*g-h*p*u,this._w=c*d*u-h*p*g;break;case"XZY":this._x=h*d*u-c*p*g,this._y=c*p*u-h*d*g,this._z=c*d*g+h*p*u,this._w=c*d*u+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],d=t[6],u=t[10],h=n+a+u;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(d-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(d-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+d)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+o*a+r*c-s*l,this._y=r*d+o*l+s*a-n*c,this._z=s*d+o*c+n*l-r*a,this._w=o*d-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),d=Math.atan2(c,a),u=Math.sin((1-t)*d)/c,h=Math.sin(t*d)/c;return this._w=o*u+this._w*h,this._x=n*u+this._x*h,this._y=r*u+this._y*h,this._z=s*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(em.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(em.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),d=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+l*c+o*u-a*d,this.y=n+l*d+a*c-s*u,this.z=r+l*u+s*d-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Au.copy(this).projectOnVector(e),this.sub(Au)}reflect(e){return this.sub(Au.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Au=new U,em=new pn,tn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Qn):Qn.fromBufferAttribute(s,o),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fl.copy(n.boundingBox)),Fl.applyMatrix4(e.matrixWorld),this.union(Fl)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zo),Bl.subVectors(this.max,Zo),Os.subVectors(e.a,Zo),zs.subVectors(e.b,Zo),Hs.subVectors(e.c,Zo),pr.subVectors(zs,Os),mr.subVectors(Hs,zs),$r.subVectors(Os,Hs);let t=[0,-pr.z,pr.y,0,-mr.z,mr.y,0,-$r.z,$r.y,pr.z,0,-pr.x,mr.z,0,-mr.x,$r.z,0,-$r.x,-pr.y,pr.x,0,-mr.y,mr.x,0,-$r.y,$r.x,0];return!Eu(t,Os,zs,Hs,Bl)||(t=[1,0,0,0,1,0,0,0,1],!Eu(t,Os,zs,Hs,Bl))?!1:(Ol.crossVectors(pr,mr),t=[Ol.x,Ol.y,Ol.z],Eu(t,Os,zs,Hs,Bl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ni=[new U,new U,new U,new U,new U,new U,new U,new U],Qn=new U,Fl=new tn,Os=new U,zs=new U,Hs=new U,pr=new U,mr=new U,$r=new U,Zo=new U,Bl=new U,Ol=new U,Zr=new U;function Eu(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Zr.fromArray(i,s);let a=r.x*Math.abs(Zr.x)+r.y*Math.abs(Zr.y)+r.z*Math.abs(Zr.z),l=e.dot(Zr),c=t.dot(Zr),d=n.dot(Zr);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}var v1=new tn,jo=new U,Ru=new U,_n=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):v1.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jo.subVectors(e,this.center);let t=jo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(jo,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ru.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jo.copy(e.center).add(Ru)),this.expandByPoint(jo.copy(e.center).sub(Ru))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ui=new U,Cu=new U,zl=new U,gr=new U,Iu=new U,Hl=new U,Pu=new U,rs=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Cu.copy(e).add(t).multiplyScalar(.5),zl.copy(t).sub(e).normalize(),gr.copy(this.origin).sub(Cu);let s=e.distanceTo(t)*.5,o=-this.direction.dot(zl),a=gr.dot(this.direction),l=-gr.dot(zl),c=gr.lengthSq(),d=Math.abs(1-o*o),u,h,p,g;if(d>0)if(u=o*l-a,h=o*a-l,g=s*d,u>=0)if(h>=-g)if(h<=g){let x=1/d;u*=x,h*=x,p=u*(u+o*h+2*a)+h*(o*u+h+2*l)+c}else h=s,u=Math.max(0,-(o*h+a)),p=-u*u+h*(h+2*l)+c;else h=-s,u=Math.max(0,-(o*h+a)),p=-u*u+h*(h+2*l)+c;else h<=-g?(u=Math.max(0,-(-o*s+a)),h=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+h*(h+2*l)+c):h<=g?(u=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+c):(u=Math.max(0,-(o*s+a)),h=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+h*(h+2*l)+c);else h=o>0?-s:s,u=Math.max(0,-(o*h+a)),p=-u*u+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Cu).addScaledVector(zl,h),p}intersectSphere(e,t){Ui.subVectors(e.center,this.origin);let n=Ui.dot(this.direction),r=Ui.dot(Ui)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),d>=0?(s=(e.min.y-h.y)*d,o=(e.max.y-h.y)*d):(s=(e.max.y-h.y)*d,o=(e.min.y-h.y)*d),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(a=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,n,r,s){Iu.subVectors(t,e),Hl.subVectors(n,e),Pu.crossVectors(Iu,Hl);let o=this.direction.dot(Pu),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gr.subVectors(this.origin,e);let l=a*this.direction.dot(Hl.crossVectors(gr,Hl));if(l<0)return null;let c=a*this.direction.dot(Iu.cross(gr));if(c<0||l+c>o)return null;let d=-a*gr.dot(Pu);return d<0?null:this.at(d/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tt=class i{constructor(e,t,n,r,s,o,a,l,c,d,u,h,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,d,u,h,p,g,x,m)}set(e,t,n,r,s,o,a,l,c,d,u,h,p,g,x,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=d,f[10]=u,f[14]=h,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Gs.setFromMatrixColumn(e,0).length(),s=1/Gs.setFromMatrixColumn(e,1).length(),o=1/Gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),d=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let h=o*d,p=o*u,g=a*d,x=a*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=h-x*c,t[9]=-a*l,t[2]=x-h*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*d,p=l*u,g=c*d,x=c*u;t[0]=h+x*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*d,t[9]=-a,t[2]=p*a-g,t[6]=x+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*d,p=l*u,g=c*d,x=c*u;t[0]=h-x*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*d,t[9]=x-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*d,p=o*u,g=a*d,x=a*u;t[0]=l*d,t[4]=g*c-p,t[8]=h*c+x,t[1]=l*u,t[5]=x*c+h,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*d,t[4]=x-h*u,t[8]=g*u+p,t[1]=u,t[5]=o*d,t[9]=-a*d,t[2]=-c*d,t[6]=p*u+g,t[10]=h-x*u}else if(e.order==="XZY"){let h=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=h*u+x,t[5]=o*d,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*d,t[10]=x*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(y1,e,b1)}lookAt(e,t,n){let r=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),xr.crossVectors(n,Cn),xr.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),xr.crossVectors(n,Cn)),xr.normalize(),Gl.crossVectors(Cn,xr),r[0]=xr.x,r[4]=Gl.x,r[8]=Cn.x,r[1]=xr.y,r[5]=Gl.y,r[9]=Cn.y,r[2]=xr.z,r[6]=Gl.z,r[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],u=n[5],h=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],y=n[3],v=n[7],_=n[11],R=n[15],A=r[0],T=r[4],E=r[8],M=r[12],b=r[1],S=r[5],k=r[9],L=r[13],F=r[2],O=r[6],N=r[10],X=r[14],G=r[3],Q=r[7],se=r[11],q=r[15];return s[0]=o*A+a*b+l*F+c*G,s[4]=o*T+a*S+l*O+c*Q,s[8]=o*E+a*k+l*N+c*se,s[12]=o*M+a*L+l*X+c*q,s[1]=d*A+u*b+h*F+p*G,s[5]=d*T+u*S+h*O+p*Q,s[9]=d*E+u*k+h*N+p*se,s[13]=d*M+u*L+h*X+p*q,s[2]=g*A+x*b+m*F+f*G,s[6]=g*T+x*S+m*O+f*Q,s[10]=g*E+x*k+m*N+f*se,s[14]=g*M+x*L+m*X+f*q,s[3]=y*A+v*b+_*F+R*G,s[7]=y*T+v*S+_*O+R*Q,s[11]=y*E+v*k+_*N+R*se,s[15]=y*M+v*L+_*X+R*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],d=e[2],u=e[6],h=e[10],p=e[14],g=e[3],x=e[7],m=e[11],f=e[15];return g*(+s*l*u-r*c*u-s*a*h+n*c*h+r*a*p-n*l*p)+x*(+t*l*p-t*c*h+s*o*h-r*o*p+r*c*d-s*l*d)+m*(+t*c*u-t*a*p-s*o*u+n*o*p+s*a*d-n*c*d)+f*(-r*a*d-t*l*u+t*a*h+r*o*u-n*o*h+n*l*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],d=e[8],u=e[9],h=e[10],p=e[11],g=e[12],x=e[13],m=e[14],f=e[15],y=u*m*c-x*h*c+x*l*p-a*m*p-u*l*f+a*h*f,v=g*h*c-d*m*c-g*l*p+o*m*p+d*l*f-o*h*f,_=d*x*c-g*u*c+g*a*p-o*x*p-d*a*f+o*u*f,R=g*u*l-d*x*l-g*a*h+o*x*h+d*a*m-o*u*m,A=t*y+n*v+r*_+s*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/A;return e[0]=y*T,e[1]=(x*h*s-u*m*s-x*r*p+n*m*p+u*r*f-n*h*f)*T,e[2]=(a*m*s-x*l*s+x*r*c-n*m*c-a*r*f+n*l*f)*T,e[3]=(u*l*s-a*h*s-u*r*c+n*h*c+a*r*p-n*l*p)*T,e[4]=v*T,e[5]=(d*m*s-g*h*s+g*r*p-t*m*p-d*r*f+t*h*f)*T,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*f-t*l*f)*T,e[7]=(o*h*s-d*l*s+d*r*c-t*h*c-o*r*p+t*l*p)*T,e[8]=_*T,e[9]=(g*u*s-d*x*s-g*n*p+t*x*p+d*n*f-t*u*f)*T,e[10]=(o*x*s-g*a*s+g*n*c-t*x*c-o*n*f+t*a*f)*T,e[11]=(d*a*s-o*u*s-d*n*c+t*u*c+o*n*p-t*a*p)*T,e[12]=R*T,e[13]=(d*x*r-g*u*r+g*n*h-t*x*h-d*n*m+t*u*m)*T,e[14]=(g*a*r-o*x*r-g*n*l+t*x*l+o*n*m-t*a*m)*T,e[15]=(o*u*r-d*a*r+d*n*l-t*u*l-o*n*h+t*a*h)*T,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,d=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,d*a+n,d*l-r*o,0,c*l-r*a,d*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,d=o+o,u=a+a,h=s*c,p=s*d,g=s*u,x=o*d,m=o*u,f=a*u,y=l*c,v=l*d,_=l*u,R=n.x,A=n.y,T=n.z;return r[0]=(1-(x+f))*R,r[1]=(p+_)*R,r[2]=(g-v)*R,r[3]=0,r[4]=(p-_)*A,r[5]=(1-(h+f))*A,r[6]=(m+y)*A,r[7]=0,r[8]=(g+v)*T,r[9]=(m-y)*T,r[10]=(1-(h+x))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Gs.set(r[0],r[1],r[2]).length(),o=Gs.set(r[4],r[5],r[6]).length(),a=Gs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ei.copy(this);let c=1/s,d=1/o,u=1/a;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=d,ei.elements[5]*=d,ei.elements[6]*=d,ei.elements[8]*=u,ei.elements[9]*=u,ei.elements[10]*=u,t.setFromRotationMatrix(ei),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=gi){let l=this.elements,c=2*s/(t-e),d=2*s/(n-r),u=(t+e)/(t-e),h=(n+r)/(n-r),p,g;if(a===gi)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===ha)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=gi){let l=this.elements,c=1/(t-e),d=1/(n-r),u=1/(o-s),h=(t+e)*c,p=(n+r)*d,g,x;if(a===gi)g=(o+s)*u,x=-2*u;else if(a===ha)g=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Gs=new U,ei=new tt,y1=new U(0,0,0),b1=new U(1,1,1),xr=new U,Gl=new U,Cn=new U,tm=new tt,nm=new pn,Mn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],d=r[9],u=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return tm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(tm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return nm.setFromEuler(this),this.setFromQuaternion(nm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var pa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_1=0,im=new U,Vs=new pn,Fi=new tt,Vl=new U,Ko=new U,M1=new U,w1=new pn,rm=new U(1,0,0),sm=new U(0,1,0),om=new U(0,0,1),am={type:"added"},S1={type:"removed"},Ws={type:"childadded",child:null},Lu={type:"childremoved",child:null},St=class i extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Mn,n=new pn,r=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new tt},normalMatrix:{value:new nt}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.premultiply(Vs),this}rotateX(e){return this.rotateOnAxis(rm,e)}rotateY(e){return this.rotateOnAxis(sm,e)}rotateZ(e){return this.rotateOnAxis(om,e)}translateOnAxis(e,t){return im.copy(e).applyQuaternion(this.quaternion),this.position.add(im.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rm,e)}translateY(e){return this.translateOnAxis(sm,e)}translateZ(e){return this.translateOnAxis(om,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vl.copy(e):Vl.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Ko,Vl,this.up):Fi.lookAt(Vl,Ko,this.up),this.quaternion.setFromRotationMatrix(Fi),r&&(Fi.extractRotation(r.matrixWorld),Vs.setFromRotationMatrix(Fi),this.quaternion.premultiply(Vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(am),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(S1),Lu.child=e,this.dispatchEvent(Lu),Lu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(am),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,e,M1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,w1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),d=o(e.images),u=o(e.shapes),h=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let d=a[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};St.DEFAULT_UP=new U(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new U,Bi=new U,ku=new U,Oi=new U,Xs=new U,qs=new U,lm=new U,Du=new U,Nu=new U,Uu=new U,Fu=new gt,Bu=new gt,Ou=new gt,Hi=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ti.subVectors(e,t),r.cross(ti);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ti.subVectors(r,t),Bi.subVectors(n,t),ku.subVectors(e,t);let o=ti.dot(ti),a=ti.dot(Bi),l=ti.dot(ku),c=Bi.dot(Bi),d=Bi.dot(ku),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let h=1/u,p=(c*l-a*d)*h,g=(o*d-a*l)*h;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Oi.x),l.addScaledVector(o,Oi.y),l.addScaledVector(a,Oi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Fu.setScalar(0),Bu.setScalar(0),Ou.setScalar(0),Fu.fromBufferAttribute(e,t),Bu.fromBufferAttribute(e,n),Ou.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Fu,s.x),o.addScaledVector(Bu,s.y),o.addScaledVector(Ou,s.z),o}static isFrontFacing(e,t,n,r){return ti.subVectors(n,t),Bi.subVectors(e,t),ti.cross(Bi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),ti.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Xs.subVectors(r,n),qs.subVectors(s,n),Du.subVectors(e,n);let l=Xs.dot(Du),c=qs.dot(Du);if(l<=0&&c<=0)return t.copy(n);Nu.subVectors(e,r);let d=Xs.dot(Nu),u=qs.dot(Nu);if(d>=0&&u<=d)return t.copy(r);let h=l*u-d*c;if(h<=0&&l>=0&&d<=0)return o=l/(l-d),t.copy(n).addScaledVector(Xs,o);Uu.subVectors(e,s);let p=Xs.dot(Uu),g=qs.dot(Uu);if(g>=0&&p<=g)return t.copy(s);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(qs,a);let m=d*g-p*u;if(m<=0&&u-d>=0&&p-g>=0)return lm.subVectors(s,r),a=(u-d)/(u-d+(p-g)),t.copy(r).addScaledVector(lm,a);let f=1/(m+x+h);return o=x*f,a=h*f,t.copy(n).addScaledVector(Xs,o).addScaledVector(qs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},I0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vr={h:0,s:0,l:0},Wl={h:0,s:0,l:0};function zu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=dt.workingColorSpace){if(e=Ih(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=zu(o,s,e+1/3),this.g=zu(o,s,e),this.b=zu(o,s,e-1/3)}return dt.toWorkingColorSpace(this,r),this}setStyle(e,t=lt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=lt){let n=I0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}copyLinearToSRGB(e){return this.r=to(e.r),this.g=to(e.g),this.b=to(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=lt){return dt.fromWorkingColorSpace(on.copy(this),e),Math.round(it(on.r*255,0,255))*65536+Math.round(it(on.g*255,0,255))*256+Math.round(it(on.b*255,0,255))}getHexString(e=lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.fromWorkingColorSpace(on.copy(this),t);let n=on.r,r=on.g,s=on.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,d=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=d<=.5?u/(o+a):u/(2-o-a),o){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=dt.workingColorSpace){return dt.fromWorkingColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=lt){dt.fromWorkingColorSpace(on.copy(this),e);let t=on.r,n=on.g,r=on.b;return e!==lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(vr),this.setHSL(vr.h+e,vr.s+t,vr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vr),e.getHSL(Wl);let n=la(vr.h,Wl.h,t),r=la(vr.s,Wl.s,t),s=la(vr.l,Wl.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Ge;Ge.NAMES=I0;var T1=0,an=class extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:T1++}),this.uuid=zn(),this.name="",this.type="Material",this.blending=Qr,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pc,this.blendDst=mc,this.blendEquation=br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jr,this.stencilZFail=Jr,this.stencilZPass=Jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qr&&(n.blending=this.blending),this.side!==ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pc&&(n.blendSrc=this.blendSrc),this.blendDst!==mc&&(n.blendDst=this.blendDst),this.blendEquation!==br&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ih&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Jr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Jr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Jr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ut=class extends an{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gi=A1();function A1(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,r[l]=24,r[l|256]=24):(n[l]=31744,n[l|256]=64512,r[l]=13,r[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,d=0;for(;(c&8388608)===0;)c<<=1,d-=8388608;c&=-8388609,d+=947912704,s[l]=c|d}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function E1(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=it(i,-65504,65504),Gi.floatView[0]=i;let e=Gi.uint32View[0],t=e>>23&511;return Gi.baseTable[t]+((e&8388607)>>Gi.shiftTable[t])}function R1(i){let e=i>>10;return Gi.uint32View[0]=Gi.mantissaTable[Gi.offsetTable[e]+(i&1023)]+Gi.exponentTable[e],Gi.floatView[0]}var ma=class{static toHalfFloat(e){return E1(e)}static fromHalfFloat(e){return R1(e)}},Ft=new U,Xl=new ye,C1=0,Dt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:C1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=gc,this.updateRanges=[],this.gpuType=Hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xl.fromBufferAttribute(this,t),Xl.applyMatrix3(e),this.setXY(t,Xl.x,Xl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ni(t,this.array)),t}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ni(t,this.array)),t}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ni(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ni(t,this.array)),t}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),r=bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),r=bt(r,this.array),s=bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gc&&(e.usage=this.usage),e}};var ga=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var xa=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ve=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},I1=0,On=new tt,Hu=new St,Ys=new U,In=new tn,Jo=new tn,Yt=new U,at=class i extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:I1++}),this.uuid=zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ph(e)?xa:ga)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new nt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,n){return On.makeTranslation(e,t,n),this.applyMatrix4(On),this}scale(e,t,n){return On.makeScale(e,t,n),this.applyMatrix4(On),this}lookAt(e){return Hu.lookAt(e),Hu.updateMatrix(),this.applyMatrix4(Hu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ve(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];In.setFromBufferAttribute(s),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Jo.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(In.min,Jo.min),In.expandByPoint(Yt),Yt.addVectors(In.max,Jo.max),In.expandByPoint(Yt)):(In.expandByPoint(Jo.min),In.expandByPoint(Jo.max))}In.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Yt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Yt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)Yt.fromBufferAttribute(a,c),l&&(Ys.fromBufferAttribute(e,c),Yt.add(Ys)),r=Math.max(r,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new U,l[E]=new U;let c=new U,d=new U,u=new U,h=new ye,p=new ye,g=new ye,x=new U,m=new U;function f(E,M,b){c.fromBufferAttribute(n,E),d.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),h.fromBufferAttribute(s,E),p.fromBufferAttribute(s,M),g.fromBufferAttribute(s,b),d.sub(c),u.sub(c),p.sub(h),g.sub(h);let S=1/(p.x*g.y-g.x*p.y);isFinite(S)&&(x.copy(d).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(S),m.copy(u).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(S),a[E].add(x),a[M].add(x),a[b].add(x),l[E].add(m),l[M].add(m),l[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let E=0,M=y.length;E<M;++E){let b=y[E],S=b.start,k=b.count;for(let L=S,F=S+k;L<F;L+=3)f(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let v=new U,_=new U,R=new U,A=new U;function T(E){R.fromBufferAttribute(r,E),A.copy(R);let M=a[E];v.copy(M),v.sub(R.multiplyScalar(R.dot(M))).normalize(),_.crossVectors(A,M);let S=_.dot(l[E])<0?-1:1;o.setXYZW(E,v.x,v.y,v.z,S)}for(let E=0,M=y.length;E<M;++E){let b=y[E],S=b.start,k=b.count;for(let L=S,F=S+k;L<F;L+=3)T(e.getX(L+0)),T(e.getX(L+1)),T(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let r=new U,s=new U,o=new U,a=new U,l=new U,c=new U,d=new U,u=new U;if(e)for(let h=0,p=e.count;h<p;h+=3){let g=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),d.subVectors(o,s),u.subVectors(r,s),d.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(d),l.add(d),c.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),d.subVectors(o,s),u.subVectors(r,s),d.cross(u),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,l){let c=a.array,d=a.itemSize,u=a.normalized,h=new c.constructor(l.length*d),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*d;for(let f=0;f<d;f++)h[g++]=c[p++]}return new Dt(h,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let d=0,u=c.length;d<u;d++){let h=c[d],p=e(h,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){let p=c[u];d.push(p.toJSON(e.data))}d.length>0&&(r[l]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let d=r[c];this.setAttribute(c,d.clone(t))}let s=e.morphAttributes;for(let c in s){let d=[],u=s[c];for(let h=0,p=u.length;h<p;h++)d.push(u[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,d=o.length;c<d;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},cm=new tt,jr=new rs,ql=new _n,dm=new U,Yl=new U,$l=new U,Zl=new U,Gu=new U,jl=new U,um=new U,Kl=new U,Qe=class extends St{constructor(e=new at,t=new ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){jl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let d=a[l],u=s[l];d!==0&&(Gu.fromBufferAttribute(u,e),o?jl.addScaledVector(Gu,d):jl.addScaledVector(Gu.sub(t),d))}t.add(jl)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ql.copy(n.boundingSphere),ql.applyMatrix4(s),jr.copy(e.ray).recast(e.near),!(ql.containsPoint(jr.origin)===!1&&(jr.intersectSphere(ql,dm)===null||jr.origin.distanceToSquared(dm)>(e.far-e.near)**2))&&(cm.copy(s).invert(),jr.copy(e.ray).applyMatrix4(cm),!(n.boundingBox!==null&&jr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,jr)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,u=s.attributes.normal,h=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let m=h[g],f=o[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,R=v;_<R;_+=3){let A=a.getX(_),T=a.getX(_+1),E=a.getX(_+2);r=Jl(this,f,e,n,c,d,u,A,T,E),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let y=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);r=Jl(this,o,e,n,c,d,u,y,v,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let m=h[g],f=o[m.materialIndex],y=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=y,R=v;_<R;_+=3){let A=_,T=_+1,E=_+2;r=Jl(this,f,e,n,c,d,u,A,T,E),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let y=m,v=m+1,_=m+2;r=Jl(this,o,e,n,c,d,u,y,v,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function P1(i,e,t,n,r,s,o,a){let l;if(e.side===jt?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===ii,a),l===null)return null;Kl.copy(a),Kl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Kl);return c<t.near||c>t.far?null:{distance:c,point:Kl.clone(),object:i}}function Jl(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Yl),i.getVertexPosition(l,$l),i.getVertexPosition(c,Zl);let d=P1(i,e,t,n,Yl,$l,Zl,um);if(d){let u=new U;Hi.getBarycoord(um,Yl,$l,Zl,u),r&&(d.uv=Hi.getInterpolatedAttribute(r,a,l,c,u,new ye)),s&&(d.uv1=Hi.getInterpolatedAttribute(s,a,l,c,u,new ye)),o&&(d.normal=Hi.getInterpolatedAttribute(o,a,l,c,u,new U),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new U,materialIndex:0};Hi.getNormal(Yl,$l,Zl,h.normal),d.face=h,d.barycoord=u}return d}var nn=class i extends at{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],d=[],u=[],h=0,p=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(u,2));function g(x,m,f,y,v,_,R,A,T,E,M){let b=_/T,S=R/E,k=_/2,L=R/2,F=A/2,O=T+1,N=E+1,X=0,G=0,Q=new U;for(let se=0;se<N;se++){let q=se*S-L;for(let me=0;me<O;me++){let ge=me*b-k;Q[x]=ge*y,Q[m]=q*v,Q[f]=F,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[m]=0,Q[f]=A>0?1:-1,d.push(Q.x,Q.y,Q.z),u.push(me/T),u.push(1-se/E),X+=1}}for(let se=0;se<E;se++)for(let q=0;q<T;q++){let me=h+q+O*se,ge=h+q+O*(se+1),ee=h+(q+1)+O*(se+1),ne=h+(q+1)+O*se;l.push(me,ge,ne),l.push(ge,ee,ne),G+=6}a.addGroup(p,G,M),p+=G,h+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ys(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function ln(i){let e={};for(let t=0;t<i.length;t++){let n=ys(i[t]);for(let r in n)e[r]=n[r]}return e}function L1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Lh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var P0={clone:ys,merge:ln},k1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,D1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gt=class extends an{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=k1,this.fragmentShader=D1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ys(e.uniforms),this.uniformsGroups=L1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},va=class extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=gi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},yr=new U,hm=new ye,fm=new ye,Bt=class extends va{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(aa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return is*2*Math.atan(Math.tan(aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yr.x,yr.y).multiplyScalar(-e/yr.z),yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yr.x,yr.y).multiplyScalar(-e/yr.z)}getViewSize(e,t){return this.getViewBounds(e,hm,fm),t.subVectors(fm,hm)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(aa*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},$s=-90,Zs=1,bc=class extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Bt($s,Zs,e,t);r.layers=this.layers,this.add(r);let s=new Bt($s,Zs,e,t);s.layers=this.layers,this.add(s);let o=new Bt($s,Zs,e,t);o.layers=this.layers,this.add(o);let a=new Bt($s,Zs,e,t);a.layers=this.layers,this.add(a);let l=new Bt($s,Zs,e,t);l.layers=this.layers,this.add(l);let c=new Bt($s,Zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===gi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ha)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,d),e.setRenderTarget(u,h,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ya=class extends Ht{constructor(e=[],t=gs,n,r,s,o,a,l,c,d){super(e,t,n,r,s,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_c=class extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ya(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:fn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new nn(5,5,5),s=new Gt({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:Ki});s.uniforms.tEquirect.value=t;let o=new Qe(r,s),a=t.minFilter;return t.minFilter===oi&&(t.minFilter=fn),new bc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},xt=class extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}},N1={type:"move"},oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(N1)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new xt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ss=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var os=class extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},as=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=gc,this.updateRanges=[],this.version=0,this.uuid=zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},hn=new U,Mr=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ni(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ni(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ni(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ni(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),r=bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),r=bt(r,this.array),s=bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},wr=class extends an{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},js,Qo=new U,Ks=new U,Js=new U,Qs=new ye,ea=new ye,L0=new tt,Ql=new U,ta=new U,ec=new U,pm=new ye,Vu=new ye,mm=new ye,ls=class extends St{constructor(e=new wr){if(super(),this.isSprite=!0,this.type="Sprite",js===void 0){js=new at;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new as(t,5);js.setIndex([0,1,2,0,2,3]),js.setAttribute("position",new Mr(n,3,0,!1)),js.setAttribute("uv",new Mr(n,2,3,!1))}this.geometry=js,this.material=e,this.center=new ye(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ks.setFromMatrixScale(this.matrixWorld),L0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Js.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ks.multiplyScalar(-Js.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;tc(Ql.set(-.5,-.5,0),Js,o,Ks,r,s),tc(ta.set(.5,-.5,0),Js,o,Ks,r,s),tc(ec.set(.5,.5,0),Js,o,Ks,r,s),pm.set(0,0),Vu.set(1,0),mm.set(1,1);let a=e.ray.intersectTriangle(Ql,ta,ec,!1,Qo);if(a===null&&(tc(ta.set(-.5,.5,0),Js,o,Ks,r,s),Vu.set(0,1),a=e.ray.intersectTriangle(Ql,ec,ta,!1,Qo),a===null))return;let l=e.ray.origin.distanceTo(Qo);l<e.near||l>e.far||t.push({distance:l,point:Qo.clone(),uv:Hi.getInterpolation(Qo,Ql,ta,ec,pm,Vu,mm,new ye),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function tc(i,e,t,n,r,s){Qs.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(ea.x=s*Qs.x-r*Qs.y,ea.y=r*Qs.x+s*Qs.y):ea.copy(Qs),i.copy(e),i.x+=ea.x,i.y+=ea.y,i.applyMatrix4(L0)}var gm=new U,xm=new gt,vm=new gt,U1=new U,ym=new tt,nc=new U,Wu=new _n,bm=new tt,Xu=new rs,ba=class extends Qe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Qu,this.bindMatrix=new tt,this.bindMatrixInverse=new tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new tn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,nc),this.boundingBox.expandByPoint(nc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new _n),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,nc),this.boundingSphere.expandByPoint(nc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wu.copy(this.boundingSphere),Wu.applyMatrix4(r),e.ray.intersectsSphere(Wu)!==!1&&(bm.copy(r).invert(),Xu.copy(e.ray).applyMatrix4(bm),!(this.boundingBox!==null&&Xu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Xu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new gt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Qu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===p0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;xm.fromBufferAttribute(r.attributes.skinIndex,e),vm.fromBufferAttribute(r.attributes.skinWeight,e),gm.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=vm.getComponent(s);if(o!==0){let a=xm.getComponent(s);ym.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(U1.copy(gm).applyMatrix4(ym),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},ao=class extends St{constructor(){super(),this.isBone=!0,this.type="Bone"}},cs=class extends Ht{constructor(e=null,t=1,n=1,r,s,o,a,l,c=Qt,d=Qt,u,h){super(null,o,a,l,c,d,r,s,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_m=new tt,F1=new tt,_a=class i{constructor(e=[],t=[]){this.uuid=zn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new tt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new tt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:F1;_m.multiplyMatrices(a,t[s]),_m.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new cs(t,e,e,mn,Hn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new ao),this.bones.push(o),this.boneInverses.push(new tt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Sr=class extends Dt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},eo=new tt,Mm=new tt,ic=[],wm=new tn,B1=new tt,na=new Qe,ia=new _n,Ma=class extends Qe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Sr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,B1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,eo),wm.copy(e.boundingBox).applyMatrix4(eo),this.boundingBox.union(wm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _n),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,eo),ia.copy(e.boundingSphere).applyMatrix4(eo),this.boundingSphere.union(ia)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(na.geometry=this.geometry,na.material=this.material,na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ia.copy(this.boundingSphere),ia.applyMatrix4(n),e.ray.intersectsSphere(ia)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,eo),Mm.multiplyMatrices(n,eo),na.matrixWorld=Mm,na.raycast(e,ic);for(let o=0,a=ic.length;o<a;o++){let l=ic[o];l.instanceId=s,l.object=this,t.push(l)}ic.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Sr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new cs(new Float32Array(r*this.count),r,this.count,Kc,Hn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},qu=new U,O1=new U,z1=new nt,pi=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=qu.subVectors(n,t).cross(O1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(qu),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||z1.getNormalMatrix(e),r=this.coplanarPoint(qu).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Kr=new _n,rc=new U,lo=class{constructor(e=new pi,t=new pi,n=new pi,r=new pi,s=new pi,o=new pi){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gi){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],d=r[5],u=r[6],h=r[7],p=r[8],g=r[9],x=r[10],m=r[11],f=r[12],y=r[13],v=r[14],_=r[15];if(n[0].setComponents(l-s,h-c,m-p,_-f).normalize(),n[1].setComponents(l+s,h+c,m+p,_+f).normalize(),n[2].setComponents(l+o,h+d,m+g,_+y).normalize(),n[3].setComponents(l-o,h-d,m-g,_-y).normalize(),n[4].setComponents(l-a,h-u,m-x,_-v).normalize(),t===gi)n[5].setComponents(l+a,h+u,m+x,_+v).normalize();else if(t===ha)n[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Kr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Kr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Kr)}intersectsSprite(e){return Kr.center.set(0,0,0),Kr.radius=.7071067811865476,Kr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Kr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(rc.x=r.normal.x>0?e.max.x:e.min.x,rc.y=r.normal.y>0?e.max.y:e.min.y,rc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(rc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var co=class extends an{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Mc=new U,wc=new U,Sm=new tt,ra=new rs,sc=new _n,Yu=new U,Tm=new U,ds=class extends St{constructor(e=new at,t=new co){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Mc.fromBufferAttribute(t,r-1),wc.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Mc.distanceTo(wc);e.setAttribute("lineDistance",new Ve(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sc.copy(n.boundingSphere),sc.applyMatrix4(r),sc.radius+=s,e.ray.intersectsSphere(sc)===!1)return;Sm.copy(r).invert(),ra.copy(e.ray).applyMatrix4(Sm);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=n.index,h=n.attributes.position;if(d!==null){let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let f=d.getX(x),y=d.getX(x+1),v=oc(this,e,ra,l,f,y,x);v&&t.push(v)}if(this.isLineLoop){let x=d.getX(g-1),m=d.getX(p),f=oc(this,e,ra,l,x,m,g-1);f&&t.push(f)}}else{let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let f=oc(this,e,ra,l,x,x+1,x);f&&t.push(f)}if(this.isLineLoop){let x=oc(this,e,ra,l,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function oc(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(Mc.fromBufferAttribute(a,r),wc.fromBufferAttribute(a,s),t.distanceSqToSegment(Mc,wc,Yu,Tm)>n)return;Yu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Yu);if(!(c<e.near||c>e.far))return{distance:c,point:Tm.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Am=new U,Em=new U,wa=class extends ds{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Am.fromBufferAttribute(t,r),Em.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Am.distanceTo(Em);e.setAttribute("lineDistance",new Ve(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Sa=class extends ds{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ri=class extends an{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Rm=new tt,rh=new rs,ac=new _n,lc=new U,xi=class extends St{constructor(e=new at,t=new ri){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ac.copy(n.boundingSphere),ac.applyMatrix4(r),ac.radius+=s,e.ray.intersectsSphere(ac)===!1)return;Rm.copy(r).invert(),rh.copy(e.ray).applyMatrix4(Rm);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=h,x=p;g<x;g++){let m=c.getX(g);lc.fromBufferAttribute(u,m),Cm(lc,m,l,r,e,t,this)}}else{let h=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=h,x=p;g<x;g++)lc.fromBufferAttribute(u,g),Cm(lc,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Cm(i,e,t,n,r,s,o){let a=rh.distanceSqToPoint(i);if(a<t){let l=new U;rh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Pn=class extends Ht{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},us=class extends Ht{constructor(e,t,n=Er,r,s,o,a=Qt,l=Qt,c,d=io){if(d!==io&&d!==vo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,r,s,o,a,l,d,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new so(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let d=n[r],h=n[r+1]-d,p=(o-d)/h;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new ye:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],s=[],o=[],a=new U,l=new tt;for(let p=0;p<=e;p++){let g=p/e;r[p]=this.getTangentAt(g,new U)}s[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,d=Math.abs(r[0].x),u=Math.abs(r[0].y),h=Math.abs(r[0].z);d<=c&&(c=d,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(it(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(it(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},uo=class extends Ln{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ye){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*d-p*u+this.aX,c=h*u+p*d+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Sc=class extends uo{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function kh(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,d,u){let h=(o-s)/c-(a-s)/(c+d)+(a-o)/d,p=(a-o)/d-(l-o)/(d+u)+(l-a)/u;h*=d,p*=d,r(o,a,h,p)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var cc=new U,$u=new kh,Zu=new kh,ju=new kh,Tr=class extends Ln{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,d;this.closed||a>0?c=r[(a-1)%s]:(cc.subVectors(r[0],r[1]).add(r[0]),c=cc);let u=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?d=r[(a+2)%s]:(cc.subVectors(r[s-1],r[s-2]).add(r[s-1]),d=cc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(h),p),m=Math.pow(h.distanceToSquared(d),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),$u.initNonuniformCatmullRom(c.x,u.x,h.x,d.x,g,x,m),Zu.initNonuniformCatmullRom(c.y,u.y,h.y,d.y,g,x,m),ju.initNonuniformCatmullRom(c.z,u.z,h.z,d.z,g,x,m)}else this.curveType==="catmullrom"&&($u.initCatmullRom(c.x,u.x,h.x,d.x,this.tension),Zu.initCatmullRom(c.y,u.y,h.y,d.y,this.tension),ju.initCatmullRom(c.z,u.z,h.z,d.z,this.tension));return n.set($u.calc(l),Zu.calc(l),ju.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Im(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function H1(i,e){let t=1-i;return t*t*e}function G1(i,e){return 2*(1-i)*i*e}function V1(i,e){return i*i*e}function ca(i,e,t,n){return H1(i,e)+G1(i,t)+V1(i,n)}function W1(i,e){let t=1-i;return t*t*t*e}function X1(i,e){let t=1-i;return 3*t*t*i*e}function q1(i,e){return 3*(1-i)*i*i*e}function Y1(i,e){return i*i*i*e}function da(i,e,t,n,r){return W1(i,e)+X1(i,t)+q1(i,n)+Y1(i,r)}var Ta=class extends Ln{constructor(e=new ye,t=new ye,n=new ye,r=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ye){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(da(e,r.x,s.x,o.x,a.x),da(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tc=class extends Ln{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(da(e,r.x,s.x,o.x,a.x),da(e,r.y,s.y,o.y,a.y),da(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Aa=class extends Ln{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ac=class extends Ln{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ea=class extends Ln{constructor(e=new ye,t=new ye,n=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ye){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(ca(e,r.x,s.x,o.x),ca(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends Ln{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(ca(e,r.x,s.x,o.x),ca(e,r.y,s.y,o.y),ca(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends Ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],d=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(Im(a,l.x,c.x,d.x,u.x),Im(a,l.y,c.y,d.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ye().fromArray(r))}return this}},Ec=Object.freeze({__proto__:null,ArcCurve:Sc,CatmullRomCurve3:Tr,CubicBezierCurve:Ta,CubicBezierCurve3:Tc,EllipseCurve:uo,LineCurve:Aa,LineCurve3:Ac,QuadraticBezierCurve:Ea,QuadraticBezierCurve3:Ra,SplineCurve:Ca}),Rc=class extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ec[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let d=l[c];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Ec[r.type]().fromJSON(r))}return this}},Ia=class extends Rc{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Aa(this.currentPoint.clone(),new ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Ea(this.currentPoint.clone(),new ye(e,t),new ye(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Ta(this.currentPoint.clone(),new ye(e,t),new ye(n,r),new ye(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ca(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+c,t+d,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new uo(e,t,n,r,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},qi=class i extends at{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=it(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],d=1/t,u=new U,h=new ye,p=new U,g=new U,x=new U,m=0,f=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,f=e[y+1].y-e[y].y,p.x=f*1,p.y=-m,p.z=f*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[y+1].x-e[y].x,f=e[y+1].y-e[y].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(g)}for(let y=0;y<=t;y++){let v=n+y*d*r,_=Math.sin(v),R=Math.cos(v);for(let A=0;A<=e.length-1;A++){u.x=e[A].x*_,u.y=e[A].y,u.z=e[A].x*R,o.push(u.x,u.y,u.z),h.x=y/t,h.y=A/(e.length-1),a.push(h.x,h.y);let T=l[3*A+0]*_,E=l[3*A+1],M=l[3*A+0]*R;c.push(T,E,M)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){let _=v+y*e.length,R=_,A=_+e.length,T=_+e.length+1,E=_+1;s.push(R,A,E),s.push(T,E,A)}this.setIndex(s),this.setAttribute("position",new Ve(o,3)),this.setAttribute("uv",new Ve(a,2)),this.setAttribute("normal",new Ve(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Pa=class i extends at{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new U,d=new ye;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){let p=n+u/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(o[h]/e+1)/2,d.y=(o[h+1]/e+1)/2,l.push(d.x,d.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(a,3)),this.setAttribute("uv",new Ve(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},$t=class i extends at{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let d=[],u=[],h=[],p=[],g=0,x=[],m=n/2,f=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(d),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(p,2));function y(){let _=new U,R=new U,A=0,T=(t-e)/n;for(let E=0;E<=s;E++){let M=[],b=E/s,S=b*(t-e)+e;for(let k=0;k<=r;k++){let L=k/r,F=L*l+a,O=Math.sin(F),N=Math.cos(F);R.x=S*O,R.y=-b*n+m,R.z=S*N,u.push(R.x,R.y,R.z),_.set(O,T,N).normalize(),h.push(_.x,_.y,_.z),p.push(L,1-b),M.push(g++)}x.push(M)}for(let E=0;E<r;E++)for(let M=0;M<s;M++){let b=x[M][E],S=x[M+1][E],k=x[M+1][E+1],L=x[M][E+1];(e>0||M!==0)&&(d.push(b,S,L),A+=3),(t>0||M!==s-1)&&(d.push(S,k,L),A+=3)}c.addGroup(f,A,0),f+=A}function v(_){let R=g,A=new ye,T=new U,E=0,M=_===!0?e:t,b=_===!0?1:-1;for(let k=1;k<=r;k++)u.push(0,m*b,0),h.push(0,b,0),p.push(.5,.5),g++;let S=g;for(let k=0;k<=r;k++){let F=k/r*l+a,O=Math.cos(F),N=Math.sin(F);T.x=M*N,T.y=m*b,T.z=M*O,u.push(T.x,T.y,T.z),h.push(0,b,0),A.x=O*.5+.5,A.y=N*.5*b+.5,p.push(A.x,A.y),g++}for(let k=0;k<r;k++){let L=R+k,F=S+k;_===!0?d.push(F,F+1,L):d.push(F+1,F,L),E+=3}c.addGroup(f,E,_===!0?1:2),f+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var La=class i extends at{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),c(n),d(),this.setAttribute("position",new Ve(s,3)),this.setAttribute("normal",new Ve(s.slice(),3)),this.setAttribute("uv",new Ve(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new U,_=new U,R=new U;for(let A=0;A<t.length;A+=3)p(t[A+0],v),p(t[A+1],_),p(t[A+2],R),l(v,_,R,y)}function l(y,v,_,R){let A=R+1,T=[];for(let E=0;E<=A;E++){T[E]=[];let M=y.clone().lerp(_,E/A),b=v.clone().lerp(_,E/A),S=A-E;for(let k=0;k<=S;k++)k===0&&E===A?T[E][k]=M:T[E][k]=M.clone().lerp(b,k/S)}for(let E=0;E<A;E++)for(let M=0;M<2*(A-E)-1;M++){let b=Math.floor(M/2);M%2===0?(h(T[E][b+1]),h(T[E+1][b]),h(T[E][b])):(h(T[E][b+1]),h(T[E+1][b+1]),h(T[E+1][b]))}}function c(y){let v=new U;for(let _=0;_<s.length;_+=3)v.x=s[_+0],v.y=s[_+1],v.z=s[_+2],v.normalize().multiplyScalar(y),s[_+0]=v.x,s[_+1]=v.y,s[_+2]=v.z}function d(){let y=new U;for(let v=0;v<s.length;v+=3){y.x=s[v+0],y.y=s[v+1],y.z=s[v+2];let _=m(y)/2/Math.PI+.5,R=f(y)/Math.PI+.5;o.push(_,1-R)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],R=o[y+4],A=Math.max(v,_,R),T=Math.min(v,_,R);A>.9&&T<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),R<.2&&(o[y+4]+=1))}}function h(y){s.push(y.x,y.y,y.z)}function p(y,v){let _=y*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function g(){let y=new U,v=new U,_=new U,R=new U,A=new ye,T=new ye,E=new ye;for(let M=0,b=0;M<s.length;M+=9,b+=6){y.set(s[M+0],s[M+1],s[M+2]),v.set(s[M+3],s[M+4],s[M+5]),_.set(s[M+6],s[M+7],s[M+8]),A.set(o[b+0],o[b+1]),T.set(o[b+2],o[b+3]),E.set(o[b+4],o[b+5]),R.copy(y).add(v).add(_).divideScalar(3);let S=m(R);x(A,b+0,y,S),x(T,b+2,v,S),x(E,b+4,_,S)}}function x(y,v,_,R){R<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=R/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},ka=class i extends La{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ar=class extends Ia{constructor(e){super(e),this.uuid=zn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Ia().fromJSON(r))}return this}};function $1(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=k0(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=Q1(i,e,s,t)),i.length>80*t){a=1/0,l=1/0;let d=-1/0,u=-1/0;for(let h=t;h<r;h+=t){let p=i[h],g=i[h+1];p<a&&(a=p),g<l&&(l=g),p>d&&(d=p),g>u&&(u=g)}c=Math.max(d-a,u-l),c=c!==0?32767/c:0}return Da(s,o,t,a,l,c,0),o}function k0(i,e,t,n,r){let s;if(r===dv(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Pm(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Pm(o/n|0,i[o],i[o+1],s);return s&&ho(s,s.next)&&(Ua(s),s=s.next),s}function hs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ho(t,t.next)||Et(t.prev,t,t.next)===0)){if(Ua(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Da(i,e,t,n,r,s,o){if(!i)return;!o&&s&&rv(i,n,r,s);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?j1(i,n,r,s):Z1(i)){e.push(l.i,i.i,c.i),Ua(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=K1(hs(i),e),Da(i,e,t,n,r,s,2)):o===2&&J1(i,e,t,n,r,s):Da(hs(i),e,t,n,r,s,1);break}}}function Z1(i){let e=i.prev,t=i,n=i.next;if(Et(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,d=Math.min(r,s,o),u=Math.min(a,l,c),h=Math.max(r,s,o),p=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=d&&g.x<=h&&g.y>=u&&g.y<=p&&oa(r,a,s,l,o,c,g.x,g.y)&&Et(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function j1(i,e,t,n){let r=i.prev,s=i,o=i.next;if(Et(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,d=r.y,u=s.y,h=o.y,p=Math.min(a,l,c),g=Math.min(d,u,h),x=Math.max(a,l,c),m=Math.max(d,u,h),f=sh(p,g,e,t,n),y=sh(x,m,e,t,n),v=i.prevZ,_=i.nextZ;for(;v&&v.z>=f&&_&&_.z<=y;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&oa(a,d,l,u,c,h,v.x,v.y)&&Et(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&oa(a,d,l,u,c,h,_.x,_.y)&&Et(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=f;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&oa(a,d,l,u,c,h,v.x,v.y)&&Et(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&oa(a,d,l,u,c,h,_.x,_.y)&&Et(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function K1(i,e){let t=i;do{let n=t.prev,r=t.next.next;!ho(n,r)&&N0(n,t,t.next,r)&&Na(n,r)&&Na(r,n)&&(e.push(n.i,t.i,r.i),Ua(t),Ua(t.next),t=i=r),t=t.next}while(t!==i);return hs(t)}function J1(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&av(o,a)){let l=U0(o,a);o=hs(o,o.next),l=hs(l,l.next),Da(o,e,t,n,r,s,0),Da(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Q1(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=k0(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(ov(c))}r.sort(ev);for(let s=0;s<r.length;s++)t=tv(r[s],t);return t}function ev(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function tv(i,e){let t=nv(i,e);if(!t)return e;let n=U0(t,i);return hs(n,n.next),hs(t,t.next)}function nv(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(ho(i,t))return t;do{if(ho(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,d=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&D0(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let u=Math.abs(r-t.y)/(n-t.x);Na(t,i)&&(u<d||u===d&&(t.x>o.x||t.x===o.x&&iv(o,t)))&&(o=t,d=u)}t=t.next}while(t!==a);return o}function iv(i,e){return Et(i.prev,i,e.prev)<0&&Et(e.next,i,i.next)<0}function rv(i,e,t,n){let r=i;do r.z===0&&(r.z=sh(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,sv(r)}function sv(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function sh(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ov(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function D0(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function oa(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&D0(i,e,t,n,r,s,o,a)}function av(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!lv(i,e)&&(Na(i,e)&&Na(e,i)&&cv(i,e)&&(Et(i.prev,i,e.prev)||Et(i,e.prev,e))||ho(i,e)&&Et(i.prev,i,i.next)>0&&Et(e.prev,e,e.next)>0)}function Et(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ho(i,e){return i.x===e.x&&i.y===e.y}function N0(i,e,t,n){let r=uc(Et(i,e,t)),s=uc(Et(i,e,n)),o=uc(Et(t,n,i)),a=uc(Et(t,n,e));return!!(r!==s&&o!==a||r===0&&dc(i,t,e)||s===0&&dc(i,n,e)||o===0&&dc(t,i,n)||a===0&&dc(t,e,n))}function dc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function uc(i){return i>0?1:i<0?-1:0}function lv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&N0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Na(i,e){return Et(i.prev,i,i.next)<0?Et(i,e,i.next)>=0&&Et(i,i.prev,e)>=0:Et(i,e,i.prev)<0||Et(i,i.next,e)<0}function cv(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function U0(i,e){let t=oh(i.i,i.x,i.y),n=oh(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Pm(i,e,t,n){let r=oh(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ua(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function oh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function dv(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var ah=class{static triangulate(e,t,n=2){return $1(e,t,n)}},no=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Lm(e),km(n,e);let o=e.length;t.forEach(Lm);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,km(n,t[l]);let a=ah.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Lm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function km(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Fa=class i extends at{constructor(e=new Ar([new ye(.5,.5),new ye(-.5,.5),new ye(-.5,-.5),new ye(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ve(r,3)),this.setAttribute("uv",new Ve(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:uv,v,_=!1,R,A,T,E;f&&(v=f.getSpacedPoints(d),_=!0,h=!1,R=f.computeFrenetFrames(d,!1),A=new U,T=new U,E=new U),h||(m=0,p=0,g=0,x=0);let M=a.extractPoints(c),b=M.shape,S=M.holes;if(!no.isClockWise(b)){b=b.reverse();for(let z=0,Y=S.length;z<Y;z++){let H=S[z];no.isClockWise(H)&&(S[z]=H.reverse())}}function L(z){let H=10000000000000001e-36,ie=z[0];for(let Z=1;Z<=z.length;Z++){let C=Z%z.length,w=z[C],V=w.x-ie.x,te=w.y-ie.y,re=V*V+te*te,ae=Math.max(Math.abs(w.x),Math.abs(w.y),Math.abs(ie.x),Math.abs(ie.y)),Re=H*ae*ae;if(re<=Re){z.splice(C,1),Z--;continue}ie=w}}L(b),S.forEach(L);let F=S.length,O=b;for(let z=0;z<F;z++){let Y=S[z];b=b.concat(Y)}function N(z,Y,H){return Y||console.error("THREE.ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(Y,H)}let X=b.length;function G(z,Y,H){let ie,Z,C,w=z.x-Y.x,V=z.y-Y.y,te=H.x-z.x,re=H.y-z.y,ae=w*w+V*V,Re=w*re-V*te;if(Math.abs(Re)>Number.EPSILON){let j=Math.sqrt(ae),de=Math.sqrt(te*te+re*re),Ie=Y.x-V/j,he=Y.y+w/j,we=H.x-re/de,Fe=H.y+te/de,Pe=((we-Ie)*re-(Fe-he)*te)/(w*re-V*te);ie=Ie+w*Pe-z.x,Z=he+V*Pe-z.y;let Ee=ie*ie+Z*Z;if(Ee<=2)return new ye(ie,Z);C=Math.sqrt(Ee/2)}else{let j=!1;w>Number.EPSILON?te>Number.EPSILON&&(j=!0):w<-Number.EPSILON?te<-Number.EPSILON&&(j=!0):Math.sign(V)===Math.sign(re)&&(j=!0),j?(ie=-V,Z=w,C=Math.sqrt(ae)):(ie=w,Z=V,C=Math.sqrt(ae/2))}return new ye(ie/C,Z/C)}let Q=[];for(let z=0,Y=O.length,H=Y-1,ie=z+1;z<Y;z++,H++,ie++)H===Y&&(H=0),ie===Y&&(ie=0),Q[z]=G(O[z],O[H],O[ie]);let se=[],q,me=Q.concat();for(let z=0,Y=F;z<Y;z++){let H=S[z];q=[];for(let ie=0,Z=H.length,C=Z-1,w=ie+1;ie<Z;ie++,C++,w++)C===Z&&(C=0),w===Z&&(w=0),q[ie]=G(H[ie],H[C],H[w]);se.push(q),me=me.concat(q)}let ge=[],ee=[];for(let z=0;z<m;z++){let Y=z/m,H=p*Math.cos(Y*Math.PI/2),ie=g*Math.sin(Y*Math.PI/2)+x;for(let Z=0,C=O.length;Z<C;Z++){let w=N(O[Z],Q[Z],ie);pe(w.x,w.y,-H),Y==0&&ge.push(w)}for(let Z=0,C=F;Z<C;Z++){let w=S[Z];q=se[Z];let V=[];for(let te=0,re=w.length;te<re;te++){let ae=N(w[te],q[te],ie);pe(ae.x,ae.y,-H),Y==0&&V.push(ae)}Y==0&&ee.push(V)}}let ne=no.triangulateShape(ge,ee),_e=ne.length,ue=g+x;for(let z=0;z<X;z++){let Y=h?N(b[z],me[z],ue):b[z];_?(T.copy(R.normals[0]).multiplyScalar(Y.x),A.copy(R.binormals[0]).multiplyScalar(Y.y),E.copy(v[0]).add(T).add(A),pe(E.x,E.y,E.z)):pe(Y.x,Y.y,0)}for(let z=1;z<=d;z++)for(let Y=0;Y<X;Y++){let H=h?N(b[Y],me[Y],ue):b[Y];_?(T.copy(R.normals[z]).multiplyScalar(H.x),A.copy(R.binormals[z]).multiplyScalar(H.y),E.copy(v[z]).add(T).add(A),pe(E.x,E.y,E.z)):pe(H.x,H.y,u/d*z)}for(let z=m-1;z>=0;z--){let Y=z/m,H=p*Math.cos(Y*Math.PI/2),ie=g*Math.sin(Y*Math.PI/2)+x;for(let Z=0,C=O.length;Z<C;Z++){let w=N(O[Z],Q[Z],ie);pe(w.x,w.y,u+H)}for(let Z=0,C=S.length;Z<C;Z++){let w=S[Z];q=se[Z];for(let V=0,te=w.length;V<te;V++){let re=N(w[V],q[V],ie);_?pe(re.x,re.y+v[d-1].y,v[d-1].x+H):pe(re.x,re.y,u+H)}}}Me(),ke();function Me(){let z=r.length/3;if(h){let Y=0,H=X*Y;for(let ie=0;ie<_e;ie++){let Z=ne[ie];ve(Z[2]+H,Z[1]+H,Z[0]+H)}Y=d+m*2,H=X*Y;for(let ie=0;ie<_e;ie++){let Z=ne[ie];ve(Z[0]+H,Z[1]+H,Z[2]+H)}}else{for(let Y=0;Y<_e;Y++){let H=ne[Y];ve(H[2],H[1],H[0])}for(let Y=0;Y<_e;Y++){let H=ne[Y];ve(H[0]+X*d,H[1]+X*d,H[2]+X*d)}}n.addGroup(z,r.length/3-z,0)}function ke(){let z=r.length/3,Y=0;be(O,Y),Y+=O.length;for(let H=0,ie=S.length;H<ie;H++){let Z=S[H];be(Z,Y),Y+=Z.length}n.addGroup(z,r.length/3-z,1)}function be(z,Y){let H=z.length;for(;--H>=0;){let ie=H,Z=H-1;Z<0&&(Z=z.length-1);for(let C=0,w=d+m*2;C<w;C++){let V=X*C,te=X*(C+1),re=Y+ie+V,ae=Y+Z+V,Re=Y+Z+te,j=Y+ie+te;D(re,ae,Re,j)}}}function pe(z,Y,H){l.push(z),l.push(Y),l.push(H)}function ve(z,Y,H){I(z),I(Y),I(H);let ie=r.length/3,Z=y.generateTopUV(n,r,ie-3,ie-2,ie-1);B(Z[0]),B(Z[1]),B(Z[2])}function D(z,Y,H,ie){I(z),I(Y),I(ie),I(Y),I(H),I(ie);let Z=r.length/3,C=y.generateSideWallUV(n,r,Z-6,Z-3,Z-2,Z-1);B(C[0]),B(C[1]),B(C[3]),B(C[1]),B(C[2]),B(C[3])}function I(z){r.push(l[z*3+0]),r.push(l[z*3+1]),r.push(l[z*3+2])}function B(z){s.push(z.x),s.push(z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return hv(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Ec[r.type]().fromJSON(r)),new i(n,e.options)}},uv={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[r*3],d=e[r*3+1];return[new ye(s,o),new ye(a,l),new ye(c,d)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],d=e[n*3+1],u=e[n*3+2],h=e[r*3],p=e[r*3+1],g=e[r*3+2],x=e[s*3],m=e[s*3+1],f=e[s*3+2];return Math.abs(a-d)<Math.abs(o-c)?[new ye(o,1-l),new ye(c,1-u),new ye(h,1-g),new ye(x,1-f)]:[new ye(a,1-l),new ye(d,1-u),new ye(p,1-g),new ye(m,1-f)]}};function hv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var fs=class i extends La{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ot=class i extends at{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,d=l+1,u=e/a,h=t/l,p=[],g=[],x=[],m=[];for(let f=0;f<d;f++){let y=f*h-o;for(let v=0;v<c;v++){let _=v*u-s;g.push(_,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<a;y++){let v=y+c*f,_=y+c*(f+1),R=y+1+c*(f+1),A=y+1+c*f;p.push(v,_,A),p.push(_,R,A)}this.setIndex(p),this.setAttribute("position",new Ve(g,3)),this.setAttribute("normal",new Ve(x,3)),this.setAttribute("uv",new Ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var wn=class i extends at{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,d=[],u=new U,h=new U,p=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){let y=[],v=f/n,_=0;f===0&&o===0?_=.5/t:f===n&&l===Math.PI&&(_=-.5/t);for(let R=0;R<=t;R++){let A=R/t;u.x=-e*Math.cos(r+A*s)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(r+A*s)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),h.copy(u).normalize(),x.push(h.x,h.y,h.z),m.push(A+_,1-v),y.push(c++)}d.push(y)}for(let f=0;f<n;f++)for(let y=0;y<t;y++){let v=d[f][y+1],_=d[f][y],R=d[f+1][y],A=d[f+1][y+1];(f!==0||o>0)&&p.push(v,_,A),(f!==n-1||l<Math.PI)&&p.push(_,R,A)}this.setIndex(p),this.setAttribute("position",new Ve(g,3)),this.setAttribute("normal",new Ve(x,3)),this.setAttribute("uv",new Ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var rn=class i extends at{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],d=new U,u=new U,h=new U;for(let p=0;p<=n;p++)for(let g=0;g<=r;g++){let x=g/r*s,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),h.subVectors(u,d).normalize(),l.push(h.x,h.y,h.z),c.push(g/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=r;g++){let x=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,f=(r+1)*(p-1)+g,y=(r+1)*p+g;o.push(x,m,y),o.push(m,f,y)}this.setIndex(o),this.setAttribute("position",new Ve(a,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ba=class i extends at{constructor(e=new Ra(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new ye,d=new U,u=[],h=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(p,2));function x(){for(let v=0;v<t;v++)m(v);m(s===!1?t:0),y(),f()}function m(v){d=e.getPointAt(v/t,d);let _=o.normals[v],R=o.binormals[v];for(let A=0;A<=r;A++){let T=A/r*Math.PI*2,E=Math.sin(T),M=-Math.cos(T);l.x=M*_.x+E*R.x,l.y=M*_.y+E*R.y,l.z=M*_.z+E*R.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=d.x+n*l.x,a.y=d.y+n*l.y,a.z=d.z+n*l.z,u.push(a.x,a.y,a.z)}}function f(){for(let v=1;v<=t;v++)for(let _=1;_<=r;_++){let R=(r+1)*(v-1)+(_-1),A=(r+1)*v+(_-1),T=(r+1)*v+_,E=(r+1)*(v-1)+_;g.push(R,A,E),g.push(A,T,E)}}function y(){for(let v=0;v<=t;v++)for(let _=0;_<=r;_++)c.x=v/t,c.y=_/r,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ec[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Pt=class extends an{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ed,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sn=class extends Pt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ye(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return it(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ps=class extends an{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ed,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cc=class extends an{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=g0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ic=class extends an{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function fv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function pv(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function Dm(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let l=0;l!==e;++l)r[o++]=i[a+l]}return r}function F0(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}var Yi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Pc=class extends Yi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eh,endingEnd:eh}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case th:s=e,a=2*t-n;break;case nh:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case th:o=e,l=2*n-t;break;case nh:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*d,this._offsetNext=o*d}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(n-t)/(r-t),x=g*g,m=x*g,f=-h*m+2*h*x-h*g,y=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*g+1,v=(-1-p)*m+(1.5+p)*x+.5*g,_=p*m-p*x;for(let R=0;R!==a;++R)s[R]=f*o[d+R]+y*o[c+R]+v*o[l+R]+_*o[u+R];return s}},Lc=class extends Yi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,d=(n-t)/(r-t),u=1-d;for(let h=0;h!==a;++h)s[h]=o[c+h]*u+o[l+h]*d;return s}},kc=class extends Yi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Tn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hc(t,this.TimeBufferType),this.values=hc(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hc(e.times,Array),values:hc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ts:t=this.InterpolantFactoryMethodDiscrete;break;case ns:t=this.InterpolantFactoryMethodLinear;break;case fc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ts;case this.InterpolantFactoryMethodLinear:return ns;case this.InterpolantFactoryMethodSmooth:return fc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&fv(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===fc,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],d=e[a+1];if(c!==d&&(a!==1||c!==e[0]))if(r)l=!0;else{let u=a*n,h=u-n,p=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[h+g]||x!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,h=o*n;for(let p=0;p!==n;++p)t[h+p]=t[u+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=ns;var $i=class extends Tn{constructor(e,t,n){super(e,t,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=ts;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends Tn{constructor(e,t,n,r){super(e,t,n,r)}};Oa.prototype.ValueTypeName="color";var vi=class extends Tn{constructor(e,t,n,r){super(e,t,n,r)}};vi.prototype.ValueTypeName="number";var Dc=class extends Yi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let d=c+a;c!==d;c+=4)pn.slerpFlat(s,0,o,c-a,o,c,l);return s}},yi=class extends Tn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Dc(this.times,this.values,this.getValueSize(),e)}};yi.prototype.ValueTypeName="quaternion";yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Tn{constructor(e,t,n){super(e,t,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=ts;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var bi=class extends Tn{constructor(e,t,n,r){super(e,t,n,r)}};bi.prototype.ValueTypeName="vector";var za=class{constructor(e="",t=-1,n=[],r=m0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=zn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(gv(n[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(Tn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let d=pv(l);l=Dm(l,1,d),c=Dm(c,1,d),!r&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new vi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],d=c.name.match(s);if(d&&d.length>1){let u=d[1],h=r[u];h||(r[u]=h=[]),h.push(c)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,h,p,g,x){if(p.length!==0){let m=[],f=[];F0(p,m,f,g),m.length!==0&&x.push(new u(h,m,f))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let h=c[u].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let p={},g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let x=0;x<h[g].morphTargets.length;x++)p[h[g].morphTargets[x]]=-1;for(let x in p){let m=[],f=[];for(let y=0;y!==h[g].morphTargets.length;++y){let v=h[g];m.push(v.time),f.push(v.morphTarget===x?1:0)}r.push(new vi(".morphTargetInfluence["+x+"]",m,f))}l=p.length*o}else{let p=".bones["+t[u].name+"]";n(bi,p+".position",h,"pos",r),n(yi,p+".quaternion",h,"rot",r),n(bi,p+".scale",h,"scl",r)}}return r.length===0?null:new this(s,l,r,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function mv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return vi;case"vector":case"vector2":case"vector3":case"vector4":return bi;case"color":return Oa;case"quaternion":return yi;case"bool":case"boolean":return $i;case"string":return Zi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function gv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=mv(i.type);if(i.times===void 0){let t=[],n=[];F0(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Vi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Nc=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(d){a++,s===!1&&r.onStart!==void 0&&r.onStart(d,o,a),s=!0},this.itemEnd=function(d){o++,r.onProgress!==void 0&&r.onProgress(d,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){let u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=c.length;u<h;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(d))return g}return null}}},B0=new Nc,_i=class{constructor(e){this.manager=e!==void 0?e:B0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};_i.DEFAULT_MATERIAL_NAME="__DEFAULT";var zi={},lh=class extends Error{constructor(e,t){super(e),this.response=t}},fo=class extends _i{constructor(e){super(e),this.mimeType="",this.responseType=""}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Vi.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(zi[e]!==void 0){zi[e].push({onLoad:t,onProgress:n,onError:r});return}zi[e]=[],zi[e].push({onLoad:t,onProgress:n,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let d=zi[e],u=c.body.getReader(),h=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=h?parseInt(h):0,g=p!==0,x=0,m=new ReadableStream({start(f){y();function y(){u.read().then(({done:v,value:_})=>{if(v)f.close();else{x+=_.byteLength;let R=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let A=0,T=d.length;A<T;A++){let E=d[A];E.onProgress&&E.onProgress(R)}f.enqueue(_),y()}},v=>{f.error(v)})}}});return new Response(m)}else throw new lh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(d=>new DOMParser().parseFromString(d,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),h=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(h);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{Vi.add(e,c);let d=zi[e];delete zi[e];for(let u=0,h=d.length;u<h;u++){let p=d[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let d=zi[e];if(d===void 0)throw this.manager.itemError(e),c;delete zi[e];for(let u=0,h=d.length;u<h;u++){let p=d[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Uc=class extends _i{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Vi.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=ro("img");function l(){d(),Vi.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){d(),r&&r(u),s.manager.itemError(e),s.manager.itemEnd(e)}function d(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var Zt=class extends _i{constructor(e){super(e)}load(e,t,n,r){let s=new Ht,o=new Uc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},ms=class extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ha=class extends ms{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ku=new tt,Nm=new U,Um=new U,Ga=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lo,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Nm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nm),Um.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Um),t.updateMatrixWorld(),Ku.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ku),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ku)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ch=class extends Ga{constructor(){super(new Bt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=is*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Va=class extends ms{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new ch}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Fm=new tt,sa=new U,Ju=new U,dh=class extends Ga{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ye(4,2),this._viewportCount=6,this._viewports=[new gt(2,1,1,1),new gt(0,1,1,1),new gt(3,1,1,1),new gt(1,1,1,1),new gt(3,0,1,1),new gt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),sa.setFromMatrixPosition(e.matrixWorld),n.position.copy(sa),Ju.copy(n.position),Ju.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ju),n.updateMatrixWorld(),r.makeTranslation(-sa.x,-sa.y,-sa.z),Fm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fm)}},si=class extends ms{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new dh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},kn=class extends va{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},uh=class extends Ga{constructor(){super(new kn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wa=class extends ms{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new uh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ji=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Xa=class extends _i{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Vi.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{r&&r(c)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Vi.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),Vi.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Vi.add(e,l),s.manager.itemStart(e)}};var Fc=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var Dh="\\[\\]\\.:\\/",xv=new RegExp("["+Dh+"]","g"),Nh="[^"+Dh+"]",vv="[^"+Dh.replace("\\.","")+"]",yv=/((?:WC+[\/:])*)/.source.replace("WC",Nh),bv=/(WCOD+)?/.source.replace("WCOD",vv),_v=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nh),Mv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nh),wv=new RegExp("^"+yv+bv+_v+Mv+"$"),Sv=["material","materials","bones","map"],hh=class{constructor(e,t,n){let r=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xv,"")}static parseTrackName(e){let t=wv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Sv.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=hh;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uw=new Float32Array(1);function Uh(i,e,t,n){let r=Tv(n);switch(t){case _h:return i*e;case wh:return i*e;case Sh:return i*e*2;case Kc:return i*e/r.components*r.byteLength;case Jc:return i*e/r.components*r.byteLength;case Th:return i*e*2/r.components*r.byteLength;case Qc:return i*e*2/r.components*r.byteLength;case Mh:return i*e*3/r.components*r.byteLength;case mn:return i*e*4/r.components*r.byteLength;case ed:return i*e*4/r.components*r.byteLength;case Ya:case $a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Za:case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nd:case rd:return Math.max(i,16)*Math.max(e,8)/4;case td:case id:return Math.max(i,8)*Math.max(e,8)/2;case sd:case od:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ad:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ld:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cd:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case dd:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ud:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case hd:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case fd:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case pd:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case md:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case gd:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case xd:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case vd:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case yd:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case bd:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _d:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ka:case Md:case wd:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ah:case Sd:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Td:case Ad:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tv(i){switch(i){case wi:case vh:return{byteLength:1,components:1};case go:case yh:case er:return{byteLength:2,components:1};case Zc:case jc:return{byteLength:2,components:4};case Er:case $c:case Hn:return{byteLength:4,components:1};case bh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"175"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="175");function lg(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Ev(i){let e=new WeakMap;function t(a,l){let c=a.array,d=a.usage,u=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,d),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let d=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,d);else{u.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<u.length;p++){let g=u[h],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,u[h]=x)}u.length=h+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];i.bufferSubData(c,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Rv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Iv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Nv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Uv=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Fv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ov=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Hv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Gv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Vv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Wv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$v=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jv=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Kv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Jv=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Qv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ey=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ty=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ny=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,iy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ry="gl_FragColor = linearToOutputTexel( gl_FragColor );",sy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,oy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ay=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ly=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,cy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,uy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,py=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,my=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,gy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vy=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yy=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,by=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,_y=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,My=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sy=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ty=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ay=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ey=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ry=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Cy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Iy=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Py=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ly=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ky=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ny=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Fy=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,By=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Oy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vy=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Wy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,qy=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Yy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jy=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Ky=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,eb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nb=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,ib=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ob=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ab=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,db=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ub=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,hb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,fb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,mb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,xb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,_b=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Mb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,wb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Sb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Tb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ab=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Eb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ib=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Db=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Nb=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ub=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Fb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ob=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Gb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,qb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,$b=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Zb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Jb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,e_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,n_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,i_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,r_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,s_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,o_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,st={alphahash_fragment:Rv,alphahash_pars_fragment:Cv,alphamap_fragment:Iv,alphamap_pars_fragment:Pv,alphatest_fragment:Lv,alphatest_pars_fragment:kv,aomap_fragment:Dv,aomap_pars_fragment:Nv,batching_pars_vertex:Uv,batching_vertex:Fv,begin_vertex:Bv,beginnormal_vertex:Ov,bsdfs:zv,iridescence_fragment:Hv,bumpmap_pars_fragment:Gv,clipping_planes_fragment:Vv,clipping_planes_pars_fragment:Wv,clipping_planes_pars_vertex:Xv,clipping_planes_vertex:qv,color_fragment:Yv,color_pars_fragment:$v,color_pars_vertex:Zv,color_vertex:jv,common:Kv,cube_uv_reflection_fragment:Jv,defaultnormal_vertex:Qv,displacementmap_pars_vertex:ey,displacementmap_vertex:ty,emissivemap_fragment:ny,emissivemap_pars_fragment:iy,colorspace_fragment:ry,colorspace_pars_fragment:sy,envmap_fragment:oy,envmap_common_pars_fragment:ay,envmap_pars_fragment:ly,envmap_pars_vertex:cy,envmap_physical_pars_fragment:by,envmap_vertex:dy,fog_vertex:uy,fog_pars_vertex:hy,fog_fragment:fy,fog_pars_fragment:py,gradientmap_pars_fragment:my,lightmap_pars_fragment:gy,lights_lambert_fragment:xy,lights_lambert_pars_fragment:vy,lights_pars_begin:yy,lights_toon_fragment:_y,lights_toon_pars_fragment:My,lights_phong_fragment:wy,lights_phong_pars_fragment:Sy,lights_physical_fragment:Ty,lights_physical_pars_fragment:Ay,lights_fragment_begin:Ey,lights_fragment_maps:Ry,lights_fragment_end:Cy,logdepthbuf_fragment:Iy,logdepthbuf_pars_fragment:Py,logdepthbuf_pars_vertex:Ly,logdepthbuf_vertex:ky,map_fragment:Dy,map_pars_fragment:Ny,map_particle_fragment:Uy,map_particle_pars_fragment:Fy,metalnessmap_fragment:By,metalnessmap_pars_fragment:Oy,morphinstance_vertex:zy,morphcolor_vertex:Hy,morphnormal_vertex:Gy,morphtarget_pars_vertex:Vy,morphtarget_vertex:Wy,normal_fragment_begin:Xy,normal_fragment_maps:qy,normal_pars_fragment:Yy,normal_pars_vertex:$y,normal_vertex:Zy,normalmap_pars_fragment:jy,clearcoat_normal_fragment_begin:Ky,clearcoat_normal_fragment_maps:Jy,clearcoat_pars_fragment:Qy,iridescence_pars_fragment:eb,opaque_fragment:tb,packing:nb,premultiplied_alpha_fragment:ib,project_vertex:rb,dithering_fragment:sb,dithering_pars_fragment:ob,roughnessmap_fragment:ab,roughnessmap_pars_fragment:lb,shadowmap_pars_fragment:cb,shadowmap_pars_vertex:db,shadowmap_vertex:ub,shadowmask_pars_fragment:hb,skinbase_vertex:fb,skinning_pars_vertex:pb,skinning_vertex:mb,skinnormal_vertex:gb,specularmap_fragment:xb,specularmap_pars_fragment:vb,tonemapping_fragment:yb,tonemapping_pars_fragment:bb,transmission_fragment:_b,transmission_pars_fragment:Mb,uv_pars_fragment:wb,uv_pars_vertex:Sb,uv_vertex:Tb,worldpos_vertex:Ab,background_vert:Eb,background_frag:Rb,backgroundCube_vert:Cb,backgroundCube_frag:Ib,cube_vert:Pb,cube_frag:Lb,depth_vert:kb,depth_frag:Db,distanceRGBA_vert:Nb,distanceRGBA_frag:Ub,equirect_vert:Fb,equirect_frag:Bb,linedashed_vert:Ob,linedashed_frag:zb,meshbasic_vert:Hb,meshbasic_frag:Gb,meshlambert_vert:Vb,meshlambert_frag:Wb,meshmatcap_vert:Xb,meshmatcap_frag:qb,meshnormal_vert:Yb,meshnormal_frag:$b,meshphong_vert:Zb,meshphong_frag:jb,meshphysical_vert:Kb,meshphysical_frag:Jb,meshtoon_vert:Qb,meshtoon_frag:e_,points_vert:t_,points_frag:n_,shadow_vert:i_,shadow_frag:r_,sprite_vert:s_,sprite_frag:o_},Ne={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Si={basic:{uniforms:ln([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:ln([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ge(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:ln([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:ln([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:ln([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Ge(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:ln([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:ln([Ne.points,Ne.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:ln([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:ln([Ne.common,Ne.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:ln([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:ln([Ne.sprite,Ne.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:ln([Ne.common,Ne.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:ln([Ne.lights,Ne.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Si.physical={uniforms:ln([Si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Rd={r:0,b:0,g:0},bs=new Mn,a_=new tt;function l_(i,e,t,n,r,s,o){let a=new Ge(0),l=s===!0?0:1,c,d,u=null,h=0,p=null;function g(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function x(v){let _=!1,R=g(v);R===null?f(a,l):R&&R.isColor&&(f(R,1),_=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,_){let R=g(_);R&&(R.isCubeTexture||R.mapping===qa)?(d===void 0&&(d=new Qe(new nn(1,1,1),new Gt({name:"BackgroundCubeMaterial",uniforms:ys(Si.backgroundCube.uniforms),vertexShader:Si.backgroundCube.vertexShader,fragmentShader:Si.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(A,T,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),bs.copy(_.backgroundRotation),bs.x*=-1,bs.y*=-1,bs.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),d.material.uniforms.envMap.value=R,d.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(a_.makeRotationFromEuler(bs)),d.material.toneMapped=dt.getTransfer(R.colorSpace)!==_t,(u!==R||h!==R.version||p!==i.toneMapping)&&(d.material.needsUpdate=!0,u=R,h=R.version,p=i.toneMapping),d.layers.enableAll(),v.unshift(d,d.geometry,d.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new Qe(new Ot(2,2),new Gt({name:"BackgroundMaterial",uniforms:ys(Si.background.uniforms),vertexShader:Si.background.vertexShader,fragmentShader:Si.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=dt.getTransfer(R.colorSpace)!==_t,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||h!==R.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=R,h=R.version,p=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function f(v,_){v.getRGB(Rd,Lh(i)),n.buffers.color.setClear(Rd.r,Rd.g,Rd.b,_,o)}function y(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),l=_,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,f(a,l)},render:x,addToRenderList:m,dispose:y}}function c_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,o=!1;function a(b,S,k,L,F){let O=!1,N=u(L,k,S);s!==N&&(s=N,c(s.object)),O=p(b,L,k,F),O&&g(b,L,k,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,_(b,S,k,L),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function d(b){return i.deleteVertexArray(b)}function u(b,S,k){let L=k.wireframe===!0,F=n[b.id];F===void 0&&(F={},n[b.id]=F);let O=F[S.id];O===void 0&&(O={},F[S.id]=O);let N=O[L];return N===void 0&&(N=h(l()),O[L]=N),N}function h(b){let S=[],k=[],L=[];for(let F=0;F<t;F++)S[F]=0,k[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:k,attributeDivisors:L,object:b,attributes:{},index:null}}function p(b,S,k,L){let F=s.attributes,O=S.attributes,N=0,X=k.getAttributes();for(let G in X)if(X[G].location>=0){let se=F[G],q=O[G];if(q===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(q=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(q=b.instanceColor)),se===void 0||se.attribute!==q||q&&se.data!==q.data)return!0;N++}return s.attributesNum!==N||s.index!==L}function g(b,S,k,L){let F={},O=S.attributes,N=0,X=k.getAttributes();for(let G in X)if(X[G].location>=0){let se=O[G];se===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(se=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(se=b.instanceColor));let q={};q.attribute=se,se&&se.data&&(q.data=se.data),F[G]=q,N++}s.attributes=F,s.attributesNum=N,s.index=L}function x(){let b=s.newAttributes;for(let S=0,k=b.length;S<k;S++)b[S]=0}function m(b){f(b,0)}function f(b,S){let k=s.newAttributes,L=s.enabledAttributes,F=s.attributeDivisors;k[b]=1,L[b]===0&&(i.enableVertexAttribArray(b),L[b]=1),F[b]!==S&&(i.vertexAttribDivisor(b,S),F[b]=S)}function y(){let b=s.newAttributes,S=s.enabledAttributes;for(let k=0,L=S.length;k<L;k++)S[k]!==b[k]&&(i.disableVertexAttribArray(k),S[k]=0)}function v(b,S,k,L,F,O,N){N===!0?i.vertexAttribIPointer(b,S,k,F,O):i.vertexAttribPointer(b,S,k,L,F,O)}function _(b,S,k,L){x();let F=L.attributes,O=k.getAttributes(),N=S.defaultAttributeValues;for(let X in O){let G=O[X];if(G.location>=0){let Q=F[X];if(Q===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(Q=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(Q=b.instanceColor)),Q!==void 0){let se=Q.normalized,q=Q.itemSize,me=e.get(Q);if(me===void 0)continue;let ge=me.buffer,ee=me.type,ne=me.bytesPerElement,_e=ee===i.INT||ee===i.UNSIGNED_INT||Q.gpuType===$c;if(Q.isInterleavedBufferAttribute){let ue=Q.data,Me=ue.stride,ke=Q.offset;if(ue.isInstancedInterleavedBuffer){for(let be=0;be<G.locationSize;be++)f(G.location+be,ue.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let be=0;be<G.locationSize;be++)m(G.location+be);i.bindBuffer(i.ARRAY_BUFFER,ge);for(let be=0;be<G.locationSize;be++)v(G.location+be,q/G.locationSize,ee,se,Me*ne,(ke+q/G.locationSize*be)*ne,_e)}else{if(Q.isInstancedBufferAttribute){for(let ue=0;ue<G.locationSize;ue++)f(G.location+ue,Q.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ue=0;ue<G.locationSize;ue++)m(G.location+ue);i.bindBuffer(i.ARRAY_BUFFER,ge);for(let ue=0;ue<G.locationSize;ue++)v(G.location+ue,q/G.locationSize,ee,se,q*ne,q/G.locationSize*ue*ne,_e)}}else if(N!==void 0){let se=N[X];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(G.location,se);break;case 3:i.vertexAttrib3fv(G.location,se);break;case 4:i.vertexAttrib4fv(G.location,se);break;default:i.vertexAttrib1fv(G.location,se)}}}}y()}function R(){E();for(let b in n){let S=n[b];for(let k in S){let L=S[k];for(let F in L)d(L[F].object),delete L[F];delete S[k]}delete n[b]}}function A(b){if(n[b.id]===void 0)return;let S=n[b.id];for(let k in S){let L=S[k];for(let F in L)d(L[F].object),delete L[F];delete S[k]}delete n[b.id]}function T(b){for(let S in n){let k=n[S];if(k[b.id]===void 0)continue;let L=k[b.id];for(let F in L)d(L[F].object),delete L[F];delete k[b.id]}}function E(){M(),o=!0,s!==r&&(s=r,c(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function d_(i,e,t){let n;function r(c){n=c}function s(c,d){i.drawArrays(n,c,d),t.update(d,n,1)}function o(c,d,u){u!==0&&(i.drawArraysInstanced(n,c,d,u),t.update(d,n,u))}function a(c,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,u);let p=0;for(let g=0;g<u;g++)p+=d[g];t.update(p,n,1)}function l(c,d,u,h){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],d[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,d,0,h,0,u);let g=0;for(let x=0;x<u;x++)g+=d[x]*h[x];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function u_(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==mn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let E=T===er&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==wi&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Hn&&!E)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let u=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:R,maxSamples:A}}function h_(i){let e=this,t=null,n=0,r=!1,s=!1,o=new pi,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let p=u.length!==0||h||n!==0||r;return r=h,n=u.length,p},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?d(null):c();else{let y=s?0:n,v=y*4,_=f.clippingState||null;l.value=_,_=d(g,h,v,p);for(let R=0;R!==v;++R)_[R]=t[R];f.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(u,h,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let f=p+x*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<f)&&(m=new Float32Array(f));for(let v=0,_=p;v!==x;++v,_+=4)o.copy(u[v]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function f_(i){let e=new WeakMap;function t(o,a){return a===po?o.mapping=gs:a===qc&&(o.mapping=xs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===po||a===qc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new _c(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var _o=4,O0=[.125,.215,.35,.446,.526,.582],ws=20,Fh=new kn,z0=new Ge,Bh=null,Oh=0,zh=0,Hh=!1,Ms=(1+Math.sqrt(5))/2,bo=1/Ms,H0=[new U(-Ms,bo,0),new U(Ms,bo,0),new U(-bo,0,Ms),new U(bo,0,Ms),new U(0,Ms,-bo),new U(0,Ms,bo),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],p_=new U,wo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=p_}=s;Bh=this._renderer.getRenderTarget(),Oh=this._renderer.getActiveCubeFace(),zh=this._renderer.getActiveMipmapLevel(),Hh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=W0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=V0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Bh,Oh,zh),this._renderer.xr.enabled=Hh,e.scissorTest=!1,Cd(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===gs||e.mapping===xs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bh=this._renderer.getRenderTarget(),Oh=this._renderer.getActiveCubeFace(),zh=this._renderer.getActiveMipmapLevel(),Hh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:er,format:mn,colorSpace:en,depthBuffer:!1},r=G0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=G0(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=m_(s)),this._blurMaterial=g_(s,e,t)}return r}_compileMaterial(e){let t=new Qe(this._lodPlanes[0],e);this._renderer.compile(t,Fh)}_sceneToCubeUV(e,t,n,r,s){let l=new Bt(90,1,t,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,p=u.toneMapping;u.getClearColor(z0),u.toneMapping=Qi,u.autoClear=!1;let g=new ut({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),x=new Qe(new nn,g),m=!1,f=e.background;f?f.isColor&&(g.color.copy(f),e.background=null,m=!0):(g.color.copy(z0),m=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+d[y],s.y,s.z)):v===1?(l.up.set(0,0,c[y]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+d[y],s.z)):(l.up.set(0,c[y],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+d[y]));let _=this._cubeSize;Cd(r,v*_,y>2?_:0,_,_),u.setRenderTarget(r),m&&u.render(x,l),u.render(e,l)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=p,u.autoClear=h,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===gs||e.mapping===xs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=W0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=V0());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Qe(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Cd(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Fh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=H0[(r-s-1)%H0.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,u=new Qe(this._lodPlanes[r],c),h=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*ws-1),x=s/g,m=isFinite(s)?1+Math.floor(d*x):ws;m>ws&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ws}`);let f=[],y=0;for(let T=0;T<ws;++T){let E=T/x,M=Math.exp(-E*E/2);f.push(M),T===0?y+=M:T<m&&(y+=2*M)}for(let T=0;T<f.length;T++)f[T]=f[T]/y;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=f,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:v}=this;h.dTheta.value=g,h.mipInt.value=v-n;let _=this._sizeLods[r],R=3*_*(r>v-_o?r-v+_o:0),A=4*(this._cubeSize-_);Cd(t,R,A,3*_,2*_),l.setRenderTarget(t),l.render(u,Fh)}};function m_(i){let e=[],t=[],n=[],r=i,s=i-_o+1+O0.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-_o?l=O0[o-i+_o-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),d=-c,u=1+c,h=[d,d,u,d,u,u,d,d,u,u,d,u],p=6,g=6,x=3,m=2,f=1,y=new Float32Array(x*g*p),v=new Float32Array(m*g*p),_=new Float32Array(f*g*p);for(let A=0;A<p;A++){let T=A%3*2/3-1,E=A>2?0:-1,M=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];y.set(M,x*g*A),v.set(h,m*g*A);let b=[A,A,A,A,A,A];_.set(b,f*g*A)}let R=new at;R.setAttribute("position",new Dt(y,x)),R.setAttribute("uv",new Dt(v,m)),R.setAttribute("faceIndex",new Dt(_,f)),e.push(R),r>_o&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function G0(i,e,t){let n=new bn(i,e,t);return n.texture.mapping=qa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Cd(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function g_(i,e,t){let n=new Float32Array(ws),r=new U(0,1,0);return new Gt({name:"SphericalGaussianBlur",defines:{n:ws,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Kh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function V0(){return new Gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function W0(){return new Gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function Kh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function x_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===po||l===qc,d=l===gs||l===xs;if(c||d){let u=e.get(a),h=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new wo(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||d&&p&&r(p)?(t===null&&(t=new wo(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function v_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Qa("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function y_(i,e,t,n){let r={},s=new WeakMap;function o(u){let h=u.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete r[h.id];let p=s.get(h);p&&(e.remove(p),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(u,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,t.memory.geometries++),h}function l(u){let h=u.attributes;for(let p in h)e.update(h[p],i.ARRAY_BUFFER)}function c(u){let h=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let y=p.array;x=p.version;for(let v=0,_=y.length;v<_;v+=3){let R=y[v+0],A=y[v+1],T=y[v+2];h.push(R,A,A,T,T,R)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let R=v+0,A=v+1,T=v+2;h.push(R,A,A,T,T,R)}}else return;let m=new(Ph(h)?xa:ga)(h,1);m.version=x;let f=s.get(u);f&&e.remove(f),s.set(u,m)}function d(u){let h=s.get(u);if(h){let p=u.index;p!==null&&h.version<p.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:d}}function b_(i,e,t){let n;function r(h){n=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,p){i.drawElements(n,p,s,h*o),t.update(p,n,1)}function c(h,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,h*o,g),t.update(p,n,g))}function d(h,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,h,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function u(h,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<h.length;f++)c(h[f]/o,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,h,0,x,0,g);let f=0;for(let y=0;y<g;y++)f+=p[y]*x[y];t.update(f,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function __(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function M_(i,e,t){let n=new WeakMap,r=new gt;function s(o,a,l){let c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=d!==void 0?d.length:0,h=n.get(a);if(h===void 0||h.count!==u){let M=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",M)};h!==void 0&&h.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,R=1;_>e.maxTextureSize&&(R=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let A=new Float32Array(_*R*4*u),T=new fa(A,_,R,u);T.type=Hn,T.needsUpdate=!0;let E=v*4;for(let b=0;b<u;b++){let S=m[b],k=f[b],L=y[b],F=_*R*4*b;for(let O=0;O<S.count;O++){let N=O*E;p===!0&&(r.fromBufferAttribute(S,O),A[F+N+0]=r.x,A[F+N+1]=r.y,A[F+N+2]=r.z,A[F+N+3]=0),g===!0&&(r.fromBufferAttribute(k,O),A[F+N+4]=r.x,A[F+N+5]=r.y,A[F+N+6]=r.z,A[F+N+7]=0),x===!0&&(r.fromBufferAttribute(L,O),A[F+N+8]=r.x,A[F+N+9]=r.y,A[F+N+10]=r.z,A[F+N+11]=L.itemSize===4?r.w:1)}}h={count:u,texture:T,size:new ye(_,R)},n.set(a,h),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function w_(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var cg=new Ht,X0=new us(1,1),dg=new fa,ug=new yc,hg=new ya,q0=[],Y0=[],$0=new Float32Array(16),Z0=new Float32Array(9),j0=new Float32Array(4);function To(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=q0[r];if(s===void 0&&(s=new Float32Array(r),q0[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Pd(i,e){let t=Y0[e];t===void 0&&(t=new Int32Array(e),Y0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function S_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function T_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function A_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function E_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function R_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;j0.set(n),i.uniformMatrix2fv(this.addr,!1,j0),Wt(t,n)}}function C_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;Z0.set(n),i.uniformMatrix3fv(this.addr,!1,Z0),Wt(t,n)}}function I_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;$0.set(n),i.uniformMatrix4fv(this.addr,!1,$0),Wt(t,n)}}function P_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function L_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function k_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function D_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function N_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function U_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function F_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function B_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function O_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(X0.compareFunction=Rh,s=X0):s=cg,t.setTexture2D(e||s,r)}function z_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||ug,r)}function H_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||hg,r)}function G_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||dg,r)}function V_(i){switch(i){case 5126:return S_;case 35664:return T_;case 35665:return A_;case 35666:return E_;case 35674:return R_;case 35675:return C_;case 35676:return I_;case 5124:case 35670:return P_;case 35667:case 35671:return L_;case 35668:case 35672:return k_;case 35669:case 35673:return D_;case 5125:return N_;case 36294:return U_;case 36295:return F_;case 36296:return B_;case 35678:case 36198:case 36298:case 36306:case 35682:return O_;case 35679:case 36299:case 36307:return z_;case 35680:case 36300:case 36308:case 36293:return H_;case 36289:case 36303:case 36311:case 36292:return G_}}function W_(i,e){i.uniform1fv(this.addr,e)}function X_(i,e){let t=To(e,this.size,2);i.uniform2fv(this.addr,t)}function q_(i,e){let t=To(e,this.size,3);i.uniform3fv(this.addr,t)}function Y_(i,e){let t=To(e,this.size,4);i.uniform4fv(this.addr,t)}function $_(i,e){let t=To(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Z_(i,e){let t=To(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function j_(i,e){let t=To(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function K_(i,e){i.uniform1iv(this.addr,e)}function J_(i,e){i.uniform2iv(this.addr,e)}function Q_(i,e){i.uniform3iv(this.addr,e)}function e2(i,e){i.uniform4iv(this.addr,e)}function t2(i,e){i.uniform1uiv(this.addr,e)}function n2(i,e){i.uniform2uiv(this.addr,e)}function i2(i,e){i.uniform3uiv(this.addr,e)}function r2(i,e){i.uniform4uiv(this.addr,e)}function s2(i,e,t){let n=this.cache,r=e.length,s=Pd(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),Wt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||cg,s[o])}function o2(i,e,t){let n=this.cache,r=e.length,s=Pd(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),Wt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||ug,s[o])}function a2(i,e,t){let n=this.cache,r=e.length,s=Pd(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),Wt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||hg,s[o])}function l2(i,e,t){let n=this.cache,r=e.length,s=Pd(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),Wt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||dg,s[o])}function c2(i){switch(i){case 5126:return W_;case 35664:return X_;case 35665:return q_;case 35666:return Y_;case 35674:return $_;case 35675:return Z_;case 35676:return j_;case 5124:case 35670:return K_;case 35667:case 35671:return J_;case 35668:case 35672:return Q_;case 35669:case 35673:return e2;case 5125:return t2;case 36294:return n2;case 36295:return i2;case 36296:return r2;case 35678:case 36198:case 36298:case 36306:case 35682:return s2;case 35679:case 36299:case 36307:return o2;case 35680:case 36300:case 36308:case 36293:return a2;case 36289:case 36303:case 36311:case 36292:return l2}}var Vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=V_(t.type)}},Wh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=c2(t.type)}},Xh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Gh=/(\w+)(\])?(\[|\.)?/g;function K0(i,e){i.seq.push(e),i.map[e.id]=e}function d2(i,e,t){let n=i.name,r=n.length;for(Gh.lastIndex=0;;){let s=Gh.exec(n),o=Gh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){K0(t,c===void 0?new Vh(a,i,e):new Wh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Xh(a),K0(t,u)),t=u}}}var Mo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);d2(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function J0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var u2=37297,h2=0;function f2(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Q0=new nt;function p2(i){dt._getMatrix(Q0,dt.workingColorSpace,i);let e=`mat3( ${Q0.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case ua:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function eg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+f2(i.getShaderSource(e),o)}else return r}function m2(i,e){let t=p2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function g2(i,e){let t;switch(e){case a0:t="Linear";break;case l0:t="Reinhard";break;case c0:t="Cineon";break;case d0:t="ACESFilmic";break;case h0:t="AgX";break;case f0:t="Neutral";break;case u0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Id=new U;function x2(){dt.getLuminanceCoefficients(Id);let i=Id.x.toFixed(4),e=Id.y.toFixed(4),t=Id.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(el).join(`
`)}function y2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function b2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function el(i){return i!==""}function tg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ng(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _2=/^[ \t]*#include +<([\w\d./]+)>/gm;function qh(i){return i.replace(_2,w2)}var M2=new Map;function w2(i,e){let t=st[e];if(t===void 0){let n=M2.get(e);if(n!==void 0)t=st[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return qh(t)}var S2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ig(i){return i.replace(S2,T2)}function T2(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function rg(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function A2(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ph?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===zm?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Mi&&(e="SHADOWMAP_TYPE_VSM"),e}function E2(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case gs:case xs:e="ENVMAP_TYPE_CUBE";break;case qa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function R2(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===xs&&(e="ENVMAP_MODE_REFRACTION"),e}function C2(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Xc:e="ENVMAP_BLENDING_MULTIPLY";break;case s0:e="ENVMAP_BLENDING_MIX";break;case o0:e="ENVMAP_BLENDING_ADD";break}return e}function I2(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function P2(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=A2(t),c=E2(t),d=R2(t),u=C2(t),h=I2(t),p=v2(t),g=y2(s),x=r.createProgram(),m,f,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(el).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(el).join(`
`),f.length>0&&(f+=`
`)):(m=[rg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(el).join(`
`),f=[rg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qi?"#define TONE_MAPPING":"",t.toneMapping!==Qi?st.tonemapping_pars_fragment:"",t.toneMapping!==Qi?g2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,m2("linearToOutputTexel",t.outputColorSpace),x2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(el).join(`
`)),o=qh(o),o=tg(o,t),o=ng(o,t),a=qh(a),a=tg(a,t),a=ng(a,t),o=ig(o),a=ig(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=y+m+o,_=y+f+a,R=J0(r,r.VERTEX_SHADER,v),A=J0(r,r.FRAGMENT_SHADER,_);r.attachShader(x,R),r.attachShader(x,A),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function T(S){if(i.debug.checkShaderErrors){let k=r.getProgramInfoLog(x).trim(),L=r.getShaderInfoLog(R).trim(),F=r.getShaderInfoLog(A).trim(),O=!0,N=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,R,A);else{let X=eg(r,R,"vertex"),G=eg(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+k+`
`+X+`
`+G)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(L===""||F==="")&&(N=!1);N&&(S.diagnostics={runnable:O,programLog:k,vertexShader:{log:L,prefix:m},fragmentShader:{log:F,prefix:f}})}r.deleteShader(R),r.deleteShader(A),E=new Mo(r,x),M=b2(r,x)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(x,u2)),b},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=h2++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=A,this}var L2=0,Yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new $h(e),t.set(e,n)),n}},$h=class{constructor(e){this.id=L2++,this.code=e,this.usedTimes=0}};function k2(i,e,t,n,r,s,o){let a=new pa,l=new Yh,c=new Set,d=[],u=r.logarithmicDepthBuffer,h=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,b,S,k,L){let F=k.fog,O=L.geometry,N=M.isMeshStandardMaterial?k.environment:null,X=(M.isMeshStandardMaterial?t:e).get(M.envMap||N),G=X&&X.mapping===qa?X.image.height:null,Q=g[M.type];M.precision!==null&&(p=r.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let se=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,q=se!==void 0?se.length:0,me=0;O.morphAttributes.position!==void 0&&(me=1),O.morphAttributes.normal!==void 0&&(me=2),O.morphAttributes.color!==void 0&&(me=3);let ge,ee,ne,_e;if(Q){let ot=Si[Q];ge=ot.vertexShader,ee=ot.fragmentShader}else ge=M.vertexShader,ee=M.fragmentShader,l.update(M),ne=l.getVertexShaderID(M),_e=l.getFragmentShaderID(M);let ue=i.getRenderTarget(),Me=i.state.buffers.depth.getReversed(),ke=L.isInstancedMesh===!0,be=L.isBatchedMesh===!0,pe=!!M.map,ve=!!M.matcap,D=!!X,I=!!M.aoMap,B=!!M.lightMap,z=!!M.bumpMap,Y=!!M.normalMap,H=!!M.displacementMap,ie=!!M.emissiveMap,Z=!!M.metalnessMap,C=!!M.roughnessMap,w=M.anisotropy>0,V=M.clearcoat>0,te=M.dispersion>0,re=M.iridescence>0,ae=M.sheen>0,Re=M.transmission>0,j=w&&!!M.anisotropyMap,de=V&&!!M.clearcoatMap,Ie=V&&!!M.clearcoatNormalMap,he=V&&!!M.clearcoatRoughnessMap,we=re&&!!M.iridescenceMap,Fe=re&&!!M.iridescenceThicknessMap,Pe=ae&&!!M.sheenColorMap,Ee=ae&&!!M.sheenRoughnessMap,Ye=!!M.specularMap,Le=!!M.specularColorMap,rt=!!M.specularIntensityMap,$=Re&&!!M.transmissionMap,Se=Re&&!!M.thicknessMap,oe=!!M.gradientMap,fe=!!M.alphaMap,Ce=M.alphaTest>0,Te=!!M.alphaHash,We=!!M.extensions,pt=Qi;M.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(pt=i.toneMapping);let Ct={shaderID:Q,shaderType:M.type,shaderName:M.name,vertexShader:ge,fragmentShader:ee,defines:M.defines,customVertexShaderID:ne,customFragmentShaderID:_e,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:be,batchingColor:be&&L._colorsTexture!==null,instancing:ke,instancingColor:ke&&L.instanceColor!==null,instancingMorph:ke&&L.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:en,alphaToCoverage:!!M.alphaToCoverage,map:pe,matcap:ve,envMap:D,envMapMode:D&&X.mapping,envMapCubeUVHeight:G,aoMap:I,lightMap:B,bumpMap:z,normalMap:Y,displacementMap:h&&H,emissiveMap:ie,normalMapObjectSpace:Y&&M.normalMapType===v0,normalMapTangentSpace:Y&&M.normalMapType===Ed,metalnessMap:Z,roughnessMap:C,anisotropy:w,anisotropyMap:j,clearcoat:V,clearcoatMap:de,clearcoatNormalMap:Ie,clearcoatRoughnessMap:he,dispersion:te,iridescence:re,iridescenceMap:we,iridescenceThicknessMap:Fe,sheen:ae,sheenColorMap:Pe,sheenRoughnessMap:Ee,specularMap:Ye,specularColorMap:Le,specularIntensityMap:rt,transmission:Re,transmissionMap:$,thicknessMap:Se,gradientMap:oe,opaque:M.transparent===!1&&M.blending===Qr&&M.alphaToCoverage===!1,alphaMap:fe,alphaTest:Ce,alphaHash:Te,combine:M.combine,mapUv:pe&&x(M.map.channel),aoMapUv:I&&x(M.aoMap.channel),lightMapUv:B&&x(M.lightMap.channel),bumpMapUv:z&&x(M.bumpMap.channel),normalMapUv:Y&&x(M.normalMap.channel),displacementMapUv:H&&x(M.displacementMap.channel),emissiveMapUv:ie&&x(M.emissiveMap.channel),metalnessMapUv:Z&&x(M.metalnessMap.channel),roughnessMapUv:C&&x(M.roughnessMap.channel),anisotropyMapUv:j&&x(M.anisotropyMap.channel),clearcoatMapUv:de&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Ie&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&x(M.sheenRoughnessMap.channel),specularMapUv:Ye&&x(M.specularMap.channel),specularColorMapUv:Le&&x(M.specularColorMap.channel),specularIntensityMapUv:rt&&x(M.specularIntensityMap.channel),transmissionMapUv:$&&x(M.transmissionMap.channel),thicknessMapUv:Se&&x(M.thicknessMap.channel),alphaMapUv:fe&&x(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Y||w),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(pe||fe),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Me,skinning:L.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:me,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&S.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,decodeVideoTexture:pe&&M.map.isVideoTexture===!0&&dt.getTransfer(M.map.colorSpace)===_t,decodeVideoTextureEmissive:ie&&M.emissiveMap.isVideoTexture===!0&&dt.getTransfer(M.emissiveMap.colorSpace)===_t,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Rt,flipSided:M.side===jt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:We&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&M.extensions.multiDraw===!0||be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ct.vertexUv1s=c.has(1),Ct.vertexUv2s=c.has(2),Ct.vertexUv3s=c.has(3),c.clear(),Ct}function f(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let S in M.defines)b.push(S),b.push(M.defines[S]);return M.isRawShaderMaterial===!1&&(y(b,M),v(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function y(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function v(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let b=g[M.type],S;if(b){let k=Si[b];S=P0.clone(k.uniforms)}else S=M.uniforms;return S}function R(M,b){let S;for(let k=0,L=d.length;k<L;k++){let F=d[k];if(F.cacheKey===b){S=F,++S.usedTimes;break}}return S===void 0&&(S=new P2(i,b,M,s),d.push(S)),S}function A(M){if(--M.usedTimes===0){let b=d.indexOf(M);d[b]=d[d.length-1],d.pop(),M.destroy()}}function T(M){l.remove(M)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:R,releaseProgram:A,releaseShaderCache:T,programs:d,dispose:E}}function D2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function N2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function sg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function og(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,h,p,g,x,m){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:h,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=f):(f.id=u.id,f.object=u,f.geometry=h,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),e++,f}function a(u,h,p,g,x,m){let f=o(u,h,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?r.push(f):t.push(f)}function l(u,h,p,g,x,m){let f=o(u,h,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?r.unshift(f):t.unshift(f)}function c(u,h){t.length>1&&t.sort(u||N2),n.length>1&&n.sort(h||sg),r.length>1&&r.sort(h||sg)}function d(){for(let u=e,h=i.length;u<h;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:d,sort:c}}function U2(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new og,i.set(n,[o])):r>=s.length?(o=new og,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function F2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Ge};break;case"SpotLight":t={position:new U,direction:new U,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function B2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var O2=0;function z2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function H2(i){let e=new F2,t=B2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let r=new U,s=new tt,o=new tt;function a(c){let d=0,u=0,h=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,y=0,v=0,_=0,R=0,A=0,T=0;c.sort(z2);for(let M=0,b=c.length;M<b;M++){let S=c[M],k=S.color,L=S.intensity,F=S.distance,O=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)d+=k.r*L,u+=k.g*L,h+=k.b*L;else if(S.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(S.sh.coefficients[N],L);T++}else if(S.isDirectionalLight){let N=e.get(S);if(N.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let X=S.shadow,G=t.get(S);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=O,n.directionalShadowMatrix[p]=S.shadow.matrix,y++}n.directional[p]=N,p++}else if(S.isSpotLight){let N=e.get(S);N.position.setFromMatrixPosition(S.matrixWorld),N.color.copy(k).multiplyScalar(L),N.distance=F,N.coneCos=Math.cos(S.angle),N.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),N.decay=S.decay,n.spot[x]=N;let X=S.shadow;if(S.map&&(n.spotLightMap[R]=S.map,R++,X.updateMatrices(S),S.castShadow&&A++),n.spotLightMatrix[x]=X.matrix,S.castShadow){let G=t.get(S);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=O,_++}x++}else if(S.isRectAreaLight){let N=e.get(S);N.color.copy(k).multiplyScalar(L),N.halfWidth.set(S.width*.5,0,0),N.halfHeight.set(0,S.height*.5,0),n.rectArea[m]=N,m++}else if(S.isPointLight){let N=e.get(S);if(N.color.copy(S.color).multiplyScalar(S.intensity),N.distance=S.distance,N.decay=S.decay,S.castShadow){let X=S.shadow,G=t.get(S);G.shadowIntensity=X.intensity,G.shadowBias=X.bias,G.shadowNormalBias=X.normalBias,G.shadowRadius=X.radius,G.shadowMapSize=X.mapSize,G.shadowCameraNear=X.camera.near,G.shadowCameraFar=X.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=S.shadow.matrix,v++}n.point[g]=N,g++}else if(S.isHemisphereLight){let N=e.get(S);N.skyColor.copy(S.color).multiplyScalar(L),N.groundColor.copy(S.groundColor).multiplyScalar(L),n.hemi[f]=N,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=h;let E=n.hash;(E.directionalLength!==p||E.pointLength!==g||E.spotLength!==x||E.rectAreaLength!==m||E.hemiLength!==f||E.numDirectionalShadows!==y||E.numPointShadows!==v||E.numSpotShadows!==_||E.numSpotMaps!==R||E.numLightProbes!==T)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+R-A,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=T,E.directionalLength=p,E.pointLength=g,E.spotLength=x,E.rectAreaLength=m,E.hemiLength=f,E.numDirectionalShadows=y,E.numPointShadows=v,E.numSpotShadows=_,E.numSpotMaps=R,E.numLightProbes=T,n.version=O2++)}function l(c,d){let u=0,h=0,p=0,g=0,x=0,m=d.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){let v=c[f];if(v.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),u++}else if(v.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let _=n.point[h];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),h++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function ag(i){let e=new H2(i),t=[],n=[];function r(d){c.camera=d,t.length=0,n.length=0}function s(d){t.push(d)}function o(d){n.push(d)}function a(){e.setup(t)}function l(d){e.setupView(t,d)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function G2(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new ag(i),e.set(r,[a])):s>=o.length?(a=new ag(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var V2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,W2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function X2(i,e,t){let n=new lo,r=new ye,s=new ye,o=new gt,a=new Cc({depthPacking:x0}),l=new Ic,c={},d=t.maxTextureSize,u={[ii]:jt,[jt]:ii,[Rt]:Rt},h=new Gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:V2,fragmentShader:W2}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new at;g.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Qe(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ph;let f=this.type;this.render=function(A,T,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Ki),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let L=f!==Mi&&this.type===Mi,F=f===Mi&&this.type!==Mi;for(let O=0,N=A.length;O<N;O++){let X=A[O],G=X.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);let Q=G.getFrameExtents();if(r.multiply(Q),s.copy(G.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/Q.x),r.x=s.x*Q.x,G.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/Q.y),r.y=s.y*Q.y,G.mapSize.y=s.y)),G.map===null||L===!0||F===!0){let q=this.type!==Mi?{minFilter:Qt,magFilter:Qt}:{};G.map!==null&&G.map.dispose(),G.map=new bn(r.x,r.y,q),G.map.texture.name=X.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let se=G.getViewportCount();for(let q=0;q<se;q++){let me=G.getViewport(q);o.set(s.x*me.x,s.y*me.y,s.x*me.z,s.y*me.w),k.viewport(o),G.updateMatrices(X,q),n=G.getFrustum(),_(T,E,G.camera,X,this.type)}G.isPointLightShadow!==!0&&this.type===Mi&&y(G,E),G.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(M,b,S)};function y(A,T){let E=e.update(x);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new bn(r.x,r.y)),h.uniforms.shadow_pass.value=A.map.texture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(T,null,E,h,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(T,null,E,p,x,null)}function v(A,T,E,M){let b=null,S=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(S!==void 0)b=S;else if(b=E.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let k=b.uuid,L=T.uuid,F=c[k];F===void 0&&(F={},c[k]=F);let O=F[L];O===void 0&&(O=b.clone(),F[L]=O,T.addEventListener("dispose",R)),b=O}if(b.visible=T.visible,b.wireframe=T.wireframe,M===Mi?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:u[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,E.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let k=i.properties.get(b);k.light=E}return b}function _(A,T,E,M,b){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===Mi)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);let L=e.update(A),F=A.material;if(Array.isArray(F)){let O=L.groups;for(let N=0,X=O.length;N<X;N++){let G=O[N],Q=F[G.materialIndex];if(Q&&Q.visible){let se=v(A,Q,M,b);A.onBeforeShadow(i,A,T,E,L,se,G),i.renderBufferDirect(E,null,L,se,A,G),A.onAfterShadow(i,A,T,E,L,se,G)}}}else if(F.visible){let O=v(A,F,M,b);A.onBeforeShadow(i,A,T,E,L,O,null),i.renderBufferDirect(E,null,L,O,A,null),A.onAfterShadow(i,A,T,E,L,O,null)}}let k=A.children;for(let L=0,F=k.length;L<F;L++)_(k[L],T,E,M,b)}function R(A){A.target.removeEventListener("dispose",R);for(let E in c){let M=c[E],b=A.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var q2={[Bc]:Oc,[zc]:Vc,[Hc]:Wc,[es]:Gc,[Oc]:Bc,[Vc]:zc,[Wc]:Hc,[Gc]:es};function Y2(i,e){function t(){let $=!1,Se=new gt,oe=null,fe=new gt(0,0,0,0);return{setMask:function(Ce){oe!==Ce&&!$&&(i.colorMask(Ce,Ce,Ce,Ce),oe=Ce)},setLocked:function(Ce){$=Ce},setClear:function(Ce,Te,We,pt,Ct){Ct===!0&&(Ce*=pt,Te*=pt,We*=pt),Se.set(Ce,Te,We,pt),fe.equals(Se)===!1&&(i.clearColor(Ce,Te,We,pt),fe.copy(Se))},reset:function(){$=!1,oe=null,fe.set(-1,0,0,0)}}}function n(){let $=!1,Se=!1,oe=null,fe=null,Ce=null;return{setReversed:function(Te){if(Se!==Te){let We=e.get("EXT_clip_control");Te?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),Se=Te;let pt=Ce;Ce=null,this.setClear(pt)}},getReversed:function(){return Se},setTest:function(Te){Te?ue(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(Te){oe!==Te&&!$&&(i.depthMask(Te),oe=Te)},setFunc:function(Te){if(Se&&(Te=q2[Te]),fe!==Te){switch(Te){case Bc:i.depthFunc(i.NEVER);break;case Oc:i.depthFunc(i.ALWAYS);break;case zc:i.depthFunc(i.LESS);break;case es:i.depthFunc(i.LEQUAL);break;case Hc:i.depthFunc(i.EQUAL);break;case Gc:i.depthFunc(i.GEQUAL);break;case Vc:i.depthFunc(i.GREATER);break;case Wc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=Te}},setLocked:function(Te){$=Te},setClear:function(Te){Ce!==Te&&(Se&&(Te=1-Te),i.clearDepth(Te),Ce=Te)},reset:function(){$=!1,oe=null,fe=null,Ce=null,Se=!1}}}function r(){let $=!1,Se=null,oe=null,fe=null,Ce=null,Te=null,We=null,pt=null,Ct=null;return{setTest:function(ot){$||(ot?ue(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(ot){Se!==ot&&!$&&(i.stencilMask(ot),Se=ot)},setFunc:function(ot,Kt,cn){(oe!==ot||fe!==Kt||Ce!==cn)&&(i.stencilFunc(ot,Kt,cn),oe=ot,fe=Kt,Ce=cn)},setOp:function(ot,Kt,cn){(Te!==ot||We!==Kt||pt!==cn)&&(i.stencilOp(ot,Kt,cn),Te=ot,We=Kt,pt=cn)},setLocked:function(ot){$=ot},setClear:function(ot){Ct!==ot&&(i.clearStencil(ot),Ct=ot)},reset:function(){$=!1,Se=null,oe=null,fe=null,Ce=null,Te=null,We=null,pt=null,Ct=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,d={},u={},h=new WeakMap,p=[],g=null,x=!1,m=null,f=null,y=null,v=null,_=null,R=null,A=null,T=new Ge(0,0,0),E=0,M=!1,b=null,S=null,k=null,L=null,F=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,X=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(G)[1]),N=X>=1):G.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),N=X>=2);let Q=null,se={},q=i.getParameter(i.SCISSOR_BOX),me=i.getParameter(i.VIEWPORT),ge=new gt().fromArray(q),ee=new gt().fromArray(me);function ne($,Se,oe,fe){let Ce=new Uint8Array(4),Te=i.createTexture();i.bindTexture($,Te),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<oe;We++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(Se,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(Se+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return Te}let _e={};_e[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),_e[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),_e[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),_e[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(i.DEPTH_TEST),o.setFunc(es),z(!1),Y(fh),ue(i.CULL_FACE),I(Ki);function ue($){d[$]!==!0&&(i.enable($),d[$]=!0)}function Me($){d[$]!==!1&&(i.disable($),d[$]=!1)}function ke($,Se){return u[$]!==Se?(i.bindFramebuffer($,Se),u[$]=Se,$===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Se),$===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Se),!0):!1}function be($,Se){let oe=p,fe=!1;if($){oe=h.get(Se),oe===void 0&&(oe=[],h.set(Se,oe));let Ce=$.textures;if(oe.length!==Ce.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let Te=0,We=Ce.length;Te<We;Te++)oe[Te]=i.COLOR_ATTACHMENT0+Te;oe.length=Ce.length,fe=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,fe=!0);fe&&i.drawBuffers(oe)}function pe($){return g!==$?(i.useProgram($),g=$,!0):!1}let ve={[br]:i.FUNC_ADD,[Gm]:i.FUNC_SUBTRACT,[Vm]:i.FUNC_REVERSE_SUBTRACT};ve[Wm]=i.MIN,ve[Xm]=i.MAX;let D={[qm]:i.ZERO,[Ym]:i.ONE,[$m]:i.SRC_COLOR,[pc]:i.SRC_ALPHA,[e0]:i.SRC_ALPHA_SATURATE,[Jm]:i.DST_COLOR,[jm]:i.DST_ALPHA,[Zm]:i.ONE_MINUS_SRC_COLOR,[mc]:i.ONE_MINUS_SRC_ALPHA,[Qm]:i.ONE_MINUS_DST_COLOR,[Km]:i.ONE_MINUS_DST_ALPHA,[t0]:i.CONSTANT_COLOR,[n0]:i.ONE_MINUS_CONSTANT_COLOR,[i0]:i.CONSTANT_ALPHA,[r0]:i.ONE_MINUS_CONSTANT_ALPHA};function I($,Se,oe,fe,Ce,Te,We,pt,Ct,ot){if($===Ki){x===!0&&(Me(i.BLEND),x=!1);return}if(x===!1&&(ue(i.BLEND),x=!0),$!==Hm){if($!==m||ot!==M){if((f!==br||_!==br)&&(i.blendEquation(i.FUNC_ADD),f=br,_=br),ot)switch($){case Qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ji:i.blendFunc(i.ONE,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case Qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ji:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}y=null,v=null,R=null,A=null,T.set(0,0,0),E=0,m=$,M=ot}return}Ce=Ce||Se,Te=Te||oe,We=We||fe,(Se!==f||Ce!==_)&&(i.blendEquationSeparate(ve[Se],ve[Ce]),f=Se,_=Ce),(oe!==y||fe!==v||Te!==R||We!==A)&&(i.blendFuncSeparate(D[oe],D[fe],D[Te],D[We]),y=oe,v=fe,R=Te,A=We),(pt.equals(T)===!1||Ct!==E)&&(i.blendColor(pt.r,pt.g,pt.b,Ct),T.copy(pt),E=Ct),m=$,M=!1}function B($,Se){$.side===Rt?Me(i.CULL_FACE):ue(i.CULL_FACE);let oe=$.side===jt;Se&&(oe=!oe),z(oe),$.blending===Qr&&$.transparent===!1?I(Ki):I($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),s.setMask($.colorWrite);let fe=$.stencilWrite;a.setTest(fe),fe&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),ie($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)}function z($){b!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),b=$)}function Y($){$!==Bm?(ue(i.CULL_FACE),$!==S&&($===fh?i.cullFace(i.BACK):$===Om?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),S=$}function H($){$!==k&&(N&&i.lineWidth($),k=$)}function ie($,Se,oe){$?(ue(i.POLYGON_OFFSET_FILL),(L!==Se||F!==oe)&&(i.polygonOffset(Se,oe),L=Se,F=oe)):Me(i.POLYGON_OFFSET_FILL)}function Z($){$?ue(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)}function C($){$===void 0&&($=i.TEXTURE0+O-1),Q!==$&&(i.activeTexture($),Q=$)}function w($,Se,oe){oe===void 0&&(Q===null?oe=i.TEXTURE0+O-1:oe=Q);let fe=se[oe];fe===void 0&&(fe={type:void 0,texture:void 0},se[oe]=fe),(fe.type!==$||fe.texture!==Se)&&(Q!==oe&&(i.activeTexture(oe),Q=oe),i.bindTexture($,Se||_e[$]),fe.type=$,fe.texture=Se)}function V(){let $=se[Q];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function te(){try{i.compressedTexImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function re(){try{i.compressedTexImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ae(){try{i.texSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Re(){try{i.texSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function j(){try{i.compressedTexSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function de(){try{i.compressedTexSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ie(){try{i.texStorage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function he(){try{i.texStorage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function we(){try{i.texImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Fe(){try{i.texImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Pe($){ge.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),ge.copy($))}function Ee($){ee.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),ee.copy($))}function Ye($,Se){let oe=c.get(Se);oe===void 0&&(oe=new WeakMap,c.set(Se,oe));let fe=oe.get($);fe===void 0&&(fe=i.getUniformBlockIndex(Se,$.name),oe.set($,fe))}function Le($,Se){let fe=c.get(Se).get($);l.get(Se)!==fe&&(i.uniformBlockBinding(Se,fe,$.__bindingPointIndex),l.set(Se,fe))}function rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},Q=null,se={},u={},h=new WeakMap,p=[],g=null,x=!1,m=null,f=null,y=null,v=null,_=null,R=null,A=null,T=new Ge(0,0,0),E=0,M=!1,b=null,S=null,k=null,L=null,F=null,ge.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ue,disable:Me,bindFramebuffer:ke,drawBuffers:be,useProgram:pe,setBlending:I,setMaterial:B,setFlipSided:z,setCullFace:Y,setLineWidth:H,setPolygonOffset:ie,setScissorTest:Z,activeTexture:C,bindTexture:w,unbindTexture:V,compressedTexImage2D:te,compressedTexImage3D:re,texImage2D:we,texImage3D:Fe,updateUBOMapping:Ye,uniformBlockBinding:Le,texStorage2D:Ie,texStorage3D:he,texSubImage2D:ae,texSubImage3D:Re,compressedTexSubImage2D:j,compressedTexSubImage3D:de,scissor:Pe,viewport:Ee,reset:rt}}function $2(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ye,d=new WeakMap,u,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,w){return p?new OffscreenCanvas(C,w):ro("canvas")}function x(C,w,V){let te=1,re=Z(C);if((re.width>V||re.height>V)&&(te=V/Math.max(re.width,re.height)),te<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ae=Math.floor(te*re.width),Re=Math.floor(te*re.height);u===void 0&&(u=g(ae,Re));let j=w?g(ae,Re):u;return j.width=ae,j.height=Re,j.getContext("2d").drawImage(C,0,0,ae,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ae+"x"+Re+")."),j}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),C;return C}function m(C){return C.generateMipmaps}function f(C){i.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,w,V,te,re=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ae=w;if(w===i.RED&&(V===i.FLOAT&&(ae=i.R32F),V===i.HALF_FLOAT&&(ae=i.R16F),V===i.UNSIGNED_BYTE&&(ae=i.R8)),w===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(ae=i.R8UI),V===i.UNSIGNED_SHORT&&(ae=i.R16UI),V===i.UNSIGNED_INT&&(ae=i.R32UI),V===i.BYTE&&(ae=i.R8I),V===i.SHORT&&(ae=i.R16I),V===i.INT&&(ae=i.R32I)),w===i.RG&&(V===i.FLOAT&&(ae=i.RG32F),V===i.HALF_FLOAT&&(ae=i.RG16F),V===i.UNSIGNED_BYTE&&(ae=i.RG8)),w===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(ae=i.RG8UI),V===i.UNSIGNED_SHORT&&(ae=i.RG16UI),V===i.UNSIGNED_INT&&(ae=i.RG32UI),V===i.BYTE&&(ae=i.RG8I),V===i.SHORT&&(ae=i.RG16I),V===i.INT&&(ae=i.RG32I)),w===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),V===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),V===i.UNSIGNED_INT&&(ae=i.RGB32UI),V===i.BYTE&&(ae=i.RGB8I),V===i.SHORT&&(ae=i.RGB16I),V===i.INT&&(ae=i.RGB32I)),w===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),V===i.UNSIGNED_INT&&(ae=i.RGBA32UI),V===i.BYTE&&(ae=i.RGBA8I),V===i.SHORT&&(ae=i.RGBA16I),V===i.INT&&(ae=i.RGBA32I)),w===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),w===i.RGBA){let Re=re?ua:dt.getTransfer(te);V===i.FLOAT&&(ae=i.RGBA32F),V===i.HALF_FLOAT&&(ae=i.RGBA16F),V===i.UNSIGNED_BYTE&&(ae=Re===_t?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function _(C,w){let V;return C?w===null||w===Er||w===xo?V=i.DEPTH24_STENCIL8:w===Hn?V=i.DEPTH32F_STENCIL8:w===go&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Er||w===xo?V=i.DEPTH_COMPONENT24:w===Hn?V=i.DEPTH_COMPONENT32F:w===go&&(V=i.DEPTH_COMPONENT16),V}function R(C,w){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Qt&&C.minFilter!==fn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function A(C){let w=C.target;w.removeEventListener("dispose",A),E(w),w.isVideoTexture&&d.delete(w)}function T(C){let w=C.target;w.removeEventListener("dispose",T),b(w)}function E(C){let w=n.get(C);if(w.__webglInit===void 0)return;let V=C.source,te=h.get(V);if(te){let re=te[w.__cacheKey];re.usedTimes--,re.usedTimes===0&&M(C),Object.keys(te).length===0&&h.delete(V)}n.remove(C)}function M(C){let w=n.get(C);i.deleteTexture(w.__webglTexture);let V=C.source,te=h.get(V);delete te[w.__cacheKey],o.memory.textures--}function b(C){let w=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(w.__webglFramebuffer[te]))for(let re=0;re<w.__webglFramebuffer[te].length;re++)i.deleteFramebuffer(w.__webglFramebuffer[te][re]);else i.deleteFramebuffer(w.__webglFramebuffer[te]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[te])}else{if(Array.isArray(w.__webglFramebuffer))for(let te=0;te<w.__webglFramebuffer.length;te++)i.deleteFramebuffer(w.__webglFramebuffer[te]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let te=0;te<w.__webglColorRenderbuffer.length;te++)w.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[te]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let V=C.textures;for(let te=0,re=V.length;te<re;te++){let ae=n.get(V[te]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),o.memory.textures--),n.remove(V[te])}n.remove(C)}let S=0;function k(){S=0}function L(){let C=S;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),S+=1,C}function F(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function O(C,w){let V=n.get(C);if(C.isVideoTexture&&H(C),C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){let te=C.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(V,C,w);return}}t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+w)}function N(C,w){let V=n.get(C);if(C.version>0&&V.__version!==C.version){ee(V,C,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+w)}function X(C,w){let V=n.get(C);if(C.version>0&&V.__version!==C.version){ee(V,C,w);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+w)}function G(C,w){let V=n.get(C);if(C.version>0&&V.__version!==C.version){ne(V,C,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+w)}let Q={[zt]:i.REPEAT,[mi]:i.CLAMP_TO_EDGE,[_r]:i.MIRRORED_REPEAT},se={[Qt]:i.NEAREST,[Yc]:i.NEAREST_MIPMAP_NEAREST,[vs]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[mo]:i.LINEAR_MIPMAP_NEAREST,[oi]:i.LINEAR_MIPMAP_LINEAR},q={[y0]:i.NEVER,[T0]:i.ALWAYS,[b0]:i.LESS,[Rh]:i.LEQUAL,[_0]:i.EQUAL,[S0]:i.GEQUAL,[M0]:i.GREATER,[w0]:i.NOTEQUAL};function me(C,w){if(w.type===Hn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===fn||w.magFilter===mo||w.magFilter===vs||w.magFilter===oi||w.minFilter===fn||w.minFilter===mo||w.minFilter===vs||w.minFilter===oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Q[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Q[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Q[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,se[w.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,se[w.minFilter]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,q[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Qt||w.minFilter!==vs&&w.minFilter!==oi||w.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ge(C,w){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",A));let te=w.source,re=h.get(te);re===void 0&&(re={},h.set(te,re));let ae=F(w);if(ae!==C.__cacheKey){re[ae]===void 0&&(re[ae]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),re[ae].usedTimes++;let Re=re[C.__cacheKey];Re!==void 0&&(re[C.__cacheKey].usedTimes--,Re.usedTimes===0&&M(w)),C.__cacheKey=ae,C.__webglTexture=re[ae].texture}return V}function ee(C,w,V){let te=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(te=i.TEXTURE_3D);let re=ge(C,w),ae=w.source;t.bindTexture(te,C.__webglTexture,i.TEXTURE0+V);let Re=n.get(ae);if(ae.version!==Re.__version||re===!0){t.activeTexture(i.TEXTURE0+V);let j=dt.getPrimaries(dt.workingColorSpace),de=w.colorSpace===tr?null:dt.getPrimaries(w.colorSpace),Ie=w.colorSpace===tr||j===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let he=x(w.image,!1,r.maxTextureSize);he=ie(w,he);let we=s.convert(w.format,w.colorSpace),Fe=s.convert(w.type),Pe=v(w.internalFormat,we,Fe,w.colorSpace,w.isVideoTexture);me(te,w);let Ee,Ye=w.mipmaps,Le=w.isVideoTexture!==!0,rt=Re.__version===void 0||re===!0,$=ae.dataReady,Se=R(w,he);if(w.isDepthTexture)Pe=_(w.format===vo,w.type),rt&&(Le?t.texStorage2D(i.TEXTURE_2D,1,Pe,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,Pe,he.width,he.height,0,we,Fe,null));else if(w.isDataTexture)if(Ye.length>0){Le&&rt&&t.texStorage2D(i.TEXTURE_2D,Se,Pe,Ye[0].width,Ye[0].height);for(let oe=0,fe=Ye.length;oe<fe;oe++)Ee=Ye[oe],Le?$&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Ee.width,Ee.height,we,Fe,Ee.data):t.texImage2D(i.TEXTURE_2D,oe,Pe,Ee.width,Ee.height,0,we,Fe,Ee.data);w.generateMipmaps=!1}else Le?(rt&&t.texStorage2D(i.TEXTURE_2D,Se,Pe,he.width,he.height),$&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he.width,he.height,we,Fe,he.data)):t.texImage2D(i.TEXTURE_2D,0,Pe,he.width,he.height,0,we,Fe,he.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Le&&rt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,Pe,Ye[0].width,Ye[0].height,he.depth);for(let oe=0,fe=Ye.length;oe<fe;oe++)if(Ee=Ye[oe],w.format!==mn)if(we!==null)if(Le){if($)if(w.layerUpdates.size>0){let Ce=Uh(Ee.width,Ee.height,w.format,w.type);for(let Te of w.layerUpdates){let We=Ee.data.subarray(Te*Ce/Ee.data.BYTES_PER_ELEMENT,(Te+1)*Ce/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,Te,Ee.width,Ee.height,1,we,We)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Ee.width,Ee.height,he.depth,we,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,Pe,Ee.width,Ee.height,he.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Le?$&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Ee.width,Ee.height,he.depth,we,Fe,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,Pe,Ee.width,Ee.height,he.depth,0,we,Fe,Ee.data)}else{Le&&rt&&t.texStorage2D(i.TEXTURE_2D,Se,Pe,Ye[0].width,Ye[0].height);for(let oe=0,fe=Ye.length;oe<fe;oe++)Ee=Ye[oe],w.format!==mn?we!==null?Le?$&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,Ee.width,Ee.height,we,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,Pe,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Le?$&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Ee.width,Ee.height,we,Fe,Ee.data):t.texImage2D(i.TEXTURE_2D,oe,Pe,Ee.width,Ee.height,0,we,Fe,Ee.data)}else if(w.isDataArrayTexture)if(Le){if(rt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Se,Pe,he.width,he.height,he.depth),$)if(w.layerUpdates.size>0){let oe=Uh(he.width,he.height,w.format,w.type);for(let fe of w.layerUpdates){let Ce=he.data.subarray(fe*oe/he.data.BYTES_PER_ELEMENT,(fe+1)*oe/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,he.width,he.height,1,we,Fe,Ce)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,we,Fe,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Pe,he.width,he.height,he.depth,0,we,Fe,he.data);else if(w.isData3DTexture)Le?(rt&&t.texStorage3D(i.TEXTURE_3D,Se,Pe,he.width,he.height,he.depth),$&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,we,Fe,he.data)):t.texImage3D(i.TEXTURE_3D,0,Pe,he.width,he.height,he.depth,0,we,Fe,he.data);else if(w.isFramebufferTexture){if(rt)if(Le)t.texStorage2D(i.TEXTURE_2D,Se,Pe,he.width,he.height);else{let oe=he.width,fe=he.height;for(let Ce=0;Ce<Se;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,Pe,oe,fe,0,we,Fe,null),oe>>=1,fe>>=1}}else if(Ye.length>0){if(Le&&rt){let oe=Z(Ye[0]);t.texStorage2D(i.TEXTURE_2D,Se,Pe,oe.width,oe.height)}for(let oe=0,fe=Ye.length;oe<fe;oe++)Ee=Ye[oe],Le?$&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,we,Fe,Ee):t.texImage2D(i.TEXTURE_2D,oe,Pe,we,Fe,Ee);w.generateMipmaps=!1}else if(Le){if(rt){let oe=Z(he);t.texStorage2D(i.TEXTURE_2D,Se,Pe,oe.width,oe.height)}$&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,Fe,he)}else t.texImage2D(i.TEXTURE_2D,0,Pe,we,Fe,he);m(w)&&f(te),Re.__version=ae.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function ne(C,w,V){if(w.image.length!==6)return;let te=ge(C,w),re=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);let ae=n.get(re);if(re.version!==ae.__version||te===!0){t.activeTexture(i.TEXTURE0+V);let Re=dt.getPrimaries(dt.workingColorSpace),j=w.colorSpace===tr?null:dt.getPrimaries(w.colorSpace),de=w.colorSpace===tr||Re===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let Ie=w.isCompressedTexture||w.image[0].isCompressedTexture,he=w.image[0]&&w.image[0].isDataTexture,we=[];for(let fe=0;fe<6;fe++)!Ie&&!he?we[fe]=x(w.image[fe],!0,r.maxCubemapSize):we[fe]=he?w.image[fe].image:w.image[fe],we[fe]=ie(w,we[fe]);let Fe=we[0],Pe=s.convert(w.format,w.colorSpace),Ee=s.convert(w.type),Ye=v(w.internalFormat,Pe,Ee,w.colorSpace),Le=w.isVideoTexture!==!0,rt=ae.__version===void 0||te===!0,$=re.dataReady,Se=R(w,Fe);me(i.TEXTURE_CUBE_MAP,w);let oe;if(Ie){Le&&rt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,Ye,Fe.width,Fe.height);for(let fe=0;fe<6;fe++){oe=we[fe].mipmaps;for(let Ce=0;Ce<oe.length;Ce++){let Te=oe[Ce];w.format!==mn?Pe!==null?Le?$&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce,0,0,Te.width,Te.height,Pe,Te.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce,Ye,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce,0,0,Te.width,Te.height,Pe,Ee,Te.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce,Ye,Te.width,Te.height,0,Pe,Ee,Te.data)}}}else{if(oe=w.mipmaps,Le&&rt){oe.length>0&&Se++;let fe=Z(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Se,Ye,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(he){Le?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,we[fe].width,we[fe].height,Pe,Ee,we[fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Ye,we[fe].width,we[fe].height,0,Pe,Ee,we[fe].data);for(let Ce=0;Ce<oe.length;Ce++){let We=oe[Ce].image[fe].image;Le?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce+1,0,0,We.width,We.height,Pe,Ee,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce+1,Ye,We.width,We.height,0,Pe,Ee,We.data)}}else{Le?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Pe,Ee,we[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Ye,Pe,Ee,we[fe]);for(let Ce=0;Ce<oe.length;Ce++){let Te=oe[Ce];Le?$&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce+1,0,0,Pe,Ee,Te.image[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ce+1,Ye,Pe,Ee,Te.image[fe])}}}m(w)&&f(i.TEXTURE_CUBE_MAP),ae.__version=re.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function _e(C,w,V,te,re,ae){let Re=s.convert(V.format,V.colorSpace),j=s.convert(V.type),de=v(V.internalFormat,Re,j,V.colorSpace),Ie=n.get(w),he=n.get(V);if(he.__renderTarget=w,!Ie.__hasExternalTextures){let we=Math.max(1,w.width>>ae),Fe=Math.max(1,w.height>>ae);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,ae,de,we,Fe,w.depth,0,Re,j,null):t.texImage2D(re,ae,de,we,Fe,0,Re,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Y(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,re,he.__webglTexture,0,z(w)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,re,he.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(C,w,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){let te=w.depthTexture,re=te&&te.isDepthTexture?te.type:null,ae=_(w.stencilBuffer,re),Re=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=z(w);Y(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,j,ae,w.width,w.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,j,ae,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ae,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,C)}else{let te=w.textures;for(let re=0;re<te.length;re++){let ae=te[re],Re=s.convert(ae.format,ae.colorSpace),j=s.convert(ae.type),de=v(ae.internalFormat,Re,j,ae.colorSpace),Ie=z(w);V&&Y(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,de,w.width,w.height):Y(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie,de,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,de,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=n.get(w.depthTexture);te.__renderTarget=w,(!te.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),O(w.depthTexture,0);let re=te.__webglTexture,ae=z(w);if(w.depthTexture.format===io)Y(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0);else if(w.depthTexture.format===vo)Y(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function ke(C){let w=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let te=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),te){let re=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,te.removeEventListener("dispose",re)};te.addEventListener("dispose",re),w.__depthDisposeCallback=re}w.__boundDepthTexture=te}if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Me(w.__webglFramebuffer,C)}else if(V){w.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[te]),w.__webglDepthbuffer[te]===void 0)w.__webglDepthbuffer[te]=i.createRenderbuffer(),ue(w.__webglDepthbuffer[te],C,!1);else{let re=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=w.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,ae)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ue(w.__webglDepthbuffer,C,!1);else{let te=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function be(C,w,V){let te=n.get(C);w!==void 0&&_e(te.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&ke(C)}function pe(C){let w=C.texture,V=n.get(C),te=n.get(w);C.addEventListener("dispose",T);let re=C.textures,ae=C.isWebGLCubeRenderTarget===!0,Re=re.length>1;if(Re||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=w.version,o.memory.textures++),ae){V.__webglFramebuffer=[];for(let j=0;j<6;j++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[j]=[];for(let de=0;de<w.mipmaps.length;de++)V.__webglFramebuffer[j][de]=i.createFramebuffer()}else V.__webglFramebuffer[j]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let j=0;j<w.mipmaps.length;j++)V.__webglFramebuffer[j]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Re)for(let j=0,de=re.length;j<de;j++){let Ie=n.get(re[j]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Y(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let j=0;j<re.length;j++){let de=re[j];V.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[j]);let Ie=s.convert(de.format,de.colorSpace),he=s.convert(de.type),we=v(de.internalFormat,Ie,he,de.colorSpace,C.isXRRenderTarget===!0),Fe=z(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,we,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,V.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),ue(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),me(i.TEXTURE_CUBE_MAP,w);for(let j=0;j<6;j++)if(w.mipmaps&&w.mipmaps.length>0)for(let de=0;de<w.mipmaps.length;de++)_e(V.__webglFramebuffer[j][de],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,de);else _e(V.__webglFramebuffer[j],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);m(w)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let j=0,de=re.length;j<de;j++){let Ie=re[j],he=n.get(Ie);t.bindTexture(i.TEXTURE_2D,he.__webglTexture),me(i.TEXTURE_2D,Ie),_e(V.__webglFramebuffer,C,Ie,i.COLOR_ATTACHMENT0+j,i.TEXTURE_2D,0),m(Ie)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,te.__webglTexture),me(j,w),w.mipmaps&&w.mipmaps.length>0)for(let de=0;de<w.mipmaps.length;de++)_e(V.__webglFramebuffer[de],C,w,i.COLOR_ATTACHMENT0,j,de);else _e(V.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,j,0);m(w)&&f(j),t.unbindTexture()}C.depthBuffer&&ke(C)}function ve(C){let w=C.textures;for(let V=0,te=w.length;V<te;V++){let re=w[V];if(m(re)){let ae=y(C),Re=n.get(re).__webglTexture;t.bindTexture(ae,Re),f(ae),t.unbindTexture()}}}let D=[],I=[];function B(C){if(C.samples>0){if(Y(C)===!1){let w=C.textures,V=C.width,te=C.height,re=i.COLOR_BUFFER_BIT,ae=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(C),j=w.length>1;if(j)for(let de=0;de<w.length;de++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let de=0;de<w.length;de++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[de]);let Ie=n.get(w[de]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ie,0)}i.blitFramebuffer(0,0,V,te,0,0,V,te,re,i.NEAREST),l===!0&&(D.length=0,I.length=0,D.push(i.COLOR_ATTACHMENT0+de),C.depthBuffer&&C.resolveDepthBuffer===!1&&(D.push(ae),I.push(ae),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,D))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let de=0;de<w.length;de++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,Re.__webglColorRenderbuffer[de]);let Ie=n.get(w[de]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,Ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function z(C){return Math.min(r.maxSamples,C.samples)}function Y(C){let w=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function H(C){let w=o.render.frame;d.get(C)!==w&&(d.set(C,w),C.update())}function ie(C,w){let V=C.colorSpace,te=C.format,re=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==en&&V!==tr&&(dt.getTransfer(V)===_t?(te!==mn||re!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function Z(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=k,this.setTexture2D=O,this.setTexture2DArray=N,this.setTexture3D=X,this.setTextureCube=G,this.rebindTextures=be,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=B,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Y}function Z2(i,e){function t(n,r=tr){let s,o=dt.getTransfer(r);if(n===wi)return i.UNSIGNED_BYTE;if(n===Zc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vh)return i.BYTE;if(n===yh)return i.SHORT;if(n===go)return i.UNSIGNED_SHORT;if(n===$c)return i.INT;if(n===Er)return i.UNSIGNED_INT;if(n===Hn)return i.FLOAT;if(n===er)return i.HALF_FLOAT;if(n===_h)return i.ALPHA;if(n===Mh)return i.RGB;if(n===mn)return i.RGBA;if(n===wh)return i.LUMINANCE;if(n===Sh)return i.LUMINANCE_ALPHA;if(n===io)return i.DEPTH_COMPONENT;if(n===vo)return i.DEPTH_STENCIL;if(n===Kc)return i.RED;if(n===Jc)return i.RED_INTEGER;if(n===Th)return i.RG;if(n===Qc)return i.RG_INTEGER;if(n===ed)return i.RGBA_INTEGER;if(n===Ya||n===$a||n===Za||n===ja)if(o===_t)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ya)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Za)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ja)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ya)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$a)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Za)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ja)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===td||n===nd||n===id||n===rd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===td)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===id)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sd||n===od||n===ad)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===sd||n===od)return o===_t?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ad)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ld||n===cd||n===dd||n===ud||n===hd||n===fd||n===pd||n===md||n===gd||n===xd||n===vd||n===yd||n===bd||n===_d)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ld)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ud)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===md)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bd)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_d)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ka||n===Md||n===wd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ka)return o===_t?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Md)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ah||n===Sd||n===Td||n===Ad)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ka)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Sd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Td)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ad)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var j2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Ht,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Gt({vertexShader:j2,fragmentShader:K2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qe(new Ot(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jh=class extends Xi{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,d=null,u=null,h=null,p=null,g=null,x=new Zh,m=t.getContextAttributes(),f=null,y=null,v=[],_=[],R=new ye,A=null,T=new Bt;T.viewport=new gt;let E=new Bt;E.viewport=new gt;let M=[T,E],b=new Fc,S=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ne=v[ee];return ne===void 0&&(ne=new oo,v[ee]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(ee){let ne=v[ee];return ne===void 0&&(ne=new oo,v[ee]=ne),ne.getGripSpace()},this.getHand=function(ee){let ne=v[ee];return ne===void 0&&(ne=new oo,v[ee]=ne),ne.getHandSpace()};function L(ee){let ne=_.indexOf(ee.inputSource);if(ne===-1)return;let _e=v[ne];_e!==void 0&&(_e.update(ee.inputSource,ee.frame,c||o),_e.dispatchEvent({type:ee.type,data:ee.inputSource}))}function F(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",O);for(let ee=0;ee<v.length;ee++){let ne=_[ee];ne!==null&&(_[ee]=null,v[ee].disconnect(ne))}S=null,k=null,x.reset(),e.setRenderTarget(f),p=null,h=null,u=null,r=null,y=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(f=e.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",F),r.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(R),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,ue=null,Me=null;m.depth&&(Me=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=m.stencil?vo:io,ue=m.stencil?xo:Er);let ke={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:s};u=new XRWebGLBinding(r,t),h=u.createProjectionLayer(ke),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),y=new bn(h.textureWidth,h.textureHeight,{format:mn,type:wi,depthTexture:new us(h.textureWidth,h.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let _e={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,_e),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new bn(p.framebufferWidth,p.framebufferHeight,{format:mn,type:wi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ge.setContext(r),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(ee){for(let ne=0;ne<ee.removed.length;ne++){let _e=ee.removed[ne],ue=_.indexOf(_e);ue>=0&&(_[ue]=null,v[ue].disconnect(_e))}for(let ne=0;ne<ee.added.length;ne++){let _e=ee.added[ne],ue=_.indexOf(_e);if(ue===-1){for(let ke=0;ke<v.length;ke++)if(ke>=_.length){_.push(_e),ue=ke;break}else if(_[ke]===null){_[ke]=_e,ue=ke;break}if(ue===-1)break}let Me=v[ue];Me&&Me.connect(_e)}}let N=new U,X=new U;function G(ee,ne,_e){N.setFromMatrixPosition(ne.matrixWorld),X.setFromMatrixPosition(_e.matrixWorld);let ue=N.distanceTo(X),Me=ne.projectionMatrix.elements,ke=_e.projectionMatrix.elements,be=Me[14]/(Me[10]-1),pe=Me[14]/(Me[10]+1),ve=(Me[9]+1)/Me[5],D=(Me[9]-1)/Me[5],I=(Me[8]-1)/Me[0],B=(ke[8]+1)/ke[0],z=be*I,Y=be*B,H=ue/(-I+B),ie=H*-I;if(ne.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(ie),ee.translateZ(H),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),Me[10]===-1)ee.projectionMatrix.copy(ne.projectionMatrix),ee.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let Z=be+H,C=pe+H,w=z-ie,V=Y+(ue-ie),te=ve*pe/C*Z,re=D*pe/C*Z;ee.projectionMatrix.makePerspective(w,V,te,re,Z,C),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function Q(ee,ne){ne===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ne.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let ne=ee.near,_e=ee.far;x.texture!==null&&(x.depthNear>0&&(ne=x.depthNear),x.depthFar>0&&(_e=x.depthFar)),b.near=E.near=T.near=ne,b.far=E.far=T.far=_e,(S!==b.near||k!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),S=b.near,k=b.far),T.layers.mask=ee.layers.mask|2,E.layers.mask=ee.layers.mask|4,b.layers.mask=T.layers.mask|E.layers.mask;let ue=ee.parent,Me=b.cameras;Q(b,ue);for(let ke=0;ke<Me.length;ke++)Q(Me[ke],ue);Me.length===2?G(b,T,E):b.projectionMatrix.copy(T.projectionMatrix),se(ee,b,ue)};function se(ee,ne,_e){_e===null?ee.matrix.copy(ne.matrixWorld):(ee.matrix.copy(_e.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ne.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ne.projectionMatrix),ee.projectionMatrixInverse.copy(ne.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=is*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(ee){l=ee,h!==null&&(h.fixedFoveation=ee),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ee)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let q=null;function me(ee,ne){if(d=ne.getViewerPose(c||o),g=ne,d!==null){let _e=d.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let ue=!1;_e.length!==b.cameras.length&&(b.cameras.length=0,ue=!0);for(let be=0;be<_e.length;be++){let pe=_e[be],ve=null;if(p!==null)ve=p.getViewport(pe);else{let I=u.getViewSubImage(h,pe);ve=I.viewport,be===0&&(e.setRenderTargetTextures(y,I.colorTexture,I.depthStencilTexture),e.setRenderTarget(y))}let D=M[be];D===void 0&&(D=new Bt,D.layers.enable(be),D.viewport=new gt,M[be]=D),D.matrix.fromArray(pe.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.projectionMatrix.fromArray(pe.projectionMatrix),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.viewport.set(ve.x,ve.y,ve.width,ve.height),be===0&&(b.matrix.copy(D.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ue===!0&&b.cameras.push(D)}let Me=r.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&u){let be=u.getDepthInformation(_e[0]);be&&be.isValid&&be.texture&&x.init(e,be,r.renderState)}}for(let _e=0;_e<v.length;_e++){let ue=_[_e],Me=v[_e];ue!==null&&Me!==void 0&&Me.update(ue,ne,c||o)}q&&q(ee,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}let ge=new lg;ge.setAnimationLoop(me),this.setAnimationLoop=function(ee){q=ee},this.dispose=function(){}}},_s=new Mn,J2=new tt;function Q2(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Lh(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,y,v,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),u(m,f)):f.isMeshPhongMaterial?(s(m,f),d(m,f)):f.isMeshStandardMaterial?(s(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),x(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,y,v):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===jt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===jt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let y=e.get(f),v=y.envMap,_=y.envMapRotation;v&&(m.envMap.value=v,_s.copy(_),_s.x*=-1,_s.y*=-1,_s.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),m.envMapRotation.value.setFromMatrix4(J2.makeRotationFromEuler(_s)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,y,v){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*y,m.scale.value=v*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function d(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,y){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===jt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let y=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function eM(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let _=v.program;n.uniformBlockBinding(y,_)}function c(y,v){let _=r[y.id];_===void 0&&(g(y),_=d(y),r[y.id]=_,y.addEventListener("dispose",m));let R=v.program;n.updateUBOMapping(y,R);let A=e.render.frame;s[y.id]!==A&&(h(y),s[y.id]=A)}function d(y){let v=u();y.__bindingPointIndex=v;let _=i.createBuffer(),R=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,R,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){let v=r[y.id],_=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let A=0,T=_.length;A<T;A++){let E=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,b=E.length;M<b;M++){let S=E[M];if(p(S,A,M,R)===!0){let k=S.__offset,L=Array.isArray(S.value)?S.value:[S.value],F=0;for(let O=0;O<L.length;O++){let N=L[O],X=x(N);typeof N=="number"||typeof N=="boolean"?(S.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,k+F,S.__data)):N.isMatrix3?(S.__data[0]=N.elements[0],S.__data[1]=N.elements[1],S.__data[2]=N.elements[2],S.__data[3]=0,S.__data[4]=N.elements[3],S.__data[5]=N.elements[4],S.__data[6]=N.elements[5],S.__data[7]=0,S.__data[8]=N.elements[6],S.__data[9]=N.elements[7],S.__data[10]=N.elements[8],S.__data[11]=0):(N.toArray(S.__data,F),F+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,S.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,v,_,R){let A=y.value,T=v+"_"+_;if(R[T]===void 0)return typeof A=="number"||typeof A=="boolean"?R[T]=A:R[T]=A.clone(),!0;{let E=R[T];if(typeof A=="number"||typeof A=="boolean"){if(E!==A)return R[T]=A,!0}else if(E.equals(A)===!1)return E.copy(A),!0}return!1}function g(y){let v=y.uniforms,_=0,R=16;for(let T=0,E=v.length;T<E;T++){let M=Array.isArray(v[T])?v[T]:[v[T]];for(let b=0,S=M.length;b<S;b++){let k=M[b],L=Array.isArray(k.value)?k.value:[k.value];for(let F=0,O=L.length;F<O;F++){let N=L[F],X=x(N),G=_%R,Q=G%X.boundary,se=G+Q;_+=Q,se!==0&&R-se<X.storage&&(_+=R-se),k.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=_,_+=X.storage}}}let A=_%R;return A>0&&(_+=R-A),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function f(){for(let y in r)i.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:l,update:c,dispose:f}}var So=class{constructor(e={}){let{canvas:t=A0(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,R=!1;this._outputColorSpace=lt;let A=0,T=0,E=null,M=-1,b=null,S=new gt,k=new gt,L=null,F=new Ge(0),O=0,N=t.width,X=t.height,G=1,Q=null,se=null,q=new gt(0,0,N,X),me=new gt(0,0,N,X),ge=!1,ee=new lo,ne=!1,_e=!1,ue=new tt,Me=new tt,ke=new U,be=new gt,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function D(){return E===null?G:1}let I=n;function B(P,K){return t.getContext(P,K)}try{let P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"175"}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",Te,!1),I===null){let K="webgl2";if(I=B(K,P),I===null)throw B(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let z,Y,H,ie,Z,C,w,V,te,re,ae,Re,j,de,Ie,he,we,Fe,Pe,Ee,Ye,Le,rt,$;function Se(){z=new v_(I),z.init(),Le=new Z2(I,z),Y=new u_(I,z,e,Le),H=new Y2(I,z),Y.reverseDepthBuffer&&h&&H.buffers.depth.setReversed(!0),ie=new __(I),Z=new D2,C=new $2(I,z,H,Z,Y,Le,ie),w=new f_(_),V=new x_(_),te=new Ev(I),rt=new c_(I,te),re=new y_(I,te,ie,rt),ae=new w_(I,re,te,ie),Pe=new M_(I,Y,C),he=new h_(Z),Re=new k2(_,w,V,z,Y,rt,he),j=new Q2(_,Z),de=new U2,Ie=new G2(z),Fe=new l_(_,w,V,H,ae,p,l),we=new X2(_,ae,Y),$=new eM(I,ie,Y,H),Ee=new d_(I,z,ie),Ye=new b_(I,z,ie),ie.programs=Re.programs,_.capabilities=Y,_.extensions=z,_.properties=Z,_.renderLists=de,_.shadowMap=we,_.state=H,_.info=ie}Se();let oe=new jh(_,I);this.xr=oe,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let P=z.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=z.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(P){P!==void 0&&(G=P,this.setSize(N,X,!1))},this.getSize=function(P){return P.set(N,X)},this.setSize=function(P,K,le=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=P,X=K,t.width=Math.floor(P*G),t.height=Math.floor(K*G),le===!0&&(t.style.width=P+"px",t.style.height=K+"px"),this.setViewport(0,0,P,K)},this.getDrawingBufferSize=function(P){return P.set(N*G,X*G).floor()},this.setDrawingBufferSize=function(P,K,le){N=P,X=K,G=le,t.width=Math.floor(P*le),t.height=Math.floor(K*le),this.setViewport(0,0,P,K)},this.getCurrentViewport=function(P){return P.copy(S)},this.getViewport=function(P){return P.copy(q)},this.setViewport=function(P,K,le,ce){P.isVector4?q.set(P.x,P.y,P.z,P.w):q.set(P,K,le,ce),H.viewport(S.copy(q).multiplyScalar(G).round())},this.getScissor=function(P){return P.copy(me)},this.setScissor=function(P,K,le,ce){P.isVector4?me.set(P.x,P.y,P.z,P.w):me.set(P,K,le,ce),H.scissor(k.copy(me).multiplyScalar(G).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(P){H.setScissorTest(ge=P)},this.setOpaqueSort=function(P){Q=P},this.setTransparentSort=function(P){se=P},this.getClearColor=function(P){return P.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(P=!0,K=!0,le=!0){let ce=0;if(P){let J=!1;if(E!==null){let Ae=E.texture.format;J=Ae===ed||Ae===Qc||Ae===Jc}if(J){let Ae=E.texture.type,Ue=Ae===wi||Ae===Er||Ae===go||Ae===xo||Ae===Zc||Ae===jc,Be=Fe.getClearColor(),Oe=Fe.getClearAlpha(),et=Be.r,Je=Be.g,qe=Be.b;Ue?(g[0]=et,g[1]=Je,g[2]=qe,g[3]=Oe,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=et,x[1]=Je,x[2]=qe,x[3]=Oe,I.clearBufferiv(I.COLOR,0,x))}else ce|=I.COLOR_BUFFER_BIT}K&&(ce|=I.DEPTH_BUFFER_BIT),le&&(ce|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Fe.dispose(),de.dispose(),Ie.dispose(),Z.dispose(),w.dispose(),V.dispose(),ae.dispose(),rt.dispose(),$.dispose(),Re.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",ar),oe.removeEventListener("sessionend",Ci),W.stop()};function fe(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let P=ie.autoReset,K=we.enabled,le=we.autoUpdate,ce=we.needsUpdate,J=we.type;Se(),ie.autoReset=P,we.enabled=K,we.autoUpdate=le,we.needsUpdate=ce,we.type=J}function Te(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function We(P){let K=P.target;K.removeEventListener("dispose",We),pt(K)}function pt(P){Ct(P),Z.remove(P)}function Ct(P){let K=Z.get(P).programs;K!==void 0&&(K.forEach(function(le){Re.releaseProgram(le)}),P.isShaderMaterial&&Re.releaseShaderCache(P))}this.renderBufferDirect=function(P,K,le,ce,J,Ae){K===null&&(K=pe);let Ue=J.isMesh&&J.matrixWorld.determinant()<0,Be=lr(P,K,le,ce,J);H.setMaterial(ce,Ue);let Oe=le.index,et=1;if(ce.wireframe===!0){if(Oe=re.getWireframeAttribute(le),Oe===void 0)return;et=2}let Je=le.drawRange,qe=le.attributes.position,ft=Je.start*et,vt=(Je.start+Je.count)*et;Ae!==null&&(ft=Math.max(ft,Ae.start*et),vt=Math.min(vt,(Ae.start+Ae.count)*et)),Oe!==null?(ft=Math.max(ft,0),vt=Math.min(vt,Oe.count)):qe!=null&&(ft=Math.max(ft,0),vt=Math.min(vt,qe.count));let Nt=vt-ft;if(Nt<0||Nt===1/0)return;rt.setup(J,ce,Be,le,Oe);let It,mt=Ee;if(Oe!==null&&(It=te.get(Oe),mt=Ye,mt.setIndex(It)),J.isMesh)ce.wireframe===!0?(H.setLineWidth(ce.wireframeLinewidth*D()),mt.setMode(I.LINES)):mt.setMode(I.TRIANGLES);else if(J.isLine){let $e=ce.linewidth;$e===void 0&&($e=1),H.setLineWidth($e*D()),J.isLineSegments?mt.setMode(I.LINES):J.isLineLoop?mt.setMode(I.LINE_LOOP):mt.setMode(I.LINE_STRIP)}else J.isPoints?mt.setMode(I.POINTS):J.isSprite&&mt.setMode(I.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Qa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(z.get("WEBGL_multi_draw"))mt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let $e=J._multiDrawStarts,Jt=J._multiDrawCounts,yt=J._multiDrawCount,jn=Oe?te.get(Oe).bytesPerElement:1,Ds=Z.get(ce).currentProgram.getUniforms();for(let En=0;En<yt;En++)Ds.setValue(I,"_gl_DrawID",En),mt.render($e[En]/jn,Jt[En])}else if(J.isInstancedMesh)mt.renderInstances(ft,Nt,J.count);else if(le.isInstancedBufferGeometry){let $e=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,Jt=Math.min(le.instanceCount,$e);mt.renderInstances(ft,Nt,Jt)}else mt.render(ft,Nt)};function ot(P,K,le){P.transparent===!0&&P.side===Rt&&P.forceSinglePass===!1?(P.side=jt,P.needsUpdate=!0,ht(P,K,le),P.side=ii,P.needsUpdate=!0,ht(P,K,le),P.side=Rt):ht(P,K,le)}this.compile=function(P,K,le=null){le===null&&(le=P),f=Ie.get(le),f.init(K),v.push(f),le.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(f.pushLight(J),J.castShadow&&f.pushShadow(J))}),P!==le&&P.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(f.pushLight(J),J.castShadow&&f.pushShadow(J))}),f.setupLights();let ce=new Set;return P.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Ae=J.material;if(Ae)if(Array.isArray(Ae))for(let Ue=0;Ue<Ae.length;Ue++){let Be=Ae[Ue];ot(Be,le,J),ce.add(Be)}else ot(Ae,le,J),ce.add(Ae)}),f=v.pop(),ce},this.compileAsync=function(P,K,le=null){let ce=this.compile(P,K,le);return new Promise(J=>{function Ae(){if(ce.forEach(function(Ue){Z.get(Ue).currentProgram.isReady()&&ce.delete(Ue)}),ce.size===0){J(P);return}setTimeout(Ae,10)}z.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Kt=null;function cn(P){Kt&&Kt(P)}function ar(){W.stop()}function Ci(){W.start()}let W=new lg;W.setAnimationLoop(cn),typeof self<"u"&&W.setContext(self),this.setAnimationLoop=function(P){Kt=P,oe.setAnimationLoop(P),P===null?W.stop():W.start()},oe.addEventListener("sessionstart",ar),oe.addEventListener("sessionend",Ci),this.render=function(P,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(K),K=oe.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,K,E),f=Ie.get(P,v.length),f.init(K),v.push(f),Me.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),ee.setFromProjectionMatrix(Me),_e=this.localClippingEnabled,ne=he.init(this.clippingPlanes,_e),m=de.get(P,y.length),m.init(),y.push(m),oe.enabled===!0&&oe.isPresenting===!0){let Ae=_.xr.getDepthSensingMesh();Ae!==null&&xe(Ae,K,-1/0,_.sortObjects)}xe(P,K,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(Q,se),ve=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,ve&&Fe.addToRenderList(m,P),this.info.render.frame++,ne===!0&&he.beginShadows();let le=f.state.shadowsArray;we.render(le,P,K),ne===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let ce=m.opaque,J=m.transmissive;if(f.setupLights(),K.isArrayCamera){let Ae=K.cameras;if(J.length>0)for(let Ue=0,Be=Ae.length;Ue<Be;Ue++){let Oe=Ae[Ue];ze(ce,J,P,Oe)}ve&&Fe.render(P);for(let Ue=0,Be=Ae.length;Ue<Be;Ue++){let Oe=Ae[Ue];De(m,P,Oe,Oe.viewport)}}else J.length>0&&ze(ce,J,P,K),ve&&Fe.render(P),De(m,P,K);E!==null&&T===0&&(C.updateMultisampleRenderTarget(E),C.updateRenderTargetMipmap(E)),P.isScene===!0&&P.onAfterRender(_,P,K),rt.resetDefaultState(),M=-1,b=null,v.pop(),v.length>0?(f=v[v.length-1],ne===!0&&he.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function xe(P,K,le,ce){if(P.visible===!1)return;if(P.layers.test(K.layers)){if(P.isGroup)le=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(K);else if(P.isLight)f.pushLight(P),P.castShadow&&f.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||ee.intersectsSprite(P)){ce&&be.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Me);let Ue=ae.update(P),Be=P.material;Be.visible&&m.push(P,Ue,Be,le,be.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||ee.intersectsObject(P))){let Ue=ae.update(P),Be=P.material;if(ce&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),be.copy(P.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),be.copy(Ue.boundingSphere.center)),be.applyMatrix4(P.matrixWorld).applyMatrix4(Me)),Array.isArray(Be)){let Oe=Ue.groups;for(let et=0,Je=Oe.length;et<Je;et++){let qe=Oe[et],ft=Be[qe.materialIndex];ft&&ft.visible&&m.push(P,Ue,ft,le,be.z,qe)}}else Be.visible&&m.push(P,Ue,Be,le,be.z,null)}}let Ae=P.children;for(let Ue=0,Be=Ae.length;Ue<Be;Ue++)xe(Ae[Ue],K,le,ce)}function De(P,K,le,ce){let J=P.opaque,Ae=P.transmissive,Ue=P.transparent;f.setupLightsView(le),ne===!0&&he.setGlobalState(_.clippingPlanes,le),ce&&H.viewport(S.copy(ce)),J.length>0&&Ze(J,K,le),Ae.length>0&&Ze(Ae,K,le),Ue.length>0&&Ze(Ue,K,le),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function ze(P,K,le,ce){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[ce.id]===void 0&&(f.state.transmissionRenderTarget[ce.id]=new bn(1,1,{generateMipmaps:!0,type:z.has("EXT_color_buffer_half_float")||z.has("EXT_color_buffer_float")?er:wi,minFilter:oi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let Ae=f.state.transmissionRenderTarget[ce.id],Ue=ce.viewport||S;Ae.setSize(Ue.z*_.transmissionResolutionScale,Ue.w*_.transmissionResolutionScale);let Be=_.getRenderTarget();_.setRenderTarget(Ae),_.getClearColor(F),O=_.getClearAlpha(),O<1&&_.setClearColor(16777215,.5),_.clear(),ve&&Fe.render(le);let Oe=_.toneMapping;_.toneMapping=Qi;let et=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),f.setupLightsView(ce),ne===!0&&he.setGlobalState(_.clippingPlanes,ce),Ze(P,le,ce),C.updateMultisampleRenderTarget(Ae),C.updateRenderTargetMipmap(Ae),z.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let qe=0,ft=K.length;qe<ft;qe++){let vt=K[qe],Nt=vt.object,It=vt.geometry,mt=vt.material,$e=vt.group;if(mt.side===Rt&&Nt.layers.test(ce.layers)){let Jt=mt.side;mt.side=jt,mt.needsUpdate=!0,He(Nt,le,ce,It,mt,$e),mt.side=Jt,mt.needsUpdate=!0,Je=!0}}Je===!0&&(C.updateMultisampleRenderTarget(Ae),C.updateRenderTargetMipmap(Ae))}_.setRenderTarget(Be),_.setClearColor(F,O),et!==void 0&&(ce.viewport=et),_.toneMapping=Oe}function Ze(P,K,le){let ce=K.isScene===!0?K.overrideMaterial:null;for(let J=0,Ae=P.length;J<Ae;J++){let Ue=P[J],Be=Ue.object,Oe=Ue.geometry,et=Ue.group,Je=Ue.material;Je.allowOverride===!0&&ce!==null&&(Je=ce),Be.layers.test(le.layers)&&He(Be,K,le,Oe,Je,et)}}function He(P,K,le,ce,J,Ae){P.onBeforeRender(_,K,le,ce,J,Ae),P.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),J.onBeforeRender(_,K,le,ce,P,Ae),J.transparent===!0&&J.side===Rt&&J.forceSinglePass===!1?(J.side=jt,J.needsUpdate=!0,_.renderBufferDirect(le,K,ce,J,P,Ae),J.side=ii,J.needsUpdate=!0,_.renderBufferDirect(le,K,ce,J,P,Ae),J.side=Rt):_.renderBufferDirect(le,K,ce,J,P,Ae),P.onAfterRender(_,K,le,ce,J,Ae)}function ht(P,K,le){K.isScene!==!0&&(K=pe);let ce=Z.get(P),J=f.state.lights,Ae=f.state.shadowsArray,Ue=J.state.version,Be=Re.getParameters(P,J.state,Ae,K,le),Oe=Re.getProgramCacheKey(Be),et=ce.programs;ce.environment=P.isMeshStandardMaterial?K.environment:null,ce.fog=K.fog,ce.envMap=(P.isMeshStandardMaterial?V:w).get(P.envMap||ce.environment),ce.envMapRotation=ce.environment!==null&&P.envMap===null?K.environmentRotation:P.envMapRotation,et===void 0&&(P.addEventListener("dispose",We),et=new Map,ce.programs=et);let Je=et.get(Oe);if(Je!==void 0){if(ce.currentProgram===Je&&ce.lightsStateVersion===Ue)return Un(P,Be),Je}else Be.uniforms=Re.getUniforms(P),P.onBeforeCompile(Be,_),Je=Re.acquireProgram(Be,Oe),et.set(Oe,Je),ce.uniforms=Be.uniforms;let qe=ce.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(qe.clippingPlanes=he.uniform),Un(P,Be),ce.needsLights=_l(P),ce.lightsStateVersion=Ue,ce.needsLights&&(qe.ambientLightColor.value=J.state.ambient,qe.lightProbe.value=J.state.probe,qe.directionalLights.value=J.state.directional,qe.directionalLightShadows.value=J.state.directionalShadow,qe.spotLights.value=J.state.spot,qe.spotLightShadows.value=J.state.spotShadow,qe.rectAreaLights.value=J.state.rectArea,qe.ltc_1.value=J.state.rectAreaLTC1,qe.ltc_2.value=J.state.rectAreaLTC2,qe.pointLights.value=J.state.point,qe.pointLightShadows.value=J.state.pointShadow,qe.hemisphereLights.value=J.state.hemi,qe.directionalShadowMap.value=J.state.directionalShadowMap,qe.directionalShadowMatrix.value=J.state.directionalShadowMatrix,qe.spotShadowMap.value=J.state.spotShadowMap,qe.spotLightMatrix.value=J.state.spotLightMatrix,qe.spotLightMap.value=J.state.spotLightMap,qe.pointShadowMap.value=J.state.pointShadowMap,qe.pointShadowMatrix.value=J.state.pointShadowMatrix),ce.currentProgram=Je,ce.uniformsList=null,Je}function Nn(P){if(P.uniformsList===null){let K=P.currentProgram.getUniforms();P.uniformsList=Mo.seqWithValue(K.seq,P.uniforms)}return P.uniformsList}function Un(P,K){let le=Z.get(P);le.outputColorSpace=K.outputColorSpace,le.batching=K.batching,le.batchingColor=K.batchingColor,le.instancing=K.instancing,le.instancingColor=K.instancingColor,le.instancingMorph=K.instancingMorph,le.skinning=K.skinning,le.morphTargets=K.morphTargets,le.morphNormals=K.morphNormals,le.morphColors=K.morphColors,le.morphTargetsCount=K.morphTargetsCount,le.numClippingPlanes=K.numClippingPlanes,le.numIntersection=K.numClipIntersection,le.vertexAlphas=K.vertexAlphas,le.vertexTangents=K.vertexTangents,le.toneMapping=K.toneMapping}function lr(P,K,le,ce,J){K.isScene!==!0&&(K=pe),C.resetTextureUnits();let Ae=K.fog,Ue=ce.isMeshStandardMaterial?K.environment:null,Be=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:en,Oe=(ce.isMeshStandardMaterial?V:w).get(ce.envMap||Ue),et=ce.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,Je=!!le.attributes.tangent&&(!!ce.normalMap||ce.anisotropy>0),qe=!!le.morphAttributes.position,ft=!!le.morphAttributes.normal,vt=!!le.morphAttributes.color,Nt=Qi;ce.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Nt=_.toneMapping);let It=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,mt=It!==void 0?It.length:0,$e=Z.get(ce),Jt=f.state.lights;if(ne===!0&&(_e===!0||P!==b)){let dn=P===b&&ce.id===M;he.setState(ce,P,dn)}let yt=!1;ce.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==Jt.state.version||$e.outputColorSpace!==Be||J.isBatchedMesh&&$e.batching===!1||!J.isBatchedMesh&&$e.batching===!0||J.isBatchedMesh&&$e.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&$e.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&$e.instancing===!1||!J.isInstancedMesh&&$e.instancing===!0||J.isSkinnedMesh&&$e.skinning===!1||!J.isSkinnedMesh&&$e.skinning===!0||J.isInstancedMesh&&$e.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&$e.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&$e.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&$e.instancingMorph===!1&&J.morphTexture!==null||$e.envMap!==Oe||ce.fog===!0&&$e.fog!==Ae||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==he.numPlanes||$e.numIntersection!==he.numIntersection)||$e.vertexAlphas!==et||$e.vertexTangents!==Je||$e.morphTargets!==qe||$e.morphNormals!==ft||$e.morphColors!==vt||$e.toneMapping!==Nt||$e.morphTargetsCount!==mt)&&(yt=!0):(yt=!0,$e.__version=ce.version);let jn=$e.currentProgram;yt===!0&&(jn=ht(ce,K,J));let Ds=!1,En=!1,Fo=!1,Tt=jn.getUniforms(),Fn=$e.uniforms;if(H.useProgram(jn.program)&&(Ds=!0,En=!0,Fo=!0),ce.id!==M&&(M=ce.id,En=!0),Ds||b!==P){H.buffers.depth.getReversed()?(ue.copy(P.projectionMatrix),R0(ue),C0(ue),Tt.setValue(I,"projectionMatrix",ue)):Tt.setValue(I,"projectionMatrix",P.projectionMatrix),Tt.setValue(I,"viewMatrix",P.matrixWorldInverse);let xn=Tt.map.cameraPosition;xn!==void 0&&xn.setValue(I,ke.setFromMatrixPosition(P.matrixWorld)),Y.logarithmicDepthBuffer&&Tt.setValue(I,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ce.isMeshPhongMaterial||ce.isMeshToonMaterial||ce.isMeshLambertMaterial||ce.isMeshBasicMaterial||ce.isMeshStandardMaterial||ce.isShaderMaterial)&&Tt.setValue(I,"isOrthographic",P.isOrthographicCamera===!0),b!==P&&(b=P,En=!0,Fo=!0)}if(J.isSkinnedMesh){Tt.setOptional(I,J,"bindMatrix"),Tt.setOptional(I,J,"bindMatrixInverse");let dn=J.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Tt.setValue(I,"boneTexture",dn.boneTexture,C))}J.isBatchedMesh&&(Tt.setOptional(I,J,"batchingTexture"),Tt.setValue(I,"batchingTexture",J._matricesTexture,C),Tt.setOptional(I,J,"batchingIdTexture"),Tt.setValue(I,"batchingIdTexture",J._indirectTexture,C),Tt.setOptional(I,J,"batchingColorTexture"),J._colorsTexture!==null&&Tt.setValue(I,"batchingColorTexture",J._colorsTexture,C));let Bn=le.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&Pe.update(J,le,jn),(En||$e.receiveShadow!==J.receiveShadow)&&($e.receiveShadow=J.receiveShadow,Tt.setValue(I,"receiveShadow",J.receiveShadow)),ce.isMeshGouraudMaterial&&ce.envMap!==null&&(Fn.envMap.value=Oe,Fn.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),ce.isMeshStandardMaterial&&ce.envMap===null&&K.environment!==null&&(Fn.envMapIntensity.value=K.environmentIntensity),En&&(Tt.setValue(I,"toneMappingExposure",_.toneMappingExposure),$e.needsLights&&Zn(Fn,Fo),Ae&&ce.fog===!0&&j.refreshFogUniforms(Fn,Ae),j.refreshMaterialUniforms(Fn,ce,G,X,f.state.transmissionRenderTarget[P.id]),Mo.upload(I,Nn($e),Fn,C)),ce.isShaderMaterial&&ce.uniformsNeedUpdate===!0&&(Mo.upload(I,Nn($e),Fn,C),ce.uniformsNeedUpdate=!1),ce.isSpriteMaterial&&Tt.setValue(I,"center",J.center),Tt.setValue(I,"modelViewMatrix",J.modelViewMatrix),Tt.setValue(I,"normalMatrix",J.normalMatrix),Tt.setValue(I,"modelMatrix",J.matrixWorld),ce.isShaderMaterial||ce.isRawShaderMaterial){let dn=ce.uniformsGroups;for(let xn=0,du=dn.length;xn<du;xn++){let Ur=dn[xn];$.update(Ur,jn),$.bind(Ur,jn)}}return jn}function Zn(P,K){P.ambientLightColor.needsUpdate=K,P.lightProbe.needsUpdate=K,P.directionalLights.needsUpdate=K,P.directionalLightShadows.needsUpdate=K,P.pointLights.needsUpdate=K,P.pointLightShadows.needsUpdate=K,P.spotLights.needsUpdate=K,P.spotLightShadows.needsUpdate=K,P.rectAreaLights.needsUpdate=K,P.hemisphereLights.needsUpdate=K}function _l(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(P,K,le){let ce=Z.get(P);ce.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ce.__autoAllocateDepthBuffer===!1&&(ce.__useRenderToTexture=!1),Z.get(P.texture).__webglTexture=K,Z.get(P.depthTexture).__webglTexture=ce.__autoAllocateDepthBuffer?void 0:le,ce.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,K){let le=Z.get(P);le.__webglFramebuffer=K,le.__useDefaultFramebuffer=K===void 0};let Ml=I.createFramebuffer();this.setRenderTarget=function(P,K=0,le=0){E=P,A=K,T=le;let ce=!0,J=null,Ae=!1,Ue=!1;if(P){let Oe=Z.get(P);if(Oe.__useDefaultFramebuffer!==void 0)H.bindFramebuffer(I.FRAMEBUFFER,null),ce=!1;else if(Oe.__webglFramebuffer===void 0)C.setupRenderTarget(P);else if(Oe.__hasExternalTextures)C.rebindTextures(P,Z.get(P.texture).__webglTexture,Z.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let qe=P.depthTexture;if(Oe.__boundDepthTexture!==qe){if(qe!==null&&Z.has(qe)&&(P.width!==qe.image.width||P.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(P)}}let et=P.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Ue=!0);let Je=Z.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Je[K])?J=Je[K][le]:J=Je[K],Ae=!0):P.samples>0&&C.useMultisampledRTT(P)===!1?J=Z.get(P).__webglMultisampledFramebuffer:Array.isArray(Je)?J=Je[le]:J=Je,S.copy(P.viewport),k.copy(P.scissor),L=P.scissorTest}else S.copy(q).multiplyScalar(G).floor(),k.copy(me).multiplyScalar(G).floor(),L=ge;if(le!==0&&(J=Ml),H.bindFramebuffer(I.FRAMEBUFFER,J)&&ce&&H.drawBuffers(P,J),H.viewport(S),H.scissor(k),H.setScissorTest(L),Ae){let Oe=Z.get(P.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+K,Oe.__webglTexture,le)}else if(Ue){let Oe=Z.get(P.texture),et=K;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Oe.__webglTexture,le,et)}else if(P!==null&&le!==0){let Oe=Z.get(P.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Oe.__webglTexture,le)}M=-1},this.readRenderTargetPixels=function(P,K,le,ce,J,Ae,Ue){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=Z.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ue!==void 0&&(Be=Be[Ue]),Be){H.bindFramebuffer(I.FRAMEBUFFER,Be);try{let Oe=P.texture,et=Oe.format,Je=Oe.type;if(!Y.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Y.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=P.width-ce&&le>=0&&le<=P.height-J&&I.readPixels(K,le,ce,J,Le.convert(et),Le.convert(Je),Ae)}finally{let Oe=E!==null?Z.get(E).__webglFramebuffer:null;H.bindFramebuffer(I.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(P,K,le,ce,J,Ae,Ue){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=Z.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ue!==void 0&&(Be=Be[Ue]),Be)if(K>=0&&K<=P.width-ce&&le>=0&&le<=P.height-J){H.bindFramebuffer(I.FRAMEBUFFER,Be);let Oe=P.texture,et=Oe.format,Je=Oe.type;if(!Y.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Y.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,qe),I.bufferData(I.PIXEL_PACK_BUFFER,Ae.byteLength,I.STREAM_READ),I.readPixels(K,le,ce,J,Le.convert(et),Le.convert(Je),0);let ft=E!==null?Z.get(E).__webglFramebuffer:null;H.bindFramebuffer(I.FRAMEBUFFER,ft);let vt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await E0(I,vt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,qe),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Ae),I.deleteBuffer(qe),I.deleteSync(vt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,K=null,le=0){let ce=Math.pow(2,-le),J=Math.floor(P.image.width*ce),Ae=Math.floor(P.image.height*ce),Ue=K!==null?K.x:0,Be=K!==null?K.y:0;C.setTexture2D(P,0),I.copyTexSubImage2D(I.TEXTURE_2D,le,0,0,Ue,Be,J,Ae),H.unbindTexture()};let Ii=I.createFramebuffer(),Nr=I.createFramebuffer();this.copyTextureToTexture=function(P,K,le=null,ce=null,J=0,Ae=null){Ae===null&&(J!==0?(Qa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ae=J,J=0):Ae=0);let Ue,Be,Oe,et,Je,qe,ft,vt,Nt,It=P.isCompressedTexture?P.mipmaps[Ae]:P.image;if(le!==null)Ue=le.max.x-le.min.x,Be=le.max.y-le.min.y,Oe=le.isBox3?le.max.z-le.min.z:1,et=le.min.x,Je=le.min.y,qe=le.isBox3?le.min.z:0;else{let Bn=Math.pow(2,-J);Ue=Math.floor(It.width*Bn),Be=Math.floor(It.height*Bn),P.isDataArrayTexture?Oe=It.depth:P.isData3DTexture?Oe=Math.floor(It.depth*Bn):Oe=1,et=0,Je=0,qe=0}ce!==null?(ft=ce.x,vt=ce.y,Nt=ce.z):(ft=0,vt=0,Nt=0);let mt=Le.convert(K.format),$e=Le.convert(K.type),Jt;K.isData3DTexture?(C.setTexture3D(K,0),Jt=I.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(C.setTexture2DArray(K,0),Jt=I.TEXTURE_2D_ARRAY):(C.setTexture2D(K,0),Jt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,K.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,K.unpackAlignment);let yt=I.getParameter(I.UNPACK_ROW_LENGTH),jn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ds=I.getParameter(I.UNPACK_SKIP_PIXELS),En=I.getParameter(I.UNPACK_SKIP_ROWS),Fo=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,It.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,It.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,et),I.pixelStorei(I.UNPACK_SKIP_ROWS,Je),I.pixelStorei(I.UNPACK_SKIP_IMAGES,qe);let Tt=P.isDataArrayTexture||P.isData3DTexture,Fn=K.isDataArrayTexture||K.isData3DTexture;if(P.isDepthTexture){let Bn=Z.get(P),dn=Z.get(K),xn=Z.get(Bn.__renderTarget),du=Z.get(dn.__renderTarget);H.bindFramebuffer(I.READ_FRAMEBUFFER,xn.__webglFramebuffer),H.bindFramebuffer(I.DRAW_FRAMEBUFFER,du.__webglFramebuffer);for(let Ur=0;Ur<Oe;Ur++)Tt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Z.get(P).__webglTexture,J,qe+Ur),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Z.get(K).__webglTexture,Ae,Nt+Ur)),I.blitFramebuffer(et,Je,Ue,Be,ft,vt,Ue,Be,I.DEPTH_BUFFER_BIT,I.NEAREST);H.bindFramebuffer(I.READ_FRAMEBUFFER,null),H.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(J!==0||P.isRenderTargetTexture||Z.has(P)){let Bn=Z.get(P),dn=Z.get(K);H.bindFramebuffer(I.READ_FRAMEBUFFER,Ii),H.bindFramebuffer(I.DRAW_FRAMEBUFFER,Nr);for(let xn=0;xn<Oe;xn++)Tt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Bn.__webglTexture,J,qe+xn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Bn.__webglTexture,J),Fn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,dn.__webglTexture,Ae,Nt+xn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,dn.__webglTexture,Ae),J!==0?I.blitFramebuffer(et,Je,Ue,Be,ft,vt,Ue,Be,I.COLOR_BUFFER_BIT,I.NEAREST):Fn?I.copyTexSubImage3D(Jt,Ae,ft,vt,Nt+xn,et,Je,Ue,Be):I.copyTexSubImage2D(Jt,Ae,ft,vt,et,Je,Ue,Be);H.bindFramebuffer(I.READ_FRAMEBUFFER,null),H.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Fn?P.isDataTexture||P.isData3DTexture?I.texSubImage3D(Jt,Ae,ft,vt,Nt,Ue,Be,Oe,mt,$e,It.data):K.isCompressedArrayTexture?I.compressedTexSubImage3D(Jt,Ae,ft,vt,Nt,Ue,Be,Oe,mt,It.data):I.texSubImage3D(Jt,Ae,ft,vt,Nt,Ue,Be,Oe,mt,$e,It):P.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Ae,ft,vt,Ue,Be,mt,$e,It.data):P.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Ae,ft,vt,It.width,It.height,mt,It.data):I.texSubImage2D(I.TEXTURE_2D,Ae,ft,vt,Ue,Be,mt,$e,It);I.pixelStorei(I.UNPACK_ROW_LENGTH,yt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,jn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ds),I.pixelStorei(I.UNPACK_SKIP_ROWS,En),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Fo),Ae===0&&K.generateMipmaps&&I.generateMipmap(Jt),H.unbindTexture()},this.copyTextureToTexture3D=function(P,K,le=null,ce=null,J=0){return Qa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,K,le,ce,J)},this.initRenderTarget=function(P){Z.get(P).__webglFramebuffer===void 0&&C.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?C.setTextureCube(P,0):P.isData3DTexture?C.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?C.setTexture2DArray(P,0):C.setTexture2D(P,0),H.unbindTexture()},this.resetState=function(){A=0,T=0,E=null,H.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var tM=new kn(-1,1,1,-1,0,1),Jh=class extends at{constructor(){super(),this.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ve([0,2,0,0,2,0],2))}},nM=new Jh,Ld=class{constructor(e){this._mesh=new Qe(nM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,tM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Qh="makers-workshop-graphics";function kd(){try{return localStorage.getItem(Qh)||"auto"}catch{return"auto"}}function fg(i){let e=new Uint16Array(131072);for(let s=0;s<256*128;s++){let o=s%256/256,a=Math.floor(s/256)/128,l=Math.abs(o-.75)<.126&&a>.42&&a<.68,c=Math.abs(o-.5)<.056&&a>.46&&a<.64,d=l?2.6:c?4.2:.065,u=8*Math.exp(-350*(o-.25)**2-180*(a-.46)**2),h=a<.42?.22:.095,p=[d*.81+u+h,d+u*.24+h*.59,d*1.22+u*.04+h*.33,1];for(let g=0;g<4;g++)e[4*s+g]=ma.toHalfFloat(p[g])}let t=new cs(e,256,128,mn,er);t.mapping=po,t.needsUpdate=!0;let n=new wo(i),r=n.fromEquirectangular(t);return n.dispose(),t.dispose(),r.texture}function pg(i,e){let t=new bn(1,1,{type:er,depthTexture:new us(1,1)}),n=new ye,r=new Ld(new Gt({depthTest:!1,depthWrite:!1,uniforms:{frame:{value:t.texture},depthMap:{value:t.depthTexture},pixel:{value:n},clip:{value:new ye(e.near,e.far)}},vertexShader:`
      varying vec2 st;
      void main(){ st=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:`
      varying vec2 st;
      uniform sampler2D frame,depthMap;
      uniform vec2 pixel,clip;
      float distanceAt(vec2 p){
        return clip.x*clip.y/mix(clip.y,clip.x,texture2D(depthMap,p).r);
      }
      float contact(float delta){
        return smoothstep(.008,.06,delta)*(1.-smoothstep(.08,.42,abs(delta)));
      }
      void main(){
        float z=distanceAt(st);
        vec3 color=texture2D(frame,st).rgb;
        vec3 bloom=vec3(0.);
        float shade=0.;
        vec2 dir=vec2(1.,0.);
        for(int i=0;i<8;i++){
          float radius=(float(i)+1.)*.125;
          vec2 offset=dir*pixel*clamp(.075/max(z,.5)/pixel.y,3.,24.)*radius;
          float a=z-distanceAt(st+offset), b=z-distanceAt(st-offset);
          // Opposing samples cancel on sloping planes.
          shade+=contact(max(a,b))*smoothstep(.004,.045,a+b);
          vec3 tap=texture2D(frame,st+dir*pixel*radius*.023/pixel.y).rgb;
          bloom+=min(max(tap-vec3(.85),vec3(0.)),vec3(4.));
          dir=mat2(-.737,.676,-.676,-.737)*dir;
        }
        color*=1.-.057*shade;
        color+=.036*bloom;
        color*=1.19-.54*dot(st-.5,st-.5);
        color=max(color-.005,vec3(0.));
        color=color*(1.+color*.16)/(1.+color*.69);
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`}));return s=>{let{width:o,height:a}=i.domElement;t.setSize(o,a),n.set(1/o,1/a),i.setRenderTarget(t),i.render(s,e),i.setRenderTarget(null),r.render(i)}}var Eo=[[[10,22],[38,32],[50,49],[62,32],[90,22],[64,55],[50,81],[36,55],[10,22]],[[50,9],[60,40],[88,50],[60,60],[50,91],[40,60],[12,50],[40,40],[50,9]],[[19,77],[19,41],[35,55],[50,17],[65,55],[81,41],[81,77],[19,77]],[[12,70],[34,31],[45,50],[58,19],[88,70],[12,70]]],Ud={value:0},Ts=["Swallow","North Star","Crown","Peaks","Oak","Lightning","Crescent","Fox","Hourglass","Sun","Sail","Kite","Heart","Fir","Rune","Lotus"];Eo.push(...["50,90 50,61 20,45 12,23 40,34 50,9 60,34 88,23 80,45 50,61 50,90","61,9 17,56 44,56 34,91 83,39 55,39 61,9","68,11 39,14 18,34 16,62 35,84 60,88 82,72 56,73 38,53 44,29 68,11","10,14 43,33 57,33 90,14 79,61 50,89 21,61 10,14","19,15 81,15 19,85 81,85 19,15","50,8 62,27 84,25 74,47 91,65 64,67 50,91 36,67 9,65 26,47 16,25 38,27 50,8","47,11 47,63 13,65 26,83 73,83 88,65 60,63 47,11","50,8 84,39 50,90 16,39 50,8 50,90","50,87 11,45 18,21 37,17 50,32 63,17 82,21 89,45 50,87","50,9 23,45 36,45 13,76 44,76 50,92 56,76 87,76 64,45 77,45 50,9","23,86 23,16 79,50 23,86 79,16 79,86","50,83 18,66 10,32 36,48 50,12 64,48 90,32 82,66 50,83"].map(i=>i.split(" ").map(e=>e.split(",").map(Number))));function iM(){let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=e.createImageData(1024,1024),n=77;function r(){return n=n*16807%2147483647,n/2147483647}for(let o=0;o<t.data.length;o+=4){let a=80+r()*96;t.data.set([a,a,a,255],o)}e.putImageData(t,0,0);for(let o=0;o<22e3;o++){let a=r()*1024,l=r()*1024;e.strokeStyle=r()>.5?"#0005":"#fff6",e.lineWidth=.3+r()*.9,e.beginPath(),e.moveTo(a,l),e.lineTo(a+r()**4*160,l+(r()-.5)*(o<2e4?3:68)),e.stroke()}let s=new Pn(i);return s.wrapS=s.wrapT=zt,s.anisotropy=4,s}var _g={value:iM()},Mg={value:0};function nr(i,e=0){return new Gt({side:Rt,uniforms:{age:Mg,tint:{value:new Ge(i)},sun:Ud,mode:{value:e},wear:_g},vertexShader:`varying vec3 n,p;void main(){
n=normalMatrix*normal;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 n,p;uniform vec3 tint;uniform float sun,mode,age;uniform sampler2D wear;
float band(float x,float w){return exp(-x*x*w);}
void main(){
vec3 N=normalize(n)*(gl_FrontFacing?1.:-1.);
vec2 uv=(p.xy+p.z*vec2(.23,.71));
float a=texture2D(wear,uv*.54).r-.5;
float b=texture2D(wear,uv*.145).r-.5;
float c=texture2D(wear,uv*.046).r-.5;
float scuff=a+.52*b+.28*c;
vec3 R=reflect(vec3(0.,0.,-1.),N);
float x=R.y+.28*R.x+sun*.62+p.x*.114+p.y*.18+.12*scuff+.007*sin(p.x*18.);
float v=.024+.047*(1.+N.y)+.18*band(x+.1,8.)+1.08*band(x-.54,29.)+.8*band(x+.87,33.)+.74*band(x-.87,95.)+.9*band(x+.43,280.);
v+=1.1*band(x-.31,890.)+.55*band(x+1.28,47.);
float fire=band(x+.65,280.)*.88+band(x-1.07,95.)*.56+.32*pow(abs(R.x),6.);
if(mode==2.)v*=.82+.14*sin(p.y*380.+sin(p.x*21.));
if(mode==3.)v*=.86+.21*sin(p.y*185.+sin(p.x*6.+sin(p.y*39.))*4.);
vec3 col=tint*v*max(.12,1.+scuff*1.25)+vec3(1.,.31,.07)*fire;
if(mode==1.)col=tint*(.32+.82*max(.0,N.y+.4))*(1.+scuff*2.9)+vec3(.11,.12,.13)*band(x-.45,13.)*(.45+scuff*2.)+vec3(.11,.033,.008)*fire;
float tarnish=clamp(.45+2.2*c+1.2*b+.14*sin(p.x*27.+sin(p.y*44.)),0.,1.);
vec3 patina=mix(vec3(.103,.095,.085),vec3(.042,.021,.012),tarnish);
if(mode!=1.)col=mix(col,(patina+.22*col)*(1.+scuff*1.9),age);
gl_FragColor=vec4(max(col,vec3(0.)),1.);
#include <colorspace_fragment>
}`})}var Vn=nr(12237238),Ao=nr(16052713),rM=nr(4407364),Fd=nr(2631207,1),Wn=nr(12699598),Cr=nr(16119284),sM=nr(5657684),At=new xt;function Ir(i,e,t=0,n=0,r=0){let s=new Qe(i,e);return s.position.set(t,n,r),At.add(s),s}function oM(i,e,t){Ir(new Ba(new Tr(i.map(n=>new U(...n))),i.length*5,e,7,!1),t)}function wg(i,e,t,n,r,s){Ir(new rn(n,r,9,52),s,i,e,t)}function aM(i,e,t,n,r,s,o){Ir(new wn(1,32,16),o,i,e,t).scale.set(n,r,s)}var ef=[[-2.39,1],[-1.55,.97],[3.58,.62],[4.34,.43],[5,0]],mg=[[-.32,0],[-.254,.056],[-.084,.091],[-.062,.068],[.062,.068],[.084,.091],[.254,.056],[.32,0]];function tf(i){let e=new at,t=[];for(let n=2;n<i.length;n+=2)t.push(n-2,n,n-1,n-1,n,n+1);return e.setAttribute("position",new Ve(i.flat(),3)),e.setIndex(t),e.computeVertexNormals(),e}var rf=[];for(let i of[-1,1])for(let e=0;e<7;e++)rf.push(Ir(new at,[Cr,Wn,Cr,sM,Cr,Wn,Cr][e]));var gg=0;function Sg(i,e=!1){let t=e?-i:i;if(t===gg)return;let n=[1,.72,1.16,1.32,.93,1,.87,1.13,1.25,1.07][i-1],r=[0,0,0,0,-.23,.5,1.19,-.54,.89,1.57][i-1],s=[0,-.08,.25,-.4,.73,.06,.4,.02,-.18,.6][i-1],o=r?Array.from({length:97},(a,l)=>{let c=l/96;return[-2.39+7.39*c,1-.34*c-.18*c*c-.48*c**10]}):e?[ef[0],[-2.02,1-.03*.37/.84],...ef.slice(1)]:ef;rf.forEach((a,l)=>{let c=l%7,d=l<7?-1:1,u=[],h=[];for(let[p,g]of o){let x=(p+2.39)/7.39,m=r*(i===8?x*x*(4*x-3):x*x),f=g*(n+s*x*x),y=e?Gn.lerp(Math.min(.48,f),f,Gn.smoothstep(p,-2.39,-2.02)):f;for(let[v,_]of[mg[c],mg[c+1]])u.push([p,m+v*y,_*d*g]),h.push((.32-Math.abs(v))*y,0)}if(a.geometry.dispose(),r)a.geometry=tf(u);else{let p=tf(u);p.setAttribute("uv",new Ve(h,2)),a.geometry=p.toNonIndexed(),a.geometry.computeVertexNormals(),p.dispose()}r&&a.geometry.setAttribute("uv",new Ve(h,2))}),gg=t}Cr.vertexShader=`varying float margin;
`+Cr.vertexShader.replace("n=normalMatrix","margin=uv.x;n=normalMatrix");Cr.fragmentShader=`varying float margin;
`+Cr.fragmentShader.replace("vec3 N=",`
 float notch=max(0.,1.-abs(fract(p.x*1.51+sign(p.y)*.29)-.5)*13.);
 if(age>0. && margin<age*notch*(.038+.017*sin(12.*p.x)+.008*sin(p.x*620.)))discard;
 vec3 N=`);Sg(1);var xg=At.children.length;function sf(i,e,t=0,n=0,r=!1){let s=new qi(i.map(([a,l])=>new ye(l,a)),80),o=Ir(s,e,t,0,n);r?o.rotation.x=Math.PI/2:o.rotation.z=-Math.PI/2}sf([[-4.55,0],[-4.52,.17],[-4.27,.157],[-3.5,.177],[-2.55,.195]],Fd);var Tg=[];for(let i=0;i<=880;i++){let e=i/880,t=-4.4+e*1.87,n=e*Math.PI*28;for(let r=0;r<=10;r++){let s=r/10,o=.156+.038*e+.015*Math.sin(s*Math.PI)+.003*Math.sin(n*3.7);Tg.push(t+s*.135,o*Math.cos(n),o*Math.sin(n))}}function Ag(i,e,t){let n=new at,r=[];for(let s=e;s<i.length/3;s++)s%e&&r.push(s-e-1,s-1,s,s-e-1,s,s-e);n.setAttribute("position",new Ve(i,3)),n.setIndex(r),n.computeVertexNormals(),Ir(n,t)}Ag(Tg,11,Fd);for(let i of[-4.395,-2.536])sf([[-.12,0],[-.12,.213],[-.09,.23],[-.074,.228],[-.068,.211],[.064,.205],[.079,.22],[.09,.22],[.105,.196],[.105,0]],Vn,i);var nl=At.children.length,Eg=i=>-2.37+.205*i*i,Rg=i=>.096+.134*Math.exp(-i*i*3.1)+.038*Math.pow(i/1.58,12),Cg=[];for(let i=-90;i<=90;i++){let e=i*1.58/90,t=Rg(e),n=Math.min(1,(90-Math.abs(i))*.46);for(let r=0;r<=48;r++){let s=r*Math.PI/24,o=a=>Math.sign(a)*Math.pow(Math.abs(a),.52);Cg.push(Eg(e)+t*o(Math.cos(s))*n,e,(t*.62+.048)*o(Math.sin(s))*n)}}Ag(Cg,49,Vn);for(let i of[-1,1])for(let e of[-1,1])for(let t=0;t<14;t++){let n=(.41+t*.078)*e,r=[[0,-.028],[.041,0],[0,.028],[-.041,0],[0,-.028]].map(([s,o])=>[Eg(n+o)+s,n+o,i*(Rg(n+o)*.62+.048)]);oM(r,.005,rM)}var Dd=At.children.length;sf([[-.23,0],[-.225,.21],[-.203,.255],[-.13,.308],[0,.331],[.13,.308],[.203,.255],[.225,.21],[.23,0]],Vn,-4.7,0,!0);var Nd=document.createElement("canvas");Nd.width=Nd.height=512;var of=new Pn(Nd);of.colorSpace=lt;for(let i of[-1,1]){wg(-4.7,0,.22*i,.219,.013,Ao);let e=Ir(new Pa(.209,64),new ut({map:of}),-4.7,0,.232*i);e.rotation.y=i===1?0:Math.PI,e.rotation.z=.53*i}var Rr=At.children.slice(),Ss=nr(14854744),nf=nr(7480350,1),vg=[4796715,7877920,2380881,6768164,2564931,9998715,3423520,1512992,8789518,2245490],yg=[12237238,12168345,8754327,11769188,14140052,9997175,12284997,5266037,13530691,16766838],lM=[12699598,8557973,10597052,14073751,15127978,10002343,12100488,5658743,13538424,14343405],bg=Rr[nl].geometry.attributes.position.array.slice();function Ro(i,e,t="",n=0,r=[1,1,1,1],s=0){Mg.value=n;let[o,a,l,c=1]=r,d=s===3,u=!s||d;for(;At.children.length>Rr.length;){let x=At.children.at(-1);At.remove(x),x.geometry.dispose()}for(let[x,m]of Rr.entries())m.visible=u,m.userData.slot=x<xg?0:x<nl?2:x<Dd?1:3;if(Fd.uniforms.tint.value.set(vg[(u?l:a)-1]),Vn.uniforms.tint.value.set(yg[a-1]),Ss.uniforms.tint.value.set(yg[(u?c:l)-1]),nf.uniforms.tint.value.set(vg[l-1]),u){let x=d?-1.36:0;Sg(o,d);for(let b of rf)b.scale.set(d?.81:1,d?1.36:1,1),b.position.x=d?.93:0;let m=[1,.35,-.6,1.2,.75,0,-1,.55,1.43,-.4][a-1],f=Rr[nl],y=f.geometry.attributes.position;for(let b=0;b<y.count;b++){let S=bg[b*3+1];y.setX(b,bg[b*3]+.205*S*S*(m-1))}y.needsUpdate=!0,f.geometry.computeVertexNormals(),f.geometry.computeBoundingSphere();for(let b of Rr.slice(nl,Dd))b.visible=b===f||a===1,b.position.x=-x,b.scale.y=(d?.67:1)*[1,.88,1.1,.85,1.12,.78,.91,1.13,.93,1.03][a-1];let v=-4.395+(d?1:0),_=-2.665-x,R=(_-v)/(-2.395+4.395),[A,T,E,M]=Rr.slice(xg,nl);A.scale.y=R,T.scale.x=R,A.position.x=T.position.x=v+4.395*R,E.position.x=v,M.position.x=_;for(let b of Rr.slice(Dd))b.position.x=d?-3.7:-4.7,b.scale.y=.94+c*.06,b.material=b===Rr[Dd]?Ss:b.material;for(let b=1;b<=l%4;b++){let S=(_+v)/2+(b-(l%4+1)/2)*.28;wg(S,0,0,.2,.018,Ao),At.children.at(-1).rotation.y=1.57,At.children.at(-1).userData.slot=2}if(a>1)for(let b of[-1,1])aM(-2.37+.51*m-x,b*f.scale.y*1.56,0,.15,.13,.14,Ss),At.children.at(-1).userData.slot=1}else cM(s,o,a,l);Wn.uniforms.tint.value.set([lM[o-1],6583689,11971220][i]),Wn.uniforms.mode.value=[0,2,3][i];let h=Nd.getContext("2d");h.drawImage(_g.value.image,0,0,512,512);let p=h.createLinearGradient(0,0,300,510);p.addColorStop(0,"#09090bed"),p.addColorStop(.47,"#413c36e0"),p.addColorStop(1,"#100f0ef2"),h.fillStyle=p,h.fillRect(0,0,512,512),h.save(),h.beginPath(),h.arc(256,256,235,0,7),h.strokeStyle="#a39680",h.lineWidth=3,h.stroke();for(let x=1;x<r[3];x++)h.beginPath(),h.arc(256,256,235-x*6,0,7),h.stroke();h.translate(256,t?193:256);let g=t?3.24:4.48;h.scale(g,g),h.beginPath(),Eo[e].forEach(([x,m])=>h.lineTo(x-50,m-50)),h.shadowColor="#000",h.shadowOffsetY=5,h.shadowBlur=4,h.lineJoin="round",h.strokeStyle="#e4d6bf",h.lineWidth=4,h.stroke(),h.fillStyle="#eee2cc",h.font="bold 31px Georgia,serif",h.textAlign="center",h.fillText(t,0,61,87),h.restore(),of.needsUpdate=!0}Ts.push("Delta","Lozenge","Gate");Eo.push([[50,15],[86,79],[14,79],[50,15]],[[50,9],[81,50],[50,91],[19,50],[50,9]],[[18,80],[18,25],[82,25],[82,80],[18,80]]);function cM(i,e,t,n){let r=i===2,s=r?2.24:3.94;function o(p,g,x,m,f,y=0){let v=Ir(p,g,x,m,y);return v.userData.slot=f,v}function a(p,g,x,m,f=1){let y=o(new $t(g,g,x,32),m,p,0,f);return y.rotation.z=1.571,y}function l(p,g,x,m,f=0,y=0){return o(new fs(x,1),m,p,g,f,y)}function c(p,g,x,m=0){let f=new Ar(p.map(([y,v])=>new ye(y,v)));return o(new Fa(f,{depth:.024,bevelThickness:.008,bevelSize:.008,bevelSegments:3}),g,0,0,x,m-.012)}let d=(r?.117:.17)+.012*(t%4);a((s-4.82)/2,d,s+4.82,Fd),a(-4.79,d+.055,.27,Vn);for(let p=0;p<t+1;p++)a(-4.38+p*.29,d+.018,.056,Vn);for(let p of[-1.76,s-.18])a(p,d+.065,.21,Vn);function u(p,g,x,m=0){let f=Array.from({length:65},(y,v)=>p(v/64));for(let y of[-1,1])for(let v=0;v<x.length;v++){let _=[];for(let[R,A,T,E,M]of f)for(let[b,S]of[g[v],g[v+1]])_.push([R+(T-R)*b,A+(E-A)*b,y*M*S]);o(tf(_),x[v],0,0,0).rotation.x=m}}function h(p,g,x,m,f){let y=1-f;return p*y**3+3*g*y*y*f+3*x*y*f*f+m*f**3}if(r){let p=.35+e%5*.08;for(let x of[-1,1])u(m=>{let f=2.08+2.81*m,y=Math.sin(Math.PI*m**.72);return[f,0,f,x*p*y,.15*(1-m**2)]},[[0,1],[.15,.73],[.8,.36],[1,0]],[Vn,Wn,Ao]),e>5&&u(m=>{let f=2.08+.69*m;return[f,0,f-.24*(1-m),x*(.94-.71*m**.55),.084*Math.sin(Math.PI*m)]},[[0,0],[.45,1],[.87,.43],[1,0]],[Wn,Wn,Ao]);a(2.13,d+.086,.19,Vn,0);let g=.86+.13*n;c([[1.95,-.1],[1.19,-.1],[1.13,-g],[1.51,-g+.34],[1.94,-g-.06]],nf,2),l(1.56,-.57,.18,Ss,2,.02)}else{for(let p=0;p<7+n;p++){let g=a(-1.39+p*.165,d+.035,.149,nf,2);g.rotation.z+=.07}for(let p of[-1.52,-1.39+(7+n)*.165])a(p,d+.07,.1,Ss,2);if(i===1){let p=1.1+.14*((e-1)%5);for(let g of e>5?[1,-1]:[1])u(x=>{let m=Math.abs(2*x-1),f=x<.5?1.54:1.34,y=x<.5?p-.35:p-.09,v=3.61+Math.sign(x-.5)*h(0,.89,.21,f,m),_=.05+(y-.05)*m*m*(3-2*m),R=h(2.07,2.81,4.24,4.95,x),A=h(p-.35,p+.46,p+.48,p-.09,x);return[v,_*g,R,A*g,.135*Math.sin(Math.PI*x)]},[[0,0],[.08,1],[.78,.44],[.81,.47],[1,0]],[Wn,Wn,Vn,Ao]);a(3.61,d+.057,1.12,Vn,0);for(let g of[-1,1])l(3.61,0,.128,Ss,0,g*(d+.037)).scale.z=.53}else{l(3.46,0,.7,Wn).scale.x=1.53;for(let p=0;p<e+4;p++)u(g=>{let x=2.38+2.16*g,m=Math.sin(Math.PI*g);return[x,.12,x,.12+(e>5?1.17:.92)*m**.58,.1*m]},[[0,0],[.43,1],[.89,.66],[1,0]],[Wn,p%2?Wn:Vn,Ao],p*Math.PI*2/(e+4));l(4.59,0,.32,Ss)}}}var tl=new Map;function Ig(i,e,t,n=-1){let r=JSON.stringify([t.type,t.parts,t.wear,t.m,t.initials,t.f,n]);if(tl.has(r))return tl.get(r);let s=n===-2;Ro(t.f||0,t.m??16,t.initials,t.wear||0,s?t.parts.map(v=>v||1):t.parts,t.type),At.position.set(0,0,0),At.scale.setScalar(1),At.rotation.set(s?0:.18,0,n<0?-.48:n===1&&[0,3].includes(t.type)?1.28:-.28,"ZYX"),At.updateMatrixWorld(!0);let o=new tn;for(let v of At.children)n>=0&&v.userData.slot!==n&&(v.visible=!1),v.visible&&o.expandByObject(v),s&&!t.parts[v.userData.slot]&&(v.visible=!1);let a=o.getCenter(new U),l=o.getSize(new U),c=s?1280:224,d=s?720:128,u=Math.max(l.x/c,l.y/d)*.59,h=new kn(-c*u,c*u,d*u,-d*u,.1,120);h.position.set(a.x,a.y,50);let p=new bn(c,d,{samples:2});p.texture.colorSpace=lt;let g=new Uint8Array(c*d*4);i.setRenderTarget(p),i.render(e,h),i.readRenderTargetPixels(p,0,0,c,d,g),i.setRenderTarget(null),p.dispose();let x=document.createElement("canvas");x.width=c,x.height=d;let m=x.getContext("2d"),f=m.createImageData(c,d);for(let v=0;v<d;v++)f.data.set(g.subarray(v*c*4,(v+1)*c*4),(d-v-1)*c*4);m.putImageData(f,0,0);let y=x.toDataURL();return tl.size>260&&tl.clear(),tl.set(r,y),y}var ai=[{id:ki,name:"River Gate",kingdom:"Acworth",kind:"Home",patron:"mara",contact:"Captain Mara",type:0,stage:"hammer",taste:"even shaping",fee:1,minutes:60},{id:"woolford",name:"Woolford",kingdom:"Wulfhamstead",kind:"Market",patron:"nell",contact:"Nell the factor",type:3,stage:"grind",taste:"a clean finish",fee:3,minutes:180,refers:"ashwick"},{id:"bellminster",name:"Bellminster",kingdom:"Thornburh",kind:"Guild",patron:"roan",contact:"Guildmaster Roan",type:0,stage:"quench",taste:"a sound quench",fee:5,minutes:300,refers:"highcourt"},{id:"ashwick",name:"Ashwick",kingdom:"Ashwold Keep",kind:"Estate",patron:"enid",contact:"Lady Enid",type:0,stage:"grind",taste:"a clean finish",fee:6,minutes:420,via:"woolford"},{id:"highcourt",name:"Highcourt",kingdom:"Eorlstan",kind:"Royal seat",patron:"steward",contact:"Royal Steward",type:0,stage:"hammer",taste:"even shaping",fee:9,minutes:600,via:"bellminster"}],ir=i=>ai.find(e=>e.id===i),rr=i=>i.shipments??[],il=(i,e)=>!e.via||i.archive?.some(t=>t.patronId===e.patron)||rr(i).some(t=>t.introduction===e.id||t.patronId===e.patron);function af(i){let e=new Set(rr(i).map(t=>t.item.id));return i.shop.items.filter(t=>Number.isSafeInteger(t.id)&&t.id>0&&!t.commission&&!e.has(t.id))}function lf(i,e){let t=i.results?.[e.stage]?.score;return i.type!==e.type?{good:!1,reason:"I was looking for a "+Ut[e.type].toLowerCase()+"."}:t!=null&&t<70?{good:!1,reason:"I need "+e.taste+" ("+e.stage+" "+t+"/100)."}:{good:!0,reason:t==null?"Just the design I asked for.":"You gave me "+e.taste+" ("+e.stage+" "+t+"/100)."}}function cf(i,e){return rr(i).reduce((t,n)=>n.patronId===e.patron?Math.max(t,n.arrival+1440):t,0)}function Pg(i,e,t,n){let r=ir(t),s=Fs(i.shop);if(!Number.isFinite(i.silver)||!r||!il(i,r)||s<cf(i,r)||!af(i).some(a=>a.id===e))return null;let o=Ep(i,e,r.patron,r.id,r.fee,s+r.minutes);return o&&n(),o}function rl(i){Il(i);let e=!1;for(let t of rr(i)){if(t.status!=="arrived")continue;let n=ir(t.regionId);if(!n||n.patron!==t.patronId)continue;let{good:r,reason:s}=lf(t.item,n),o=r&&!rr(i).some(d=>d.patronId===n.patron&&d.recognition),a=o&&n.refers?ir(n.refers):void 0,l=o?2:r?1:0,c=(r?"I\u2019ll display it here. ":"Thank you. I\u2019ve passed it to the town stores. ")+s+(a?" I\u2019ve written to "+a.contact+" at "+a.name+".":"");Rp(i,t.id,c,l)&&(t.recognition=l,a&&(t.introduction=a.id,qr(i,a.id,1)),e=!0)}return e}var Bd=14,Ti=[{name:"Apprentice",skill:0,marks:[16,17,18]},{name:"Journeyman",skill:3,marks:[3,5,8,10,11]},{name:"Artisan",skill:8,marks:[0,1,6,7,12,14]},{name:"Master",skill:15,marks:[2,4,9,13,15]}],kg=i=>Ti.filter(e=>i>=e.skill).length-1,Dg=[{patronId:"osric",client:"Osric",title:"The working knife",finish:0,brief:"A working knife for the mill. I\u2019ll supply the ore for your nail work. Show me an even shape."},{patronId:"mara",client:"Captain Mara",title:"Last Crossing",finish:2,brief:"A plain sword for my brother. I value an even shape and a sound quench."},{patronId:"iven",client:"Quartermaster Iven",title:"First Light",finish:0,brief:"Bring me a sample sword. I\u2019ll look at all three stages."},{patronId:"iven",client:"Quartermaster Iven",title:"Tide Line",finish:1,brief:"This one goes on parade. Pay special attention to the finished edge."},{patronId:"nell",client:"Nell the factor",title:"Market day",finish:2,brief:"I want a knife to set out at my stall. A clean finish will draw the crowd."},{patronId:"roan",client:"Guildmaster Roan",title:"The Winter Hall",finish:0,brief:"A sword for the guild exhibition. Show us consistency across all three stages."},{patronId:"enid",client:"Lady Enid",title:"The Orchard",finish:2,brief:"I want a sword to present at court. The finish must be immaculate."},{patronId:"steward",client:"Royal Steward",title:"Vigil",finish:1,brief:"A ceremonial sword for the hall. I need an even shape from end to end."},{patronId:"edric",client:"King Edric",title:"The King\u2019s Oath",finish:0,brief:"Bring a sword worthy of the oath hall."}];function Lg(i,e){let t=Dg[e],n=ai.find(p=>p.patron===t.patronId),r=e===8?"highcourt":n?.id??ki,s=e===0||e===4?3:0,o=e===0||e===7?["hammer"]:e===1?["hammer","quench"]:e===3||e===4||e===6?["grind"]:fr,a=[0,0,40,60,55,65,75,75,90][e],l=e>=6?2:1,c=[20,30,42,48,50,65,90,100,180][e],d=e===0?5:e===1?6:0,u=e===8?Od(i).referral:void 0,h=e===8&&u?"I remember your work for "+u.client+" on "+u.title+". "+t.brief:t.brief;return{...t,brief:h,index:e,regionId:r,type:s,focus:o,minimum:a,tier:l,fee:c,deposit:d,orderId:"letter-"+i.count,days:e===0?5:3,material:e===8?5:4}}function Od(i){let e=new Set(i.archive.filter(n=>n.excellent).map(n=>n.title)).size,t=i.archive.find(n=>n.referral&&(i.trust?.[n.patronId]??0)>=4&&Xr(i,n.regionId)>=6&&n.regionId!==ki);return{excellent:e,referral:t,ready:i.legacyCourt||!!t&&e>=3&&i.skill>=15}}function zd(i){if(i.active)return[i.active];if(i.count<4)return[Lg(i,i.count)];let e=[2,3];for(let t of[4,5,6,7]){let n=ai.find(r=>r.patron===Dg[t].patronId);il(i,n)&&(i.archive.some(r=>r.patronId==="iven"&&r.referral)||Xr(i,n.id)>0||i.royal)&&e.push(t)}return(i.royal||Od(i).ready)&&e.unshift(8),e.map(t=>Lg(i,t))}function df(i){return i.active??zd(i)[0]}function Ng(i,e=df(i).index){if(i.active||i.shop.pending?.length)return!1;let t=zd(i).find(n=>n.index===e);return t?(i.active={...t,due:i.shop.day+t.days-1},i.silver+=t.deposit,e||(i.shop.stock[2]+=6),e<2&&(i.shop.stock[1]++,i.shop.stock[4]+=2),!0):!1}function Ug(i){let e=i.active,t=i.shop;if(!e)return;let n=t.pending.find(r=>r.commission?.orderId===e.orderId);n?e.attempt=n.id:e.attempt&&(e.index<2&&!e.replacement&&!t.items.some(r=>r.id===e.attempt)&&(t.stock[1]++,t.stock[4]+=2,e.replacement=!0),delete e.attempt)}function sl(i,e,t=1){let n=fr.map(m=>e.results?.[m]?.score??0),r=Math.min(...n),s=i.focus.map(m=>({key:m,score:e.results?.[m]?.score??0})),o=s.reduce((m,f)=>m.score<=f.score?m:f),a=t>i.due,l=!e.id||e.type!==i.type?"Bring a signed "+(i.type?"working knife":"sword")+".":e.tier<i.tier||(e.material??e.tier+3)<i.material?"I need tier "+i.tier+" or better.":o.score<i.minimum?"Try another piece. Your "+o.key+" score was "+o.score+" and I need "+i.minimum+".":i.index===8&&e.quality!=="Masterwork"?"Bring a Masterwork for the oath hall.":"",c=!l,d=c&&!a&&o.score>=75,u=c&&!a&&i.finish===e.f?5:0,h=c?i.fee-i.deposit+u+(e.value||0):0,p=c&&!a&&r>=90&&e.quality==="Masterwork",g=["I\u2019ll tell Mara who made my knife.","I\u2019ll write to Iven on your behalf.","I\u2019ll show this to the guild and market buyers.","The guild should see your mark.","I\u2019ll vouch for you at the estate.","I\u2019ll send my recommendation to court.","I\u2019ll tell the king about your work.","I\u2019ll put your name before the king.","I\u2019ll ask for your mark again."][i.index],x=l||(a?"I\u2019ll take it, but it arrived late. The finish premium is lost.":d?g+" Even the "+o.key+" work scored "+o.score+"/100.":"I\u2019ll take it. Next time improve the "+o.key+" ("+o.score+"/100).");return{accepted:c,checks:s,late:a,strong:d,excellent:p,bonus:u,paid:h,verdict:x}}function Fg(i,e,t){let n=i.active;if(!n||!i.shop||!i.signature||!i.shop.items.includes(t))throw Error("No active delivery");let r=sl(n,{...t,f:i.finish},i.shop.day);if(!r.accepted||!Cl(i.shop,t.id))throw Error(r.verdict);let{paid:s,excellent:o,strong:a,verdict:l}=r,{orderId:c,patronId:d,regionId:u,title:h,client:p}=n,g=r.late?0:a?2:1,x={...i.trust,[d]:(i.trust?.[d]??0)+g},m=a?2:1;qr(i,u,m);let y=i.archive.filter(_=>_.title===h).length>=2&&!o?0:e?2:1,v={...structuredClone(t),orderId:c,patronId:d,regionId:u,title:h,client:p,f:i.finish,paid:s,gain:y,trustGain:g,standing:m,verdict:l,excellent:o,referral:a,day:i.shop.day};for(let _ of i.shop.items)_.commission?.orderId===c&&delete _.commission;return{...i,active:void 0,trust:x,royal:i.royal||n.index===8,skill:i.skill+y,silver:i.silver+s,count:i.count+1,finish:0,archive:[v,...i.archive]}}var As=["Base","Middle","Tip"],uf=200;function hf({difficulty:i},e){let t=i-Sl(e,1),n=t>=45?2:t>=15?1:0,r=[[2,2,2],[2,3,1],[3,2,3]][n];return{targets:r,count:r.reduce((s,o)=>s+o),sweep:[1200,1050,900][n],tolerance:[.15,.11,.08][n]}}function ff(i,e){return 1-Math.abs(1-i/e%2)}function pf(i,e){let t=e.strikes.slice(0,i.count);if(e.replace!==void 0){if(!Number.isInteger(e.replace)||!t[e.replace]||t.length!==i.count)throw Error("Invalid correction");e.strikes.length>i.count?t[e.replace]=e.strikes[i.count]:t.splice(e.replace,1)}let n=As.map(()=>0),r=t.map(({zone:s,elapsed:o})=>{if(!Number.isInteger(s)||!As[s]||!Number.isFinite(o)||o<uf)throw Error("Invalid strike");n[s]++;let a=Math.abs(ff(o,i.sweep)-.5);return a<=i.tolerance+1e-9?1:a<=2*i.tolerance?.5:0});return{counts:n,timing:r}}var Hd=(i,e,t)=>{let n=hf(e,i.type),{counts:r,timing:s}=pf(n,t);if(s.length!==n.count||t.strikes.length!==n.count+ +(t.replace!==void 0))throw Error("Incomplete or excess hammer input");let o=[],a=0;r.forEach((d,u)=>{let h=n.targets[u];d!==h&&o.push(As[u].toLowerCase()+(d<h?"-underworked":"-overworked")),a+=Math.min(d,h)});let l=s.reduce((d,u)=>d+u,0)/n.count;l<1&&o.push("off-beat");let c=Math.round(100*(a/n.count)**2*(.4+.6*l));return{score:c,reasons:o.length?o:["even"],disposition:c<10?"scrap":"continue",gradeCap:c>=90?3:c>=75?2:c>=50?1:0,valueFactor:.5+c/200}};function Bg(i,e,t){let n=i.challenges.hammer,r=hf(n,i.type),s={strikes:[]},o=document.createElement("dialog");o.id="anvil",o.setAttribute("aria-labelledby","anvil-title"),o.innerHTML=`
    ${Us("Hammer")}
    <h2 id="anvil-title"></h2>
    <p>Select a zone (1\u20133). Strike (Space) as the line crosses the bracket. Fill each zone to its target.</p>
    <div class="blank" aria-hidden="true"></div>
    <div class="zones">${As.map((T,E)=>`
      <button><b>${E+1} \xB7 ${T}</b><span></span></button>`).join("")}</div>
    <div class="beat"><i></i><strong></strong></div>
    <p role="status"></p>
    <button class="primary" autofocus>Strike</button>
    <button class="redo" hidden></button>
    <button class="accept" hidden></button>`,o.querySelector("h2").textContent=e;let a=[...o.querySelectorAll(".zones button")],l=o.querySelector("strong"),c=o.querySelector(".beat");c.querySelector("i").style.width=r.tolerance*200+"%";let d=o.querySelector("[role=status]"),u=o.querySelector(".primary"),h=o.querySelector(".redo"),p=o.querySelector(".accept"),g=0,x=performance.now(),m=0,f;function y(T){g=T,a.forEach((E,M)=>E.setAttribute("aria-pressed",String(M===g))),u.textContent="Strike \xB7 "+As[g]}a.forEach((T,E)=>T.onclick=()=>y(E));function v(){l.style.left=ff(performance.now()-x,r.sweep)*100+"%",m=requestAnimationFrame(v)}function _(){document.hidden?f=performance.now():f!==void 0&&(x+=performance.now()-f,f=void 0)}function R(){let{counts:T,timing:E}=pf(r,s),M=E.length===r.count;if(a.forEach((O,N)=>{let X=T[N],G=r.targets[N];O.dataset.target=X<G?"low":X>G?"over":"met",O.querySelector("span").textContent=X+"/"+G+" \xB7 "+(X<G?"Low":X>G?"High":"On target"),O.disabled=M}),u.hidden=c.hidden=M,p.hidden=!M,h.hidden=!0,!M){let O=E.at(-1);d.textContent=s.replace!==void 0?"One replacement strike remaining.":E.length+" / "+r.count+" strikes"+(O===void 0?"":" \xB7 "+(O===1?"On beat":O?"Near beat":"Off beat"));return}cancelAnimationFrame(m);let b=Hd(i,n,s),S=b.disposition==="scrap"?"Scrap":"Max "+yn[Math.min(n.ceiling,b.gradeCap??3)],k=b.reasons.map(O=>O==="off-beat"?"Off beat":O==="even"?"Even and on beat":O[0].toUpperCase()+O.slice(1).replace("-"," "));if(d.textContent=[b.score+"/100",S,...k].join(" \xB7 "),p.textContent=b.disposition==="scrap"?"Scrap \xB7 materials lost":"Commit & continue to Quench",s.replace!==void 0)return;let L=T.some((O,N)=>O>r.targets[N]),F=-1;if(s.strikes.forEach(({zone:O},N)=>{L&&T[O]<=r.targets[O]||(F<0||E[N]<E[F])&&(F=N)}),L||E[F]<1){let O=s.strikes[F].zone;h.hidden=!1,h.textContent="Redo one "+As[O]+" strike",h.onclick=()=>{s.replace=F,y(L?T.findIndex((N,X)=>N<r.targets[X]):O),x=performance.now(),R(),v(),u.focus()}}}function A(){let T=performance.now(),E=T-x;f!==void 0||u.hidden||E<uf||(s.strikes.push({zone:g,elapsed:E}),x=T,R())}u.onclick=A,o.oncancel=T=>T.preventDefault(),o.onkeydown=T=>{if(T.stopPropagation(),T.repeat&&[" ","Enter"].includes(T.key))return T.preventDefault();u.hidden||T.altKey||T.ctrlKey||T.metaKey||(T.key===" "?(T.preventDefault(),A()):/^[123]$/.test(T.key)&&y(Number(T.key)-1))},p.onclick=()=>{p.hidden||!o.open||(document.removeEventListener("visibilitychange",_),o.close(),o.remove(),t(s))},document.addEventListener("visibilitychange",_),document.body.append(o),y(0),R(),o.showModal(),v()}function Co(i){return[1,2,3].includes(i?.trialHits)?i.trialHits:0}function Gd(i){let e=Co(i);return e===3?"\u2713 Tested":e?"Testing \xB7 "+e+"/3":"Untested"}var Hg=4400,mf=3.3,Gg=Math.expm1(mf);function Og(i){let e=Math.min(1,Math.max(0,i/Hg));return 100*(Math.expm1(mf*e)/Gg)}function zg(i){return Hg*Math.log1p(i/100*Gg)/mf}function Vg(i){let e=Math.max(0,i-1),t=8-2*e;return{low:60-t,high:60+t,tolerance:25-2*e}}function Wg(i,e){let{low:t,high:n,tolerance:r}=Vg(e),s=Math.max(t-i,i-n),o=i>=100?"timeout":i<t?"early":i>n?"late":"ideal",a=s<=0?0:s<=7?1:s<=15?2:s<=r?3:4;return{reason:o,label:["Excellent","Good","Fair","Poor","Critical failure"][a],grade:Math.max(0,e-[0,0,1,2,3][a]),factor:[1,.92,.85,.6,0][a],pitch:[784,587,440,262,110][a]}}function Xg(i,e,t,n,r,s){let{low:o,high:a,tolerance:l}=Vg(t),c=document.createElement("dialog");c.id="heat",c.onkeydown=E=>{E.repeat&&(E.key==="Enter"||E.key===" ")&&E.preventDefault()},c.oncancel=E=>E.preventDefault(),c.innerHTML=`
    ${Us("Quench")}
    <h2>${e} \xB7 Unfinished</h2>
    <div class="metalView"></div>
    <div class="scale"><span>Low</span><b>Ideal</b><span>High</span></div>
    <div class="track"><em></em><i></i><strong>\u25B2</strong></div>
    <p role="status">Drag to inspect \xB7 Max ${yn[t]}<br>Aim for gold. Outside the bronze band, the piece is lost.</p>
    <button class="primary" autofocus>Heat Treat</button>`;let d=c.querySelector(".metalView"),u=c.querySelector("strong"),h=c.querySelector("button"),p=c.querySelector("p"),g=c.querySelector("h2"),x=i.parentElement;d.append(i),i.style.visibility="visible",c.style.setProperty("--ideal",o+"%"),c.style.setProperty("--span",a-o+"%"),c.style.setProperty("--margin",l+"%"),document.body.append(c),c.showModal();let m,f,y,v=!1;function _(E){u.style.left=E+"%",d.style.setProperty("--heat",String(E/100)),c.classList.toggle("approaching",!v&&E>=o-l&&E<o)}function R(E){if(v)return;v=!0,cancelAnimationFrame(y),document.removeEventListener("visibilitychange",T),_(E);let M=Wg(E,t),b=M.reason==="early",S=Math.abs(zg(E)-zg(b?o:a)),k=M.reason==="timeout"?"Time ran out":M.reason==="ideal"?"Right on target":(b?"Early":"Late")+" by "+Math.ceil(S)+" ms";g.textContent=M.label+(M.factor?" \xB7 "+yn[M.grade]:" \xB7 Piece lost"),p.textContent=k+" \xB7 "+r(E),d.classList.add("cooled"),n(M.pitch),setTimeout(()=>n(M.pitch*(M.factor?1.5:.75)),130),h.textContent=M.factor?"Continue to Grind":"Return to Design",h.onclick=L=>{L.detail>1||(x.prepend(i),c.close(),c.remove(),s())}}function A(){if(v||f!==void 0)return;let E=Og(performance.now()-m);if(E>=100)return R(100);_(E),y=requestAnimationFrame(A)}function T(){document.hidden&&f===void 0?(f=performance.now(),cancelAnimationFrame(y)):!document.hidden&&f!==void 0&&(m+=performance.now()-f,f=void 0,A())}h.onclick=E=>{m=E.timeStamp,g.textContent=e+" \xB7 Heating",p.innerHTML="The arrow speeds up. Watch for the glow.<br>Quench inside the gold band.",h.textContent="Quench",n(196),h.onclick=M=>{f===void 0&&M.detail<2&&R(Og(M.timeStamp-m))},document.addEventListener("visibilitychange",T),T(),A()}}var qg=(i,e,t)=>{let n=Wg(t,e.ceiling);return{score:Math.round(n.factor*100),reasons:[n.reason],disposition:n.factor?"continue":"scrap",gradeCap:n.grade,valueFactor:n.factor}};var Vd=i=>`<svg viewBox="0 0 180 120" aria-hidden="true"><defs><linearGradient id="iron${i}" x2=".8" y2="1"><stop stop-color="#656057"/><stop offset=".34" stop-color="#fbedd0"/><stop offset=".58" stop-color="#89867d"/><stop offset=".8" stop-color="#dfd5bb"/><stop offset="1" stop-color="#575349"/></linearGradient></defs><g fill="url(#iron${i})" stroke="#393229" stroke-width="1.4">${i===0?[0,1,2].map(e=>`<g transform="translate(${48+e*36} 15) rotate(${12-e*13} 4 42)"><path d="M0 9H10L8 76L4 94L1 77Z"/><path d="M-7 4L0 0H12L17 4V12L10 15H-3L-7 12Z"/><path d="M-7 4L-2 8H11L17 4" fill="none"/></g>`).join(""):`<path d="M55 108Q33 72 43 43C58 -4 122 -4 137 43Q147 72 125 108L105 101C144 15 36 15 75 101Z"/><path fill="none" stroke="#655b4c" stroke-width="3" d="M62 96C5 -5 175 -5 118 96"/>${[0,1].map(e=>[0,1,2].map(t=>`<circle fill="#211d18" cx="${90+(e?1:-1)*[32,36,32][t]}" cy="${41+21*t}" r="3.8"/>`).join("")).join("")}`}</g></svg>`;function ol(i,e,t){let n=Rn[e],r=qt(i),s=t*n.count,o=t*n.energy,a=t*n.ore,l=Number.isInteger(t)&&t>=1&&t<=10&&i.stamina>=o&&i.stock[2]>=a,c=r.orders.find(d=>d.id===e&&d.due);return{j:n,qty:s,energy:o,ore:a,make:l,seconds:t*Xo(i,n.seconds),stock:r.goods[e],sale:r.goods[e]>=s?Tl(i,9+e,s,n.price/n.count):0,order:c?ui[e][0]+" \xB7 "+r.goods[e]+" / "+ui[e][3]+" \xB7 Due day "+(c.due-1):""}}function Yg(i,e,t){let{make:n,j:r,ore:s,energy:o,qty:a}=ol(i,e,t);if(!n)return"";let l=Array.from({length:t},()=>Br(Ke(i),e*5).q),c=ur(i,o,t*r.xp,!0,r.mastery);if(!c)return"";i.stock[2]-=s;for(let d of l)i.shift.goods[e]+=r.count,Or(i,e+9,r.count,d);return e||(i.practice+=t),c+" \xB7 "+Li(l)+" \xB7 Added "+a+" "+r.name}function $g(i,e,t){let n=i.shop,{qty:r,sale:s}=ol(n,e,t);return!s||!Number.isInteger(t)||t<1?"":(n.shift.goods[e]-=r,Xt(n),i.silver+=s,"Sold "+r+" \xB7 +"+s+" silver")}function Zg(i,e,t,n,r){let{j:s,qty:o,energy:a,ore:l,make:c,seconds:d,stock:u,sale:h,order:p}=ol(i,e,t),g=n?c?"Finished goods stay in stock for orders.":"Check your ore and stamina.":"Visit the Forge to make tools.";return{drawing:'<div id="drawing" class="toolArt">'+Vd(e)+"</div>",list:`<div class="eyebrow">Tools <span>In stock</span></div><div class="toolKinds">${Rn.slice(0,2).map((x,m)=>`<button data-good="${m}" class="${e===m?"lit":""}" >${Vd(m)}${x.name} \xB7 ${i.shift.goods[m]}</button>`).join("")}</div>
 <p>${p||g}</p> <p>${o} ${s.name.toLowerCase()} \xB7 ${l} iron ore \xB7 ${a} stamina<br>Trains to Smithing ${s.mastery} \xB7 Common sale \xB7 ${s.price*t} silver</p>
 <div class="eyebrow">Stock \xB7 ${u}</div><p>${Li(Xt(i)[9+e])||"None yet"}</p>
 <div class="sale"><button id="sellTools" ${h?"":"disabled"}>Sell ${o}${h?" \xB7 "+h+" silver":""}</button></div>`,purchase:`<div role="status">${r||(!n||!c?g:l+" iron ore \xB7 "+a+" stamina \xB7 ~"+s.price*t+" silver")}</div><button id="makeTools" ${n&&c?"":"disabled"}>Make ${o} ${s.name} \xB7 ${fi(i,e?60:45)}</button>`,ore:l}}var Mt=i=>document.getElementById(i),Wd=["I","II","III","IV","V"],al=i=>Kn[i].map(()=>1),Es=(i,e=al(i))=>({type:i,parts:e,m:16});function jg(i,e,t,n,r,s,o,a,l,c){let d=!1,u=Mt("atelier"),h=document.querySelector("section"),p=document.querySelector("main"),g=!1,x=0,m=!1,f=0,y=0,v=0,_=0,R="",A=Ut.map((O,N)=>al(N).fill(0));function T(){u.hidden||(window.scrollTo(0,0),h.style.visibility="",u.hidden=!0,p.prepend(h),Mt("parts").hidden=!1,Mt("bench").classList.add("active"),document.body.classList.remove("designing"))}let E=(O,N=-1)=>'<img alt="" src="'+n(O,N)+'">';function M(O=!1,N=-1){g=N>=0,x=g?N:0,A=Ut.map((X,G)=>al(G).fill(0)),f=i.active?.type??0,y=0,m=O,v=_=0,R="",Al(i.shop),document.exitPointerLock?.(),Mt("shop").hidden=!0,p.hidden=!0,u.hidden=!1,document.body.classList.add("designing"),window.scrollTo(0,0),Mt("bench").classList.remove("active"),Mt("display").prepend(h),Mt("parts").hidden=!0,a(),b()}function b(){let O=i,N=O.shop,X=A[f],G=Vr(f,X.map(pe=>pe||1)),Q=Ke(N),se=N.items[v],q=m?se:{...Es(f,X),...O.signature},me=X.some((pe,ve)=>pe&&!N.parts[f][ve].includes(dr(pe))),ge=Bo(Q,G.d),ee=Object.values(xu(G.tier)).reduce((pe,ve)=>pe+ve,0),ne=N.pending.length?"Resume or scrap unfinished work in the journal":X.includes(0)?"Select "+Kn[f].filter((pe,ve)=>!X[ve]).join(", "):Mt("shop").dataset.station!=="3"?"Visit Forge to craft":zr(N)?O.signature?Q<G.d?"Requires Smithing "+G.d:me?"Learn this tier at Smelt":N.stamina<Wr?"Rest to recover stamina":N.stock[1]<1?"Need charcoal":N.stock[G.mat]<2?"Need 2 "+kt[G.mat]:"":"Choose a mark at the Forge":"Make nails and reach Smithing 5";if(Mt("aTop").innerHTML='<div><small>River Gate \xB7 Career</small><b id="forgeSkill">Smithing '+Q+"</b><strong>"+vn("silver")+O.silver+" silver</strong><span>"+vn("stamina")+N.stamina+" stamina \xB7 "+hr(N).slice(0,5)+'</span></div><div><button id="blueprint" class="'+(m?"":"lit")+'">Design</button><button id="stock" class="'+(m?"lit":"")+'">Stock \xB7 '+N.items.length+'</button><button id="leave">Exit \xD7</button></div>',Mt("families").innerHTML=Ut.map((pe,ve)=>'<button data-family="'+ve+'" class="'+(!g&&!m&&f===ve?"lit":"")+'">'+E(Es(ve))+"<span>"+pe+"</span></button>").join(""),Mt("families").innerHTML+='<button id="toolsFamily" class="'+(g?"lit":"")+'">'+Vd(1)+"<span>Tools</span></button>",g){let pe=Zg(N,x,1,Mt("shop").dataset.station==="3",R);h.style.visibility="hidden",Mt("drawing")?.remove(),Mt("display").insertAdjacentHTML("beforeend",pe.drawing),Mt("captionA").innerHTML="<small>Tools \xB7 Batch production</small><h2>"+(x?"Horseshoes":"Nails")+"</h2>",Mt("stores").innerHTML=kt.map((ve,D)=>'<div title="'+ve+'" class="'+(D!==2?"":N.stock[D]<pe.ore?"short":"used")+'">'+cr(D)+"<b>"+N.stock[D]+(D===2?" <em>\u2212"+pe.ore+"</em>":"")+"</b><span>"+ve+"</span></div>").join(""),Mt("catalog").innerHTML=pe.list,Mt("purchase").innerHTML=pe.purchase;return}Mt("captionA").innerHTML="<small>"+(m?se?"In stock \xB7 Tier "+Wd[se.tier-1]:"Stockroom":"Design \xB7 "+X.filter(Boolean).length+" / "+X.length+" parts")+"</small><h2>"+(m?se?.name||"Empty rack":Ut[f]+(X[0]?" \xB7 "+Pi(f,0,X[0]):""))+"</h2>",Mt("stores").innerHTML=kt.map((pe,ve)=>{let D=m?0:ve===1?1:ve===G.mat?2:0;return'<div title="'+pe+'" class="'+(D?N.stock[ve]<D?"short":"used":"")+'">'+cr(ve)+"<b>"+N.stock[ve]+(D?" <em>\u2212"+D+"</em>":"")+"</b><span>"+pe+"</span></div>"}).join("");let _e=q?.parts||al(q?.type||0),ue=m?se?.stats:G.stats,Me=Mt("catalog"),ke=Me.scrollTop,be=Kn[f];Me.innerHTML=m?'<div class="eyebrow">Workshop inventory <span>'+N.items.length+(N.items.length===1?" piece":" pieces")+"</span></div>"+(N.items.map((pe,ve)=>'<button class="stockRow '+(ve===v?"lit":"")+'" data-stock="'+ve+'">'+E(pe)+"<div>"+pe.name+"<span>Tier "+Wd[pe.tier-1]+(pe.id?" \xB7 \u2116 "+pe.id+(pe.parts?" \xB7 "+Gd(pe):""):" \xB7 Salvage")+"</span></div><b>"+(pe.value||5)+" silver</b></button>").join("")||"<p>Your rack is empty. Forge a piece to put it up for sale.</p>"):'<div class="eyebrow">Choose a part <span>'+be.length+' parts</span></div><div class="slotbar">'+be.map((pe,ve)=>'<button data-slot="'+ve+'" class="'+(y===ve?"lit":"")+'">'+pe+"<span>"+(Pi(f,ve,X[ve])||"Choose")+"</span></button>").join("")+'</div><div class="tierbar">'+["All",...Wd].map((pe,ve)=>'<button data-tier="'+ve+'" class="'+(_===ve?"lit":"")+'">'+pe+"</button>").join("")+'</div><div class="motifs">'+[1,6,2,7,3,8,4,9,5,10].filter(pe=>!_||dr(pe)===_).map(pe=>{let ve=al(f);ve[y]=pe;let D=N.parts[f][y].includes(dr(pe));return'<button class="'+(X[y]===pe?"lit":D?"":"unlearned")+'" data-pattern="'+pe+'" aria-label="'+Pi(f,y,pe)+" "+be[y]+(D?"":" locked")+'"><i>'+Wd[dr(pe)-1]+"</i>"+E(Es(f,ve),y)+"<span>"+Pi(f,y,pe)+"</span>"+(D?"":vn("lock"))+"</button>"}).join("")+"</div>",Me.innerHTML+=(m&&se?.parts?"<p>"+_e.map((pe,ve)=>Kn[se.type][ve]+" \u2014 "+Pi(se.type,ve,pe)).join(" \xB7 ")+"</p>":"")+(ue?'<div class="eyebrow">'+(m?"Appraisal":"Smithing "+Q+" / Difficulty "+G.d)+"<span>"+(m?se.quality:Q<G.d?"Locked":"Max \xB7 "+yn[ge]+" \xB7 "+Fr(f,G.tier,ge)+" silver")+'</span></div><div class="ratings">'+["Damage","Speed","Handling","Length","Weight","Balance"].map((pe,ve)=>"<div>"+pe+" <b>"+Number((+ue[ve]).toFixed(2))+'</b><div><div style="width:'+Math.min(100,100*ue[ve]/[65,75,70,150,4,70][ve])+'%"></div></div></div>').join("")+"</div>":""),m&&se&&Me.insertAdjacentHTML("beforeend",Yp(se.results?.grind)),Me.scrollTop=ke,Mt("purchase").innerHTML='<div role="status">'+(R||(m?se?"After sale \xB7 "+(O.silver+(se.value||5))+" silver":"Choose Design to begin":ne||"2 "+kt[G.mat]+" \xB7 1 charcoal \xB7 "+Wr+" stamina \xB7 ~"+Fr(f,G.tier,ge)+" silver"))+"</div>"+(m?se?'<div class="sale">'+(se.id&&[0,3].includes(se.type)?'<button id="commission">Commission</button>':"")+'<button id="sellA">Sell \xB7 '+(se.value||5)+" silver</button></div>":'<button id="newA">New design</button>':'<button id="makeA" '+(ne?"disabled":"")+">Forge "+Ut[f]+" \xB7 "+fi(N,ee)+"</button>"),h.style.visibility=m&&q?"visible":"hidden",Mt("drawing")?.remove(),m?t(q||Es(f)):Mt("display").insertAdjacentHTML("beforeend",'<div id="drawing">'+(X.some(Boolean)?vp(G.d)+E(Es(f,X),-2):'<div class="designPrompt">'+E(Es(f),-2)+"<span>Choose a "+be[y].toLowerCase()+" to begin</span></div>")+"</div>")}u.addEventListener("click",O=>{let N=O.target.closest("button");if(!N||N.disabled||d||Jn||N.closest("section"))return;let X=N.dataset,G=i.shop;if(R="",N.id==="leave"){r();return}if(N.id==="commission"){let Q=G.items[v];T(),s(Q);return}if(N.id==="toolsFamily"&&(g=!0,m=!1),X.good!=null&&(x=+X.good),N.id==="makeTools"&&!Jn&&!N.disabled){let Q=ol(G,x,1);if(!Q.make||Mt("shop").dataset.station!=="3")return;Ll(G,Q.qty+" "+Q.j.name,Q.seconds,o,()=>{let se=Ke(G);R=Yg(G,x,1),R&&hi(i,x?60:45),e();let q=se<5&&Ke(G)>=5||se<10&&Ke(G)>=10;(x!==0||!q||!R||!c("nails",R))&&b()});return}if(N.id==="sellTools"&&(R=$g(i,x,1),e(),o(740)),(N.id==="blueprint"||N.id==="newA")&&(m=!1),(["blueprint","newA","stock"].includes(N.id)||X.family!=null)&&(g=!1),N.id==="stock"&&(v=0,m=!0),X.family!=null&&(f=+X.family,_=y=0,m=!1),X.slot!=null&&(y=+X.slot,_=0),X.pattern!=null){A[f][y]=+X.pattern;let Q=A[f].indexOf(0);Q>=0&&(y=Q,_=0)}if(X.tier!=null&&(_=+X.tier),X.stock!=null&&(v=+X.stock),N.id==="makeA"){if(Mt("shop").dataset.station!=="3")return;let Q=l();zp(G,f,A[f],i.signature,1,e,i.active&&Q.type===f?Q:void 0)&&L();return}if(N.id==="sellA"&&G.items[v]){let Q=Gr(G,v);i.silver+=Q.value||5,R="Sold "+Q.name+" \xB7 +"+(Q.value||5)+" silver",v=Math.max(0,Math.min(v,G.items.length-1)),o(800),e()}X.pattern==null&&X.tier==null&&(Mt("catalog").scrollTop=0),m&&["makeA","stock"].includes(N.id)&&window.innerWidth<=800&&window.scrollTo(0,0),(X.family!=null||X.stock!=null||["stock","makeA","sellA","blueprint","newA"].includes(N.id))&&a(),b()}),document.addEventListener("keydown",O=>{!d&&!Jn&&!u.hidden&&O.key==="Escape"&&!document.querySelector("dialog").open&&r()});function S(){return!!i.shop.pending.length&&i.shop.stamina>=Hp(i.shop)}function k(){Jn||!S()||(M(),L())}function L(){let O=i.shop,N=O.pending[0],{id:X,stage:G}=N;d=!0,f=N.type,A[f]=[...N.parts];let Q=Ut[f]+" \xB7 "+hr(O).slice(0,5)+" \xB7 "+N.challenges[G].minutes+" min \xB7 "+N.challenges[G].stamina+" stamina";function se(){d=!1,v=y=_=0,m&&A.forEach(q=>q.fill(0)),a(),b(),window.scrollTo(0,0)}if(G==="hammer"){Bg(N,Q,q=>{if(!qo(i,X,G,Hd,q,e))return se();if(O.pending.length)return L();R="Materials spent",se()});return}if(G==="quench"){a(),Xg(h,Q,N.challenges.quench.ceiling,o,q=>(qo(i,X,G,qg,q,e),R=O.pending.length?"Ready to grind":"Materials spent",R),()=>O.pending.length?L():se()),t({...Es(f,N.parts),...N.stamp,wear:.65});return}Zp(O,Q,q=>{let me=O.xp;if(!Vp(i,X,q,e))return se();if(O.pending.length)return L();m=!0,R=Q+" \xB7 "+O.items[0].name+" \xB7 +"+(O.xp-me)+" XP",se()})}function F(){Gp(i.shop,i.shop.pending[0]?.id,e)}return{open:M,close:T,image:E,resume:k,scrap:F,canResume:S,running:()=>d,refresh(){!u.hidden&&!Mt("heat")&&b()}}}var Kg=`<svg aria-hidden="true" class="defs" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <symbol id="book" viewBox="0 0 24 24">
      <path
        d="M12 6.4C9 4.5 5.8 4.3 2 5v14c3.7-.9 7-.7 10 1 3-1.7 6.3-1.9 10-1V5c-3.8-.7-7-.5-10 1.4V20M5 9q2-.5 4 .5M5 12q2-.5 4 .5M15 9.5q2-.95 4-.5M15 12.5q2-.95 4-.5"
      />
    </symbol>
    <symbol id="muted" viewBox="0 0 24 24">
      <path d="M11.5 4 6 9H2v6h4l5.5 5zM16.5 9.5l5 5m0-5-5 5" />
    </symbol>
    <symbol id="sound" viewBox="0 0 24 24">
      <path d="M11.5 4 6 9H2v6h4l5.5 5zM15.5 8q4 4 0 8M18.5 5q7 7 0 14" />
    </symbol>
    <symbol id="mail" viewBox="0 0 24 24">
      <rect x="2" y="5" width="20" height="14" rx="2" />
      <path d="m3 6 9 7 9-7M3 18l6-6m12 6-6-6" />
    </symbol>
    <symbol id="add" viewBox="0 0 24 24"><path d="M4.5 12h15M12 4.5v15" /></symbol>
    <symbol id="subtract" viewBox="0 0 24 24"><path d="M4.5 12h15" /></symbol>
    <symbol id="focus" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="7.3" />
      <path d="M12 1v4M12 19v4M1 12h4M19 12h4" />
      <circle cx="12" cy="12" r="2.3" fill="currentColor" stroke="none" />
    </symbol>
    <symbol id="close" viewBox="0 0 24 24"><path d="m5 5 14 14M19 5 5 19" /></symbol>
    <symbol id="pause" viewBox="0 0 24 24"><path d="M8 5v14m8-14v14" stroke-width="4" /></symbol>
    <symbol id="play" viewBox="0 0 24 24"><path d="m7 4 12 8-12 8z" fill="currentColor" /></symbol>
    <symbol id="skip" viewBox="0 0 24 24">
      <path d="m4 5 11 7-11 7z" fill="currentColor" />
      <path d="M19 5v14" stroke-width="2.8" />
    </symbol>
    <symbol id="next" viewBox="0 0 24 24"><path d="m8.5 5 7 7-7 7" /></symbol>
    <symbol id="pin" viewBox="0 0 24 24">
      <path d="M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </symbol>
    <symbol id="corner" viewBox="0 0 66 66">
      <path
        d="M1 64V1H64M5 57V5H57M8 33Q8 8 33 8"
        fill="none"
        stroke="currentColor"
        stroke-width="1.2"
      />
      <path
        d="M8 8L20 13 13 20ZM10 28Q13 18 22 18 18 22 22 25 14 22 10 28M28 10Q18 13 18 22 22 18 25 22 22 14 28 10M5 37l3 5-3 6-3-6ZM37 5l5 3 6-3-6-3Z"
        fill="currentColor"
      />
    </symbol>
  </defs>
</svg>
<div id="game" aria-label="Makers Mark, interactive travel map">
  <div
    id="viewport"
    tabindex="0"
    autofocus
    aria-label="Map of the Twelve Kingdoms. Select a town to travel. Drag or use the arrow keys to pan, and plus or minus to zoom."
  >
    <div id="world">
      <img
        src="textures/kingdoms/england.webp"
        class="terrain"
        width="1586"
        height="992"
        alt=""
        draggable="false"
        fetchpriority="high"
      />
      <svg class="domains" viewBox="0 0 1586 992" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <clipPath id="shore">
            <path
              d="M420 0L450 18 440 35 472 24 484 53 451 90 449 117 478 108 505 132 477 141 450 112 372 131 349 116 320 144 261 205 207 234 191 265 255 234 272 244 301 233 277 262 305 301 277 338 214 352 175 381 126 369 64 412 26 416 39 434 84 425 62 443 102 435 131 454 95 464 83 500 98 500 30 550 95 529 139 501 160 513 194 492 202 468 242 498 198 511 230 539 188 587 242 567 250 590 296 586 324 600 327 618 375 628 414 594 447 595 462 547 508 513 482 542 461 585 419 610 386 668 347 690 272 665 234 670 211 717 183 711 173 745 116 747 100 788 55 811 49 857 0 913V992H79L115 958 174 942 219 918 243 951 277 935 303 870 380 837 471 862 497 900 540 848 600 866 634 845 689 853 723 831 754 834 775 812 811 815 857 854 879 886 910 843 999 819 1028 831 1092 845 1155 856 1171 820 1230 822 1254 789 1302 754 1366 742 1387 659 1358 642 1255 665 1189 655 1142 667 1172 631 1216 639 1186 615 1122 613 1108 639 1059 631 1114 624 1156 599 1252 618 1222 571 1269 565 1290 580 1336 554 1364 504 1393 474 1422 413 1423 371 1399 336 1362 298 1338 291 1297 259 1250 247 1198 242 1168 260 1151 300 1126 315 1094 305 1072 259 1102 242 1118 212 1105 168 1061 147 1110 163 1092 119 1065 78 1046 26 1070 13 1062 0Z M710 893L747 862 779 848 828 883 773 925 759 901Z M255 138L288 93 304 73 340 85 332 115 294 140Z"
            />
          </clipPath>
        </defs>
        <g id="realms" clip-path="url(#shore)"></g>
      </svg>
      <span class="beast leviathan" aria-hidden="true"></span>
      <span class="beast serpent" aria-hidden="true"></span>
      <svg class="geography" viewBox="0 0 1586 992" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <path id="northSea" d="M1128 213 Q1248 122 1395 152" />
          <path id="channel" d="M800 964 Q1010 956 1210 893" />
        </defs>
        <g class="seas">
          <text><textPath href="#northSea" startOffset="50%">North Sea</textPath></text>
          <text><textPath href="#channel" startOffset="50%">English Channel</textPath></text>
        </g>
        <g id="roads"></g>
        <g id="highlight"></g>
      </svg>
      <div id="towns"></div>
      <div id="traveler" role="img" aria-label="Your horse and wagon in Acworth">
        <div class="wagon"></div>
      </div>
    </div>
  </div>
  <div class="vignette"></div>
  <div class="page-border" aria-hidden="true"></div>
  <header class="mast">
    <div class="treasure shield"></div>
    <div class="wordmark">
      <h1>Makers Mark</h1>
      <div class="subtitle"><i></i>The Twelve Kingdoms<i></i></div>
    </div>
  </header>
  <div class="utilities" aria-label="Game controls">
    <button class="medal" id="openGifts" aria-label="Gifts and correspondence">
      <svg><use href="#mail" /></svg><span>Gifts</span>
    </button>
    <button class="medal" id="journalOpen" aria-label="Travel journal">
      <svg><use href="#book" /></svg>
    </button>
    <button class="medal" id="audio" aria-label="Play map music" aria-pressed="false">
      <svg><use href="#muted" /></svg>
    </button>
    <button class="medal" id="leaveMap" data-close aria-label="Back to workshop journal">
      <svg><use href="#close" /></svg>
    </button>
  </div>
  <div class="compass-wrap" aria-hidden="true">
    <div class="treasure compass"></div>
    <span>N</span><span>E</span><span>S</span><span>W</span>
  </div>
  <div class="map-tools" aria-label="Map controls">
    <button class="medal" id="out" aria-label="Zoom out">
      <svg><use href="#subtract" /></svg>
    </button>
    <button class="medal" id="center" aria-label="Find traveler">
      <svg><use href="#focus" /></svg>
    </button>
    <button class="medal" id="in" aria-label="Zoom in">
      <svg><use href="#add" /></svg>
    </button>
  </div>
  <section class="location-panel framed" aria-label="Your journey">
    <button id="atRest" aria-label="Choose a destination">
      <span class="treasure satchel"></span>
      <span class="location-text">
        <span class="eyebrow" id="restLabel">Current location</span>
        <span class="city" id="current">Acworth</span>
        <span class="flourish"></span>
        <span class="instruction" id="instruction">Select a town to travel</span>
      </span>
      <svg class="chevron"><use href="#next" /></svg>
    </button>
    <div id="onRoad" hidden>
      <div class="road-details">
        <div class="eyebrow" id="via"></div>
        <div class="city" id="target"></div>
        <div
          id="progress"
          role="progressbar"
          aria-label="Travel progress"
          aria-valuemin="0"
          aria-valuemax="100"
        >
          <i></i>
        </div>
        <div class="instruction" id="miles"></div>
      </div>
      <div class="journey-tools">
        <button class="medal" id="pauseJourney" aria-label="Pause">
          <svg><use href="#pause" /></svg>
        </button>
        <button class="medal" id="skipJourney" aria-label="Skip to arrival">
          <svg><use href="#skip" /></svg>
        </button>
      </div>
    </div>
  </section>
  <span id="announce" class="visually-hidden" role="status" aria-live="polite"></span>
</div>
<dialog id="journal" aria-labelledby="journalHeading" class="framed">
  <button class="medal" id="journalClose" aria-label="Close journal">
    <svg><use href="#close" /></svg>
  </button>
  <h2 id="journalHeading">Travel Journal</h2>
  <div class="flourish"></div>
  <nav aria-label="Travel journal pages">
    <button id="townIndex" aria-pressed="true">Kingdoms</button>
    <button id="logIndex" aria-pressed="false">Journeys</button>
  </nav>
  <div id="journalPage"></div>
  <div id="summary"></div>
</dialog>
`;var Jg=`:host {
  --cream: #fff0c6;
  --gold: #e6bd72;
  --frame: #ac7940;
  --metal: linear-gradient(
    145deg,
    #8a531e,
    #ffdf8d 16%,
    #ad7229 31%,
    #ffe7a4 45%,
    #976123 58%,
    #c49b4c 74%,
    #fff1aa 90%,
    #774115
  );
  --leather:
    url(textures/kingdoms/grain.svg),
    radial-gradient(ellipse at 40% 10%, #2a3631, #172521 52%, #101714);
  --corner: max(25px, 2.2vmin + 12px);
  --control: clamp(44px, 5.35vmin, 56px);
  font:
    16px/1.2 Fell,
    Georgia,
    serif;
  color: var(--cream);
  background: #153a3b;
}
* {
  box-sizing: border-box;
}
[hidden] {
  display: none !important;
}
h1,
h2 {
  margin: 0;
}
:host {
  display: block;
  position: absolute;
  inset: 0;
  overflow: hidden;
  overscroll-behavior: none;
}
button {
  padding: 0;
  cursor: pointer;
  appearance: none;
  border: none;
  background: none;
  color: inherit;
  font: inherit;
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
}
button:disabled {
  cursor: default;
}
button:focus-visible {
  outline: 2px solid #fff3ae;
  outline-offset: 3px;
}
button svg {
  display: block;
  width: 1.5em;
  height: 1.5em;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linejoin: round;
  stroke-linecap: round;
}
.defs,
.visually-hidden {
  width: 0;
  height: 0;
  overflow: hidden;
  position: absolute;
}
#game,
#viewport,
.vignette,
.terrain,
.geography {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
}
#game {
  isolation: isolate;
  user-select: none;
  -webkit-user-select: none;
}
#viewport {
  touch-action: none;
  cursor: grab;
  outline: none;
}
#viewport.dragging,
#viewport.dragging * {
  cursor: grabbing !important;
}
#world {
  position: absolute;
  left: 0;
  top: 0;
  transform-origin: 0 0;
  will-change: transform;
}
.terrain,
.geography {
  pointer-events: none;
}
.terrain {
  filter: saturate(0.9) brightness(1.015);
}
.seas,
.region {
  font-size: 37px;
  letter-spacing: 4px;
  font-style: italic;
  text-anchor: middle;
  fill: #f6e3b4;
  stroke: #134548;
  stroke-width: 3.5px;
  paint-order: stroke fill;
  filter: drop-shadow(0 2px 2px #02373b);
}
.region {
  font:
    700 31px Cinzel,
    serif;
  text-transform: uppercase;
  letter-spacing: 10px;
  fill: #432813;
  stroke: #ffdf9f;
  stroke-width: 3px;
  filter: drop-shadow(0 0 5px #fff1a2);
}
#roads,
#highlight {
  stroke-linecap: round;
  stroke-linejoin: round;
  fill: none;
}
.dirt {
  stroke: #f9d28c;
  stroke-width: 8;
  opacity: 0.8;
}
.track {
  stroke: #63341c;
  stroke-width: 3.8;
  stroke-dasharray: 5.5 8.5;
}
#highlight {
  filter: drop-shadow(0 0 4px #ffea64);
}
#highlight .dirt {
  stroke: #fff09e;
  stroke-width: 10;
  opacity: 1;
}
#highlight .track {
  stroke: #af2719;
  stroke-width: 5.2;
  stroke-dasharray: 6 8;
}
#highlight.tracing .track {
  animation: trail 1s linear infinite;
}
@keyframes trail {
  to {
    stroke-dashoffset: -28;
  }
}
/* Locations share one illustrated atlas. Each label and town is a single control. */
.town {
  position: absolute;
  width: var(--tw);
  height: var(--th);
  transform: translate(-50%, -100%);
  overflow: visible;
  outline: none;
  cursor: pointer;
  transition: filter 0.22s;
}
.town-inner {
  position: absolute;
  inset: 0;
  transition: transform 0.22s;
  transform-origin: 50% 90%;
}
.town-inner:before {
  content: '';
  position: absolute;
  inset: 81% -7% -16%;
  border-radius: 50%;
  background: radial-gradient(ellipse, #3d2915c9 10%, #613d259e 36%, transparent 69%);
  filter: blur(0.9em);
}
.sprite {
  background-image: url(textures/kingdoms/towns.webp);
  background-size: 400% 300%;
  background-position: var(--pos);
  display: block;
}
.town .sprite {
  position: absolute;
  inset: 0;
  transform: translateY(7%);
  filter: drop-shadow(0 2em 1.1em #3c211a88);
}
.ribbon {
  position: absolute;
  display: grid;
  place-items: center;
  top: 91%;
  left: 50%;
  transform: translateX(-50%);
  width: max-content;
  padding: 0 22em;
  white-space: nowrap;
  height: 43em;
  min-width: 110em;
  filter: drop-shadow(0 2.4em 1.4em #421f1280);
}
.ribbon svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  stroke: none;
  overflow: visible;
}
.ribbon b {
  position: relative;
  padding-top: 0.09em;
  font:
    400 max(23em, var(--minLabel)) / 0.95 Fell,
    Georgia,
    serif;
  color: #301809;
  -webkit-text-stroke: 0.025em currentColor;
  text-shadow: 0 1px 0.03em #fff5cb;
}
.town.here .ribbon b {
  color: #fff2c9;
  text-shadow: 0 0.05em 0.06em #490c05;
}
.town.here .ribbon {
  min-width: 143em;
}
.town.here {
  filter: drop-shadow(0 0 8em #ffe561);
}
.town.here .ribbon b {
  font-size: max(24em, var(--minLabel));
}
.town.here,
.town.over {
  z-index: 2;
}
.town.over .town-inner {
  transform: translateY(-4em) scale(1.07);
}
.town.over,
.town:focus-visible {
  filter: drop-shadow(0 0 5em #fff9cf) drop-shadow(0 0 9em #ffb01d);
}
.town:focus-visible .ribbon {
  outline: 3px solid #fff9cf;
  border-radius: 9em;
}
#world.moving .town {
  cursor: default;
}
.domains,
.beast {
  position: absolute;
  pointer-events: none;
}
.domains {
  top: calc(0px - var(--topInset));
  left: 0;
  width: 100%;
  height: calc(100% + var(--topInset));
}
#realms path {
  fill-opacity: 0.45;
  stroke: var(--ink);
  stroke-width: 4;
  stroke-linejoin: round;
  stroke-opacity: 0.48;
}
#realms polyline {
  fill: none;
  stroke: #51321ddd;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-dasharray: 6 4;
}
.beast,
.wagon {
  background-image: url(textures/kingdoms/voyage.webp);
  background-size: 300% 100%;
}
.beast {
  aspect-ratio: 1;
  transform: translate(-50%, -50%);
  filter: drop-shadow(0 3em 1em #0c2a24a8) saturate(0.84);
}
.serpent {
  width: 11.3%;
  left: 92.7%;
  top: 56.5%;
  background-position: center;
}
.leviathan {
  width: 8.2%;
  left: 6.3%;
  top: 63%;
  background-position: right;
}
#traveler {
  position: absolute;
  width: 134em;
  height: 88em;
  z-index: 4;
  pointer-events: none;
  transform: translate(-50%, -100%);
}
#traveler:before {
  content: '';
  position: absolute;
  inset: -15% -10% -14%;
  background: radial-gradient(ellipse, #ffec99 10%, #ffe4a3ae 43%, transparent 71%);
}
#traveler:after {
  content: '';
  position: absolute;
  bottom: -7%;
  left: 2%;
  width: 96%;
  height: 16%;
  background: radial-gradient(ellipse, #3d1f0cca, transparent 71%);
}
.wagon {
  width: 100%;
  aspect-ratio: 1;
  position: absolute;
  bottom: -30%;
  background-position: left;
  z-index: 1;
  filter: drop-shadow(0 2em 1em #311500cc) drop-shadow(0 0 2em #fff1bb) drop-shadow(0 0 6em #ffe595);
}
.west .wagon {
  scale: -1 1;
}
.moving .wagon {
  animation: trot 0.45s ease-in-out infinite;
}
@keyframes trot {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-2em);
  }
}
@media (max-width: 550px) {
  .town .ribbon b,
  .town.here .ribbon b {
    font-size: clamp(13px, 22em, 17px);
  }
  .town .ribbon {
    padding-inline: 20em;
  }
  .city,
  #current {
    font-size: 22px;
  }
}
/* Edges of the sheet and game interface */
.vignette {
  pointer-events: none;
  background:
    radial-gradient(ellipse at 50% 50%, transparent 47%, #25120420 85%, #130c056e),
    radial-gradient(ellipse 451px 174px at 115px 45px, #0d241ff5, #101c16af 43%, transparent 80%);
  box-shadow: inset 0 0 27px 2px #1b130995;
}
.page-border {
  position: absolute;
  inset: 10px;
  pointer-events: none;
  box-shadow:
    0 0 0 1px #59391881,
    0 0 4px #3c250ddd,
    inset 0 0 0 1px #40200669;
  border: 1px solid #e1bb6fcf;
}
.page-border:before {
  content: '';
  position: absolute;
  inset: 3px;
  border: 1px solid #ffdc8977;
}
.ornament {
  position: absolute;
  top: 0;
  left: 0;
  pointer-events: none;
  width: 63px;
  height: 63px;
  color: #e9c377;
  filter: drop-shadow(1px 1px 1px #331607);
}
.ornament:nth-of-type(2) {
  left: auto;
  right: 0;
  transform: scaleX(-1);
}
.ornament:nth-of-type(3) {
  top: auto;
  bottom: 0;
  transform: scaleY(-1);
}
.ornament:nth-of-type(4) {
  top: auto;
  bottom: 0;
  left: auto;
  right: 0;
  transform: scale(-1);
}
.treasure {
  display: block;
  flex: none;
  width: 1em;
  height: 1em;
  background-image: url(textures/kingdoms/treasures.webp);
  background-size: 300% 100%;
  filter: drop-shadow(1px 4px 3px #180f0cc2);
}
.mast {
  display: flex;
  align-items: center;
  gap: 0.1em;
  position: absolute;
  top: calc(var(--corner) - 3px);
  left: calc(var(--corner) - 5px);
  font-size: clamp(78px, 10.2vmin, 110px);
  pointer-events: none;
}
.wordmark {
  position: relative;
  text-align: center;
  filter: drop-shadow(0 2px 1px #200d03) drop-shadow(0 0 7px #170e08f0);
}
h1 {
  font:
    400 0.59em/.98 Pirata,
    Georgia,
    serif;
  letter-spacing: 0.013em;
  background: linear-gradient(#fff6cb 23%, #ffe4a4 58%, #e8bb64 94%);
  background-clip: text;
  -webkit-background-clip: text;
  color: transparent;
}
.subtitle,
.eyebrow {
  font-family: Cinzel, Georgia, serif;
  letter-spacing: 0.14em;
  font-weight: 700;
  color: #eecd87;
  text-transform: uppercase;
}
.subtitle {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.64em;
  margin-top: 0.52em;
  font-size: 0.136em;
  letter-spacing: 0.13em;
  color: #ffe4a1;
}
.subtitle i {
  background: linear-gradient(to right, transparent, #d4a453 80%);
  height: 1px;
  flex: 1;
  position: relative;
}
.subtitle i:after,
.flourish:after {
  content: '';
  width: 5px;
  height: 5px;
  position: absolute;
  right: 0;
  top: 50%;
  transform: translate(0, -50%) rotate(45deg);
  background: #edc679;
}
.subtitle i:last-child {
  transform: scaleX(-1);
}
.utilities,
.map-tools {
  position: absolute;
  right: var(--corner);
  display: flex;
  gap: clamp(9px, 1.4vmin, 15px);
}
.utilities {
  top: var(--corner);
}
.map-tools {
  bottom: var(--corner);
}
.medal {
  position: relative;
  display: grid;
  place-items: center;
  background: var(--metal);
  width: var(--control);
  height: var(--control);
  font-size: calc(var(--control) * 0.35);
  border-radius: 50%;
  color: #ffe4a3;
  box-shadow:
    0 0 0 1.5px #402709,
    0 2px 1px 2px #1811098f,
    0 4px 9px #2312069e,
    inset 0 0 0 1px #f5dc8c;
  transition:
    filter 0.15s,
    transform 0.15s;
}
.medal:before {
  content: '';
  position: absolute;
  inset: 3px;
  border-radius: 50%;
  background: var(--leather);
  background-blend-mode: soft-light, normal;
  border: 1.5px solid #2d1909;
  box-shadow:
    0 0 0 1px #794818,
    inset 0 0 0 1px #b09350,
    inset 0 2px 7px #040e0d;
}
.medal svg {
  position: relative;
  filter: drop-shadow(0 1px 1px #0e110d);
}
.medal:active {
  transform: translateY(2px);
}
.medal:disabled svg {
  opacity: 0.45;
}
@media (hover: hover) {
  .medal:enabled:hover {
    filter: brightness(1.22);
  }
  .medal:enabled:hover:after,
  .medal:focus-visible:after {
    pointer-events: none;
    content: attr(aria-label);
    position: absolute;
    top: calc(100% + 10px);
    right: -3px;
    width: max-content;
    border-radius: 3px;
    background: #151e1bf5;
    color: #ffebbc;
    padding: 7px 12px;
    box-shadow:
      0 0 0 1px #cfac65,
      0 3px 10px #2417097d;
    font-size: 16px;
    animation: appear 0.15s both 0.35s;
  }
  .map-tools .medal:hover:after,
  .journey-tools .medal:hover:after {
    top: auto;
    bottom: calc(100% + 10px);
  }
}
@keyframes appear {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
.compass-wrap {
  position: absolute;
  bottom: calc(var(--corner) + var(--control) + 42px);
  right: calc(var(--corner) + var(--control) * 1.7 + 12px);
  transform: translateX(50%);
  font-size: clamp(106px, 14vmin, 175px);
  pointer-events: none;
}
.compass {
  background-position: center;
}
.compass-wrap span {
  position: absolute;
  font:
    700 0.15em/1 Cinzel,
    Georgia,
    serif;
  transform: translate(-50%, -50%);
  color: #fff0bf;
  text-shadow:
    0 1px 2px #180c02,
    0 1px 4px #201602,
    0 0 7px #0a2422;
}
.compass-wrap span:nth-child(2) {
  left: 50%;
  top: -7%;
}
.compass-wrap span:nth-child(3) {
  left: 100%;
  top: 49%;
}
.compass-wrap span:nth-child(4) {
  left: 50%;
  top: 102%;
}
.compass-wrap span:nth-child(5) {
  left: 0;
  top: 49%;
}
.framed {
  background: var(--leather);
  background-blend-mode: soft-light, normal;
  box-shadow:
    0 0 0 1px #e4bc70,
    0 0 0 3px #4c2e12,
    0 0 0 4px #c09955,
    0 6px 17px 3px #170d05a8,
    inset 0 0 28px #100f07ab;
  border-radius: 4px;
  border: 1px solid #503217;
  color: var(--cream);
}
.framed:before {
  content: '';
  position: absolute;
  inset: 4px;
  pointer-events: none;
  border: 1px solid #ab894eab;
  border-radius: 2px;
}
.framed .ornament {
  width: 38px;
  height: 38px;
}
.location-panel {
  position: absolute;
  left: var(--corner);
  bottom: var(--corner);
  font-size: clamp(14px, 1.8vmin, 18px);
}
#atRest,
#onRoad {
  display: flex;
  align-items: center;
  position: relative;
  text-align: left;
  padding: 1.23em 1.16em 1.23em 0.98em;
  gap: 0.8em;
  min-height: 7.4em;
}
.satchel {
  background-position: right;
  width: 5.1em;
  height: 5.1em;
  transition: transform 0.25s;
}
.eyebrow {
  font-size: 0.704em;
  line-height: 1.4;
  display: block;
  white-space: nowrap;
}
.city {
  font:
    400 2.1em/1.18 Fell,
    Georgia,
    serif;
  display: block;
  letter-spacing: 0.012em;
  text-shadow: 0 2px 2px #0009;
  padding-top: 0.07em;
}
.instruction {
  font:
    italic 1.06em/1.2 Fell,
    Georgia,
    serif;
  color: #f7e5be;
  display: block;
  white-space: nowrap;
}
.flourish {
  position: relative;
  display: block;
  height: 1px;
  background: linear-gradient(to right, #85612b00, #c89a53 32%, #c89a53 68%, #85612b00);
  margin: 0.18em 0 0.51em;
}
.flourish:after {
  left: 50%;
  right: auto;
  transform: translate(-50%, -50%) rotate(45deg);
  outline: 2px solid #1a231b;
}
.chevron {
  width: 1em;
  height: 1.25em;
  color: #d9b467;
  transition: transform 0.25s;
}
#atRest:hover .chevron {
  transform: translateX(2px);
}
#atRest:hover .satchel {
  transform: rotate(-4deg) scale(1.04);
}
#onRoad {
  padding: 1.2em 1.45em;
  gap: 1.3em;
}
.road-details {
  min-width: 10.7em;
}
#progress {
  height: 6px;
  overflow: hidden;
  background: #12100a;
  border: 1px solid #9b763a;
  border-radius: 99px;
  margin: 0.23em 0 0.52em;
}
#progress i {
  display: block;
  width: 100%;
  height: 100%;
  transform: scaleX(0);
  transform-origin: left;
  background: linear-gradient(#ffe996, #bf831f);
}
.journey-tools {
  display: flex;
  gap: 0.65em;
  --control: 2.55em;
  font-size: 16px;
}
.journey-tools .medal {
  font-size: 14px;
  width: 2.9em;
  height: 2.9em;
}
/* Travel journal */
dialog {
  position: fixed;
  inset: 0;
  margin: auto;
  padding: 1.55em 1.4em 1.1em;
  width: min(456px, 91vw);
  max-height: 90dvh;
  overflow: visible;
  font-size: 17px;
}
dialog[open] {
  display: flex;
  flex-direction: column;
  animation: appear 0.18s;
}
dialog::backdrop {
  background: #13160ec2;
  backdrop-filter: blur(4px);
}
#journalClose {
  position: absolute;
  right: 16px;
  top: 16px;
  --control: 34px;
}
h2 {
  text-align: center;
  font:
    400 2.2em/1.2 Pirata,
    Fell,
    serif;
  color: #ffe3a4;
}
dialog .flourish {
  margin: 0.6em 1em;
}
dialog nav {
  display: flex;
  justify-content: space-around;
}
dialog nav button {
  flex: 1;
  padding: 0.83em 0;
  font:
    700 0.75em Cinzel,
    serif;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: #cbbd9e;
  border-bottom: 1px solid #d3b36c60;
}
dialog nav button[aria-pressed='true'] {
  color: #ffde8a;
  border-color: #ffde8a;
  background: linear-gradient(transparent, #cb9b4c1a);
}
#journalPage {
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: #98763e #1c261e;
  max-height: 55dvh;
  overscroll-behavior: contain;
}
.journal-row {
  display: flex;
  width: 100%;
  text-align: left;
  padding: 0.48em 0.65em;
  align-items: center;
  gap: 0.8em;
  border-bottom: 1px solid #d3b36c36;
}
.journal-row:enabled:hover,
.journal-row:focus-visible {
  background: #c392432e;
}
.journal-row:focus-visible {
  outline-offset: -2px;
}
.journal-row .sprite {
  width: 2.95em;
  height: 2.6em;
}
.journal-row .name {
  flex: 1;
  font-size: 1.16em;
}
.journal-row small {
  font-style: italic;
  color: #e6c17e;
  font-size: 0.93em;
}
.journal-row svg {
  color: var(--gold);
  width: 1em;
}
.log {
  padding: 0.95em 0.2em;
}
.log .name {
  font-size: 1.07em;
}
#summary {
  text-align: center;
  font:
    italic 1em Fell,
    serif;
  color: #e6ca8f;
  padding-top: 0.84em;
}
.empty {
  text-align: center;
  padding: 2em 1em;
  font-style: italic;
  line-height: 1.5;
}
@media (max-width: 960px), (max-height: 660px) {
  :host {
    --corner: 23px;
    --control: 40px;
  }
  .page-border {
    inset: 6px;
  }
  .mast {
    font-size: 68px;
  }
  .location-panel {
    font-size: 13.5px;
  }
  .compass-wrap {
    font-size: 86px;
    bottom: calc(var(--corner) + var(--control) + 26px);
  }
  .map-tools,
  .utilities {
    gap: 8px;
  }
  .vignette {
    background: radial-gradient(
      ellipse 335px 133px at 70px 25px,
      #0e241ef5,
      #101c16ad 43%,
      transparent 80%
    );
  }
}
@media (max-width: 700px), (max-height: 520px) {
  :host {
    --corner: 18px;
    --control: 38px;
  }
  .ornament {
    width: 38px;
    height: 38px;
  }
  .mast {
    font-size: 55px;
    gap: 0;
  }
  .mast h1 {
    font-size: 0.64em;
  }
  .subtitle {
    font-size: 0.15em;
  }
  .location-panel {
    font-size: 12.6px;
  }
  .compass-wrap {
    display: none;
  }
  .journey-tools .medal {
    font-size: 13px;
  }
  .utilities {
    gap: 6px;
  }
  #atRest,
  #onRoad {
    min-height: 0;
    gap: 8px;
    padding: 11px 14px;
  }
  .satchel {
    width: 4.7em;
    height: 4.7em;
  }
  .eyebrow {
    font-size: 10px;
  }
  .city {
    font-size: 25px;
  }
  .instruction {
    font-size: 15px;
  }
  #onRoad {
    gap: 12px;
  }
  .road-details {
    min-width: 125px;
  }
  .chevron {
    width: 12px;
  }
  dialog {
    font-size: 16px;
  }
  #journalClose {
    right: 11px;
    top: 12px;
  }
}
@media (max-width: 560px) and (orientation: portrait) {
  .map-tools {
    flex-direction: column-reverse;
    gap: 9px;
  }
  #atRest,
  #onRoad {
    padding: 15px;
  }
  .location-panel {
    left: 20px;
    bottom: 21px;
  }
  .map-tools {
    bottom: 22px;
  }
  .utilities {
    top: 23px;
  }
  .journey-tools .medal {
    font-size: 13px;
  }
  #current {
    font-size: 27px;
  }
  .vignette {
    background: linear-gradient(#10150ebd, transparent 15%, transparent 82%, #0d170e99);
    box-shadow: inset 0 0 20px #1a0f0a95;
  }
  .mast {
    font-size: clamp(45px, 13vw, 61px);
  }
  .mast h1 {
    font-size: 0.7em;
  }
  .mast .subtitle {
    font-size: 0.158em;
  }
}
@media (max-width: 375px) {
  :host {
    --control: 35px;
  }
  .mast {
    font-size: 44px;
  }
  .utilities {
    gap: 5px;
    top: 20px;
  }
  .location-panel {
    left: 17px;
  }
  .satchel {
    width: 3.45em;
    height: 3.45em;
  }
  #atRest,
  #onRoad {
    padding: 13px 11px;
  }
  #onRoad {
    gap: 6px;
  }
  .journey-tools {
    gap: 6px;
  }
  .journey-tools .medal {
    font-size: 12px;
  }
  .instruction {
    font-size: 14px;
  }
  .eyebrow {
    font-size: 9px;
  }
}
@media (max-height: 480px) {
  #atRest,
  #onRoad {
    padding: 9px 12px;
  }
  .city {
    font-size: 22px;
  }
  .satchel {
    height: 3.9em;
    width: 3.9em;
  }
  .eyebrow {
    font-size: 9px;
  }
  .instruction {
    font-size: 13px;
  }
  .mast {
    font-size: 48px;
  }
  dialog {
    padding: 10px 18px;
  }
  dialog h2 {
    font-size: 1.7em;
  }
  dialog .flourish {
    display: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  *,
  *:before,
  *:after {
    transition: none !important;
    animation: none !important;
  }
}
.terrain {
  top: calc(0px - var(--topInset));
  height: calc(100% + var(--topInset));
}
.location-text {
  min-width: 9.85em;
}
@media (min-width: 961px) and (max-width: 1280px) {
  .mast {
    font-size: clamp(66px, 6.55vw, 80px);
  }
  .compass-wrap {
    font-size: min(11vmin, 118px);
    right: calc(var(--corner) + 7vw);
  }
}
@media (min-width: 701px) and (max-width: 960px) {
  .mast {
    font-size: clamp(57px, 7vw, 67px);
  }
  .map-tools {
    right: 20px;
  }
}
@media (max-width: 700px) {
  .location-text {
    min-width: 10.8em;
  }
}
@media (max-width: 375px) {
  .location-text {
    min-width: 10em;
  }
}
#viewport {
  overflow: clip;
}
@media (max-width: 960px) and (orientation: landscape) {
  .compass-wrap {
    display: none;
  }
  .mast {
    font-size: clamp(48px, 6.5vw, 62px);
  }
  .location-panel {
    font-size: 12.5px;
  }
  #atRest,
  #onRoad {
    padding: 12px;
    gap: 10px;
    min-height: 0;
  }
  .satchel {
    width: 4.3em;
    height: 4.3em;
  }
  .instruction {
    font-size: 14px;
  }
}
@media (max-aspect-ratio: 9/10) {
  .region {
    display: none;
  }
}
@media (max-width: 560px) and (orientation: portrait) {
  .seas text:last-child {
    display: none;
  }
}
@media (max-width: 350px) and (orientation: portrait) {
  .mast {
    font-size: 39px;
  }
  :host {
    --control: 33px;
  }
  .mast h1 {
    letter-spacing: normal;
  }
}
@media (max-height: 680px) and (orientation: portrait) {
  #atRest,
  #onRoad {
    padding: 9px 13px;
  }
  .satchel {
    width: 4em;
    height: 4em;
  }
  .location-panel .flourish {
    display: none;
  }
  .city,
  #current {
    font-size: 22px;
  }
  .location-panel {
    bottom: 14px;
  }
  .map-tools {
    bottom: 16px;
  }
}
@media (max-height: 720px) and (orientation: landscape) {
  #atRest,
  #onRoad {
    min-height: 0;
    padding: 10px 14px;
  }
  .location-panel {
    font-size: 12px;
    bottom: 19px;
  }
  .location-panel .instruction {
    font-size: 14px;
  }
  .location-panel .eyebrow {
    font-size: 10px;
  }
}
@media (max-height: 590px) and (orientation: landscape) {
  .location-panel .flourish,
  .satchel {
    display: none;
  }
  .location-panel .city {
    font-size: 19px;
  }
  .location-panel .instruction {
    font-size: 13px;
  }
  #atRest,
  #onRoad {
    padding: 9px 14px;
  }
}
#realms path[data-realm='Bastards Haven'] {
  fill-opacity: 0.56;
  stroke: #812122;
  stroke-width: 5;
}
.town .rebel-flag {
  position: absolute;
  left: 54%;
  top: -8%;
  width: 43%;
  height: auto;
  filter: drop-shadow(1px 1px 1px #25070799);
}
.town.rebel:not(.here) .ribbon svg {
  filter: brightness(0.28) saturate(0.5);
}
.town.rebel:not(.here) .ribbon b {
  color: #ffe7bb;
  text-shadow: 0 1px 2px #000;
}
.journal-row .rebel-note {
  display: block;
  color: #efa68e;
  font-size: 0.76em;
}

#openGifts {
  border-radius: 40px;
  width: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5em;
  padding: 0 1.05em;
}
#openGifts::before {
  border-radius: 40px;
}
#openGifts span {
  position: relative;
  font:
    600 0.94em Cinzel,
    serif;
}
.post-office {
  position: absolute;
  transform: translate(-50%, -50%);
  width: 34em;
  height: 34em;
  min-width: 25px;
  min-height: 25px;
  display: grid;
  place-items: center;
  border: 1px solid #432609;
  outline: 1px solid #ffdb86;
  outline-offset: -2px;
  background: radial-gradient(#723925, #401b13);
  box-shadow: 0 2px 5px #291303ad;
  border-radius: 50%;
  color: #ffedb2;
  z-index: 3;
}
.post-office svg {
  width: 56%;
  height: 56%;
}
.post-office:focus-visible,
.post-office:hover {
  background: #a52d17;
  box-shadow: 0 0 8px 3px #ffe589;
}
.post-office.pending:after {
  content: '';
  position: absolute;
  top: -2px;
  right: -2px;
  width: 28%;
  height: 28%;
  border-radius: 50%;
  background: #fcce58;
  border: 1px solid #652b17;
}
@media (max-width: 740px) {
  #openGifts {
    width: var(--control);
    padding: 0;
  }
  #openGifts span {
    display: none;
  }
  #audio {
    position: absolute;
    right: 0;
    top: calc(var(--control) + 8px);
  }
  .post-office {
    min-width: 23px;
    min-height: 23px;
  }
}
@media (max-width: 560px) {
  #current,
  #target {
    font-size: clamp(18px, 5.6vw, 25px);
  }
  #onRoad {
    max-width: calc(100vw - 96px);
  }
  .road-details {
    min-width: 0;
    flex: 1;
  }
  .journey-tools {
    flex-shrink: 0;
  }
  .eyebrow {
    white-space: normal;
  }
  .journal-row {
    padding-inline: 0.25em;
    gap: 0.48em;
  }
  .journal-row .name {
    font-size: 1.05em;
  }
}
`;var Xn={Stanburh:[274,423,124,108,11],Oakhaven:[275,734,112,97,8],Eorlstan:[872,133,136,116,1],"Bastards Haven":[518,164,119,101,3],"Ashwold Keep":[759,310,128,106,2],Thorncastel:[1255,381,122,104,5],Dunstanmere:[1025,362,111,94,10],Thornburh:[719,528,118,101,4],Brackenford:[447,603,129,108,6],Acworth:[988,650,159,132,0],Hrafnaburh:[1233,740,116,100,7],Wulfhamstead:[701,754,124,107,9]},xf=[["Bastards Haven","Stanburh",88,"C449 182 435 235 414 254 S353 267 357 314 S293 367 274 423"],["Stanburh","Brackenford",84,"C312 459 397 413 415 451 S442 470 464 509 Q483 534 447 603"],["Brackenford","Oakhaven",75,"C436 650 406 685 373 709 S313 693 275 734"],["Oakhaven","Wulfhamstead",128,"C298 795 393 795 421 768 S497 741 527 758 S605 797 641 774 Q679 755 701 754"],["Bastards Haven","Eorlstan",100,"C568 160 570 109 627 115 S686 136 714 118 S786 93 810 114 Q842 136 872 133"],["Eorlstan","Ashwold Keep",88,"C853 206 807 195 814 232 S773 274 759 310"],["Bastards Haven","Ashwold Keep",94,"C570 162 586 227 633 222 S671 270 714 281 Q744 291 759 310"],["Bastards Haven","Brackenford",159,"C541 248 511 272 536 318 S555 382 521 413 S499 471 477 497 S455 546 447 603"],["Ashwold Keep","Thornburh",98,"C774 372 709 372 726 422 S694 470 719 528"],["Ashwold Keep","Dunstanmere",89,"C838 328 846 290 885 309 S917 353 956 348 S994 366 1025 362"],["Dunstanmere","Thorncastel",64,"C1073 382 1091 426 1133 407 S1189 393 1255 381"],["Dunstanmere","Acworth",58,"C1020 432 938 394 931 454 S879 524 907 560 S946 607 988 650"],["Thorncastel","Acworth",114,"C1254 435 1200 439 1195 479 S1119 504 1104 553 S1041 620 988 650"],["Brackenford","Thornburh",73,"C495 586 513 529 565 548 S650 499 719 528"],["Thornburh","Acworth",60,"C752 571 766 551 803 558 S838 620 882 624 S936 659 988 650"],["Thornburh","Wulfhamstead",64,"C718 577 661 602 684 651 S677 707 701 754"],["Brackenford","Wulfhamstead",78,"C470 667 537 641 547 681 S593 688 621 720 S666 742 701 754"],["Wulfhamstead","Acworth",68,"C736 747 793 772 820 727 S896 734 930 681 Q957 663 988 650"],["Acworth","Hrafnaburh",61,"C1055 650 1048 703 1102 697 S1154 755 1233 740"]],Io="Bastards Haven",Pr=Object.keys(Xn),gf=new Map(Pr.map(i=>[i,[]]));xf.forEach(([i,e,t],n)=>{gf.get(i).push({to:e,miles:t,index:n,reverse:!1}),gf.get(e).push({to:i,miles:t,index:n,reverse:!0})});function Qg(i,e){let t=new Set(Pr),n=new Map;for(n.set(i,{miles:0,legs:[]});t.size;){let r,s=1/0;for(let a of t){let l=n.get(a)?.miles??1/0;l<s&&(r=a,s=l)}if(!r)break;let o=n.get(r);if(r===e)return o;t.delete(r);for(let a of gf.get(r)){let l=o.miles+a.miles;l<(n.get(a.to)?.miles??1/0)&&n.set(a.to,{miles:l,legs:[...o.legs,a]})}}throw new Error("Unreachable kingdom: "+e)}var vf={"Bastards Haven":["#531f38","a b e f h g"],Eorlstan:["#4b92d5","b c r d e"],Stanburh:["#9473ca","g h k l m n"],"Ashwold Keep":["#f8ad21","e d i j k h f"],Dunstanmere:["#aa68bc","d r s t u j i"],Thorncastel:["#26ad76","r A B J C s"],Brackenford:["#20a09c","l k j o p q v m"],Thornburh:["#76b849","j u w x p o"],Acworth:["#e2464d","u t s C D E F x w"],Oakhaven:["#e8803c","n m v q G H"],Wulfhamstead:["#daa128","q p x F I G"],Hrafnaburh:["#6465c9","E D C J K I F"]},ex={a:[0,-20],b:[698,-20],c:[1170,-20],d:[931,209],e:[689,203],f:[636,263],g:[-10,226],h:[538,294],i:[888,280],j:[822,423],k:[572,399],l:[445,434],m:[409,628],n:[-10,613],o:[576,501],p:[605,634],q:[496,703],r:[1125,174],s:[1134,493],t:[1027,458],u:[892,480],v:[441,677],w:[828,554],x:[797,641],A:[1596,160],B:[1596,549],C:[1171,620],D:[1150,643],E:[1101,670],F:[889,721],G:[464,1012],H:[-10,1012],I:[1002,1012],J:[1596,601],K:[1596,1012]};function tx(i){let e="http://www.w3.org/2000/svg",t=new Map;function n(r,s){if(r>s)return n(s,r).slice().reverse();let o=r+s;if(!t.has(o)){let l=function([c,d],[u,h]){if(Math.hypot(u-c,h-d)<10)return[[c,d],[u,h]];a=a*16807%2147483647;let p=(a/2147483647-.5)*.28,g=[(c+u)/2+(h-d)*p,(d+h)/2-(u-c)*p];return[...l([c,d],g).slice(0,-1),...l(g,[u,h])]},a=r.charCodeAt(0)*5569+s.charCodeAt(0)*5791;t.set(o,l(ex[r],ex[s]))}return t.get(o)}for(let[r,[s,o]]of Object.entries(vf)){let a=o.split(" "),l=a.flatMap((d,u)=>n(d,a[(u+1)%a.length]).slice(0,-1)),c=document.createElementNS(e,"path");c.setAttribute("d","M"+l.map(d=>d.map(u=>u.toFixed(1)).join(" ")).join("L")+"Z"),c.setAttribute("fill",s),c.style.setProperty("--ink",s),c.dataset.realm=r,i.append(c)}for(let r of t.values()){let s=document.createElementNS(e,"polyline");s.setAttribute("points",r.map(o=>o.join(",")).join(" ")),i.append(s)}}var nx=(i,e)=>{let t="shade"+i.replaceAll(" ",""),n=e?["#54100c","#a72317","#c63c25","#7b1610","#ffdf88","#761d10"]:["#8a4b22","#e7b773","#ffebbe","#cf8943","#633116","#c48d4c"];return`<svg viewBox="0 0 160 45" preserveAspectRatio="none" aria-hidden="true">
 <defs><linearGradient id="${t}" x1="0" x2="0" y1="0" y2="1">
 <stop stop-color="${n[3]}"/><stop offset=".11" stop-color="${n[2]}"/><stop offset=".29" stop-color="${n[e?1:2]}"/><stop offset=".8" stop-color="${n[1]}"/><stop offset="1" stop-color="${n[3]}"/></linearGradient></defs>
 <g stroke="#492610" stroke-width="1.65" stroke-linejoin="round">
 <path fill="${n[5]}" d="M23 14 2 10 8 25 1 40 24 38 28 21ZM137 14 158 10 152 25 159 40 136 38 132 21Z"/>
 <path fill="${n[0]}" d="m12 37 11 6 4-10m121 4-11 6-4-10"/>
 <path fill="url(#${t})" d="M12 5Q80 1 148 5Q143 21 148 37Q83 34 12 37Q17 21 12 5Z"/>
 </g><path d="M15 7Q80 3 145 7M15 35Q80 32 145 35" fill="none" stroke="${n[4]}" stroke-width="1" opacity=".8"/>
 </svg>`};function ix(i,e){let t,n,r=!1,s;function o(h,p,g=.13,x=1.7){if(!r)return;let m=t.currentTime+p;[1,2,3,4].forEach((f,y)=>{let v=t.createOscillator(),_=t.createGain();v.frequency.value=h*f,v.type="sine",_.gain.setValueAtTime(1e-5,m),_.gain.exponentialRampToValueAtTime(g/[1,3,5,12][y],m+.012),_.gain.exponentialRampToValueAtTime(1e-5,m+x/(y*.7+1)),v.connect(_),_.connect(n),v.start(m),v.stop(m+x+.06)})}function a(){[293.66,440].forEach((h,p)=>o(h,p*.14))}function l(){[392,493.88,587.33,784].forEach((h,p)=>o(h,p*.14))}let c=0,d=[[146.83,293.66,440,392,329.63,293.66,220,246.94],[130.81,261.63,329.63,392,523.25,392,329.63,261.63],[98,196,293.66,392,493.88,392,293.66,246.94],[110,220,329.63,440,392,329.63,293.66,220],[146.83,293.66,440,587.33,659.26,587.33,493.88,440],[130.81,261.63,392,523.25,493.88,392,329.63,261.63],[110,220,329.63,392,440,329.63,261.63,246.94],[146.83,220,293.66,369.99,440,293.66,0,0]];function u(){d[c++%d.length].forEach((h,p)=>{h&&o(h,p*.51,p===0?.125:.075,p===0?3.6:2.1)}),s=setTimeout(u,4080)}return i.onclick=async()=>{t||(t=new AudioContext,n=t.createGain(),n.connect(t.destination)),await t.resume(),i.isConnected&&(r=!r,n.gain.setTargetAtTime(r?.75:0,t.currentTime,.045),r?u():clearTimeout(s),e(i,r?"Mute map music":"Play map music",r?"sound":"muted"),i.setAttribute("aria-pressed",String(r)))},{playDeparture:a,playArrival:l,close(){clearTimeout(s),t?.close()}}}function rx(i,{state:e,save:t,close:n,post:r,openPost:s}){let o=i.attachShadow({mode:"open"});o.innerHTML="<style>"+Jg+"</style>"+Kg;let a=W=>o.getElementById(W),l=new AbortController,c=(W,xe)=>window.addEventListener(W,xe,{signal:l.signal}),d="http://www.w3.org/2000/svg",u=1586,h=992,p=(W,xe,De)=>Math.min(De,Math.max(W,xe)),g=W=>W*W*(3-2*W),x=matchMedia("(prefers-reduced-motion: reduce)"),m=a("world"),f=a("viewport"),y=a("traveler"),v=a("journal"),_=W=>'<svg aria-hidden="true"><use href="#'+W+'"/></svg>',R=(W,xe,De)=>{W.setAttribute("aria-label",xe),W.querySelector("use").setAttribute("href","#"+De)};o.querySelectorAll(".page-border,.framed").forEach(W=>{W.insertAdjacentHTML("beforeend",'<svg class="ornament" aria-hidden="true"><use href="#corner"/></svg>'.repeat(4))});let A=ix(a("audio"),R);tx(a("realms"));let T={},E=[],M=new Set(["Acworth"]),b="Acworth",S=null,k=null,L=W=>Qg(b,W);function F(W,xe){E.push({from:b,stops:xe.legs.map(De=>De.to),miles:xe.miles});for(let De of xe.legs)M.add(De.to);b=W}let O=e.travel?.destinations,N=Array.isArray(O)?O.filter(W=>Pr.includes(W)):[];for(let W of N)F(W,L(W));a("current").textContent=b,a("restLabel").textContent=b===Io?"Rebel territory":"Current location",y.setAttribute("aria-label","Your horse and wagon in "+b);function X(){e.travel={destinations:N},S&&(e.travel.underway={target:S.dest,progress:S.elapsed/S.duration,paused:S.paused&&!Te}),t()}let G=!1,Q=0,se=(W,xe,De)=>{W.style.left=xe/u*100+"%",W.style.top=De/h*100+"%"},q=W=>"--pos:"+Xn[W][4]%4/3*100+"% "+Math.floor(Xn[W][4]/4)*50+"%",me=(W,xe)=>{let De=T[W];De.classList.toggle("here",xe),De.querySelector(".ribbon").innerHTML=nx(W,xe)+"<b>"+W+"</b>",De.setAttribute("aria-label",xe?W+", current location. Open travel journal":"Travel to "+W)};for(let W of Pr){let[xe,De,ze,Ze]=Xn[W],He=T[W]=document.createElement("button");He.className="town",He.style.cssText="--tw:"+ze+"em;--th:"+Ze+"em;"+q(W),se(He,xe,De),He.innerHTML='<span class="town-inner"><span class="sprite"></span><span class="ribbon"></span></span>',W===Io&&(He.classList.add("rebel"),He.title="Bastards Haven \xB7 Rebel territory",He.querySelector(".town-inner").insertAdjacentHTML("beforeend",`<svg class="rebel-flag" viewBox="0 0 54 47" aria-hidden="true">
   <path d="M4 45V4" stroke="#422714" stroke-width="3"/>
   <circle cx="4" cy="4" r="3" fill="#f4cc70" stroke="#492913"/>
   <path d="M5 6C20 0 31 16 52 7L41 18L50 25Q38 23 32 29C22 29 16 21 5 26Z" fill="#191617" stroke="#d9ae68" stroke-width="1.3"/>
   <path d="M13 10L29 24M14 23L28 11" stroke="#fbe3a8" stroke-width="3"/>
  </svg>`)),me(W,W===b),a("towns").append(He),He.addEventListener("pointerenter",ht=>{ht.pointerType==="mouse"&&!ie.size&&!G&&_e(W)}),He.addEventListener("pointermove",ht=>{ht.pointerType==="mouse"&&!ie.size&&!G&&k!==W&&_e(W)}),He.addEventListener("pointerleave",()=>{k===W&&_e(null)}),He.addEventListener("focus",()=>{He.matches(":focus-visible")&&!S&&(Re(W),_e(W))}),He.addEventListener("blur",()=>{k===W&&_e(null)}),He.addEventListener("click",ht=>{S||performance.now()<Q||ht.detail>1||(W===b?pt(!1):rt(W))})}function ge(W,xe){let De;for(let ze of["dirt","track"])De=document.createElementNS(d,"path"),De.setAttribute("d",xe),De.setAttribute("class",ze),W.append(De);return De}let ee=xf.map(([W,xe,,De])=>{let[ze,Ze]=Xn[W],He="M"+ze+" "+Ze+De,ht=ge(a("roads"),He);return{a:W,b:xe,d:He,line:ht,length:ht.getTotalLength()}});function ne(W){a("highlight").replaceChildren();for(let xe of W?.legs||[])ge(a("highlight"),ee[xe.index].d)}function _e(W){if(S)return;k&&T[k].classList.remove("over"),k=W===b?null:W,k&&T[k].classList.add("over");let xe=k?L(k):null;ne(xe),a("instruction").textContent=xe?(k===Io?"Rebel territory":k)+" \xB7 "+xe.miles+" miles":"Select a town to travel"}let ue,Me,ke,be,pe=0,ve,D=1,I=0,B=0,z,Y={x:0,y:0},H=!0,ie=new Map,Z,C,w,V=()=>ue>=Me*1.17;function te(W,xe,De){D=p(De,1,3.5),I=p(W,ue-ke*D,0),B=p(xe,Me-(be+pe)*D,0),m.style.transform="translate3d("+I+"px,"+(B+pe*D)+"px,0) scale("+D+")",a("out").disabled=D<=1.001,a("in").disabled=D>=3.499}function re(W,xe,De,ze=300){cancelAnimationFrame(z);let Ze=performance.now(),He=I,ht=B,Nn=D;W=p(W,ue-ke*De,0),xe=p(xe,Me-(be+pe)*De,0);function Un(lr){let Zn=ze&&!x.matches?g(p((lr-Ze)/ze,0,1)):1;te(He+(W-He)*Zn,ht+(xe-ht)*Zn,Nn+(De-Nn)*Zn),Zn<1&&(z=requestAnimationFrame(Un))}Un(Ze)}function ae(W,xe,De=D,ze=300){re(ue/2-W*ke/u*De,Me/2-(pe+xe*be/h)*De,De,ze)}function Re(W,xe=D,De=300){let[ze,Ze]=Xn[W];ae(ze+(W==="Eorlstan"||W==="Bastards Haven"?25:0),Ze-50,xe,De)}function j(W){let[xe,De,,ze]=Xn[W],Ze=ve*u/ke,He=ve*h/be;return De<(ze*.8+118)*He||W==="Eorlstan"||W==="Bastards Haven"?{x:xe+123*Ze,y:De-6*He}:W==="Thornburh"||W==="Wulfhamstead"?{x:xe-22*Ze,y:De-ze*.8*He}:{x:xe,y:De-ze*.9*He}}function de(W,xe){Y={x:W,y:xe},se(y,W,xe)}function Ie(){let W=j(b);de(W.x,W.y)}function he(W=!1){let xe=ue?[(ue/2-I)*u/(ke*D),(Me/2-B-pe*D)*h/(be*D)]:null;ue=f.clientWidth,Me=f.clientHeight;let De=ue/Me,ze=De<.7;pe=De<1.2?Math.min(61,Math.max(38,Me*.063)):0;let He=ze?Math.min(Me*1.5,ue*2.98):Math.min(Me*1.26,ue*1.53);ke=Math.max(ue,He,Math.min(860,ue*1.81)),be=Math.max(Me,ke/2.01,530)-pe,m.style.setProperty("--topInset",pe+"px"),ve=Math.min(be/h*1.09,ke/u*1.13,(be/h+ke/u)/2),m.style.width=ke+"px",m.style.height=be+"px",m.style.fontSize=ve+"px",m.style.setProperty("--minLabel",Math.min(17,31*ve)+"px"),Kt(),S?S.paused&&Se(S.elapsed/S.duration):Ie(),W&&b!=="Acworth"?Re(b,1,0):W||!xe||D===1&&b==="Acworth"&&!S?ae(V()?u/2:ze?873:852,480,1,0):ae(...xe,D,0)}function we(W,xe,De,ze=220){_e(null);let Ze=p(De,1,3.5);re(W-(W-I)*Ze/D,xe-(xe-B)*Ze/D,Ze,ze)}function Fe(){H=!0,S?ae(Y.x,Y.y-50):Re(b)}a("in").onclick=()=>we(ue/2,Me/2,D*1.33),a("out").onclick=()=>we(ue/2,Me/2,D/1.33),a("center").onclick=Fe,f.addEventListener("wheel",W=>{if(W.ctrlKey||W.deltaY){W.preventDefault();let xe=W.deltaY*(W.deltaMode?18:1);we(W.clientX,W.clientY,D*Math.exp(-xe*.002),0),S&&(H=!1)}},{passive:!1}),f.addEventListener("dblclick",W=>{W.target.closest("button")||we(W.clientX,W.clientY,D>1.5?1:2)});let Pe=(W,xe)=>Math.hypot(W.x-xe.x,W.y-xe.y);function Ee(){let[W,xe]=ie.values();return{x:(W.x+xe.x)/2,y:(W.y+xe.y)/2,d:Math.max(1,Pe(W,xe))}}f.addEventListener("pointerdown",W=>{W.button===0&&(cancelAnimationFrame(z),ie.set(W.pointerId,{x:W.clientX,y:W.clientY}),ie.size===1?(w=!1,Z={x:W.clientX,y:W.clientY,tx:I,ty:B}):ie.size===2&&(C={...Ee(),tx:I,ty:B,zoom:D},w=!0))}),c("pointermove",W=>{if(W.pointerType==="mouse"&&(G=!1),!ie.has(W.pointerId))return;let xe={x:W.clientX,y:W.clientY};if(ie.set(W.pointerId,xe),!(!w&&Pe(xe,Z)<5))if(w=!0,H=!1,_e(null),f.classList.add("dragging"),ie.size>=2){let{d:De,x:ze,y:Ze}=Ee(),He=C,ht=p(He.zoom*De/He.d,1,3.5);te(ze-(He.x-He.tx)*ht/He.zoom,Ze-(He.y-He.ty)*ht/He.zoom,ht)}else te(Z.tx+xe.x-Z.x,Z.ty+xe.y-Z.y,D)});function Ye(W){ie.delete(W.pointerId)&&(ie.size===1&&(Z={...[...ie.values()][0],tx:I,ty:B}),ie.size===0&&f.classList.remove("dragging"),w&&(Q=performance.now()+120))}c("pointerup",Ye),c("pointercancel",Ye),c("resize",()=>he()),o.addEventListener("keydown",W=>{if(v.open||W.ctrlKey||W.altKey||W.metaKey)return;let xe={ArrowLeft:[95,0],ArrowUp:[0,95],ArrowRight:[-95,0],ArrowDown:[0,-95]};if(W.key in xe){W.preventDefault(),H=!1;let[De,ze]=xe[W.key];re(I+De,B+ze,D,110)}(W.key==="+"||W.key==="=")&&a("in").click(),W.key==="-"&&a("out").click(),(W.key==="0"||W.key==="Home")&&(W.preventDefault(),Re(b,1)),W.key===" "&&S&&!W.target.closest("button")&&(W.preventDefault(),oe())});let Le;function rt(W,xe){if(S||W===b)return;let De=L(W);clearTimeout(Le),_e(null),ne(De),[...a("highlight").querySelectorAll(".track")].forEach((Nn,Un)=>{De.legs[Un].reverse&&(Nn.style.animationDirection="reverse")}),a("highlight").classList.add("tracing");let ze=x.matches?950:Math.min(14500,2200+De.miles*36),Ze=Number.isFinite(xe?.progress)?p(xe.progress,0,1):0;S={...De,dest:W,duration:ze,elapsed:Ze*ze,paused:!1,last:0},H=!0,G=!0,me(b,!1);for(let Nn of Object.values(T))Nn.disabled=!0;m.classList.add("moving"),a("atRest").hidden=!0,a("onRoad").hidden=!1,a("target").textContent=W,a("via").textContent="Traveling to",a("announce").textContent="Traveling from "+b+" to "+W+", "+De.miles+" miles.",y.setAttribute("aria-label","Traveling to "+W),R(a("pauseJourney"),"Pause","pause");let[He,ht]=Xn[b];(He/u*ke*D+I<40||He/u*ke*D+I>ue-40||(pe+ht/h*be)*D+B<60||(pe+ht/h*be)*D+B>Me-65)&&Re(b,1,0),f.focus({preventScroll:!0}),xe||A.playDeparture(),Se(Ze),xe?.paused?oe():S.frame=requestAnimationFrame($)}function $(W){if(!S||S.paused)return;S.last&&(S.elapsed+=Math.min(80,W-S.last)),S.last=W;let xe=Math.min(1,S.elapsed/S.duration);Se(xe),xe>=1?fe():S.frame=requestAnimationFrame($)}function Se(W){let xe=S,De=p(460/xe.duration,.035,.12),ze=p((W-De)/(1-2*De),0,1),Ze=ze*xe.miles,He=Ze,ht;for(ht of xe.legs){if(He<=ht.miles||ht.to===xe.dest)break;He-=ht.miles}let Nn=p(He/ht.miles,0,1),Un=ee[ht.index];y.classList.toggle("west",Xn[ht.to][0]<Xn[ht.reverse?Un.b:Un.a][0]);let{x:lr,y:Zn}=Un.line.getPointAtLength((ht.reverse?1-Nn:Nn)*Un.length);if(W<De||W>1-De){let Ii=j(W<De?b:xe.dest),Nr=g(p(Math.min(W,1-W)/De,0,1));lr=Ii.x+(lr-Ii.x)*Nr,Zn=Ii.y+(Zn-Ii.y)*Nr}if(de(lr,Zn),H){let Ii=lr*ke/u*D+I,Nr=(pe+Zn*be/h)*D+B,P=Math.min(140*D,ue*.32),K=Math.min(118*ve*D+40,Me*.36),le=Math.min(170,Me*.32),ce=Ii-p(Ii,P,ue-P),J=Nr-p(Nr,K,Me-le);(ce||J)&&(cancelAnimationFrame(z),te(I-ce,B-J,D))}a("progress").firstElementChild.style.transform="scaleX("+ze+")",a("progress").setAttribute("aria-valuenow",Math.round(ze*100));let _l=Math.max(0,Math.ceil(xe.miles-Ze)),Ml=_l+(_l===1?" mile left":" miles left");a("miles").textContent!==Ml&&(a("miles").textContent=Ml)}function oe(){if(!S)return;S.paused=!S.paused,y.firstElementChild.style.animationPlayState=S.paused?"paused":"running";let W=S.paused;R(a("pauseJourney"),W?"Resume":"Pause",W?"play":"pause"),a("via").textContent=W?"Paused en route to":"Traveling to",a("highlight").classList.toggle("tracing",!W),W?cancelAnimationFrame(S.frame):(S.last=0,S.frame=requestAnimationFrame($))}function fe(){if(S){cancelAnimationFrame(S.frame),F(S.dest,S),N.push(b),S=null,X(),a("highlight").classList.remove("tracing"),ne(null),me(b,!0),m.classList.remove("moving"),y.firstElementChild.style.animationPlayState="running",Ie();for(let W of Object.values(T))W.disabled=!1;a("atRest").hidden=!1,a("onRoad").hidden=!0,a("current").textContent=b,a("restLabel").textContent="Arrived in",a("announce").textContent="You have arrived in "+b,y.setAttribute("aria-label","Your horse and wagon in "+b),Le=setTimeout(()=>a("restLabel").textContent=b===Io?"Rebel territory":"Current location",3e3),(!V()||D>1||be+pe>Me)&&Re(b,D,380),A.playArrival()}}a("pauseJourney").onclick=oe,a("skipJourney").onclick=fe;function Ce(W){a("townIndex").setAttribute("aria-pressed",String(!W)),a("logIndex").setAttribute("aria-pressed",String(W)),a("summary").textContent=M.size+" of "+Pr.length+" kingdoms visited   \xB7   "+E.reduce((De,ze)=>De+ze.miles,0)+" miles traveled";let xe=a("journalPage");if(xe.replaceChildren(),W){E.length||(xe.innerHTML='<div class="empty">Your journey begins in '+b+".<br>Choose a town to take to the road.</div>");for(let De of E.slice().reverse()){let ze=document.createElement("div");ze.className="journal-row log",ze.innerHTML=_("pin")+'<span class="name">'+[De.from,...De.stops].join(" \u2192 ")+"</span><small>"+De.miles+" mi</small>",xe.append(ze)}}else{let De=Pr.map(ze=>({name:ze,miles:L(ze).miles})).sort((ze,Ze)=>ze.miles-Ze.miles);for(let{name:ze,miles:Ze}of De){let He=document.createElement("button");He.className="journal-row",He.style.borderLeft="4px solid "+vf[ze][0],He.innerHTML='<span class="sprite" style="'+q(ze)+'"></span><span class="name">'+ze+(ze===Io?'<small class="rebel-note">Rebel territory</small>':"")+"</span><small>"+(Ze?Ze+" mi":"You are here")+"</small>"+_(Ze?"next":"pin"),S&&(He.disabled=!0),He.setAttribute("aria-label",Ze?"Travel to "+ze+", "+Ze+" miles":"Find "+ze),He.onclick=()=>{v.close(),Ze?rt(ze):Fe()},xe.append(He)}}xe.scrollTop=0}let Te=!1;function We(){_e(null),Te=S&&!S.paused,Te&&oe()}function pt(W){We(),Ce(W),v.showModal()}function Ct(){Te&&S?.paused&&oe(),Te=!1}v.addEventListener("close",Ct),v.addEventListener("click",W=>{let xe=v.getBoundingClientRect();(W.clientX<xe.left||W.clientX>xe.right||W.clientY<xe.top||W.clientY>xe.bottom)&&v.close()}),a("journalClose").onclick=()=>v.close(),a("journalOpen").onclick=()=>pt(!0),a("atRest").onclick=()=>pt(!1),a("townIndex").onclick=()=>Ce(!1),a("logIndex").onclick=()=>Ce(!0);let ot=ai.map(W=>{let xe=document.createElement("button");return xe.className="post-office",xe.dataset.stop=W.id,xe.innerHTML=_("mail"),xe.title=W.name+" \xB7 "+W.contact+" \xB7 Gifts and letters",xe.setAttribute("aria-label",xe.title),xe.onclick=()=>{performance.now()>=Q&&ar(W)},xe.onfocus=()=>{xe.matches(":focus-visible")&&Re(W.kingdom)},a("towns").append(xe),{stop:W,button:xe}});function Kt(){for(let{stop:W,button:xe}of ot){let[De,ze,Ze,He]=Xn[W.kingdom];se(xe,De+Ze*.39*ve*u/ke,ze-He*.56*ve*h/be)}}function cn(){for(let{stop:W,button:xe}of ot){let De=rr(e).some(ze=>ze.regionId===W.id&&ze.status!=="answered");xe.classList.toggle("pending",De)}}function ar(W){We(),s(W)}r.addEventListener("close",()=>{cn(),Ct()}),a("openGifts").onclick=()=>ar(ai.find(W=>W.kingdom===b)??ai[0]),a("leaveMap").onclick=n,cn(),he(!0),f.focus({preventScroll:!0});let Ci=e.travel?.underway;return Pr.includes(Ci?.target)&&rt(Ci.target,Ci),c("pagehide",()=>{S&&X()}),()=>{l.abort(),clearTimeout(Le),cancelAnimationFrame(z),A.close(),S&&(cancelAnimationFrame(S.frame),X())}}var ll=i=>String(i).replaceAll("&","&amp;").replaceAll("<","&lt;"),Rs=i=>"Day "+(1+Math.floor(i/1440))+" \xB7 "+[Math.floor(i/60)%24,Math.floor(i%60)].map(e=>String(e).padStart(2,"0")).join(":"),Xd=i=>"#"+i.id+" "+ll(i.name);function hM(i,e){let t=(i.shop.shift.deliveries??[]).filter(r=>r.regionId===e).slice(-3).reverse(),n=i.archive.filter(r=>r.regionId===e).slice(0,3);return t.map(r=>{let s=ui[r.id];return s?`<p>Day ${r.day} \xB7 ${s[0]} received ${r.items?.length?r.items.map(Xd).join(", "):s[3]+(r.id===0?" nails":" horseshoes")}.
      +${s[5]} standing \xB7 +1 trust (now ${i.shop.shift.relations[r.id]})</p>`:""}).join("")+n.map(r=>`<p>${ll(r.client||r.patronId)} \xB7
    ${ll(r.title||r.orderId)} delivered here${r.standing!=null?" \xB7 +"+r.standing+" standing \xB7 +"+r.trustGain+" personal trust":""}</p>`).join("")}function sx(i,e,t,n){return e("Regional map & gifts",()=>fM(i,t,n),!0,"regionalMap")}function fM(i,e,t){let n=document.createElement("dialog");n.className="county",n.setAttribute("aria-label","Regional map and gifts");let r=document.createElement("div"),s=document.createElement("dialog");s.className="couriers",s.setAttribute("aria-label","Gifts and correspondence");let o=document.createElement("link");o.rel="stylesheet",o.href="textures/kingdoms/fonts.css",n.append(o,r,s),document.body.append(n),rl(i)&&e(),n.showModal();let a=ai[0],l=0,c=rx(r,{state:i,save:e,close:()=>n.close(),post:s,openPost(u){a=u,l=0,d(),s.showModal(),s.scrollTop=0}});n.onclose=()=>{c(),n.remove(),t(),document.getElementById("regionalMap")?.focus({preventScroll:!0})};function d(u=""){rl(i)&&e();let h=a,p=Fs(i.shop),g=rr(i).slice().reverse(),x=af(i),m=x.find(b=>b.id===l),f=il(i,h),y=cf(i,h),v=y>p?"Next courier accepted "+Rs(y):i.silver<h.fee?"Insufficient silver for this courier.":"",_=g.filter(b=>b.regionId===h.id),R=_.map(b=>`<p><b>${Xd(b.item)} \u2192 ${ll(b.patronId===h.patron?h.contact:b.patronId)}</b>
      \xB7 ${b.fee} silver<br>${b.status==="answered"?Rs(b.arrival)+" \xB7 \u201C"+ll(b.reply)+"\u201D"+(b.recognition!=null?" +"+b.recognition+" standing here.":"")+(b.introduction?" +1 standing in "+ir(b.introduction)?.name+".":""):"En route \xB7 Due "+Rs(b.arrival)}</p>`).join(""),A=g.filter(b=>b.introduction===h.id).map(b=>`<p>${Rs(b.arrival)} \xB7 +1 standing from ${ir(b.regionId)?.contact}\u2019s recommendation
      after receiving ${Xd(b.item)}.</p>`).join(""),T=m&&lf(m,h);s.innerHTML=`<div class="countyHead"><h2>Gifts &amp; letters</h2><button data-back>Back to map</button></div>
      <div role="group" aria-label="Destinations">${ai.map(b=>{let S=g.filter(L=>L.regionId===b.id),k=S.filter(L=>L.status!=="answered").length;return`<button data-region="${b.id}" aria-pressed="${b===h}"><b>${b.name}</b> \xB7 ${b.kingdom}
          <span>${Xr(i,b.id)} standing${k?" \xB7 "+k+" en route":S.length?" \xB7 "+S.length+" answered":""}</span></button>`}).join("")}</div>
      <div role="status">${u}</div>
      <h3>${h.name}, ${h.kingdom}</h3><p>${h.kind} \xB7 ${Xr(i,h.id)} standing</p>
      ${f?`<p><b>${h.contact}</b> \xB7 Trust ${i.trust?.[h.patron]??0} \xB7 Seeks a ${Ut[h.type].toLowerCase()} with ${h.taste}
        (${h.stage} 70+ when recorded). ${_.some(b=>b.recognition)?"Recognises your mark.":""}</p>
        <p>${Rs(p)} \xB7 ${i.silver} silver in hand \xB7 Courier ${h.fee} silver \xB7 Due ${Rs(p+h.minutes)}</p>
        ${x.length?`<label>Send from stock <select><option value="">Choose a piece</option>
          ${x.map(b=>`<option value="${b.id}" ${b===m?"selected":""}>${Xd(b)} \xB7 ${b.value||5} silver</option>`).join("")}</select></label>
          ${m?`<p>${T.good?"Likely welcome":"Poor fit"} \xB7 \u201C${T.reason}\u201D
            <br>Give up ${m.value||5} silver in sale value${i.shop.equipped===m.id?" and unequip this piece":""}.
            Gifts leave stock permanently. No order is promised.</p>
            <button data-send ${v?"disabled":""}>Confirm gift #${m.id} to ${h.contact} \xB7 Pay ${h.fee} silver</button>`:""}`:"<p>No uncommitted finished pieces in stock.</p>"}
        <p>${v}</p>`:`<p>Seek an introduction from ${ir(h.via)?.contact} in ${ir(h.via)?.name}.</p>`}
      <h3>Correspondence & deliveries</h3>
      ${A+R+hM(i,h.id)||"<p>No letters or deliveries here yet.</p>"}`,s.querySelector("[data-back]").onclick=()=>s.close(),s.querySelectorAll("[data-region]").forEach(b=>{b.onclick=()=>{a=ir(b.dataset.region),d(),s.querySelector("[aria-pressed=true]").focus()}});let E=s.querySelector("select");E&&(E.onchange=()=>{l=Number(E.value),d(),s.querySelector("select")?.focus()});let M=s.querySelector("[data-send]");M&&(M.onclick=()=>{let b=Pg(i,m.id,h.id,e);l=0,d(b?"Dispatched to "+h.contact+" \xB7 Due "+Rs(b.arrival):"Dispatch unavailable. Check stock and funds."),s.querySelector("[aria-pressed=true]").focus()})}}var pM=[...Rn.slice(0,2).map(i=>[i.count+" "+i.name,...wl.map(e=>Math.round(e*i.price))]),...[3,1,4,2,0].map(i=>[Ut[i],...yn.map((e,t)=>Fr(i,1,t))])],yf="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="740" height="920" viewBox="0 0 740 920">
<defs><radialGradient id="p"><stop stop-color="#ffe8b9"/><stop offset="1" stop-color="#c39357"/></radialGradient></defs>
<rect width="740" height="920" fill="url(#p)"/><g fill="none" stroke="#702f19"><rect x="20" y="20" width="700" height="880" stroke-width="6"/><rect x="31" y="31" width="678" height="858"/><path d="M65 165H675M65 235H675M65 740H675"/></g>
<g font-family="Georgia,serif" text-anchor="middle" fill="#462514">
<text x="370" y="94" font-size="54" font-weight="bold">Ye Market Rates</text><text x="370" y="139" font-size="31">Ever in demand at River Gate</text>
${[["Goods","Rough","Common","Fine","Master"],...pM].map((i,e)=>i.map((t,n)=>`<text x="${[54,320,440,551,642][n]}" text-anchor="${n?"middle":"start"}" y="${211+e*71}" font-size="${e?33:27}" fill="${e?"#462514":"#782f18"}">${t}</text>`).join("")).join("")}
<text x="370" y="793" font-size="30">Prices in silver \xB7 Tier I \xB7 Masterwork at right</text>
<text x="370" y="846" font-size="29">Sell batches at Production, pieces from Stock.</text></g></svg>`);function ox(i){let e=new Zt().load(yf);e.colorSpace=lt;let t=new Qe(new Ot(1.23,1.53),new ut({map:e,color:15258288}));t.rotation.y=Math.PI/2,t.position.set(-5.02,1.95,-1.98),i.add(t);let n=(l,c,d,u,h)=>{let p=new Qe(l,new ps({color:c}));return p.position.set(d,u,h),i.add(p),p},r=new si(16764551,1.9,2.25);r.position.set(-3.83,1.81,.34),i.add(r);let s=11700549;for(let l=0;l<5;l++){let c=.49+l*.57;for(let d of[1.52,2.12])n(new $t(.024,.024,.21,10),s,4.88,d,c).rotation.z=Math.PI/2}let o=(l,c,d,u,h)=>n(new $t(l,c,d,24),u,-4.55,h,.23);o(.104,.075,.155,10703920,1.01),o(.093,.093,.01,2691081,1.088),n(new rn(.055,.014,8,20),11360563,-4.55,1.02,.119).rotation.y=Math.PI/2,n(new $t(.227,.18,.048,32),12884321,-4.55,.96,.78),n(new wn(.144,16,12),12681272,-4.59,1.022,.75).scale.set(.79,.64,1.24),n(new $t(.106,.106,.07,3),16766081,-4.435,1.02,.83);let a=Array.from({length:3},(l,c)=>{let d=n(new wn(.026,8,6),16772559,-4.55,1.13,.23);return d.material.transparent=!0,d.material.depthWrite=!1,d});return l=>a.forEach((c,d)=>{let u=(l*.57+d/3)%1;c.position.y=1.13+u*.28,c.position.z=.23+.04*Math.sin(7*u+d),c.scale.set(.6,1+u,.7),c.material.opacity=.21*(1-u)})}function qd(i,e){return i.filter(t=>t.id&&t.parts&&t.type===3===e).sort((t,n)=>n.value-t.value||n.id-t.id).slice(0,5)}function ax(i,e,t){let n="",r=new xt;return i.add(r),s=>{let o=qd(s,!1),a=qd(s,!0),l=JSON.stringify([o,a]);if(n===l)return;n=l,r.traverse(d=>{d.isMesh&&(d.geometry.dispose(),d.material.map&&d.material.map.dispose(),d.material.dispose())}),r.clear();function c(d,u,h){let{frame:p,size:g}=bf(d,e,t);p.scale.setScalar(Math.min((h?.65:1.48)/g.x,(h?.36:.49)/g.y)),h?(p.rotation.set(-Math.PI/2,0,Math.PI/2),p.position.set(2.95+u*.39,.96+g.z*p.scale.x/2,2.9)):(p.rotation.set(0,-Math.PI/2,-Math.PI/2,"YXZ"),p.position.set(4.78,1.84,.49+u*.57)),r.add(p)}o.forEach((d,u)=>c(d,u,!1)),a.forEach((d,u)=>c(d,u,!0))}}function bf(i,e,t){t(i.f||0,i.m??16,i.initials||"",i.wear||0,i.parts,i.type);let n=new xt,r=new Map;for(let l of e.children){if(!l.visible)continue;let c=l.clone();if(c.geometry=l.geometry.clone(),r.has(l.material))c.material=r.get(l.material);else{if(c.material=l.material.clone(),c.material.uniforms?.wear&&(c.material.uniforms.wear.value=l.material.uniforms.wear.value),l.material.map?.image instanceof HTMLCanvasElement){let d=l.material.map.image,u=document.createElement("canvas");u.width=d.width,u.height=d.height,u.getContext("2d").drawImage(d,0,0),c.material.map=new Pn(u),c.material.map.colorSpace=lt}r.set(l.material,c.material)}n.add(c)}let s=new tn().setFromObject(n),o=s.getSize(new U);n.position.copy(s.getCenter(new U)).negate();let a=new xt;return a.add(n),{frame:a,size:o}}function mM(i){return'<svg viewBox="0 0 60 36" width="47"><g fill="'+["#a8794b","#424140","#8c6350","#6c6053","#948478","#aaa9a4","#b6c2cb","#fce4b6","#d7ccf5"][i]+'">'+(i===0?'<path d="M2 20L36 4l19 4v12L20 34 2 31Z"/><path fill="#0006" d="M20 21L55 8v12L20 34Z"/><path stroke="#ffe2b265" d="M10 21L43 6M16 22L51 8"/>':i<3?'<path d="M4 26L9 13 24 5 34 9 43 7 57 23 49 31 24 33Z"/><path fill="#fff4" d="M9 13L24 5 34 9 21 21Z"/><path fill="#0007" d="M21 21L34 9 38 24 57 23 49 31 24 33Z"/>':'<path d="M4 18L37 5 54 9 58 20 23 33 2 29Z"/><path fill="#0006" d="M4 18L23 22 54 9 58 20 23 33 2 29Z"/><path fill="#fff4" d="M4 18L23 22 23 33 2 29Z"/><path fill="none" stroke="#fff9" d="M4 18L23 22 54 9"/>')+"</g></svg>"}var gM=[[0,"I   Gather thy stores","Seek ore and wood at Trade each dawn."],[1,"II   Tend the coals","Visit Refine. Two woods yield three coals."],[4,"III   Reclaim the old","At Smelt, salvage yieldeth metal and designs."],[2,"IV   Earn thy keep","Make nails. Set thy mark at skill five."],[5,"V   Choose each part","Dagger 10 \xB7 Axe 30 \xB7 Mace 50","Polearm 70 \xB7 Sword 12 \xB7 Each tier adds 15."],[6,"VI   Watch the line","Above, a finer piece. Below, a lesser one.","Each piece taketh the full measure of time."],[7,"VII   Bring thy work to market","Sell thy stock or fulfil an order.","At the cot, save thy day and take thy rest."]],xM='<svg xmlns="http://www.w3.org/2000/svg" width="640" height="930" viewBox="0 0 640 930"><defs><radialGradient id="vellum"><stop stop-color="#fae4ae"/><stop offset="1" stop-color="#bc8e53"/></radialGradient></defs><rect width="640" height="930" fill="url(#vellum)"/><g stroke="#6c361e" fill="none"><rect x="17" y="17" width="606" height="896" stroke-width="5"/><rect x="26" y="26" width="588" height="878"/><path d="M60 117H580M60 125H580"/></g><g font-family="Georgia,serif" fill="#432516"><text x="320" y="85" font-weight="bold" text-anchor="middle" font-size="48">Ye Smith\u2019s Calling</text>'+gM.map(([i,e,t,n],r)=>'<g transform="translate(42 '+(164+r*105)+')">'+mM(i).replace("<svg ",'<svg y="-16" height="45" ')+'<text x="70" font-size="31" fill="#702c18" font-weight="bold">'+e+'</text><text x="70" y="32" font-size="24">'+t+'</text><text x="70" y="60" font-size="24">'+(n||"")+"</text></g>").join("")+"</g></svg>",_f="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(xM);function lx(i){let e=new Zt().load(_f);e.colorSpace=lt;let t=new Qe(new Ot(1.12,1.63),new ut({map:e,color:14272421}));t.rotation.y=Math.PI/2,t.position.set(-5.03,1.77,1.85),i.add(t)}var vM=i=>i.replaceAll("&","&amp;").replaceAll("<","&lt;"),cx=i=>`<svg width="62" height="70" viewBox="0 0 64 74" style="float:left;margin-right:13px" aria-hidden="true">
<ellipse cx="32" cy="37" rx="30" ry="35" fill="#35261d" stroke="#bd9a5e"/>
<clipPath id="frame${i}"><ellipse cx="32" cy="37" rx="29" ry="34"/></clipPath>
<g clip-path="url(#frame${i})"><path fill="${["#956443","#495f56","#88453a","#514665","#43626a"][i]}" d="M0 76Q3 50 26 48L38 47Q61 51 66 76"/>
<path fill="#b07850" d="M18 20L46 21L43 43L32 54L20 44Z"/><path fill="#dca374" d="M31 24L44 25L41 40L34 46L30 38L34 37Z"/>
<path stroke="#40251a" stroke-width="2" d="M21 31l7 1m7 0l6-2M29 42h7"/>
<path fill="${i===1?"#aaa092":"#56321f"}" d="${i<3?"M18 32L26 41L34 39L43 37L39 55L30 59L20 50Z":"M16 18L22 22L17 54L9 57Z"}"/>
<path fill="${["#66372b","#362b22","#915326","#c9b897","#997143"][i]}" d="M12 28L16 ${12+i*2}L36 7L49 17L53 26L32 23Z"/><path stroke="#c5a26a" fill="none" d="M11 28L32 23L54 26M18 51L32 65L46 51"/></g></svg>`;function dx(i,e,t,n,r,s){let o=i.shop,a=1,l="";function c(){let p=qt(o);return(o.helper?'<hr><small>Mira \xB7 repeated jobs</small><div class="row">'+[1,2,3,4,5,6,7,8,9,10].map(g=>e((g===a?"\u25C6 ":"")+g,()=>{a=g,n(7)},!0,"qty"+g,"link")).join("")+"</div>":"")+Rn.map((g,x)=>{if(x===3)return o.helper?e("Mira \xB7 Gather "+a*2+" hardwood \xB7 "+a*g.energy+" stamina \xB7 "+[45,60,30,30][x]*a+" min \xB7 wage included",()=>{mu(o,x,a)&&t("Mira left for the woodlot")},o.energy>=a*g.energy&&!p.debt,"assign3"):"";if(x===2&&!o.helper)return"";let m=x===2?0:2,f=a*g.ore,y=a*g.energy,v=a*(x===2&&Ke(o)>=10?4:g.count),_=x<2?Tl(o,x+9,v,g.price/g.count):0,R=o.stock[m]>=f;return"<hr><b>"+g.name+" \xB7 "+(x===2?o.stock[1]:p.goods[x])+' in stock</b><div class="by">'+Li(Xt(o)[x===2?1:x+9])+"</div><p>"+f+(m?" ore":" hardwood")+" of "+o.stock[m]+" \xB7 "+y+" stamina"+(g.price?" \xB7 Base sale "+a*g.price+" silver":"")+"</p>"+(x<2?e("Walk to Forge \u2192 Tools",s,!0,"walkTools"+x):"")+(o.helper?e("Mira \xB7 "+(x===2&&o.helperXP>=100?a*4:a*g.count)+" units \xB7 "+[45,60,30,30][x]*a+" min + queue \xB7 wage included",()=>{mu(o,x,a)&&t("Reserved supplies \xB7 "+g.name+" assigned")},R&&o.energy>=y&&!p.debt,"assign"+x):"")+(x<2?e("Sell "+v+" \xB7 "+_+" silver",()=>{p.goods[x]-=v,i.silver+=_,t("Stock sold")},p.goods[x]>=v,"goods"+x):"")}).join("")}function d(){let p=qt(o);return o.helper?cx(4)+"<b>Mira \xB7 Charcoal burner</b><p>Smithing "+Math.floor(o.helperXP/10)+" \xB7 "+o.helperXP+" XP \xB7 "+o.energy+" stamina \xB7 "+Go+' silver/day</p><div class="by">At Smithing 10 Mira produces four charcoal per batch.</div>'+(p.debt?e("Pay arrears \xB7 "+p.debt,()=>{i.silver-=p.debt,p.debt=0,t("Wages settled")},i.silver>=p.debt):"")+'<p id="queue">'+Mf(o)+"</p>"+p.queue.map((g,x)=>x?e("Cancel "+(g.name||Rn[g.id].name)+" \xB7 Return supplies",()=>{Op(o,x)&&t("Unstarted job cancelled")},!0,"cancelJob"+x):"").join("")+Fp(o).map((g,x)=>e("Mira \xB7 "+g.name+" \xB7 "+g.inputs.map(([m,f])=>f+" "+kt[m]).join(" + ")+" \xB7 "+g.energy+" stamina \xB7 "+g.minutes+" min"+(g.min?" \xB7 Smithing "+g.min:""),()=>{Bp(o,g)&&t("Reserved supplies \xB7 "+g.name)},!p.debt&&o.helperXP>=g.min*10&&o.energy>=g.energy&&g.inputs.every(([m,f])=>o.stock[m]>=f),"job"+x)).join("")+'<div class="by">'+p.message+"</div>"+c():"<p>Hire a charcoal burner at Trade for 30 silver and "+Go+" silver per day.</p>"+c()}function u(p=null,g=e){let x=qt(o);return!p&&!Di(o).length?"<p>"+(Ke(o)<30?"Customers begin visiting at Smithing 30.":"Renown "+x.rep+" \xB7 "+Wo(o)+". Check back tomorrow.")+"</p>"+e("Plan production \u2192",()=>n(7)):"<small>RIVER GATE \xB7 RENOWN "+x.rep+"</small><p>"+(p?"":Wo(o)+"<br>")+x.message+"</p>"+(p?[p]:Di(o)).map(m=>{let f=m.id,[y,v,_,R,A,T]=ui[f],E=gu(o,f),M=f<2?x.goods[f]:E.length,b=m.pay??Pp[f]+Math.max(0,x.relations[f])*2;return"<hr>"+cx(f)+"<b>"+y+"</b><p>"+v+" \xB7 Trust "+x.relations[f]+'</p><p style="clear:both"><i>\u201C'+_+"\u201D</i></p><b>"+Math.min(R,M)+" / "+R+" "+["nails","horseshoes","marked daggers \xB7 Common or better","Swept guard sword \xB7 Common or better"][f]+"</b><p>"+b+" silver \xB7 +"+T+" renown \xB7 +1 trust<br>"+(m.due?"Deliver by end of day "+(m.due-1):A+" days including today")+" \xB7 Late \u22121 trust & renown</p>"+(f<2?'<p class="by">Forge \u2192 Tools \u2192 '+Rn[f].name+" \xB7 Keep the batch in stock.</p>":"")+(m.due?g("Deliver from stock"+(f>=2?" \xB7 "+E.slice(0,R).map(S=>"#"+S.id).join(", "):""),()=>t(Np(i,m)),M>=R,"deliver"+f):g("Accept order",()=>{!Vo(o,f)||!x.orders.includes(m)||m.due||(m.due=o.day+A,m.pay=b,t(y+" expects delivery"))},!0,"accept"+f)+g("Decline",()=>{x.orders.splice(x.orders.indexOf(m),1),x.relations[f]--,t("Declined \xB7 \u22121 trust")},!0,"decline"+f,"link"))}).join("")+(p?"":e("Walk to Forge \u2192 Tools",s)+e("Production & staff \u2192",()=>n(7)))}function h(){let p="makers-slots-09",g=[];try{g=JSON.parse(localStorage.getItem(p)||"[]")}catch{return"<p>Save library unavailable</p>"}function x(v){try{localStorage.setItem(p,JSON.stringify(g)),t(v)}catch{t("Storage full \xB7 save failed")}}function m(v){try{localStorage.setItem("makers-career-v2",JSON.stringify(v)),i.loading=!0,location.reload()}catch{t("Load failed \xB7 check browser storage")}}function f(v){return{name:v,date:Date.now(),data:{...structuredClone(i),version:Bd}}}let y=qt(o);return"<p>Morning at 07:00 \xB7 Stamina restored."+(o.helper?" Mira works during the hours you skip. Wages "+Go+" silver.":"")+"</p>"+e("Rest until morning",()=>r("Until morning",3,()=>{kp(i),t("Day "+o.day+" \xB7 Stamina restored"+(y.message?" \xB7 "+y.message:""),"rest")}),!0,"sleep","primary")+e("Save game",()=>{l="save",n(4)},!0,"saveGame")+e("Load game",()=>{l="load",n(4)},!0,"loadGame")+e("Return to workshop",()=>{l="",document.getElementById("shut").click()})+(l==="save"?e("Name a new save\u2026",()=>{let v=prompt("Save name")?.trim().slice(0,48);if(!v)return;let _=g.findIndex(R=>R.name===v);_>=0&&!confirm("Overwrite "+v+"?")||(g[_<0?g.length:_]=f(v),x("Game saved"))},!0,"newSave"):"")+(l?g.map((v,_)=>{let R=v.data.shop;return"<hr><b>"+vM(v.name)+"</b><p>"+new Date(v.date).toLocaleString()+"<br>Day "+R.day+" \xB7 "+hr(R)+"<br>Smithing "+Ke(R)+" \xB7 "+v.data.silver+" silver \xB7 Renown "+R.shift.rep+"<br>"+(R.shift.tools?"Improved":"Rented")+" bench \xB7 "+(R.helper?"Staff employed":"Solo")+"</p>"+e(l==="save"?"Overwrite":"Load",()=>{confirm((l==="save"?"Overwrite ":"Restore and replace current progress with ")+v.name+"?")&&(l==="save"?(g[_]=f(v.name),x("Overwritten")):m(v.data))},!0,"slot"+_)+e("Delete",()=>{confirm("Delete "+v.name+"?")&&(g.splice(_,1),x("Deleted"))},!0,"delete"+_,"link")}).join("")||"<p>No named saves yet.</p>":"")}return{staff:d,orders:u,bed:h}}var Mf=i=>i.shift.queue.length?"Finish \xB7 "+fi(i,Math.ceil(i.shift.queue.reduce((e,t)=>e+t.left,0)),!0)+" \xB7 "+i.shift.queue.map((e,t)=>(t?"Next":"Working")+" \xB7 "+(e.name||Rn[e.id].name)).join(" / "):"Available for work";function Yd(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new at,c=0;for(let d=0;d<i.length;++d){let u=i[d],h=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,d),c+=p}}if(t){let d=0,u=[];for(let h=0;h<i.length;++h){let p=i[h].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+d);d+=i[h].attributes.position.count}l.setIndex(u)}for(let d in s){let u=ux(s[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,u)}for(let d in o){let u=o[d][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let h=0;h<u;++h){let p=[];for(let x=0;x<o[d].length;++x)p.push(o[d][x][h]);let g=ux(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(g)}}return l}function ux(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let d=i[c];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=d.gpuType),r!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=d.count*t}let o=new e(s),a=new Dt(o,t,n),l=0;for(let c=0;c<i.length;++c){let d=i[c];if(d.isInterleavedBufferAttribute){let u=l/t;for(let h=0,p=d.count;h<p;h++)for(let g=0;g<t;g++){let x=d.getComponent(h,g);a.setComponent(h+u,g,x)}}else o.set(d.array,l);l+=d.count*t}return r!==void 0&&(a.gpuType=r),a}function wf(i,e){if(e===Eh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===yo||e===Ja){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===yo)for(let o=1;o<=n;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function li(i,e,t,n=0,r=0,s=0){let o=new Qe(e,t);return o.position.set(n,r,s),i.add(o),o}var Cs=i=>new Pt({color:i,roughness:.85}),yM=new wn(1,16,12);function Is(i,e,t,n,r,s,o,a){let l=li(i,yM,e,t,n,r);return l.scale.set(s,o,a),l}function cl(i,e,t,n,r,s=n){return li(i,new $t(n,s,r,32),e,0,t)}function Tf(i){let e=new Map;for(let t of i.children){t.updateMatrix(),e.has(t.material)||e.set(t.material,[]);let n=t.geometry.clone().applyMatrix4(t.matrix);e.get(t.material).push(n.index?n.toNonIndexed():n)}i.clear();for(let[t,n]of e)li(i,Yd(n),t)}function hx(i){let e=new xt;i.add(e);let t=Cs(11832161),n=Cs(5647131),r=Cs(16307343),s=Cs(3152917);t.map=new Zt().load("textures/oak.png"),t.map.colorSpace=lt;let o=document.createElement("canvas");o.width=o.height=256;let a=o.getContext("2d");a.fillStyle="#cfcbc3",a.fillRect(0,0,256,256);for(let x=0;x<256;x++)a.fillStyle=x%4?"#ffffff30":"#29160555",a.fillRect(x,0,1,256),a.fillRect(0,x,256,1);for(let x=0;x<9e3;x++)a.fillStyle=x%2?"#27150840":"#ffffff55",a.fillRect(Math.random()*256,Math.random()*256,1,4);let l=new Pn(o);l.wrapS=l.wrapT=zt,l.repeat.set(4,2);let c=x=>new Pt({color:x,map:l,bumpMap:l,bumpScale:.002}),d=c(15185525),u=c(11615017),h=Cs(13535546);for(let x of[-1,1])li(i,new nn(1,.12,.14),t,0,.06).rotation.y=x*.8;li(e,new nn(.15,1.68,.16),t,0,.84),li(e,new nn(1.55,.12,.12),t,0,1.36);function p(x,m,f,y){let v=new qi(m.map(([R,A])=>new ye(R,A)),64),_=v.attributes.position;for(let R=0;R<_.count;R++){let A=Math.atan2(_.getX(R),_.getZ(R)),T=_.getY(R),E=1+.019*Math.sin(A*15+T*6)+.012*Math.cos(A*23-T*11);_.setXYZ(R,_.getX(R)*E,T+.006*Math.sin(A*7),_.getZ(R)*E*y)}v.computeVertexNormals(),li(e,v,x,0,f)}p(d,[[0,0],[.23,.02],[.26,.19],[.278,.4],[.31,.63],[.27,.72],[0,.78]],.75,.76),p(u,[[.29,0],[.32,.13],[.35,.26],[.38,.38],[.3,.46],[.16,.49]],1.02,.77),p(d,[[0,0],[.14,.035],[.185,.14],[.18,.32],[.13,.39],[.06,.41],[0,.42]],1.52,.91);for(let x of[1.49,1.52,1.55])cl(e,u,x,.204-(x-1.49),.039);for(let x of[.83,.88,1.04])cl(e,n,x,x>1?.31:.27,.048).scale.z=.81;for(let x of[-1,1]){for(let[m,f,y,v]of[[.485,.132,.34,d],[.37,.159,.15,u],[.44,.162,.025,h],[.604,.14,.059,n],[.645,.143,.014,r]]){let _=cl(e,v,1.36,f,y);_.position.x=x*m,_.rotation.z=Math.PI/2}for(let m of[-1,1]){Is(e,s,x*.07,1.765,.154,.012,.04,.011).rotation.z=m*.76;for(let f=0;f<8;f++)Is(e,r,x*(.182+f*.01),1.13+f*.038,.208+f*.0018,.004,.018,.006).rotation.z=m*.9}}for(let x=-4;x<=4;x++)Is(e,s,x*.019,1.664+x*x*.0016,.17-x*x*.0013,.004,.013,.006).rotation.z=.35;for(let[x,m,f]of[[.219,.274,n],[.184,.287,d],[.082,.3,u]])li(e,new nn(x,x,.022),f,0,1.278,m).rotation.z=Math.PI/4;for(let x=0;x<4;x++)for(let m=-4;m<=4;m++){let f=(x+.5)*Math.PI/2;Is(e,r,.099*Math.cos(f)-m*.021*Math.sin(f),1.278+.099*Math.sin(f)+m*.021*Math.cos(f),.288,.003,.007,.003).rotation.z=f}let g=[h,r,Cs(9984032)];for(let x=0;x<360;x++){let m=x*2.4,f=x%2?1:-1,y=.065+Math.random()*.13,v=new $t(.001,.004,y,4);x<180?li(e,v,g[x%3],.21*Math.sin(m),.79-y*.34,.15*Math.cos(m)).rotation.z=.4*Math.sin(m):li(e,v,g[x%3],f*(.64+y*.36),1.36+.109*Math.sin(m),.102*Math.cos(m)).rotation.z=-f*(1.64+.32*Math.sin(m))}return Tf(e),e}var fx=24;function Sf(i,e,t,n=[]){let r=new Tr(t.map(([m,f,y])=>new U(m,f,y)),!1,"catmullrom",.43),s=[],o=[],a=[],l=[],c=fx,d=(t.length-1)*6,u=new U(1,0,0),h=new U,p=new U,g=m=>Math.sign(m)*Math.abs(m)**.76;for(let m=0;m<=d;m++){let f=m/d,y=r.getPoint(f),v=r.getTangent(Math.min(f,1-12/d));p.crossVectors(v,u).normalize(),h.crossVectors(p,v).normalize();let _=Math.min(Math.floor(m/6),t.length-2),R=T=>Gn.lerp(t[_][T],t[_+1][T],m/6-_),A=0;for(let T of n)A+=Math.exp(-(((f-T)*d/1.15)**2));for(let T=0;T<c;T++){let E=T*2*Math.PI/c,M=g(Math.cos(E)),b=g(Math.sin(E)),S=y.clone().addScaledVector(h,M*R(3)*(1-.06*A)).addScaledVector(p,b*R(4)*(1-.11*A));s.push(S.x/1e3,S.y/1e3,S.z/1e3);let k=(1-.49*Math.abs(M)**6)*(1-.42*A)*(.65+.35*Math.min(1,f*5));if(l.push(k,k,k),a.push(T/c,f*1.8),m<d){let L=m*c+T,F=m*c+(T+1)%c;o.push(L,F,L+c,F,F+c,L+c)}}}let x=new at;return x.setAttribute("position",new Ve(s,3)),x.setAttribute("uv",new Ve(a,2)),x.setAttribute("color",new Ve(l,3)),x.setIndex(o),x.computeVertexNormals(),li(i,x,e)}function bM(){let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d"),t=e.createImageData(256,256),n=913;for(let s=0;s<t.data.length;s+=4){n=Math.imul(n,1664525)+1013904223>>>0;let o=135+(n>>>25)*.9;t.data.set([o,o,o,255],s)}e.putImageData(t,0,0);let r=new Pn(i);return r.wrapS=r.wrapT=zt,r.anisotropy=4,r}function px(i){let e=bM(),t=(m,f=!1)=>new Pt({color:m,vertexColors:f,map:e,bumpMap:e,bumpScale:55e-5,roughness:.69}),n=t(7750957,!0),r=t(5779743,!0),s=t(9458227),o=t(3480597),a=t(4728604),l=new Pt({color:13014866,metalness:.6,roughness:.42}),c=Cs(13738858);Sf(i,r,[[-31,-85,44,1,1],[-24,-72,36,40,34],[-15,-58,28,48,37],[-5,-45,18,55,39],[0,-33,10,59,36],[0,-25,3,55,24],[0,-21,0,1,1]],[.34,.41]);let d=[];for(let m=0;m<4;m++){let f=new xt;i.add(f),d.push(f),f.position.set([.043,.013,-.016,-.043][m],-.029,.026);let y=[15.2,15.6,14.6,12.8][m],v=[1,1.04,.985,.9][m];f.scale.set(1,v,v);let _=Sf(f,n,[[0,-22,-9,1,1],[0,-12,2,y,19],[0,4,10,y,18],[0,22,12,y,16],[0,42,10,y,16],[0,56,3,y,15],[0,63,-12,y*.97,14],[0,65,-29,y*.94,14],[0,59,-47,y*.93,13],[0,45,-58,y*.89,13],[0,32,-61,y*.78,11],[0,25,-61,y*.52,7],[0,22,-61,y*.3,4],[0,21,-61,0,0]],[.27,.32,.51,.555,.72]),R=new xt;f.add(R);let A=_.geometry.attributes.position,T=E=>new U().fromBufferAttribute(A,E*fx+20);for(let E=12;E<47;E+=3){let M=T(E),b=T(E+1).sub(T(E-1));Is(R,c,M.x,M.y,M.z,75e-5,b.length()*.44,75e-5).quaternion.setFromUnitVectors(new U(0,1,0),b.normalize())}Tf(R)}let u=new xt;i.add(u),u.position.set(.025,-.04,-.016),Sf(u,n,[[-16,-8,12,0,0],[1,0,2,27,25],[17,14,-9,24,22],[25,34,-16,20,20],[25,54,-24,19,18],[17,72,-31,18,17],[5,82,-31,17,16],[-6,85,-28,16,15],[-14,86,-23,13,13],[-18,86,-20,9,9],[-20,86,-18.5,5,5],[-21,86,-17.75,0,0]],[.27,.38,.43]);let h=new xt;i.parent.add(h),cl(h,a,-.67,.045,1.32,.113);for(let[m,f,y,v]of[[-.083,.063,.112,s],[-.03,.065,.012,o],[-.137,.069,.014,o],[-.047,.064,.003,o],[-.118,.064,.003,o],[-.08,.065,.042,a],[-.082,.066,.026,s],[-.181,.063,.066,a],[-.214,.067,.01,o],[-.239,.065,.04,s],[-.26,.067,.008,o]])cl(h,v,m,f,y);for(let m=0;m<48;m++){let f=m*Math.PI/24;for(let y of[-.041,-.125])Is(h,c,.063*Math.sin(f),y,.063*Math.cos(f),.0027,85e-5,.0011).rotation.y=f;if(m%6===0)for(let[y,v,_]of[[.066,.0075,o],[.067,.0056,l]])Is(h,_,y*Math.sin(f),-.082,y*Math.cos(f),v,v,.0026).rotation.y=f}Tf(h);let p=new U(0,-1,0),g=new U,x=new U(-.022,-.053,.031);return m=>{h.position.copy(x).applyQuaternion(i.quaternion).add(i.position),g.set(.47,-.52,-.17).sub(h.position),h.quaternion.setFromUnitVectors(p,g.normalize()),d.forEach((f,y)=>f.rotation.x=(1-m)*(.055+y*.025)),u.rotation.x=.09*(1-m)}}var An=[-3.7,1.45,6.5,-3.7,8.12],Af=[{name:"Sweep",duration:670,side:1,lift:0,impact:.39,ready:[.46,-.04,-.64,.8,.35,.48],touch:[.92,2.05,.04],finish:[-.29,-.1,-.69,1.4,2.8,.18]},{name:"Rise",duration:790,side:-1,lift:-1,impact:.43,ready:[-.16,-.35,-.7,-.65,2.35,-.45],touch:[-.55,1.31,.43],finish:[.28,.19,-.64,-.44,.86,1.18]},{name:"Drop",duration:930,side:0,lift:1,impact:.52,ready:[.12,.26,-.57,.08,.48,1.79],touch:[.13,1.53,-.39],finish:[-.045,-.32,-.68,.25,1.85,-1.04]}];function mx(i,e,t,n,r,s,o,a){let l=new xt,c=new xt,d=new xt,u=new xt;l.position.set(An[0],0,An[2]),i.add(l,e),e.add(c),c.add(d),d.add(u);let h=new si(16770508,2.3,2.7);h.position.set(-.4,1.87,1.34),l.add(h);let p=hx(l),g=px(d);c.visible=!1;let x=new xt;l.add(x);let m=new nn(.005,.047,.006),f=new wn(.007,5,4),y=new ut({color:16768928}),v=new ut({color:13273149});for(let D=0;D<42;D++)x.add(new Qe(D%3?m:f,D%2?y:v));x.visible=!1;let _=document.createElement("div");_.id="trial",_.hidden=!0,_.innerHTML=`<div><small>Item testing</small><strong></strong>
 <span class="assessment"><label for="testingProgress">Testing progress</label><b></b>
 <progress id="testingProgress" max="3"></progress></span>
 <output aria-live="polite"></output><span class="range"></span></div>
 <footer><button id="cycle">Next item</button><button class="primary" id="swing">Sweep \xB7 Space</button><button id="rise">Rise \xB7 R</button><button id="drop">Drop \xB7 F</button><button id="leaveTrial">Leave</button></footer>`,t.append(_);let R=D=>_.querySelector("#"+D),A=_.querySelector("output"),T=_.querySelector("progress"),E=_.querySelector(".range"),M=()=>"Assessment complete \xB7 "+L[F].quality+" \xB7 Practice freely",b=!1,S=null,k=["swing","rise","drop"].map(R),L=[],F=0,O=0,N=0,X=null,G=!1,Q=Af[0],se=0;function q(){u.traverse(D=>{D.isMesh&&(D.geometry.dispose(),D.material.map?.image instanceof HTMLCanvasElement&&D.material.map.dispose(),D.material.dispose())}),u.clear(),S=null,b=!1,p.position.y=0,p.scale.y=1,p.rotation.set(0,0,0),x.visible=c.visible=!1,X=null,k.forEach(D=>D.classList.remove("acting")),_.ariaBusy="false",G=!1}function me(){T.value=O,_.querySelector(".assessment").classList.toggle("complete",O===3),_.querySelector("label").textContent=O===3?"\u2713 Tested":"Testing progress",_.querySelector("b").textContent=Math.round(O/3*100)+"%"}function ge(){q();let D=L[F];if(O=Co(D),E.textContent="",me(),R("cycle").hidden=L.length<2,k.forEach(Y=>Y.hidden=!D),_.querySelector(".assessment").hidden=!D,_.querySelector("strong").textContent=D?D.name+" \xB7 Tier "+D.tier+" \xB7 #"+D.id:"The straw knight",A.textContent=D?O===3?M():O?"Assessment in progress\u2026":"Choose an action or tap the scene.":"Forge a piece and bring it here to test.",!D)return;let{frame:I,size:B}=bf(D,n,r),z=[.83,.71,1,.53,.72][D.type]??.78;I.scale.setScalar(z/B.x),I.position.x=z*[.35,.29,.19,.27,.29][D.type],N=I.position.x+z*.47,u.add(I),se=performance.now(),c.visible=!0}function ee(){q(),_.hidden=!0,t.classList.remove("testing"),L=[]}function ne(D=0){if(L.length){if(X!==null){b&&(S=D);return}S=null,Q=Af[D],X=performance.now(),k.forEach((I,B)=>I.classList.toggle("acting",B===D)),_.ariaBusy="true",G=!1,O<3&&(A.textContent=Q.name+"\u2026"),o(!1,D)}}R("leaveTrial").onclick=ee,k.forEach((D,I)=>D.onclick=()=>ne(I)),R("cycle").onclick=()=>{L.length&&(F=(F+1)%L.length,ge())};let _e=D=>Gn.smoothstep(D,0,1),ue=new U,Me=new U,ke=new U,be=new pn,pe=new pn,ve=new Mn;return{get active(){return!_.hidden},leave:ee,swing:ne,enter(D){let I=s();I&&(L=I.items.filter(B=>B.id&&B.parts),F=Math.max(0,L.findIndex(B=>B.id===(D??I.equipped))),_.hidden=!1,t.classList.add("testing"),ge())},update(D){if(_.hidden||!L.length)return;let{duration:I,side:B,lift:z,name:Y,impact:H,ready:ie,touch:Z,finish:C}=Q,w=Math.hypot(e.position.x-An[0],e.position.z-An[2]),V=w<=1.74+N*.32,te=(V?"In range":"Move closer")+" \xB7 "+w.toFixed(1)+" m \xB7 "+(matchMedia("(pointer:coarse)").matches?"Drag stick":"WASD")+" to move";E.textContent!==te&&(E.textContent=te),E.classList.toggle("far",!V);let re=X===null?0:Math.min(1,Math.max(0,(D-X)/I));if(!b&&re>=H)if(b=!0,X=D-H*I,re=H,G=V,G){let Pe=O===2;O<3&&(L[F].trialHits=++O,a(),me()),A.textContent=O===3?M():Y+" strike \xB7 Assessment in progress\u2026",o(!0,Af.indexOf(Q),Pe)}else A.textContent=O===3?M():"Out of range \xB7 Move closer";let ae=D*.0023,Re=_e((D-se)/360),j=Math.min(.31,.31*e.aspect);d.position.set(j+.006*Math.sin(ae),-.162+.009*Math.cos(ae),-.72),d.rotation.set(.04,.32+.02*Math.cos(ae),1.54+.025*Math.sin(ae),"YXZ");let de=_e(re/(H-.18)),Ie=_e((re-H+.18)/.18),he=_e((re-H-.045)/.205),we=_e((re-H-.25)/(.75-H)),Fe=de*(1-we);if(Fe>0){let Pe=Math.min(1,e.aspect+.18);ue.set(ie[0]*Pe,ie[1],ie[2]),pe.setFromEuler(ve.set(ie[3],ie[4],ie[5],"YXZ")),be.setFromEuler(ve.set(Z[0],Z[1],Z[2],"YXZ")),ke.set(An[0],1.28,An[2]+.31),e.worldToLocal(ke),ke.z=Math.max(ke.z,-(1.43+N*.32)),Me.set(-N,0,0).applyQuaternion(be),ue.lerp(ke.add(Me),Ie),pe.slerp(be,Ie),ke.set(C[0]*Pe,C[1],C[2]),ue.lerp(ke,he),pe.slerp(be.setFromEuler(ve.set(C[3],C[4],C[5],"YXZ")),he),d.position.lerp(ue,Fe),d.quaternion.slerp(pe,Fe)}if(d.position.y-=.32*(1-Re)*(1-Fe),g(.3+.65*Fe+.05*Math.sin(ae)),G){let Pe=Math.min(1,(re-H)/(1-H)),Ee=Math.sin(Pe*10)*(1-Pe)**2;p.rotation.set(-(.1+.06*z)*Ee,-B*.26*Ee,B*.085*Ee),p.position.y=-z*.12*Ee,p.scale.y=1-Math.max(z,0)*.045*Ee,d.position.z+=.08*Ee,x.visible=Pe<1,x.children.forEach((Ye,Le)=>{Ye.position.set(Pe*(.55*Math.sin(Le*7)-B*.47),1.28+Pe*(.98+Math.cos(Le*7)-z*.68)-1.64*Pe*Pe,.32+Pe*(Le%7)*.093),Ye.rotation.set(Pe*11,Le,Le+Pe*9),Ye.scale.setScalar(1-Pe)})}re>=1&&(X=null,k.forEach(Pe=>Pe.classList.remove("acting")),_.ariaBusy="false",G=b=!1,S!==null&&ne(S))}}}function _M(i){let e=i.createBuffer(1,Math.ceil(i.sampleRate*.32),i.sampleRate),t=e.getChannelData(0),n=.075+Math.random()*.035,r=0,s=0,o=0,a=0,l=0,c=g=>1-Math.exp(-Math.PI*2*g/i.sampleRate),d=c(174+Math.random()*68),u=c(126),h=c(470+Math.random()*100);for(let g=0;g<t.length;g++){let x=g/i.sampleRate,m=Math.random()*2-1;r+=(m-r)*d,s+=(r-s)*u,o+=(m-o)*h,a+=(o-a)*h;let f=(1-Math.exp(-x*74))*Math.exp(-x*17),y=Math.exp(-(((x-n)/.054)**2)),v=Math.min(1,x/.01,(t.length-g-1)/(.045*i.sampleRate));t[g]=v*(s*(f*2.5+.48*y)+(a-r)*(.19*y+.34*f)),l=Math.max(l,Math.abs(t[g]))}let p=(.057+Math.random()*.012)/l;for(let g=0;g<t.length;g++)t[g]*=p;return e}function gx(i){let e,t,n,r=0,s=0,o,a,l,c=18,d=9,u=[],h,p,g=6;function x(){if(!i()||!window.AudioContext)return;if(e){e.state==="suspended"&&e.resume();return}e=new AudioContext;let v=e.createBuffer(1,e.sampleRate*7,e.sampleRate),_=v.getChannelData(0),R=e.createBuffer(1,v.length,e.sampleRate),A=R.getChannelData(0),T=0,E=0;for(let F=0;F<_.length;F++){let O=Math.random()*2-1;Math.random()<69e-6&&(E=.25+Math.random()*.62),E*=.993,T=T*.975+O*.025,A[F]=T,_[F]=O*(.011+E)}o=e.createStereoPanner(),o.connect(e.destination),a=e.createStereoPanner(),a.connect(e.destination);function M(F,O=o){let N=e.createBufferSource();N.buffer=F,N.loop=!0;let X=e.createGain();return X.gain.value=0,N.connect(X),X.connect(O),N.start(),X}t=M(v),n=M(R);let b=e.createBiquadFilter();b.type="lowpass",b.frequency.value=510,b.Q.value=1.4,b.connect(a),l=M(R,b);for(let F=0;F<10;F++)u.push(_M(e));h=e.createGain(),h.gain.value=0,h.connect(a),p=e.createBuffer(1,e.sampleRate,e.sampleRate);let S=p.getChannelData(0),k=0,L=0;for(let F=0;F<S.length;F++){let O=F/e.sampleRate,N=O<.49?O:O-.49,X=(O<.49?107:91)+32*Math.sin(N*10)-48*N+3*Math.sin(94*N);k+=Math.PI*2*X/e.sampleRate,L=.81*L+.19*(Math.random()*2-1);let G=Math.sin(Math.PI*Math.min(1,N/.34))**2,Q=.13*Math.sin(k*2)+.21*Math.sin(k*4)+.08*Math.sin(k*5);S[F]=G*(Q*(.36+.64*Math.max(0,Math.sin(k)))+L*.34)}}function m(v=0,_=0){e&&(!v||!i()||document.hidden)&&l.gain.setTargetAtTime(0,e.currentTime,.08),e&&n.gain.setTargetAtTime(i()&&!document.hidden?_:0,e.currentTime,.11),e&&(!v||!i()||document.hidden)&&h.gain.setTargetAtTime(0,e.currentTime,.04),e&&t.gain.setTargetAtTime(i()&&!document.hidden?v:0,e.currentTime,.065)}document.addEventListener("visibilitychange",()=>m());function f(v,_,R,A,T){if(!e||(m(.045+.38/(1+v),.064*Math.max(0,Math.min(1,(3.4-v)/1.8))**2),!i()||document.hidden))return;let E=e.currentTime;function M(k,L,F){k.pan.setTargetAtTime(.81*(L*Math.cos(T)-F*Math.sin(T))/Math.max(1,Math.hypot(L,F)),E,.12)}if(M(o,-R,-3.2-A),M(a,5-R,-2-A),l.gain.setTargetAtTime((.016+.008*Math.sin(E*.48)+.005*Math.sin(E*.79))/(1+.13*Math.hypot(5-R,-2-A)),E,.32),E>c){for(let[k,L,F]of[[246,.18,3],[493,.14,2.3],[589,.073,1.6],[1011,.045,.7]]){let O=e.createOscillator(),N=e.createGain();O.frequency.value=k,N.gain.setValueAtTime(0,E),N.gain.linearRampToValueAtTime(L,E+.022),N.gain.exponentialRampToValueAtTime(1e-4,E+F),O.connect(N),N.connect(h),O.start(E),O.stop(E+F)}c=E+62+Math.random()*48}if(E>d){let k=e.createOscillator(),L=e.createGain();k.type="triangle",k.frequency.setValueAtTime(172,E),k.frequency.exponentialRampToValueAtTime(99+Math.random()*28,E+.41),L.gain.setValueAtTime(0,E),L.gain.linearRampToValueAtTime(.045,E+.11),L.gain.linearRampToValueAtTime(0,E+.49),k.connect(L),L.connect(t),k.start(),k.stop(E+.51),d=E+15+Math.random()*27}if(h.gain.setTargetAtTime(Math.max(.004,Math.min(.051,(v-4)*.006)),e.currentTime,.16),e.currentTime>=g&&v>7.5){let k=e.createBufferSource();k.buffer=p,k.playbackRate.value=.79+Math.random()*.29,k.connect(h),k.start(),g=e.currentTime+23+Math.random()*26}if(!_||E<r)return;let b=e.createBufferSource(),S=e.createStereoPanner();S.pan.value=s%2?.11:-.11,b.buffer=u[s++%u.length],b.playbackRate.value=.94+.1*Math.random(),b.connect(S).connect(e.destination),b.start(),r=E+.2}function y(v,_,R=!1){if(x(),!e||!i())return;let A=e.createBuffer(1,Math.ceil(e.sampleRate*.35),e.sampleRate),T=A.getChannelData(0),E=0;for(let b=0;b<T.length;b++){let S=b/e.sampleRate;E+=.23*(Math.random()*2-1-E);let k=Math.sin((104-_*11)*6.28*S+3*(1-Math.exp(-80*S)));T[b]=v?(k*.22+E*.45)*Math.exp(-21*S):E*.18*Math.sin(S*9)**2}let M=e.createBufferSource();if(M.buffer=A,M.playbackRate.value=1.1-_*.1,M.connect(e.destination),M.start(),R)for(let[b,S]of[392,493.88,587.33].entries()){let k=e.createOscillator(),L=e.createGain(),F=e.currentTime+.09+b*.08;k.frequency.value=S,L.gain.setValueAtTime(0,F),L.gain.linearRampToValueAtTime(.042,F+.012),L.gain.exponentialRampToValueAtTime(1e-4,F+.7),k.connect(L).connect(e.destination),k.start(F),k.stop(F+.71)}}return{start:x,volume:m,update:f,trial:y}}var $d=class extends _i{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new kf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new Xf(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Gf(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new qf(t)}),this.register(function(t){return new Yf(t)})}load(e,t,n,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ji.extractUrlBase(e);o=ji.resolveURL(c,this.path)}else o=ji.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new fo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(d){t(d),s.manager.itemEnd(e)},a)}catch(d){a(d)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===_x){try{o[ct.KHR_BINARY_GLTF]=new $f(e)}catch(u){r&&r(u);return}s=JSON.parse(o[ct.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new tp(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){let u=this.pluginCallbacks[d](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let d=0;d<s.extensionsUsed.length;++d){let u=s.extensionsUsed[d],h=s.extensionsRequired||[];switch(u){case ct.KHR_MATERIALS_UNLIT:o[u]=new Pf;break;case ct.KHR_DRACO_MESH_COMPRESSION:o[u]=new Zf(s,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:o[u]=new jf;break;case ct.KHR_MESH_QUANTIZATION:o[u]=new Kf;break;default:h.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function MM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},If=class{constructor(e){this.parser=e,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,d=new Ge(16777215);l.color!==void 0&&d.setRGB(l.color[0],l.color[1],l.color[2],en);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Wa(d),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new si(d),c.distance=u;break;case"spot":c=new Va(d),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),sr(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Pf=class{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return ut}extendParams(e,t,n){let r=[];e.color=new Ge(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],en),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,lt))}return Promise.all(r)}},Lf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},kf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ye(a,a)}return Promise.all(s)}},Df=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Nf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},Uf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Ge(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],en)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,lt)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},Ff=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},Bf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ge().setRGB(a[0],a[1],a[2],en),Promise.all(s)}},Of=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},zf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ge().setRGB(a[0],a[1],a[2],en),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,lt)),Promise.all(s)}},Hf=class{constructor(e){this.parser=e,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},Gf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Sn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},Vf=class{constructor(e){this.parser=e,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Wf=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Xf=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},qf=class{constructor(e){this.name=ct.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=r.byteOffset||0,c=r.byteLength||0,d=r.count,u=r.byteStride,h=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(d,u,h,r.mode,r.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(d*u);return o.decodeGltfBuffer(new Uint8Array(p),d,u,h,r.mode,r.filter),p})})}else return null}},Yf=class{constructor(e){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==qn.TRIANGLES&&c.mode!==qn.TRIANGLE_STRIP&&c.mode!==qn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(d=>(l[c]=d,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let d=c.pop(),u=d.isGroup?d.children:[d],h=c[0].count,p=[];for(let g of u){let x=new tt,m=new U,f=new pn,y=new U(1,1,1),v=new Ma(g.geometry,g.material,h);for(let _=0;_<h;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&f.fromBufferAttribute(l.ROTATION,_),l.SCALE&&y.fromBufferAttribute(l.SCALE,_),v.setMatrixAt(_,x.compose(m,f,y));for(let _ in l)if(_==="_COLOR_0"){let R=l[_];v.instanceColor=new Sr(R.array,R.itemSize,R.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,l[_]);St.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),p.push(v)}return d.isGroup?(d.clear(),d.add(...p),d):p[0]}))}},_x="glTF",dl=12,xx={JSON:1313821514,BIN:5130562},$f=class{constructor(e){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,dl),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==_x)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-dl,s=new DataView(e,dl),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===xx.JSON){let c=new Uint8Array(e,dl+o,a);this.content=n.decode(c)}else if(l===xx.BIN){let c=dl+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Zf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let d in o){let u=Qf[d]||d.toLowerCase();a[u]=o[d]}for(let d in e.attributes){let u=Qf[d]||d.toLowerCase();if(o[d]!==void 0){let h=n.accessors[e.attributes[d]],p=Po[h.componentType];c[u]=p.name,l[u]=h.normalized===!0}}return t.getDependency("bufferView",s).then(function(d){return new Promise(function(u,h){r.decodeDracoFile(d,function(p){for(let g in p.attributes){let x=p.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}u(p)},a,c,en,h)})})}},jf=class{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Kf=class{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}},Zd=class extends Yi{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,d=r-t,u=(n-t)/d,h=u*u,p=h*u,g=e*c,x=g-c,m=-2*p+3*h,f=p-h,y=1-m,v=f-h+u;for(let _=0;_!==a;_++){let R=o[x+_+a],A=o[x+_+l]*d,T=o[g+_+a],E=o[g+_]*d;s[_]=y*R+v*A+m*T+f*E}return s}},wM=new pn,Jf=class extends Zd{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return wM.fromArray(s).normalize().toArray(s),s}},qn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Po={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},vx={9728:Qt,9729:fn,9984:Yc,9985:mo,9986:vs,9987:oi},yx={33071:mi,33648:_r,10497:zt},Ef={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Qf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Lr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},SM={CUBICSPLINE:void 0,LINEAR:ns,STEP:ts},Rf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function TM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Pt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ii})),i.DefaultMaterial}function Ps(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function sr(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function AM(i,e,t){let n=!1,r=!1,s=!1;for(let c=0,d=e.length;c<d;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,d=e.length;c<d;c++){let u=e[c];if(n){let h=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(h)}if(r){let h=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(h)}if(s){let h=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let d=c[0],u=c[1],h=c[2];return n&&(i.morphAttributes.position=d),r&&(i.morphAttributes.normal=u),s&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function EM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function RM(i){let e,t=i.extensions&&i.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Cf(t.attributes):e=i.indices+":"+Cf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+Cf(i.targets[n]);return e}function Cf(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function ep(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function CM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var IM=new tt,tp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new MM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);r=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&o<98?this.textureLoader=new Zt(this.options.manager):this.textureLoader=new Xa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new fo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return Ps(s,a,r),sr(a,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,d]of o.children.entries())s(d,a.children[c])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){n.load(ji.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=Ef[r.type],a=Po[r.componentType],l=r.normalized===!0,c=new a(r.count*o);return Promise.resolve(new Dt(c,o,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=Ef[r.type],c=Po[r.componentType],d=c.BYTES_PER_ELEMENT,u=d*l,h=r.byteOffset||0,p=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,x,m;if(p&&p!==u){let f=Math.floor(h/p),y="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+f+":"+r.count,v=t.cache.get(y);v||(x=new c(a,f*p,r.count*p/d),v=new as(x,p/d),t.cache.add(y,v)),m=new Mr(v,l,h%p/d,g)}else a===null?x=new c(r.count*l):x=new c(a,h,r.count*l),m=new Dt(x,l,g);if(r.sparse!==void 0){let f=Ef.SCALAR,y=Po[r.sparse.indices.componentType],v=r.sparse.indices.byteOffset||0,_=r.sparse.values.byteOffset||0,R=new y(o[1],v,r.sparse.count*f),A=new c(o[2],_,r.sparse.count*l);a!==null&&(m=new Dt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,E=R.length;T<E;T++){let M=R[T];if(m.setX(M,A[T*l]),l>=2&&m.setY(M,A[T*l+1]),l>=3&&m.setZ(M,A[T*l+2]),l>=4&&m.setW(M,A[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let r=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(d){d.flipY=!1,d.name=o.name||a.name||"",d.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(d.name=a.uri);let h=(s.samplers||{})[o.sampler]||{};return d.magFilter=vx[h.magFilter]||fn,d.minFilter=vx[h.minFilter]||oi,d.wrapS=yx[h.wrapS]||zt,d.wrapT=yx[h.wrapT]||zt,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==Qt&&d.minFilter!==fn,r.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=r.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let h=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(h),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let d=Promise.resolve(l).then(function(u){return new Promise(function(h,p){let g=h;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Ht(x);m.needsUpdate=!0,h(m)}),t.load(ji.resolveURL(u,s.path),g,void 0,p)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),sr(u,o),u.userData.mimeType=o.mimeType||CM(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=d,d}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[ct.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ri,an.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new co,an.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(r||s||o){let a="ClonedMaterial:"+n.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Pt}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],o,a={},l=s.extensions||{},c=[];if(l[ct.KHR_MATERIALS_UNLIT]){let u=r[ct.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,t))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new Ge(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let h=u.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],en),a.opacity=h[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,lt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Rt);let d=s.alphaMode||Rf.OPAQUE;if(d===Rf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,d===Rf.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==ut&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new ye(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==ut&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==ut){let u=s.emissiveFactor;a.emissive=new Ge().setRGB(u[0],u[1],u[2],en)}return s.emissiveTexture!==void 0&&o!==ut&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,lt)),Promise.all(c).then(function(){let u=new o(a);return s.name&&(u.name=s.name),sr(u,s),t.associations.set(u,{materials:e}),s.extensions&&Ps(r,u,s),u})}createUniqueName(e){let t=wt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(a){return n[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return bx(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],d=RM(c),u=r[d];if(u)o.push(u.promise);else{let h;c.extensions&&c.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?h=s(c):h=bx(new at,c,t),r[d]={primitive:c,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let d=o[l].material===void 0?TM(this.cache):this.getDependency("material",o[l].material);a.push(d)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),d=l[l.length-1],u=[];for(let p=0,g=d.length;p<g;p++){let x=d[p],m=o[p],f,y=c[p];if(m.mode===qn.TRIANGLES||m.mode===qn.TRIANGLE_STRIP||m.mode===qn.TRIANGLE_FAN||m.mode===void 0)f=s.isSkinnedMesh===!0?new ba(x,y):new Qe(x,y),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===qn.TRIANGLE_STRIP?f.geometry=wf(f.geometry,Ja):m.mode===qn.TRIANGLE_FAN&&(f.geometry=wf(f.geometry,yo));else if(m.mode===qn.LINES)f=new wa(x,y);else if(m.mode===qn.LINE_STRIP)f=new ds(x,y);else if(m.mode===qn.LINE_LOOP)f=new Sa(x,y);else if(m.mode===qn.POINTS)f=new xi(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&EM(f,s),f.name=t.createUniqueName(s.name||"mesh_"+e),sr(f,s),m.extensions&&Ps(r,f,m),t.assignFinalMaterial(f),u.push(f)}for(let p=0,g=u.length;p<g;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return s.extensions&&Ps(r,u[0],s),u[0];let h=new xt;s.extensions&&Ps(r,h,s),t.associations.set(h,{meshes:e});for(let p=0,g=u.length;p<g;p++)h.add(u[p]);return h})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Bt(Gn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new kn(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),sr(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),o=r,a=[],l=[];for(let c=0,d=o.length;c<d;c++){let u=o[c];if(u){a.push(u);let h=new tt;s!==null&&h.fromArray(s.array,c*16),l.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new _a(a,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],l=[],c=[],d=[];for(let u=0,h=r.channels.length;u<h;u++){let p=r.channels[u],g=r.samplers[p.sampler],x=p.target,m=x.node,f=r.parameters!==void 0?r.parameters[g.input]:g.input,y=r.parameters!==void 0?r.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",f)),l.push(this.getDependency("accessor",y)),c.push(g),d.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(d)]).then(function(u){let h=u[0],p=u[1],g=u[2],x=u[3],m=u[4],f=[];for(let y=0,v=h.length;y<v;y++){let _=h[y],R=p[y],A=g[y],T=x[y],E=m[y];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let M=n._createAnimationTracks(_,R,A,T,E);if(M)for(let b=0;b<M.length;b++)f.push(M[b])}return new za(s,void 0,f)})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=r.weights.length;l<c;l++)a.morphTargetInfluences[l]=r.weights[l]}),o})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=r.children||[];for(let c=0,d=a.length;c<d;c++)o.push(n.getDependency("node",a[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let d=c[0],u=c[1],h=c[2];h!==null&&d.traverse(function(p){p.isSkinnedMesh&&p.bind(h,IM)});for(let p=0,g=u.length;p<g;p++)d.add(u[p]);return d})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let d;if(s.isBone===!0?d=new ao:c.length>1?d=new xt:c.length===1?d=c[0]:d=new St,d!==c[0])for(let u=0,h=c.length;u<h;u++)d.add(c[u]);if(s.name&&(d.userData.name=s.name,d.name=o),sr(d,s),s.extensions&&Ps(n,d,s),s.matrix!==void 0){let u=new tt;u.fromArray(s.matrix),d.applyMatrix4(u)}else s.translation!==void 0&&d.position.fromArray(s.translation),s.rotation!==void 0&&d.quaternion.fromArray(s.rotation),s.scale!==void 0&&d.scale.fromArray(s.scale);return r.associations.has(d)||r.associations.set(d,{}),r.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new xt;n.name&&(s.name=r.createUniqueName(n.name)),sr(s,n),n.extensions&&Ps(t,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(r.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let d=0,u=l.length;d<u;d++)s.add(l[d]);let c=d=>{let u=new Map;for(let[h,p]of r.associations)(h instanceof an||h instanceof Ht)&&u.set(h,p);return d.traverse(h=>{let p=r.associations.get(h);p!=null&&u.set(h,p)}),u};return r.associations=c(s),s})}_createAnimationTracks(e,t,n,r,s){let o=[],a=e.name?e.name:e.uuid,l=[];Lr[s.path]===Lr.weights?e.traverse(function(h){h.morphTargetInfluences&&l.push(h.name?h.name:h.uuid)}):l.push(a);let c;switch(Lr[s.path]){case Lr.weights:c=vi;break;case Lr.rotation:c=yi;break;case Lr.translation:case Lr.scale:c=bi;break;default:n.itemSize===1?c=vi:c=bi;break}let d=r.interpolation!==void 0?SM[r.interpolation]:ns,u=this._getArrayFromAccessor(n);for(let h=0,p=l.length;h<p;h++){let g=new c(l[h]+"."+Lr[s.path],t.array,u,d);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ep(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof yi?Jf:Zd;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function PM(i,e,t){let n=e.attributes,r=new tn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(r.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),a.normalized){let d=ep(Po[a.componentType]);r.min.multiplyScalar(d),r.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new U,l=new U;for(let c=0,d=s.length;c<d;c++){let u=s[c];if(u.POSITION!==void 0){let h=t.json.accessors[u.POSITION],p=h.min,g=h.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),h.normalized){let x=ep(Po[h.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}i.boundingBox=r;let o=new _n;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function bx(i,e,t){let n=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Qf[o]||o.toLowerCase();a in i.attributes||r.push(s(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});r.push(o)}return dt.workingColorSpace!==en&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),sr(i,e),PM(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?AM(i,e.targets,t):i})}function Mx(i,e,t){let n=new Zt;function r(c){let d=n.load("textures/"+c+".jpg");return d.wrapS=d.wrapT=zt,d.anisotropy=4,d}t.normalMap=r("wood_normal"),t.normalScale.setScalar(.68),t.roughnessMap=r("wood_rough"),t.bumpMap=null;let s=r("rock_ao");s.channel=0;let o=new Pt({vertexColors:!0,map:r("rock_diff"),normalMap:r("rock_nor_gl"),roughnessMap:r("rock_rough"),aoMap:s,aoMapIntensity:.86});o.map.colorSpace=lt;let a=new Pt({vertexColors:!0,roughness:.44}),l=new Pt({vertexColors:!0,roughness:1,bumpMap:o.map,bumpScale:.002});new $d().load("textures/workshop.glb",({scene:c})=>{c.traverse(d=>{d instanceof Qe&&(d.material=d.name==="Gritstone"?o:d.name==="Clay"?a:l)}),i.add(c),e.visible=!1},void 0,()=>console.warn("Workshop masonry unavailable, retaining iron hood"))}function wx({box:i,cyl:e,piece:t,timber:n,metal:r,iron:s,beam:o,oak:a,brick:l,rand:c,software:d,lit:u,halo:h}){let p=Math.PI;for(let m of[-1,1]){for(let f of[-4.24,4.26])for(let y of[m*1.74,m*5]){let v=Math.abs(y)>3?-m:m;i(y+v*.54,2.85,f,.168,1.42,.156,n,o,.014,0,-v*.79),i(y,3.34,f,.154,.149,.39,n,a,.012);for(let _ of[2.48,3.26])e(y,_,f,.027,.027,.29,n,a,p/2,0,9)}for(let f of[2])i(m*4.94,1.69,f,.185,3.39,.17,n,o,.012),i(m*4.51,2.82,f,.16,1.36,.14,n,o,.012,0,m*.78);for(let f=0;f<8;f++)i(m*(1.99+f*.178),1.21,4.47,.173,2.34,.081,n,f%3?o:a,.008);for(let f of[.42,1.98]){i(m*2.56,f,4.53,1.48,.104,.052,r,s,.009),e(m*1.82,f,4.52,.048,.048,.25);for(let y=0;y<6;y++)e(m*(1.99+.223*y),f,4.57,.023,.023,.036,r,8615015,p/2,0,8)}if(i(m*2.61,1.18,4.54,.124,1.86,.058,n,o,.009,0,-m*.72),m<0)for(let f of[1.08,2.96])i(3.36,f,-4.29,3.31,.155,.28,n,o,.013),i(5,f,-2.14,.28,.155,4.12,n,o,.013);i(3.33+m*.87,2.01,-4.29,.093,1.87,.14,n,o,.008),i(5,2.01,-2.12+m*.96,.13,1.87,.105,n,o,.009)}for(let m=0;m<17;m++){let f=1.92+m*.18;i(f,2.69,-4.26,.023,.48,.029,r,s,0,0,m%2?.39:-.39)}i(3.35,2.46,-4.29,3.28,.067,.13,n,o);for(let m of[1.52,2.12]){i(4.78,m,1.64,.42,.118,2.91,n,a,.012);for(let f of[.44,2.78])i(4.81,m-.18,f,.067,.41,.088,n,o,.007,0,-.81)}let g=new Ot(1.74,1.38,36,26),x=g.attributes.position;for(let m=0;m<x.count;m++){let f=x.getX(m),y=x.getY(m),v=Math.max(0,Math.abs(f)-.56);x.setXYZ(m,Math.sign(f)*(Math.min(.56,Math.abs(f))+.09*Math.sin(v*5))+.009*Math.cos(27*y),.74-v*.84+.015*Math.sin(21*f+2*Math.sin(y*5))+.007*Math.sin(39*y+5*f),-y+.022*Math.sin(9*f))}if(g.computeVertexNormals(),t(g,l,3625042,4.29,0,1.56),!d){for(let m of[-1,1]){let f=m*1.52,y=-2.04;for(let v=0;v<12;v++)t(new rn(.041,.009,5,12).scale(.78,1.55,1),r,s,f,3.17-v*.102,y,0,v%2?1.48:.14);t(new rn(.081,.014,7,18,4.85),r,s,f,1.905,y,0,.33,1.57)}for(let m of[-1,1]){for(let f=0;f<4;f++)i(4.11,.09+f*.119,2.9+m*.29,.92,.11,.04,n,o,.006),i(4.11+m*.44,.09+f*.119,2.9,.05,.11,.56,n,a,.006);for(let f of[-1,1]){i(4.11+m*.39,.27,2.9+f*.323,.076,.53,.038,n,a,.006);for(let y of[.09,.45])e(4.11+m*.39,y,2.9+f*.345,.014,.014,.014,r,s,p/2,0,7)}}for(let m=0;m<18;m++)t(new rn(.221+m*.003,.013,5,28),n,m%2?a:o,3.59,.027+m*.023,-3.45,p/2);for(let m=0;m<16;m++){let f=m*p/8;i(3.59+.25*Math.sin(f),.22,-3.45+.25*Math.cos(f),.016,.44,.019,n,a,0,f,0,.13)}for(let m of[3.92,4.05,4.17]){let f=.11+c()*.14;e(m,.94+f/2,-3.4,.033,.041,f,l,16505244),e(m,.965+f,-3.4,.001,.014,.057,u,16767107),h(m,.965+f,-3.4,.24,16758360,.46)}}}function Sx(i,e){let t={value:0};for(let[o,a]of[[2.18,.68],[3.26,1.37],[4.5,.72]]){let l=new Qe(new Ot(1,1),new Gt({side:Rt,transparent:!0,depthWrite:!1,blending:Ji,uniforms:{origin:{value:o},width:{value:a},time:t},vertexShader:`uniform float origin,width; varying vec2 v; varying float fade;
       void main(){
         v=uv;
         vec3 p=vec3(origin+(uv.x-.5)*width*(2.-uv.y)-2.4*(1.-uv.y),.04+2.84*uv.y,-.62-3.59*uv.y);
         fade=smoothstep(.0,.8,abs(dot(cameraPosition-p,normalize(vec3(0.,3.59,2.84)))));
         gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
       }`,fragmentShader:`varying vec2 v; varying float fade; uniform float time;
       void main(){
         float a=sin(3.14159*v.x)*smoothstep(0.,.62,v.y)*(1.-smoothstep(.92,1.,v.y));
         a*=.82+.11*sin(39.*v.x)+.07*sin(11.*v.x+time*.42);
         gl_FragColor=vec4(.74,.82,1.,.069*a*fade);
       }`}));l.frustumCulled=!1,i.add(l)}let n=new at,r=new Ve(new Float32Array(72),3);n.setAttribute("position",r);let s=new xi(n,new ri({size:.59,map:e,transparent:!0,opacity:.12,color:11773082,depthWrite:!1}));return s.frustumCulled=!1,i.add(s),o=>{t.value=o;for(let a=0;a<24;a++){let l=(o*.39+a*.618)%1;r.setXYZ(a,(1-l*.64)*.75*Math.sin(a*5)+.1*Math.sin(o+l*7),1.02+l*1.34,-3.08-.31*l)}r.needsUpdate=!0}}function Tx({shadow:i,piece:e,software:t,box:n,cyl:r,timber:s,beam:o,oak:a,metal:l,iron:c,brick:d,brass:u,lump:h,rand:p}){let g=Math.PI;function x(f,y){i(f,y,3.6,1.95);for(let v of[-1,1]){for(let _ of[-1,1])n(f+.96*v,.43,y+_*.31,.125,.86,.125,s,o,.01),i(f+.96*v,y+_*.31,.51,.51);n(f,.73,y+v*.32,2.16,.17,.09,s,o),n(f+.96*v,.28,y,.1,.12,.81)}for(let v of[-1,1]){n(f+.731*v,.52,y,.082,.76,.094,s,o,.009,0,v*.72);for(let _=-2;_<=2;_++)r(f+.96*v,.932,y+_*.193,.013,.014,.005,l,c,0,0,8)}n(f,.22,y,2.11,.1,.11);for(let v=-2;v<=2;v++)n(f,.87,y+v*.193,2.32,.125,.19,s,a,.009);for(let v of[-1,1])r(f+.96*v,.74,y+.38,.025,.025,.04,l,c,g/2)}function m(f,y,v=1){if(i(f,y,1.46*v,1.46*v),!t){for(let _=0;_<20;_++){let R=new Ar;R.moveTo(.36,0),R.bezierCurveTo(.45,.28,.45,.64,.36,.92),R.lineTo(.336,.92),R.bezierCurveTo(.426,.64,.426,.28,.336,0),R.closePath();let A=R.getPoints(5).map(E=>E.multiplyScalar(v)),T=new qi(A,2,_*g/10,g/10-.006);e(T,s,[10777161,12158553,9856061,9066292,11631700][_%5],f,0,y)}for(let[_,R]of[[.09,.386],[.36,.428],[.57,.428],[.83,.386]]){r(f,_*v,y,(R+.011)*v,(R+.011)*v,.048*v,l,c,0,0,40);for(let A=0;A<10;A++)e(new fs(.014*v),l,8681063,f+v*(R+.01)*Math.cos(.628*A),_*v,y+v*(R+.01)*Math.sin(.628*A))}for(let _=-3;_<=3;_++)n(f+_*.095*v,.91*v,y,.093*v,.029*v,2*v*Math.sqrt(.335**2-(_*.095)**2),s,o,.004);return}r(f,.23*v,y,.434*v,.369*v,.46*v,s,o,0,0,14),r(f,.69*v,y,.37*v,.434*v,.46*v,s,a,0,0,14);for(let _ of[.09,.36,.57,.84]){let R=(_>.2&&_<.7?.438:.398)*v;r(f,_*v,y,R,R,.062*v,l,c,0,0,14)}r(f,.923*v,y,.357*v,.357*v,.02,s,o)}x(-3.25,-3.65),x(3.25,-3.65),m(-4.45,-2.74),m(-4.34,-1.78,.84),x(3.73,2.9),n(3.73,.942,2.9,2.21,.014,.85,d,6104348);for(let f of[2.5,3.3])n(3.73,.952,f,2.2,.006,.014,l,u);for(let f of[1.52,2.12])n(4.99,f,1.63,.1,.125,2.95,s,o);n(-4.57,.87,.54,.78,.125,1.24,s,a);for(let f of[-4.83,-4.31])for(let y of[.04,1.05])n(f,.42,y,.09,.85,.09,s,o);n(-4.57,.65,.54,.75,.15,1.13,s,o);for(let f=0;f<4;f++)for(let y=0;y<5-f;y++){let v=-4.1+y*.19+f*.09,_=-3.53+p()*.15;r(v,1.02+f*.16,_,.097,.094,.67,s,o,g/2,0,9),r(v,1.02+f*.16,_+.338,.082,.082,.01,s,13345139,g/2,0,9)}for(let f of[-1,1])n(-2.76+f*.38,1.06,-3.61,.049,.26,.74),n(-2.76,1.06,-3.61+f*.36,.8,.26,.045);for(let f=0;f<35;f++)h(-3.03+p()*.54,1.19+p()*.1,-3.87+p()*.51,.104,.113,.098,d,p()<.5?3289907:6841185);for(let f=0;f<3;f++)n(-3.05,1.92+f*.33,-4.17,2.12,.137,.081,s,o);for(let f=0;f<7;f++){let y=-3.96+f*.282,v=1.95+p()*.25;r(y,v,-4.03,.022,.025,.7,s,a),n(y,v+.31,-4.03,.216,.131,.12,l,c,.015),r(y,2.25,-4.07,.015,.015,.19,l,u,g/2)}}function hl(i){return()=>(i=i*16807%2147483647,i/2147483647)}function ul(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"));let r=new Pn(n);return r.wrapS=r.wrapT=zt,r.anisotropy=4,r}function Ax(){let i=hl(321),e=Float32Array.from({length:65536},()=>i()-.5);function t(u,h,p){u*=p,h*=p;let g=Math.floor(u),x=Math.floor(h),m=g&p-1,f=g+1&p-1,y=(x&p-1)*256,v=(x+1&p-1)*256;return u-=g,h-=x,u=u*u*(3-2*u),h=h*h*(3-2*h),(e[m+y]*(1-u)+e[f+y]*u)*(1-h)+(e[m+v]*(1-u)+e[f+v]*u)*h}let n=ul(512,512,u=>{let h=u.createImageData(512,512);for(let p=0;p<512*512;p++){let g=p%512/512,x=(p>>9)/512,m=t(g,x,4)*.4+t(g,x,8)*.3+t(g,x,16)*.19,f=t(g,x,32)*.2+t(g,x,64)*.16+t(g,x,128)*.22,v=(.68+m+f+t(g,x,256)*.27+(i()-.5)*.27)*255;h.data.set([v,v,v,255],p*4)}u.putImageData(h,0,0);for(let p=0;p<3300;p++){u.strokeStyle=i()<.5?"#140d0744":"#fff5dc27",u.lineWidth=i()*1.4;let g=i()*512,x=i()*512;u.beginPath(),u.moveTo(g,x),u.lineTo(g+4*i(),x+(i()-.5)*3),u.stroke()}}),r=new Pt({roughness:.84,vertexColors:!0}),s=new Pt({map:n,bumpMap:n,bumpScale:.004,roughness:.92,vertexColors:!0}),o=new Pt({bumpMap:n,bumpScale:.0015,roughnessMap:n,roughness:.69,metalness:.74,vertexColors:!0}),a=new ps({vertexColors:!0}),l=new ut({vertexColors:!0}),c=ul(128,128,u=>{let h=u.createRadialGradient(64,64,0,64,64,64);h.addColorStop(0,"#000f"),h.addColorStop(.46,"#000b"),h.addColorStop(1,"#0000"),u.fillStyle=h,u.fillRect(0,0,128,128)}),d=ul(128,128,u=>{let h=u.createRadialGradient(64,64,0,64,64,64);for(let[p,g]of[[0,1],[.12,.65],[.36,.21],[.66,.06],[1,0]])h.addColorStop(p,"rgba(255,255,255,"+g+")");u.fillStyle=h,u.fillRect(0,0,128,128)});return{timber:r,brick:s,metal:o,flat:a,lit:l,shade:c,glow:d}}function Ex(i,e,t,n){let r={value:0},s=new Gt({transparent:!0,depthWrite:!1,blending:Ji,side:Rt,uniforms:{time:r},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 q;uniform float time;
 float hash(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 void main(){
 vec2 p=q*vec2(9.,3.);p.y-=time*2.7;
 p.x+=q.y*(n(p*.8)-.5)*3.+.22*sin(time*3.+q.y*6.);
 p+=.23*vec2(n(p*2.3+time),n(p*3.1-time));
 p.y+=.18*sin(3.*p.x+time);
 float f=n(p)*.54+.29*n(p*2.8)+.12*n(p*6.)+.05*n(p*15.);
 float d=(f-q.y*.74-.07-.35*pow(abs(q.x-.5)*2.,4.))*2.;
 vec3 col=vec3(smoothstep(-.09,.24,d),smoothstep(.1,.77,d),smoothstep(.44,.94,d)*.73);
 gl_FragColor=vec4(col,smoothstep(.0,.04,q.y)*(1.-smoothstep(.39,.51,abs(q.x-.5))));}
 `});for(let o=0;o<3;o++){let a=new Qe(new Ot(1.65-o*.22,1.1-o*.23),s);a.position.set(e+.07*o,t+.55-o*.115,n+o*.19),a.rotation.y=(o-1)*.37,i.add(a)}return r}function Rx(i,e,t){let n=hl(117),r=Math.PI*2,s=Math.PI,o=new Zt().load("textures/vale.png");o.colorSpace=lt,o.wrapS=_r,o.repeat.x=4;let a=new Qe(new $t(48,48,25,96,1,!0),new ut({map:o,side:jt,fog:!1}));a.renderOrder=12,a.position.y=2.1,i.add(a);let l=new Qe(new wn(63,32,24),new ut({color:11121076,side:jt,fog:!1}));l.renderOrder=13,i.add(l);let c=new Zt().load("textures/oak.png");c.colorSpace=lt;for(let[M,b,S]of[[-9,9,10],[10.5,13,12],[15,4,14],[-7,-13,14],[8,-14,11],[-12,-4,9],[-17,16,15],[5,21,16],[-5,19,11],[16,-11,14],[-19,6,15]]){let k=new Qe(new Ot(S,S),new ut({map:c,transparent:!1,alphaTest:.44,side:Rt,color:14341311}));k.renderOrder=9,k.position.set(M,S*.47,b),k.rotation.y=Math.atan2(-M,4-b),i.add(k)}let d=ul(1024,1024,M=>{M.fillStyle="#fff",M.fillRect(0,0,1024,1024),M.translate(512,512),M.scale(16,16);function b(S,k,L,F,O,N,X=0){M.save(),M.translate(S,k),M.rotate(X),M.filter="blur("+N+"px)",M.fillStyle="rgba(0,0,0,"+O+")",M.fillRect(-L/2,-F/2,L,F),M.restore()}b(0,1,10.7,10,.42,5),b(-1.32,2.83,10.7,8.6,.38,2);for(let S of[-4.8,-1.68,1.68,4.8])b(S-.51,5.52,.22,3.35,.52,1,.38);for(let S of[-1,1])b(S*3.13-.22,4.74,3.6,.93,.61,2),b(S*7.58,7.86,.63,7,.72,3),b(S*4.92,0,.68,9,.62,4);b(4.04,7.58,2.34,2.62,.65,4,-.38),b(4.38,7.1,2.2,1.22,.83,4,-.36),b(0,11.8,16,.81,.76,3);for(let[S,k]of[[-11,5],[12,7],[12,-4],[-3,16],[5,16],[-2,-12],[6,-12]])b(S-.8,k+1.37,8.6,7,.74,7),b(S,k,8.4,5.6,.52,4);for(let S=0;S<550;S++){let k=n()*26-13,L=n()*27-13;Math.abs(k)<5||Math.abs(k)<7&&L>6||(M.fillStyle="rgba(0,0,0,.12)",M.beginPath(),M.ellipse(k,L,n()*.88,n()*.4,0,0,r),M.fill())}}),u=[0,1,2,3,4].map(()=>({p:[],uv:[],c:[]})),h=[e("rough_woodDiffuse"),e("plastered_wall_03Diffuse"),e("reed_roof_04Diffuse"),e("old_stone_wallDiffuse"),null],p=U,g=new p(.56,.79,.24).normalize(),x=new p,m=0;function f(M,b,S){return new p(M*Math.cos(m)+S*Math.sin(m)+x.x,b,-M*Math.sin(m)+S*Math.cos(m)+x.z)}function y(M,b,S,k,L,F,O=1,N=1,X=1){let G=u[M],Q=new p().crossVectors(k.clone().sub(S),F.clone().sub(S)).normalize(),se=.24+.92*Math.max(0,Q.dot(g))+.1*Q.y,q=new Ge(b).multiplyScalar(se*(M===2?1:.81+n()*.32)),me=n()*.8;for(let ge of[0,1,2,0,2,3]){let ee=[S,k,L,F][ge],ne=(ge>1?X:1)*(.6+.4*Math.min(1,Math.max(0,ee.y*3)));G.p.push(ee.x,ee.y,ee.z),G.uv.push(me+(ge===1||ge===2?O:0),ge>1?N:0),G.c.push(q.r*ne,q.g*ne,q.b*ne)}}function v(M,b,S,k,L=5){let F=b.clone().sub(M).normalize(),O=new p().crossVectors(F,Math.abs(F.y)>.92?new p(0,0,1):new p(0,1,0)).normalize(),N=new p().crossVectors(F,O),X=G=>O.clone().multiplyScalar(S*Math.cos(r*G/L)).addScaledVector(N,S*Math.sin(r*G/L));for(let G=0;G<L;G++){let Q=X(G),se=X(G+1);y(0,k,M.clone().add(Q),M.clone().add(se),b.clone().add(se),b.clone().add(Q),S*2.5,M.distanceTo(b)*.86)}}function _(M,b,S,k,L=1){x.set(M,0,b),m=k;let F=Math.round(S/.51),O=S/F;for(let N=0;N<=F;N++){let X=N===0||N===F,G=L+.065+n()*.17,Q=f(N*O,-.08,0),se=f(N*O+n()*.13-.065,G,n()*.04);v(Q,se,X?.085:.043,9860183),v(se,se.clone().add(new p(.008,.05,0)),X?.066:.031,12231556)}for(let N=0;N<Math.floor(L/.065);N++){let X;for(let G=0;G<=F*2;G++){let Q=f(G*O/2,.044+N*.065+.021*Math.sin(G*.7+N*.26)+n()*.012,.069*Math.cos(G*s/2+N*s)+n()*.015);X&&v(X,Q,.026+n()*.012,[11242086,9728341,7691850,10389102][N%4],4),X=Q}}}_(-5,4.29,3.52,0,1.13),_(1.48,4.29,3.52,0,1.13),_(-7.6,4.31,2.6,0),_(5,4.31,2.6,0),_(7.6,4.3,7.26,-s/2,.86),_(-7.6,4.3,7.26,-s/2,.86),_(-7.6,11.56,15.2,0,.89),_(5.08,-4.22,4.27,-s/2,.86),_(-1,-7.2,9,0,.83);let R=[];function A(M,b,S,k,L){x.set(M,0,b),m=S;let F=6508609,O=2.25+L,N=(Q,se,q,me,ge,ee,ne=.074)=>v(f(Q,se,q),f(me,ge,ee),ne,F,6);for(let Q=0;Q<4;Q++){m=S+Q*s/2;let se=Q%2?2.09:k,q=Q%2?k:2.09,me=(ge,ee,ne,_e,ue,Me,ke,be=1)=>y(Me,ke,f(ge,ne,ue),f(ee,ne,ue),f(ee,_e,ue),f(ge,_e,ue),(ee-ge)*.48,(_e-ne)*.48,be);me(-se,se,0,.46,q,3,8747370),me(-se,se,.46,O,q,1,13747365,.32);for(let ge of[-se,-se*.46,se*.46,se])N(ge,.15,q+.01,ge+.03,O,q);for(let ge of[.42,O-.19])N(-se,ge,q+.01,se,ge,q+.01);for(let ge of[-1,1])N(se*ge,.54,q+.015,(se-.77)*ge,O-.3,q+.015,.05);if(Q%2===0){let ge=Q===0?-.62:.66;for(let ne=0;ne<7;ne++)me(ge-.53+ne*.154,ge-.374+ne*.154,.02,1.9,q+.079,0,7230008);for(let ne of[.32,1.57,1.93])N(ge-.56,ne,q+.115,ge+.56,ne,q+.115,.044);for(let ne of[-1,1])N(ge+ne*.56,.02,q+.105,ge+ne*.56,1.96,q+.105);let ee=ge<0?1.1:-1.1;me(ee-.43,ee+.43,.94,1.73,q+.104,4,1972498);for(let ne=-2;ne<=2;ne++)N(ee+ne*.15,.94,q+.149,ee+ne*.15,1.73,q+.149,.021);for(let ne of[.91,1.75])N(ee-.51,ne,q+.158,ee+.51,ne,q+.158,.058)}}m=S;let X=(Q,se,q)=>f(Q,O-.12+q*2.67+.054*Math.cos(Q*1.6)+.03*Math.sin(se*4),se);for(let Q of[-1,1]){let se=X(-(k+.51),2.72*Q,0),q=X(k+.51,2.72*Q,0),me=X(1.41-k,0,1),ge=X(k-1.41,0,1);for(let[ee,ne,_e,ue]of Q===1?[[se,q,ge,me],[q,X(k+.51,-2.72,0),ge,ge]]:[[q,se,me,ge],[se,X(-k-.51,2.72,0),me,me]]){let be=function(pe,ve){let D=ee.clone().lerp(ne,pe).lerp(ue.clone().lerp(_e,pe),ve);return D.y+=.24-.117*Math.sin(s*ve)+.035*Math.sin(D.x*4+D.z*2)*(1-ve),D},Me=ee.distanceTo(ne),ke=Math.ceil(Me*3);for(let pe=0;pe<ke;pe++){let ve=pe/ke,D=(pe+1)/ke,I=be(ve,0),B=be(D,0);for(let H=0;H<5;H++){let ie=H/5,Z=(H+1)/5,C=be(ve,ie),w=be(D,ie),V=be(D,Z),te=be(ve,Z),re=u[2],ae=re.uv.length;y(2,H===4?11509884:11379854,C,w,V,te);for(let Re of[C,w,V,C,V,te])re.uv[ae++]=((Re.x-ee.x)*(ne.x-ee.x)+(Re.z-ee.z)*(ne.z-ee.z))/Me*.46,re.uv[ae++]=.08+.73*(Re===C||Re===w?ie:Z)}let z=I.clone(),Y=B.clone();z.y-=.29,Y.y-=.29,y(2,7098420,z,Y,B,I,.16,.15);for(let H=0;H<13;H++){let ie=n(),Z=I.clone().lerp(B,ie),C=Z.clone();C.y-=.19+n()*.21,C.x+=n()*.09-.045,C.z+=n()*.09-.045,y(4,11046240,C,C,Z.clone().lerp(B,.143),Z)}}v(ee.clone().add(new p(0,.26,0)),ue.clone().add(new p(0,.26,0)),.046,7820597)}}v(X(1.41-k,0,1).add(new p(0,.23,0)),X(k-1.41,0,1).add(new p(0,.23,0)),.158,10588270,8);let G=f(k*.35,O+3.02,.48);v(f(k*.35,O+1.24,.48),G,.18,7360571,8),R.push(G)}A(-3,16,s+.07,3.52,.12),A(5.4,16.1,s-.11,3.08,0),A(-11.85,6,1.45,3.3,.32),A(12.4,6,-1.46,3.66,.16),A(12.75,-4,-1.62,3.69,.02),A(4.1,-12,.09,4,.17),A(-5.22,-12.6,-.19,3.51,.04),x.set(0,0,0),m=0;for(let M=0;M<42;M++){let b=-5.46+M*.26,S=3.86+.037*Math.cos(M*.81);y(2,10453843,f(b,S,5.22),f(b+.27,S,5.22),f(b+.27,4.31,5.11),f(b,4.31,5.11),.147,.34);for(let k=0;k<13;k++){let L=b+n()*.26,F=f(L,S-.043-n()*.185,5.244);y(4,8874045,F,F,f(L+.026,S+.05,5.23),f(L,S+.05,5.23))}}x.set(4.46,0,7.07),m=-.36;for(let M of[-1,1]){let b=M*.91,S=f(b,.62,0);for(let k=0;k<24;k++){let L=(F,O)=>f(b,.62+O*Math.cos(F*r/24),O*Math.sin(F*r/24));v(L(k,.574),L(k+1,.574),.058,9069115),v(L(k,.624),L(k+1,.624),.017,3683638),k%2===0&&v(S,L(k,.57),.034,11371090)}v(f(b-.19,.62,0),f(b+.19,.62,0),.12,8872003,8),v(f(b*.66,.68,-1.01),f(b*.66,.147,2.19),.057,7360822);for(let k=0;k<5;k++){let L=.64+.133*k,F=M*(.538+k*.048);y(0,9596753,f(F,L,-.92),f(F,L,1.05),f(F+M*.04,L+.113,1.05),f(F+M*.04,L+.113,-.92),.88,.09),k<4&&y(0,9596494,f(-.565,L,M*.928),f(.565,L,M*.928),f(.62,L+.116,M*.928),f(-.62,L+.116,M*.928),.8,.08)}for(let k of[-.79,.79])v(f(.5*M,.53,k),f(.778*M,1.4,k),.046,7624254)}y(0,7951667,f(-.57,.61,-1),f(-.57,.61,1),f(.57,.61,1),f(.57,.61,-1)),v(f(-.94,.62,0),f(.94,.62,0),.082,5388072);for(let M=0;M<5900;M++){let b=n()*28-14,S=n()*26-13;if(!(Math.abs(b)<5.28&&S<4.21&&S>-4.83)&&(Math.abs(S-4.48)<.63&&Math.abs(b)>1.58||Math.abs(Math.abs(b)-7.6)<.57||Math.abs(S-11.56)<.81||Math.abs(b)>8||S<-6.8||S>11.2||S>5&&Math.abs(b)>3.4&&n()<.24)){let k=.06+n()**2*.32;for(let L=0;L<8;L++){let F=new p(b+n()*.16,-.01,S+n()*.17),O=F.clone().add(new p(.016+n()*.017,0,.014)),N=F.clone().add(new p(n()*.38-.14,k*(.54+n()*.78),n()*.27-.11));y(4,[7694389,7629108,10454337,6314029][L%4],F,O,N,N,1,1,2.05)}}}let T=e("brown_mud_02Diffuse");u.forEach((M,b)=>{let S=new at;for(let[L,F,O]of[["position",M.p,3],["color",M.c,3],["uv",M.uv,2]])S.setAttribute(L,new Ve(F,O));let k=new ut({vertexColors:!0,map:h[b],side:Rt});b<4&&(k.customProgramCacheKey=()=>"weather"+b,k.onBeforeCompile=L=>{L.uniforms.grit={value:T},L.vertexShader=`varying vec3 wPos;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wPos=position;`),L.fragmentShader=`uniform sampler2D grit;varying vec3 wPos;
`+L.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 vec2 p=vec2(wPos.x+.73*wPos.z,wPos.y+.12*wPos.z);
 float stain=texture2D(grit,p*.31).r;
 float speck=texture2D(grit,p*1.47).r;
 float foot=smoothstep(0.,.8,wPos.y+stain*.68);
 diffuseColor.rgb*=clamp(.54+1.35*stain+.75*speck,.53,1.66)*mix(.38,1.,foot);
 ${b===2?"diffuseColor.rgb*=clamp(.04+1.74*stain+1.49*speck,.4,1.42);":""}
 ${b===1?"diffuseColor.rgb*=.67+.44*smoothstep(.02,.83,sin(wPos.y*1.64+stain*1.13));":""}
 `)}),i.add(new Qe(S,k))});let E=R.flatMap((M,b)=>Array.from({length:12},(S,k)=>{let L=new ls(new wr({map:t,transparent:!0,depthWrite:!1,color:12695461}));return i.add(L),{p:M,k:b,i:k,o:L}}));return{shade:d,update(M){for(let{p:b,k:S,i:k,o:L}of E){let F=(k/12+M*.14+S*.13)%1;L.position.copy(b).add(new p(F*F*2+Math.sin(k+M)*.09,F*3.1,.11*Math.cos(k*M))),L.scale.setScalar(.86+3.61*F),L.material.opacity=.56*(1-F)}}}}function Cx({scene:i,software:e,timber:t,glow:n,rand:r,box:s,flat:o,lump:a,brick:l}){let c=Math.PI,d=new Zt;function u(E){let M=d.load("textures/"+E+".jpg");return M.wrapS=M.wrapT=zt,M.anisotropy=e?1:6,M}t.map=u("rough_woodDiffuse"),t.bumpMap=t.map,t.bumpScale=.003;let h=new Pt({roughness:.94,map:u("old_stone_wallDiffuse"),vertexColors:!0});h.bumpMap=h.map,h.bumpScale=.009;let p=Rx(i,u,n),g=u("brown_mud_02Diffuse"),x=u("sparse_grassDiffuse");g.colorSpace=x.colorSpace=lt;let m=u("dirt_floorDiffuse"),f=u("dirt_floornor_gl");m.colorSpace=lt,m.repeat.set(13,13),f.repeat.copy(m.repeat);let y=new Ot(64,64,144,144);y.rotateX(-c/2);let v=y.attributes.position,_=[];for(let E=0;E<v.count;E++){let M=v.getX(E),b=v.getZ(E),S=Math.max(Math.min((M-1.75)*2,(-b-3.6)*1.1),Math.min((M-4)*1.2,(-b+.42)*2)),k=Gn.smoothstep(Math.max(S,b-3.9,Math.abs(M)-5,-b-4),-1.25,1.25),L=Math.exp(-.83*M*M-.52*(b+2.48)**2),F=.64+.16*Math.sin(3*M+b)*Math.cos(2*b)+r()*.16-L*.42,O=Math.exp(-.44*M*M-.46*(b+2.74)**2);_.push(F*(.169+k*.59)+O*.74,F*(.146+k*.66)+O*.22,F*(.133+k*.71)+O*.06),v.setY(E,-.006+r()*.009+k*.004*Math.sin(4*b+M))}y.computeVertexNormals(),y.setAttribute("color",new Ve(_,3));let R=new ut({vertexColors:!0,map:m}),A={value:1};R.onBeforeCompile=E=>{E.uniforms.hearthLight=A,E.uniforms.grain={value:f},E.uniforms.sod={value:x},E.uniforms.mud={value:g},E.uniforms.ao={value:p.shade},E.fragmentShader=`uniform float hearthLight; uniform sampler2D grain,mud,sod,ao;
`+E.fragmentShader.replace("#include <map_fragment>",`
 #include <map_fragment>
 vec2 uv=vMapUv/13.;
 vec2 w=(uv-.5)*vec2(64.,-64.);
 vec3 wet=texture2D(mud,vMapUv*.84).rgb;
 vec3 lawn=texture2D(sod,vMapUv*1.4).rgb;
 float path=abs(w.x+sin(w.y*.47)*.55);
 float verge=max(smoothstep(1.5,5.8,path+wet.r*9.)*smoothstep(4.,5.,w.y),smoothstep(7.,10.,max(abs(w.x),abs(w.y))));
 float lane=max(w.y-3.,max(-w.y-4.,abs(w.x)-5.));
 vec3 marks=texture2D(ao,uv).rgb;
 float rut=1.-smoothstep(.03,.19,abs(path-.76)+.12*wet.r);
 vec3 outdoor=mix(wet*2.24+vec3(.058,.046,.037),lawn*1.85+vec3(.041,.026,.012),verge);
 outdoor*=1.-.32*rut;
 float pool=smoothstep(.04,.085,wet.g)*smoothstep(.3,.76,rut);
 outdoor+=vec3(.19,.2,.22)*pool;
 outdoor*=.82+.18*sin(26.*wet.g+1.14*w.x+1.02*w.y);
 diffuseColor.rgb=mix(diffuseColor.rgb,outdoor,smoothstep(-.84,1.71,lane));
 diffuseColor.rgb*=mix(vec3(1.),marks,smoothstep(-.64,.9,lane));
 vec2 hearth=w-vec2(0.,-2.74);
 diffuseColor.rgb*=1.+(hearthLight-1.)*exp(-.38*dot(hearth,hearth))*vec3(1.,.73,.42);
 vec3 grainN=texture2D(grain,vMapUv).rgb*2.-1.;
 diffuseColor.rgb*=clamp(1.+1.52*grainN.x+1.74*grainN.y,.17,1.96);
 `)};let T=new Qe(y,R);T.renderOrder=4,i.add(T);for(let E=0;E<780;E++){let M=r()*10-5,b=r()*8.7-4.35;if(!(Math.abs(M)<2.8&&Math.abs(b)<2.8&&r()<.88))if(r()<.48)s(M,.006,b,.005+r()*.008,.004,.06+r()*.18,o,r()<.5?11635530:8480311,0,r()*c);else{let S=.009+r()**3*.055;a(M,.003,b,S,S*.45,S*.71,l,r()<.65?6837056:3156261)}}return{yard:p,rubble:h,hearthLight:A}}var fl=new U;function Yn(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;fl.copy(e),fl[n]=0,fl.normalize();let c=.5*o/(o+a),d=1-fl.angleTo(i)/l;return Math.sign(fl[t])===1?d*c:a/(o+a)+c+c*(1-d)}var jd=class extends nn{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new U,l=new U,c=new U(e,t,n).divideScalar(2).subScalar(s),d=this.attributes.position.array,u=this.attributes.normal.array,h=this.attributes.uv.array,p=d.length/6,g=new U,x=.5/r;for(let m=0,f=0;m<d.length;m+=3,f+=2)switch(a.fromArray(d,m),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),d[m+0]=c.x*Math.sign(a.x)+l.x*s,d[m+1]=c.y*Math.sign(a.y)+l.y*s,d[m+2]=c.z*Math.sign(a.z)+l.z*s,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/p)){case 0:g.set(1,0,0),h[f+0]=Yn(g,l,"z","y",s,n),h[f+1]=1-Yn(g,l,"y","z",s,t);break;case 1:g.set(-1,0,0),h[f+0]=1-Yn(g,l,"z","y",s,n),h[f+1]=1-Yn(g,l,"y","z",s,t);break;case 2:g.set(0,1,0),h[f+0]=1-Yn(g,l,"x","z",s,e),h[f+1]=Yn(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),h[f+0]=1-Yn(g,l,"x","z",s,e),h[f+1]=1-Yn(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),h[f+0]=1-Yn(g,l,"x","y",s,e),h[f+1]=1-Yn(g,l,"y","x",s,t);break;case 5:g.set(0,0,-1),h[f+0]=Yn(g,l,"x","y",s,e),h[f+1]=1-Yn(g,l,"y","x",s,t);break}}};function Ix({scene:i,fallback:e,hoodIron:t,software:n,piece:r,metal:s,iron:o,cyl:a,lit:l,box:c,halo:d,light:u,batches:h,streetStone:p,streetWood:g}){let x=Math.PI,m=U;function f(_,R,A){for(let T=R+.23;T<3.42;T+=.114)r(new rn(.047,.009,5,10).scale(.73,1.6,1),s,o,_,T,A,0,T%.228<.114?0:x/2);a(_,R,A,.106,.106,.298,l,16763498);for(let T=0;T<6;T++)c(_+.112*Math.sin(T*x/3),R,A+.112*Math.cos(T*x/3),.018,.341,.018,s);a(_,R+.205,A,.052,.175,.131),a(_,R-.167,A,.142,.119,.058),d(_,R,A,.99,16755277,.53),u(_,R,A,16753232,1.64,4)}f(-2.33,2.34,-2.96),f(-1.87,2.54,3.26),i.add(new Ha(12179455,14194018,.46)),u(3.59,2.2,-4.75,12902911,10.8,7),u(5.46,2.51,-1.18,12902911,9.8,7),u(0,2.24,5.43,16772559,17,7),u(-1.4,2.7,.7,16758132,1.32,4.8);let y=i.children.filter(_=>_.isPointLight),v={value:0};for(let[_,R]of h){let A=Yd(R);if(_===p||_===g){let{position:M,normal:b,color:S}=A.attributes;for(let k=0;k<M.count;k++){let L=.46+.35*Math.min(1,M.getY(k)*.52)+.16*b.getZ(k)+.19*b.getY(k);S.setXYZ(k,L*S.getX(k),L*S.getY(k),L*S.getZ(k))}}R.forEach(M=>M.dispose());let T=_;if(n&&!_.isMeshBasicMaterial){let{position:M,normal:b,color:S}=A.attributes,k=new m,L=new m,F=new m;for(let O=0;O<M.count;O++){k.fromBufferAttribute(M,O),L.fromBufferAttribute(b,O);let N=.078+.004*L.y,X=.073+.035*L.y,G=.079+.057*L.y;for(let Q of y){F.subVectors(Q.position,k);let se=F.length();if(se>=Q.distance)continue;let q=Math.max(0,L.dot(F)/se),me=Q.intensity*q*(1-(se/Q.distance)**4)**2/(x*Math.max(.05,se**1.65));N+=Q.color.r*me,X+=Q.color.g*me,G+=Q.color.b*me}S.setXYZ(O,N*S.getX(O),X*S.getY(O),G*S.getZ(O))}_.map&&(_.map.anisotropy=1),T=new ut({map:_.map,vertexColors:!0})}n&&!_.isMeshBasicMaterial&&(T.onBeforeCompile=M=>{M.uniforms.pulse=v,M.vertexShader=`uniform float pulse;
`+M.vertexShader.replace("#include <color_vertex>",`
          #include <color_vertex>
          vec3 hearth = position - vec3(0.,1.26,-2.78);
          vColor.rgb *= 1. + pulse * exp(-.32*dot(hearth,hearth));`)}),(_===t?e:i).add(new Qe(A,T))}return v}function Px(i,e=!1){let t=hl(587),n=Math.PI,{timber:r,brick:s,metal:o,flat:a,lit:l,shade:c,glow:d}=Ax(),u=14394748,h=10253138,p=8880505,g=4736840,x=10778957,m=new Map;function f(D,I,B,z,Y,H,ie=0,Z=0,C=0){let w=D.index?D.toNonIndexed():D,{position:V,normal:te,uv:re}=w.attributes,ae=new Ge(B),Re=[],j=t(),de=t(),Ie=I===r;for(let he=0;he<V.count;he++){let we=V.getX(he),Fe=V.getY(he),Pe=V.getZ(he),Ee=Math.abs(te.getY(he))>.65,Ye=Math.abs(te.getX(he))>.65,Le=D.parameters,rt=Ie&&Le?.depth>Math.max(Le.width,Le.height),$=Ie&&Le?.height>Le?.width,Se=Ye?Pe:we,oe=Ee?Pe:Fe;re.setXY(he,j+(Ie?(rt?Ye?Fe:we:$?Se:oe)*.69:Se*.41),de+(Ie?(rt?Pe:$?oe:Se)*.37:oe*.41)),Re.push(ae.r,ae.g,ae.b)}w.setAttribute("color",new Ve(Re,3)),w.rotateZ(C),w.rotateX(ie),w.rotateY(Z),w.translate(z,Y,H),m.has(I)||m.set(I,[]),m.get(I).push(w)}function y(D,I,B,z,Y,H,ie=r,Z=u,C=0,w=0,V=0,te=0){f(C&&!(e&&ie===s&&C<=.025)?new jd(z,Y,H,1,C):new nn(z,Y,H),ie,Z,D,I,B,te,w,V)}function v(D,I,B,z,Y,H,ie=o,Z=g,C=0,w=0,V=16){f(new $t(z,Y,H,V),ie,Z,D,I,B,C,0,w)}function _(D,I,B,z,Y,H,ie=s,Z=p){f(new ka(1,0).scale(z,Y,H),ie,Z,D,I,B,0,t()*6,t()*.4)}function R(D,I,B,z,Y,H,ie=0){let Z=new Qe(new Ot(Y,H),new ut({map:D,side:Rt,transparent:!0,depthWrite:!1}));return Z.position.set(I,B,z),Z.rotation.y=ie,i.add(Z),Z}function A(D,I,B,z,Y=.012,H=.91){let ie=R(c,D,Y,I,B,z);ie.rotation.x=-n/2,ie.material.opacity=H}function T(D,I,B,z,Y,H){let ie=new ls(new wr({map:d,color:Y,opacity:H,depthWrite:!1,blending:Ji}));return ie.position.set(D,I,B),ie.scale.setScalar(z),i.add(ie),ie}function E(D,I,B,z,Y,H){let ie=new si(z,Y,H,1.65);return ie.position.set(D,I,B),i.add(ie),ie}let{yard:M,rubble:b,hearthLight:S}=Cx({scene:i,software:e,timber:r,glow:d,rand:t,box:y,flat:a,lump:_,brick:s}),k=[9985332,10053956,8606775,7557431,10713430],L=()=>k[Math.floor(t()*k.length)];for(let D of[-1,1]){for(let I=0;I<36;I++){let B=(I-17.5)*.29;if(D===1||B>1.66)continue;let z=3.55+t()*.11;y(B,z/2-.04,D*(4.46+t()*.034),.289,z,.089,r,L(),0,0,(t()-.5)*.002)}for(let I=0;I<31;I++){let B=(I-15)*.29;D===1&&B<.04||y(D*(5.14+t()*.036),1.76,B,.29,3.65,.088,r,L(),0,n/2)}for(let I of[-5,-1.74,1.74,5])y(I,1.79,D*4.29,.222,3.65,.24,r,h,.009),A(I,D*4.29,1.05,1.17),D>0&&A(I-.24,3.46,.76,3.4,.013,.48),y(I,.145,D*4.29,.285,.31,.295,s,p,.025);for(let I of[-4.25,-.07,4.25])y(D*5,1.8,I,.235,3.65,.24,r,h,.014),y(D*4.52,2.92,I,.147,1.67,.169,r,h,.008,0,D*.79);y(0,3.38,D*4.25,10.4,.26,.25,r,h),y(D*5,3.38,0,.25,.26,9,r,h),y(-1.67,.24,-4.32,6.56,.14,.12,r,h),D<0&&A(0,D*4.34,17,2.45),A(4.8*D,0,2,12)}for(let D=-12;D<=12;D++)y(D*.46,3.74,0,.455,.1,10.32,r,L(),0,0,0,-.044);for(let D of[-4.25,-2,0,2,4.25])y(0,3.375+.044*D,D,10.4,.216,.22,r,h,.01);for(let D=-5;D<=5;D++)y(D,3.58,0,.13,.167,10.18,r,h,0,0,0,-.044);y(0,.37,-3.63,2.35,.76,1.51,b,6771781),y(0,1.44,-4.075,2.35,1.59,.42,b,2300952),y(0,.745,-3.53,2.68,.138,1.67,s,4800053,.024);for(let D of[-1.066,1.066])y(D,1.375,-3.635,.208,1.192,1.275,b,7690051),y(D,1.475,-3.03,.074,1.38,.074,o,g);let F=new xt,O=o.clone();i.add(F),e||Mx(i,F,r),wx({box:y,cyl:v,piece:f,timber:r,metal:o,iron:g,beam:h,oak:u,brick:s,rand:t,software:e,lit:l,halo:T});let N=new $t(.39,1,1.08,4,1,!1,n/4);N.scale(1.92,1,1.21),f(N,O,3550504,0,2.63,-3.62),y(0,2.073,-3.62,2.77,.149,1.763,O,g,.019),y(0,3.418,-3.62,1.06,.77,.685,O,2695972);for(let D=-1.27;D<1.34;D+=.19)v(D,2.072,-2.73,.018,.018,.034,O,8880506,n/2,0,8);for(let D=0;D<110;D++){let I=t()*1.86-.93,B=-2.88-t()*.47;_(I,.82+t()*.07,B,.1,.069,.081,t()<.32?l:s,t()<.5?14958344:4726806)}for(let D=0;D<90;D++){let I=t()*1.65-.825,B=-3.42+t()*.48;_(I,.865+t()*.035,B,.057,.024,.044,l,t()<.28?16759367:13184004)}if(!e)for(let D=0;D<150;D++){let I=(t()-.5)*2.83,B=-2.69+t()**2*1.38,z=Math.abs(I)<1.47&&B<-1.84?.037:.005,Y=.009+t()**4*.044;_(I,z,B,Y,.45*Y,.74*Y,s,t()<.28?11183258:2762274)}let X=e?null:Sx(i,d),G=Ex(i,0,.81,-3.26),Q=E(0,1.26,-2.78,16742438,8,6),se=T(0,1.18,-2.7,3.6,16737557,.58);A(0,-3.04,5,2.4),Tx({piece:f,software:e,shadow:A,box:y,cyl:v,timber:r,beam:h,oak:u,metal:o,iron:g,brick:s,brass:x,lump:_,rand:t});let q=-1.72,me=.46;A(q,me,2.2,1.8),A(q-.36,me-.24,1.86,1.23,.013,.62),v(q,.325,me,.38,.444,.65,r,h,0,0,13);for(let D of[.095,.58])v(q,D,me,D<.4?.46:.404,D<.4?.46:.404,.054);y(q,.69,me,.68,.126,.361,o,g,.024),y(q,.812,me,.378,.23,.29,o,g,.03),y(q,.953,me,.832,.179,.338,o,5855321,.028),y(q,1.055,me,.876,.065,.342,o,11183521,.012),v(q-.62,.975,me,.017,.145,.473,o,7367783,0,n/2),y(q+.45,.93,me,.25,.134,.282,o,g,.02),y(q+.12,1.105,me+.12,.066,.056,.58,r,u,.012,-.53),y(q+.22,1.158,me-.057,.32,.138,.136,o,6380629,.016,-.53);for(let D=0;D<5;D++)for(let I=0;I<5-D;I++)v(-4.5+I*.38+D*.19,.19+D*.33,3.51,.19,.19,1+t()*.21,r,u,n/2,0,10);y(0,2.86,4.49,1.16,.57,.088,r,9657912,.012);for(let D of[-.442,.442]){y(D,3.21,4.459,.045,.36,.048,o,g);for(let I of[2.67,3.05])v(D,I,4.55,.024,.022,.04,o,9799028,n/2)}ne(0,2.875,4.553,.19,0),A(4.21,1.12,2.52,3.6),y(4.29,.392,1.12,1.32,.19,2.31,r,h,.027);for(let D of[-1,1])for(let I of[-1,1])y(4.29+D*.598,.34,1.12+I*1.08,.126,.681,.126,r,u,.019);y(4.29,.552,1.12,1.21,.231,2.17,s,14796193,.087),y(4.29,.696,.421,.94,.222,.491,s,15126954,.1,.062),y(4.29,.652,1.52,1.237,.125,1.374,s,6702388,.04);let ge=new ut({map:r.map,vertexColors:!0}),ee=new ut({map:b.map,vertexColors:!0});i.background=new Ge(11381148),i.fog=new ss(9602163,.017);for(let[D,I,B]of[[6.8,-7.73,.46],[7.72,-7.86,.38],[9.35,-.87,.49],[9.11,.04,.4],[1.48,-8.45,.46]]){A(D,I,1.83,1.68,.023,.7),v(D,.55*B,I,B,.83*B,1.1*B,ge,u),v(D,1.65*B,I,.83*B,B,1.1*B,ge,h);for(let z of[.24,1,1.95])v(D,z*B,I,(z===1?1.01:.89)*B,(z===1?1.01:.89)*B,.06,l,4470834)}for(let D=0;D<5;D++){let I=2.37+D%3*.75,B=D<3?.332:.98;y(I,B,-8.43,.721,.635,.619,ge,u);for(let z of[-1,1])y(I,B+.269*z,-8.1,.732,.073,.054,ge,h);y(I,B,-8.086,.818,.067,.041,ge,h,0,0,.658)}f(new rn(.682,.05,7,44),ge,h,3.42,.69,-7.93,.18);for(let D=0;D<7;D++)y(3.42,.69,-7.93,.034,1.39,.036,ge,h,0,0,D*n/7,.18);v(3.42,.69,-7.93,.104,.104,.25,ge,u,n/2),A(3.13,-8.47,4.3,2.26,.023,.8);for(let D=0;D<350;D++){let I=1.69+t()*8.04,B=-4.7-t()*3.92,z=.023+t()**3*.086;_(I,.002,B,z,z*.49,z*.695,ee,t()<.6?8546373:7693658)}for(let D=0;D<5;D++)f(new rn(.162+D*.011,.011,6,22).scale(.79,1.82,1),r,15711864,-2.024,2.47,-3.993+D*.018,0,.21,D*.046);function ne(D,I,B,z,Y){let H=new rn(z,.024,6,26,n*1.52);H.scale(1,1.19,.48),H.rotateZ(n*.746+Y),f(H,o,9801866,D,I,B),v(D,I+z*1.01,B-.03,.017,.017,.132,o,g,n/2);for(let ie=0;ie<7;ie++){let Z=Y+n*(.84+.22*ie);v(D+z*Math.cos(Z),I+1.19*z*Math.sin(Z),B+.014,.009,.009,.004,a,1380622,n/2,0,6)}}y(-3.01,2.73,-4.177,2.55,.203,.119,r,u);for(let D=0;D<6;D++)ne(-4.02+D*.388,2.62,-4.044,.121+t()*.03,t()*.37-.18);for(let D of[-1.74,1.74])for(let I=0;I<2;I++)ne(D,1.59+I*.39,-4.109,.127,t()*.27-.145);y(-1.54,.079,-.586,.66,.128,.512,r,u);for(let D of[-1,1])y(-1.54+D*.312,.18,-.586,.04,.19,.51,r,h),y(-1.54,.18,-.586+D*.24,.635,.19,.042,r,h);for(let D=0;D<47;D++){let I=-1.74+t()*.4,B=-.73+t()*.31,z=.153+D*.0019;v(I,z,B,.01,.001,.137,o,8617073,0,n/2,6),v(I-.065,z,B,.02,.02,.011,o,11182743,0,n/2,6)}A(-1.54,-.61,1.03,.93);for(let D=0;D<1;D++)y(3.98,.982+D*.092,-3.78,.396,.088,.48,s,[7613985,2572346,h,8274468][D],.016,D*.113);for(let D of[-1,1]){y(3.17+D*.161,.954,-3.42,.31,.046,.432,a,15390384,.008,0,D*.062);for(let I=0;I<10;I++)y(3.17+D*.161,.988,-3.57+I*.033,.172+t()*.059,.003,.006,a,h)}v(2.61,1.279,-3.65,.022,.028,.68,o,x),v(2.61,.97,-3.65,.114,.165,.075,o,x),y(2.61,1.57,-3.65,.674,.027,.034,o,x);for(let D of[-1,1]){let I=2.61+D*.27;v(I,1.21,-3.65,.144,.083,.056,o,x);for(let B of[-1,1])y(I+.053*B,1.4,-3.65,.008,.361,.008,o,x,0,0,B*.32)}let _e=Ix({fallback:F,hoodIron:O,scene:i,software:e,piece:f,metal:o,iron:g,cyl:v,lit:l,box:y,halo:T,light:E,batches:m,streetStone:ee,streetWood:ge}),ue=new at,Me=[],ke=[];for(let D=0;D<300;D++)Me.push(t()*8-4,t()*3.5,t()*7-3.5),ke.push(.85,.65,.31);ue.setAttribute("position",new Ve(Me,3)),ue.setAttribute("color",new Ve(ke,3));let be=new xi(ue,new ri({size:.023,map:d,vertexColors:!0,transparent:!0,opacity:.62,depthWrite:!1}));i.add(be);let pe=new at,ve=new Ve(new Float32Array(135),3);return pe.setAttribute("position",ve),i.add(new xi(pe,new ri({size:.016,color:16756039}))),D=>{X?.(D),M.update(D),G.value=D;let I=document.querySelector("#working:not(:has(.dawn))")?1:0;be.position.y=.13*Math.sin(D*.47);for(let B=0;B<45;B++){let z=(D*(.5+.24*Math.cos(B))+B*.3351)%1;ve.setXYZ(B,Math.cos(B*74)*.79+.065*Math.sin(D*3+B),.86+z*(1+I*.6),-2.78-.14*Math.sin(B))}ve.needsUpdate=!0,Q.intensity=10.8+I*(4+3*Math.sin(D*10))+.64*Math.sin(12*D)+.42*Math.sin(18.4*D),Q.intensity+=.88*Math.sin(6.3*D+Math.sin(4.9*D)),_e.value=Q.intensity/8-1,S.value=Q.intensity/9,se.material.opacity=.56+.055*Math.sin(12*D)}}var Lo=["Refine","Smelt","Trade","Forge","Rest"];var np=[...Lo,"Guild poster","Market rates","Coffee & food","Display","Straw knight"],Kd=[[-3.23,1.45,-3.52,-3.22,-2.13],[0,1.85,-3.1,0,-1.62],[3.28,1.55,-3.62,3.28,-2.18],[-1.74,1.32,.46,-1.72,1.85],[4.33,1.04,1.2,2.68,1.19],[-5.03,1.77,1.85,-3.42,1.85],[-5.02,1.95,-1.98,-3.16,-1.88],[-4.55,1.12,.53,-3.23,.55],[3.77,1.13,2.86,1.02,2.12],An],LM=[[-4.33,-3.07,6,7],[3.08,5.8,5.78,8.17],[2.96,4.93,8.1,9.32],[-5.2,-1.88,-4.5,-3.09],[-5.2,-3.82,-3.45,-1.18],[-1.58,1.58,-4.5,-2.7],[1.9,4.6,-4.5,-3.1],[-2.64,-1.12,.02,.9],[-1.86,-1.21,-.85,-.33],[3.53,5.2,-.15,2.42],[-5,-2.48,3.07,4.5],[2.54,5,2.41,3.4],[-5,-4.16,-.09,1.17]];function ip(i,e){let t=Math.abs(i)<4.56&&e>-3.78&&e<3.95,n=Math.abs(i)<1.2&&e>=3.9&&e<4.85,r=Math.abs(i)<7.26&&e>4.63&&e<11.22;return(t||n||r)&&!LM.some(([s,o,a,l])=>i>s-.22&&i<o+.22&&e>a-.22&&e<l+.22)}function kM(i,e,t,n){let s=[{x:i,z:e,prev:null}],o=new Set;for(let a=0;a<s.length;a++){let l=s[a];if(Math.hypot(l.x-t,l.z-n)<.15){let c=[{x:t,z:n}];for(let d=l;d.prev;d=d.prev)c.push(d);return c.reverse()}for(let c=-1;c<=1;c++)for(let d=-1;d<=1;d++){let u=l.x+.16*c,h=l.z+.16*d,p=Math.round(u/.16)*100+Math.round(h/.16);!o.has(p)&&ip(u,h)&&(o.add(p),s.push({x:u,z:h,prev:l}))}}return[]}function Lx(i,e,t,n,r,s,o,a,l,c){i.innerHTML='<canvas id="walkCanvas" tabindex="0" aria-label="First-person workshop"></canvas><div class="edges"></div><div id="aim"></div><div id="stick"><div></div></div><div id="places"></div><button id="use"></button><div id="tips"><kbd>WASD</kbd> Walk <kbd>Mouse</kbd> Look <kbd>Alt</kbd> Cursor <kbd>E</kbd> Interact <kbd>J</kbd> Journal <kbd>H</kbd> Labels</div>';let d=j=>document.getElementById(j),u=d("walkCanvas"),h=d("use"),p=d("stick"),g=np.map((j,de)=>{let Ie=document.createElement("button");return Ie.className="pin",Ie.id="walk"+de,Ie.innerHTML=Ns(de)+j,Ie.onclick=()=>w(de),d("places").append(Ie),Ie}),x,m,f,y,v,_,R,A=document.querySelector("#scene").getContext("webgl2"),T=A?.getExtension("WEBGL_debug_renderer_info"),E=kd(),M=!1,b,S=T&&/swiftshader|llvmpipe|software/i.test(A.getParameter(T.UNMASKED_RENDERER_WEBGL)),k=E==="low"||E==="auto"&&S,L=new U(-1.48,1.59,10.43),F=new U,O=0,N=-.202,X=-.058,G=0,Q=0,se=.5,q=0,me=0,ge=-1,ee=[],ne=-1,_e=0,ue=0,Me=null,ke=!1,be=!0,pe=new Set,ve=(j,de,Ie)=>Math.min(Ie,Math.max(de,j)),D=gx(s);function I(){ke&&t()&&D.start()}document.addEventListener("pointerdown",I),document.addEventListener("keydown",I),d("sound").addEventListener("click",()=>{I(),D.volume()});function B(){if(!f||!u.clientWidth)return;let j=u.clientWidth,de=u.clientHeight;m.aspect=j/de,m.fov=ve(89-17*j/de,56,82),m.updateProjectionMatrix(),f.setPixelRatio(Math.min(devicePixelRatio,1.55,Math.sqrt((k?S?24e4:61e4:M?33e5:165e4)/(j*de)))),f.setSize(j,de,!1),be=!0}function z(){x=new os,x.background=new Ge(2365713),x.fog=new ss(3154204,.037),m=new Bt(64,1,.038,78),f=new So({canvas:u,antialias:!k,powerPreference:"high-performance"});let j=f.extensions.has("EXT_color_buffer_float");M=!!(j&&!k&&(E==="high"||E==="auto"&&!matchMedia("(pointer: coarse)").matches)),j&&!k&&(x.environment=fg(f),x.environmentIntensity=.22),b=M?pg(f,m):de=>f.render(de,m),y=Px(x,k),lx(x),v=ox(x),_=ax(x,o,a),R=mx(x,m,i,o,a,l,D.trial,c),new ResizeObserver(B).observe(u),B()}function Y(){ie=0,i.classList.remove("steering"),me=0,pe.clear(),ee=[],ne=-1,Me=null,_e=ue=0,p.firstElementChild.style.transform=""}let H=!1,ie=0;function Z(){!H&&!n()&&!R.active&&ne<0&&!document.pointerLockElement&&u.requestPointerLock?.()?.catch?.(()=>{})}let C;function w(j,de=void 0){if(!ke)return;r(),Y(),ne=j,C=de;let[,,,Ie,he]=Kd[j];ee=kM(L.x,L.z,Ie,he),ee.length||(ne=-1,be=!0)}function V(j){if(Y(),document.pointerLockElement===u&&document.exitPointerLock(),j===9){if(!l())return;L.set(An[3],1.59,An[4]),N=0,X=-.18,be=!0,R.enter(C),C=void 0;return}e(j>=5?j+4:j)}function te(j,de){!ke||!t()||n()||R.active||(ee=[],ne=-1,N-=j*.0036,X=ve(X-de*.0036,-1.24,1.27),be=!0)}function re(){ge!==-1?V(ge):h.dataset.station&&w(+h.dataset.station)}h.onclick=re;function ae(){ge=-1;let j=1/0,de=u.clientWidth,Ie=u.clientHeight,he=[];for(let Le=0;Le<Kd.length;Le++){let[rt,$,Se]=Kd[Le],oe=Math.hypot(rt-L.x,Se-L.z);F.set(rt,$,Se).project(m);let fe=oe<2.18,Ce=Math.abs(F.x)+oe*.13;if(Le===9&&!l()){g[Le].hidden=!0;continue}fe&&F.z<1&&Math.abs(F.x)<1.18&&Ce<j&&(ge=Le,j=Ce);let Te=g[Le];Te.hidden=L.z>5&&Le!==0&&Le!==1&&Le!==9||Le===9&&(L.z<4.6||!l())||F.z>1||F.z<0||Math.abs(F.x)>.94||F.y>.84||F.y<-.88||ne>=0,Te.hidden||he.push({b:Te,x:(F.x+1)*de/2,y:(1-F.y)*Ie/2})}ge>=0&&(g[ge].hidden=!0);let we=[],Fe=de<=860||matchMedia("(pointer:coarse)").matches,Pe=Fe&&innerHeight>540?171:92,Ee=Math.max(Pe,Ie-(Fe||innerHeight<=540?90:172)),Ye=he.filter(({b:Le})=>!Le.hidden).map(Le=>({...Le,half:Le.b.offsetWidth/2+5}));for(let{b:Le,x:rt,y:$,half:Se}of Ye){let oe=ve(rt,Se,de-Se),fe=ve($,Pe,Ee),Te=[0,49,-49,98,-98,147,-147,196,-196].map(We=>fe+We).find(We=>We>=Pe&&We<=Ee&&we.every(pt=>Math.abs(pt.left-oe)>=pt.half+Se||Math.abs(pt.row-We)>=48));if(Te===void 0){Le.hidden=!0;continue}we.push({left:oe,row:Te,half:Se}),Le.style.left=oe+"px",Le.style.top=Te+"px"}h.hidden=ne<0&&ge<0,h.hidden||(h.textContent=ne>=0?"Walking to "+np[ne]+"\u2026":"E  \xB7  "+np[ge]),h.disabled=ne>=0}function Re(j){if(!ke)return;if(Q=requestAnimationFrame(Re),!t()){Y(),D.volume(),be=!0,G=j;return}let de=Math.max(0,Math.min(ee.length?.42:.12,(j-G)/1e3));G=j;let Ie=oe=>Number(pe.has(oe)),he=Ie("d")-Ie("a")+_e,we=Ie("s")-Ie("w")+ue,Fe=L.x,Pe=L.z,Ee=!1,Ye=-1;if(k&&!ie&&!R.active&&!be&&!ee.length&&!pe.size&&!_e&&!ue&&j-O<(n()?1500:160))return;if(O=j,R.active){he+=Ie("arrowright")-Ie("arrowleft"),we+=Ie("arrowdown")-Ie("arrowup");let oe=de*(pe.has("shift")?2.15:1.35)/Math.max(1,Math.hypot(he,we)),fe=ve(Math.hypot(L.x-An[0],L.z-An[2])+we*oe,1.41,3.25);N=ve(N+he*oe/fe,-.78,.78),L.x=An[0]+fe*Math.sin(N),L.z=An[2]+fe*Math.cos(N),X=-Math.atan2(.29,fe),Ee=!!(he||we)}else if(!n()){let oe=Ie("arrowright")-Ie("arrowleft"),fe=Ie("arrowdown")-Ie("arrowup");if((oe||fe||ie)&&te((oe+ie)*de*500,fe*de*400),ee.length){let[Ce,,Te,We,pt]=Kd[ne],Ct=Math.hypot(L.x-We,L.z-pt);me=Math.min(1.9,me+de*6,.55+Ct*2.6);let ot=de*me;for(;ee.length&&ot>0;){let Ze=ee[0],He=Math.hypot(Ze.x-L.x,Ze.z-L.z);He<=ot?(L.x=Ze.x,L.z=Ze.z,ot-=He,ee.shift()):(L.x+=(Ze.x-L.x)*ot/He,L.z+=(Ze.z-L.z)*ot/He,ot=0)}let Kt=ee[Math.min(ee.length-1,7)],cn=ve(1-Ct/1.8,0,1),ar=Math.atan2(L.x-Ce,L.z-Te),Ci=Kt?Math.atan2(L.x-Kt.x,L.z-Kt.z):ar,W=Ze=>Math.atan2(Math.sin(Ze),Math.cos(Ze)),xe=Ci+W(ar-Ci)*cn,De=[5,6].includes(ne)?.1:ne===7?-.4:ne===8?-.04:-.26,ze=1-Math.exp(-de*6);N+=W(xe-N)*ze,X+=(-.12+(De+.12)*cn-X)*ze,Ee=!0,ee.length||(Ye=ne)}else if(he||we){let Ce=de*(pe.has("shift")?3.8:2.35)/Math.max(1,Math.hypot(he,we)),Te=L.x+(he*Math.cos(N)+we*Math.sin(N))*Ce,We=L.z+(we*Math.cos(N)-he*Math.sin(N))*Ce;ip(Te,L.z)&&(L.x=Te),ip(L.x,We)&&(L.z=We),Ee=!0}}let Le=Math.hypot(L.x-Fe,L.z-Pe),rt=Math.floor(se);se+=Le/(pe.has("shift")&&ne<0?1.04:.84);let $=Math.floor(se)>rt;q+=((Le>0?1:0)-q)*(1-Math.exp(-de*12));let Se=.018*Math.sin(se*Math.PI)*q;m.position.copy(L),m.position.x+=Se*Math.cos(N),m.position.z-=Se*Math.sin(N),m.position.y-=.024*Math.cos(se*2*Math.PI)*q,m.rotation.set(X,N,0,"YXZ"),m.updateMatrixWorld(),(Ee||be||Ye>=0)&&(ae(),be=!1),Ye>=0&&(V(Ye),be=!0),D.update(Math.hypot(L.x,L.z+3.2),$,L.x,L.z,N),y(j*.001),v(j*.001),R.update(j),b(x)}return document.addEventListener("keydown",j=>{if(j.key==="Alt"&&ke&&t()&&!n()&&!R.active){if(j.preventDefault(),j.repeat)return;H=!H,ie=0,i.classList.toggle("steering",!H),H?document.pointerLockElement===u&&document.exitPointerLock():Z();return}if(document.getElementById("working")||!ke||!t()||j.altKey||j.ctrlKey||j.metaKey)return;let de=j.key.toLowerCase();if(R.active){de==="escape"&&(Y(),R.leave(),be=!0),["w","a","s","d","arrowleft","arrowright","arrowup","arrowdown","shift"].includes(de)&&(j.preventDefault(),pe.add(de));let Ie=[" ","r","f"].indexOf(de);Ie>=0&&(j.preventDefault(),j.repeat||R.swing(Ie));return}if(de==="h"&&!j.repeat&&!n()){i.classList.toggle("quiet");return}if(de==="j"&&!n()&&!j.repeat){V(-1);return}if(de==="escape"){Y(),r();return}n()||["INPUT","SELECT"].includes(j.target.tagName)||(de==="e"&&!j.repeat&&ne<0&&ge>=0&&re(),["w","a","s","d","arrowleft","arrowright","arrowup","arrowdown","shift"].includes(de)&&(j.preventDefault(),pe.add(de),ne=-1,ee=[],be=!0))}),window.addEventListener("keyup",j=>pe.delete(j.key.toLowerCase())),window.addEventListener("blur",Y),u.oncontextmenu=j=>{R.active&&j.preventDefault()},u.onpointerdown=j=>{if(R.active){R.swing(j.button===2?1:j.button===1?2:0);return}if(n()){r();return}j.pointerType==="mouse"&&Z(),u.focus(),u.setPointerCapture(j.pointerId),Me={id:j.pointerId,x:j.clientX,y:j.clientY}},i.onpointermove=j=>{if(document.pointerLockElement!==u){if(j.pointerType==="mouse"){let de=!H&&!j.altKey&&ne<0&&ke&&t()&&!n()&&!R.active;i.classList.toggle("steering",de),ie=de?j.clientX<=4?-1:j.clientX>=innerWidth-5?1:0:0,de&&te(j.movementX,j.movementY);return}Me?.id===j.pointerId&&(te(j.clientX-Me.x,j.clientY-Me.y),Me.x=j.clientX,Me.y=j.clientY)}},i.onpointerleave=()=>{ie=0,i.classList.remove("steering")},u.onlostpointercapture=()=>Me=null,u.ondblclick=Z,document.addEventListener("pointerlockchange",()=>{ie=0,document.pointerLockElement===u&&(H||n()||!t()||!ke)&&document.exitPointerLock()}),document.addEventListener("mousemove",j=>{!H&&document.pointerLockElement===u&&ne<0&&!j.altKey&&te(j.movementX,j.movementY)}),p.onpointerdown=j=>{p.setPointerCapture(j.pointerId),ee=[],ne=-1,p.onpointermove(j)},p.onpointermove=j=>{if(!p.hasPointerCapture(j.pointerId))return;let de=p.getBoundingClientRect(),Ie=j.clientX-de.left-de.width/2,he=j.clientY-de.top-de.height/2,we=Math.max(28,Math.hypot(Ie,he));_e=Ie/we,ue=he/we,p.firstElementChild.style.transform="translate("+_e*27+"px,"+ue*27+"px)"},p.onlostpointercapture=()=>{_e=ue=0,p.firstElementChild.style.transform=""},{go:w,exhibit(j){_?.(j)},set(j){R?.leave(),Y(),D.volume(),cancelAnimationFrame(Q),ke=j,j?(f||z(),B(),be=!0,G=performance.now(),Q=requestAnimationFrame(Re)):document.pointerLockElement===u&&document.exitPointerLock()},pause(){R?.leave(),document.pointerLockElement===u&&document.exitPointerLock(),Y(),be=!0}}}function kx(i,e,t,n,r,s,o,a,l,c){let d=B=>document.getElementById(B),u=d("desk"),h=d("shop"),p=document.querySelector("main"),g=-1,x="",m=!1,f="",y=()=>!h.hidden&&!document.querySelector("dialog[open]:not(#working)"),v=Lx(d("world"),M,y,()=>m,R,l,At,Ro,()=>e,t);function _(B){v.go(B)}function R(){m=!1,h.classList.remove("reading"),v.pause()}d("log").onclick=()=>m?R():M(),new MutationObserver(()=>{h.hidden&&v.set(!1)}).observe(h,{attributes:!0,attributeFilter:["hidden"]});let A=new Map;function T(B,z,Y=!0,H="",ie="action"){let Z="act"+A.size;return A.set(Z,z),`<button data-act="${Z}" ${H?'id="'+H+'"':""} class="${ie}" ${Y?"":"disabled"}>${B}</button>`}let E=(B,z,Y="")=>T(B,z,!0,Y,"link");function M(B=-1,z=""){v.pause(),m=!0,h.classList.add("reading"),g=B,x=z,D(),u.scrollTop=0}function b(B,z){return!B||f!==B?!1:(c.close(),I(!0,z),!0)}function S(B,z=""){B&&(t(),n(330+Ke(e)*2),b(z,B)||(x=B,D(),u.scrollTop=0))}function k(){let B=Xt(e);return'<hr><small>Supplies</small><div class="bag">'+kt.map((z,Y)=>"<div>"+cr(Y)+"<div><b>"+e.stock[Y]+"</b> "+z+'<div class="by">'+Li(B[Y])+"</div></div></div>").join("")+"</div>"}function L(){return e.pending?.length?[3,"Resume your unfinished work. Materials are already paid."]:i.active&&e.items.some(B=>sl(o(),B,e.day).accepted)?[5,"Choose Inspect beside the finished piece to deliver."]:e.stamina<10?[4,"Sleep at the cot to recover stamina and refresh daily salvage.","rest"]:!e.stock[1]&&e.stock[0]<2&&e.lootDay===e.day?[4,"Rest to refresh daily salvage.","rest"]:e.stock[1]?!e.stock[4]&&e.items.some(B=>!B.id)?e.stamina<16?[4,"Rest before smelting.","rest"]:[1,"Smelt a spare relic for metal and a design.","smelt"]:Ke(e)<10&&!e.stock[2]?e.lootDay===e.day?[4,"Rest to refresh daily salvage.","rest"]:[2,"Collect ore with your daily salvage.","loot"]:!e.practice||Ke(e)<5&&e.stock[2]?[3,"Choose Forge \u2192 Tools and make nails. Reach Smithing 5 to choose your mark. You can sell nails later in Production.","nails"]:zr(e)&&!i.signature?[3,"Choose your mark, then trace the points or use the step button.","mark"]:El(e)>0&&Ke(e)>=Oo(e)?[6,"Raise Endurance to keep gaining Smithing XP."]:i.active?.type===0&&Ke(e)<12?e.stock[2]<2?e.lootDay===e.day?[4,"Rest to refresh daily salvage.","rest"]:[2,"Collect daily salvage for horseshoe ore.","loot"]:e.stamina<11?[4,"Rest for horseshoe work.","rest"]:[3,"Make horseshoes in Tools to reach Smithing 12."]:Ke(e)<10||e.stock[4]<2?zr(e)&&Ke(e)<10&&e.stock[2]?[3,"Make nails at Tools to reach Smithing 10 for your first dagger.","nails"]:e.stock[3]>=2?[0,"Refine two crude iron into wrought iron.","ref2"]:e.stock[2]?[0,"Refine one iron ore into crude iron.","ref1"]:e.lootDay===e.day?[4,"Rest to refresh daily salvage.","rest"]:[2,"Collect daily salvage for ore and spare metal.","loot"]:e.stamina<Wr?[4,"Rest before starting a piece.","rest"]:[3,o().type===3?"Choose Dagger for the working knife. Choose a style for each part.":"Choose four sword parts. After hammering, quench in the gold band and finish grinding."]:e.stock[0]>=2?[0,"Turn two hardwood into charcoal at Refine.","ref0"]:[2,"Collect daily salvage for more hardwood.","loot"]}function F(){let[B,z,Y]=L();f=i.count===0&&(!i.signature||Ke(e)<10)?Y??"":"";let ie=B>=5?()=>M(B):()=>_(B),Z=g<0?O():"",C=e.pending?.[0],w=C?T("Resume "+C.stage+" \xB7 "+e.pending.length+" \xD7 "+Ut[C.type],()=>c.resume(),c.canResume(),"resume","primary")+T("Scrap unfinished work \xB7 materials spent",()=>{confirm("Discard unfinished work? All committed materials will be lost.")&&(c.scrap(),S("Work scrapped"))},!0,"scrap")+(c.canResume()?"":T("Rest to recover stamina",()=>_(4))):"";if(g>=0&&g!==B)return"";let V=T((B>=5?"Open ":"Walk to ")+[...Lo,"Inventory","Perks"][B]+" \u2192",ie,!0,"next"),te="<p>"+z+"</p>"+(C?w:g===B?"":V);if(g>=0)return te;let re='<div class="nextStep"><small>Next step</small>'+te+"</div>";return x||C||!i.count&&e.xp>0?re+Z:Z+re}function O(){let B=Od(i),z=i.count>=4&&!i.royal?"<p>Court \xB7 "+B.excellent+"/3 distinct Masterwork briefs \xB7 "+i.skill+"/15 guild points \xB7 "+(B.referral?"Regional referral earned":"Earn a recommendation with 4 personal trust and 6 standing in that region.")+"</p>":"",Y=i.archive[0];return(Y?.verdict?"<p>"+Y.client+" \xB7 "+Y.verdict+"</p>":"")+z+zd(i).map((H,ie)=>{let Z=i.active,C=(H.type?"Working knife (Dagger) \xB7 Smithing 10":"Sword \xB7 Smithing "+(12+(H.tier-1)*15))+" \xB7 Tier "+H.tier+"+<br>"+kt[Math.max(H.material,H.tier+3)]+" or better \xB7 "+H.focus.join(", ")+(H.minimum?" \u2265 "+H.minimum:" preferred")+(H.index===8?" \xB7 Masterwork":""),w=Z?"Due day "+H.due:H.days+" days including today",V=H.fee+" silver including "+H.deposit+" deposit<br>Plus stock value \xB7 +5 for "+["Moonsteel","Midnight","River mist"][H.finish]+" on time",te=Z?(H.replacement?"<p>Replacement supplies issued.</p>":"")+(e.day>H.due?"<p>Late delivery accepted without premium or trust.</p>":"")+(H.index>=2&&!e.pending.length?T("Release brief",()=>{for(let re of e.items)re.commission?.orderId===H.orderId&&delete re.commission;delete i.active,S("Brief released. Your stock is unchanged.")},!0,"releaseBrief","link"):""):T("Accept \xB7 "+H.client,()=>{Ng(i,H.index)&&S("Accepted \xB7 "+H.title)},!e.pending.length,"brief"+H.index);return'<div class="brief">'+(ie?"":'<img class="standard" src="textures/guild/banner.webp" alt="">')+'<div class="letter"><h2>'+H.client+" \xB7 "+H.title+"</h2><p>\u201C"+H.brief+'\u201D</p><div class="terms">'+C+"<br>"+w+" \xB7 "+V+"<br>Personal trust "+(i.trust?.[H.patronId]??0)+(H.index<2?" \xB7 Metal and charcoal supplied":"")+"</div>"+te+"</div></div>"}).join("<hr>")}function N(){let B=["Guild poster","Market rates","Coffee & food","Display","Yard \xB7 Straw knight"],z=["Poster","Market","Food","Display","Knight"];return'<div id="routes"><small>Walk to</small><div class="stationList">'+Lo.map((Y,H)=>T(Ns(H)+Y,()=>_(H),!0,"visit"+H)).join("")+'</div><div class="two">'+B.map((Y,H)=>T(Ns(H+5)+Y,()=>_(H+5),!0,"visit"+z[H])).join("")+sx(i,T,t,D)+"</div><hr><small>Workshop business</small><p>"+Pl(e)+"<br>Renown "+e.shift.rep+" \xB7 "+Wo(e)+'</p><div class="two">'+T(Ke(e)<30&&!Di(e).length?"Visitors arrive at Smithing 30":"Village orders \xB7 "+Di(e).length,()=>M(8),!0,"orders")+T("Production & staff",()=>M(7),!0,"staff")+"</div>"+k()+"</div>"}let X=(B,z,Y)=>Ll(e,B,z,n,Y),G=dx(i,T,S,M,X,()=>_(3));function Q(){if(!y()||Jn||e.pending?.length||Ke(e)<30||document.hidden)return;let B=e.shift,z=Di(e).find(Z=>!Z.due&&!Z.seen);if(!z||B.visitDay===e.day)return;v.pause();let Y=document.createElement("dialog");Y.id="visitor";let H={},ie=(Z,C,w,V)=>(H[V]=C,'<button id="'+V+'" class="'+(V.startsWith("accept")?"primary":"sub")+'">'+Z+"</button>");Y.innerHTML="<small>A VISITOR AT THE SMITHY</small><br>"+G.orders(z,ie)+'<button id="later" class="sub">Review later in the journal</button>',document.body.append(Y),Y.onclose=()=>Y.remove(),Y.onclick=Z=>{let C=Z.target.id;(C==="later"||H[C])&&(Y.close(),Y.remove(),H[C]&&(M(8),H[C]()))},Y.showModal(),z.seen=!0,B.visitDay=e.day,t(),n(580)}function se(){return"<p>One serving of each per day. Stamina stops at 120.</p>"+pu.map((B,z)=>{let Y=e.shift.meals?.[z]===e.day;return T(B.name+" \xB7 "+B.price+' silver<div class="by">'+(Y?"Back tomorrow":"+"+B.gain+" stamina")+"</div>",()=>S(Lp(i,z)),!Y&&e.stamina<120&&i.silver>=B.price,"meal"+z)}).join("")+T("Return to work",R)}function q(){return[!1,!0].map(B=>"<small>"+(B?"Dagger table":"Wall rack")+"</small>"+(qd(e.items,B).map(z=>'<p class="stockLine">'+c.image(z)+z.name+" \xB7 #"+z.id+" \xB7 "+z.value+" silver</p>").join("")||"<p>Space for five pieces.</p>")).join("<hr>")+T("Inspect stock",()=>c.open(!0))}function me(){let B=hr(e);d("logTime").textContent="Day "+e.day+" \xB7 "+B.slice(0,5),d("period").textContent=B.slice(5),d("world").style.filter="brightness("+(e.shift.minute<360||e.shift.minute>=1260?.57:e.shift.minute>=1020?.8:1)+")",d("deskTime")&&(d("deskTime").textContent="D"+e.day+" \xB7 "+B.slice(0,5)),d("queue")&&(d("queue").textContent=Mf(e))}setInterval(()=>{i.loading||Q(),me()},500);function ge(){return'<div class="recipes">'+Ho(e).map(([[B,z],[Y,H],ie],Z)=>{let C=zo(e,10),w=Xo(e,Z?Z<4?3.5:5:2.5),V=Hr(e)>=ie&&e.stock[B]>=z&&(!Z||e.stock[1]>=1)&&Rl(e)>=C;return T(cr(Y)+"<span>"+z+" "+kt[B]+" \u2192 "+H+" "+kt[Y]+(Z===7?" + 1 crude iron":"")+'<div class="by">'+(Hr(e)<ie?"Requires Smithing "+ie:(Z?"1 charcoal \xB7 ":"")+C+" stamina \xB7 "+fi(e,30))+"</div></span>",()=>X("Refining "+kt[Y],w,()=>{let te=Br(Ke(e),ie).q,re=Mp(e,Z);re&&(Or(e,Y,H,te),hi(i,30),S(Li([te])+" \xB7 "+re,"ref"+Z))}),V,"ref"+Z)}).join("")+"</div>"+k()}function ee(){return"<p>One piece per firing.</p>"+(e.items.map((B,z)=>{let Y=zo(e,16);return T(B.name+(B.id?" #"+B.id:"")+" \xB7 1 charcoal \xB7 "+Y+" stamina \xB7 "+fi(e,45),()=>X("Salvage \xB7 "+B.name,Xo(e,3+B.tier*.55),()=>{let H=wp(e,z);H&&(Or(e,B.id?3+B.tier:Math.max(4,B.tier+2),2,Br(Ke(e),B.tier*5).q),hi(i,45),S(H,"smelt"))}),e.stock[1]>=1&&Rl(e)>=Y,"smelt"+z)}).join("")||"<p>No salvage. Visit Trade.</p>")+k()}function ne(B){let z=i.silver-B;return z<0?-z+" silver short":z+" silver left"}function _e(){return(e.shift.tools?"":T("Improve bench \xB7 45 silver \xB7 10% faster routine work",()=>{i.silver-=45,e.shift.tools=!0,S("Bench improved")},i.silver>=45))+T("Sell from stock \u2192",()=>c.open(!0),!0,"tradeStudio")+T("Collect salvage \xB7 Free daily",()=>{let B=(e.day-1)%Ut.length,z=Math.min(5,2+Math.floor(Ke(e)/20));e.items.push({type:B,tier:z,name:"Salvaged "+Ut[B]}),e.stock[0]+=4,e.stock[2]+=2,e.lootDay=e.day,S("+4 hardwood \xB7 +2 ore \xB7 "+Ut[B],"loot")},e.lootDay!==e.day,"loot")+[0,2,1].map(B=>{let z=[3,5,4][B];return T(cr(B)+"Buy 4 "+kt[B]+" \xB7 "+z+' silver<div class="by">'+e.stock[B]+" in stock \xB7 "+fi(e,15)+" \xB7 "+ne(z)+"</div>",()=>{i.silver-=z,hi(i,15),e.stock[B]+=4,S("Bought 4 "+kt[B]+" \xB7 \u2212"+z+" silver")},i.silver>=z,"buy"+B)}).join("")+(e.helper?"<p>Mira \xB7 "+e.energy+" stamina</p>":T('Hire a charcoal burner \xB7 30 silver<div class="by">'+ne(30)+"</div>",()=>{i.silver-=30,e.helper=!0,S("Mira hired \xB7 Open Production to assign work")},i.silver>=30,"hire"))+k()}function ue(){let B=T("Open forge \u2192",()=>c.open(!1),!0,"forgeStudio","primary"),z=T("Tools \xB7 Nails & horseshoes",()=>c.open(!1,0),!0,"openTools")+T("Production & staff",()=>M(7));return zr(e)?(i.signature?"":T("Choose your mark",s,!0,"stamp","primary"))+B+z+k():B+z+"<p>Make nails and reach Smithing 5 to sign your mark. First dagger at 10.</p>"+k()}function Me(){return G.bed()}function ke(){return T(e.shift.goods[0]+" nails \xB7 "+e.shift.goods[1]+" horseshoes \u2192",()=>M(7))+T("Browse stock in 3D \u2192",()=>c.open(!0),!0,"stockStudio","primary")+(e.items.map((B,z)=>'<p class="stockLine">'+c.image(B)+B.name+" \xB7 Tier "+B.tier+(B.id&&B.parts?" \xB7 #"+B.id+' <b class="testStatus">'+Gd(B)+"</b>":"")+(B.id===e.equipped?" \xB7 Equipped":"")+'</p><div class="row">'+(B.id&&B.parts?E(Co(B)===3?"Practice":Co(B)?"Continue test":"Test",()=>v.go(9,B.id),"testPiece"+B.id):"")+(B.id&&[0,3].includes(B.type)?E("Inspect",()=>r(B),"inspect"+z):"")+(B.id?E(B.id===e.equipped?"Unequip":"Equip",()=>{e.equipped=e.equipped===B.id?null:B.id,S("Loadout updated")}):"")+E("Sell \xB7 "+(B.value||5),()=>{Gr(e,z),i.silver+=B.value||5,S("Sold "+B.name)},"sell"+z)+E("Smelt \u2192",()=>_(1))+"</div><hr>").join("")||"<p>No weapons in stock.</p>")+k()}function be(){return"<p>"+Pl(e)+"</p><p>Endurance "+e.end+" \xB7 +"+e.end*10+"% XP<br>Learning limit "+Oo(e)+" \xB7 "+e.xp+" XP</p>"+T("Raise Endurance \xB7 "+El(e)+" points",()=>{e.end++,S("Learning limit raised")},El(e)>0,"raise")+'<div class="by">Earn a point every 15 levels. Nails train to 10, horseshoes to 25. Forged designs train 50 levels past their requirement.</div><div class="perkList">'+bp.map(([B,z,Y])=>'<div class="'+(Ke(e)>=B?"earned":"")+'"><b>'+B+"</b><div>"+(Ke(e)>=B?"\u2713 ":"")+z+'<div class="by">'+Y+"</div></div></div>").join("")+"</div>"+(e.helper?"<p>Mira \xB7 Smithing "+Math.floor(e.helperXP/10)+" \xB7 "+e.energy+" stamina</p>":"")}function pe(){g!==-1&&M(),d("routes").scrollIntoView({block:"start"})}function ve(){let B=[["Overview",()=>M()],["Stations",pe],["Inventory",()=>M(5)],["Perks",()=>M(6)]];return i.signature&&B.push(["Mark",s]),'<div class="deskNav" role="navigation" aria-label="Journal pages">'+B.map(([z,Y],H)=>E(z,Y,"page"+H)).join("")+"</div>"}d("log").innerHTML=vn("journal")+'Journal <span id="logTime"></span><span id="period"></span>';function D(){A.clear(),qt(e),me(),h.hidden||v.exhibit(e.items),h.dataset.station=String(g),d("meters").innerHTML=E(vn("hammer")+"Smithing "+Ke(e),()=>M(6),"skills")+"<span>"+vn("stamina")+'<span class="srOnly">Stamina </span><span class="bar"><span style="width:'+Math.min(100,100*e.stamina/120)+'%"></span></span>'+e.stamina+"</span><span>"+vn("silver")+i.silver+" silver</span>"+E(vn("bag")+"Inventory ("+e.items.length+")",()=>M(5),"bag");let B='<div class="bookTitle"><span>Workshop Journal</span></div><div id="funds"><span>'+vn("silver")+'<b id="balance">'+i.silver+" silver</b></span><span>"+vn("stamina")+e.stamina+" stamina</span><span>"+vn("time")+'<span id="deskTime">D'+e.day+" \xB7 "+hr(e).slice(0,5)+"</span></span>"+T("\xD7 Close",R,!0,"shut","link")+"</div>",z=[...Lo,"Inventory","Perks","Production","Village orders","Guild poster","Market rates","Coffee & food","Finest stock"][g],Y=g<0?"":'<div class="deskHeading"><h1>'+(g<5?Ns(g):"")+z+"</h1><small>Smithing "+Ke(e)+" \xB7 "+e.xp+" XP</small></div>",H=g<0?N():[ge,ee,_e,ue,Me,ke,be,G.staff,G.orders,()=>'<img style="width:100%" src="'+_f+'" alt="Ye Smith\u2019s Calling \xB7 A guide to the trade">',()=>'<img style="width:100%" src="'+yf+'" alt="Market rates by quality in silver">',se,q][g](),ie=Xt(e),Z='<div class="resources">'+kt.map((te,re)=>'<span title="'+te+" \xB7 "+Li(ie[re])+'">'+cr(re)+'<span class="srOnly">'+te+" </span>"+e.stock[re]+"</span>").join("")+"</div>";d("purse")?.remove(),h.insertAdjacentHTML("beforeend",'<div id="purse"><div class="milestone">'+(Ke(e)<30?"Visitors at Smithing 30 \xB7 "+Ke(e)+" / 30":Pl(e))+"</div>"+Z+"</div>"),u.innerHTML=B+Z+ve()+'<div class="scrollDesk">'+Y+(a()?"":"<p>Session only \xB7 Storage unavailable</p>")+(x?'<div role="status" id="notice">'+x+"</div>":"")+'<div id="advice">'+F()+"</div>"+(g>=0&&g<=3&&(g===3?e.stamina:Rl(e))<Wr?T("Low stamina \xB7 Walk to rest",()=>_(4)):"")+H+"</div>";let C=u.querySelectorAll(".deskNav button"),w=u.querySelector(".scrollDesk");function V(){let te=w.querySelector("#routes"),ae=te&&te.offsetTop>w.scrollTop+w.clientHeight/2?0:g===5?2:g===6?3:1;C.forEach((Re,j)=>Re.setAttribute("aria-current",j===ae?"page":"false"))}w.onscroll=V,V(),document.querySelectorAll("#shop [data-act]").forEach(te=>te.onclick=A.get(te.dataset.act))}function I(B=!1,z=""){let Y=h.hidden;if(h.hidden=!1,p.hidden=!0,x="",R(),v.set(!0),B)return M(-1,z);Y&&g>=0?M(g):D()}return Object.assign(I,{follow:b})}var je=i=>document.getElementById(i),$n=je("scene"),ci=je("panel"),tu=document.querySelector("dialog"),Dx=document.querySelector("article"),op=new os,Jd=new kn(-6,6,4,-4,.1,1e4);Jd.position.z=5e3;op.add(At);var nu=new So({canvas:$n,alpha:!0,antialias:!0});nu.setPixelRatio(Math.min(devicePixelRatio,2));var di=1,iu=.095,ru=0,Ai,Dn,Nx,Ls,ap=0,No=0,ks=0,Ux=0,Do=new Map;function kr(){At.rotation.set(iu,ru,Nx,"ZYX"),At.scale.setScalar(Ls*di);let i=new U(ap,0,0).applyQuaternion(At.quaternion).multiplyScalar(-Ls*di);At.position.set(i.x+No,i.y+ks+Dn*.015,0),nu.render(op,Jd),je("zoom").textContent=Math.round(di*100)+"%",je("hint").textContent=di>1?"Drag to pan":"Drag to rotate"}function su(i,e){di=e,ap=i,No=ks=ru=0,iu=.095,kr()}function Ri(){Ud.value=0,je("light").value=0,su(0,1)}function lp(){if(!$n.clientWidth)return;Ai=$n.clientWidth,Dn=$n.clientHeight;let i=!je("atelier").hidden&&!je("heat"),e=i&&[1,2,4].includes(Ux),t=i?Math.max(0,Dn-(e?185:155))*(e?.43:.72):Dn*.59,n=e?Math.min(Ai*.78,Math.max(Dn-110,80)*2.35):Ai*.83;Nx=-Math.atan2(t,n),Ls=Math.hypot(t,n)/10,nu.setSize(Ai,Dn,!1),Object.assign(Jd,{left:-Ai/2,right:Ai/2,top:Dn/2,bottom:-Dn/2}),Jd.updateProjectionMatrix(),kr()}new ResizeObserver(lp).observe($n);function vl(i,e=Ai/2,t=Dn*.485){let n=Math.max(1,Math.min(10,di*i));No=(No-e+Ai/2)*n/di+e-Ai/2,ks=(ks+t-Dn*.485)*n/di-t+Dn*.485,di=n,n===1&&(ap=No=ks=0),kr()}je("minus").onclick=()=>vl(.8);je("plus").onclick=()=>vl(1.25);je("reset").onclick=Ri;je("blade").onclick=()=>su(1.1,2.55);je("hilt").onclick=()=>{let i=Math.min(2.4,(Dn-165)/Ls/3.38,Ai/Ls/4.35);su(-3.21,i),ks=.39*Ls*i,kr()};je("seal").onclick=()=>su(-4.7,Math.min(7,Dn/Ls*.88));je("light").oninput=i=>{Ud.value=i.target.value*.016,kr()};$n.onwheel=i=>{i.preventDefault(),vl(Math.exp(-i.deltaY*.0016),i.offsetX,i.offsetY)};$n.ondblclick=i=>di>1?Ri():vl(3,i.offsetX,i.offsetY);$n.onpointerdown=i=>{$n.setPointerCapture(i.pointerId),Do.set(i.pointerId,i)};$n.onlostpointercapture=i=>Do.delete(i.pointerId);$n.onpointermove=i=>{let e=Do.get(i.pointerId);if(!e)return;Do.set(i.pointerId,i);let t=i.clientX-e.clientX,n=i.clientY-e.clientY;if(Do.size===2){let r=[...Do.values()].find(o=>o!==i),s=o=>Math.max(1,Math.hypot(o.clientX-r.clientX,o.clientY-r.clientY));vl(s(i)/s(e),(r.offsetX+i.offsetX)/2,(r.offsetY+i.offsetY)/2)}else di>1&&!i.shiftKey?(No+=t,ks-=n):(iu+=n*.014,ru+=t*.008);kr()};$n.onkeydown=i=>{i.key.startsWith("Arrow")&&(i.preventDefault(),ru+=i.key==="ArrowRight"?.15:i.key==="ArrowLeft"?-.15:0,iu+=i.key==="ArrowUp"?.15:i.key==="ArrowDown"?-.15:0,kr())};var ko,gl=!0;function Dr(i=470){if(!gl||!window.AudioContext)return;ko??=new AudioContext;let e=ko.createOscillator(),t=ko.createGain();e.frequency.value=i,e.connect(t),t.connect(ko.destination),t.gain.value=.05,t.gain.exponentialRampToValueAtTime(1e-4,ko.currentTime+.7),e.start(),e.stop(ko.currentTime+.71)}function Fx(){je("sound").innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none"><path d="M3 9H7L12 4V20L7 15H3Z '+(gl?"M15 8Q19 12 15 16M18 4Q26 12 18 20":"M16 9L22 15M22 9L16 15")+'"/></svg>'}Fx();je("sound").onclick=()=>{gl=!gl,Fx(),Dr()};var pl=["Moonsteel","Midnight","River mist"],DM=["#697580,#f6fcff,#919fa8","#223241,#9aafcd,#364962","#817463,#efe8d5,#80796c"];function ou(i){return'<svg width="41" height="41" viewBox="0 0 100 100"><path fill="none" stroke="currentColor" stroke-width="4" d="M'+Eo[i].join(" L")+'"/></svg>'}var Bx="makers-career-v2",Xe={signature:null,skill:0,silver:0,count:0,archive:[],finish:0,royal:!1},xl=!0;try{let i=localStorage.getItem(Bx);i?(Xe=JSON.parse(i),!Xe.version&&!localStorage.getItem("makers-before-09")&&localStorage.setItem("makers-before-09",i)):Xe.archive=JSON.parse(localStorage.getItem("makers-v1")||"[]").map(({m:e,f:t,initials:n})=>({m:e,f:t,initials:n||""}))}catch{xl=!1}var rp=document.hidden?null:performance.now();function cp(){let i=performance.now();rp!=null&&(Xe.playMs=(Xe.playMs??0)+i-rp),rp=document.hidden?null:i}document.addEventListener("visibilitychange",cp);function yl(){cp(),Xe.shop?.shift&&(rl(Xe),Ug(Xe),Xe.shop.pending.some(i=>i.type===0)&&(Xe.firstSwordMs??=Xe.playMs)),Xe.version=Bd;try{localStorage.setItem(Bx,JSON.stringify(Xe)),xl=!0}catch{xl=!1}}var or=()=>kg(Xe.skill),au=()=>df(Xe),sp=i=>Ts[i.m]+(i.initials?" \xB7 "+i.initials:"");function Uo(i){Ro(i.f,i.m,i.initials,i.wear??(Lt?.wear||0),i.parts||Lt?.parts,i.type??Lt?.type??0),kr()}function lu(i){Dx.innerHTML=i,tu.showModal()}je("close").onclick=()=>tu.close();je("bench").onclick=()=>ml();je("help").onclick=()=>{lu(`<small>WORKSHOP GUIDE</small>
<p><label>Workshop graphics <select id="graphics"><option value="auto">Automatic</option><option value="low">Performance</option><option value="medium">Balanced</option><option value="high">High</option></select></label> <span id="graphicsStatus"></span></p><h2>Your first shift</h2><p>Walk in through the gap in the woven fence, or select a station to walk there. Use WASD to walk, move the mouse to look and press E near a station. Tap Alt to toggle the cursor. Click the workshop for continuous mouse capture and press Esc to release. On touchscreens use the left stick and swipe to look. J opens the journal with routes to every station. H hides labels. Accept Osric\u2019s working knife in the journal. Make nails at Forge \u2192 Tools to train and choose your mark. Rest at the cot and visit Trade for daily salvage.</p>
<p>Trace your mark once. Each new commission bears it automatically. Choose Mark in the workshop to update it. Earlier pieces keep their original signatures.</p>
<p>Deliver for 1 guild point or pass the optional guild trial for 2. Match a patron\u2019s preferred finish for 5 extra silver. Select your rank to see unlocks.</p>
<p>Drag to rotate, scroll or pinch to zoom, then drag to pan. Shift-drag or use the arrow keys on the sword to rotate a close-up.</p>
<p>At Forge, choose parts and start work. Resume unfinished pieces from the journal. Inspect or sell finished work in Stock. Progress is stored in this browser.</p>`);let i=je("graphics");i.value=kd(),i.onchange=()=>{try{localStorage.setItem(Qh,i.value),je("graphicsStatus").textContent="Applies on reload."}catch{je("graphicsStatus").textContent="Storage unavailable."}}};function Qd(){let i=or(),e=Ti[i+1];return`<button id="career"><span>${Ti[i].name} \u203A</span><span>${Xe.silver} silver</span></button>
 <div class="track"><div style="width:${e?100*(Xe.skill-Ti[i].skill)/(e.skill-Ti[i].skill):100}%"></div></div>
 <div class="by stats">${Xe.skill} guild points \xB7 ${e?e.skill-Xe.skill+" to "+e.name:"All marks unlocked"}</div>
 ${xl?"":"<p>Storage unavailable. Progress lasts for this session only.</p>"}`}function Ox(){lu("<small>GUILD REGISTER</small><h2>Mark progression</h2><p>"+Xe.skill+" guild points \xB7 "+Xe.count+" delivered \xB7 "+Xe.silver+" silver</p>"+Ti.map((i,e)=>`
 <div class="tier ${e>or()?"locked":""}"><div class="label">${i.name}<span>${i.skill} guild points \xB7 ${e?e+" letter"+(e>1?"s":""):"No letters"}</span></div>
 <div class="row">${i.marks.map(t=>ou(t)).join("")}</div></div>`).join("")+"<p>New briefs earn one point or two with the trial. Repeated work needs excellence after two deliveries. Read court requirements in the journal.</p>")}function eu(){je("career").onclick=Ox}function bl(){if(!Lt)return ml();if(!Xe.signature)return dp();let i=au(),e=sl(i,{...Lt,f:Xe.finish},Ei.day);if(!Xe.active||!e.accepted){ci.innerHTML=Qd()+"<h1>"+Lt.name+"</h1><p>"+(Xe.active?e.verdict:"Accept a brief in the journal first.")+'</p><button class="primary" id="keepPiece">Keep in stock</button>',je("keepPiece").onclick=ml,eu(),Uo(Lt);return}ci.innerHTML=Qd()+`<small>${Lt.quality.toUpperCase()} \xB7 COMMISSION &nbsp; ${String(Xe.count+1).padStart(2,"0")}</small><h1>${i.title}</h1>
 <p>\u201C${i.brief}\u201D</p><div class="by">\u2014 ${i.client}</div>
 <div class="label">Finish<span>${pl[Xe.finish]}</span></div><div class="row">${DM.map((t,n)=>`<button title="${pl[n]}" aria-pressed="${n===Xe.finish}" class="metal choice ${n===Xe.finish?"selected":""}" style="background:linear-gradient(130deg,${t})"></button>`).join("")}</div>
 <div class="by">${e.checks.map(t=>t.key+" "+t.score).join(" \xB7 ")} \xB7 ${e.late?"Late \xB7 no premium":"+5 silver for "+pl[i.finish]}</div>
 <button id="edit">${ou(Lt.m)}<span>${sp(Lt)}</span><span>Keep in stock \u203A</span></button>
 <button class="primary" id="deliver">Deliver \xB7 ${e.paid} silver</button>
 <button id="trial" class="sub">Guild trial \xB7 +1 bonus guild point</button>`,eu(),ci.querySelectorAll(".metal").forEach((t,n)=>t.onclick=()=>{Xe.finish=n,Lt.f=n,yl(),Dr(),bl(),ci.querySelectorAll(".metal")[n].focus()}),je("edit").onclick=ml,je("deliver").onclick=()=>zx(!1),je("trial").onclick=UM,Uo({...Lt,f:Xe.finish})}function dp(){Lt=null,up(),Ri();let i={...Xe.signature||{m:16,initials:""}},e=or(),t=Ti.slice(0,e+1).flatMap(r=>r.marks);ci.innerHTML=Qd()+`<small>SMITH\u2019S SIGNATURE</small><h1>${Xe.signature?"Change your mark":"Choose your mark"}</h1>
 <p>${Xe.signature?"Your new mark will appear on future pieces. Your collection keeps its original seals.":"Every piece you deliver will carry this mark. You can change it as your skill grows."}</p>
 <div class="label">Symbol<span id="symbol"></span></div>
 <div class="marks ${e===0?"starter":""}">${t.map(r=>`<button title="${Ts[r]}" class="choice">${ou(r)}</button>`).join("")}</div>
 ${e?`<label class="label">Initials \xB7 up to ${e}<input id="letters" maxlength="${e}" placeholder="${"ABC".slice(0,e)}" autocomplete="off"></label>`:'<div class="by bonus">Lettering unlocks at Journeyman \xB7 3 guild points</div>'}
 <button class="primary" id="sign">${Xe.signature?"Update":"Set"} maker\u2019s mark</button>
 <button class="sub" id="cancel">${Xe.signature?"Keep current mark":"View skill unlocks"}</button>`,eu();function n(){je("symbol").textContent=Ts[i.m],ci.querySelectorAll(".choice").forEach((r,s)=>{r.classList.toggle("selected",t[s]===i.m),r.setAttribute("aria-pressed",String(t[s]===i.m))}),Uo({...i,f:0,wear:Math.max(0,1-Ke(Ei)/28)})}ci.querySelectorAll(".choice").forEach((r,s)=>r.onclick=()=>{i.m=t[s],Dr(),n(),je("seal").click()}),e&&(je("letters").value=i.initials,je("letters").oninput=r=>{i.initials=r.target.value.toUpperCase().replace(/[^A-Z]/g,"").slice(0,e),r.target.value=i.initials,n(),je("seal").click()}),je("sign").onclick=()=>NM(i),je("cancel").onclick=Xe.signature?()=>{Ri(),bl()}:Ox,n()}je("library").onclick=()=>{let i=Xe.archive;lu("<small>WORKSHOP ARCHIVE</small><h2>Collection</h2>"+(i.length?i.map((e,t)=>`<button class="entry">${ou(e.m)}<div>${e.title||"Prototype"} \xB7 #${i.length-t}<div class="by">${pl[e.f]} \xB7 ${sp(e)}</div></div></button>`).join(""):"<p>Deliver your first commission to display it here.</p>")),Dx.querySelectorAll(".entry").forEach((e,t)=>e.onclick=()=>{tu.close(),Lt=null,up(),Ri();let n=i[t];Uo(n),ci.innerHTML=`<small>COLLECTION \xB7 #${i.length-t}</small><h1>${n.title||"Prototype"}</h1><p>${n.client||"From your original workshop"}</p><div class="by">${n.quality||""}</div>
 <div class="divider"></div><p>${pl[n.f]} \xB7 ${sp(n)}</p>${n.paid?`<p>${n.paid} silver \xB7 +${n.gain} guild points${n.standing==null?"":`<br>+${n.trustGain} trust \xB7 +${n.standing} standing in ${n.regionId}`}</p>`:""}
 <button class="primary" id="back">Return to workshop</button>`,je("back").onclick=je("bench").onclick})};function zx(i){let e=or(),t=au();if(!Xe.active||!Lt||!Ei.items.includes(Lt))return;let n=Fg(Xe,i,Lt);Object.assign(Xe,n),cp(),Lt.type===0&&(Xe.firstSwordDeliveryMs??=Xe.playMs),Lt=null,yl(),Dr(780);let r=n.archive[0];Ri(),Uo(r),ci.innerHTML=Qd()+`<small>COMMISSION DELIVERED</small><h1>${t.title}</h1><p>\u201C${r.verdict}${$p(r.results?.grind)}\u201D</p><div class="by">\u2014 ${t.client}</div>
 <div class="divider"></div><p>+${r.paid} silver &nbsp; \xB7 &nbsp; +${r.gain} guild points<br>+${r.trustGain} trust \xB7 +${r.standing} standing in ${r.regionId}</p>
 ${e<or()?`<button class="promotion" id="upgrade">Promoted to ${Ti[or()].name}<br><span>${Ti[or()].marks.length} new symbols \xB7 ${or()} initial${or()>1?"s":""} \u203A</span></button>`:""}
 <button class="primary" id="back">Return to workshop \u2192</button>`,eu(),je("upgrade")&&(je("upgrade").onclick=dp),je("back").onclick=bl}function NM(i){let e=Eo[i.m],t=0;lu("<small>YOUR SIGNATURE</small><h2>"+Ts[i.m]+'</h2><p>Trace the gold points in order, returning to the start. Drag or tap each point.</p><svg id="trace" viewBox="0 0 100 100"></svg><button class="primary" id="step"></button>');let n=je("trace");function r(){n.innerHTML='<circle cx="50" cy="50" r="48" stroke="#977443" fill="#101617"/><path stroke="#73634a" stroke-dasharray="2 2" fill="none" d="M'+e.join(" L")+'"/>'+(t?'<path stroke="#fbd489" stroke-width="2" fill="none" d="M'+e.slice(0,t).join(" L")+'"/>':"")+e.slice(0,-1).map(([a,l])=>'<circle cx="'+a+'" cy="'+l+'" r="1.5" fill="#b9a681"/>').join("")+'<circle cx="'+e[t][0]+'" cy="'+e[t][1]+'" r="5" fill="#f4c77d"/><text x="'+e[t][0]+'" y="'+(e[t][1]+2)+'" text-anchor="middle" fill="#101010" font-size="7">'+(t+1)+"</text>",je("step").textContent="Trace point "+(t+1)+" of "+e.length}function s(){if(Dr(350+t*45),++t<e.length)return r();Xe.signature={...i},yl(),tu.close(),Ri(),cu.follow("mark","Your mark is ready")||bl()}je("step").onclick=s,n.onpointerdown=a=>{n.setPointerCapture(a.pointerId),o(a)},n.onpointermove=a=>{a.buttons&&o(a)};function o(a){if(t>=e.length)return;let l=n.getBoundingClientRect(),[c,d]=e[t];Math.hypot((a.clientX-l.left)*100/l.width-c,(a.clientY-l.top)*100/l.height-d)<8&&s()}r()}function UM(){let i={...Lt,f:Xe.finish};Ri();let e=[i,{...i,m:(i.m+1)%Ts.length},{...i,f:(i.f+1)%3}];for(let r=2;r;r--){let s=Math.floor(Math.random()*(r+1));[e[r],e[s]]=[e[s],e[r]]}ci.innerHTML='<small>GUILD TRIAL</small><h1>Find your work</h1><p>Compare all three pieces. Look closely at the finish and your seal.</p><div class="row">'+["I","II","III"].map(r=>'<button class="choice">'+r+"</button>").join("")+'</div><p id="note" role="status"></p><button class="primary" id="pick">Identify & deliver</button><button class="sub" id="leave">Return to workshop</button>';let t=ci.querySelectorAll(".choice"),n;t.forEach((r,s)=>r.onclick=()=>{n=s,t.forEach(o=>o.classList.toggle("selected",o===r)),Uo(e[s]),je("note").textContent=""}),je("leave").onclick=je("bench").onclick,t[0].click(),je("pick").onclick=()=>{if(e[n]!==i){Dr(170),je("note").textContent="Look again. The "+(e[n].m===i.m?"finish":"mark")+" is different.";return}zx(!0)}}var Ei=Xe.shop??=_p(),Lt=null;function up(){hp.close(),je("shop").hidden=!0,document.querySelector("main").hidden=!1,lp()}function Hx(i){Lt=i,Xe.finish=i.f||0,up(),Ri(),bl()}Al(Ei);if((Xe.version??0)<14){Xe.count>=8&&Xe.skill>=15&&(Ei.shift?.rep??0)>=20&&(Xe.legacyCourt=!0);for(let i of[...Ei.pending,...Ei.items])i.commission?.orderId?.startsWith("letter-")&&delete i.commission}var hp=jg(Xe,yl,i=>{Ux=i.type,Ro(i.f||0,i.m??16,i.initials,i.wear||0,i.parts,i.type),lp()},(i,e)=>Ig(nu,op,i,e),ml,Hx,Dr,Ri,au,(i,e)=>cu.follow(i,e)),cu=kx(Xe,Ei,yl,Dr,Hx,dp,au,()=>xl,()=>gl,hp);function ml(){hp.close(),Lt=null,cu()}cu(!!Ei.pending?.length||!Xe.count&&Ke(Ei)<30);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
