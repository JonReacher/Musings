(()=>{var kf=["Straight","Slender","Broad","Tapered","Flared","Curved","Swept","Recurved","Arched","Crescent"],Uf=["Plain","Swept","Downswept","Compact","Wide","Short","Hooked","Long","Upswept","Bow"],Uu=["Chestnut","Russet","Teal","Ochre","Indigo","Flax","Olive","Black","Crimson","Blue"],Ff=Uu,Of=["Plain","Rimmed","Twin rim","Engraved","Gilded","Stepped","Ridged","Inlaid","Ornate","Regal"],ku=Array.from({length:10},(i,e)=>e+2+" bands"),Bf=Uu,$g=["Compact","Short","Broad","Wide","Great","Twin","Twin short","Twin broad","Twin wide","Twin great"],Zg=["Leaf","Broad leaf","Wide leaf","Great leaf","Slim leaf","Winged","Broad wing","Wide wing","Great wing","Slim wing"],Kg=Uu,jg=Array.from({length:10},(i,e)=>e+5+" flutes"),Jg=[[kf,Uf,Ff,Of],[$g,ku,Bf],[Zg,ku,Kg],[kf,Uf,Ff,Of],[jg,ku,Bf]];function gi(i,e,t){return Jg[i]?.[e]?.[t-1]||""}var cn=["Rough","Common","Fine","Masterwork"],Ka=[.65,1,1.4,2],Qg=[100,30,70,10,50],ja=(i,e)=>Qg[i]+(e-1)*15,Ja=(i,e)=>[10,7,9,6,8][i]*(1+(e-1)/4),gr=(i,e,t)=>Math.round([85,31,65,19,47][i]*(1+(e-1)*.65)*Ka[t]),fo=(i,e)=>i<e?0:Math.min(3,1+Math.floor((i-e)/25));function xr(i,e,t=Math.random()){let n=fo(i,e);return{normal:n,q:Math.max(0,Math.min(3,n+(t<.1?-1:t>=.9?1:0))),target:e}}function ei(i){return cn.map((e,t)=>i.filter(n=>n===t).length+" "+e).filter(e=>!e.startsWith("0 ")).join(" \xB7 ")}function zf(i){return'<div class="assay"><b>'+i+'</b><div><i style="height:'+i/1.8+'%"></i><em style="bottom:'+i/1.8+'%"></em></div><small>Skill</small></div>'}function Vf(i){return'<svg class="labour" viewBox="0 0 160 104" fill="#b4996c">'+(/Refining|Salvage|Charcoal/i.test(i)?'<path class="flame" fill="#dc5924" d="M37 75Q19 55 45 25Q39 47 55 49Q76 26 69 2Q113 29 105 52L124 30Q147 66 120 82Z"/><path class="flame" fill="#ffca59" d="M55 86Q42 58 69 45L70 64L89 31Q119 73 95 85Z"/><path d="M19 72H141L123 93H37Z"/><path fill="#473429" d="M27 76H133L129 81H31Z"/>':'<path d="M14 59H145Q132 73 106 74L99 85L119 94H40L59 85L52 73Q20 72 14 59"/><path fill="#ffac47" d="M34 53H115V59H34Z"/><g class="mallet"><path fill="#ac733a" d="M79 33H152V42H79Z"/><path d="M57 22H91V53H57Z"/><path fill="#f9de9c" d="M57 22H91V27H57Z"/></g><path class="flash" stroke="#ffbe47" stroke-width="3" d="M49 42L32 32M44 50L21 47M98 49L122 42"/>')+"</svg>"}function un(i){return i.lots??=Array.from({length:11},()=>[]),[...i.stock,...i.shift?.goods||[0,0]].forEach((t,n)=>{let r=i.lots[n];for(r.length>t&&r.splice(0,r.length-t);r.length<t;)r.push(1)}),i.lots}function Hi(i,e,t,n){un(i)[e].fill(n,-t)}function Qa(i,e,t,n){let r=un(i)[e].slice(0,t);return Math.round(r.reduce((s,o)=>s+Ka[o]*n,0))}var Ut=["Hardwood","Charcoal","Iron ore","Crude iron","Wrought iron","Iron","Steel","Fine steel","Thamaskene steel"],$t=["Sword","Axe","Polearm","Dagger","Mace"],zn=[["Blade","Guard","Grip","Pommel"],["Head","Shaft","Binding"],["Head","Shaft","Banner"],["Blade","Guard","Grip","Pommel"],["Crown","Shaft","Binding"]],ex=[1,2,3,4,5],Gi=i=>(i-1)%5+1;function el(i){for(;i.parts.length<zn.length;)i.parts.push(zn[i.parts.length].map(()=>[1]));return i.serial=Math.max(i.serial??0,...i.items.map(e=>e.id||0)),i.pending??=[],i}var Hf=[[10,"Charcoal Burner","Extra charcoal each batch"],[25,"Steel Maker","Direct steel recipe with crude iron returned"],[50,"Journeyman","First mace designs available"],[75,"Curious Smith","Double discovery chance"],[100,"Thamaskene","Refine the highest grade"],[125,"Practical Refiner & Smelter","Half stamina for both tasks"]];function tl(){return{pending:[],day:1,stamina:100,xp:0,end:2,stock:[8,0,5,0,0,0,0,0,0],practice:0,lootDay:0,helper:!1,assistant:!1,energy:100,helperXP:0,parts:zn.map(i=>i.map(()=>[1])),items:[{type:0,tier:2,name:"River watch relic"},{type:1,tier:2,name:"Abandoned axe"}],equipped:null,serial:0}}var po=i=>25+i.end*25,Ye=i=>Math.min(po(i),Math.floor(i.xp/10)),nl=i=>2+Math.floor(Ye(i)/15)-i.end,yr=i=>i.practice>0&&Ye(i)>=5,vr=i=>i.assistant?Math.floor(i.helperXP/10):Ye(i),il=i=>i.assistant?i.energy:i.stamina,mo=(i,e)=>vr(i)>=125?e/2:e;function Wi(i,e,t,n=!1,r=1/0){if(i.assistant&&!n)return i.energy<e?"":(i.energy-=e,i.helperXP+=t,"Mira +"+t+" XP");if(i.stamina<e)return"";let s=Math.max(0,Math.min(Math.min(po(i),r)*10-i.xp,Math.round(t*.5*(1+i.end*.1))));return i.stamina-=e,i.xp+=s,s?"+"+s+" Smithing XP":Ye(i)>=r?"Mastered \xB7 No XP":"Raise Endurance for more XP"}function Fu(i){let e=vr(i);return[[[0,2],[1,e>=10?4:3],0],[[2,1],[3,2],0],[[3,2],[4,2],0],[[4,2],[5,2],0],[[5,2],[6,2],10],[[6,2],[7,2],40],[[7,2],[8,2],100],[[5,1],[6,1],25]]}function Gf(i,e){let[[t,n],[r,s],o]=Fu(i)[e];if(vr(i)<o||i.stock[t]<n||e&&!i.stock[1])return"";let a=Wi(i,mo(i,10),10+e*2,!1,30+o);return a?(i.stock[t]-=n,i.stock[r]+=s,e&&i.stock[1]--,e===7&&i.stock[3]++,a+" \xB7 +"+s+" "+Ut[r]+(e===7?" \xB7 +1 Crude iron":"")):""}function _r(i,e){let[t]=i.items.splice(e,1);return(t===i.equipped||t.id&&t.id===i.equipped)&&(i.equipped=null),t}function Wf(i,e){let t=i.items[e];if(!t||!i.stock[1])return"";let n=Wi(i,mo(i,16),14+t.tier*4,!1,20+10*t.tier);if(!n)return"";_r(i,e),i.stock[1]--;let r=t.id?t.tier+3:Math.max(4,t.tier+2);i.stock[r]+=2,n+=" \xB7 +2 "+Ut[r];let s=i.parts[t.type];function o(){let a=s.flatMap((f,p)=>ex.map((g,x)=>[p,x+1]).filter(([,g])=>!f.includes(g)));if(!a.length)return"";let l=Math.min(...a.map(f=>f[1])),c=a.filter(f=>f[1]<=Math.max(l,t.tier)),[u,h]=c[Math.floor(Math.random()*c.length)];return s[u].push(h),s[u].sort()," \xB7 Learned "+gi(t.type,u,h)+" "+$t[t.type]+" "+zn[t.type][u]}return t.tier>1&&(n+=o()),Math.random()<(vr(i)>=75?.4:.2)&&(n+=o()),n}function br(i,e){let t=Math.max(...e.map(Gi)),n=ja(i,t),[r,s,o,a=1]=e.map(l=>Gi(l)+(l>5?.5:0));return{tier:t,d:n,mat:t+3,stats:[12+i*3+r*5,48+s*3+o-r,36+o*4+a,45+i*19+r*4+s,(1+(r+s+i)*.15).toFixed(2),28+a*3+o*2+s]}}var Mr=20;function Xf(i,e,t,n,r){if(!zn[e]||!Number.isInteger(r)||r<1||r>5||i.pending.length)return!1;let{d:s,mat:o}=br(e,t);return!!n&&yr(i)&&Ye(i)>=s&&i.stamina>=Mr*r&&i.stock[1]>=r&&i.stock[o]>=2*r&&t.length===zn[e].length&&t.every((a,l)=>gi(e,l,a)&&i.parts[e][l].includes(Gi(a)))}function qf(i,e,t,n,r){let{tier:s,stats:o}=br(i,e),a=cn[n],l=Math.min(1,[.88,.43,.14,.03][n]+(1-r)*.25),c=Math.round(gr(i,s,n)*r);return{type:i,tier:s,name:a+" "+$t[i],quality:a,wear:l,value:c,stats:o,parts:[...e],...t}}var us="river-gate";function Ou(i,e){let t=i.items.findIndex(n=>n.id&&n.id===e);return t<0?null:_r(i,t)}function Yf(i,e,t){let n=Ou(i,e);return n&&t.push(n),n}function tx(i,e){return e===us?i.shop.shift.rep:i.regions?.[e]??0}function rl(i,e,t){let n=Math.max(0,tx(i,e)+t);return e===us?i.shop.shift.rep=n:(i.regions??={})[e]=n,n}var nx=i=>(i.day-1)*1440+i.shift.minute;function $f(i){for(let e of i.shipments??[])e.status==="sent"&&e.arrival<=nx(i.shop)&&(e.status="arrived")}var Zf=`<svg class="labour dawn" viewBox="0 0 280 100" aria-hidden="true">
<defs><linearGradient id="sunrise" x2="0" y2="1"><stop stop-color="#6483a1"/><stop offset=".67" stop-color="#ffc278"/><stop offset="1" stop-color="#ff9347"/></linearGradient><radialGradient id="halo"><stop stop-color="#fffaca"/><stop offset="1" stop-color="#ffcd5e" stop-opacity="0"/></radialGradient></defs>
<rect width="280" height="100" fill="#101d38"/><g fill="#ffefc6">${Array.from({length:33},(i,e)=>`<circle cx="${e*71%279}" cy="${e*e*7%65}" r="${e%3*.4+.4}"/>`).join("")}</g>
<rect class="daylight" width="280" height="100" fill="url(#sunrise)"/>
<path class="moon" fill="#fff5cb" d="M74 12a17 17 0 1 0 14 26A19 19 0 0 1 74 12"/>
<g class="sun"><circle cx="189" cy="33" r="55" fill="url(#halo)"/><circle cx="189" cy="33" r="16" fill="#fffbd8"/></g>
<path fill="#494044" d="M0 56L32 44L66 60L122 40L160 67L202 56L220 65L258 42L280 53V100H0Z"/>
<path fill="#1e1c20" d="M0 64L41 73V59H35L60 42L82 59H77V77L110 82L157 76L181 81L224 67V52L219 55L231 28L243 55L237 52V68L280 50V100H0Z"/>
<path fill="#edb565" d="M53 62h5v7h-5zM63 62h5v7h-5z"/></svg>`;function Kf(i){for(let e of i.orders)e.patronId??=["osric","edwin","matthias","agnes"][e.id],e.regionId??=us,e.orderId??="village-"+(i.orderSerial=(i.orderSerial??0)+1)}var go=4,Sr=15,Vn=[{name:"Nails",count:10,ore:1,energy:8,mastery:10,seconds:3,price:3,xp:18},{name:"Horseshoes",count:4,ore:2,energy:11,mastery:25,seconds:4,price:7,xp:22},{name:"Charcoal",count:3,ore:2,energy:10,seconds:2.5,price:0,xp:10},{name:"Gather hardwood",count:2,ore:0,energy:18,seconds:6,price:0,xp:6}],jf=[35,51,96,210],Xi=[["Osric","Village carpenter","The millwright finally laid the sill. Can you keep my lads in nails until the roof goes on?",100,3,2],["Edwin","Stablemaster","Six horses still stand barefoot. The south road is all flint.",24,2,3],["Matthias","Travelling merchant","Three marked daggers for the river fair. My buyers know good work.",3,2,4],["Agnes","Household steward","His lordship wants a ceremonial sword with a Swept guard for the oath taking.",1,4,8]];function Ht(i){i.assistant=!1,un(i);let e=i.shift??={minute:420,rep:0,relations:[0,0,0,0],goods:[0,0],queue:[],orders:[],message:"",tools:!1,debt:0};return!e.visitsStarted&&Ye(i)>=30&&(e.visitsStarted=!0,xi(i).length||e.orders.push({id:0})),Kf(e),e}var Bu=[0,2,5,10];function xo(i,e){return Ye(i)>=30&&i.shift.rep>=Bu[e]&&(e!==3||i.shift.relations[2]>0)}var xi=i=>i.shift.orders.filter(e=>e.due||xo(i,e.id));function yo(i){if(Ye(i)<30)return"First visitors at Smithing 30";let e=Bu.findIndex((t,n)=>n>0&&!xo(i,n));return e<0?"All visitor ranks unlocked":Xi[e][1]+" \xB7 "+Bu[e]+" renown"+(e===3&&i.shift.relations[2]<=0?" and merchant trust":"")}var zu=[{name:"Black coffee",gain:8,price:1},{name:"Bread & cheese",gain:15,price:2}];function Jf(i,e){let t=i.shop,n=Ht(t),r=zu[e];if(!r||t.stamina>=100||i.silver<r.price||n.meals?.[e]===t.day)return"";let s=Math.min(r.gain,100-t.stamina);return i.silver-=r.price,t.stamina+=s,(n.meals??=[])[e]=t.day,r.name+" \xB7 +"+s+" stamina"}function sl(i){let e=Ye(i),t=[[5,"Choose your mark"],[10,"First dagger"],[30,"Visiting customers and axes"],[40,"Fine steel"],[50,"First mace"],[70,"First polearm"],[75,"More discoveries"],[100,"First sword"],[125,"Lower refining costs"],[160,"Tier V swords"],[210,"Masterwork Tier V swords"]].find(([n])=>e<n);return e>=25+i.end*25?"Raise Endurance in Perks to keep learning":t?t[1]+" at Smithing "+t[0]:"Next goal \xB7 Earn "+(i.shift.rep+1)+" renown"}function hs(i){let e=Math.floor(Ht(i).minute),t=Math.floor(e/60);return[t,e%60].map(n=>String(n).padStart(2,"0")).join(":")+" \xB7 "+(t<6?"Night":t<12?"Morning":t<17?"Afternoon":t<21?"Evening":"Night")}function Qf(i){let e=i.shop,t=Ht(e),n=t.minute<420?420-t.minute:1860-t.minute;qi(i,n/Sr),t.minute=420,e.energy=e.stamina=100}function ti(i,e,t=!1){return Math.round(e*10*(i.shift?.tools?.9:1)*(1-Math.min(.2,(t?i.helperXP/10:Ye(i))*.002)))/10}function qi(i,e){let t=i.shop,n=Ht(t);for(n.minute+=e*Sr;n.minute>=1440;){if(n.minute-=1440,t.day++,t.helper){n.debt+=go;let o=Math.min(n.debt,i.silver);i.silver-=o,n.debt-=o,n.message="Mira received "+o+" silver. Balance due "+n.debt}let r=new Set;n.orders=n.orders.filter(o=>o.due&&o.due<=t.day?(r.add(o.id),n.rep=Math.max(0,n.rep-1),n.relations[o.id]--,n.message=Xi[o.id][0]+" left disappointed. \u22121 renown",!1):!0);let s=[3,2,1,0].find(o=>!r.has(o)&&!n.orders.some(a=>a.id===o)&&xo(t,o));Ye(t)>=30&&s!=null&&xi(t).length<3&&n.orders.push({id:s})}for(Kf(n),$f(i);e>0&&n.queue.length;){let r=n.queue[0],s=Math.min(r.left,e);if(e-=s,r.left-=s,r.left>0)break;let o=Vn[r.id];r.id===3?t.stock[0]+=r.output:r.id===2?t.stock[1]+=r.output:n.goods[r.id]+=r.output;let a=xr(Math.floor(t.helperXP/10),[0,5,0,0][r.id]).q;Hi(t,[9,10,1,0][r.id],r.output,a),t.helperXP+=o.xp,n.queue.shift(),n.message="Mira finished "+cn[a]+" \xB7 "+r.output+" "+o.name+" \xB7 +"+o.xp+" XP"}}function Vu(i,e,t){let n=Ht(i),r=Vn[e],s=e===2?0:2;if(!r||!i.helper||n.debt||!Number.isInteger(t)||t<1||t>10||i.energy<t*r.energy||i.stock[s]<t*r.ore)return!1;i.energy-=t*r.energy,i.stock[s]-=t*r.ore;for(let o=0;o<t;o++)n.queue.push({id:e,left:ti(i,r.seconds,!0),output:e===2&&i.helperXP>=100?4:r.count});return!0}function Hu(i,e){return i.items.filter(t=>t.id&&t.quality&&t.quality!=="Rough"&&(e===2?t.type===3:t.type===0&&t.parts?.[1]===2)).sort((t,n)=>t.value-n.value)}function ep(i,e){let t=i.shop,n=Ht(t),r=e.id,[s,,,o,,a]=Xi[r];if(!n.orders.includes(e)||!(e.due>t.day))return"";let l=[];if(r<2){if(n.goods[r]<o)return"";n.goods[r]-=o}else{let c=Hu(t,r).slice(0,o);if(c.length<o)return"";for(let u of c)Yf(t,u.id,l)}return i.silver+=e.pay,n.deliveries??=[],n.deliveries.push({...e,items:l,day:t.day}),rl(i,e.regionId,a),n.relations[r]++,n.orders.splice(n.orders.indexOf(e),1),s+" paid "+e.pay+" silver \xB7 +"+a+" renown"}var Cn=null;function ol(i,e,t,n,r,s=!1){if(Cn)return;let o=e==="Until morning";Cn=i;let a=document.createElement("dialog");a.id="working",a.oncancel=h=>h.preventDefault(),a.innerHTML='<small>RIVER GATE \xB7 AT WORK</small><h2></h2><progress max="1"></progress><p></p>',o&&(a.querySelector("small").textContent="RIVER GATE \xB7 REST"),a.querySelector("h2").textContent=e,a.querySelector("h2").insertAdjacentHTML("afterend",(o?Zf:Vf(e))+'<div id="temper"></div>'),document.body.append(a),a.showModal();let l=performance.now();a.querySelector("p").textContent=t.toFixed(1)+" seconds remaining",a.querySelector("progress").value=0;let c=-1,u=setInterval(()=>{let h=(performance.now()-l)/1e3;if(!o&&Math.floor(h*1.6)!==c&&(c=Math.floor(h*1.6),n(/Refining|Salvage/i.test(e)?85+Math.random()*45:c%2?460:290)),a.querySelector("progress").value=h/t,a.querySelector("p").textContent=Math.max(0,t-h).toFixed(1)+" seconds remaining",h<t)return;if(clearInterval(u),a.close(),a.remove(),s){r(()=>{Cn=null});return}Cn=null;let f=[...i.stock],p=i.xp,g=i.serial;if(r(),o){n(530);return}let x=i.stock.map((d,v)=>d===f[v]?"":(d>f[v]?"+":"")+(d-f[v])+" "+Ut[v]).filter(Boolean),m=document.createElement("div");m.className="receipt",m.textContent=[i.serial!==g?i.items[0].name:e,...x,"+"+(i.xp-p)+" XP"].join(" \xB7 "),document.body.append(m),setTimeout(()=>m.remove(),3200),n(730)},80)}var vo=["hammer","quench","grind"];function tp(i,e,t,n,r,s,o){if(!Xf(i,e,t,n,r))return!1;let{d:a,tier:l,mat:c}=br(e,t),u=Ja(e,l)*Sr,h={difficulty:a,ceiling:fo(Ye(i),a)},f=o&&{patronId:o.patronId,orderId:o.orderId,regionId:o.regionId};return i.pending=Array.from({length:r},()=>({id:++i.serial,type:e,parts:[...t],material:c,stamp:{...n},commission:f,stage:"hammer",results:{},challenges:{hammer:{...h,minutes:u*.7,stamina:8},quench:{...h,minutes:u*.1,stamina:6},grind:{...h,minutes:u*.2,stamina:6}}})),i.stock[1]-=r,i.stock[c]-=2*r,un(i),s(),!0}function np(i){return i.pending.reduce((e,t)=>e+vo.slice(vo.indexOf(t.stage)).reduce((n,r)=>n+t.challenges[r].stamina,0),0)}function ip(i,e,t){return!i.pending.length||i.pending[0].id!==e?!1:(i.pending=[],t(),!0)}function ix(i){let e=vo.map(r=>i.results[r]),t=Math.min(i.challenges.hammer.ceiling,...e.map(r=>r.gradeCap??3)),n=Math.min(...e.map(r=>r.valueFactor??1));return{...qf(i.type,i.parts,i.stamp,t,n),id:i.id,material:i.material,commission:i.commission,results:i.results}}function _o(i,e,t,n,r,s){let o=i.shop,a=o.pending;if(!a.length||a[0].id!==e||a.some(h=>h.stage!==t||h.results[t]))return!1;let l=a.reduce((h,f)=>h+f.challenges[t].stamina,0);if(o.stamina<l)return!1;let c=a.map(h=>n(h,h.challenges[t],r));for(let h of c){let f=h.gradeCap??3,p=h.valueFactor??1;if(!Array.isArray(h.reasons)||!h.reasons.every(g=>typeof g=="string")||!Number.isFinite(h.score)||h.score<0||h.score>100||!Number.isInteger(f)||f<0||f>3||!Number.isFinite(p)||p<0||p>1||!["continue","scrap"].includes(h.disposition))throw Error("Invalid stage result")}let u=vo[vo.indexOf(t)+1];return o.pending=[],a.forEach((h,f)=>{let p=h.results[t]=c[f],{tier:g,d:x}=br(h.type,h.parts);Wi(o,h.challenges[t].stamina,u?0:28+g*7,!0,x+50),p.disposition!=="scrap"&&(u?(h.stage=u,o.pending.push(h)):o.items.unshift(ix(h)))}),qi(i,a.reduce((h,f)=>h+f.challenges[t].minutes,0)/Sr),s(),!0}var en=["Base","Center","Tip"],wr=5,ll=12;function cl(i){return 3600-200*Math.max(0,i.ceiling-1)}var bo=(i,e)=>Math.min(100,i*100/e),Xu=i=>i===1?-1:1,al=(i,e,t)=>i+Xu(e)*t*.24,Gu=5+1e-9,Mo=i=>Math.abs(i-50)<=Gu;function qu(i,e,t){let n=bo(i.lift,t),r=i.angle,s=0,o=0,a=100,l=0;if(!Number.isFinite(i.lift)||i.lift<0||!Number.isInteger(r/wr)||r<0||r>100)throw Error("Invalid contact");function c(m){if(!Number.isFinite(m)||m<s||m>i.lift)throw Error("Invalid contact time");let d=al(r,e,bo(s,t))-50,v=al(r,e,bo(m,t))-50;(m>s||i.lift===0)&&(a=Math.min(a,d,v),l=Math.max(l,d,v),o+=(m-s)*(d*d+d*v+v*v)/3),s=m}for(let m of i.turns){if(m.at>=t)throw Error("Turn after sweep");if(c(m.at),r+=m.delta,Math.abs(m.delta)!==wr||r<0||r>100)throw Error("Invalid turn")}s<t&&i.lift>t&&c(t),c(i.lift);let u=[];a<-Gu&&u.push("angle-low"),l>Gu&&u.push("angle-high"),Mo(n)||u.push(n<50?"early":"late");let h=Math.sqrt(o/(i.lift||1)),f=Math.max(0,1-Math.max(0,h-4)/30),p=Math.max(0,1-Math.max(0,Math.abs(n-50)-5)/40),g=(55*f+45*p)*Math.min(1,n/20),x=en[e].toLowerCase();return{score:u.length?Math.min(99,Math.round(g)):100,reasons:(u.length?u:["steady"]).map(m=>x+"-"+m)}}function Wu(i,e){let t=i.map((l,c)=>qu(l,c,e)),n=t.map(l=>l.score),r=Math.max(...n)-Math.min(...n),s=t.flatMap(l=>l.reasons);r>=20&&s.push("uneven");let o=n.reduce((l,c)=>l+c)/en.length;return{score:o===100?100:Math.round(.89*(o-r*.15)),reasons:s,weakest:n.indexOf(Math.min(...n))}}var Yu=(i,e,t)=>{if(t.passes.length!==en.length)throw Error("Expected three passes");let n=cl(e),r=Wu(t.passes,n),{score:s,reasons:o}=r;if(t.rework){if(r.score>=90)throw Error("Edge already excellent");let a=[...t.passes];a[r.weakest]=t.rework;let l=Wu(a,n);s=Math.min(l.score,r.score+ll);let c=en[r.weakest].toLowerCase();o=[...l.reasons,"reworked-"+c,...r.reasons.filter(u=>u.startsWith(c+"-")).map(u=>"first-"+u)],s<l.score&&o.push("limited")}return{score:s,reasons:o,disposition:"continue",gradeCap:s>=90?3:s>=75?2:s>=50?1:0,valueFactor:.5+s/200}};function $u(i,e){let t=i.pending,n=Wu(e,cl(t[0].challenges.grind)),r=t.reduce((a,l)=>a+l.challenges.grind.stamina,0),s=t.reduce((a,l)=>a+l.challenges.grind.minutes,0),o=Math.ceil(r/2);return{section:n.weakest,stamina:o,minutes:Math.ceil(s/2),eligible:n.score<90&&i.stamina>=r+o}}function rp(i,e,t,n){let r=i.shop;if(r.pending[0]?.id!==e||r.pending[0].stage!=="grind")return!1;let s=t.rework&&$u(r,t.passes);return s&&!s.eligible?!1:_o(i,e,"grind",Yu,t,()=>{s&&(Wi(r,s.stamina,0,!0),qi(i,s.minutes/Sr)),n()})}function ul(i,e){let t=n=>i.includes(e.toLowerCase()+"-"+n);return[t("angle-low")&&t("angle-high")?"angle unsteady":t("angle-low")?"angle low":t("angle-high")?"angle high":"",t("early")?"ended early":t("late")?"ended late":""].filter(Boolean).join(", ")||"steady"}function ap(i,e=!0){let{score:t,reasons:n}=i,r=t>=90?"Excellent":t>=75?"Good":t>=50?"Fair":"Rough",s=["Edge "+t+"/100",r];e&&s.push(...en.map(a=>a+" "+ul(n,a))),n.includes("uneven")&&s.push("Uneven edge");let o=en.find(a=>n.includes("reworked-"+a.toLowerCase()));if(o){let a=n.filter(l=>l.startsWith("first-")).map(l=>l.slice(6));s.push(o+" reworked (was "+ul(a,o)+")"),n.includes("limited")&&s.push("Gain capped at +"+ll)}return s.join(" \xB7 ")}function lp(i){return i&&!i.reasons.includes("automatic")?'<p class="edge-report">'+ap(i)+"</p>":""}function cp(i){if(!i||i.reasons.includes("automatic"))return"";if(i.score>=90)return" The edge is even from base to tip.";let e=en.find(r=>ul(i.reasons,r)!=="steady");if(!e)return" I can still see where the edge was reworked.";let t=r=>i.reasons.includes(e.toLowerCase()+"-"+r),n=" at the "+e.toLowerCase();return t("early")?" The edge looks rushed"+n+".":t("late")?" You lingered too long"+n+".":" The angle wanders"+n+"."}var sp=i=>Mo(i)?Math.round(i):i<45?Math.floor(i):Math.ceil(i),op=(i,e)=>`
  <div class="readout">${e}<span class="${i}-text"></span></div>
  <div class="gauge"><b class="${i}"></b></div>`;function up(i,e,t){let n=i.pending[0],r=n.challenges.grind,s=cl(r),o={passes:[]},a=document.createElement("dialog");a.id="grind",a.setAttribute("aria-labelledby","wheel-title"),a.innerHTML=`
    <small>Grinding wheel \xB7 3 of 3</small>
    <h2 id="wheel-title"></h2>
    <div class="passes">${en.map(W=>"<div>"+W+"<span></span></div>").join("")}</div>
    <div class="scene" aria-hidden="true">
      <div class="stone"></div><div class="blank"><b></b></div><div class="glint">\u2726</div>
    </div>
    <div class="play">
      ${op("angle","Angle")}${op("time","Lift")}
      <p>Use \u2190 / \u2192 to keep the angle in the bracket. Hold Space or Contact, then release in the lift bracket. Aim for 45\u201355 on both.</p>
      <div class="keys">
        <button aria-label="Lower angle">\u2190</button>
        <button class="primary" autofocus>Contact</button>
        <button aria-label="Raise angle">\u2192</button>
      </div>
    </div>
    <p role="status"></p>
    <button class="redo" hidden></button>
    <button class="accept primary" hidden>Finish &amp; stock</button>`;let l=W=>a.querySelector(W);l("h2").textContent=e;let c=[...a.querySelectorAll(".passes div")],u=l(".play"),h=l("[role=status]"),f=l(".angle"),p=l(".time"),g=l(".blank"),x=l(".angle-text"),m=l(".time-text"),[d,v,y,_,E]=a.querySelectorAll("button"),w=0,T=0,A=0,M=0,b,I;function D(W){let ae=bo(W,s),ce=Math.max(0,Math.min(100,al(T,w,ae)));f.style.left=ce+"%",p.style.left=ae+"%",g.style.transform="rotate("+(ce-50)/5+"deg)",x.textContent=sp(ce)+" \xB7 "+(Mo(ce)?"Aligned":ce<45?"Raise \u2192":"\u2190 Lower"),m.textContent=sp(ae)+" \xB7 "+(b===void 0?"Ready":Mo(ae)?"Lift now":ae<45?"Hold":"Late")}function L(W){w=W,T=[30,70,25][w],u.hidden=!1,_.hidden=E.hidden=!0,a.style.setProperty("--section",String(W)),c.forEach((ae,ce)=>ae.classList.toggle("current",ce===w)),c[w].querySelector("span").textContent=Xu(w)>0?"Drifts \u2192":"\u2190 Drifts",h.textContent=(o.passes.length===en.length?"Rework \xB7 ":"")+en[w]+" pass \xB7 Adjust even while holding.",v.focus(),D(0)}function F(){u.hidden=!0,c[w].classList.remove("current");let W=Yu(n,r,o);if(h.textContent=ap(W,!1),E.hidden=!1,E.focus(),o.rework||W.score>=90)return;let ae=$u(i,o.passes);_.hidden=!1,_.disabled=!ae.eligible,_.textContent="Rework "+en[ae.section]+" \xB7 +"+ae.minutes+" min \xB7 "+ae.stamina+" stamina",h.textContent+=ae.eligible?". One retry replaces this pass, even if worse. Gain up to "+ll+" points.":". Too little stamina for rework.",_.onclick=()=>{!_.hidden&&!_.disabled&&!o.rework&&L(ae.section)}}function H(){let W=Math.max(0,performance.now()-A);D(W),W<s&&(M=requestAnimationFrame(H))}function V(W,ae){u.hidden||b!==void 0||document.hidden||(b=W,A=ae,I={angle:T,turns:[],lift:0},a.classList.add("holding"),H())}function Y(W,ae){if(u.hidden||document.hidden||T+W<0||T+W>100)return;let ce=b===void 0?0:Math.max(0,ae-A);ce>=s||(T+=W,b!==void 0&&I.turns.push({at:ce,delta:W}),D(ce))}function B(){b=void 0,cancelAnimationFrame(M),a.classList.remove("holding")}function $(){b!==void 0&&(B(),D(0),h.textContent="Contact interrupted. Hold again to restart this pass.")}function ie(W,ae){if(b!==W)return;if(document.hidden)return $();B(),I.lift=Math.max(0,ae-A);let ce=qu(I,w,s);c[w].querySelector("span").textContent=ul(ce.reasons,en[w]),o.passes.length===en.length?o.rework=I:o.passes.push(I),o.passes.length<en.length?L(o.passes.length):F()}v.onpointerdown=W=>{W.button!==0||b!==void 0||(v.setPointerCapture(W.pointerId),V(W.pointerId,W.timeStamp))},v.oncontextmenu=W=>W.preventDefault(),v.onpointerup=W=>ie(W.pointerId,W.timeStamp),v.onlostpointercapture=W=>{b===W.pointerId&&$()};for(let W of[d,y]){let ae=W===d?-wr:wr;W.onpointerdown=ce=>{ce.button===0&&Y(ae,ce.timeStamp)},W.onclick=ce=>{ce.detail||Y(ae,ce.timeStamp)}}a.oncancel=W=>W.preventDefault(),a.onkeydown=W=>{if(W.stopPropagation(),W.repeat&&(W.key===" "||W.key==="Enter"))return W.preventDefault();u.hidden||W.altKey||W.ctrlKey||W.metaKey||["ArrowLeft","ArrowRight"," "].includes(W.key)&&(W.preventDefault(),W.key===" "?V("space",W.timeStamp):Y(W.key==="ArrowLeft"?-wr:wr,W.timeStamp))},a.onkeyup=W=>{W.key===" "&&b==="space"&&(W.preventDefault(),ie("space",W.timeStamp))},window.addEventListener("blur",$),document.addEventListener("visibilitychange",$),E.onclick=()=>{!a.open||E.hidden||(window.removeEventListener("blur",$),document.removeEventListener("visibilitychange",$),a.close(),a.remove(),t(o))},document.body.append(a),a.showModal(),L(0)}var Qp=0,Oh=1,em=2;var Bh=1,tm=2,ui=3,qn=0,zt=1,bt=2,Ni=0,Ir=1,ki=2,zh=3,Vh=4,nm=5,Qi=100,im=101,rm=102,sm=103,om=104,am=200,lm=201,cm=202,um=203,Hl=204,Gl=205,hm=206,dm=207,fm=208,pm=209,mm=210,gm=211,xm=212,ym=213,vm=214,dc=0,fc=1,pc=2,Pr=3,mc=4,gc=5,xc=6,yc=7,vc=0,_m=1,bm=2,Ui=0,Mm=1,Sm=2,wm=3,Tm=4,Am=5,Em=6,Rm=7,wh="attached",Cm="detached",Hh=300,Yr=301,$r=302,Vs=303,_c=304,_a=306,Pt=1e3,ii=1001,er=1002,Gt=1003,bc=1004;var Zr=1005;var nn=1006,Hs=1007;var Zn=1008;var hi=1009,Gh=1010,Wh=1011,Gs=1012,Mc=1013,or=1014,Ln=1015,Fi=1016,Sc=1017,wc=1018,Ws=1020,Xh=35902,qh=1021,Yh=1022,sn=1023,$h=1024,Zh=1025,Ps=1026,Xs=1027,Tc=1028,Ac=1029,Kh=1030,Ec=1031;var Rc=1033,ba=33776,Ma=33777,Sa=33778,wa=33779,Cc=35840,Ic=35841,Pc=35842,Lc=35843,Dc=36196,Nc=37492,kc=37496,Uc=37808,Fc=37809,Oc=37810,Bc=37811,zc=37812,Vc=37813,Hc=37814,Gc=37815,Wc=37816,Xc=37817,qc=37818,Yc=37819,$c=37820,Zc=37821,Ta=36492,Kc=36494,jc=36495,jh=36283,Jc=36284,Qc=36285,eu=36286;var Lr=2300,Dr=2301,Vl=2302,Th=2400,Ah=2401,Eh=2402,Im=2500;var Jh=0,Aa=1,qs=2,Pm=3200,Lm=3201;var tu=0,Dm=1,Oi="",tt="srgb",Wt="srgb-linear",Bo="linear",ft="srgb";var Cr=7680;var Rh=519,Nm=512,km=513,Um=514,Qh=515,Fm=516,Om=517,Bm=518,zm=519,Wl=35044;var ed="300 es",ri=2e3,zo=2001;var Ri=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hp=1234567,ko=Math.PI/180,Nr=180/Math.PI;function Pn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function td(i,e){return(i%e+e)%e}function rx(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function sx(i,e,t){return i!==e?(t-i)/(e-i):0}function Uo(i,e,t){return(1-t)*i+t*e}function ox(i,e,t,n){return Uo(i,e,1-Math.exp(-t*n))}function ax(i,e=1){return e-Math.abs(td(i,e*2)-e)}function lx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function cx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ux(i,e){return i+Math.floor(Math.random()*(e-i+1))}function hx(i,e){return i+Math.random()*(e-i)}function dx(i){return i*(.5-Math.random())}function fx(i){i!==void 0&&(hp=i);let e=hp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function px(i){return i*ko}function mx(i){return i*Nr}function gx(i){return(i&i-1)===0&&i!==0}function xx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function yx(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function vx(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),f=o((e-n)/2),p=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Xn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Dn={DEG2RAD:ko,RAD2DEG:Nr,generateUUID:Pn,clamp:Ke,euclideanModulo:td,mapLinear:rx,inverseLerp:sx,lerp:Uo,damp:ox,pingpong:ax,smoothstep:lx,smootherstep:cx,randInt:ux,randFloat:hx,randFloatSpread:dx,seededRandom:fx,degToRad:px,radToDeg:mx,isPowerOfTwo:gx,ceilPowerOfTwo:xx,floorPowerOfTwo:yx,setQuaternionFromProperEuler:vx,normalize:dt,denormalize:Xn},ge=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],p=n[5],g=n[8],x=r[0],m=r[3],d=r[6],v=r[1],y=r[4],_=r[7],E=r[2],w=r[5],T=r[8];return s[0]=o*x+a*v+l*E,s[3]=o*m+a*y+l*w,s[6]=o*d+a*_+l*T,s[1]=c*x+u*v+h*E,s[4]=c*m+u*y+h*w,s[7]=c*d+u*_+h*T,s[2]=f*x+p*v+g*E,s[5]=f*m+p*y+g*w,s[8]=f*d+p*_+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,p=c*s-o*l,g=t*h+n*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(r*c-u*n)*x,e[2]=(a*n-r*o)*x,e[3]=f*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Zu.makeScale(e,t)),this}rotate(e){return this.premultiply(Zu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Zu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Zu=new Ze;function nd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ls(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vm(){let i=Ls("canvas");return i.style.display="block",i}var dp={};function Ea(i){i in dp||(dp[i]=!0,console.warn(i))}function Hm(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Gm(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Wm(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var fp=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pp=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _x(){let i={enabled:!0,workingColorSpace:Wt,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ft&&(r.r=Ei(r.r),r.g=Ei(r.g),r.b=Ei(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ft&&(r.r=Cs(r.r),r.g=Cs(r.g),r.b=Cs(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Oi?Bo:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wt]:{primaries:e,whitePoint:n,transfer:Bo,toXYZ:fp,fromXYZ:pp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tt},outputColorSpaceConfig:{drawingBufferColorSpace:tt}},[tt]:{primaries:e,whitePoint:n,transfer:ft,toXYZ:fp,fromXYZ:pp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tt}}}),i}var it=_x();function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ds,Xl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ds===void 0&&(ds=Ls("canvas")),ds.width=e.width,ds.height=e.height;let r=ds.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ds}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ls("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ei(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ei(t[n]/255)*255):t[n]=Ei(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bx=0,Ds=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bx++}),this.uuid=Pn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ku(r[o].image)):s.push(Ku(r[o]))}else s=Ku(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Ku(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mx=0,Lt=class i extends Ri{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ii,r=ii,s=nn,o=Zn,a=sn,l=hi,c=i.DEFAULT_ANISOTROPY,u=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=Pn(),this.name="",this.source=new Ds(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pt:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case er:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pt:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case er:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Lt.DEFAULT_IMAGE=null;Lt.DEFAULT_MAPPING=Hh;Lt.DEFAULT_ANISOTROPY=1;var lt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(p+1)/2,E=(d+1)/2,w=(u+f)/4,T=(h+x)/4,A=(g+m)/4;return y>_&&y>E?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=w/n,s=T/n):_>E?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=w/r,s=A/r):E<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),n=T/s,r=A/s),this.set(n,r,s,t),this}let v=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-x)/v,this.z=(f-u)/v,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ql=class extends Ri{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Lt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ds(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends ql{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Vo=class extends Lt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yl=class extends Lt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],f=s[o+0],p=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==f||c!==p||u!==g){let m=1-a,d=l*f+c*p+u*g+h*x,v=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let E=Math.sqrt(y),w=Math.atan2(E,d*v);m=Math.sin(m*w)/E,a=Math.sin(a*w)/E}let _=a*v;if(l=l*m+f*_,c=c*m+p*_,u=u*m+g*_,h=h*m+x*_,m===1-a){let E=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=E,c*=E,u*=E,h*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[o],f=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+u*h+l*p-c*f,e[t+1]=l*g+u*f+c*h-a*p,e[t+2]=c*g+u*p+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),h=a(s/2),f=l(n/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"YXZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"ZXY":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"ZYX":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"YZX":this._x=f*u*h+c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h-f*p*g;break;case"XZY":this._x=f*u*h-c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ju.copy(this).projectOnVector(e),this.sub(ju)}reflect(e){return this.sub(ju.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ju=new k,mp=new rn,Xt=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Hn):Hn.fromBufferAttribute(s,o),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hl.copy(n.boundingBox)),hl.applyMatrix4(e.matrixWorld),this.union(hl)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(So),dl.subVectors(this.max,So),fs.subVectors(e.a,So),ps.subVectors(e.b,So),ms.subVectors(e.c,So),Yi.subVectors(ps,fs),$i.subVectors(ms,ps),Tr.subVectors(fs,ms);let t=[0,-Yi.z,Yi.y,0,-$i.z,$i.y,0,-Tr.z,Tr.y,Yi.z,0,-Yi.x,$i.z,0,-$i.x,Tr.z,0,-Tr.x,-Yi.y,Yi.x,0,-$i.y,$i.x,0,-Tr.y,Tr.x,0];return!Ju(t,fs,ps,ms,dl)||(t=[1,0,0,0,1,0,0,0,1],!Ju(t,fs,ps,ms,dl))?!1:(fl.crossVectors(Yi,$i),t=[fl.x,fl.y,fl.z],Ju(t,fs,ps,ms,dl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},yi=[new k,new k,new k,new k,new k,new k,new k,new k],Hn=new k,hl=new Xt,fs=new k,ps=new k,ms=new k,Yi=new k,$i=new k,Tr=new k,So=new k,dl=new k,fl=new k,Ar=new k;function Ju(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Ar.fromArray(i,s);let a=r.x*Math.abs(Ar.x)+r.y*Math.abs(Ar.y)+r.z*Math.abs(Ar.z),l=e.dot(Ar),c=t.dot(Ar),u=n.dot(Ar);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Sx=new Xt,wo=new k,Qu=new k,dn=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Sx.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wo.subVectors(e,this.center);let t=wo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(wo,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wo.copy(e.center).add(Qu)),this.expandByPoint(wo.copy(e.center).sub(Qu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},vi=new k,eh=new k,pl=new k,Zi=new k,th=new k,ml=new k,nh=new k,kr=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,t),vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){eh.copy(e).add(t).multiplyScalar(.5),pl.copy(t).sub(e).normalize(),Zi.copy(this.origin).sub(eh);let s=e.distanceTo(t)*.5,o=-this.direction.dot(pl),a=Zi.dot(this.direction),l=-Zi.dot(pl),c=Zi.lengthSq(),u=Math.abs(1-o*o),h,f,p,g;if(u>0)if(h=o*l-a,f=o*a-l,g=s*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(eh).addScaledVector(pl,f),p}intersectSphere(e,t){vi.subVectors(e.center,this.origin);let n=vi.dot(this.direction),r=vi.dot(vi)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,t,n,r,s){th.subVectors(t,e),ml.subVectors(n,e),nh.crossVectors(th,ml);let o=this.direction.dot(nh),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Zi.subVectors(this.origin,e);let l=a*this.direction.dot(ml.crossVectors(Zi,ml));if(l<0)return null;let c=a*this.direction.dot(th.cross(Zi));if(c<0||l+c>o)return null;let u=-a*Zi.dot(nh);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$e=class i{constructor(e,t,n,r,s,o,a,l,c,u,h,f,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,h,f,p,g,x,m)}set(e,t,n,r,s,o,a,l,c,u,h,f,p,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/gs.setFromMatrixColumn(e,0).length(),s=1/gs.setFromMatrixColumn(e,1).length(),o=1/gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,p=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,p=l*h,g=c*u,x=c*h;t[0]=f+x*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,p=l*h,g=c*u,x=c*h;t[0]=f-x*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,p=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=g*c-p,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-f*h,t[8]=g*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=o*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wx,e,Tx)}lookAt(e,t,n){let r=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ki.crossVectors(n,_n),Ki.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ki.crossVectors(n,_n)),Ki.normalize(),gl.crossVectors(_n,Ki),r[0]=Ki.x,r[4]=gl.x,r[8]=_n.x,r[1]=Ki.y,r[5]=gl.y,r[9]=_n.y,r[2]=Ki.z,r[6]=gl.z,r[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],p=n[13],g=n[2],x=n[6],m=n[10],d=n[14],v=n[3],y=n[7],_=n[11],E=n[15],w=r[0],T=r[4],A=r[8],M=r[12],b=r[1],I=r[5],D=r[9],L=r[13],F=r[2],H=r[6],V=r[10],Y=r[14],B=r[3],$=r[7],ie=r[11],W=r[15];return s[0]=o*w+a*b+l*F+c*B,s[4]=o*T+a*I+l*H+c*$,s[8]=o*A+a*D+l*V+c*ie,s[12]=o*M+a*L+l*Y+c*W,s[1]=u*w+h*b+f*F+p*B,s[5]=u*T+h*I+f*H+p*$,s[9]=u*A+h*D+f*V+p*ie,s[13]=u*M+h*L+f*Y+p*W,s[2]=g*w+x*b+m*F+d*B,s[6]=g*T+x*I+m*H+d*$,s[10]=g*A+x*D+m*V+d*ie,s[14]=g*M+x*L+m*Y+d*W,s[3]=v*w+y*b+_*F+E*B,s[7]=v*T+y*I+_*H+E*$,s[11]=v*A+y*D+_*V+E*ie,s[15]=v*M+y*L+_*Y+E*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+s*l*h-r*c*h-s*a*f+n*c*f+r*a*p-n*l*p)+x*(+t*l*p-t*c*f+s*o*f-r*o*p+r*c*u-s*l*u)+m*(+t*c*h-t*a*p-s*o*h+n*o*p+s*a*u-n*c*u)+d*(-r*a*u-t*l*h+t*a*f+r*o*h-n*o*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],g=e[12],x=e[13],m=e[14],d=e[15],v=h*m*c-x*f*c+x*l*p-a*m*p-h*l*d+a*f*d,y=g*f*c-u*m*c-g*l*p+o*m*p+u*l*d-o*f*d,_=u*x*c-g*h*c+g*a*p-o*x*p-u*a*d+o*h*d,E=g*h*l-u*x*l-g*a*f+o*x*f+u*a*m-o*h*m,w=t*v+n*y+r*_+s*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return e[0]=v*T,e[1]=(x*f*s-h*m*s-x*r*p+n*m*p+h*r*d-n*f*d)*T,e[2]=(a*m*s-x*l*s+x*r*c-n*m*c-a*r*d+n*l*d)*T,e[3]=(h*l*s-a*f*s-h*r*c+n*f*c+a*r*p-n*l*p)*T,e[4]=y*T,e[5]=(u*m*s-g*f*s+g*r*p-t*m*p-u*r*d+t*f*d)*T,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*d-t*l*d)*T,e[7]=(o*f*s-u*l*s+u*r*c-t*f*c-o*r*p+t*l*p)*T,e[8]=_*T,e[9]=(g*h*s-u*x*s-g*n*p+t*x*p+u*n*d-t*h*d)*T,e[10]=(o*x*s-g*a*s+g*n*c-t*x*c-o*n*d+t*a*d)*T,e[11]=(u*a*s-o*h*s-u*n*c+t*h*c+o*n*p-t*a*p)*T,e[12]=E*T,e[13]=(u*x*r-g*h*r+g*n*f-t*x*f-u*n*m+t*h*m)*T,e[14]=(g*a*r-o*x*r-g*n*l+t*x*l+o*n*m-t*a*m)*T,e[15]=(o*h*r-u*a*r+u*n*l-t*h*l-o*n*f+t*a*f)*T,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,p=s*u,g=s*h,x=o*u,m=o*h,d=a*h,v=l*c,y=l*u,_=l*h,E=n.x,w=n.y,T=n.z;return r[0]=(1-(x+d))*E,r[1]=(p+_)*E,r[2]=(g-y)*E,r[3]=0,r[4]=(p-_)*w,r[5]=(1-(f+d))*w,r[6]=(m+v)*w,r[7]=0,r[8]=(g+y)*T,r[9]=(m-v)*T,r[10]=(1-(f+x))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=gs.set(r[0],r[1],r[2]).length(),o=gs.set(r[4],r[5],r[6]).length(),a=gs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Gn.copy(this);let c=1/s,u=1/o,h=1/a;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=u,Gn.elements[5]*=u,Gn.elements[6]*=u,Gn.elements[8]*=h,Gn.elements[9]*=h,Gn.elements[10]*=h,t.setFromRotationMatrix(Gn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=ri){let l=this.elements,c=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r),p,g;if(a===ri)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===zo)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=ri){let l=this.elements,c=1/(t-e),u=1/(n-r),h=1/(o-s),f=(t+e)*c,p=(n+r)*u,g,x;if(a===ri)g=(o+s)*h,x=-2*h;else if(a===zo)g=s*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},gs=new k,Gn=new $e,wx=new k(0,0,0),Tx=new k(1,1,1),Ki=new k,gl=new k,_n=new k,gp=new $e,xp=new rn,fn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xp.setFromEuler(this),this.setFromQuaternion(xp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var Ho=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ax=0,yp=new k,xs=new rn,_i=new $e,xl=new k,To=new k,Ex=new k,Rx=new rn,vp=new k(1,0,0),_p=new k(0,1,0),bp=new k(0,0,1),Mp={type:"added"},Cx={type:"removed"},ys={type:"childadded",child:null},ih={type:"childremoved",child:null},xt=class i extends Ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ax++}),this.uuid=Pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new fn,n=new rn,r=new k(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new $e},normalMatrix:{value:new Ze}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.multiply(xs),this}rotateOnWorldAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.premultiply(xs),this}rotateX(e){return this.rotateOnAxis(vp,e)}rotateY(e){return this.rotateOnAxis(_p,e)}rotateZ(e){return this.rotateOnAxis(bp,e)}translateOnAxis(e,t){return yp.copy(e).applyQuaternion(this.quaternion),this.position.add(yp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vp,e)}translateY(e){return this.translateOnAxis(_p,e)}translateZ(e){return this.translateOnAxis(bp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xl.copy(e):xl.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),To.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(To,xl,this.up):_i.lookAt(xl,To,this.up),this.quaternion.setFromRotationMatrix(_i),r&&(_i.extractRotation(r.matrixWorld),xs.setFromRotationMatrix(_i),this.quaternion.premultiply(xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mp),ys.child=e,this.dispatchEvent(ys),ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cx),ih.child=e,this.dispatchEvent(ih),ih.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mp),ys.child=e,this.dispatchEvent(ys),ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,e,Ex),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,Rx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};xt.DEFAULT_UP=new k(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wn=new k,bi=new k,rh=new k,Mi=new k,vs=new k,_s=new k,Sp=new k,sh=new k,oh=new k,ah=new k,lh=new lt,ch=new lt,uh=new lt,wi=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Wn.subVectors(e,t),r.cross(Wn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Wn.subVectors(r,t),bi.subVectors(n,t),rh.subVectors(e,t);let o=Wn.dot(Wn),a=Wn.dot(bi),l=Wn.dot(rh),c=bi.dot(bi),u=bi.dot(rh),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,p=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Mi.x),l.addScaledVector(o,Mi.y),l.addScaledVector(a,Mi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return lh.setScalar(0),ch.setScalar(0),uh.setScalar(0),lh.fromBufferAttribute(e,t),ch.fromBufferAttribute(e,n),uh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(lh,s.x),o.addScaledVector(ch,s.y),o.addScaledVector(uh,s.z),o}static isFrontFacing(e,t,n,r){return Wn.subVectors(n,t),bi.subVectors(e,t),Wn.cross(bi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Wn.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;vs.subVectors(r,n),_s.subVectors(s,n),sh.subVectors(e,n);let l=vs.dot(sh),c=_s.dot(sh);if(l<=0&&c<=0)return t.copy(n);oh.subVectors(e,r);let u=vs.dot(oh),h=_s.dot(oh);if(u>=0&&h<=u)return t.copy(r);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(vs,o);ah.subVectors(e,s);let p=vs.dot(ah),g=_s.dot(ah);if(g>=0&&p<=g)return t.copy(s);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(_s,a);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return Sp.subVectors(s,r),a=(h-u)/(h-u+(p-g)),t.copy(r).addScaledVector(Sp,a);let d=1/(m+x+f);return o=x*d,a=f*d,t.copy(n).addScaledVector(vs,o).addScaledVector(_s,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},yl={h:0,s:0,l:0};function hh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=it.workingColorSpace){if(e=td(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=hh(o,s,e+1/3),this.g=hh(o,s,e),this.b=hh(o,s,e-1/3)}return it.toWorkingColorSpace(this,r),this}setStyle(e,t=tt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tt){let n=Xm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=Cs(e.r),this.g=Cs(e.g),this.b=Cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tt){return it.fromWorkingColorSpace(Kt.copy(this),e),Math.round(Ke(Kt.r*255,0,255))*65536+Math.round(Ke(Kt.g*255,0,255))*256+Math.round(Ke(Kt.b*255,0,255))}getHexString(e=tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.fromWorkingColorSpace(Kt.copy(this),t);let n=Kt.r,r=Kt.g,s=Kt.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.fromWorkingColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=tt){it.fromWorkingColorSpace(Kt.copy(this),e);let t=Kt.r,n=Kt.g,r=Kt.b;return e!==tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(ji),this.setHSL(ji.h+e,ji.s+t,ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ji),e.getHSL(yl);let n=Uo(ji.h,yl.h,t),r=Uo(ji.s,yl.s,t),s=Uo(ji.l,yl.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new Ne;Ne.NAMES=Xm;var Ix=0,jt=class extends Ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ix++}),this.uuid=Pn(),this.name="",this.type="Material",this.blending=Ir,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hl,this.blendDst=Gl,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cr,this.stencilZFail=Cr,this.stencilZPass=Cr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ir&&(n.blending=this.blending),this.side!==qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Hl&&(n.blendSrc=this.blendSrc),this.blendDst!==Gl&&(n.blendDst=this.blendDst),this.blendEquation!==Qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Pr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Cr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Cr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},rt=class extends jt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ti=Px();function Px(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,r[l]=24,r[l|256]=24):(n[l]=31744,n[l|256]=64512,r[l]=13,r[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,s[l]=c|u}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function Lx(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Ke(i,-65504,65504),Ti.floatView[0]=i;let e=Ti.uint32View[0],t=e>>23&511;return Ti.baseTable[t]+((e&8388607)>>Ti.shiftTable[t])}function Dx(i){let e=i>>10;return Ti.uint32View[0]=Ti.mantissaTable[Ti.offsetTable[e]+(i&1023)]+Ti.exponentTable[e],Ti.floatView[0]}var Go=class{static toHalfFloat(e){return Lx(e)}static fromHalfFloat(e){return Dx(e)}},At=new k,vl=new ge,Nx=0,wt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wl,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vl.fromBufferAttribute(this,t),vl.applyMatrix3(e),this.setXY(t,vl.x,vl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Xn(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Xn(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Xn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Xn(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array),s=dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wl&&(e.usage=this.usage),e}};var Wo=class extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Xo=class extends wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ke=class extends wt{constructor(e,t,n){super(new Float32Array(e),t,n)}},kx=0,In=new $e,dh=new xt,bs=new k,bn=new Xt,Ao=new Xt,Ft=new k,Qe=class i extends Ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kx++}),this.uuid=Pn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nd(e)?Xo:Wo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ze().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return In.makeRotationFromQuaternion(e),this.applyMatrix4(In),this}rotateX(e){return In.makeRotationX(e),this.applyMatrix4(In),this}rotateY(e){return In.makeRotationY(e),this.applyMatrix4(In),this}rotateZ(e){return In.makeRotationZ(e),this.applyMatrix4(In),this}translate(e,t,n){return In.makeTranslation(e,t,n),this.applyMatrix4(In),this}scale(e,t,n){return In.makeScale(e,t,n),this.applyMatrix4(In),this}lookAt(e){return dh.lookAt(e),dh.updateMatrix(),this.applyMatrix4(dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ke(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];bn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ao.setFromBufferAttribute(a),this.morphTargetsRelative?(Ft.addVectors(bn.min,Ao.min),bn.expandByPoint(Ft),Ft.addVectors(bn.max,Ao.max),bn.expandByPoint(Ft)):(bn.expandByPoint(Ao.min),bn.expandByPoint(Ao.max))}bn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Ft.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Ft));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ft.fromBufferAttribute(a,c),l&&(bs.fromBufferAttribute(e,c),Ft.add(bs)),r=Math.max(r,n.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new k,l[A]=new k;let c=new k,u=new k,h=new k,f=new ge,p=new ge,g=new ge,x=new k,m=new k;function d(A,M,b){c.fromBufferAttribute(n,A),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,b),f.fromBufferAttribute(s,A),p.fromBufferAttribute(s,M),g.fromBufferAttribute(s,b),u.sub(c),h.sub(c),p.sub(f),g.sub(f);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(I),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(I),a[A].add(x),a[M].add(x),a[b].add(x),l[A].add(m),l[M].add(m),l[b].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let A=0,M=v.length;A<M;++A){let b=v[A],I=b.start,D=b.count;for(let L=I,F=I+D;L<F;L+=3)d(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let y=new k,_=new k,E=new k,w=new k;function T(A){E.fromBufferAttribute(r,A),w.copy(E);let M=a[A];y.copy(M),y.sub(E.multiplyScalar(E.dot(M))).normalize(),_.crossVectors(w,M);let I=_.dot(l[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,I)}for(let A=0,M=v.length;A<M;++A){let b=v[A],I=b.start,D=b.count;for(let L=I,F=I+D;L<F;L+=3)T(e.getX(L+0)),T(e.getX(L+1)),T(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let r=new k,s=new k,o=new k,a=new k,l=new k,c=new k,u=new k,h=new k;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*u;for(let d=0;d<u;d++)f[g++]=c[p++]}return new wt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=e(f,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wp=new $e,Er=new kr,_l=new dn,Tp=new k,bl=new k,Ml=new k,Sl=new k,fh=new k,wl=new k,Ap=new k,Tl=new k,Xe=class extends xt{constructor(e=new Qe,t=new rt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){wl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(fh.fromBufferAttribute(h,e),o?wl.addScaledVector(fh,u):wl.addScaledVector(fh.sub(t),u))}t.add(wl)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_l.copy(n.boundingSphere),_l.applyMatrix4(s),Er.copy(e.ray).recast(e.near),!(_l.containsPoint(Er.origin)===!1&&(Er.intersectSphere(_l,Tp)===null||Er.origin.distanceToSquared(Tp)>(e.far-e.near)**2))&&(wp.copy(s).invert(),Er.copy(e.ray).applyMatrix4(wp),!(n.boundingBox!==null&&Er.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Er)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let _=v,E=y;_<E;_+=3){let w=a.getX(_),T=a.getX(_+1),A=a.getX(_+2);r=Al(this,d,e,n,c,u,h,w,T,A),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let v=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);r=Al(this,o,e,n,c,u,h,v,y,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],v=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=v,E=y;_<E;_+=3){let w=_,T=_+1,A=_+2;r=Al(this,d,e,n,c,u,h,w,T,A),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let v=m,y=m+1,_=m+2;r=Al(this,o,e,n,c,u,h,v,y,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Ux(i,e,t,n,r,s,o,a){let l;if(e.side===zt?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===qn,a),l===null)return null;Tl.copy(a),Tl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Tl);return c<t.near||c>t.far?null:{distance:c,point:Tl.clone(),object:i}}function Al(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,bl),i.getVertexPosition(l,Ml),i.getVertexPosition(c,Sl);let u=Ux(i,e,t,n,bl,Ml,Sl,Ap);if(u){let h=new k;wi.getBarycoord(Ap,bl,Ml,Sl,h),r&&(u.uv=wi.getInterpolatedAttribute(r,a,l,c,h,new ge)),s&&(u.uv1=wi.getInterpolatedAttribute(s,a,l,c,h,new ge)),o&&(u.normal=wi.getInterpolatedAttribute(o,a,l,c,h,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new k,materialIndex:0};wi.getNormal(bl,Ml,Sl,f.normal),u.face=f,u.barycoord=h}return u}var qt=class i extends Qe{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(u,3)),this.setAttribute("uv",new ke(h,2));function g(x,m,d,v,y,_,E,w,T,A,M){let b=_/T,I=E/A,D=_/2,L=E/2,F=w/2,H=T+1,V=A+1,Y=0,B=0,$=new k;for(let ie=0;ie<V;ie++){let W=ie*I-L;for(let ae=0;ae<H;ae++){let ce=ae*b-D;$[x]=ce*v,$[m]=W*y,$[d]=F,c.push($.x,$.y,$.z),$[x]=0,$[m]=0,$[d]=w>0?1:-1,u.push($.x,$.y,$.z),h.push(ae/T),h.push(1-ie/A),Y+=1}}for(let ie=0;ie<A;ie++)for(let W=0;W<T;W++){let ae=f+W+H*ie,ce=f+W+H*(ie+1),J=f+(W+1)+H*(ie+1),ne=f+(W+1)+H*ie;l.push(ae,ce,ne),l.push(ce,J,ne),B+=6}a.addGroup(p,B,M),p+=B,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Kr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Jt(i){let e={};for(let t=0;t<i.length;t++){let n=Kr(i[t]);for(let r in n)e[r]=n[r]}return e}function Fx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function id(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var qm={clone:Kr,merge:Jt},Ox=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dt=class extends jt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ox,this.fragmentShader=Bx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Kr(e.uniforms),this.uniformsGroups=Fx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},qo=class extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=ri}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ji=new k,Ep=new ge,Rp=new ge,Et=class extends qo{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ko*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Nr*2*Math.atan(Math.tan(ko*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z)}getViewSize(e,t){return this.getViewBounds(e,Ep,Rp),t.subVectors(Rp,Ep)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ko*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ms=-90,Ss=1,$l=class extends xt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Et(Ms,Ss,e,t);r.layers=this.layers,this.add(r);let s=new Et(Ms,Ss,e,t);s.layers=this.layers,this.add(s);let o=new Et(Ms,Ss,e,t);o.layers=this.layers,this.add(o);let a=new Et(Ms,Ss,e,t);a.layers=this.layers,this.add(a);let l=new Et(Ms,Ss,e,t);l.layers=this.layers,this.add(l);let c=new Et(Ms,Ss,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===ri)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===zo)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Yo=class extends Lt{constructor(e=[],t=Yr,n,r,s,o,a,l,c,u){super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zl=class extends hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Yo(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:nn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new qt(5,5,5),s=new Dt({name:"CubemapFromEquirect",uniforms:Kr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zt,blending:Ni});s.uniforms.tEquirect.value=t;let o=new Xe(r,s),a=t.minFilter;return t.minFilter===Zn&&(t.minFilter=nn),new $l(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},ct=class extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},zx={type:"move"},Ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zx)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ct;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ur=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ne(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Fr=class extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Or=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wl,this.updateRanges=[],this.version=0,this.uuid=Pn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},tn=new k,tr=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Xn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Xn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Xn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Xn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),r=dt(r,this.array),s=dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},nr=class extends jt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ws,Eo=new k,Ts=new k,As=new k,Es=new ge,Ro=new ge,Ym=new $e,El=new k,Co=new k,Rl=new k,Cp=new ge,ph=new ge,Ip=new ge,Br=class extends xt{constructor(e=new nr){if(super(),this.isSprite=!0,this.type="Sprite",ws===void 0){ws=new Qe;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Or(t,5);ws.setIndex([0,1,2,0,2,3]),ws.setAttribute("position",new tr(n,3,0,!1)),ws.setAttribute("uv",new tr(n,2,3,!1))}this.geometry=ws,this.material=e,this.center=new ge(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ts.setFromMatrixScale(this.matrixWorld),Ym.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),As.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ts.multiplyScalar(-As.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;Cl(El.set(-.5,-.5,0),As,o,Ts,r,s),Cl(Co.set(.5,-.5,0),As,o,Ts,r,s),Cl(Rl.set(.5,.5,0),As,o,Ts,r,s),Cp.set(0,0),ph.set(1,0),Ip.set(1,1);let a=e.ray.intersectTriangle(El,Co,Rl,!1,Eo);if(a===null&&(Cl(Co.set(-.5,.5,0),As,o,Ts,r,s),ph.set(0,1),a=e.ray.intersectTriangle(El,Rl,Co,!1,Eo),a===null))return;let l=e.ray.origin.distanceTo(Eo);l<e.near||l>e.far||t.push({distance:l,point:Eo.clone(),uv:wi.getInterpolation(Eo,El,Co,Rl,Cp,ph,Ip,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Cl(i,e,t,n,r,s){Es.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Ro.x=s*Es.x-r*Es.y,Ro.y=r*Es.x+s*Es.y):Ro.copy(Es),i.copy(e),i.x+=Ro.x,i.y+=Ro.y,i.applyMatrix4(Ym)}var Pp=new k,Lp=new lt,Dp=new lt,Vx=new k,Np=new $e,Il=new k,mh=new dn,kp=new $e,gh=new kr,$o=class extends Xe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wh,this.bindMatrix=new $e,this.bindMatrixInverse=new $e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Il),this.boundingBox.expandByPoint(Il)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new dn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Il),this.boundingSphere.expandByPoint(Il)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mh.copy(this.boundingSphere),mh.applyMatrix4(r),e.ray.intersectsSphere(mh)!==!1&&(kp.copy(r).invert(),gh.copy(e.ray).applyMatrix4(kp),!(this.boundingBox!==null&&gh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,gh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===wh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Cm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Lp.fromBufferAttribute(r.attributes.skinIndex,e),Dp.fromBufferAttribute(r.attributes.skinWeight,e),Pp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=Dp.getComponent(s);if(o!==0){let a=Lp.getComponent(s);Np.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Vx.copy(Pp).applyMatrix4(Np),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},ks=class extends xt{constructor(){super(),this.isBone=!0,this.type="Bone"}},zr=class extends Lt{constructor(e=null,t=1,n=1,r,s,o,a,l,c=Gt,u=Gt,h,f){super(null,o,a,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Up=new $e,Hx=new $e,Zo=class i{constructor(e=[],t=[]){this.uuid=Pn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new $e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new $e;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:Hx;Up.multiplyMatrices(a,t[s]),Up.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new zr(t,e,e,sn,Ln);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new ks),this.bones.push(o),this.boneInverses.push(new $e().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},ir=class extends wt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rs=new $e,Fp=new $e,Pl=[],Op=new Xt,Gx=new $e,Io=new Xe,Po=new dn,Ko=class extends Xe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ir(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Gx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rs),Op.copy(e.boundingBox).applyMatrix4(Rs),this.boundingBox.union(Op)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rs),Po.copy(e.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(Po)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Io.geometry=this.geometry,Io.material=this.material,Io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Po.copy(this.boundingSphere),Po.applyMatrix4(n),e.ray.intersectsSphere(Po)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Rs),Fp.multiplyMatrices(n,Rs),Io.matrixWorld=Fp,Io.raycast(e,Pl);for(let o=0,a=Pl.length;o<a;o++){let l=Pl[o];l.instanceId=s,l.object=this,t.push(l)}Pl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ir(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new zr(new Float32Array(r*this.count),r,this.count,Tc,Ln));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xh=new k,Wx=new k,Xx=new Ze,ni=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xh.subVectors(n,t).cross(Wx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(xh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Xx.getNormalMatrix(e),r=this.coplanarPoint(xh).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Rr=new dn,Ll=new k,Us=class{constructor(e=new ni,t=new ni,n=new ni,r=new ni,s=new ni,o=new ni){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],h=r[6],f=r[7],p=r[8],g=r[9],x=r[10],m=r[11],d=r[12],v=r[13],y=r[14],_=r[15];if(n[0].setComponents(l-s,f-c,m-p,_-d).normalize(),n[1].setComponents(l+s,f+c,m+p,_+d).normalize(),n[2].setComponents(l+o,f+u,m+g,_+v).normalize(),n[3].setComponents(l-o,f-u,m-g,_-v).normalize(),n[4].setComponents(l-a,f-h,m-x,_-y).normalize(),t===ri)n[5].setComponents(l+a,f+h,m+x,_+y).normalize();else if(t===zo)n[5].setComponents(a,h,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rr)}intersectsSprite(e){return Rr.center.set(0,0,0),Rr.radius=.7071067811865476,Rr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ll.x=r.normal.x>0?e.max.x:e.min.x,Ll.y=r.normal.y>0?e.max.y:e.min.y,Ll.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ll)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Fs=class extends jt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Kl=new k,jl=new k,Bp=new $e,Lo=new kr,Dl=new dn,yh=new k,zp=new k,Vr=class extends xt{constructor(e=new Qe,t=new Fs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Kl.fromBufferAttribute(t,r-1),jl.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Kl.distanceTo(jl);e.setAttribute("lineDistance",new ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dl.copy(n.boundingSphere),Dl.applyMatrix4(r),Dl.radius+=s,e.ray.intersectsSphere(Dl)===!1)return;Bp.copy(r).invert(),Lo.copy(e.ray).applyMatrix4(Bp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let d=u.getX(x),v=u.getX(x+1),y=Nl(this,e,Lo,l,d,v,x);y&&t.push(y)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(p),d=Nl(this,e,Lo,l,x,m,g-1);d&&t.push(d)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let d=Nl(this,e,Lo,l,x,x+1,x);d&&t.push(d)}if(this.isLineLoop){let x=Nl(this,e,Lo,l,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Nl(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(Kl.fromBufferAttribute(a,r),jl.fromBufferAttribute(a,s),t.distanceSqToSegment(Kl,jl,yh,zp)>n)return;yh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(yh);if(!(c<e.near||c>e.far))return{distance:c,point:zp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Vp=new k,Hp=new k,jo=class extends Vr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Vp.fromBufferAttribute(t,r),Hp.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Vp.distanceTo(Hp);e.setAttribute("lineDistance",new ke(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Jo=class extends Vr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Yn=class extends jt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gp=new $e,Ch=new kr,kl=new dn,Ul=new k,si=class extends xt{constructor(e=new Qe,t=new Yn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kl.copy(n.boundingSphere),kl.applyMatrix4(r),kl.radius+=s,e.ray.intersectsSphere(kl)===!1)return;Gp.copy(r).invert(),Ch.copy(e.ray).applyMatrix4(Gp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=f,x=p;g<x;g++){let m=c.getX(g);Ul.fromBufferAttribute(h,m),Wp(Ul,m,l,r,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=f,x=p;g<x;g++)Ul.fromBufferAttribute(h,g),Wp(Ul,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Wp(i,e,t,n,r,s,o){let a=Ch.distanceSqToPoint(i);if(a<t){let l=new k;Ch.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Mn=class extends Lt{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Hr=class extends Lt{constructor(e,t,n=or,r,s,o,a=Gt,l=Gt,c,u=Ps){if(u!==Ps&&u!==Xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ds(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],f=n[r+1]-u,p=(o-u)/f;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new ge:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,r=[],s=[],o=[],a=new k,l=new $e;for(let p=0;p<=e;p++){let g=p/e;r[p]=this.getTangentAt(g,new k)}s[0]=new k,o[0]=new k;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ke(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(Ke(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Os=class extends Sn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ge){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*h+this.aX,c=f*h+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Jl=class extends Os{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function rd(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,p*=u,r(o,a,f,p)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var Fl=new k,vh=new rd,_h=new rd,bh=new rd,rr=class extends Sn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new k){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Fl.subVectors(r[0],r[1]).add(r[0]),c=Fl);let h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Fl.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Fl),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),p),x=Math.pow(h.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(u),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),vh.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,x,m),_h.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,x,m),bh.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(vh.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),_h.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),bh.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(vh.calc(l),_h.calc(l),bh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new k().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Xp(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function qx(i,e){let t=1-i;return t*t*e}function Yx(i,e){return 2*(1-i)*i*e}function $x(i,e){return i*i*e}function Fo(i,e,t,n){return qx(i,e)+Yx(i,t)+$x(i,n)}function Zx(i,e){let t=1-i;return t*t*t*e}function Kx(i,e){let t=1-i;return 3*t*t*i*e}function jx(i,e){return 3*(1-i)*i*i*e}function Jx(i,e){return i*i*i*e}function Oo(i,e,t,n,r){return Zx(i,e)+Kx(i,t)+jx(i,n)+Jx(i,r)}var Qo=class extends Sn{constructor(e=new ge,t=new ge,n=new ge,r=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ge){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Oo(e,r.x,s.x,o.x,a.x),Oo(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ql=class extends Sn{constructor(e=new k,t=new k,n=new k,r=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new k){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Oo(e,r.x,s.x,o.x,a.x),Oo(e,r.y,s.y,o.y,a.y),Oo(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ea=class extends Sn{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ec=class extends Sn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ta=class extends Sn{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Fo(e,r.x,s.x,o.x),Fo(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends Sn{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Fo(e,r.x,s.x,o.x),Fo(e,r.y,s.y,o.y),Fo(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ia=class extends Sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(Xp(a,l.x,c.x,u.x,h.x),Xp(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ge().fromArray(r))}return this}},tc=Object.freeze({__proto__:null,ArcCurve:Jl,CatmullRomCurve3:rr,CubicBezierCurve:Qo,CubicBezierCurve3:Ql,EllipseCurve:Os,LineCurve:ea,LineCurve3:ec,QuadraticBezierCurve:ta,QuadraticBezierCurve3:na,SplineCurve:ia}),nc=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new tc[r.type]().fromJSON(r))}return this}},ra=class extends nc{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ea(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new ta(this.currentPoint.clone(),new ge(e,t),new ge(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Qo(this.currentPoint.clone(),new ge(e,t),new ge(n,r),new ge(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ia(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new Os(e,t,n,r,s,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ci=class i extends Qe{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Ke(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,h=new k,f=new ge,p=new k,g=new k,x=new k,m=0,d=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,d=e[v+1].y-e[v].y,p.x=d*1,p.y=-m,p.z=d*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,d=e[v+1].y-e[v].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(g)}for(let v=0;v<=t;v++){let y=n+v*u*r,_=Math.sin(y),E=Math.cos(y);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*_,h.y=e[w].y,h.z=e[w].x*E,o.push(h.x,h.y,h.z),f.x=v/t,f.y=w/(e.length-1),a.push(f.x,f.y);let T=l[3*w+0]*_,A=l[3*w+1],M=l[3*w+0]*E;c.push(T,A,M)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let _=y+v*e.length,E=_,w=_+e.length,T=_+e.length+1,A=_+1;s.push(E,w,A),s.push(T,A,w)}this.setIndex(s),this.setAttribute("position",new ke(o,3)),this.setAttribute("uv",new ke(a,2)),this.setAttribute("normal",new ke(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var sa=class i extends Qe{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new k,u=new ge;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let p=n+h/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new ke(o,3)),this.setAttribute("normal",new ke(a,3)),this.setAttribute("uv",new ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ot=class i extends Qe{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],f=[],p=[],g=0,x=[],m=n/2,d=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ke(h,3)),this.setAttribute("normal",new ke(f,3)),this.setAttribute("uv",new ke(p,2));function v(){let _=new k,E=new k,w=0,T=(t-e)/n;for(let A=0;A<=s;A++){let M=[],b=A/s,I=b*(t-e)+e;for(let D=0;D<=r;D++){let L=D/r,F=L*l+a,H=Math.sin(F),V=Math.cos(F);E.x=I*H,E.y=-b*n+m,E.z=I*V,h.push(E.x,E.y,E.z),_.set(H,T,V).normalize(),f.push(_.x,_.y,_.z),p.push(L,1-b),M.push(g++)}x.push(M)}for(let A=0;A<r;A++)for(let M=0;M<s;M++){let b=x[M][A],I=x[M+1][A],D=x[M+1][A+1],L=x[M][A+1];(e>0||M!==0)&&(u.push(b,I,L),w+=3),(t>0||M!==s-1)&&(u.push(I,D,L),w+=3)}c.addGroup(d,w,0),d+=w}function y(_){let E=g,w=new ge,T=new k,A=0,M=_===!0?e:t,b=_===!0?1:-1;for(let D=1;D<=r;D++)h.push(0,m*b,0),f.push(0,b,0),p.push(.5,.5),g++;let I=g;for(let D=0;D<=r;D++){let F=D/r*l+a,H=Math.cos(F),V=Math.sin(F);T.x=M*V,T.y=m*b,T.z=M*H,h.push(T.x,T.y,T.z),f.push(0,b,0),w.x=H*.5+.5,w.y=V*.5*b+.5,p.push(w.x,w.y),g++}for(let D=0;D<r;D++){let L=E+D,F=I+D;_===!0?u.push(F,F+1,L):u.push(F+1,F,L),A+=3}c.addGroup(d,A,_===!0?1:2),d+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var oa=class i extends Qe{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),c(n),u(),this.setAttribute("position",new ke(s,3)),this.setAttribute("normal",new ke(s.slice(),3)),this.setAttribute("uv",new ke(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new k,_=new k,E=new k;for(let w=0;w<t.length;w+=3)p(t[w+0],y),p(t[w+1],_),p(t[w+2],E),l(y,_,E,v)}function l(v,y,_,E){let w=E+1,T=[];for(let A=0;A<=w;A++){T[A]=[];let M=v.clone().lerp(_,A/w),b=y.clone().lerp(_,A/w),I=w-A;for(let D=0;D<=I;D++)D===0&&A===w?T[A][D]=M:T[A][D]=M.clone().lerp(b,D/I)}for(let A=0;A<w;A++)for(let M=0;M<2*(w-A)-1;M++){let b=Math.floor(M/2);M%2===0?(f(T[A][b+1]),f(T[A+1][b]),f(T[A][b])):(f(T[A][b+1]),f(T[A+1][b+1]),f(T[A+1][b]))}}function c(v){let y=new k;for(let _=0;_<s.length;_+=3)y.x=s[_+0],y.y=s[_+1],y.z=s[_+2],y.normalize().multiplyScalar(v),s[_+0]=y.x,s[_+1]=y.y,s[_+2]=y.z}function u(){let v=new k;for(let y=0;y<s.length;y+=3){v.x=s[y+0],v.y=s[y+1],v.z=s[y+2];let _=m(v)/2/Math.PI+.5,E=d(v)/Math.PI+.5;o.push(_,1-E)}g(),h()}function h(){for(let v=0;v<o.length;v+=6){let y=o[v+0],_=o[v+2],E=o[v+4],w=Math.max(y,_,E),T=Math.min(y,_,E);w>.9&&T<.1&&(y<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function f(v){s.push(v.x,v.y,v.z)}function p(v,y){let _=v*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function g(){let v=new k,y=new k,_=new k,E=new k,w=new ge,T=new ge,A=new ge;for(let M=0,b=0;M<s.length;M+=9,b+=6){v.set(s[M+0],s[M+1],s[M+2]),y.set(s[M+3],s[M+4],s[M+5]),_.set(s[M+6],s[M+7],s[M+8]),w.set(o[b+0],o[b+1]),T.set(o[b+2],o[b+3]),A.set(o[b+4],o[b+5]),E.copy(v).add(y).add(_).divideScalar(3);let I=m(E);x(w,b+0,v,I),x(T,b+2,y,I),x(A,b+4,_,I)}}function x(v,y,_,E){E<0&&v.x===1&&(o[y]=v.x-1),_.x===0&&_.z===0&&(o[y]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},aa=class i extends oa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var sr=class extends ra{constructor(e){super(e),this.uuid=Pn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new ra().fromJSON(r))}return this}};function Qx(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=$m(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=r1(i,e,s,t)),i.length>80*t){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let f=t;f<r;f+=t){let p=i[f],g=i[f+1];p<a&&(a=p),g<l&&(l=g),p>u&&(u=p),g>h&&(h=g)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return la(s,o,t,a,l,c,0),o}function $m(i,e,t,n,r){let s;if(r===m1(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=qp(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=qp(o/n|0,i[o],i[o+1],s);return s&&Bs(s,s.next)&&(ua(s),s=s.next),s}function Gr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Bs(t,t.next)||_t(t.prev,t,t.next)===0)){if(ua(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function la(i,e,t,n,r,s,o){if(!i)return;!o&&s&&c1(i,n,r,s);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?t1(i,n,r,s):e1(i)){e.push(l.i,i.i,c.i),ua(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=n1(Gr(i),e),la(i,e,t,n,r,s,2)):o===2&&i1(i,e,t,n,r,s):la(Gr(i),e,t,n,r,s,1);break}}}function e1(i){let e=i.prev,t=i,n=i.next;if(_t(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(r,s,o),h=Math.min(a,l,c),f=Math.max(r,s,o),p=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=p&&No(r,a,s,l,o,c,g.x,g.y)&&_t(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function t1(i,e,t,n){let r=i.prev,s=i,o=i.next;if(_t(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,u=r.y,h=s.y,f=o.y,p=Math.min(a,l,c),g=Math.min(u,h,f),x=Math.max(a,l,c),m=Math.max(u,h,f),d=Ih(p,g,e,t,n),v=Ih(x,m,e,t,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=d&&_&&_.z<=v;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&No(a,u,l,h,c,f,y.x,y.y)&&_t(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&No(a,u,l,h,c,f,_.x,_.y)&&_t(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&No(a,u,l,h,c,f,y.x,y.y)&&_t(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&No(a,u,l,h,c,f,_.x,_.y)&&_t(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function n1(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Bs(n,r)&&Km(n,t,t.next,r)&&ca(n,r)&&ca(r,n)&&(e.push(n.i,t.i,r.i),ua(t),ua(t.next),t=i=r),t=t.next}while(t!==i);return Gr(t)}function i1(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&d1(o,a)){let l=jm(o,a);o=Gr(o,o.next),l=Gr(l,l.next),la(o,e,t,n,r,s,0),la(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function r1(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=$m(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(h1(c))}r.sort(s1);for(let s=0;s<r.length;s++)t=o1(r[s],t);return t}function s1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function o1(i,e){let t=a1(i,e);if(!t)return e;let n=jm(t,i);return Gr(n,n.next),Gr(t,t.next)}function a1(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(Bs(i,t))return t;do{if(Bs(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Zm(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let h=Math.abs(r-t.y)/(n-t.x);ca(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&l1(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function l1(i,e){return _t(i.prev,i,e.prev)<0&&_t(e.next,i,i.next)<0}function c1(i,e,t,n){let r=i;do r.z===0&&(r.z=Ih(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,u1(r)}function u1(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Ih(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function h1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Zm(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function No(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&Zm(i,e,t,n,r,s,o,a)}function d1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!f1(i,e)&&(ca(i,e)&&ca(e,i)&&p1(i,e)&&(_t(i.prev,i,e.prev)||_t(i,e.prev,e))||Bs(i,e)&&_t(i.prev,i,i.next)>0&&_t(e.prev,e,e.next)>0)}function _t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Bs(i,e){return i.x===e.x&&i.y===e.y}function Km(i,e,t,n){let r=Bl(_t(i,e,t)),s=Bl(_t(i,e,n)),o=Bl(_t(t,n,i)),a=Bl(_t(t,n,e));return!!(r!==s&&o!==a||r===0&&Ol(i,t,e)||s===0&&Ol(i,n,e)||o===0&&Ol(t,i,n)||a===0&&Ol(t,e,n))}function Ol(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Bl(i){return i>0?1:i<0?-1:0}function f1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Km(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ca(i,e){return _t(i.prev,i,i.next)<0?_t(i,e,i.next)>=0&&_t(i,i.prev,e)>=0:_t(i,e,i.prev)<0||_t(i,i.next,e)<0}function p1(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function jm(i,e){let t=Ph(i.i,i.x,i.y),n=Ph(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function qp(i,e,t,n){let r=Ph(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ua(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ph(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function m1(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var Lh=class{static triangulate(e,t,n=2){return Qx(e,t,n)}},Is=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Yp(e),$p(n,e);let o=e.length;t.forEach(Yp);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,$p(n,t[l]);let a=Lh.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Yp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function $p(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ha=class i extends Qe{constructor(e=new sr([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new ke(r,3)),this.setAttribute("uv",new ke(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:g1,y,_=!1,E,w,T,A;d&&(y=d.getSpacedPoints(u),_=!0,f=!1,E=d.computeFrenetFrames(u,!1),w=new k,T=new k,A=new k),f||(m=0,p=0,g=0,x=0);let M=a.extractPoints(c),b=M.shape,I=M.holes;if(!Is.isClockWise(b)){b=b.reverse();for(let Q=0,U=I.length;Q<U;Q++){let O=I[Q];Is.isClockWise(O)&&(I[Q]=O.reverse())}}function L(Q){let O=10000000000000001e-36,ee=Q[0];for(let K=1;K<=Q.length;K++){let C=K%Q.length,S=Q[C],G=S.x-ee.x,te=S.y-ee.y,z=G*G+te*te,X=Math.max(Math.abs(S.x),Math.abs(S.y),Math.abs(ee.x),Math.abs(ee.y)),he=O*X*X;if(z<=he){Q.splice(C,1),K--;continue}ee=S}}L(b),I.forEach(L);let F=I.length,H=b;for(let Q=0;Q<F;Q++){let U=I[Q];b=b.concat(U)}function V(Q,U,O){return U||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(U,O)}let Y=b.length;function B(Q,U,O){let ee,K,C,S=Q.x-U.x,G=Q.y-U.y,te=O.x-Q.x,z=O.y-Q.y,X=S*S+G*G,he=S*z-G*te;if(Math.abs(he)>Number.EPSILON){let de=Math.sqrt(X),pe=Math.sqrt(te*te+z*z),Oe=U.x-G/de,fe=U.y+S/de,_e=O.x-z/pe,Ce=O.y+te/pe,Se=((_e-Oe)*z-(Ce-fe)*te)/(S*z-G*te);ee=Oe+S*Se-Q.x,K=fe+G*Se-Q.y;let be=ee*ee+K*K;if(be<=2)return new ge(ee,K);C=Math.sqrt(be/2)}else{let de=!1;S>Number.EPSILON?te>Number.EPSILON&&(de=!0):S<-Number.EPSILON?te<-Number.EPSILON&&(de=!0):Math.sign(G)===Math.sign(z)&&(de=!0),de?(ee=-G,K=S,C=Math.sqrt(X)):(ee=S,K=G,C=Math.sqrt(X/2))}return new ge(ee/C,K/C)}let $=[];for(let Q=0,U=H.length,O=U-1,ee=Q+1;Q<U;Q++,O++,ee++)O===U&&(O=0),ee===U&&(ee=0),$[Q]=B(H[Q],H[O],H[ee]);let ie=[],W,ae=$.concat();for(let Q=0,U=F;Q<U;Q++){let O=I[Q];W=[];for(let ee=0,K=O.length,C=K-1,S=ee+1;ee<K;ee++,C++,S++)C===K&&(C=0),S===K&&(S=0),W[ee]=B(O[ee],O[C],O[S]);ie.push(W),ae=ae.concat(W)}let ce=[],J=[];for(let Q=0;Q<m;Q++){let U=Q/m,O=p*Math.cos(U*Math.PI/2),ee=g*Math.sin(U*Math.PI/2)+x;for(let K=0,C=H.length;K<C;K++){let S=V(H[K],$[K],ee);De(S.x,S.y,-O),U==0&&ce.push(S)}for(let K=0,C=F;K<C;K++){let S=I[K];W=ie[K];let G=[];for(let te=0,z=S.length;te<z;te++){let X=V(S[te],W[te],ee);De(X.x,X.y,-O),U==0&&G.push(X)}U==0&&J.push(G)}}let ne=Is.triangulateShape(ce,J),xe=ne.length,me=g+x;for(let Q=0;Q<Y;Q++){let U=f?V(b[Q],ae[Q],me):b[Q];_?(T.copy(E.normals[0]).multiplyScalar(U.x),w.copy(E.binormals[0]).multiplyScalar(U.y),A.copy(y[0]).add(T).add(w),De(A.x,A.y,A.z)):De(U.x,U.y,0)}for(let Q=1;Q<=u;Q++)for(let U=0;U<Y;U++){let O=f?V(b[U],ae[U],me):b[U];_?(T.copy(E.normals[Q]).multiplyScalar(O.x),w.copy(E.binormals[Q]).multiplyScalar(O.y),A.copy(y[Q]).add(T).add(w),De(A.x,A.y,A.z)):De(O.x,O.y,h/u*Q)}for(let Q=m-1;Q>=0;Q--){let U=Q/m,O=p*Math.cos(U*Math.PI/2),ee=g*Math.sin(U*Math.PI/2)+x;for(let K=0,C=H.length;K<C;K++){let S=V(H[K],$[K],ee);De(S.x,S.y,h+O)}for(let K=0,C=I.length;K<C;K++){let S=I[K];W=ie[K];for(let G=0,te=S.length;G<te;G++){let z=V(S[G],W[G],ee);_?De(z.x,z.y+y[u-1].y,y[u-1].x+O):De(z.x,z.y,h+O)}}}Te(),Ie();function Te(){let Q=r.length/3;if(f){let U=0,O=Y*U;for(let ee=0;ee<xe;ee++){let K=ne[ee];Ue(K[2]+O,K[1]+O,K[0]+O)}U=u+m*2,O=Y*U;for(let ee=0;ee<xe;ee++){let K=ne[ee];Ue(K[0]+O,K[1]+O,K[2]+O)}}else{for(let U=0;U<xe;U++){let O=ne[U];Ue(O[2],O[1],O[0])}for(let U=0;U<xe;U++){let O=ne[U];Ue(O[0]+Y*u,O[1]+Y*u,O[2]+Y*u)}}n.addGroup(Q,r.length/3-Q,0)}function Ie(){let Q=r.length/3,U=0;ve(H,U),U+=H.length;for(let O=0,ee=I.length;O<ee;O++){let K=I[O];ve(K,U),U+=K.length}n.addGroup(Q,r.length/3-Q,1)}function ve(Q,U){let O=Q.length;for(;--O>=0;){let ee=O,K=O-1;K<0&&(K=Q.length-1);for(let C=0,S=u+m*2;C<S;C++){let G=Y*C,te=Y*(C+1),z=U+ee+G,X=U+K+G,he=U+K+te,de=U+ee+te;N(z,X,he,de)}}}function De(Q,U,O){l.push(Q),l.push(U),l.push(O)}function Ue(Q,U,O){R(Q),R(U),R(O);let ee=r.length/3,K=v.generateTopUV(n,r,ee-3,ee-2,ee-1);le(K[0]),le(K[1]),le(K[2])}function N(Q,U,O,ee){R(Q),R(U),R(ee),R(U),R(O),R(ee);let K=r.length/3,C=v.generateSideWallUV(n,r,K-6,K-3,K-2,K-1);le(C[0]),le(C[1]),le(C[3]),le(C[1]),le(C[2]),le(C[3])}function R(Q){r.push(l[Q*3+0]),r.push(l[Q*3+1]),r.push(l[Q*3+2])}function le(Q){s.push(Q.x),s.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return x1(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new tc[r.type]().fromJSON(r)),new i(n,e.options)}},g1={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[r*3],u=e[r*3+1];return[new ge(s,o),new ge(a,l),new ge(c,u)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[r*3],p=e[r*3+1],g=e[r*3+2],x=e[s*3],m=e[s*3+1],d=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ge(o,1-l),new ge(c,1-h),new ge(f,1-g),new ge(x,1-d)]:[new ge(a,1-l),new ge(u,1-h),new ge(p,1-g),new ge(m,1-d)]}};function x1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Wr=class i extends oa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Rt=class i extends Qe{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,h=e/a,f=t/l,p=[],g=[],x=[],m=[];for(let d=0;d<u;d++){let v=d*f-o;for(let y=0;y<c;y++){let _=y*h-s;g.push(_,-v,0),x.push(0,0,1),m.push(y/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let v=0;v<a;v++){let y=v+c*d,_=v+c*(d+1),E=v+1+c*(d+1),w=v+1+c*d;p.push(y,_,w),p.push(_,E,w)}this.setIndex(p),this.setAttribute("position",new ke(g,3)),this.setAttribute("normal",new ke(x,3)),this.setAttribute("uv",new ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var pn=class i extends Qe{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new k,f=new k,p=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){let v=[],y=d/n,_=0;d===0&&o===0?_=.5/t:d===n&&l===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){let w=E/t;h.x=-e*Math.cos(r+w*s)*Math.sin(o+y*a),h.y=e*Math.cos(o+y*a),h.z=e*Math.sin(r+w*s)*Math.sin(o+y*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(w+_,1-y),v.push(c++)}u.push(v)}for(let d=0;d<n;d++)for(let v=0;v<t;v++){let y=u[d][v+1],_=u[d][v],E=u[d+1][v],w=u[d+1][v+1];(d!==0||o>0)&&p.push(y,_,w),(d!==n-1||l<Math.PI)&&p.push(_,E,w)}this.setIndex(p),this.setAttribute("position",new ke(g,3)),this.setAttribute("normal",new ke(x,3)),this.setAttribute("uv",new ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Yt=class i extends Qe{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new k,h=new k,f=new k;for(let p=0;p<=n;p++)for(let g=0;g<=r;g++){let x=g/r*s,m=p/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=r;g++){let x=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,d=(r+1)*(p-1)+g,v=(r+1)*p+g;o.push(x,m,v),o.push(m,d,v)}this.setIndex(o),this.setAttribute("position",new ke(a,3)),this.setAttribute("normal",new ke(l,3)),this.setAttribute("uv",new ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var da=class i extends Qe{constructor(e=new na(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,l=new k,c=new ge,u=new k,h=[],f=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ke(h,3)),this.setAttribute("normal",new ke(f,3)),this.setAttribute("uv",new ke(p,2));function x(){for(let y=0;y<t;y++)m(y);m(s===!1?t:0),v(),d()}function m(y){u=e.getPointAt(y/t,u);let _=o.normals[y],E=o.binormals[y];for(let w=0;w<=r;w++){let T=w/r*Math.PI*2,A=Math.sin(T),M=-Math.cos(T);l.x=M*_.x+A*E.x,l.y=M*_.y+A*E.y,l.z=M*_.z+A*E.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function d(){for(let y=1;y<=t;y++)for(let _=1;_<=r;_++){let E=(r+1)*(y-1)+(_-1),w=(r+1)*y+(_-1),T=(r+1)*y+_,A=(r+1)*(y-1)+_;g.push(E,w,A),g.push(w,T,A)}}function v(){for(let y=0;y<=t;y++)for(let _=0;_<=r;_++)c.x=y/t,c.y=_/r,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new tc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var St=class extends jt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tu,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mn=class extends St{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Xr=class extends jt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tu,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ic=class extends jt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rc=class extends jt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function y1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function v1(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function Zp(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let l=0;l!==e;++l)r[o++]=i[a+l]}return r}function Jm(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}var Ii=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},sc=class extends Ii{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Th,endingEnd:Th}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ah:s=e,a=2*t-n;break;case Eh:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ah:o=e,l=2*n-t;break;case Eh:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(r-t),x=g*g,m=x*g,d=-f*m+2*f*x-f*g,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-p)*m+(1.5+p)*x+.5*g,_=p*m-p*x;for(let E=0;E!==a;++E)s[E]=d*o[u+E]+v*o[c+E]+y*o[l+E]+_*o[h+E];return s}},oc=class extends Ii{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*h+o[l+f]*u;return s}},ac=class extends Ii{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},gn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zl(t,this.TimeBufferType),this.values=zl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:zl(e.times,Array),values:zl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Lr:t=this.InterpolantFactoryMethodDiscrete;break;case Dr:t=this.InterpolantFactoryMethodLinear;break;case Vl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lr;case this.InterpolantFactoryMethodLinear:return Dr;case this.InterpolantFactoryMethodSmooth:return Vl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&y1(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Vl,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*n,f=h-n,p=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[f+g]||x!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[h+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=Dr;var Pi=class extends gn{constructor(e,t,n){super(e,t,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Lr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var fa=class extends gn{constructor(e,t,n,r){super(e,t,n,r)}};fa.prototype.ValueTypeName="color";var oi=class extends gn{constructor(e,t,n,r){super(e,t,n,r)}};oi.prototype.ValueTypeName="number";var lc=class extends Ii{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)rn.slerpFlat(s,0,o,c-a,o,c,l);return s}},ai=class extends gn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new lc(this.times,this.values,this.getValueSize(),e)}};ai.prototype.ValueTypeName="quaternion";ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends gn{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Lr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var li=class extends gn{constructor(e,t,n,r){super(e,t,n,r)}};li.prototype.ValueTypeName="vector";var pa=class{constructor(e="",t=-1,n=[],r=Im){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Pn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(b1(n[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(gn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let u=v1(l);l=Zp(l,1,u),c=Zp(c,1,u),!r&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new oi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(s);if(u&&u.length>1){let h=u[1],f=r[h];f||(r[h]=f=[]),f.push(c)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,p,g,x){if(p.length!==0){let m=[],d=[];Jm(p,m,d,g),m.length!==0&&x.push(new h(f,m,d))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let p={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)p[f[g].morphTargets[x]]=-1;for(let x in p){let m=[],d=[];for(let v=0;v!==f[g].morphTargets.length;++v){let y=f[g];m.push(y.time),d.push(y.morphTarget===x?1:0)}r.push(new oi(".morphTargetInfluence["+x+"]",m,d))}l=p.length*o}else{let p=".bones["+t[h].name+"]";n(li,p+".position",f,"pos",r),n(ai,p+".quaternion",f,"rot",r),n(li,p+".scale",f,"scl",r)}}return r.length===0?null:new this(s,l,r,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function _1(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return oi;case"vector":case"vector2":case"vector3":case"vector4":return li;case"color":return fa;case"quaternion":return ai;case"bool":case"boolean":return Pi;case"string":return Li}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function b1(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=_1(i.type);if(i.times===void 0){let t=[],n=[];Jm(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Ai={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},cc=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}},Qm=new cc,ci=class{constructor(e){this.manager=e!==void 0?e:Qm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ci.DEFAULT_MATERIAL_NAME="__DEFAULT";var Si={},Dh=class extends Error{constructor(e,t){super(e),this.response=t}},zs=class extends ci{constructor(e){super(e),this.mimeType="",this.responseType=""}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Ai.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Si[e]!==void 0){Si[e].push({onLoad:t,onProgress:n,onError:r});return}Si[e]=[],Si[e].push({onLoad:t,onProgress:n,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Si[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,g=p!==0,x=0,m=new ReadableStream({start(d){v();function v(){h.read().then(({done:y,value:_})=>{if(y)d.close();else{x+=_.byteLength;let E=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let w=0,T=u.length;w<T;w++){let A=u[w];A.onProgress&&A.onProgress(E)}d.enqueue(_),v()}},y=>{d.error(y)})}}});return new Response(m)}else throw new Dh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{Ai.add(e,c);let u=Si[e];delete Si[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=Si[e];if(u===void 0)throw this.manager.itemError(e),c;delete Si[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var uc=class extends ci{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Ai.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=Ls("img");function l(){u(),Ai.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var Bt=class extends ci{constructor(e){super(e)}load(e,t,n,r){let s=new Lt,o=new uc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},qr=class extends xt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ma=class extends qr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Mh=new $e,Kp=new k,jp=new k,ga=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Us,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Kp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Kp),jp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jp),t.updateMatrixWorld(),Mh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Mh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Nh=class extends ga{constructor(){super(new Et(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Nr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},xa=class extends qr{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Nh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Jp=new $e,Do=new k,Sh=new k,kh=class extends ga{constructor(){super(new Et(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ge(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Do.setFromMatrixPosition(e.matrixWorld),n.position.copy(Do),Sh.copy(n.position),Sh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Sh),n.updateMatrixWorld(),r.makeTranslation(-Do.x,-Do.y,-Do.z),Jp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jp)}},$n=class extends qr{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new kh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},wn=class extends qo{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Uh=class extends ga{constructor(){super(new wn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ya=class extends qr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new Uh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Di=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var va=class extends ci{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Ai.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{r&&r(c)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ai.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),Ai.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Ai.add(e,l),s.manager.itemStart(e)}};var hc=class extends Et{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var sd="\\[\\]\\.:\\/",M1=new RegExp("["+sd+"]","g"),od="[^"+sd+"]",S1="[^"+sd.replace("\\.","")+"]",w1=/((?:WC+[\/:])*)/.source.replace("WC",od),T1=/(WCOD+)?/.source.replace("WCOD",S1),A1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",od),E1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",od),R1=new RegExp("^"+w1+T1+A1+E1+"$"),C1=["material","materials","bones","map"],Fh=class{constructor(e,t,n){let r=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(M1,"")}static parseTrackName(e){let t=R1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);C1.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=Fh;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fS=new Float32Array(1);function ad(i,e,t,n){let r=I1(n);switch(t){case qh:return i*e;case $h:return i*e;case Zh:return i*e*2;case Tc:return i*e/r.components*r.byteLength;case Ac:return i*e/r.components*r.byteLength;case Kh:return i*e*2/r.components*r.byteLength;case Ec:return i*e*2/r.components*r.byteLength;case Yh:return i*e*3/r.components*r.byteLength;case sn:return i*e*4/r.components*r.byteLength;case Rc:return i*e*4/r.components*r.byteLength;case ba:case Ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sa:case wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ic:case Lc:return Math.max(i,16)*Math.max(e,8)/4;case Cc:case Pc:return Math.max(i,8)*Math.max(e,8)/2;case Dc:case Nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Oc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Bc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case zc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Gc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case qc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Yc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case $c:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Zc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ta:case Kc:case jc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case jh:case Jc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Qc:case eu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function I1(i){switch(i){case hi:case Gh:return{byteLength:1,components:1};case Gs:case Wh:case Fi:return{byteLength:2,components:1};case Sc:case wc:return{byteLength:2,components:4};case or:case Mc:case Ln:return{byteLength:4,components:1};case Xh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"175"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="175");function S0(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function L1(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){let g=h[f],x=h[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){let x=h[p];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var D1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N1=`#ifdef USE_ALPHAHASH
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
#endif`,k1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,U1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B1=`#ifdef USE_AOMAP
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
#endif`,z1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,V1=`#ifdef USE_BATCHING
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
#endif`,H1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,G1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,q1=`#ifdef USE_IRIDESCENCE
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
#endif`,Y1=`#ifdef USE_BUMPMAP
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
#endif`,$1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Z1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,j1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Q1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ey=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ty=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ny=`#define PI 3.141592653589793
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
} // validated`,iy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ry=`vec3 transformedNormal = objectNormal;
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
#endif`,sy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,oy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ay=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ly=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cy="gl_FragColor = linearToOutputTexel( gl_FragColor );",uy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hy=`#ifdef USE_ENVMAP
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
#endif`,dy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fy=`#ifdef USE_ENVMAP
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
#endif`,py=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,my=`#ifdef USE_ENVMAP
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
#endif`,gy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_y=`#ifdef USE_GRADIENTMAP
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
}`,by=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,My=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wy=`uniform bool receiveShadow;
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
#endif`,Ty=`#ifdef USE_ENVMAP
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
#endif`,Ay=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ry=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Iy=`PhysicalMaterial material;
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
#endif`,Py=`struct PhysicalMaterial {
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
}`,Ly=`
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
#endif`,Dy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ny=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ky=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Uy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Oy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,By=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hy=`#if defined( USE_POINTS_UV )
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
#endif`,Gy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$y=`#ifdef USE_MORPHTARGETS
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
#endif`,Zy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ky=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ev=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tv=`#ifdef USE_NORMALMAP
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
#endif`,nv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,iv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ov=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,av=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xv=`float getShadowMask() {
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
}`,yv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vv=`#ifdef USE_SKINNING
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
#endif`,_v=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bv=`#ifdef USE_SKINNING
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
#endif`,Mv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Av=`#ifdef USE_TRANSMISSION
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
#endif`,Ev=`#ifdef USE_TRANSMISSION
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
#endif`,Rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dv=`uniform sampler2D t2D;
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
}`,Nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ov=`#include <common>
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
}`,Bv=`#if DEPTH_PACKING == 3200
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
}`,zv=`#define DISTANCE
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
}`,Vv=`#define DISTANCE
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
}`,Hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wv=`uniform float scale;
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
}`,Xv=`uniform vec3 diffuse;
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
}`,qv=`#include <common>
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
}`,Yv=`uniform vec3 diffuse;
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
}`,$v=`#define LAMBERT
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
}`,Zv=`#define LAMBERT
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
}`,Kv=`#define MATCAP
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
}`,jv=`#define MATCAP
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
}`,Jv=`#define NORMAL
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
}`,Qv=`#define NORMAL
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
}`,e_=`#define PHONG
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
}`,t_=`#define PHONG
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
}`,n_=`#define STANDARD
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
}`,i_=`#define STANDARD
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
}`,r_=`#define TOON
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
}`,s_=`#define TOON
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
}`,o_=`uniform float size;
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
}`,a_=`uniform vec3 diffuse;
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
}`,l_=`#include <common>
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
}`,c_=`uniform vec3 color;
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
}`,u_=`uniform float rotation;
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
}`,h_=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:D1,alphahash_pars_fragment:N1,alphamap_fragment:k1,alphamap_pars_fragment:U1,alphatest_fragment:F1,alphatest_pars_fragment:O1,aomap_fragment:B1,aomap_pars_fragment:z1,batching_pars_vertex:V1,batching_vertex:H1,begin_vertex:G1,beginnormal_vertex:W1,bsdfs:X1,iridescence_fragment:q1,bumpmap_pars_fragment:Y1,clipping_planes_fragment:$1,clipping_planes_pars_fragment:Z1,clipping_planes_pars_vertex:K1,clipping_planes_vertex:j1,color_fragment:J1,color_pars_fragment:Q1,color_pars_vertex:ey,color_vertex:ty,common:ny,cube_uv_reflection_fragment:iy,defaultnormal_vertex:ry,displacementmap_pars_vertex:sy,displacementmap_vertex:oy,emissivemap_fragment:ay,emissivemap_pars_fragment:ly,colorspace_fragment:cy,colorspace_pars_fragment:uy,envmap_fragment:hy,envmap_common_pars_fragment:dy,envmap_pars_fragment:fy,envmap_pars_vertex:py,envmap_physical_pars_fragment:Ty,envmap_vertex:my,fog_vertex:gy,fog_pars_vertex:xy,fog_fragment:yy,fog_pars_fragment:vy,gradientmap_pars_fragment:_y,lightmap_pars_fragment:by,lights_lambert_fragment:My,lights_lambert_pars_fragment:Sy,lights_pars_begin:wy,lights_toon_fragment:Ay,lights_toon_pars_fragment:Ey,lights_phong_fragment:Ry,lights_phong_pars_fragment:Cy,lights_physical_fragment:Iy,lights_physical_pars_fragment:Py,lights_fragment_begin:Ly,lights_fragment_maps:Dy,lights_fragment_end:Ny,logdepthbuf_fragment:ky,logdepthbuf_pars_fragment:Uy,logdepthbuf_pars_vertex:Fy,logdepthbuf_vertex:Oy,map_fragment:By,map_pars_fragment:zy,map_particle_fragment:Vy,map_particle_pars_fragment:Hy,metalnessmap_fragment:Gy,metalnessmap_pars_fragment:Wy,morphinstance_vertex:Xy,morphcolor_vertex:qy,morphnormal_vertex:Yy,morphtarget_pars_vertex:$y,morphtarget_vertex:Zy,normal_fragment_begin:Ky,normal_fragment_maps:jy,normal_pars_fragment:Jy,normal_pars_vertex:Qy,normal_vertex:ev,normalmap_pars_fragment:tv,clearcoat_normal_fragment_begin:nv,clearcoat_normal_fragment_maps:iv,clearcoat_pars_fragment:rv,iridescence_pars_fragment:sv,opaque_fragment:ov,packing:av,premultiplied_alpha_fragment:lv,project_vertex:cv,dithering_fragment:uv,dithering_pars_fragment:hv,roughnessmap_fragment:dv,roughnessmap_pars_fragment:fv,shadowmap_pars_fragment:pv,shadowmap_pars_vertex:mv,shadowmap_vertex:gv,shadowmask_pars_fragment:xv,skinbase_vertex:yv,skinning_pars_vertex:vv,skinning_vertex:_v,skinnormal_vertex:bv,specularmap_fragment:Mv,specularmap_pars_fragment:Sv,tonemapping_fragment:wv,tonemapping_pars_fragment:Tv,transmission_fragment:Av,transmission_pars_fragment:Ev,uv_pars_fragment:Rv,uv_pars_vertex:Cv,uv_vertex:Iv,worldpos_vertex:Pv,background_vert:Lv,background_frag:Dv,backgroundCube_vert:Nv,backgroundCube_frag:kv,cube_vert:Uv,cube_frag:Fv,depth_vert:Ov,depth_frag:Bv,distanceRGBA_vert:zv,distanceRGBA_frag:Vv,equirect_vert:Hv,equirect_frag:Gv,linedashed_vert:Wv,linedashed_frag:Xv,meshbasic_vert:qv,meshbasic_frag:Yv,meshlambert_vert:$v,meshlambert_frag:Zv,meshmatcap_vert:Kv,meshmatcap_frag:jv,meshnormal_vert:Jv,meshnormal_frag:Qv,meshphong_vert:e_,meshphong_frag:t_,meshphysical_vert:n_,meshphysical_frag:i_,meshtoon_vert:r_,meshtoon_frag:s_,points_vert:o_,points_frag:a_,shadow_vert:l_,shadow_frag:c_,sprite_vert:u_,sprite_frag:h_},we={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},di={basic:{uniforms:Jt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:Jt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ne(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:Jt([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:Jt([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:Jt([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ne(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:Jt([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:Jt([we.points,we.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:Jt([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:Jt([we.common,we.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:Jt([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:Jt([we.sprite,we.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:Jt([we.common,we.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:Jt([we.lights,we.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};di.physical={uniforms:Jt([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var nu={r:0,b:0,g:0},jr=new fn,d_=new $e;function f_(i,e,t,n,r,s,o){let a=new Ne(0),l=s===!0?0:1,c,u,h=null,f=0,p=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function x(y){let _=!1,E=g(y);E===null?d(a,l):E&&E.isColor&&(d(E,1),_=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,_){let E=g(_);E&&(E.isCubeTexture||E.mapping===_a)?(u===void 0&&(u=new Xe(new qt(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:Kr(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),jr.copy(_.backgroundRotation),jr.x*=-1,jr.y*=-1,jr.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(jr.y*=-1,jr.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(d_.makeRotationFromEuler(jr)),u.material.toneMapped=it.getTransfer(E.colorSpace)!==ft,(h!==E||f!==E.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=E,f=E.version,p=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Xe(new Rt(2,2),new Dt({name:"BackgroundMaterial",uniforms:Kr(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=it.getTransfer(E.colorSpace)!==ft,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||f!==E.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=E,f=E.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function d(y,_){y.getRGB(nu,id(i)),n.buffers.color.setClear(nu.r,nu.g,nu.b,_,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,d(a,l)},render:x,addToRenderList:m,dispose:v}}function p_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(b,I,D,L,F){let H=!1,V=h(L,D,I);s!==V&&(s=V,c(s.object)),H=p(b,L,D,F),H&&g(b,L,D,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,_(b,I,D,L),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function h(b,I,D){let L=D.wireframe===!0,F=n[b.id];F===void 0&&(F={},n[b.id]=F);let H=F[I.id];H===void 0&&(H={},F[I.id]=H);let V=H[L];return V===void 0&&(V=f(l()),H[L]=V),V}function f(b){let I=[],D=[],L=[];for(let F=0;F<t;F++)I[F]=0,D[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:L,object:b,attributes:{},index:null}}function p(b,I,D,L){let F=s.attributes,H=I.attributes,V=0,Y=D.getAttributes();for(let B in Y)if(Y[B].location>=0){let ie=F[B],W=H[B];if(W===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(W=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(W=b.instanceColor)),ie===void 0||ie.attribute!==W||W&&ie.data!==W.data)return!0;V++}return s.attributesNum!==V||s.index!==L}function g(b,I,D,L){let F={},H=I.attributes,V=0,Y=D.getAttributes();for(let B in Y)if(Y[B].location>=0){let ie=H[B];ie===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(ie=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(ie=b.instanceColor));let W={};W.attribute=ie,ie&&ie.data&&(W.data=ie.data),F[B]=W,V++}s.attributes=F,s.attributesNum=V,s.index=L}function x(){let b=s.newAttributes;for(let I=0,D=b.length;I<D;I++)b[I]=0}function m(b){d(b,0)}function d(b,I){let D=s.newAttributes,L=s.enabledAttributes,F=s.attributeDivisors;D[b]=1,L[b]===0&&(i.enableVertexAttribArray(b),L[b]=1),F[b]!==I&&(i.vertexAttribDivisor(b,I),F[b]=I)}function v(){let b=s.newAttributes,I=s.enabledAttributes;for(let D=0,L=I.length;D<L;D++)I[D]!==b[D]&&(i.disableVertexAttribArray(D),I[D]=0)}function y(b,I,D,L,F,H,V){V===!0?i.vertexAttribIPointer(b,I,D,F,H):i.vertexAttribPointer(b,I,D,L,F,H)}function _(b,I,D,L){x();let F=L.attributes,H=D.getAttributes(),V=I.defaultAttributeValues;for(let Y in H){let B=H[Y];if(B.location>=0){let $=F[Y];if($===void 0&&(Y==="instanceMatrix"&&b.instanceMatrix&&($=b.instanceMatrix),Y==="instanceColor"&&b.instanceColor&&($=b.instanceColor)),$!==void 0){let ie=$.normalized,W=$.itemSize,ae=e.get($);if(ae===void 0)continue;let ce=ae.buffer,J=ae.type,ne=ae.bytesPerElement,xe=J===i.INT||J===i.UNSIGNED_INT||$.gpuType===Mc;if($.isInterleavedBufferAttribute){let me=$.data,Te=me.stride,Ie=$.offset;if(me.isInstancedInterleavedBuffer){for(let ve=0;ve<B.locationSize;ve++)d(B.location+ve,me.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let ve=0;ve<B.locationSize;ve++)m(B.location+ve);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let ve=0;ve<B.locationSize;ve++)y(B.location+ve,W/B.locationSize,J,ie,Te*ne,(Ie+W/B.locationSize*ve)*ne,xe)}else{if($.isInstancedBufferAttribute){for(let me=0;me<B.locationSize;me++)d(B.location+me,$.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let me=0;me<B.locationSize;me++)m(B.location+me);i.bindBuffer(i.ARRAY_BUFFER,ce);for(let me=0;me<B.locationSize;me++)y(B.location+me,W/B.locationSize,J,ie,W*ne,W/B.locationSize*me*ne,xe)}}else if(V!==void 0){let ie=V[Y];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(B.location,ie);break;case 3:i.vertexAttrib3fv(B.location,ie);break;case 4:i.vertexAttrib4fv(B.location,ie);break;default:i.vertexAttrib1fv(B.location,ie)}}}}v()}function E(){A();for(let b in n){let I=n[b];for(let D in I){let L=I[D];for(let F in L)u(L[F].object),delete L[F];delete I[D]}delete n[b]}}function w(b){if(n[b.id]===void 0)return;let I=n[b.id];for(let D in I){let L=I[D];for(let F in L)u(L[F].object),delete L[F];delete I[D]}delete n[b.id]}function T(b){for(let I in n){let D=n[I];if(D[b.id]===void 0)continue;let L=D[b.id];for(let F in L)u(L[F].object),delete L[F];delete D[b.id]}}function A(){M(),o=!0,s!==r&&(s=r,c(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:M,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function m_(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,n,1)}function l(c,u,h,f){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function g_(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==sn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let A=T===Fi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==hi&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Ln&&!A)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:E,maxSamples:w}}function x_(i){let e=this,t=null,n=0,r=!1,s=!1,o=new ni,a=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||r;return r=f,n=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,d=i.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{let v=s?0:n,y=v*4,_=d.clippingState||null;l.value=_,_=u(g,f,y,p);for(let E=0;E!==y;++E)_[E]=t[E];d.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,p,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=p+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,_=p;y!==x;++y,_+=4)o.copy(h[y]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function y_(i){let e=new WeakMap;function t(o,a){return a===Vs?o.mapping=Yr:a===_c&&(o.mapping=$r),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Vs||a===_c)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Zl(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var $s=4,e0=[.125,.215,.35,.446,.526,.582],es=20,ld=new wn,t0=new Ne,cd=null,ud=0,hd=0,dd=!1,Qr=(1+Math.sqrt(5))/2,Ys=1/Qr,n0=[new k(-Qr,Ys,0),new k(Qr,Ys,0),new k(-Ys,0,Qr),new k(Ys,0,Qr),new k(0,Qr,-Ys),new k(0,Qr,Ys),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],v_=new k,Ks=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=v_}=s;cd=this._renderer.getRenderTarget(),ud=this._renderer.getActiveCubeFace(),hd=this._renderer.getActiveMipmapLevel(),dd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=s0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=r0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(cd,ud,hd),this._renderer.xr.enabled=dd,e.scissorTest=!1,iu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Yr||e.mapping===$r?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),cd=this._renderer.getRenderTarget(),ud=this._renderer.getActiveCubeFace(),hd=this._renderer.getActiveMipmapLevel(),dd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:Fi,format:sn,colorSpace:Wt,depthBuffer:!1},r=i0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=i0(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=__(s)),this._blurMaterial=b_(s,e,t)}return r}_compileMaterial(e){let t=new Xe(this._lodPlanes[0],e);this._renderer.compile(t,ld)}_sceneToCubeUV(e,t,n,r,s){let l=new Et(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(t0),h.toneMapping=Ui,h.autoClear=!1;let g=new rt({name:"PMREM.Background",side:zt,depthWrite:!1,depthTest:!1}),x=new Xe(new qt,g),m=!1,d=e.background;d?d.isColor&&(g.color.copy(d),e.background=null,m=!0):(g.color.copy(t0),m=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[v],s.y,s.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[v],s.z)):(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[v]));let _=this._cubeSize;iu(r,y*_,v>2?_:0,_,_),h.setRenderTarget(r),m&&h.render(x,l),h.render(e,l)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=p,h.autoClear=f,e.background=d}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Yr||e.mapping===$r;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=s0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=r0());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Xe(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;iu(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,ld)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=n0[(r-s-1)%n0.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Xe(this._lodPlanes[r],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*es-1),x=s/g,m=isFinite(s)?1+Math.floor(u*x):es;m>es&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${es}`);let d=[],v=0;for(let T=0;T<es;++T){let A=T/x,M=Math.exp(-A*A/2);d.push(M),T===0?v+=M:T<m&&(v+=2*M)}for(let T=0;T<d.length;T++)d[T]=d[T]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let _=this._sizeLods[r],E=3*_*(r>y-$s?r-y+$s:0),w=4*(this._cubeSize-_);iu(t,E,w,3*_,2*_),l.setRenderTarget(t),l.render(h,ld)}};function __(i){let e=[],t=[],n=[],r=i,s=i-$s+1+e0.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-$s?l=e0[o-i+$s-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,x=3,m=2,d=1,v=new Float32Array(x*g*p),y=new Float32Array(m*g*p),_=new Float32Array(d*g*p);for(let w=0;w<p;w++){let T=w%3*2/3-1,A=w>2?0:-1,M=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];v.set(M,x*g*w),y.set(f,m*g*w);let b=[w,w,w,w,w,w];_.set(b,d*g*w)}let E=new Qe;E.setAttribute("position",new wt(v,x)),E.setAttribute("uv",new wt(y,m)),E.setAttribute("faceIndex",new wt(_,d)),e.push(E),r>$s&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function i0(i,e,t){let n=new hn(i,e,t);return n.texture.mapping=_a,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function iu(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function b_(i,e,t){let n=new Float32Array(es),r=new k(0,1,0);return new Dt({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Md(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function r0(){return new Dt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Md(),fragmentShader:`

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
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function s0(){return new Dt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Md(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Md(){return`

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
	`}function M_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Vs||l===_c,u=l===Yr||l===$r;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Ks(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new Ks(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function S_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Ea("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function w_(i,e,t,n){let r={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];let p=s.get(f);p&&(e.remove(p),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function c(h){let f=[],p=h.index,g=h.attributes.position,x=0;if(p!==null){let v=p.array;x=p.version;for(let y=0,_=v.length;y<_;y+=3){let E=v[y+0],w=v[y+1],T=v[y+2];f.push(E,w,w,T,T,E)}}else if(g!==void 0){let v=g.array;x=g.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let E=y+0,w=y+1,T=y+2;f.push(E,w,w,T,T,E)}}else return;let m=new(nd(f)?Xo:Wo)(f,1);m.version=x;let d=s.get(h);d&&e.remove(d),s.set(h,m)}function u(h){let f=s.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function T_(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,s,f*o),t.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,f*o,g),t.update(p,n,g))}function u(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function h(f,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,f,0,x,0,g);let d=0;for(let v=0;v<g;v++)d+=p[v]*x[v];t.update(d,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function A_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function E_(i,e,t){let n=new WeakMap,r=new lt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let M=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;p===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let w=new Float32Array(_*E*4*h),T=new Vo(w,_,E,h);T.type=Ln,T.needsUpdate=!0;let A=y*4;for(let b=0;b<h;b++){let I=m[b],D=d[b],L=v[b],F=_*E*4*b;for(let H=0;H<I.count;H++){let V=H*A;p===!0&&(r.fromBufferAttribute(I,H),w[F+V+0]=r.x,w[F+V+1]=r.y,w[F+V+2]=r.z,w[F+V+3]=0),g===!0&&(r.fromBufferAttribute(D,H),w[F+V+4]=r.x,w[F+V+5]=r.y,w[F+V+6]=r.z,w[F+V+7]=0),x===!0&&(r.fromBufferAttribute(L,H),w[F+V+8]=r.x,w[F+V+9]=r.y,w[F+V+10]=r.z,w[F+V+11]=L.itemSize===4?r.w:1)}}f={count:h,texture:T,size:new ge(_,E)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function R_(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var w0=new Lt,o0=new Hr(1,1),T0=new Vo,A0=new Yl,E0=new Yo,a0=[],l0=[],c0=new Float32Array(16),u0=new Float32Array(9),h0=new Float32Array(4);function Js(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=a0[r];if(s===void 0&&(s=new Float32Array(r),a0[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Nt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function su(i,e){let t=l0[e];t===void 0&&(t=new Int32Array(e),l0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function C_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function I_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function P_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function L_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function D_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Nt(t,n))return;h0.set(n),i.uniformMatrix2fv(this.addr,!1,h0),kt(t,n)}}function N_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Nt(t,n))return;u0.set(n),i.uniformMatrix3fv(this.addr,!1,u0),kt(t,n)}}function k_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Nt(t,n))return;c0.set(n),i.uniformMatrix4fv(this.addr,!1,c0),kt(t,n)}}function U_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function F_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function O_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function B_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function z_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function V_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function H_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function G_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function W_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(o0.compareFunction=Qh,s=o0):s=w0,t.setTexture2D(e||s,r)}function X_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||A0,r)}function q_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||E0,r)}function Y_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||T0,r)}function $_(i){switch(i){case 5126:return C_;case 35664:return I_;case 35665:return P_;case 35666:return L_;case 35674:return D_;case 35675:return N_;case 35676:return k_;case 5124:case 35670:return U_;case 35667:case 35671:return F_;case 35668:case 35672:return O_;case 35669:case 35673:return B_;case 5125:return z_;case 36294:return V_;case 36295:return H_;case 36296:return G_;case 35678:case 36198:case 36298:case 36306:case 35682:return W_;case 35679:case 36299:case 36307:return X_;case 35680:case 36300:case 36308:case 36293:return q_;case 36289:case 36303:case 36311:case 36292:return Y_}}function Z_(i,e){i.uniform1fv(this.addr,e)}function K_(i,e){let t=Js(e,this.size,2);i.uniform2fv(this.addr,t)}function j_(i,e){let t=Js(e,this.size,3);i.uniform3fv(this.addr,t)}function J_(i,e){let t=Js(e,this.size,4);i.uniform4fv(this.addr,t)}function Q_(i,e){let t=Js(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function eb(i,e){let t=Js(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function tb(i,e){let t=Js(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function nb(i,e){i.uniform1iv(this.addr,e)}function ib(i,e){i.uniform2iv(this.addr,e)}function rb(i,e){i.uniform3iv(this.addr,e)}function sb(i,e){i.uniform4iv(this.addr,e)}function ob(i,e){i.uniform1uiv(this.addr,e)}function ab(i,e){i.uniform2uiv(this.addr,e)}function lb(i,e){i.uniform3uiv(this.addr,e)}function cb(i,e){i.uniform4uiv(this.addr,e)}function ub(i,e,t){let n=this.cache,r=e.length,s=su(t,r);Nt(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||w0,s[o])}function hb(i,e,t){let n=this.cache,r=e.length,s=su(t,r);Nt(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||A0,s[o])}function db(i,e,t){let n=this.cache,r=e.length,s=su(t,r);Nt(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||E0,s[o])}function fb(i,e,t){let n=this.cache,r=e.length,s=su(t,r);Nt(n,s)||(i.uniform1iv(this.addr,s),kt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||T0,s[o])}function pb(i){switch(i){case 5126:return Z_;case 35664:return K_;case 35665:return j_;case 35666:return J_;case 35674:return Q_;case 35675:return eb;case 35676:return tb;case 5124:case 35670:return nb;case 35667:case 35671:return ib;case 35668:case 35672:return rb;case 35669:case 35673:return sb;case 5125:return ob;case 36294:return ab;case 36295:return lb;case 36296:return cb;case 35678:case 36198:case 36298:case 36306:case 35682:return ub;case 35679:case 36299:case 36307:return hb;case 35680:case 36300:case 36308:case 36293:return db;case 36289:case 36303:case 36311:case 36292:return fb}}var pd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$_(t.type)}},md=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pb(t.type)}},gd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},fd=/(\w+)(\])?(\[|\.)?/g;function d0(i,e){i.seq.push(e),i.map[e.id]=e}function mb(i,e,t){let n=i.name,r=n.length;for(fd.lastIndex=0;;){let s=fd.exec(n),o=fd.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){d0(t,c===void 0?new pd(a,i,e):new md(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new gd(a),d0(t,h)),t=h}}}var Zs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);mb(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function f0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var gb=37297,xb=0;function yb(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var p0=new Ze;function vb(i){it._getMatrix(p0,it.workingColorSpace,i);let e=`mat3( ${p0.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case Bo:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function m0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+yb(i.getShaderSource(e),o)}else return r}function _b(i,e){let t=vb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function bb(i,e){let t;switch(e){case Mm:t="Linear";break;case Sm:t="Reinhard";break;case wm:t="Cineon";break;case Tm:t="ACESFilmic";break;case Em:t="AgX";break;case Rm:t="Neutral";break;case Am:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ru=new k;function Mb(){it.getLuminanceCoefficients(ru);let i=ru.x.toFixed(4),e=ru.y.toFixed(4),t=ru.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function wb(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Tb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ra(i){return i!==""}function g0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function x0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ab=/^[ \t]*#include +<([\w\d./]+)>/gm;function xd(i){return i.replace(Ab,Rb)}var Eb=new Map;function Rb(i,e){let t=Je[e];if(t===void 0){let n=Eb.get(e);if(n!==void 0)t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return xd(t)}var Cb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function y0(i){return i.replace(Cb,Ib)}function Ib(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function v0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Pb(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Bh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===tm?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ui&&(e="SHADOWMAP_TYPE_VSM"),e}function Lb(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Yr:case $r:e="ENVMAP_TYPE_CUBE";break;case _a:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Db(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===$r&&(e="ENVMAP_MODE_REFRACTION"),e}function Nb(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case vc:e="ENVMAP_BLENDING_MULTIPLY";break;case _m:e="ENVMAP_BLENDING_MIX";break;case bm:e="ENVMAP_BLENDING_ADD";break}return e}function kb(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ub(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Pb(t),c=Lb(t),u=Db(t),h=Nb(t),f=kb(t),p=Sb(t),g=wb(s),x=r.createProgram(),m,d,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ra).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ra).join(`
`),d.length>0&&(d+=`
`)):(m=[v0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),d=[v0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?Je.tonemapping_pars_fragment:"",t.toneMapping!==Ui?bb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,_b("linearToOutputTexel",t.outputColorSpace),Mb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ra).join(`
`)),o=xd(o),o=g0(o,t),o=x0(o,t),a=xd(a),a=g0(a,t),a=x0(a,t),o=y0(o),a=y0(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===ed?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ed?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=v+m+o,_=v+d+a,E=f0(r,r.VERTEX_SHADER,y),w=f0(r,r.FRAGMENT_SHADER,_);r.attachShader(x,E),r.attachShader(x,w),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function T(I){if(i.debug.checkShaderErrors){let D=r.getProgramInfoLog(x).trim(),L=r.getShaderInfoLog(E).trim(),F=r.getShaderInfoLog(w).trim(),H=!0,V=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,E,w);else{let Y=m0(r,E,"vertex"),B=m0(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+D+`
`+Y+`
`+B)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(L===""||F==="")&&(V=!1);V&&(I.diagnostics={runnable:H,programLog:D,vertexShader:{log:L,prefix:m},fragmentShader:{log:F,prefix:d}})}r.deleteShader(E),r.deleteShader(w),A=new Zs(r,x),M=Tb(r,x)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(x,gb)),b},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xb++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=w,this}var Fb=0,yd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vd(e),t.set(e,n)),n}},vd=class{constructor(e){this.id=Fb++,this.code=e,this.usedTimes=0}};function Ob(i,e,t,n,r,s,o){let a=new Ho,l=new yd,c=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,b,I,D,L){let F=D.fog,H=L.geometry,V=M.isMeshStandardMaterial?D.environment:null,Y=(M.isMeshStandardMaterial?t:e).get(M.envMap||V),B=Y&&Y.mapping===_a?Y.image.height:null,$=g[M.type];M.precision!==null&&(p=r.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let ie=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,W=ie!==void 0?ie.length:0,ae=0;H.morphAttributes.position!==void 0&&(ae=1),H.morphAttributes.normal!==void 0&&(ae=2),H.morphAttributes.color!==void 0&&(ae=3);let ce,J,ne,xe;if($){let ot=di[$];ce=ot.vertexShader,J=ot.fragmentShader}else ce=M.vertexShader,J=M.fragmentShader,l.update(M),ne=l.getVertexShaderID(M),xe=l.getFragmentShaderID(M);let me=i.getRenderTarget(),Te=i.state.buffers.depth.getReversed(),Ie=L.isInstancedMesh===!0,ve=L.isBatchedMesh===!0,De=!!M.map,Ue=!!M.matcap,N=!!Y,R=!!M.aoMap,le=!!M.lightMap,Q=!!M.bumpMap,U=!!M.normalMap,O=!!M.displacementMap,ee=!!M.emissiveMap,K=!!M.metalnessMap,C=!!M.roughnessMap,S=M.anisotropy>0,G=M.clearcoat>0,te=M.dispersion>0,z=M.iridescence>0,X=M.sheen>0,he=M.transmission>0,de=S&&!!M.anisotropyMap,pe=G&&!!M.clearcoatMap,Oe=G&&!!M.clearcoatNormalMap,fe=G&&!!M.clearcoatRoughnessMap,_e=z&&!!M.iridescenceMap,Ce=z&&!!M.iridescenceThicknessMap,Se=X&&!!M.sheenColorMap,be=X&&!!M.sheenRoughnessMap,He=!!M.specularMap,Fe=!!M.specularColorMap,et=!!M.specularIntensityMap,q=he&&!!M.transmissionMap,Me=he&&!!M.thicknessMap,oe=!!M.gradientMap,ue=!!M.alphaMap,Re=M.alphaTest>0,Ae=!!M.alphaHash,Ge=!!M.extensions,gt=Ui;M.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(gt=i.toneMapping);let It={shaderID:$,shaderType:M.type,shaderName:M.name,vertexShader:ce,fragmentShader:J,defines:M.defines,customVertexShaderID:ne,customFragmentShaderID:xe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:ve,batchingColor:ve&&L._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&L.instanceColor!==null,instancingMorph:Ie&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:me===null?i.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:Wt,alphaToCoverage:!!M.alphaToCoverage,map:De,matcap:Ue,envMap:N,envMapMode:N&&Y.mapping,envMapCubeUVHeight:B,aoMap:R,lightMap:le,bumpMap:Q,normalMap:U,displacementMap:f&&O,emissiveMap:ee,normalMapObjectSpace:U&&M.normalMapType===Dm,normalMapTangentSpace:U&&M.normalMapType===tu,metalnessMap:K,roughnessMap:C,anisotropy:S,anisotropyMap:de,clearcoat:G,clearcoatMap:pe,clearcoatNormalMap:Oe,clearcoatRoughnessMap:fe,dispersion:te,iridescence:z,iridescenceMap:_e,iridescenceThicknessMap:Ce,sheen:X,sheenColorMap:Se,sheenRoughnessMap:be,specularMap:He,specularColorMap:Fe,specularIntensityMap:et,transmission:he,transmissionMap:q,thicknessMap:Me,gradientMap:oe,opaque:M.transparent===!1&&M.blending===Ir&&M.alphaToCoverage===!1,alphaMap:ue,alphaTest:Re,alphaHash:Ae,combine:M.combine,mapUv:De&&x(M.map.channel),aoMapUv:R&&x(M.aoMap.channel),lightMapUv:le&&x(M.lightMap.channel),bumpMapUv:Q&&x(M.bumpMap.channel),normalMapUv:U&&x(M.normalMap.channel),displacementMapUv:O&&x(M.displacementMap.channel),emissiveMapUv:ee&&x(M.emissiveMap.channel),metalnessMapUv:K&&x(M.metalnessMap.channel),roughnessMapUv:C&&x(M.roughnessMap.channel),anisotropyMapUv:de&&x(M.anisotropyMap.channel),clearcoatMapUv:pe&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Oe&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:be&&x(M.sheenRoughnessMap.channel),specularMapUv:He&&x(M.specularMap.channel),specularColorMapUv:Fe&&x(M.specularColorMap.channel),specularIntensityMapUv:et&&x(M.specularIntensityMap.channel),transmissionMapUv:q&&x(M.transmissionMap.channel),thicknessMapUv:Me&&x(M.thicknessMap.channel),alphaMapUv:ue&&x(M.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(U||S),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!H.attributes.uv&&(De||ue),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Te,skinning:L.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:ae,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,decodeVideoTexture:De&&M.map.isVideoTexture===!0&&it.getTransfer(M.map.colorSpace)===ft,decodeVideoTextureEmissive:ee&&M.emissiveMap.isVideoTexture===!0&&it.getTransfer(M.emissiveMap.colorSpace)===ft,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===bt,flipSided:M.side===zt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ge&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&M.extensions.multiDraw===!0||ve)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return It.vertexUv1s=c.has(1),It.vertexUv2s=c.has(2),It.vertexUv3s=c.has(3),c.clear(),It}function d(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)b.push(I),b.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(v(b,M),y(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function v(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function y(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let b=g[M.type],I;if(b){let D=di[b];I=qm.clone(D.uniforms)}else I=M.uniforms;return I}function E(M,b){let I;for(let D=0,L=u.length;D<L;D++){let F=u[D];if(F.cacheKey===b){I=F,++I.usedTimes;break}}return I===void 0&&(I=new Ub(i,b,M,s),u.push(I)),I}function w(M){if(--M.usedTimes===0){let b=u.indexOf(M);u[b]=u[u.length-1],u.pop(),M.destroy()}}function T(M){l.remove(M)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:_,acquireProgram:E,releaseProgram:w,releaseShaderCache:T,programs:u,dispose:A}}function Bb(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function zb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function _0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function b0(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,f,p,g,x,m){let d=i[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=x,d.group=m),e++,d}function a(h,f,p,g,x,m){let d=o(h,f,p,g,x,m);p.transmission>0?n.push(d):p.transparent===!0?r.push(d):t.push(d)}function l(h,f,p,g,x,m){let d=o(h,f,p,g,x,m);p.transmission>0?n.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function c(h,f){t.length>1&&t.sort(h||zb),n.length>1&&n.sort(f||_0),r.length>1&&r.sort(f||_0)}function u(){for(let h=e,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function Vb(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new b0,i.set(n,[o])):r>=s.length?(o=new b0,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Hb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Ne};break;case"SpotLight":t={position:new k,direction:new k,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function Gb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Wb=0;function Xb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function qb(i){let e=new Hb,t=Gb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let r=new k,s=new $e,o=new $e;function a(c){let u=0,h=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,v=0,y=0,_=0,E=0,w=0,T=0;c.sort(Xb);for(let M=0,b=c.length;M<b;M++){let I=c[M],D=I.color,L=I.intensity,F=I.distance,H=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=D.r*L,h+=D.g*L,f+=D.b*L;else if(I.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(I.sh.coefficients[V],L);T++}else if(I.isDirectionalLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,B=t.get(I);B.shadowIntensity=Y.intensity,B.shadowBias=Y.bias,B.shadowNormalBias=Y.normalBias,B.shadowRadius=Y.radius,B.shadowMapSize=Y.mapSize,n.directionalShadow[p]=B,n.directionalShadowMap[p]=H,n.directionalShadowMatrix[p]=I.shadow.matrix,v++}n.directional[p]=V,p++}else if(I.isSpotLight){let V=e.get(I);V.position.setFromMatrixPosition(I.matrixWorld),V.color.copy(D).multiplyScalar(L),V.distance=F,V.coneCos=Math.cos(I.angle),V.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),V.decay=I.decay,n.spot[x]=V;let Y=I.shadow;if(I.map&&(n.spotLightMap[E]=I.map,E++,Y.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[x]=Y.matrix,I.castShadow){let B=t.get(I);B.shadowIntensity=Y.intensity,B.shadowBias=Y.bias,B.shadowNormalBias=Y.normalBias,B.shadowRadius=Y.radius,B.shadowMapSize=Y.mapSize,n.spotShadow[x]=B,n.spotShadowMap[x]=H,_++}x++}else if(I.isRectAreaLight){let V=e.get(I);V.color.copy(D).multiplyScalar(L),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=V,m++}else if(I.isPointLight){let V=e.get(I);if(V.color.copy(I.color).multiplyScalar(I.intensity),V.distance=I.distance,V.decay=I.decay,I.castShadow){let Y=I.shadow,B=t.get(I);B.shadowIntensity=Y.intensity,B.shadowBias=Y.bias,B.shadowNormalBias=Y.normalBias,B.shadowRadius=Y.radius,B.shadowMapSize=Y.mapSize,B.shadowCameraNear=Y.camera.near,B.shadowCameraFar=Y.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=I.shadow.matrix,y++}n.point[g]=V,g++}else if(I.isHemisphereLight){let V=e.get(I);V.skyColor.copy(I.color).multiplyScalar(L),V.groundColor.copy(I.groundColor).multiplyScalar(L),n.hemi[d]=V,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==p||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==d||A.numDirectionalShadows!==v||A.numPointShadows!==y||A.numSpotShadows!==_||A.numSpotMaps!==E||A.numLightProbes!==T)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,A.directionalLength=p,A.pointLength=g,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=d,A.numDirectionalShadows=v,A.numPointShadows=y,A.numSpotShadows=_,A.numSpotMaps=E,A.numLightProbes=T,n.version=Wb++)}function l(c,u){let h=0,f=0,p=0,g=0,x=0,m=u.matrixWorldInverse;for(let d=0,v=c.length;d<v;d++){let y=c[d];if(y.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),h++}else if(y.isSpotLight){let _=n.spot[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function M0(i){let e=new qb(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Yb(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new M0(i),e.set(r,[a])):s>=o.length?(a=new M0(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var $b=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zb=`uniform sampler2D shadow_pass;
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
}`;function Kb(i,e,t){let n=new Us,r=new ge,s=new ge,o=new lt,a=new ic({depthPacking:Lm}),l=new rc,c={},u=t.maxTextureSize,h={[qn]:zt,[zt]:qn,[bt]:bt},f=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:$b,fragmentShader:Zb}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Qe;g.setAttribute("position",new wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bh;let d=this.type;this.render=function(w,T,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Ni),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let L=d!==ui&&this.type===ui,F=d===ui&&this.type!==ui;for(let H=0,V=w.length;H<V;H++){let Y=w[H],B=Y.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);let $=B.getFrameExtents();if(r.multiply($),s.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/$.x),r.x=s.x*$.x,B.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/$.y),r.y=s.y*$.y,B.mapSize.y=s.y)),B.map===null||L===!0||F===!0){let W=this.type!==ui?{minFilter:Gt,magFilter:Gt}:{};B.map!==null&&B.map.dispose(),B.map=new hn(r.x,r.y,W),B.map.texture.name=Y.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let ie=B.getViewportCount();for(let W=0;W<ie;W++){let ae=B.getViewport(W);o.set(s.x*ae.x,s.y*ae.y,s.x*ae.z,s.y*ae.w),D.viewport(o),B.updateMatrices(Y,W),n=B.getFrustum(),_(T,A,B.camera,Y,this.type)}B.isPointLightShadow!==!0&&this.type===ui&&v(B,A),B.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(M,b,I)};function v(w,T){let A=e.update(x);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new hn(r.x,r.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(T,null,A,f,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(T,null,A,p,x,null)}function y(w,T,A,M){let b=null,I=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)b=I;else if(b=A.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let D=b.uuid,L=T.uuid,F=c[D];F===void 0&&(F={},c[D]=F);let H=F[L];H===void 0&&(H=b.clone(),F[L]=H,T.addEventListener("dispose",E)),b=H}if(b.visible=T.visible,b.wireframe=T.wireframe,M===ui?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:h[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=i.properties.get(b);D.light=A}return b}function _(w,T,A,M,b){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===ui)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let L=e.update(w),F=w.material;if(Array.isArray(F)){let H=L.groups;for(let V=0,Y=H.length;V<Y;V++){let B=H[V],$=F[B.materialIndex];if($&&$.visible){let ie=y(w,$,M,b);w.onBeforeShadow(i,w,T,A,L,ie,B),i.renderBufferDirect(A,null,L,ie,w,B),w.onAfterShadow(i,w,T,A,L,ie,B)}}}else if(F.visible){let H=y(w,F,M,b);w.onBeforeShadow(i,w,T,A,L,H,null),i.renderBufferDirect(A,null,L,H,w,null),w.onAfterShadow(i,w,T,A,L,H,null)}}let D=w.children;for(let L=0,F=D.length;L<F;L++)_(D[L],T,A,M,b)}function E(w){w.target.removeEventListener("dispose",E);for(let A in c){let M=c[A],b=w.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var jb={[dc]:fc,[pc]:xc,[mc]:yc,[Pr]:gc,[fc]:dc,[xc]:pc,[yc]:mc,[gc]:Pr};function Jb(i,e){function t(){let q=!1,Me=new lt,oe=null,ue=new lt(0,0,0,0);return{setMask:function(Re){oe!==Re&&!q&&(i.colorMask(Re,Re,Re,Re),oe=Re)},setLocked:function(Re){q=Re},setClear:function(Re,Ae,Ge,gt,It){It===!0&&(Re*=gt,Ae*=gt,Ge*=gt),Me.set(Re,Ae,Ge,gt),ue.equals(Me)===!1&&(i.clearColor(Re,Ae,Ge,gt),ue.copy(Me))},reset:function(){q=!1,oe=null,ue.set(-1,0,0,0)}}}function n(){let q=!1,Me=!1,oe=null,ue=null,Re=null;return{setReversed:function(Ae){if(Me!==Ae){let Ge=e.get("EXT_clip_control");Ae?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),Me=Ae;let gt=Re;Re=null,this.setClear(gt)}},getReversed:function(){return Me},setTest:function(Ae){Ae?me(i.DEPTH_TEST):Te(i.DEPTH_TEST)},setMask:function(Ae){oe!==Ae&&!q&&(i.depthMask(Ae),oe=Ae)},setFunc:function(Ae){if(Me&&(Ae=jb[Ae]),ue!==Ae){switch(Ae){case dc:i.depthFunc(i.NEVER);break;case fc:i.depthFunc(i.ALWAYS);break;case pc:i.depthFunc(i.LESS);break;case Pr:i.depthFunc(i.LEQUAL);break;case mc:i.depthFunc(i.EQUAL);break;case gc:i.depthFunc(i.GEQUAL);break;case xc:i.depthFunc(i.GREATER);break;case yc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=Ae}},setLocked:function(Ae){q=Ae},setClear:function(Ae){Re!==Ae&&(Me&&(Ae=1-Ae),i.clearDepth(Ae),Re=Ae)},reset:function(){q=!1,oe=null,ue=null,Re=null,Me=!1}}}function r(){let q=!1,Me=null,oe=null,ue=null,Re=null,Ae=null,Ge=null,gt=null,It=null;return{setTest:function(ot){q||(ot?me(i.STENCIL_TEST):Te(i.STENCIL_TEST))},setMask:function(ot){Me!==ot&&!q&&(i.stencilMask(ot),Me=ot)},setFunc:function(ot,an,An){(oe!==ot||ue!==an||Re!==An)&&(i.stencilFunc(ot,an,An),oe=ot,ue=an,Re=An)},setOp:function(ot,an,An){(Ae!==ot||Ge!==an||gt!==An)&&(i.stencilOp(ot,an,An),Ae=ot,Ge=an,gt=An)},setLocked:function(ot){q=ot},setClear:function(ot){It!==ot&&(i.clearStencil(ot),It=ot)},reset:function(){q=!1,Me=null,oe=null,ue=null,Re=null,Ae=null,Ge=null,gt=null,It=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,v=null,y=null,_=null,E=null,w=null,T=new Ne(0,0,0),A=0,M=!1,b=null,I=null,D=null,L=null,F=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Y=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(B)[1]),V=Y>=1):B.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),V=Y>=2);let $=null,ie={},W=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),ce=new lt().fromArray(W),J=new lt().fromArray(ae);function ne(q,Me,oe,ue){let Re=new Uint8Array(4),Ae=i.createTexture();i.bindTexture(q,Ae),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<oe;Ge++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(Me,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,Re):i.texImage2D(Me+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Re);return Ae}let xe={};xe[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),xe[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xe[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),me(i.DEPTH_TEST),o.setFunc(Pr),Q(!1),U(Oh),me(i.CULL_FACE),R(Ni);function me(q){u[q]!==!0&&(i.enable(q),u[q]=!0)}function Te(q){u[q]!==!1&&(i.disable(q),u[q]=!1)}function Ie(q,Me){return h[q]!==Me?(i.bindFramebuffer(q,Me),h[q]=Me,q===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Me),q===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Me),!0):!1}function ve(q,Me){let oe=p,ue=!1;if(q){oe=f.get(Me),oe===void 0&&(oe=[],f.set(Me,oe));let Re=q.textures;if(oe.length!==Re.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let Ae=0,Ge=Re.length;Ae<Ge;Ae++)oe[Ae]=i.COLOR_ATTACHMENT0+Ae;oe.length=Re.length,ue=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,ue=!0);ue&&i.drawBuffers(oe)}function De(q){return g!==q?(i.useProgram(q),g=q,!0):!1}let Ue={[Qi]:i.FUNC_ADD,[im]:i.FUNC_SUBTRACT,[rm]:i.FUNC_REVERSE_SUBTRACT};Ue[sm]=i.MIN,Ue[om]=i.MAX;let N={[am]:i.ZERO,[lm]:i.ONE,[cm]:i.SRC_COLOR,[Hl]:i.SRC_ALPHA,[mm]:i.SRC_ALPHA_SATURATE,[fm]:i.DST_COLOR,[hm]:i.DST_ALPHA,[um]:i.ONE_MINUS_SRC_COLOR,[Gl]:i.ONE_MINUS_SRC_ALPHA,[pm]:i.ONE_MINUS_DST_COLOR,[dm]:i.ONE_MINUS_DST_ALPHA,[gm]:i.CONSTANT_COLOR,[xm]:i.ONE_MINUS_CONSTANT_COLOR,[ym]:i.CONSTANT_ALPHA,[vm]:i.ONE_MINUS_CONSTANT_ALPHA};function R(q,Me,oe,ue,Re,Ae,Ge,gt,It,ot){if(q===Ni){x===!0&&(Te(i.BLEND),x=!1);return}if(x===!1&&(me(i.BLEND),x=!0),q!==nm){if(q!==m||ot!==M){if((d!==Qi||_!==Qi)&&(i.blendEquation(i.FUNC_ADD),d=Qi,_=Qi),ot)switch(q){case Ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ki:i.blendFunc(i.ONE,i.ONE);break;case zh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ki:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case zh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}v=null,y=null,E=null,w=null,T.set(0,0,0),A=0,m=q,M=ot}return}Re=Re||Me,Ae=Ae||oe,Ge=Ge||ue,(Me!==d||Re!==_)&&(i.blendEquationSeparate(Ue[Me],Ue[Re]),d=Me,_=Re),(oe!==v||ue!==y||Ae!==E||Ge!==w)&&(i.blendFuncSeparate(N[oe],N[ue],N[Ae],N[Ge]),v=oe,y=ue,E=Ae,w=Ge),(gt.equals(T)===!1||It!==A)&&(i.blendColor(gt.r,gt.g,gt.b,It),T.copy(gt),A=It),m=q,M=!1}function le(q,Me){q.side===bt?Te(i.CULL_FACE):me(i.CULL_FACE);let oe=q.side===zt;Me&&(oe=!oe),Q(oe),q.blending===Ir&&q.transparent===!1?R(Ni):R(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),s.setMask(q.colorWrite);let ue=q.stencilWrite;a.setTest(ue),ue&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),ee(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):Te(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(q){b!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),b=q)}function U(q){q!==Qp?(me(i.CULL_FACE),q!==I&&(q===Oh?i.cullFace(i.BACK):q===em?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Te(i.CULL_FACE),I=q}function O(q){q!==D&&(V&&i.lineWidth(q),D=q)}function ee(q,Me,oe){q?(me(i.POLYGON_OFFSET_FILL),(L!==Me||F!==oe)&&(i.polygonOffset(Me,oe),L=Me,F=oe)):Te(i.POLYGON_OFFSET_FILL)}function K(q){q?me(i.SCISSOR_TEST):Te(i.SCISSOR_TEST)}function C(q){q===void 0&&(q=i.TEXTURE0+H-1),$!==q&&(i.activeTexture(q),$=q)}function S(q,Me,oe){oe===void 0&&($===null?oe=i.TEXTURE0+H-1:oe=$);let ue=ie[oe];ue===void 0&&(ue={type:void 0,texture:void 0},ie[oe]=ue),(ue.type!==q||ue.texture!==Me)&&($!==oe&&(i.activeTexture(oe),$=oe),i.bindTexture(q,Me||xe[q]),ue.type=q,ue.texture=Me)}function G(){let q=ie[$];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function te(){try{i.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function X(){try{i.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function he(){try{i.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function de(){try{i.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function pe(){try{i.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Oe(){try{i.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function fe(){try{i.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function _e(){try{i.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ce(){try{i.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Se(q){ce.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),ce.copy(q))}function be(q){J.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),J.copy(q))}function He(q,Me){let oe=c.get(Me);oe===void 0&&(oe=new WeakMap,c.set(Me,oe));let ue=oe.get(q);ue===void 0&&(ue=i.getUniformBlockIndex(Me,q.name),oe.set(q,ue))}function Fe(q,Me){let ue=c.get(Me).get(q);l.get(Me)!==ue&&(i.uniformBlockBinding(Me,ue,q.__bindingPointIndex),l.set(Me,ue))}function et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},$=null,ie={},h={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,v=null,y=null,_=null,E=null,w=null,T=new Ne(0,0,0),A=0,M=!1,b=null,I=null,D=null,L=null,F=null,ce.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:me,disable:Te,bindFramebuffer:Ie,drawBuffers:ve,useProgram:De,setBlending:R,setMaterial:le,setFlipSided:Q,setCullFace:U,setLineWidth:O,setPolygonOffset:ee,setScissorTest:K,activeTexture:C,bindTexture:S,unbindTexture:G,compressedTexImage2D:te,compressedTexImage3D:z,texImage2D:_e,texImage3D:Ce,updateUBOMapping:He,uniformBlockBinding:Fe,texStorage2D:Oe,texStorage3D:fe,texSubImage2D:X,texSubImage3D:he,compressedTexSubImage2D:de,compressedTexSubImage3D:pe,scissor:Se,viewport:be,reset:et}}function Qb(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,u=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return p?new OffscreenCanvas(C,S):Ls("canvas")}function x(C,S,G){let te=1,z=K(C);if((z.width>G||z.height>G)&&(te=G/Math.max(z.width,z.height)),te<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let X=Math.floor(te*z.width),he=Math.floor(te*z.height);h===void 0&&(h=g(X,he));let de=S?g(X,he):h;return de.width=X,de.height=he,de.getContext("2d").drawImage(C,0,0,X,he),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+X+"x"+he+")."),de}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),C;return C}function m(C){return C.generateMipmaps}function d(C){i.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,S,G,te,z=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let X=S;if(S===i.RED&&(G===i.FLOAT&&(X=i.R32F),G===i.HALF_FLOAT&&(X=i.R16F),G===i.UNSIGNED_BYTE&&(X=i.R8)),S===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(X=i.R8UI),G===i.UNSIGNED_SHORT&&(X=i.R16UI),G===i.UNSIGNED_INT&&(X=i.R32UI),G===i.BYTE&&(X=i.R8I),G===i.SHORT&&(X=i.R16I),G===i.INT&&(X=i.R32I)),S===i.RG&&(G===i.FLOAT&&(X=i.RG32F),G===i.HALF_FLOAT&&(X=i.RG16F),G===i.UNSIGNED_BYTE&&(X=i.RG8)),S===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(X=i.RG8UI),G===i.UNSIGNED_SHORT&&(X=i.RG16UI),G===i.UNSIGNED_INT&&(X=i.RG32UI),G===i.BYTE&&(X=i.RG8I),G===i.SHORT&&(X=i.RG16I),G===i.INT&&(X=i.RG32I)),S===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(X=i.RGB8UI),G===i.UNSIGNED_SHORT&&(X=i.RGB16UI),G===i.UNSIGNED_INT&&(X=i.RGB32UI),G===i.BYTE&&(X=i.RGB8I),G===i.SHORT&&(X=i.RGB16I),G===i.INT&&(X=i.RGB32I)),S===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),G===i.UNSIGNED_INT&&(X=i.RGBA32UI),G===i.BYTE&&(X=i.RGBA8I),G===i.SHORT&&(X=i.RGBA16I),G===i.INT&&(X=i.RGBA32I)),S===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),S===i.RGBA){let he=z?Bo:it.getTransfer(te);G===i.FLOAT&&(X=i.RGBA32F),G===i.HALF_FLOAT&&(X=i.RGBA16F),G===i.UNSIGNED_BYTE&&(X=he===ft?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function _(C,S){let G;return C?S===null||S===or||S===Ws?G=i.DEPTH24_STENCIL8:S===Ln?G=i.DEPTH32F_STENCIL8:S===Gs&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===or||S===Ws?G=i.DEPTH_COMPONENT24:S===Ln?G=i.DEPTH_COMPONENT32F:S===Gs&&(G=i.DEPTH_COMPONENT16),G}function E(C,S){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Gt&&C.minFilter!==nn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function w(C){let S=C.target;S.removeEventListener("dispose",w),A(S),S.isVideoTexture&&u.delete(S)}function T(C){let S=C.target;S.removeEventListener("dispose",T),b(S)}function A(C){let S=n.get(C);if(S.__webglInit===void 0)return;let G=C.source,te=f.get(G);if(te){let z=te[S.__cacheKey];z.usedTimes--,z.usedTimes===0&&M(C),Object.keys(te).length===0&&f.delete(G)}n.remove(C)}function M(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let G=C.source,te=f.get(G);delete te[S.__cacheKey],o.memory.textures--}function b(C){let S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(S.__webglFramebuffer[te]))for(let z=0;z<S.__webglFramebuffer[te].length;z++)i.deleteFramebuffer(S.__webglFramebuffer[te][z]);else i.deleteFramebuffer(S.__webglFramebuffer[te]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[te])}else{if(Array.isArray(S.__webglFramebuffer))for(let te=0;te<S.__webglFramebuffer.length;te++)i.deleteFramebuffer(S.__webglFramebuffer[te]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let te=0;te<S.__webglColorRenderbuffer.length;te++)S.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[te]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let G=C.textures;for(let te=0,z=G.length;te<z;te++){let X=n.get(G[te]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(G[te])}n.remove(C)}let I=0;function D(){I=0}function L(){let C=I;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),I+=1,C}function F(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function H(C,S){let G=n.get(C);if(C.isVideoTexture&&O(C),C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){let te=C.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(G,C,S);return}}t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+S)}function V(C,S){let G=n.get(C);if(C.version>0&&G.__version!==C.version){J(G,C,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+S)}function Y(C,S){let G=n.get(C);if(C.version>0&&G.__version!==C.version){J(G,C,S);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+S)}function B(C,S){let G=n.get(C);if(C.version>0&&G.__version!==C.version){ne(G,C,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+S)}let $={[Pt]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[er]:i.MIRRORED_REPEAT},ie={[Gt]:i.NEAREST,[bc]:i.NEAREST_MIPMAP_NEAREST,[Zr]:i.NEAREST_MIPMAP_LINEAR,[nn]:i.LINEAR,[Hs]:i.LINEAR_MIPMAP_NEAREST,[Zn]:i.LINEAR_MIPMAP_LINEAR},W={[Nm]:i.NEVER,[zm]:i.ALWAYS,[km]:i.LESS,[Qh]:i.LEQUAL,[Um]:i.EQUAL,[Bm]:i.GEQUAL,[Fm]:i.GREATER,[Om]:i.NOTEQUAL};function ae(C,S){if(S.type===Ln&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===nn||S.magFilter===Hs||S.magFilter===Zr||S.magFilter===Zn||S.minFilter===nn||S.minFilter===Hs||S.minFilter===Zr||S.minFilter===Zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,$[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,$[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,$[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ie[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ie[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,W[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Gt||S.minFilter!==Zr&&S.minFilter!==Zn||S.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ce(C,S){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",w));let te=S.source,z=f.get(te);z===void 0&&(z={},f.set(te,z));let X=F(S);if(X!==C.__cacheKey){z[X]===void 0&&(z[X]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),z[X].usedTimes++;let he=z[C.__cacheKey];he!==void 0&&(z[C.__cacheKey].usedTimes--,he.usedTimes===0&&M(S)),C.__cacheKey=X,C.__webglTexture=z[X].texture}return G}function J(C,S,G){let te=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(te=i.TEXTURE_3D);let z=ce(C,S),X=S.source;t.bindTexture(te,C.__webglTexture,i.TEXTURE0+G);let he=n.get(X);if(X.version!==he.__version||z===!0){t.activeTexture(i.TEXTURE0+G);let de=it.getPrimaries(it.workingColorSpace),pe=S.colorSpace===Oi?null:it.getPrimaries(S.colorSpace),Oe=S.colorSpace===Oi||de===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let fe=x(S.image,!1,r.maxTextureSize);fe=ee(S,fe);let _e=s.convert(S.format,S.colorSpace),Ce=s.convert(S.type),Se=y(S.internalFormat,_e,Ce,S.colorSpace,S.isVideoTexture);ae(te,S);let be,He=S.mipmaps,Fe=S.isVideoTexture!==!0,et=he.__version===void 0||z===!0,q=X.dataReady,Me=E(S,fe);if(S.isDepthTexture)Se=_(S.format===Xs,S.type),et&&(Fe?t.texStorage2D(i.TEXTURE_2D,1,Se,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,Se,fe.width,fe.height,0,_e,Ce,null));else if(S.isDataTexture)if(He.length>0){Fe&&et&&t.texStorage2D(i.TEXTURE_2D,Me,Se,He[0].width,He[0].height);for(let oe=0,ue=He.length;oe<ue;oe++)be=He[oe],Fe?q&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,be.width,be.height,_e,Ce,be.data):t.texImage2D(i.TEXTURE_2D,oe,Se,be.width,be.height,0,_e,Ce,be.data);S.generateMipmaps=!1}else Fe?(et&&t.texStorage2D(i.TEXTURE_2D,Me,Se,fe.width,fe.height),q&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe.width,fe.height,_e,Ce,fe.data)):t.texImage2D(i.TEXTURE_2D,0,Se,fe.width,fe.height,0,_e,Ce,fe.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Fe&&et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Se,He[0].width,He[0].height,fe.depth);for(let oe=0,ue=He.length;oe<ue;oe++)if(be=He[oe],S.format!==sn)if(_e!==null)if(Fe){if(q)if(S.layerUpdates.size>0){let Re=ad(be.width,be.height,S.format,S.type);for(let Ae of S.layerUpdates){let Ge=be.data.subarray(Ae*Re/be.data.BYTES_PER_ELEMENT,(Ae+1)*Re/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,Ae,be.width,be.height,1,_e,Ge)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,be.width,be.height,fe.depth,_e,be.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,Se,be.width,be.height,fe.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?q&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,be.width,be.height,fe.depth,_e,Ce,be.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,Se,be.width,be.height,fe.depth,0,_e,Ce,be.data)}else{Fe&&et&&t.texStorage2D(i.TEXTURE_2D,Me,Se,He[0].width,He[0].height);for(let oe=0,ue=He.length;oe<ue;oe++)be=He[oe],S.format!==sn?_e!==null?Fe?q&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,be.width,be.height,_e,be.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,Se,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?q&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,be.width,be.height,_e,Ce,be.data):t.texImage2D(i.TEXTURE_2D,oe,Se,be.width,be.height,0,_e,Ce,be.data)}else if(S.isDataArrayTexture)if(Fe){if(et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Se,fe.width,fe.height,fe.depth),q)if(S.layerUpdates.size>0){let oe=ad(fe.width,fe.height,S.format,S.type);for(let ue of S.layerUpdates){let Re=fe.data.subarray(ue*oe/fe.data.BYTES_PER_ELEMENT,(ue+1)*oe/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,fe.width,fe.height,1,_e,Ce,Re)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,_e,Ce,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Se,fe.width,fe.height,fe.depth,0,_e,Ce,fe.data);else if(S.isData3DTexture)Fe?(et&&t.texStorage3D(i.TEXTURE_3D,Me,Se,fe.width,fe.height,fe.depth),q&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,_e,Ce,fe.data)):t.texImage3D(i.TEXTURE_3D,0,Se,fe.width,fe.height,fe.depth,0,_e,Ce,fe.data);else if(S.isFramebufferTexture){if(et)if(Fe)t.texStorage2D(i.TEXTURE_2D,Me,Se,fe.width,fe.height);else{let oe=fe.width,ue=fe.height;for(let Re=0;Re<Me;Re++)t.texImage2D(i.TEXTURE_2D,Re,Se,oe,ue,0,_e,Ce,null),oe>>=1,ue>>=1}}else if(He.length>0){if(Fe&&et){let oe=K(He[0]);t.texStorage2D(i.TEXTURE_2D,Me,Se,oe.width,oe.height)}for(let oe=0,ue=He.length;oe<ue;oe++)be=He[oe],Fe?q&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,_e,Ce,be):t.texImage2D(i.TEXTURE_2D,oe,Se,_e,Ce,be);S.generateMipmaps=!1}else if(Fe){if(et){let oe=K(fe);t.texStorage2D(i.TEXTURE_2D,Me,Se,oe.width,oe.height)}q&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,Ce,fe)}else t.texImage2D(i.TEXTURE_2D,0,Se,_e,Ce,fe);m(S)&&d(te),he.__version=X.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ne(C,S,G){if(S.image.length!==6)return;let te=ce(C,S),z=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+G);let X=n.get(z);if(z.version!==X.__version||te===!0){t.activeTexture(i.TEXTURE0+G);let he=it.getPrimaries(it.workingColorSpace),de=S.colorSpace===Oi?null:it.getPrimaries(S.colorSpace),pe=S.colorSpace===Oi||he===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let Oe=S.isCompressedTexture||S.image[0].isCompressedTexture,fe=S.image[0]&&S.image[0].isDataTexture,_e=[];for(let ue=0;ue<6;ue++)!Oe&&!fe?_e[ue]=x(S.image[ue],!0,r.maxCubemapSize):_e[ue]=fe?S.image[ue].image:S.image[ue],_e[ue]=ee(S,_e[ue]);let Ce=_e[0],Se=s.convert(S.format,S.colorSpace),be=s.convert(S.type),He=y(S.internalFormat,Se,be,S.colorSpace),Fe=S.isVideoTexture!==!0,et=X.__version===void 0||te===!0,q=z.dataReady,Me=E(S,Ce);ae(i.TEXTURE_CUBE_MAP,S);let oe;if(Oe){Fe&&et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,He,Ce.width,Ce.height);for(let ue=0;ue<6;ue++){oe=_e[ue].mipmaps;for(let Re=0;Re<oe.length;Re++){let Ae=oe[Re];S.format!==sn?Se!==null?Fe?q&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Re,0,0,Ae.width,Ae.height,Se,Ae.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Re,He,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Re,0,0,Ae.width,Ae.height,Se,be,Ae.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Re,He,Ae.width,Ae.height,0,Se,be,Ae.data)}}}else{if(oe=S.mipmaps,Fe&&et){oe.length>0&&Me++;let ue=K(_e[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,He,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(fe){Fe?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,_e[ue].width,_e[ue].height,Se,be,_e[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,He,_e[ue].width,_e[ue].height,0,Se,be,_e[ue].data);for(let Re=0;Re<oe.length;Re++){let Ge=oe[Re].image[ue].image;Fe?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Re+1,0,0,Ge.width,Ge.height,Se,be,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Re+1,He,Ge.width,Ge.height,0,Se,be,Ge.data)}}else{Fe?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Se,be,_e[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,He,Se,be,_e[ue]);for(let Re=0;Re<oe.length;Re++){let Ae=oe[Re];Fe?q&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Re+1,0,0,Se,be,Ae.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Re+1,He,Se,be,Ae.image[ue])}}}m(S)&&d(i.TEXTURE_CUBE_MAP),X.__version=z.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function xe(C,S,G,te,z,X){let he=s.convert(G.format,G.colorSpace),de=s.convert(G.type),pe=y(G.internalFormat,he,de,G.colorSpace),Oe=n.get(S),fe=n.get(G);if(fe.__renderTarget=S,!Oe.__hasExternalTextures){let _e=Math.max(1,S.width>>X),Ce=Math.max(1,S.height>>X);z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?t.texImage3D(z,X,pe,_e,Ce,S.depth,0,he,de,null):t.texImage2D(z,X,pe,_e,Ce,0,he,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),U(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,z,fe.__webglTexture,0,Q(S)):(z===i.TEXTURE_2D||z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,z,fe.__webglTexture,X),t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(C,S,G){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let te=S.depthTexture,z=te&&te.isDepthTexture?te.type:null,X=_(S.stencilBuffer,z),he=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=Q(S);U(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,X,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,X,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,X,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,C)}else{let te=S.textures;for(let z=0;z<te.length;z++){let X=te[z],he=s.convert(X.format,X.colorSpace),de=s.convert(X.type),pe=y(X.internalFormat,he,de,X.colorSpace),Oe=Q(S);G&&U(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,pe,S.width,S.height):U(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Oe,pe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,pe,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=n.get(S.depthTexture);te.__renderTarget=S,(!te.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),H(S.depthTexture,0);let z=te.__webglTexture,X=Q(S);if(S.depthTexture.format===Ps)U(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,z,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,z,0);else if(S.depthTexture.format===Xs)U(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,z,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,z,0);else throw new Error("Unknown depthTexture format")}function Ie(C){let S=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let te=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),te){let z=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,te.removeEventListener("dispose",z)};te.addEventListener("dispose",z),S.__depthDisposeCallback=z}S.__boundDepthTexture=te}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Te(S.__webglFramebuffer,C)}else if(G){S.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[te]),S.__webglDepthbuffer[te]===void 0)S.__webglDepthbuffer[te]=i.createRenderbuffer(),me(S.__webglDepthbuffer[te],C,!1);else{let z=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=S.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,z,i.RENDERBUFFER,X)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),me(S.__webglDepthbuffer,C,!1);else{let te=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,z),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,z)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(C,S,G){let te=n.get(C);S!==void 0&&xe(te.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Ie(C)}function De(C){let S=C.texture,G=n.get(C),te=n.get(S);C.addEventListener("dispose",T);let z=C.textures,X=C.isWebGLCubeRenderTarget===!0,he=z.length>1;if(he||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=S.version,o.memory.textures++),X){G.__webglFramebuffer=[];for(let de=0;de<6;de++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[de]=[];for(let pe=0;pe<S.mipmaps.length;pe++)G.__webglFramebuffer[de][pe]=i.createFramebuffer()}else G.__webglFramebuffer[de]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let de=0;de<S.mipmaps.length;de++)G.__webglFramebuffer[de]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(he)for(let de=0,pe=z.length;de<pe;de++){let Oe=n.get(z[de]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&U(C)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let de=0;de<z.length;de++){let pe=z[de];G.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[de]);let Oe=s.convert(pe.format,pe.colorSpace),fe=s.convert(pe.type),_e=y(pe.internalFormat,Oe,fe,pe.colorSpace,C.isXRRenderTarget===!0),Ce=Q(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,_e,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,G.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),me(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),ae(i.TEXTURE_CUBE_MAP,S);for(let de=0;de<6;de++)if(S.mipmaps&&S.mipmaps.length>0)for(let pe=0;pe<S.mipmaps.length;pe++)xe(G.__webglFramebuffer[de][pe],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,pe);else xe(G.__webglFramebuffer[de],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(S)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(he){for(let de=0,pe=z.length;de<pe;de++){let Oe=z[de],fe=n.get(Oe);t.bindTexture(i.TEXTURE_2D,fe.__webglTexture),ae(i.TEXTURE_2D,Oe),xe(G.__webglFramebuffer,C,Oe,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,0),m(Oe)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(de=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,te.__webglTexture),ae(de,S),S.mipmaps&&S.mipmaps.length>0)for(let pe=0;pe<S.mipmaps.length;pe++)xe(G.__webglFramebuffer[pe],C,S,i.COLOR_ATTACHMENT0,de,pe);else xe(G.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,de,0);m(S)&&d(de),t.unbindTexture()}C.depthBuffer&&Ie(C)}function Ue(C){let S=C.textures;for(let G=0,te=S.length;G<te;G++){let z=S[G];if(m(z)){let X=v(C),he=n.get(z).__webglTexture;t.bindTexture(X,he),d(X),t.unbindTexture()}}}let N=[],R=[];function le(C){if(C.samples>0){if(U(C)===!1){let S=C.textures,G=C.width,te=C.height,z=i.COLOR_BUFFER_BIT,X=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=n.get(C),de=S.length>1;if(de)for(let pe=0;pe<S.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let pe=0;pe<S.length;pe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(z|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(z|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,he.__webglColorRenderbuffer[pe]);let Oe=n.get(S[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Oe,0)}i.blitFramebuffer(0,0,G,te,0,0,G,te,z,i.NEAREST),l===!0&&(N.length=0,R.length=0,N.push(i.COLOR_ATTACHMENT0+pe),C.depthBuffer&&C.resolveDepthBuffer===!1&&(N.push(X),R.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,N))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let pe=0;pe<S.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,he.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,he.__webglColorRenderbuffer[pe]);let Oe=n.get(S[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,he.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,Oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Q(C){return Math.min(r.maxSamples,C.samples)}function U(C){let S=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function O(C){let S=o.render.frame;u.get(C)!==S&&(u.set(C,S),C.update())}function ee(C,S){let G=C.colorSpace,te=C.format,z=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Wt&&G!==Oi&&(it.getTransfer(G)===ft?(te!==sn||z!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function K(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=D,this.setTexture2D=H,this.setTexture2DArray=V,this.setTexture3D=Y,this.setTextureCube=B,this.rebindTextures=ve,this.setupRenderTarget=De,this.updateRenderTargetMipmap=Ue,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=U}function eM(i,e){function t(n,r=Oi){let s,o=it.getTransfer(r);if(n===hi)return i.UNSIGNED_BYTE;if(n===Sc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gh)return i.BYTE;if(n===Wh)return i.SHORT;if(n===Gs)return i.UNSIGNED_SHORT;if(n===Mc)return i.INT;if(n===or)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===Fi)return i.HALF_FLOAT;if(n===qh)return i.ALPHA;if(n===Yh)return i.RGB;if(n===sn)return i.RGBA;if(n===$h)return i.LUMINANCE;if(n===Zh)return i.LUMINANCE_ALPHA;if(n===Ps)return i.DEPTH_COMPONENT;if(n===Xs)return i.DEPTH_STENCIL;if(n===Tc)return i.RED;if(n===Ac)return i.RED_INTEGER;if(n===Kh)return i.RG;if(n===Ec)return i.RG_INTEGER;if(n===Rc)return i.RGBA_INTEGER;if(n===ba||n===Ma||n===Sa||n===wa)if(o===ft)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ba)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ba)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cc||n===Ic||n===Pc||n===Lc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Cc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ic)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dc||n===Nc||n===kc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Dc||n===Nc)return o===ft?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===kc)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Uc||n===Fc||n===Oc||n===Bc||n===zc||n===Vc||n===Hc||n===Gc||n===Wc||n===Xc||n===qc||n===Yc||n===$c||n===Zc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Uc)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fc)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oc)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bc)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zc)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vc)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hc)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gc)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wc)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xc)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qc)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yc)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$c)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zc)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ta||n===Kc||n===jc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ta)return o===ft?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===jh||n===Jc||n===Qc||n===eu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ta)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Jc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===eu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var tM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nM=`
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

}`,_d=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Lt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Dt({vertexShader:tM,fragmentShader:nM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new Rt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bd=class extends Ri{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,g=null,x=new _d,m=t.getContextAttributes(),d=null,v=null,y=[],_=[],E=new ge,w=null,T=new Et;T.viewport=new lt;let A=new Et;A.viewport=new lt;let M=[T,A],b=new hc,I=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ne=y[J];return ne===void 0&&(ne=new Ns,y[J]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(J){let ne=y[J];return ne===void 0&&(ne=new Ns,y[J]=ne),ne.getGripSpace()},this.getHand=function(J){let ne=y[J];return ne===void 0&&(ne=new Ns,y[J]=ne),ne.getHandSpace()};function L(J){let ne=_.indexOf(J.inputSource);if(ne===-1)return;let xe=y[ne];xe!==void 0&&(xe.update(J.inputSource,J.frame,c||o),xe.dispatchEvent({type:J.type,data:J.inputSource}))}function F(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",H);for(let J=0;J<y.length;J++){let ne=_[J];ne!==null&&(_[J]=null,y[J].disconnect(ne))}I=null,D=null,x.reset(),e.setRenderTarget(d),p=null,f=null,h=null,r=null,v=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(d=e.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",F),r.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(E),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,me=null,Te=null;m.depth&&(Te=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=m.stencil?Xs:Ps,me=m.stencil?Ws:or);let Ie={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:s};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(Ie),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new hn(f.textureWidth,f.textureHeight,{format:sn,type:hi,depthTexture:new Hr(f.textureWidth,f.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let xe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,xe),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new hn(p.framebufferWidth,p.framebufferHeight,{format:sn,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(J){for(let ne=0;ne<J.removed.length;ne++){let xe=J.removed[ne],me=_.indexOf(xe);me>=0&&(_[me]=null,y[me].disconnect(xe))}for(let ne=0;ne<J.added.length;ne++){let xe=J.added[ne],me=_.indexOf(xe);if(me===-1){for(let Ie=0;Ie<y.length;Ie++)if(Ie>=_.length){_.push(xe),me=Ie;break}else if(_[Ie]===null){_[Ie]=xe,me=Ie;break}if(me===-1)break}let Te=y[me];Te&&Te.connect(xe)}}let V=new k,Y=new k;function B(J,ne,xe){V.setFromMatrixPosition(ne.matrixWorld),Y.setFromMatrixPosition(xe.matrixWorld);let me=V.distanceTo(Y),Te=ne.projectionMatrix.elements,Ie=xe.projectionMatrix.elements,ve=Te[14]/(Te[10]-1),De=Te[14]/(Te[10]+1),Ue=(Te[9]+1)/Te[5],N=(Te[9]-1)/Te[5],R=(Te[8]-1)/Te[0],le=(Ie[8]+1)/Ie[0],Q=ve*R,U=ve*le,O=me/(-R+le),ee=O*-R;if(ne.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(ee),J.translateZ(O),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Te[10]===-1)J.projectionMatrix.copy(ne.projectionMatrix),J.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let K=ve+O,C=De+O,S=Q-ee,G=U+(me-ee),te=Ue*De/C*K,z=N*De/C*K;J.projectionMatrix.makePerspective(S,G,te,z,K,C),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function $(J,ne){ne===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ne.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let ne=J.near,xe=J.far;x.texture!==null&&(x.depthNear>0&&(ne=x.depthNear),x.depthFar>0&&(xe=x.depthFar)),b.near=A.near=T.near=ne,b.far=A.far=T.far=xe,(I!==b.near||D!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),I=b.near,D=b.far),T.layers.mask=J.layers.mask|2,A.layers.mask=J.layers.mask|4,b.layers.mask=T.layers.mask|A.layers.mask;let me=J.parent,Te=b.cameras;$(b,me);for(let Ie=0;Ie<Te.length;Ie++)$(Te[Ie],me);Te.length===2?B(b,T,A):b.projectionMatrix.copy(T.projectionMatrix),ie(J,b,me)};function ie(J,ne,xe){xe===null?J.matrix.copy(ne.matrixWorld):(J.matrix.copy(xe.matrixWorld),J.matrix.invert(),J.matrix.multiply(ne.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ne.projectionMatrix),J.projectionMatrixInverse.copy(ne.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Nr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let W=null;function ae(J,ne){if(u=ne.getViewerPose(c||o),g=ne,u!==null){let xe=u.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let me=!1;xe.length!==b.cameras.length&&(b.cameras.length=0,me=!0);for(let ve=0;ve<xe.length;ve++){let De=xe[ve],Ue=null;if(p!==null)Ue=p.getViewport(De);else{let R=h.getViewSubImage(f,De);Ue=R.viewport,ve===0&&(e.setRenderTargetTextures(v,R.colorTexture,R.depthStencilTexture),e.setRenderTarget(v))}let N=M[ve];N===void 0&&(N=new Et,N.layers.enable(ve),N.viewport=new lt,M[ve]=N),N.matrix.fromArray(De.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(De.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),ve===0&&(b.matrix.copy(N.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),me===!0&&b.cameras.push(N)}let Te=r.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&h){let ve=h.getDepthInformation(xe[0]);ve&&ve.isValid&&ve.texture&&x.init(e,ve,r.renderState)}}for(let xe=0;xe<y.length;xe++){let me=_[xe],Te=y[xe];me!==null&&Te!==void 0&&Te.update(me,ne,c||o)}W&&W(J,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}let ce=new S0;ce.setAnimationLoop(ae),this.setAnimationLoop=function(J){W=J},this.dispose=function(){}}},Jr=new fn,iM=new $e;function rM(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,id(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,v,y,_){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),h(m,d)):d.isMeshPhongMaterial?(s(m,d),u(m,d)):d.isMeshStandardMaterial?(s(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,_)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),x(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,v,y):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===zt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===zt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let v=e.get(d),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,Jr.copy(_),Jr.x*=-1,Jr.y*=-1,Jr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Jr.y*=-1,Jr.z*=-1),m.envMapRotation.value.setFromMatrix4(iM.makeRotationFromEuler(Jr)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,v,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*v,m.scale.value=y*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,v){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===zt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let v=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function sM(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function c(v,y){let _=r[v.id];_===void 0&&(g(v),_=u(v),r[v.id]=_,v.addEventListener("dispose",m));let E=y.program;n.updateUBOMapping(v,E);let w=e.render.frame;s[v.id]!==w&&(f(v),s[v.id]=w)}function u(v){let y=h();v.__bindingPointIndex=y;let _=i.createBuffer(),E=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,E,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=r[v.id],_=v.uniforms,E=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,T=_.length;w<T;w++){let A=Array.isArray(_[w])?_[w]:[_[w]];for(let M=0,b=A.length;M<b;M++){let I=A[M];if(p(I,w,M,E)===!0){let D=I.__offset,L=Array.isArray(I.value)?I.value:[I.value],F=0;for(let H=0;H<L.length;H++){let V=L[H],Y=x(V);typeof V=="number"||typeof V=="boolean"?(I.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,D+F,I.__data)):V.isMatrix3?(I.__data[0]=V.elements[0],I.__data[1]=V.elements[1],I.__data[2]=V.elements[2],I.__data[3]=0,I.__data[4]=V.elements[3],I.__data[5]=V.elements[4],I.__data[6]=V.elements[5],I.__data[7]=0,I.__data[8]=V.elements[6],I.__data[9]=V.elements[7],I.__data[10]=V.elements[8],I.__data[11]=0):(V.toArray(I.__data,F),F+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(v,y,_,E){let w=v.value,T=y+"_"+_;if(E[T]===void 0)return typeof w=="number"||typeof w=="boolean"?E[T]=w:E[T]=w.clone(),!0;{let A=E[T];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return E[T]=w,!0}else if(A.equals(w)===!1)return A.copy(w),!0}return!1}function g(v){let y=v.uniforms,_=0,E=16;for(let T=0,A=y.length;T<A;T++){let M=Array.isArray(y[T])?y[T]:[y[T]];for(let b=0,I=M.length;b<I;b++){let D=M[b],L=Array.isArray(D.value)?D.value:[D.value];for(let F=0,H=L.length;F<H;F++){let V=L[F],Y=x(V),B=_%E,$=B%Y.boundary,ie=B+$;_+=$,ie!==0&&E-ie<Y.storage&&(_+=E-ie),D.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=_,_+=Y.storage}}}let w=_%E;return w>0&&(_+=E-w),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function d(){for(let v in r)i.deleteBuffer(r[v]);o=[],r={},s={}}return{bind:l,update:c,dispose:d}}var js=class{constructor(e={}){let{canvas:t=Vm(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,E=!1;this._outputColorSpace=tt;let w=0,T=0,A=null,M=-1,b=null,I=new lt,D=new lt,L=null,F=new Ne(0),H=0,V=t.width,Y=t.height,B=1,$=null,ie=null,W=new lt(0,0,V,Y),ae=new lt(0,0,V,Y),ce=!1,J=new Us,ne=!1,xe=!1,me=new $e,Te=new $e,Ie=new k,ve=new lt,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ue=!1;function N(){return A===null?B:1}let R=n;function le(P,Z){return t.getContext(P,Z)}try{let P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"175"}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),R===null){let Z="webgl2";if(R=le(Z,P),R===null)throw le(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Q,U,O,ee,K,C,S,G,te,z,X,he,de,pe,Oe,fe,_e,Ce,Se,be,He,Fe,et,q;function Me(){Q=new S_(R),Q.init(),Fe=new eM(R,Q),U=new g_(R,Q,e,Fe),O=new Jb(R,Q),U.reverseDepthBuffer&&f&&O.buffers.depth.setReversed(!0),ee=new A_(R),K=new Bb,C=new Qb(R,Q,O,K,U,Fe,ee),S=new y_(_),G=new M_(_),te=new L1(R),et=new p_(R,te),z=new w_(R,te,ee,et),X=new R_(R,z,te,ee),Se=new E_(R,U,C),fe=new x_(K),he=new Ob(_,S,G,Q,U,et,fe),de=new rM(_,K),pe=new Vb,Oe=new Yb(Q),Ce=new f_(_,S,G,O,X,p,l),_e=new Kb(_,X,U),q=new sM(R,ee,U,O),be=new m_(R,Q,ee),He=new T_(R,Q,ee),ee.programs=he.programs,_.capabilities=U,_.extensions=Q,_.properties=K,_.renderLists=pe,_.shadowMap=_e,_.state=O,_.info=ee}Me();let oe=new bd(_,R);this.xr=oe,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let P=Q.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Q.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(P){P!==void 0&&(B=P,this.setSize(V,Y,!1))},this.getSize=function(P){return P.set(V,Y)},this.setSize=function(P,Z,re=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=P,Y=Z,t.width=Math.floor(P*B),t.height=Math.floor(Z*B),re===!0&&(t.style.width=P+"px",t.style.height=Z+"px"),this.setViewport(0,0,P,Z)},this.getDrawingBufferSize=function(P){return P.set(V*B,Y*B).floor()},this.setDrawingBufferSize=function(P,Z,re){V=P,Y=Z,B=re,t.width=Math.floor(P*re),t.height=Math.floor(Z*re),this.setViewport(0,0,P,Z)},this.getCurrentViewport=function(P){return P.copy(I)},this.getViewport=function(P){return P.copy(W)},this.setViewport=function(P,Z,re,se){P.isVector4?W.set(P.x,P.y,P.z,P.w):W.set(P,Z,re,se),O.viewport(I.copy(W).multiplyScalar(B).round())},this.getScissor=function(P){return P.copy(ae)},this.setScissor=function(P,Z,re,se){P.isVector4?ae.set(P.x,P.y,P.z,P.w):ae.set(P,Z,re,se),O.scissor(D.copy(ae).multiplyScalar(B).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(P){O.setScissorTest(ce=P)},this.setOpaqueSort=function(P){$=P},this.setTransparentSort=function(P){ie=P},this.getClearColor=function(P){return P.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(P=!0,Z=!0,re=!0){let se=0;if(P){let j=!1;if(A!==null){let ye=A.texture.format;j=ye===Rc||ye===Ec||ye===Ac}if(j){let ye=A.texture.type,Ee=ye===hi||ye===or||ye===Gs||ye===Ws||ye===Sc||ye===wc,Pe=Ce.getClearColor(),Le=Ce.getClearAlpha(),qe=Pe.r,We=Pe.g,Be=Pe.b;Ee?(g[0]=qe,g[1]=We,g[2]=Be,g[3]=Le,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=qe,x[1]=We,x[2]=Be,x[3]=Le,R.clearBufferiv(R.COLOR,0,x))}else se|=R.COLOR_BUFFER_BIT}Z&&(se|=R.DEPTH_BUFFER_BIT),re&&(se|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Ce.dispose(),pe.dispose(),Oe.dispose(),K.dispose(),S.dispose(),G.dispose(),X.dispose(),et.dispose(),q.dispose(),he.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",qa),oe.removeEventListener("sessionend",Ya),Qn.stop()};function ue(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let P=ee.autoReset,Z=_e.enabled,re=_e.autoUpdate,se=_e.needsUpdate,j=_e.type;Me(),ee.autoReset=P,_e.enabled=Z,_e.autoUpdate=re,_e.needsUpdate=se,_e.type=j}function Ae(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Ge(P){let Z=P.target;Z.removeEventListener("dispose",Ge),gt(Z)}function gt(P){It(P),K.remove(P)}function It(P){let Z=K.get(P).programs;Z!==void 0&&(Z.forEach(function(re){he.releaseProgram(re)}),P.isShaderMaterial&&he.releaseShaderCache(P))}this.renderBufferDirect=function(P,Z,re,se,j,ye){Z===null&&(Z=De);let Ee=j.isMesh&&j.matrixWorld.determinant()<0,Pe=Hg(P,Z,re,se,j);O.setMaterial(se,Ee);let Le=re.index,qe=1;if(se.wireframe===!0){if(Le=z.getWireframeAttribute(re),Le===void 0)return;qe=2}let We=re.drawRange,Be=re.attributes.position,st=We.start*qe,ut=(We.start+We.count)*qe;ye!==null&&(st=Math.max(st,ye.start*qe),ut=Math.min(ut,(ye.start+ye.count)*qe)),Le!==null?(st=Math.max(st,0),ut=Math.min(ut,Le.count)):Be!=null&&(st=Math.max(st,0),ut=Math.min(ut,Be.count));let Tt=ut-st;if(Tt<0||Tt===1/0)return;et.setup(j,se,Pe,re,Le);let Mt,at=be;if(Le!==null&&(Mt=te.get(Le),at=He,at.setIndex(Mt)),j.isMesh)se.wireframe===!0?(O.setLineWidth(se.wireframeLinewidth*N()),at.setMode(R.LINES)):at.setMode(R.TRIANGLES);else if(j.isLine){let ze=se.linewidth;ze===void 0&&(ze=1),O.setLineWidth(ze*N()),j.isLineSegments?at.setMode(R.LINES):j.isLineLoop?at.setMode(R.LINE_LOOP):at.setMode(R.LINE_STRIP)}else j.isPoints?at.setMode(R.POINTS):j.isSprite&&at.setMode(R.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Ea("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),at.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))at.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let ze=j._multiDrawStarts,Vt=j._multiDrawCounts,ht=j._multiDrawCount,Bn=Le?te.get(Le).bytesPerElement:1,cs=K.get(se).currentProgram.getUniforms();for(let vn=0;vn<ht;vn++)cs.setValue(R,"_gl_DrawID",vn),at.render(ze[vn]/Bn,Vt[vn])}else if(j.isInstancedMesh)at.renderInstances(st,Tt,j.count);else if(re.isInstancedBufferGeometry){let ze=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Vt=Math.min(re.instanceCount,ze);at.renderInstances(st,Tt,Vt)}else at.render(st,Tt)};function ot(P,Z,re){P.transparent===!0&&P.side===bt&&P.forceSinglePass===!1?(P.side=zt,P.needsUpdate=!0,Za(P,Z,re),P.side=qn,P.needsUpdate=!0,Za(P,Z,re),P.side=bt):Za(P,Z,re)}this.compile=function(P,Z,re=null){re===null&&(re=P),d=Oe.get(re),d.init(Z),y.push(d),re.traverseVisible(function(j){j.isLight&&j.layers.test(Z.layers)&&(d.pushLight(j),j.castShadow&&d.pushShadow(j))}),P!==re&&P.traverseVisible(function(j){j.isLight&&j.layers.test(Z.layers)&&(d.pushLight(j),j.castShadow&&d.pushShadow(j))}),d.setupLights();let se=new Set;return P.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let ye=j.material;if(ye)if(Array.isArray(ye))for(let Ee=0;Ee<ye.length;Ee++){let Pe=ye[Ee];ot(Pe,re,j),se.add(Pe)}else ot(ye,re,j),se.add(ye)}),d=y.pop(),se},this.compileAsync=function(P,Z,re=null){let se=this.compile(P,Z,re);return new Promise(j=>{function ye(){if(se.forEach(function(Ee){K.get(Ee).currentProgram.isReady()&&se.delete(Ee)}),se.size===0){j(P);return}setTimeout(ye,10)}Q.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let an=null;function An(P){an&&an(P)}function qa(){Qn.stop()}function Ya(){Qn.start()}let Qn=new S0;Qn.setAnimationLoop(An),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(P){an=P,oe.setAnimationLoop(P),P===null?Qn.stop():Qn.start()},oe.addEventListener("sessionstart",qa),oe.addEventListener("sessionend",Ya),this.render=function(P,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(Z),Z=oe.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,Z,A),d=Oe.get(P,y.length),d.init(Z),y.push(d),Te.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),J.setFromProjectionMatrix(Te),xe=this.localClippingEnabled,ne=fe.init(this.clippingPlanes,xe),m=pe.get(P,v.length),m.init(),v.push(m),oe.enabled===!0&&oe.isPresenting===!0){let ye=_.xr.getDepthSensingMesh();ye!==null&&yn(ye,Z,-1/0,_.sortObjects)}yn(P,Z,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort($,ie),Ue=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Ue&&Ce.addToRenderList(m,P),this.info.render.frame++,ne===!0&&fe.beginShadows();let re=d.state.shadowsArray;_e.render(re,P,Z),ne===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let se=m.opaque,j=m.transmissive;if(d.setupLights(),Z.isArrayCamera){let ye=Z.cameras;if(j.length>0)for(let Ee=0,Pe=ye.length;Ee<Pe;Ee++){let Le=ye[Ee];Pf(se,j,P,Le)}Ue&&Ce.render(P);for(let Ee=0,Pe=ye.length;Ee<Pe;Ee++){let Le=ye[Ee];pr(m,P,Le,Le.viewport)}}else j.length>0&&Pf(se,j,P,Z),Ue&&Ce.render(P),pr(m,P,Z);A!==null&&T===0&&(C.updateMultisampleRenderTarget(A),C.updateRenderTargetMipmap(A)),P.isScene===!0&&P.onAfterRender(_,P,Z),et.resetDefaultState(),M=-1,b=null,y.pop(),y.length>0?(d=y[y.length-1],ne===!0&&fe.setGlobalState(_.clippingPlanes,d.state.camera)):d=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function yn(P,Z,re,se){if(P.visible===!1)return;if(P.layers.test(Z.layers)){if(P.isGroup)re=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(Z);else if(P.isLight)d.pushLight(P),P.castShadow&&d.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||J.intersectsSprite(P)){se&&ve.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Te);let Ee=X.update(P),Pe=P.material;Pe.visible&&m.push(P,Ee,Pe,re,ve.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||J.intersectsObject(P))){let Ee=X.update(P),Pe=P.material;if(se&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ve.copy(P.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),ve.copy(Ee.boundingSphere.center)),ve.applyMatrix4(P.matrixWorld).applyMatrix4(Te)),Array.isArray(Pe)){let Le=Ee.groups;for(let qe=0,We=Le.length;qe<We;qe++){let Be=Le[qe],st=Pe[Be.materialIndex];st&&st.visible&&m.push(P,Ee,st,re,ve.z,Be)}}else Pe.visible&&m.push(P,Ee,Pe,re,ve.z,null)}}let ye=P.children;for(let Ee=0,Pe=ye.length;Ee<Pe;Ee++)yn(ye[Ee],Z,re,se)}function pr(P,Z,re,se){let j=P.opaque,ye=P.transmissive,Ee=P.transparent;d.setupLightsView(re),ne===!0&&fe.setGlobalState(_.clippingPlanes,re),se&&O.viewport(I.copy(se)),j.length>0&&$a(j,Z,re),ye.length>0&&$a(ye,Z,re),Ee.length>0&&$a(Ee,Z,re),O.buffers.depth.setTest(!0),O.buffers.depth.setMask(!0),O.buffers.color.setMask(!0),O.setPolygonOffset(!1)}function Pf(P,Z,re,se){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[se.id]===void 0&&(d.state.transmissionRenderTarget[se.id]=new hn(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?Fi:hi,minFilter:Zn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let ye=d.state.transmissionRenderTarget[se.id],Ee=se.viewport||I;ye.setSize(Ee.z*_.transmissionResolutionScale,Ee.w*_.transmissionResolutionScale);let Pe=_.getRenderTarget();_.setRenderTarget(ye),_.getClearColor(F),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),Ue&&Ce.render(re);let Le=_.toneMapping;_.toneMapping=Ui;let qe=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),d.setupLightsView(se),ne===!0&&fe.setGlobalState(_.clippingPlanes,se),$a(P,re,se),C.updateMultisampleRenderTarget(ye),C.updateRenderTargetMipmap(ye),Q.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let Be=0,st=Z.length;Be<st;Be++){let ut=Z[Be],Tt=ut.object,Mt=ut.geometry,at=ut.material,ze=ut.group;if(at.side===bt&&Tt.layers.test(se.layers)){let Vt=at.side;at.side=zt,at.needsUpdate=!0,Lf(Tt,re,se,Mt,at,ze),at.side=Vt,at.needsUpdate=!0,We=!0}}We===!0&&(C.updateMultisampleRenderTarget(ye),C.updateRenderTargetMipmap(ye))}_.setRenderTarget(Pe),_.setClearColor(F,H),qe!==void 0&&(se.viewport=qe),_.toneMapping=Le}function $a(P,Z,re){let se=Z.isScene===!0?Z.overrideMaterial:null;for(let j=0,ye=P.length;j<ye;j++){let Ee=P[j],Pe=Ee.object,Le=Ee.geometry,qe=Ee.group,We=Ee.material;We.allowOverride===!0&&se!==null&&(We=se),Pe.layers.test(re.layers)&&Lf(Pe,Z,re,Le,We,qe)}}function Lf(P,Z,re,se,j,ye){P.onBeforeRender(_,Z,re,se,j,ye),P.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),j.onBeforeRender(_,Z,re,se,P,ye),j.transparent===!0&&j.side===bt&&j.forceSinglePass===!1?(j.side=zt,j.needsUpdate=!0,_.renderBufferDirect(re,Z,se,j,P,ye),j.side=qn,j.needsUpdate=!0,_.renderBufferDirect(re,Z,se,j,P,ye),j.side=bt):_.renderBufferDirect(re,Z,se,j,P,ye),P.onAfterRender(_,Z,re,se,j,ye)}function Za(P,Z,re){Z.isScene!==!0&&(Z=De);let se=K.get(P),j=d.state.lights,ye=d.state.shadowsArray,Ee=j.state.version,Pe=he.getParameters(P,j.state,ye,Z,re),Le=he.getProgramCacheKey(Pe),qe=se.programs;se.environment=P.isMeshStandardMaterial?Z.environment:null,se.fog=Z.fog,se.envMap=(P.isMeshStandardMaterial?G:S).get(P.envMap||se.environment),se.envMapRotation=se.environment!==null&&P.envMap===null?Z.environmentRotation:P.envMapRotation,qe===void 0&&(P.addEventListener("dispose",Ge),qe=new Map,se.programs=qe);let We=qe.get(Le);if(We!==void 0){if(se.currentProgram===We&&se.lightsStateVersion===Ee)return Nf(P,Pe),We}else Pe.uniforms=he.getUniforms(P),P.onBeforeCompile(Pe,_),We=he.acquireProgram(Pe,Le),qe.set(Le,We),se.uniforms=Pe.uniforms;let Be=se.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Be.clippingPlanes=fe.uniform),Nf(P,Pe),se.needsLights=Wg(P),se.lightsStateVersion=Ee,se.needsLights&&(Be.ambientLightColor.value=j.state.ambient,Be.lightProbe.value=j.state.probe,Be.directionalLights.value=j.state.directional,Be.directionalLightShadows.value=j.state.directionalShadow,Be.spotLights.value=j.state.spot,Be.spotLightShadows.value=j.state.spotShadow,Be.rectAreaLights.value=j.state.rectArea,Be.ltc_1.value=j.state.rectAreaLTC1,Be.ltc_2.value=j.state.rectAreaLTC2,Be.pointLights.value=j.state.point,Be.pointLightShadows.value=j.state.pointShadow,Be.hemisphereLights.value=j.state.hemi,Be.directionalShadowMap.value=j.state.directionalShadowMap,Be.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Be.spotShadowMap.value=j.state.spotShadowMap,Be.spotLightMatrix.value=j.state.spotLightMatrix,Be.spotLightMap.value=j.state.spotLightMap,Be.pointShadowMap.value=j.state.pointShadowMap,Be.pointShadowMatrix.value=j.state.pointShadowMatrix),se.currentProgram=We,se.uniformsList=null,We}function Df(P){if(P.uniformsList===null){let Z=P.currentProgram.getUniforms();P.uniformsList=Zs.seqWithValue(Z.seq,P.uniforms)}return P.uniformsList}function Nf(P,Z){let re=K.get(P);re.outputColorSpace=Z.outputColorSpace,re.batching=Z.batching,re.batchingColor=Z.batchingColor,re.instancing=Z.instancing,re.instancingColor=Z.instancingColor,re.instancingMorph=Z.instancingMorph,re.skinning=Z.skinning,re.morphTargets=Z.morphTargets,re.morphNormals=Z.morphNormals,re.morphColors=Z.morphColors,re.morphTargetsCount=Z.morphTargetsCount,re.numClippingPlanes=Z.numClippingPlanes,re.numIntersection=Z.numClipIntersection,re.vertexAlphas=Z.vertexAlphas,re.vertexTangents=Z.vertexTangents,re.toneMapping=Z.toneMapping}function Hg(P,Z,re,se,j){Z.isScene!==!0&&(Z=De),C.resetTextureUnits();let ye=Z.fog,Ee=se.isMeshStandardMaterial?Z.environment:null,Pe=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Wt,Le=(se.isMeshStandardMaterial?G:S).get(se.envMap||Ee),qe=se.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,We=!!re.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),Be=!!re.morphAttributes.position,st=!!re.morphAttributes.normal,ut=!!re.morphAttributes.color,Tt=Ui;se.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Tt=_.toneMapping);let Mt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,at=Mt!==void 0?Mt.length:0,ze=K.get(se),Vt=d.state.lights;if(ne===!0&&(xe===!0||P!==b)){let Qt=P===b&&se.id===M;fe.setState(se,P,Qt)}let ht=!1;se.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==Vt.state.version||ze.outputColorSpace!==Pe||j.isBatchedMesh&&ze.batching===!1||!j.isBatchedMesh&&ze.batching===!0||j.isBatchedMesh&&ze.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&ze.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&ze.instancing===!1||!j.isInstancedMesh&&ze.instancing===!0||j.isSkinnedMesh&&ze.skinning===!1||!j.isSkinnedMesh&&ze.skinning===!0||j.isInstancedMesh&&ze.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&ze.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&ze.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&ze.instancingMorph===!1&&j.morphTexture!==null||ze.envMap!==Le||se.fog===!0&&ze.fog!==ye||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==fe.numPlanes||ze.numIntersection!==fe.numIntersection)||ze.vertexAlphas!==qe||ze.vertexTangents!==We||ze.morphTargets!==Be||ze.morphNormals!==st||ze.morphColors!==ut||ze.toneMapping!==Tt||ze.morphTargetsCount!==at)&&(ht=!0):(ht=!0,ze.__version=se.version);let Bn=ze.currentProgram;ht===!0&&(Bn=Za(se,Z,j));let cs=!1,vn=!1,ho=!1,yt=Bn.getUniforms(),En=ze.uniforms;if(O.useProgram(Bn.program)&&(cs=!0,vn=!0,ho=!0),se.id!==M&&(M=se.id,vn=!0),cs||b!==P){O.buffers.depth.getReversed()?(me.copy(P.projectionMatrix),Gm(me),Wm(me),yt.setValue(R,"projectionMatrix",me)):yt.setValue(R,"projectionMatrix",P.projectionMatrix),yt.setValue(R,"viewMatrix",P.matrixWorldInverse);let ln=yt.map.cameraPosition;ln!==void 0&&ln.setValue(R,Ie.setFromMatrixPosition(P.matrixWorld)),U.logarithmicDepthBuffer&&yt.setValue(R,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&yt.setValue(R,"isOrthographic",P.isOrthographicCamera===!0),b!==P&&(b=P,vn=!0,ho=!0)}if(j.isSkinnedMesh){yt.setOptional(R,j,"bindMatrix"),yt.setOptional(R,j,"bindMatrixInverse");let Qt=j.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),yt.setValue(R,"boneTexture",Qt.boneTexture,C))}j.isBatchedMesh&&(yt.setOptional(R,j,"batchingTexture"),yt.setValue(R,"batchingTexture",j._matricesTexture,C),yt.setOptional(R,j,"batchingIdTexture"),yt.setValue(R,"batchingIdTexture",j._indirectTexture,C),yt.setOptional(R,j,"batchingColorTexture"),j._colorsTexture!==null&&yt.setValue(R,"batchingColorTexture",j._colorsTexture,C));let Rn=re.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&Se.update(j,re,Bn),(vn||ze.receiveShadow!==j.receiveShadow)&&(ze.receiveShadow=j.receiveShadow,yt.setValue(R,"receiveShadow",j.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(En.envMap.value=Le,En.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),se.isMeshStandardMaterial&&se.envMap===null&&Z.environment!==null&&(En.envMapIntensity.value=Z.environmentIntensity),vn&&(yt.setValue(R,"toneMappingExposure",_.toneMappingExposure),ze.needsLights&&Gg(En,ho),ye&&se.fog===!0&&de.refreshFogUniforms(En,ye),de.refreshMaterialUniforms(En,se,B,Y,d.state.transmissionRenderTarget[P.id]),Zs.upload(R,Df(ze),En,C)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(Zs.upload(R,Df(ze),En,C),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&yt.setValue(R,"center",j.center),yt.setValue(R,"modelViewMatrix",j.modelViewMatrix),yt.setValue(R,"normalMatrix",j.normalMatrix),yt.setValue(R,"modelMatrix",j.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){let Qt=se.uniformsGroups;for(let ln=0,Nu=Qt.length;ln<Nu;ln++){let mr=Qt[ln];q.update(mr,Bn),q.bind(mr,Bn)}}return Bn}function Gg(P,Z){P.ambientLightColor.needsUpdate=Z,P.lightProbe.needsUpdate=Z,P.directionalLights.needsUpdate=Z,P.directionalLightShadows.needsUpdate=Z,P.pointLights.needsUpdate=Z,P.pointLightShadows.needsUpdate=Z,P.spotLights.needsUpdate=Z,P.spotLightShadows.needsUpdate=Z,P.rectAreaLights.needsUpdate=Z,P.hemisphereLights.needsUpdate=Z}function Wg(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(P,Z,re){let se=K.get(P);se.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),K.get(P.texture).__webglTexture=Z,K.get(P.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:re,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,Z){let re=K.get(P);re.__webglFramebuffer=Z,re.__useDefaultFramebuffer=Z===void 0};let Xg=R.createFramebuffer();this.setRenderTarget=function(P,Z=0,re=0){A=P,w=Z,T=re;let se=!0,j=null,ye=!1,Ee=!1;if(P){let Le=K.get(P);if(Le.__useDefaultFramebuffer!==void 0)O.bindFramebuffer(R.FRAMEBUFFER,null),se=!1;else if(Le.__webglFramebuffer===void 0)C.setupRenderTarget(P);else if(Le.__hasExternalTextures)C.rebindTextures(P,K.get(P.texture).__webglTexture,K.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Be=P.depthTexture;if(Le.__boundDepthTexture!==Be){if(Be!==null&&K.has(Be)&&(P.width!==Be.image.width||P.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(P)}}let qe=P.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Ee=!0);let We=K.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(We[Z])?j=We[Z][re]:j=We[Z],ye=!0):P.samples>0&&C.useMultisampledRTT(P)===!1?j=K.get(P).__webglMultisampledFramebuffer:Array.isArray(We)?j=We[re]:j=We,I.copy(P.viewport),D.copy(P.scissor),L=P.scissorTest}else I.copy(W).multiplyScalar(B).floor(),D.copy(ae).multiplyScalar(B).floor(),L=ce;if(re!==0&&(j=Xg),O.bindFramebuffer(R.FRAMEBUFFER,j)&&se&&O.drawBuffers(P,j),O.viewport(I),O.scissor(D),O.setScissorTest(L),ye){let Le=K.get(P.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Le.__webglTexture,re)}else if(Ee){let Le=K.get(P.texture),qe=Z;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Le.__webglTexture,re,qe)}else if(P!==null&&re!==0){let Le=K.get(P.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Le.__webglTexture,re)}M=-1},this.readRenderTargetPixels=function(P,Z,re,se,j,ye,Ee){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=K.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ee!==void 0&&(Pe=Pe[Ee]),Pe){O.bindFramebuffer(R.FRAMEBUFFER,Pe);try{let Le=P.texture,qe=Le.format,We=Le.type;if(!U.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!U.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=P.width-se&&re>=0&&re<=P.height-j&&R.readPixels(Z,re,se,j,Fe.convert(qe),Fe.convert(We),ye)}finally{let Le=A!==null?K.get(A).__webglFramebuffer:null;O.bindFramebuffer(R.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(P,Z,re,se,j,ye,Ee){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=K.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ee!==void 0&&(Pe=Pe[Ee]),Pe)if(Z>=0&&Z<=P.width-se&&re>=0&&re<=P.height-j){O.bindFramebuffer(R.FRAMEBUFFER,Pe);let Le=P.texture,qe=Le.format,We=Le.type;if(!U.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!U.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Be),R.bufferData(R.PIXEL_PACK_BUFFER,ye.byteLength,R.STREAM_READ),R.readPixels(Z,re,se,j,Fe.convert(qe),Fe.convert(We),0);let st=A!==null?K.get(A).__webglFramebuffer:null;O.bindFramebuffer(R.FRAMEBUFFER,st);let ut=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Hm(R,ut,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Be),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ye),R.deleteBuffer(Be),R.deleteSync(ut),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,Z=null,re=0){let se=Math.pow(2,-re),j=Math.floor(P.image.width*se),ye=Math.floor(P.image.height*se),Ee=Z!==null?Z.x:0,Pe=Z!==null?Z.y:0;C.setTexture2D(P,0),R.copyTexSubImage2D(R.TEXTURE_2D,re,0,0,Ee,Pe,j,ye),O.unbindTexture()};let qg=R.createFramebuffer(),Yg=R.createFramebuffer();this.copyTextureToTexture=function(P,Z,re=null,se=null,j=0,ye=null){ye===null&&(j!==0?(Ea("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=j,j=0):ye=0);let Ee,Pe,Le,qe,We,Be,st,ut,Tt,Mt=P.isCompressedTexture?P.mipmaps[ye]:P.image;if(re!==null)Ee=re.max.x-re.min.x,Pe=re.max.y-re.min.y,Le=re.isBox3?re.max.z-re.min.z:1,qe=re.min.x,We=re.min.y,Be=re.isBox3?re.min.z:0;else{let Rn=Math.pow(2,-j);Ee=Math.floor(Mt.width*Rn),Pe=Math.floor(Mt.height*Rn),P.isDataArrayTexture?Le=Mt.depth:P.isData3DTexture?Le=Math.floor(Mt.depth*Rn):Le=1,qe=0,We=0,Be=0}se!==null?(st=se.x,ut=se.y,Tt=se.z):(st=0,ut=0,Tt=0);let at=Fe.convert(Z.format),ze=Fe.convert(Z.type),Vt;Z.isData3DTexture?(C.setTexture3D(Z,0),Vt=R.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(C.setTexture2DArray(Z,0),Vt=R.TEXTURE_2D_ARRAY):(C.setTexture2D(Z,0),Vt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,Z.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,Z.unpackAlignment);let ht=R.getParameter(R.UNPACK_ROW_LENGTH),Bn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),cs=R.getParameter(R.UNPACK_SKIP_PIXELS),vn=R.getParameter(R.UNPACK_SKIP_ROWS),ho=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Mt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Mt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,qe),R.pixelStorei(R.UNPACK_SKIP_ROWS,We),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Be);let yt=P.isDataArrayTexture||P.isData3DTexture,En=Z.isDataArrayTexture||Z.isData3DTexture;if(P.isDepthTexture){let Rn=K.get(P),Qt=K.get(Z),ln=K.get(Rn.__renderTarget),Nu=K.get(Qt.__renderTarget);O.bindFramebuffer(R.READ_FRAMEBUFFER,ln.__webglFramebuffer),O.bindFramebuffer(R.DRAW_FRAMEBUFFER,Nu.__webglFramebuffer);for(let mr=0;mr<Le;mr++)yt&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,K.get(P).__webglTexture,j,Be+mr),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,K.get(Z).__webglTexture,ye,Tt+mr)),R.blitFramebuffer(qe,We,Ee,Pe,st,ut,Ee,Pe,R.DEPTH_BUFFER_BIT,R.NEAREST);O.bindFramebuffer(R.READ_FRAMEBUFFER,null),O.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(j!==0||P.isRenderTargetTexture||K.has(P)){let Rn=K.get(P),Qt=K.get(Z);O.bindFramebuffer(R.READ_FRAMEBUFFER,qg),O.bindFramebuffer(R.DRAW_FRAMEBUFFER,Yg);for(let ln=0;ln<Le;ln++)yt?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Rn.__webglTexture,j,Be+ln):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Rn.__webglTexture,j),En?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Qt.__webglTexture,ye,Tt+ln):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Qt.__webglTexture,ye),j!==0?R.blitFramebuffer(qe,We,Ee,Pe,st,ut,Ee,Pe,R.COLOR_BUFFER_BIT,R.NEAREST):En?R.copyTexSubImage3D(Vt,ye,st,ut,Tt+ln,qe,We,Ee,Pe):R.copyTexSubImage2D(Vt,ye,st,ut,qe,We,Ee,Pe);O.bindFramebuffer(R.READ_FRAMEBUFFER,null),O.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else En?P.isDataTexture||P.isData3DTexture?R.texSubImage3D(Vt,ye,st,ut,Tt,Ee,Pe,Le,at,ze,Mt.data):Z.isCompressedArrayTexture?R.compressedTexSubImage3D(Vt,ye,st,ut,Tt,Ee,Pe,Le,at,Mt.data):R.texSubImage3D(Vt,ye,st,ut,Tt,Ee,Pe,Le,at,ze,Mt):P.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,ye,st,ut,Ee,Pe,at,ze,Mt.data):P.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,ye,st,ut,Mt.width,Mt.height,at,Mt.data):R.texSubImage2D(R.TEXTURE_2D,ye,st,ut,Ee,Pe,at,ze,Mt);R.pixelStorei(R.UNPACK_ROW_LENGTH,ht),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Bn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,cs),R.pixelStorei(R.UNPACK_SKIP_ROWS,vn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ho),ye===0&&Z.generateMipmaps&&R.generateMipmap(Vt),O.unbindTexture()},this.copyTextureToTexture3D=function(P,Z,re=null,se=null,j=0){return Ea('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,Z,re,se,j)},this.initRenderTarget=function(P){K.get(P).__webglFramebuffer===void 0&&C.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?C.setTextureCube(P,0):P.isData3DTexture?C.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?C.setTexture2DArray(P,0):C.setTexture2D(P,0),O.unbindTexture()},this.resetState=function(){w=0,T=0,A=null,O.reset(),et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var oM=new wn(-1,1,1,-1,0,1),Sd=class extends Qe{constructor(){super(),this.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ke([0,2,0,0,2,0],2))}},aM=new Sd,ou=class{constructor(e){this._mesh=new Xe(aM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,oM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var wd="makers-workshop-graphics";function au(){try{return localStorage.getItem(wd)||"auto"}catch{return"auto"}}function R0(i){let e=new Uint16Array(131072);for(let s=0;s<256*128;s++){let o=s%256/256,a=Math.floor(s/256)/128,l=Math.abs(o-.75)<.126&&a>.42&&a<.68,c=Math.abs(o-.5)<.056&&a>.46&&a<.64,u=l?2.6:c?4.2:.065,h=8*Math.exp(-350*(o-.25)**2-180*(a-.46)**2),f=a<.42?.22:.095,p=[u*.81+h+f,u+h*.24+f*.59,u*1.22+h*.04+f*.33,1];for(let g=0;g<4;g++)e[4*s+g]=Go.toHalfFloat(p[g])}let t=new zr(e,256,128,sn,Fi);t.mapping=Vs,t.needsUpdate=!0;let n=new Ks(i),r=n.fromEquirectangular(t);return n.dispose(),t.dispose(),r.texture}function C0(i,e){let t=new hn(1,1,{type:Fi,depthTexture:new Hr(1,1)}),n=new ge,r=new ou(new Dt({depthTest:!1,depthWrite:!1,uniforms:{frame:{value:t.texture},depthMap:{value:t.depthTexture},pixel:{value:n},clip:{value:new ge(e.near,e.far)}},vertexShader:`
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
      }`}));return s=>{let{width:o,height:a}=i.domElement;t.setSize(o,a),n.set(1/o,1/a),i.setRenderTarget(t),i.render(s,e),i.setRenderTarget(null),r.render(i)}}var eo=[[[10,22],[38,32],[50,49],[62,32],[90,22],[64,55],[50,81],[36,55],[10,22]],[[50,9],[60,40],[88,50],[60,60],[50,91],[40,60],[12,50],[40,40],[50,9]],[[19,77],[19,41],[35,55],[50,17],[65,55],[81,41],[81,77],[19,77]],[[12,70],[34,31],[45,50],[58,19],[88,70],[12,70]]],uu={value:0},ns=["Swallow","North Star","Crown","Peaks","Oak","Lightning","Crescent","Fox","Hourglass","Sun","Sail","Kite","Heart","Fir","Rune","Lotus"];eo.push(...["50,90 50,61 20,45 12,23 40,34 50,9 60,34 88,23 80,45 50,61 50,90","61,9 17,56 44,56 34,91 83,39 55,39 61,9","68,11 39,14 18,34 16,62 35,84 60,88 82,72 56,73 38,53 44,29 68,11","10,14 43,33 57,33 90,14 79,61 50,89 21,61 10,14","19,15 81,15 19,85 81,85 19,15","50,8 62,27 84,25 74,47 91,65 64,67 50,91 36,67 9,65 26,47 16,25 38,27 50,8","47,11 47,63 13,65 26,83 73,83 88,65 60,63 47,11","50,8 84,39 50,90 16,39 50,8 50,90","50,87 11,45 18,21 37,17 50,32 63,17 82,21 89,45 50,87","50,9 23,45 36,45 13,76 44,76 50,92 56,76 87,76 64,45 77,45 50,9","23,86 23,16 79,50 23,86 79,16 79,86","50,83 18,66 10,32 36,48 50,12 64,48 90,32 82,66 50,83"].map(i=>i.split(" ").map(e=>e.split(",").map(Number))));function lM(){let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=e.createImageData(1024,1024),n=77;function r(){return n=n*16807%2147483647,n/2147483647}for(let o=0;o<t.data.length;o+=4){let a=80+r()*96;t.data.set([a,a,a,255],o)}e.putImageData(t,0,0);for(let o=0;o<22e3;o++){let a=r()*1024,l=r()*1024;e.strokeStyle=r()>.5?"#0005":"#fff6",e.lineWidth=.3+r()*.9,e.beginPath(),e.moveTo(a,l),e.lineTo(a+r()**4*160,l+(r()-.5)*(o<2e4?3:68)),e.stroke()}let s=new Mn(i);return s.wrapS=s.wrapT=Pt,s.anisotropy=4,s}var U0={value:lM()},F0={value:0};function Bi(i,e=0){return new Dt({side:bt,uniforms:{age:F0,tint:{value:new Ne(i)},sun:uu,mode:{value:e},wear:U0},vertexShader:`varying vec3 n,p;void main(){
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
}`})}var Nn=Bi(12237238),Qs=Bi(16052713),cM=Bi(4407364),hu=Bi(2631207,1),kn=Bi(12699598),lr=Bi(16119284),uM=Bi(5657684),vt=new ct;function cr(i,e,t=0,n=0,r=0){let s=new Xe(i,e);return s.position.set(t,n,r),vt.add(s),s}function hM(i,e,t){cr(new da(new rr(i.map(n=>new k(...n))),i.length*5,e,7,!1),t)}function O0(i,e,t,n,r,s){cr(new Yt(n,r,9,52),s,i,e,t)}function dM(i,e,t,n,r,s,o){cr(new pn(1,32,16),o,i,e,t).scale.set(n,r,s)}var Td=[[-2.39,1],[-1.55,.97],[3.58,.62],[4.34,.43],[5,0]],I0=[[-.32,0],[-.254,.056],[-.084,.091],[-.062,.068],[.062,.068],[.084,.091],[.254,.056],[.32,0]];function Ad(i){let e=new Qe,t=[];for(let n=2;n<i.length;n+=2)t.push(n-2,n,n-1,n-1,n,n+1);return e.setAttribute("position",new ke(i.flat(),3)),e.setIndex(t),e.computeVertexNormals(),e}var Rd=[];for(let i of[-1,1])for(let e=0;e<7;e++)Rd.push(cr(new Qe,[lr,kn,lr,uM,lr,kn,lr][e]));var P0=0;function B0(i,e=!1){let t=e?-i:i;if(t===P0)return;let n=[1,.72,1.16,1.32,.93,1,.87,1.13,1.25,1.07][i-1],r=[0,0,0,0,-.23,.5,1.19,-.54,.89,1.57][i-1],s=[0,-.08,.25,-.4,.73,.06,.4,.02,-.18,.6][i-1],o=r?Array.from({length:97},(a,l)=>{let c=l/96;return[-2.39+7.39*c,1-.34*c-.18*c*c-.48*c**10]}):e?[Td[0],[-2.02,1-.03*.37/.84],...Td.slice(1)]:Td;Rd.forEach((a,l)=>{let c=l%7,u=l<7?-1:1,h=[],f=[];for(let[p,g]of o){let x=(p+2.39)/7.39,m=r*(i===8?x*x*(4*x-3):x*x),d=g*(n+s*x*x),v=e?Dn.lerp(Math.min(.48,d),d,Dn.smoothstep(p,-2.39,-2.02)):d;for(let[y,_]of[I0[c],I0[c+1]])h.push([p,m+y*v,_*u*g]),f.push((.32-Math.abs(y))*v,0)}if(a.geometry.dispose(),r)a.geometry=Ad(h);else{let p=Ad(h);p.setAttribute("uv",new ke(f,2)),a.geometry=p.toNonIndexed(),a.geometry.computeVertexNormals(),p.dispose()}r&&a.geometry.setAttribute("uv",new ke(f,2))}),P0=t}lr.vertexShader=`varying float margin;
`+lr.vertexShader.replace("n=normalMatrix","margin=uv.x;n=normalMatrix");lr.fragmentShader=`varying float margin;
`+lr.fragmentShader.replace("vec3 N=",`
 float notch=max(0.,1.-abs(fract(p.x*1.51+sign(p.y)*.29)-.5)*13.);
 if(age>0. && margin<age*notch*(.038+.017*sin(12.*p.x)+.008*sin(p.x*620.)))discard;
 vec3 N=`);B0(1);var L0=vt.children.length;function Cd(i,e,t=0,n=0,r=!1){let s=new Ci(i.map(([a,l])=>new ge(l,a)),80),o=cr(s,e,t,0,n);r?o.rotation.x=Math.PI/2:o.rotation.z=-Math.PI/2}Cd([[-4.55,0],[-4.52,.17],[-4.27,.157],[-3.5,.177],[-2.55,.195]],hu);var z0=[];for(let i=0;i<=880;i++){let e=i/880,t=-4.4+e*1.87,n=e*Math.PI*28;for(let r=0;r<=10;r++){let s=r/10,o=.156+.038*e+.015*Math.sin(s*Math.PI)+.003*Math.sin(n*3.7);z0.push(t+s*.135,o*Math.cos(n),o*Math.sin(n))}}function V0(i,e,t){let n=new Qe,r=[];for(let s=e;s<i.length/3;s++)s%e&&r.push(s-e-1,s-1,s,s-e-1,s,s-e);n.setAttribute("position",new ke(i,3)),n.setIndex(r),n.computeVertexNormals(),cr(n,t)}V0(z0,11,hu);for(let i of[-4.395,-2.536])Cd([[-.12,0],[-.12,.213],[-.09,.23],[-.074,.228],[-.068,.211],[.064,.205],[.079,.22],[.09,.22],[.105,.196],[.105,0]],Nn,i);var Ia=vt.children.length,H0=i=>-2.37+.205*i*i,G0=i=>.096+.134*Math.exp(-i*i*3.1)+.038*Math.pow(i/1.58,12),W0=[];for(let i=-90;i<=90;i++){let e=i*1.58/90,t=G0(e),n=Math.min(1,(90-Math.abs(i))*.46);for(let r=0;r<=48;r++){let s=r*Math.PI/24,o=a=>Math.sign(a)*Math.pow(Math.abs(a),.52);W0.push(H0(e)+t*o(Math.cos(s))*n,e,(t*.62+.048)*o(Math.sin(s))*n)}}V0(W0,49,Nn);for(let i of[-1,1])for(let e of[-1,1])for(let t=0;t<14;t++){let n=(.41+t*.078)*e,r=[[0,-.028],[.041,0],[0,.028],[-.041,0],[0,-.028]].map(([s,o])=>[H0(n+o)+s,n+o,i*(G0(n+o)*.62+.048)]);hM(r,.005,cM)}var lu=vt.children.length;Cd([[-.23,0],[-.225,.21],[-.203,.255],[-.13,.308],[0,.331],[.13,.308],[.203,.255],[.225,.21],[.23,0]],Nn,-4.7,0,!0);var cu=document.createElement("canvas");cu.width=cu.height=512;var Id=new Mn(cu);Id.colorSpace=tt;for(let i of[-1,1]){O0(-4.7,0,.22*i,.219,.013,Qs);let e=cr(new sa(.209,64),new rt({map:Id}),-4.7,0,.232*i);e.rotation.y=i===1?0:Math.PI,e.rotation.z=.53*i}var ar=vt.children.slice(),ts=Bi(14854744),Ed=Bi(7480350,1),D0=[4796715,7877920,2380881,6768164,2564931,9998715,3423520,1512992,8789518,2245490],N0=[12237238,12168345,8754327,11769188,14140052,9997175,12284997,5266037,13530691,16766838],fM=[12699598,8557973,10597052,14073751,15127978,10002343,12100488,5658743,13538424,14343405],k0=ar[Ia].geometry.attributes.position.array.slice();function to(i,e,t="",n=0,r=[1,1,1,1],s=0){F0.value=n;let[o,a,l,c=1]=r,u=s===3,h=!s||u;for(;vt.children.length>ar.length;){let x=vt.children.at(-1);vt.remove(x),x.geometry.dispose()}for(let[x,m]of ar.entries())m.visible=h,m.userData.slot=x<L0?0:x<Ia?2:x<lu?1:3;if(hu.uniforms.tint.value.set(D0[(h?l:a)-1]),Nn.uniforms.tint.value.set(N0[a-1]),ts.uniforms.tint.value.set(N0[(h?c:l)-1]),Ed.uniforms.tint.value.set(D0[l-1]),h){let x=u?-1.36:0;B0(o,u);for(let b of Rd)b.scale.set(u?.81:1,u?1.36:1,1),b.position.x=u?.93:0;let m=[1,.35,-.6,1.2,.75,0,-1,.55,1.43,-.4][a-1],d=ar[Ia],v=d.geometry.attributes.position;for(let b=0;b<v.count;b++){let I=k0[b*3+1];v.setX(b,k0[b*3]+.205*I*I*(m-1))}v.needsUpdate=!0,d.geometry.computeVertexNormals(),d.geometry.computeBoundingSphere();for(let b of ar.slice(Ia,lu))b.visible=b===d||a===1,b.position.x=-x,b.scale.y=(u?.67:1)*[1,.88,1.1,.85,1.12,.78,.91,1.13,.93,1.03][a-1];let y=-4.395+(u?1:0),_=-2.665-x,E=(_-y)/(-2.395+4.395),[w,T,A,M]=ar.slice(L0,Ia);w.scale.y=E,T.scale.x=E,w.position.x=T.position.x=y+4.395*E,A.position.x=y,M.position.x=_;for(let b of ar.slice(lu))b.position.x=u?-3.7:-4.7,b.scale.y=.94+c*.06,b.material=b===ar[lu]?ts:b.material;for(let b=1;b<=l%4;b++){let I=(_+y)/2+(b-(l%4+1)/2)*.28;O0(I,0,0,.2,.018,Qs),vt.children.at(-1).rotation.y=1.57,vt.children.at(-1).userData.slot=2}if(a>1)for(let b of[-1,1])dM(-2.37+.51*m-x,b*d.scale.y*1.56,0,.15,.13,.14,ts),vt.children.at(-1).userData.slot=1}else pM(s,o,a,l);kn.uniforms.tint.value.set([fM[o-1],6583689,11971220][i]),kn.uniforms.mode.value=[0,2,3][i];let f=cu.getContext("2d");f.drawImage(U0.value.image,0,0,512,512);let p=f.createLinearGradient(0,0,300,510);p.addColorStop(0,"#09090bed"),p.addColorStop(.47,"#413c36e0"),p.addColorStop(1,"#100f0ef2"),f.fillStyle=p,f.fillRect(0,0,512,512),f.save(),f.beginPath(),f.arc(256,256,235,0,7),f.strokeStyle="#a39680",f.lineWidth=3,f.stroke();for(let x=1;x<r[3];x++)f.beginPath(),f.arc(256,256,235-x*6,0,7),f.stroke();f.translate(256,t?193:256);let g=t?3.24:4.48;f.scale(g,g),f.beginPath(),eo[e].forEach(([x,m])=>f.lineTo(x-50,m-50)),f.shadowColor="#000",f.shadowOffsetY=5,f.shadowBlur=4,f.lineJoin="round",f.strokeStyle="#e4d6bf",f.lineWidth=4,f.stroke(),f.fillStyle="#eee2cc",f.font="bold 31px Georgia,serif",f.textAlign="center",f.fillText(t,0,61,87),f.restore(),Id.needsUpdate=!0}ns.push("Delta","Lozenge","Gate");eo.push([[50,15],[86,79],[14,79],[50,15]],[[50,9],[81,50],[50,91],[19,50],[50,9]],[[18,80],[18,25],[82,25],[82,80],[18,80]]);function pM(i,e,t,n){let r=i===2,s=r?2.24:3.94;function o(p,g,x,m,d,v=0){let y=cr(p,g,x,m,v);return y.userData.slot=d,y}function a(p,g,x,m,d=1){let v=o(new Ot(g,g,x,32),m,p,0,d);return v.rotation.z=1.571,v}function l(p,g,x,m,d=0,v=0){return o(new Wr(x,1),m,p,g,d,v)}function c(p,g,x,m=0){let d=new sr(p.map(([v,y])=>new ge(v,y)));return o(new ha(d,{depth:.024,bevelThickness:.008,bevelSize:.008,bevelSegments:3}),g,0,0,x,m-.012)}let u=(r?.117:.17)+.012*(t%4);a((s-4.82)/2,u,s+4.82,hu),a(-4.79,u+.055,.27,Nn);for(let p=0;p<t+1;p++)a(-4.38+p*.29,u+.018,.056,Nn);for(let p of[-1.76,s-.18])a(p,u+.065,.21,Nn);function h(p,g,x,m=0){let d=Array.from({length:65},(v,y)=>p(y/64));for(let v of[-1,1])for(let y=0;y<x.length;y++){let _=[];for(let[E,w,T,A,M]of d)for(let[b,I]of[g[y],g[y+1]])_.push([E+(T-E)*b,w+(A-w)*b,v*M*I]);o(Ad(_),x[y],0,0,0).rotation.x=m}}function f(p,g,x,m,d){let v=1-d;return p*v**3+3*g*v*v*d+3*x*v*d*d+m*d**3}if(r){let p=.35+e%5*.08;for(let x of[-1,1])h(m=>{let d=2.08+2.81*m,v=Math.sin(Math.PI*m**.72);return[d,0,d,x*p*v,.15*(1-m**2)]},[[0,1],[.15,.73],[.8,.36],[1,0]],[Nn,kn,Qs]),e>5&&h(m=>{let d=2.08+.69*m;return[d,0,d-.24*(1-m),x*(.94-.71*m**.55),.084*Math.sin(Math.PI*m)]},[[0,0],[.45,1],[.87,.43],[1,0]],[kn,kn,Qs]);a(2.13,u+.086,.19,Nn,0);let g=.86+.13*n;c([[1.95,-.1],[1.19,-.1],[1.13,-g],[1.51,-g+.34],[1.94,-g-.06]],Ed,2),l(1.56,-.57,.18,ts,2,.02)}else{for(let p=0;p<7+n;p++){let g=a(-1.39+p*.165,u+.035,.149,Ed,2);g.rotation.z+=.07}for(let p of[-1.52,-1.39+(7+n)*.165])a(p,u+.07,.1,ts,2);if(i===1){let p=1.1+.14*((e-1)%5);for(let g of e>5?[1,-1]:[1])h(x=>{let m=Math.abs(2*x-1),d=x<.5?1.54:1.34,v=x<.5?p-.35:p-.09,y=3.61+Math.sign(x-.5)*f(0,.89,.21,d,m),_=.05+(v-.05)*m*m*(3-2*m),E=f(2.07,2.81,4.24,4.95,x),w=f(p-.35,p+.46,p+.48,p-.09,x);return[y,_*g,E,w*g,.135*Math.sin(Math.PI*x)]},[[0,0],[.08,1],[.78,.44],[.81,.47],[1,0]],[kn,kn,Nn,Qs]);a(3.61,u+.057,1.12,Nn,0);for(let g of[-1,1])l(3.61,0,.128,ts,0,g*(u+.037)).scale.z=.53}else{l(3.46,0,.7,kn).scale.x=1.53;for(let p=0;p<e+4;p++)h(g=>{let x=2.38+2.16*g,m=Math.sin(Math.PI*g);return[x,.12,x,.12+(e>5?1.17:.92)*m**.58,.1*m]},[[0,0],[.43,1],[.89,.66],[1,0]],[kn,p%2?kn:Nn,Qs],p*Math.PI*2/(e+4));l(4.59,0,.32,ts)}}}var Ca=new Map;function X0(i,e,t,n=-1){let r=JSON.stringify([t.type,t.parts,t.wear,t.m,t.initials,t.f,n]);if(Ca.has(r))return Ca.get(r);let s=n===-2;to(t.f||0,t.m??16,t.initials,t.wear||0,s?t.parts.map(y=>y||1):t.parts,t.type),vt.position.set(0,0,0),vt.scale.setScalar(1),vt.rotation.set(s?0:.18,0,n<0?-.48:n===1&&[0,3].includes(t.type)?1.28:-.28,"ZYX"),vt.updateMatrixWorld(!0);let o=new Xt;for(let y of vt.children)n>=0&&y.userData.slot!==n&&(y.visible=!1),y.visible&&o.expandByObject(y),s&&!t.parts[y.userData.slot]&&(y.visible=!1);let a=o.getCenter(new k),l=o.getSize(new k),c=s?1280:224,u=s?720:128,h=Math.max(l.x/c,l.y/u)*.59,f=new wn(-c*h,c*h,u*h,-u*h,.1,120);f.position.set(a.x,a.y,50);let p=new hn(c,u,{samples:2});p.texture.colorSpace=tt;let g=new Uint8Array(c*u*4);i.setRenderTarget(p),i.render(e,f),i.readRenderTargetPixels(p,0,0,c,u,g),i.setRenderTarget(null),p.dispose();let x=document.createElement("canvas");x.width=c,x.height=u;let m=x.getContext("2d"),d=m.createImageData(c,u);for(let y=0;y<u;y++)d.data.set(g.subarray(y*c*4,(y+1)*c*4),(u-y-1)*c*4);if(s)for(let y=0;y<d.data.length;y+=4)d.data[y]=228,d.data[y+1]=201,d.data[y+2]=148;m.putImageData(d,0,0);let v=x.toDataURL();return Ca.size>260&&Ca.clear(),Ca.set(r,v),v}var Pa=13,mM=["mara","nera","iven","iven","sella","roan","enid","steward","edric","fen","mara","merel","orren","asa","enid","roan"];function gM(i,e){return{accepted:!i.locked&&e.type===0&&!!e.id,bonus:i.finish===e.f?5:0}}var fi=[{name:"Apprentice",skill:0,marks:[16,17,18]},{name:"Journeyman",skill:3,marks:[3,5,8,10,11]},{name:"Artisan",skill:8,marks:[0,1,6,7,12,14]},{name:"Master",skill:15,marks:[2,4,9,13,15]}],Pd=i=>fi.filter(e=>i>=e.skill).length-1,xM=[["Last Crossing","Captain Mara",2,"My brother is retiring from the river guard. I\u2019d like to give him something that reminds him of the water.","He turned it over twice to find your mark. I told him whose it was."],["The Watch Bell","Warden Nera",1,"Mara sent me. Our bell keeper has stood the night watch for forty winters. I want a piece as dark as his sky.","He wants your sign sketched into the watch book. A little immortality for you both."],["First Light","Quartermaster Iven",0,"The river guard speaks well of you. Give our standard bearer something as bright as the first frost.","I have written your name in the garrison ledger. The next order is yours."],["Tide Line","Quartermaster Iven",2,"Another favor. The fleet is coming home. Can you capture the color of mist on the estuary?","The admiral asked where she might find you. Expect a letter under blue wax."],["A Quiet Sea","Admiral Sella",1,"I saw your work on the quay. I need a gift for a friend who sailed by starlight.","Your work will cross the sea tonight. I have kept an impression of your seal."],["The Winter Hall","Guildmaster Roan",0,"The admiral has nominated you for our winter exhibition. Send a piece that will catch the light of a hundred candles.","Three patrons asked for your address. One wore the royal livery."],["The Orchard","Lady Enid",2,"I saw your work at the guild. I want the soft gray of the orchard where my sister and I played.","My sister knew the place at once. She will take it to court in spring."],["Vigil","Royal Steward",1,"The king noticed your mark at supper. His household requests a piece in the colors of the midnight vigil.","His Majesty kept the case open long after the household retired."],["The King\u2019s Oath","King Edric",0,"A river captain told me where your story began. Bring me a piece bright enough for the oath hall. Let it bear your sign.","I have seen this sign in the watch book. Now it stands beside my name in the royal register."],["Salt and Silver","Harbormaster Fen",0,"The lighthouse keepers pooled their wages for a retirement gift. Could you give it the shine of their beacon?","The old keeper held it up to the lamp. For a moment there were two lights in the tower."],["The Reed Beds","Captain Mara",2,"My brother sent his thanks. Now my daughter takes the river oath. Can you echo the gray reeds of her childhood?","She asked to see both marks side by side. She wants to learn your trade one day."],["The Long Road","Envoy Merel",1,"I leave by moonrise. A dark blue finish would suit the colors of the northern court.","The border lord knew your shop by reputation. He asked for a letter of introduction."],["The Mirror Hall","Chancellor Orren",0,"We have rebuilt the hall after the floods. Give us something that reflects the silver of the windows.","The townsfolk voted to put your work at the entrance."],["Morning Ferry","Ferryman Asa",2,"They say you take orders from common folk too. My father wants a keepsake the color of the river fog.","He kept making excuses to show the passengers. Nobody minded the delay."],["The Eclipse","Lady Enid",1,"A gift for the astronomer who taught me the names of the stars. Something deep as the night between them.","She sent me a chart of the heavens with a little sketch of your seal in the margin."],["Snowfall","Guildmaster Roan",0,"The apprentices are studying reflections this winter. Show them how bright a piece can be.","One young smith stayed until closing time to sketch it. I remember you doing the same."]],yM=[0,1,2,3,5,7,10,14,20,2,0,8,12,0,10,7];function Ld(i,e,t=!1,n=0){let r=i<8?i:e>=15&&!t?8:9+(i-8-Number(t))%7,s=yM[r],o={patronId:mM[r],orderId:"letter-"+i,regionId:us};if(n<s)return{...o,locked:!0,required:s,title:"Patron introduction",client:"",finish:0,brief:"",reply:"",fee:0};let[a,l,c,u,h]=xM[r];return{...o,locked:!1,required:s,title:a,client:l,finish:c,brief:u,reply:h,fee:15+Pd(e)*10}}function q0(i,e,t){let n=Ld(i.count,i.skill,i.royal,i.shop?.shift?.rep??0);if(n.locked)throw Error("Insufficient renown");if(!i.signature)throw Error("Choose a signature first");let r=gM(n,{...t,f:i.finish});if(!r.accepted)throw Error("Ineligible piece");if(!i.shop?.items.includes(t)||!Ou(i.shop,t.id))throw Error("Piece is no longer in stock");rl(i,n.regionId,1);let s=n.fee+r.bonus+(t.value||0),o=e?2:1,a={...i.signature,...structuredClone(t),orderId:n.orderId,patronId:n.patronId,regionId:n.regionId,f:i.finish,title:n.title,client:n.client,paid:s,gain:o};return{...i,royal:i.royal||n.client==="King Edric",skill:i.skill+o,silver:i.silver+s,count:i.count+1,finish:0,archive:[a,...i.archive]}}var is=["Base","Middle","Tip"],Dd=200;function Nd({difficulty:i},e){let t=i-ja(e,1),n=t>=45?2:t>=15?1:0,r=[[2,2,2],[2,3,1],[3,2,3]][n];return{targets:r,count:r.reduce((s,o)=>s+o),sweep:[1200,1050,900][n],tolerance:[.15,.11,.08][n]}}function kd(i,e){return 1-Math.abs(1-i/e%2)}function Ud(i,e){let t=e.strikes.slice(0,i.count);if(e.replace!==void 0){if(!Number.isInteger(e.replace)||!t[e.replace]||t.length!==i.count)throw Error("Invalid correction");e.strikes.length>i.count?t[e.replace]=e.strikes[i.count]:t.splice(e.replace,1)}let n=is.map(()=>0),r=t.map(({zone:s,elapsed:o})=>{if(!Number.isInteger(s)||!is[s]||!Number.isFinite(o)||o<Dd)throw Error("Invalid strike");n[s]++;let a=Math.abs(kd(o,i.sweep)-.5);return a<=i.tolerance+1e-9?1:a<=2*i.tolerance?.5:0});return{counts:n,timing:r}}var du=(i,e,t)=>{let n=Nd(e,i.type),{counts:r,timing:s}=Ud(n,t);if(s.length!==n.count||t.strikes.length!==n.count+ +(t.replace!==void 0))throw Error("Incomplete or excess hammer input");let o=[],a=0;r.forEach((u,h)=>{let f=n.targets[h];u!==f&&o.push(is[h].toLowerCase()+(u<f?"-underworked":"-overworked")),a+=Math.min(u,f)});let l=s.reduce((u,h)=>u+h,0)/n.count;l<1&&o.push("off-beat");let c=Math.round(100*(a/n.count)**2*(.4+.6*l));return{score:c,reasons:o.length?o:["even"],disposition:c<10?"scrap":"continue",gradeCap:c>=90?3:c>=75?2:c>=50?1:0,valueFactor:.5+c/200}};function Y0(i,e,t){let n=i.challenges.hammer,r=Nd(n,i.type),s={strikes:[]},o=document.createElement("dialog");o.id="anvil",o.setAttribute("aria-labelledby","anvil-title"),o.innerHTML=`
    <small>THE ANVIL \xB7 1 OF 3</small>
    <h2 id="anvil-title"></h2>
    <p>Select a zone (1\u20133). Strike (Space) as the line crosses the bracket. Fill each zone to its target.</p>
    <div class="blank" aria-hidden="true"></div>
    <div class="zones">${is.map((T,A)=>`
      <button><b>${A+1} \xB7 ${T}</b><span></span></button>`).join("")}</div>
    <div class="beat"><i></i><strong></strong></div>
    <p role="status"></p>
    <button class="primary" autofocus>Strike</button>
    <button class="redo" hidden></button>
    <button class="accept" hidden></button>`,o.querySelector("h2").textContent=e;let a=[...o.querySelectorAll(".zones button")],l=o.querySelector("strong"),c=o.querySelector(".beat");c.querySelector("i").style.width=r.tolerance*200+"%";let u=o.querySelector("[role=status]"),h=o.querySelector(".primary"),f=o.querySelector(".redo"),p=o.querySelector(".accept"),g=0,x=performance.now(),m=0,d;function v(T){g=T,a.forEach((A,M)=>A.setAttribute("aria-pressed",String(M===g))),h.textContent="Strike \xB7 "+is[g]}a.forEach((T,A)=>T.onclick=()=>v(A));function y(){l.style.left=kd(performance.now()-x,r.sweep)*100+"%",m=requestAnimationFrame(y)}function _(){document.hidden?d=performance.now():d!==void 0&&(x+=performance.now()-d,d=void 0)}function E(){let{counts:T,timing:A}=Ud(r,s),M=A.length===r.count;if(a.forEach((H,V)=>{let Y=T[V],B=r.targets[V];H.querySelector("span").textContent=Y+"/"+B+" \xB7 "+(Y<B?"Low":Y>B?"High":"On target"),H.disabled=M}),h.hidden=c.hidden=M,p.hidden=!M,f.hidden=!0,!M){let H=A.at(-1);u.textContent=s.replace!==void 0?"One replacement strike remaining.":A.length+" / "+r.count+" strikes"+(H===void 0?"":" \xB7 "+(H===1?"On beat":H?"Near beat":"Off beat"));return}cancelAnimationFrame(m);let b=du(i,n,s),I=b.disposition==="scrap"?"Scrap":"Max "+cn[Math.min(n.ceiling,b.gradeCap??3)],D=b.reasons.map(H=>H==="off-beat"?"Off beat":H==="even"?"Even and on beat":H[0].toUpperCase()+H.slice(1).replace("-"," "));if(u.textContent=[b.score+"/100",I,...D].join(" \xB7 "),p.textContent=b.disposition==="scrap"?"Scrap \xB7 materials lost":"Commit & continue to Quench",s.replace!==void 0)return;let L=T.some((H,V)=>H>r.targets[V]),F=-1;if(s.strikes.forEach(({zone:H},V)=>{L&&T[H]<=r.targets[H]||(F<0||A[V]<A[F])&&(F=V)}),L||A[F]<1){let H=s.strikes[F].zone;f.hidden=!1,f.textContent="Redo one "+is[H]+" strike",f.onclick=()=>{s.replace=F,v(L?T.findIndex((V,Y)=>V<r.targets[Y]):H),x=performance.now(),E(),y(),h.focus()}}}function w(){let T=performance.now(),A=T-x;d!==void 0||h.hidden||A<Dd||(s.strikes.push({zone:g,elapsed:A}),x=T,E())}h.onclick=w,o.oncancel=T=>T.preventDefault(),o.onkeydown=T=>{if(T.stopPropagation(),T.repeat&&[" ","Enter"].includes(T.key))return T.preventDefault();h.hidden||T.altKey||T.ctrlKey||T.metaKey||(T.key===" "?(T.preventDefault(),w()):/^[123]$/.test(T.key)&&v(Number(T.key)-1))},p.onclick=()=>{p.hidden||!o.open||(document.removeEventListener("visibilitychange",_),o.close(),o.remove(),t(s))},document.addEventListener("visibilitychange",_),document.body.append(o),v(0),E(),o.showModal(),y()}function no(i){return[1,2,3].includes(i?.trialHits)?i.trialHits:0}function fu(i){let e=no(i);return e===3?"\u2713 Tested":e?"Testing \xB7 "+e+"/3":"Untested"}var K0=4400,Fd=3.3,j0=Math.expm1(Fd);function $0(i){let e=Math.min(1,Math.max(0,i/K0));return 100*(Math.expm1(Fd*e)/j0)}function Z0(i){return K0*Math.log1p(i/100*j0)/Fd}function J0(i){let e=Math.max(0,i-1),t=8-2*e;return{low:60-t,high:60+t,tolerance:25-2*e}}function Q0(i,e){let{low:t,high:n,tolerance:r}=J0(e),s=Math.max(t-i,i-n),o=i>=100?"timeout":i<t?"early":i>n?"late":"ideal",a=s<=0?0:s<=7?1:s<=15?2:s<=r?3:4;return{reason:o,label:["Excellent","Good","Fair","Poor","Critical failure"][a],grade:Math.max(0,e-[0,0,1,2,3][a]),factor:[1,.92,.85,.6,0][a],pitch:[784,587,440,262,110][a]}}function eg(i,e,t,n,r,s){let{low:o,high:a,tolerance:l}=J0(t),c=document.createElement("dialog");c.id="heat",c.onkeydown=A=>{A.repeat&&(A.key==="Enter"||A.key===" ")&&A.preventDefault()},c.oncancel=A=>A.preventDefault(),c.innerHTML=`
    <small>HEAT TREATMENT</small>
    <h2>${e} \xB7 Unfinished</h2>
    <div class="metalView"></div>
    <div class="scale"><span>Low</span><b>Ideal</b><span>High</span></div>
    <div class="track"><em></em><i></i><strong>\u25B2</strong></div>
    <p role="status">Drag to inspect \xB7 Max ${cn[t]}<br>Aim for gold. Outside the bronze band, the batch is lost.</p>
    <button class="primary" autofocus>Heat Treat</button>`;let u=c.querySelector(".metalView"),h=c.querySelector("strong"),f=c.querySelector("button"),p=c.querySelector("p"),g=c.querySelector("h2"),x=i.parentElement;u.append(i),i.style.visibility="visible",c.style.setProperty("--ideal",o+"%"),c.style.setProperty("--span",a-o+"%"),c.style.setProperty("--margin",l+"%"),document.body.append(c),c.showModal();let m,d,v,y=!1;function _(A){h.style.left=A+"%",u.style.setProperty("--heat",String(A/100)),c.classList.toggle("approaching",!y&&A>=o-l&&A<o)}function E(A){if(y)return;y=!0,cancelAnimationFrame(v),document.removeEventListener("visibilitychange",T),_(A);let M=Q0(A,t),b=M.reason==="early",I=Math.abs(Z0(A)-Z0(b?o:a)),D=M.reason==="timeout"?"Time ran out":M.reason==="ideal"?"Right on target":(b?"Early":"Late")+" by "+Math.ceil(I)+" ms";g.textContent=M.label+(M.factor?" \xB7 "+cn[M.grade]:" \xB7 Batch lost"),p.textContent=D+" \xB7 "+r(A),u.classList.add("cooled"),n(M.pitch),setTimeout(()=>n(M.pitch*(M.factor?1.5:.75)),130),f.textContent=M.factor?"Continue to Grind":"Return to Design",f.onclick=L=>{L.detail>1||(x.prepend(i),c.close(),c.remove(),s())}}function w(){if(y||d!==void 0)return;let A=$0(performance.now()-m);if(A>=100)return E(100);_(A),v=requestAnimationFrame(w)}function T(){document.hidden&&d===void 0?(d=performance.now(),cancelAnimationFrame(v)):!document.hidden&&d!==void 0&&(m+=performance.now()-d,d=void 0,w())}f.onclick=A=>{m=A.timeStamp,g.textContent=e+" \xB7 Heating",p.innerHTML="The arrow speeds up. Watch for the glow.<br>Quench inside the gold band.",f.textContent="Quench",n(196),f.onclick=M=>{d===void 0&&M.detail<2&&E($0(M.timeStamp-m))},document.addEventListener("visibilitychange",T),T(),w()}}var tg=(i,e,t)=>{let n=Q0(t,e.ceiling);return{score:Math.round(n.factor*100),reasons:[n.reason],disposition:n.factor?"continue":"scrap",gradeCap:n.grade,valueFactor:n.factor}};var pu=i=>`<svg viewBox="0 0 180 120" aria-hidden="true"><defs><linearGradient id="iron${i}" x2=".8" y2="1"><stop stop-color="#656057"/><stop offset=".34" stop-color="#fbedd0"/><stop offset=".58" stop-color="#89867d"/><stop offset=".8" stop-color="#dfd5bb"/><stop offset="1" stop-color="#575349"/></linearGradient></defs><g fill="url(#iron${i})" stroke="#393229" stroke-width="1.4">${i===0?[0,1,2].map(e=>`<g transform="translate(${48+e*36} 15) rotate(${12-e*13} 4 42)"><path d="M0 9H10L8 76L4 94L1 77Z"/><path d="M-7 4L0 0H12L17 4V12L10 15H-3L-7 12Z"/><path d="M-7 4L-2 8H11L17 4" fill="none"/></g>`).join(""):`<path d="M55 108Q33 72 43 43C58 -4 122 -4 137 43Q147 72 125 108L105 101C144 15 36 15 75 101Z"/><path fill="none" stroke="#655b4c" stroke-width="3" d="M62 96C5 -5 175 -5 118 96"/>${[0,1].map(e=>[0,1,2].map(t=>`<circle fill="#211d18" cx="${90+(e?1:-1)*[32,36,32][t]}" cy="${41+21*t}" r="3.8"/>`).join("")).join("")}`}</g></svg>`;function La(i,e,t){let n=Vn[e],r=Ht(i),s=t*n.count,o=t*n.energy,a=t*n.ore,l=Number.isInteger(t)&&t>=1&&t<=10&&i.stamina>=o&&i.stock[2]>=a,c=r.orders.find(u=>u.id===e&&u.due);return{j:n,qty:s,energy:o,ore:a,make:l,seconds:t*ti(i,n.seconds),stock:r.goods[e],sale:r.goods[e]>=s?Qa(i,9+e,s,n.price/n.count):0,order:c?Xi[e][0]+" \xB7 "+r.goods[e]+" / "+Xi[e][3]+" \xB7 Due day "+(c.due-1):""}}function ng(i,e,t){let{make:n,j:r,ore:s,energy:o,qty:a}=La(i,e,t);if(!n)return"";let l=Array.from({length:t},()=>xr(Ye(i),e*5).q),c=Wi(i,o,t*r.xp,!0,r.mastery);if(!c)return"";i.stock[2]-=s;for(let u of l)i.shift.goods[e]+=r.count,Hi(i,e+9,r.count,u);return e||(i.practice+=t),c+" \xB7 "+ei(l)+" \xB7 Added "+a+" "+r.name}function ig(i,e,t){let n=i.shop,{qty:r,sale:s}=La(n,e,t);return!s||!Number.isInteger(t)||t<1?"":(n.shift.goods[e]-=r,un(n),i.silver+=s,"Sold "+r+" \xB7 +"+s+" silver")}function rg(i,e,t,n,r){let{j:s,qty:o,energy:a,ore:l,make:c,seconds:u,stock:h,sale:f,order:p}=La(i,e,t),g=n?c?"Finished goods stay in stock for orders.":"Check your ore and stamina.":"Visit the Forge to make tools.";return{drawing:'<div id="drawing" class="toolArt">'+pu(e)+"</div>",list:`<div class="eyebrow">Tools <span>In stock</span></div><div class="toolKinds">${Vn.slice(0,2).map((x,m)=>`<button data-good="${m}" class="${e===m?"lit":""}" >${pu(m)}${x.name} \xB7 ${i.shift.goods[m]}</button>`).join("")}</div>
 <p>${p||g}</p><div class="eyebrow">Batches <span>${s.count} per batch</span></div><div class="toolBatch">${Array.from({length:10},(x,m)=>`<button data-batches="${m+1}" class="${t===m+1?"lit":""}" >${m+1}</button>`).join("")}</div>
 <p>${o} ${s.name.toLowerCase()} \xB7 ${l} iron ore \xB7 ${a} stamina<br>Trains to Smithing ${s.mastery} \xB7 Common sale \xB7 ${s.price*t} silver</p>
 <div class="eyebrow">Stock \xB7 ${h}</div><p>${ei(un(i)[9+e])||"None yet"}</p>
 <div class="sale"><button id="sellTools" ${f?"":"disabled"}>Sell ${o}${f?" \xB7 "+f+" silver":""}</button></div>`,purchase:`<div role="status">${r||(!n||!c?g:l+" iron ore \xB7 "+a+" stamina \xB7 ~"+s.price*t+" silver")}</div><button id="makeTools" ${n&&c?"":"disabled"}>Make ${o} ${s.name} \xB7 ${u.toFixed(1)}s</button>`,ore:l}}var pt=i=>document.getElementById(i),mu=["I","II","III","IV","V"],Da=i=>zn[i].map(()=>1),io=(i,e=Da(i))=>({type:i,parts:e,m:16});function ro(i){return'<svg viewBox="0 0 60 36" width="47"><g fill="'+["#a8794b","#424140","#8c6350","#6c6053","#948478","#aaa9a4","#b6c2cb","#fce4b6","#d7ccf5"][i]+'">'+(i===0?'<path d="M2 20L36 4l19 4v12L20 34 2 31Z"/><path fill="#0006" d="M20 21L55 8v12L20 34Z"/><path stroke="#ffe2b265" d="M10 21L43 6M16 22L51 8"/>':i<3?'<path d="M4 26L9 13 24 5 34 9 43 7 57 23 49 31 24 33Z"/><path fill="#fff4" d="M9 13L24 5 34 9 21 21Z"/><path fill="#0007" d="M21 21L34 9 38 24 57 23 49 31 24 33Z"/>':'<path d="M4 18L37 5 54 9 58 20 23 33 2 29Z"/><path fill="#0006" d="M4 18L23 22 54 9 58 20 23 33 2 29Z"/><path fill="#fff4" d="M4 18L23 22 23 33 2 29Z"/><path fill="none" stroke="#fff9" d="M4 18L23 22 54 9"/>')+"</g></svg>"}function sg(i,e,t,n,r,s,o,a,l,c){let u=!1,h=pt("atelier"),f=document.querySelector("section"),p=document.querySelector("main"),g=!1,x=0,m=1,d=1,v=!1,y=0,_=0,E=0,w=0,T="",A=$t.map((Y,B)=>Da(B).fill(0));function M(){h.hidden||(window.scrollTo(0,0),f.style.visibility="",h.hidden=!0,p.prepend(f),pt("parts").hidden=!1,pt("bench").classList.add("active"),document.body.classList.remove("designing"))}let b=(Y,B=-1)=>'<img alt="" src="'+n(Y,B)+'">';function I(Y=!1,B=-1){g=B>=0,x=g?B:0,m=1,d=1,A=$t.map(($,ie)=>Da(ie).fill(0)),y=_=0,v=Y,E=w=0,T="",el(i.shop),document.exitPointerLock?.(),pt("shop").hidden=!0,p.hidden=!0,h.hidden=!1,document.body.classList.add("designing"),window.scrollTo(0,0),pt("bench").classList.remove("active"),pt("display").prepend(f),pt("parts").hidden=!0,a(),D()}function D(){let Y=i,B=Y.shop,$=A[y],ie=br(y,$.map(N=>N||1)),W=Ye(B),ae=B.items[E],ce=v?ae:{...io(y,$),...Y.signature},J=$.some((N,R)=>N&&!B.parts[y][R].includes(Gi(N))),ne=fo(W,ie.d),xe=Ja(y,ie.tier)*d,me=B.pending.length?"Resume or scrap unfinished work in the journal":$.includes(0)?"Select "+zn[y].filter((N,R)=>!$[R]).join(", "):pt("shop").dataset.station!=="3"?"Visit Forge to craft":yr(B)?Y.signature?W<ie.d?"Requires Smithing "+ie.d:J?"Learn this tier at Smelt":B.stamina<Mr*d?"Rest to recover stamina":B.stock[1]<d?"Need charcoal":B.stock[ie.mat]<2*d?"Need "+2*d+" "+Ut[ie.mat]:"":"Choose a mark at the Forge":"Make nails and reach Smithing 5";if(pt("aTop").innerHTML='<div><small>River Gate \xB7 Career</small><b id="forgeSkill">Smithing '+W+"</b><strong>"+Y.silver+" silver</strong><span>"+B.stamina+' stamina</span></div><div><button id="blueprint" class="'+(v?"":"lit")+'">Design</button><button id="stock" class="'+(v?"lit":"")+'">Stock \xB7 '+B.items.length+'</button><button id="leave">Exit \xD7</button></div>',pt("families").innerHTML=$t.map((N,R)=>'<button data-family="'+R+'" class="'+(!g&&!v&&y===R?"lit":"")+'">'+b(io(R))+"<span>"+N+"</span></button>").join(""),pt("families").innerHTML+='<button id="toolsFamily" class="'+(g?"lit":"")+'">'+pu(1)+"<span>Tools</span></button>",g){let N=rg(B,x,m,pt("shop").dataset.station==="3",T);f.style.visibility="hidden",pt("drawing")?.remove(),pt("display").insertAdjacentHTML("beforeend",N.drawing),pt("captionA").innerHTML="<small>Tools \xB7 Batch production</small><h2>"+(x?"Horseshoes":"Nails")+"</h2>",pt("stores").innerHTML=Ut.map((R,le)=>'<div title="'+R+'" class="'+(le!==2?"":B.stock[le]<N.ore?"short":"used")+'">'+ro(le)+"<b>"+B.stock[le]+(le===2?" <em>\u2212"+N.ore+"</em>":"")+"</b><span>"+R+"</span></div>").join(""),pt("catalog").innerHTML=N.list,pt("purchase").innerHTML=N.purchase;return}pt("captionA").innerHTML="<small>"+(v?ae?"In stock \xB7 Tier "+mu[ae.tier-1]:"Stockroom":"Design \xB7 "+$.filter(Boolean).length+" / "+$.length+" parts")+"</small><h2>"+(v?ae?.name||"Empty rack":$t[y]+($[0]?" \xB7 "+gi(y,0,$[0]):""))+"</h2>",pt("stores").innerHTML=Ut.map((N,R)=>{let le=v?0:R===1?d:R===ie.mat?2*d:0;return'<div title="'+N+'" class="'+(le?B.stock[R]<le?"short":"used":"")+'">'+ro(R)+"<b>"+B.stock[R]+(le?" <em>\u2212"+le+"</em>":"")+"</b><span>"+N+"</span></div>"}).join("");let Te=ce?.parts||Da(ce?.type||0),Ie=v?ae?.stats:ie.stats,ve=pt("catalog"),De=ve.scrollTop,Ue=zn[y];ve.innerHTML=v?'<div class="eyebrow">Workshop inventory <span>'+B.items.length+" pieces</span></div>"+(B.items.map((N,R)=>'<button class="stockRow '+(R===E?"lit":"")+'" data-stock="'+R+'">'+b(N)+"<div>"+N.name+"<span>Tier "+mu[N.tier-1]+(N.id?" \xB7 \u2116 "+N.id+(N.parts?" \xB7 "+fu(N):""):" \xB7 Salvage")+"</span></div><b>"+(N.value||5)+" silver</b></button>").join("")||"<p>Your rack is empty. Forge a piece to put it up for sale.</p>"):'<div class="eyebrow">Choose a part <span>'+Ue.length+' parts</span></div><div class="slotbar">'+Ue.map((N,R)=>'<button data-slot="'+R+'" class="'+(_===R?"lit":"")+'">'+N+"<span>"+(gi(y,R,$[R])||"Choose")+"</span></button>").join("")+'</div><div class="tierbar">'+["All",...mu].map((N,R)=>'<button data-tier="'+R+'" class="'+(w===R?"lit":"")+'">'+N+"</button>").join("")+'</div><div class="motifs">'+[1,6,2,7,3,8,4,9,5,10].filter(N=>!w||Gi(N)===w).map(N=>{let R=Da(y);R[_]=N;let le=B.parts[y][_].includes(Gi(N));return'<button class="'+($[_]===N?"lit":"")+'" data-pattern="'+N+'" aria-label="'+gi(y,_,N)+" "+Ue[_]+(le?"":" locked")+'"><i>'+mu[Gi(N)-1]+"</i>"+b(io(y,R),_)+"<span>"+gi(y,_,N)+(le?"":" \xB7 Locked")+"</span></button>"}).join("")+"</div>",ve.innerHTML+=(v&&ae?.parts?"<p>"+Te.map((N,R)=>zn[ae.type][R]+" \u2014 "+gi(ae.type,R,N)).join(" \xB7 ")+"</p>":"")+(Ie?'<div class="eyebrow">'+(v?"Appraisal":"Smithing "+W+" / Difficulty "+ie.d)+"<span>"+(v?ae.quality:W<ie.d?"Locked":"Max \xB7 "+cn[ne]+" \xB7 "+gr(y,ie.tier,ne)+" silver")+'</span></div><div class="ratings">'+["Damage","Speed","Handling","Length","Weight","Balance"].map((N,R)=>"<div>"+N+" <b>"+Number((+Ie[R]).toFixed(2))+'</b><div><div style="width:'+Math.min(100,100*Ie[R]/[65,75,70,150,4,70][R])+'%"></div></div></div>').join("")+"</div>":""),v&&ae&&ve.insertAdjacentHTML("beforeend",lp(ae.results?.grind)),ve.scrollTop=De,pt("purchase").innerHTML='<div role="status">'+(T||(v?ae?"After sale \xB7 "+(Y.silver+(ae.value||5))+" silver":"Choose Design to begin":me||2*d+" "+Ut[ie.mat]+" \xB7 "+d+" charcoal \xB7 "+Mr*d+" stamina \xB7 ~"+d*gr(y,ie.tier,ne)+" silver"))+"</div>"+(v?ae?'<div class="sale">'+(ae.id&&ae.type===0?'<button id="commission">Commission</button>':"")+'<button id="sellA">Sell \xB7 '+(ae.value||5)+" silver</button></div>":'<button id="newA">New design</button>':'<div class="quantity">'+[1,2,3,4,5].map(N=>'<button data-count="'+N+'" class="'+(N===d?"lit":"")+'">\xD7'+N+"</button>").join("")+'<button id="makeA" '+(me?"disabled":"")+">Forge "+$t[y]+" \xB7 "+xe+"s</button></div>"),f.style.visibility=v&&ce?"visible":"hidden",pt("drawing")?.remove(),v?t(ce||io(y)):pt("display").insertAdjacentHTML("beforeend",'<div id="drawing">'+zf($.some(Boolean)?ie.d:0)+($.some(Boolean)?b(io(y,$),-2):"")+"</div>")}h.addEventListener("click",Y=>{let B=Y.target.closest("button");if(!B||B.disabled||u||Cn||B.closest("section"))return;let $=B.dataset,ie=i.shop;if(T="",B.id==="leave"){r();return}if(B.id==="commission"){let W=ie.items[E];M(),s(W);return}if(B.id==="toolsFamily"&&(g=!0,v=!1,m=1),$.good!=null&&(x=+$.good,m=1),$.batches&&(m=+$.batches),B.id==="makeTools"&&!Cn&&!B.disabled){let W=La(ie,x,m);if(!W.make||pt("shop").dataset.station!=="3")return;ol(ie,W.qty+" "+W.j.name,W.seconds,o,()=>{T=ng(ie,x,m),e(),(x!==0||!T||!c("nails",T))&&D()});return}if(B.id==="sellTools"&&(T=ig(i,x,m),e(),o(740)),(B.id==="blueprint"||B.id==="newA")&&(v=!1),(["blueprint","newA","stock"].includes(B.id)||$.family!=null)&&(g=!1),B.id==="stock"&&(E=0,v=!0),$.family!=null&&(y=+$.family,w=_=0,v=!1),$.slot!=null&&(_=+$.slot,w=0),$.count&&(d=+$.count),$.pattern!=null){A[y][_]=+$.pattern;let W=A[y].indexOf(0);W>=0&&(_=W,w=0)}if($.tier!=null&&(w=+$.tier),$.stock!=null&&(E=+$.stock),B.id==="makeA"){if(pt("shop").dataset.station!=="3")return;let W=l();tp(ie,y,A[y],i.signature,d,e,y===0&&!W.locked?W:void 0)&&H();return}if(B.id==="sellA"&&ie.items[E]){let W=_r(ie,E);i.silver+=W.value||5,T="Sold "+W.name+" \xB7 +"+(W.value||5)+" silver",E=Math.max(0,Math.min(E,ie.items.length-1)),o(800),e()}$.pattern==null&&$.tier==null&&(pt("catalog").scrollTop=0),v&&["makeA","stock"].includes(B.id)&&window.innerWidth<=800&&window.scrollTo(0,0),($.family!=null||$.stock!=null||["stock","makeA","sellA","blueprint","newA"].includes(B.id))&&a(),D()}),document.addEventListener("keydown",Y=>{!u&&!Cn&&!h.hidden&&Y.key==="Escape"&&!document.querySelector("dialog").open&&r()});function L(){return!!i.shop.pending.length&&i.shop.stamina>=np(i.shop)}function F(){Cn||!L()||(I(),H())}function H(){let Y=i.shop,B=Y.pending[0],{id:$,stage:ie}=B;u=!0,y=B.type,A[y]=[...B.parts],d=Y.pending.length;let W=d+" \xD7 "+$t[y];function ae(){u=!1,d=1,E=_=w=0,v&&A.forEach(ce=>ce.fill(0)),a(),D(),window.scrollTo(0,0)}if(ie==="hammer"){Y0(B,W,ce=>{if(!_o(i,$,ie,du,ce,e))return ae();if(Y.pending.length)return H();T="Materials spent",ae()});return}if(ie==="quench"){a(),eg(f,W,B.challenges.quench.ceiling,o,ce=>(_o(i,$,ie,tg,ce,e),T=Y.pending.length?"Ready to grind":"Materials spent",T),()=>Y.pending.length?H():ae()),t({...io(y,B.parts),...B.stamp,wear:.65});return}up(Y,W,ce=>{let J=Y.xp;if(!rp(i,$,ce,e))return ae();if(Y.pending.length)return H();v=!0,T=W+" \xB7 "+Y.items[0].name+" \xB7 +"+(Y.xp-J)+" XP",ae()})}function V(){ip(i.shop,i.shop.pending[0]?.id,e)}return{open:I,close:M,image:b,resume:F,scrap:V,canResume:L,running:()=>u,refresh(){!h.hidden&&!pt("heat")&&D()}}}var vM=[...Vn.slice(0,2).map(i=>[i.count+" "+i.name,...Ka.map(e=>Math.round(e*i.price))]),...[3,1,4,2,0].map(i=>[$t[i],...cn.map((e,t)=>gr(i,1,t))])],Od="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="740" height="920" viewBox="0 0 740 920">
<defs><radialGradient id="p"><stop stop-color="#ffe8b9"/><stop offset="1" stop-color="#c39357"/></radialGradient></defs>
<rect width="740" height="920" fill="url(#p)"/><g fill="none" stroke="#702f19"><rect x="20" y="20" width="700" height="880" stroke-width="6"/><rect x="31" y="31" width="678" height="858"/><path d="M65 165H675M65 235H675M65 740H675"/></g>
<g font-family="Georgia,serif" text-anchor="middle" fill="#462514">
<text x="370" y="94" font-size="54" font-weight="bold">Ye Market Rates</text><text x="370" y="139" font-size="31">Ever in demand at River Gate</text>
${[["Goods","Rough","Common","Fine","Master"],...vM].map((i,e)=>i.map((t,n)=>`<text x="${[54,320,440,551,642][n]}" text-anchor="${n?"middle":"start"}" y="${211+e*71}" font-size="${e?33:27}" fill="${e?"#462514":"#782f18"}">${t}</text>`).join("")).join("")}
<text x="370" y="793" font-size="30">Prices in silver \xB7 Tier I \xB7 Masterwork at right</text>
<text x="370" y="846" font-size="29">Sell batches at Production, pieces from Stock.</text></g></svg>`);function og(i){let e=new Bt().load(Od);e.colorSpace=tt;let t=new Xe(new Rt(1.23,1.53),new rt({map:e,color:15258288}));t.rotation.y=Math.PI/2,t.position.set(-5.02,1.95,-1.98),i.add(t);let n=(l,c,u,h,f)=>{let p=new Xe(l,new Xr({color:c}));return p.position.set(u,h,f),i.add(p),p},r=new $n(16764551,1.9,2.25);r.position.set(-3.83,1.81,.34),i.add(r);let s=11700549;for(let l=0;l<5;l++){let c=.49+l*.57;for(let u of[1.52,2.12])n(new Ot(.024,.024,.21,10),s,4.88,u,c).rotation.z=Math.PI/2}let o=(l,c,u,h,f)=>n(new Ot(l,c,u,24),h,-4.55,f,.23);o(.104,.075,.155,10703920,1.01),o(.093,.093,.01,2691081,1.088),n(new Yt(.055,.014,8,20),11360563,-4.55,1.02,.119).rotation.y=Math.PI/2,n(new Ot(.227,.18,.048,32),12884321,-4.55,.96,.78),n(new pn(.144,16,12),12681272,-4.59,1.022,.75).scale.set(.79,.64,1.24),n(new Ot(.106,.106,.07,3),16766081,-4.435,1.02,.83);let a=Array.from({length:3},(l,c)=>{let u=n(new pn(.026,8,6),16772559,-4.55,1.13,.23);return u.material.transparent=!0,u.material.depthWrite=!1,u});return l=>a.forEach((c,u)=>{let h=(l*.57+u/3)%1;c.position.y=1.13+h*.28,c.position.z=.23+.04*Math.sin(7*h+u),c.scale.set(.6,1+h,.7),c.material.opacity=.21*(1-h)})}function gu(i,e){return i.filter(t=>t.id&&t.parts&&t.type===3===e).sort((t,n)=>n.value-t.value||n.id-t.id).slice(0,5)}function ag(i,e,t){let n="",r=new ct;return i.add(r),s=>{let o=gu(s,!1),a=gu(s,!0),l=JSON.stringify([o,a]);if(n===l)return;n=l,r.traverse(u=>{u.isMesh&&(u.geometry.dispose(),u.material.map&&u.material.map.dispose(),u.material.dispose())}),r.clear();function c(u,h,f){let{frame:p,size:g}=Bd(u,e,t);p.scale.setScalar(Math.min((f?.65:1.48)/g.x,(f?.36:.49)/g.y)),f?(p.rotation.set(-Math.PI/2,0,Math.PI/2),p.position.set(2.95+h*.39,.96+g.z*p.scale.x/2,2.9)):(p.rotation.set(0,-Math.PI/2,-Math.PI/2,"YXZ"),p.position.set(4.78,1.84,.49+h*.57)),r.add(p)}o.forEach((u,h)=>c(u,h,!1)),a.forEach((u,h)=>c(u,h,!0))}}function Bd(i,e,t){t(i.f||0,i.m??16,i.initials||"",i.wear||0,i.parts,i.type);let n=new ct,r=new Map;for(let l of e.children){if(!l.visible)continue;let c=l.clone();if(c.geometry=l.geometry.clone(),r.has(l.material))c.material=r.get(l.material);else{if(c.material=l.material.clone(),c.material.uniforms?.wear&&(c.material.uniforms.wear.value=l.material.uniforms.wear.value),l.material.map?.image instanceof HTMLCanvasElement){let u=l.material.map.image,h=document.createElement("canvas");h.width=u.width,h.height=u.height,h.getContext("2d").drawImage(u,0,0),c.material.map=new Mn(h),c.material.map.colorSpace=tt}r.set(l.material,c.material)}n.add(c)}let s=new Xt().setFromObject(n),o=s.getSize(new k);n.position.copy(s.getCenter(new k)).negate();let a=new ct;return a.add(n),{frame:a,size:o}}var _M=[[0,"I   Gather thy stores","Seek ore and wood at Trade each dawn."],[1,"II   Tend the coals","Visit Refine. Two woods yield three coals."],[4,"III   Reclaim the old","At Smelt, salvage yieldeth metal and designs."],[2,"IV   Earn thy keep","Make nails. Set thy mark at skill five."],[5,"V   Choose each part","Dagger 10 \xB7 Axe 30 \xB7 Mace 50","Polearm 70 \xB7 Sword 100 \xB7 Each tier adds 15."],[6,"VI   Watch the line","Above, a finer piece. Below, a lesser one.","Each batch taketh the full measure of time."],[7,"VII   Bring thy work to market","Sell thy stock or fulfil an order.","At the cot, save thy day and take thy rest."]],bM='<svg xmlns="http://www.w3.org/2000/svg" width="640" height="930" viewBox="0 0 640 930"><defs><radialGradient id="vellum"><stop stop-color="#fae4ae"/><stop offset="1" stop-color="#bc8e53"/></radialGradient></defs><rect width="640" height="930" fill="url(#vellum)"/><g stroke="#6c361e" fill="none"><rect x="17" y="17" width="606" height="896" stroke-width="5"/><rect x="26" y="26" width="588" height="878"/><path d="M60 117H580M60 125H580"/></g><g font-family="Georgia,serif" fill="#432516"><text x="320" y="85" font-weight="bold" text-anchor="middle" font-size="48">Ye Smith\u2019s Calling</text>'+_M.map(([i,e,t,n],r)=>'<g transform="translate(42 '+(164+r*105)+')">'+ro(i).replace("<svg ",'<svg y="-16" height="45" ')+'<text x="70" font-size="31" fill="#702c18" font-weight="bold">'+e+'</text><text x="70" y="32" font-size="24">'+t+'</text><text x="70" y="60" font-size="24">'+(n||"")+"</text></g>").join("")+"</g></svg>",zd="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(bM);function lg(i){let e=new Bt().load(zd);e.colorSpace=tt;let t=new Xe(new Rt(1.12,1.63),new rt({map:e,color:14272421}));t.rotation.y=Math.PI/2,t.position.set(-5.03,1.77,1.85),i.add(t)}var MM=i=>i.replaceAll("&","&amp;").replaceAll("<","&lt;"),cg=i=>`<svg width="62" height="70" viewBox="0 0 64 74" style="float:left;margin-right:13px" aria-hidden="true">
<ellipse cx="32" cy="37" rx="30" ry="35" fill="#35261d" stroke="#bd9a5e"/>
<clipPath id="frame${i}"><ellipse cx="32" cy="37" rx="29" ry="34"/></clipPath>
<g clip-path="url(#frame${i})"><path fill="${["#956443","#495f56","#88453a","#514665","#43626a"][i]}" d="M0 76Q3 50 26 48L38 47Q61 51 66 76"/>
<path fill="#b07850" d="M18 20L46 21L43 43L32 54L20 44Z"/><path fill="#dca374" d="M31 24L44 25L41 40L34 46L30 38L34 37Z"/>
<path stroke="#40251a" stroke-width="2" d="M21 31l7 1m7 0l6-2M29 42h7"/>
<path fill="${i===1?"#aaa092":"#56321f"}" d="${i<3?"M18 32L26 41L34 39L43 37L39 55L30 59L20 50Z":"M16 18L22 22L17 54L9 57Z"}"/>
<path fill="${["#66372b","#362b22","#915326","#c9b897","#997143"][i]}" d="M12 28L16 ${12+i*2}L36 7L49 17L53 26L32 23Z"/><path stroke="#c5a26a" fill="none" d="M11 28L32 23L54 26M18 51L32 65L46 51"/></g></svg>`;function ug(i,e,t,n,r,s){let o=i.shop,a=1,l="";function c(){let p=Ht(o);return'<hr><small>BATCH SIZE</small><div class="row">'+[1,2,3,4,5,6,7,8,9,10].map(g=>e((g===a?"\u25C6 ":"")+g,()=>{a=g,n(7)},!0,"qty"+g,"link")).join("")+"</div>"+Vn.map((g,x)=>{if(x===3)return o.helper?e("Mira \xB7 Gather "+a*2+" hardwood \xB7 "+a*g.energy+" stamina \xB7 "+(ti(o,g.seconds,!0)*a).toFixed(1)+"s \xB7 wage included",()=>{Vu(o,x,a)&&t("Mira left for the woodlot")},o.energy>=a*g.energy&&!p.debt,"assign3"):"";if(x===2&&!o.helper)return"";let m=x===2?0:2,d=a*g.ore,v=a*g.energy,y=a*(x===2&&Ye(o)>=10?4:g.count),_=a*ti(o,g.seconds),E=x<2?Qa(o,x+9,y,g.price/g.count):0,w=o.stock[m]>=d;return"<hr><b>"+g.name+" \xB7 "+(x===2?o.stock[1]:p.goods[x])+' in stock</b><div class="by">'+ei(un(o)[x===2?1:x+9])+"</div><p>"+d+(m?" ore":" hardwood")+" of "+o.stock[m]+" \xB7 "+v+" stamina"+(g.price?" \xB7 Base sale "+a*g.price+" silver":"")+"</p>"+(x<2?e("Walk to Forge \u2192 Tools",s,!0,"walkTools"+x):"")+(o.helper?e("Mira \xB7 "+(x===2&&o.helperXP>=100?a*4:a*g.count)+" units \xB7 "+(ti(o,g.seconds,!0)*a).toFixed(1)+"s + queue \xB7 wage included",()=>{Vu(o,x,a)&&t("Reserved supplies \xB7 "+g.name+" assigned")},w&&o.energy>=v&&!p.debt,"assign"+x):"")+(x<2?e("Sell "+y+" \xB7 "+E+" silver",()=>{p.goods[x]-=y,i.silver+=E,t("Stock sold")},p.goods[x]>=y,"goods"+x):"")}).join("")}function u(){let p=Ht(o);return o.helper?cg(4)+"<b>Mira \xB7 Charcoal burner</b><p>Smithing "+Math.floor(o.helperXP/10)+" \xB7 "+o.helperXP+" XP \xB7 "+o.energy+" stamina \xB7 "+go+' silver/day</p><div class="by">At Smithing 10 Mira produces four charcoal per batch.</div>'+(p.debt?e("Pay arrears \xB7 "+p.debt,()=>{i.silver-=p.debt,p.debt=0,t("Wages settled")},i.silver>=p.debt):"")+'<p id="queue">'+Vd(o)+'</p><div class="by">'+p.message+"</div>"+c():"<p>Hire a charcoal burner at Trade for 30 silver and "+go+" silver per day.</p>"+c()}function h(p=null,g=e){let x=Ht(o);return!p&&!xi(o).length?"<p>"+(Ye(o)<30?"Customers begin visiting at Smithing 30.":"Renown "+x.rep+" \xB7 "+yo(o)+". Check back tomorrow.")+"</p>"+e("Plan production \u2192",()=>n(7)):"<small>RIVER GATE \xB7 RENOWN "+x.rep+"</small><p>"+(p?"":yo(o)+"<br>")+x.message+"</p>"+(p?[p]:xi(o)).map(m=>{let d=m.id,[v,y,_,E,w,T]=Xi[d],A=Hu(o,d),M=d<2?x.goods[d]:A.length,b=m.pay??jf[d]+Math.max(0,x.relations[d])*2;return"<hr>"+cg(d)+"<b>"+v+"</b><p>"+y+" \xB7 Trust "+x.relations[d]+'</p><p style="clear:both"><i>\u201C'+_+"\u201D</i></p><b>"+Math.min(E,M)+" / "+E+" "+["nails","horseshoes","marked daggers \xB7 Common or better","Swept guard sword \xB7 Common or better"][d]+"</b><p>"+b+" silver \xB7 +"+T+" renown \xB7 +1 trust<br>"+(m.due?"Deliver by end of day "+(m.due-1):w+" days including today")+" \xB7 Late \u22121 trust & renown</p>"+(d<2?'<p class="by">Forge \u2192 Tools \u2192 '+Vn[d].name+" \xB7 Keep the batch in stock.</p>":"")+(m.due?g("Deliver from stock"+(d>=2?" \xB7 "+A.slice(0,E).map(I=>"#"+I.id).join(", "):""),()=>t(ep(i,m)),M>=E,"deliver"+d):g("Accept order",()=>{!xo(o,d)||!x.orders.includes(m)||m.due||(m.due=o.day+w,m.pay=b,t(v+" expects delivery"))},!0,"accept"+d)+g("Decline",()=>{x.orders.splice(x.orders.indexOf(m),1),x.relations[d]--,t("Declined \xB7 \u22121 trust")},!0,"decline"+d,"link"))}).join("")+(p?"":e("Walk to Forge \u2192 Tools",s)+e("Production & staff \u2192",()=>n(7)))}function f(p=!1){let g="makers-slots-09",x=[];try{x=JSON.parse(localStorage.getItem(g)||"[]")}catch{return"<p>Save library unavailable</p>"}function m(w){try{localStorage.setItem(g,JSON.stringify(x)),t(w)}catch{t("Storage full \xB7 save failed")}}function d(w,T=!1){try{if(T){let A=y("Before Smithing 100 \xB7 "+new Date().toLocaleString());localStorage.setItem(g,JSON.stringify([...x,A])),x.push(A)}localStorage.setItem("makers-career-v2",JSON.stringify(w)),i.loading=!0,location.reload()}catch{t("Load failed \xB7 check browser storage")}}function v(){if(!confirm("Load Smithing 100 with 10,000 silver and 500 of each material? Your current career will be backed up under Rest \u2192 Load game."))return;let w=tl();w.xp=1e3,w.end=4,w.practice=1,w.stock.fill(500),w.parts=w.parts.map(T=>T.map(()=>[1,2,3,4,5])),Ht(w),d({version:Pa,shop:w,signature:{m:16,initials:""},silver:1e4,skill:0,count:0,archive:[],finish:0,royal:!1},!0)}function y(w){return{name:w,date:Date.now(),data:{...structuredClone(i),version:Pa}}}let _=()=>e("Load Smithing 100",v,!0,"loadSmith","primary");if(p)return _();let E=Ht(o);return"<p>Morning at 07:00 \xB7 Stamina restored."+(o.helper?" Mira works during the hours you skip. Wages "+go+" silver.":"")+"</p>"+e("Rest until morning",()=>r("Until morning",3,()=>{Qf(i),t("Day "+o.day+" \xB7 Stamina restored"+(E.message?" \xB7 "+E.message:""),"rest")}),!0,"sleep","primary")+e("Save game",()=>{l="save",n(4)},!0,"saveGame")+e("Load game",()=>{l="load",n(4)},!0,"loadGame")+e("Return to workshop",()=>{l="",document.getElementById("shut").click()})+(l==="save"?e("Name a new save\u2026",()=>{let w=prompt("Save name")?.trim().slice(0,48);if(!w)return;let T=x.findIndex(A=>A.name===w);T>=0&&!confirm("Overwrite "+w+"?")||(x[T<0?x.length:T]=y(w),m("Game saved"))},!0,"newSave"):"")+(l==="load"?"<hr><small>BUILT-IN SAVE</small><p>10,000 silver \xB7 500 of each material \xB7 All patterns learned. Your current career will be backed up below.</p>"+_():"")+(l?x.map((w,T)=>{let A=w.data.shop;return"<hr><b>"+MM(w.name)+"</b><p>"+new Date(w.date).toLocaleString()+"<br>Day "+A.day+" \xB7 "+hs(A)+"<br>Smithing "+Ye(A)+" \xB7 "+w.data.silver+" silver \xB7 Renown "+A.shift.rep+"<br>"+(A.shift.tools?"Improved":"Rented")+" bench \xB7 "+(A.helper?"Staff employed":"Solo")+"</p>"+e(l==="save"?"Overwrite":"Load",()=>{confirm((l==="save"?"Overwrite ":"Restore and replace current progress with ")+w.name+"?")&&(l==="save"?(x[T]=y(w.name),m("Overwritten")):d(w.data))},!0,"slot"+T)+e("Delete",()=>{confirm("Delete "+w.name+"?")&&(x.splice(T,1),m("Deleted"))},!0,"delete"+T,"link")}).join("")||"<p>No named saves yet.</p>":"")}return{staff:u,orders:h,bed:f}}var Vd=i=>i.shift.queue.length?"Finish in "+Math.ceil(i.shift.queue.reduce((e,t)=>e+t.left,0))+"s \xB7 "+i.shift.queue.map((e,t)=>(t?"Next":"Working")+" \xB7 "+Vn[e.id].name+" "+Math.ceil(e.left)+"s").join(" / "):"Available for work";function xu(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new Qe,c=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(h.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.morphAttributes[p])}if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,h=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let g=0;g<p.count;++g)h.push(p.getX(g)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(let u in s){let h=hg(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){let p=[];for(let x=0;x<o[u].length;++x)p.push(o[u][x][f]);let g=hg(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function hg(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new wt(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let f=0,p=u.count;f<p;f++)for(let g=0;g<t;g++){let x=u.getComponent(f,g);a.setComponent(f+h,g,x)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}function Hd(i,e){if(e===Jh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===qs||e===Aa){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===qs)for(let o=1;o<=n;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Kn(i,e,t,n=0,r=0,s=0){let o=new Xe(e,t);return o.position.set(n,r,s),i.add(o),o}var rs=i=>new St({color:i,roughness:.85}),SM=new pn(1,16,12);function ss(i,e,t,n,r,s,o,a){let l=Kn(i,SM,e,t,n,r);return l.scale.set(s,o,a),l}function Na(i,e,t,n,r,s=n){return Kn(i,new Ot(n,s,r,32),e,0,t)}function Wd(i){let e=new Map;for(let t of i.children){t.updateMatrix(),e.has(t.material)||e.set(t.material,[]);let n=t.geometry.clone().applyMatrix4(t.matrix);e.get(t.material).push(n.index?n.toNonIndexed():n)}i.clear();for(let[t,n]of e)Kn(i,xu(n),t)}function dg(i){let e=new ct;i.add(e);let t=rs(11832161),n=rs(5647131),r=rs(16307343),s=rs(3152917);t.map=new Bt().load("textures/oak.png"),t.map.colorSpace=tt;let o=document.createElement("canvas");o.width=o.height=256;let a=o.getContext("2d");a.fillStyle="#cfcbc3",a.fillRect(0,0,256,256);for(let x=0;x<256;x++)a.fillStyle=x%4?"#ffffff30":"#29160555",a.fillRect(x,0,1,256),a.fillRect(0,x,256,1);for(let x=0;x<9e3;x++)a.fillStyle=x%2?"#27150840":"#ffffff55",a.fillRect(Math.random()*256,Math.random()*256,1,4);let l=new Mn(o);l.wrapS=l.wrapT=Pt,l.repeat.set(4,2);let c=x=>new St({color:x,map:l,bumpMap:l,bumpScale:.002}),u=c(15185525),h=c(11615017),f=rs(13535546);for(let x of[-1,1])Kn(i,new qt(1,.12,.14),t,0,.06).rotation.y=x*.8;Kn(e,new qt(.15,1.68,.16),t,0,.84),Kn(e,new qt(1.55,.12,.12),t,0,1.36);function p(x,m,d,v){let y=new Ci(m.map(([E,w])=>new ge(E,w)),64),_=y.attributes.position;for(let E=0;E<_.count;E++){let w=Math.atan2(_.getX(E),_.getZ(E)),T=_.getY(E),A=1+.019*Math.sin(w*15+T*6)+.012*Math.cos(w*23-T*11);_.setXYZ(E,_.getX(E)*A,T+.006*Math.sin(w*7),_.getZ(E)*A*v)}y.computeVertexNormals(),Kn(e,y,x,0,d)}p(u,[[0,0],[.23,.02],[.26,.19],[.278,.4],[.31,.63],[.27,.72],[0,.78]],.75,.76),p(h,[[.29,0],[.32,.13],[.35,.26],[.38,.38],[.3,.46],[.16,.49]],1.02,.77),p(u,[[0,0],[.14,.035],[.185,.14],[.18,.32],[.13,.39],[.06,.41],[0,.42]],1.52,.91);for(let x of[1.49,1.52,1.55])Na(e,h,x,.204-(x-1.49),.039);for(let x of[.83,.88,1.04])Na(e,n,x,x>1?.31:.27,.048).scale.z=.81;for(let x of[-1,1]){for(let[m,d,v,y]of[[.485,.132,.34,u],[.37,.159,.15,h],[.44,.162,.025,f],[.604,.14,.059,n],[.645,.143,.014,r]]){let _=Na(e,y,1.36,d,v);_.position.x=x*m,_.rotation.z=Math.PI/2}for(let m of[-1,1]){ss(e,s,x*.07,1.765,.154,.012,.04,.011).rotation.z=m*.76;for(let d=0;d<8;d++)ss(e,r,x*(.182+d*.01),1.13+d*.038,.208+d*.0018,.004,.018,.006).rotation.z=m*.9}}for(let x=-4;x<=4;x++)ss(e,s,x*.019,1.664+x*x*.0016,.17-x*x*.0013,.004,.013,.006).rotation.z=.35;for(let[x,m,d]of[[.219,.274,n],[.184,.287,u],[.082,.3,h]])Kn(e,new qt(x,x,.022),d,0,1.278,m).rotation.z=Math.PI/4;for(let x=0;x<4;x++)for(let m=-4;m<=4;m++){let d=(x+.5)*Math.PI/2;ss(e,r,.099*Math.cos(d)-m*.021*Math.sin(d),1.278+.099*Math.sin(d)+m*.021*Math.cos(d),.288,.003,.007,.003).rotation.z=d}let g=[f,r,rs(9984032)];for(let x=0;x<360;x++){let m=x*2.4,d=x%2?1:-1,v=.065+Math.random()*.13,y=new Ot(.001,.004,v,4);x<180?Kn(e,y,g[x%3],.21*Math.sin(m),.79-v*.34,.15*Math.cos(m)).rotation.z=.4*Math.sin(m):Kn(e,y,g[x%3],d*(.64+v*.36),1.36+.109*Math.sin(m),.102*Math.cos(m)).rotation.z=-d*(1.64+.32*Math.sin(m))}return Wd(e),e}var fg=24;function Gd(i,e,t,n=[]){let r=new rr(t.map(([m,d,v])=>new k(m,d,v)),!1,"catmullrom",.43),s=[],o=[],a=[],l=[],c=fg,u=(t.length-1)*6,h=new k(1,0,0),f=new k,p=new k,g=m=>Math.sign(m)*Math.abs(m)**.76;for(let m=0;m<=u;m++){let d=m/u,v=r.getPoint(d),y=r.getTangent(Math.min(d,1-12/u));p.crossVectors(y,h).normalize(),f.crossVectors(p,y).normalize();let _=Math.min(Math.floor(m/6),t.length-2),E=T=>Dn.lerp(t[_][T],t[_+1][T],m/6-_),w=0;for(let T of n)w+=Math.exp(-(((d-T)*u/1.15)**2));for(let T=0;T<c;T++){let A=T*2*Math.PI/c,M=g(Math.cos(A)),b=g(Math.sin(A)),I=v.clone().addScaledVector(f,M*E(3)*(1-.06*w)).addScaledVector(p,b*E(4)*(1-.11*w));s.push(I.x/1e3,I.y/1e3,I.z/1e3);let D=(1-.49*Math.abs(M)**6)*(1-.42*w)*(.65+.35*Math.min(1,d*5));if(l.push(D,D,D),a.push(T/c,d*1.8),m<u){let L=m*c+T,F=m*c+(T+1)%c;o.push(L,F,L+c,F,F+c,L+c)}}}let x=new Qe;return x.setAttribute("position",new ke(s,3)),x.setAttribute("uv",new ke(a,2)),x.setAttribute("color",new ke(l,3)),x.setIndex(o),x.computeVertexNormals(),Kn(i,x,e)}function wM(){let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d"),t=e.createImageData(256,256),n=913;for(let s=0;s<t.data.length;s+=4){n=Math.imul(n,1664525)+1013904223>>>0;let o=135+(n>>>25)*.9;t.data.set([o,o,o,255],s)}e.putImageData(t,0,0);let r=new Mn(i);return r.wrapS=r.wrapT=Pt,r.anisotropy=4,r}function pg(i){let e=wM(),t=(m,d=!1)=>new St({color:m,vertexColors:d,map:e,bumpMap:e,bumpScale:55e-5,roughness:.69}),n=t(7750957,!0),r=t(5779743,!0),s=t(9458227),o=t(3480597),a=t(4728604),l=new St({color:13014866,metalness:.6,roughness:.42}),c=rs(13738858);Gd(i,r,[[-31,-85,44,1,1],[-24,-72,36,40,34],[-15,-58,28,48,37],[-5,-45,18,55,39],[0,-33,10,59,36],[0,-25,3,55,24],[0,-21,0,1,1]],[.34,.41]);let u=[];for(let m=0;m<4;m++){let d=new ct;i.add(d),u.push(d),d.position.set([.043,.013,-.016,-.043][m],-.029,.026);let v=[15.2,15.6,14.6,12.8][m],y=[1,1.04,.985,.9][m];d.scale.set(1,y,y);let _=Gd(d,n,[[0,-22,-9,1,1],[0,-12,2,v,19],[0,4,10,v,18],[0,22,12,v,16],[0,42,10,v,16],[0,56,3,v,15],[0,63,-12,v*.97,14],[0,65,-29,v*.94,14],[0,59,-47,v*.93,13],[0,45,-58,v*.89,13],[0,32,-61,v*.78,11],[0,25,-61,v*.52,7],[0,22,-61,v*.3,4],[0,21,-61,0,0]],[.27,.32,.51,.555,.72]),E=new ct;d.add(E);let w=_.geometry.attributes.position,T=A=>new k().fromBufferAttribute(w,A*fg+20);for(let A=12;A<47;A+=3){let M=T(A),b=T(A+1).sub(T(A-1));ss(E,c,M.x,M.y,M.z,75e-5,b.length()*.44,75e-5).quaternion.setFromUnitVectors(new k(0,1,0),b.normalize())}Wd(E)}let h=new ct;i.add(h),h.position.set(.025,-.04,-.016),Gd(h,n,[[-16,-8,12,0,0],[1,0,2,27,25],[17,14,-9,24,22],[25,34,-16,20,20],[25,54,-24,19,18],[17,72,-31,18,17],[5,82,-31,17,16],[-6,85,-28,16,15],[-14,86,-23,13,13],[-18,86,-20,9,9],[-20,86,-18.5,5,5],[-21,86,-17.75,0,0]],[.27,.38,.43]);let f=new ct;i.parent.add(f),Na(f,a,-.67,.045,1.32,.113);for(let[m,d,v,y]of[[-.083,.063,.112,s],[-.03,.065,.012,o],[-.137,.069,.014,o],[-.047,.064,.003,o],[-.118,.064,.003,o],[-.08,.065,.042,a],[-.082,.066,.026,s],[-.181,.063,.066,a],[-.214,.067,.01,o],[-.239,.065,.04,s],[-.26,.067,.008,o]])Na(f,y,m,d,v);for(let m=0;m<48;m++){let d=m*Math.PI/24;for(let v of[-.041,-.125])ss(f,c,.063*Math.sin(d),v,.063*Math.cos(d),.0027,85e-5,.0011).rotation.y=d;if(m%6===0)for(let[v,y,_]of[[.066,.0075,o],[.067,.0056,l]])ss(f,_,v*Math.sin(d),-.082,v*Math.cos(d),y,y,.0026).rotation.y=d}Wd(f);let p=new k(0,-1,0),g=new k,x=new k(-.022,-.053,.031);return m=>{f.position.copy(x).applyQuaternion(i.quaternion).add(i.position),g.set(.47,-.52,-.17).sub(f.position),f.quaternion.setFromUnitVectors(p,g.normalize()),u.forEach((d,v)=>d.rotation.x=(1-m)*(.055+v*.025)),h.rotation.x=.09*(1-m)}}var xn=[-3.7,1.45,6.5,-3.7,8.12],Xd=[{name:"Sweep",duration:670,side:1,lift:0,impact:.39,ready:[.46,-.04,-.64,.8,.35,.48],touch:[.92,2.05,.04],finish:[-.29,-.1,-.69,1.4,2.8,.18]},{name:"Rise",duration:790,side:-1,lift:-1,impact:.43,ready:[-.16,-.35,-.7,-.65,2.35,-.45],touch:[-.55,1.31,.43],finish:[.28,.19,-.64,-.44,.86,1.18]},{name:"Drop",duration:930,side:0,lift:1,impact:.52,ready:[.12,.26,-.57,.08,.48,1.79],touch:[.13,1.53,-.39],finish:[-.045,-.32,-.68,.25,1.85,-1.04]}];function mg(i,e,t,n,r,s,o,a){let l=new ct,c=new ct,u=new ct,h=new ct;l.position.set(xn[0],0,xn[2]),i.add(l,e),e.add(c),c.add(u),u.add(h);let f=new $n(16770508,2.3,2.7);f.position.set(-.4,1.87,1.34),l.add(f);let p=dg(l),g=pg(u);c.visible=!1;let x=new ct;l.add(x);let m=new qt(.005,.047,.006),d=new pn(.007,5,4),v=new rt({color:16768928}),y=new rt({color:13273149});for(let N=0;N<42;N++)x.add(new Xe(N%3?m:d,N%2?v:y));x.visible=!1;let _=document.createElement("div");_.id="trial",_.hidden=!0,_.innerHTML=`<div><small>Item testing</small><strong></strong>
 <span class="assessment"><label for="testingProgress">Testing progress</label><b></b>
 <progress id="testingProgress" max="3"></progress></span>
 <output aria-live="polite"></output><span class="range"></span></div>
 <footer><button id="cycle">Next item</button><button class="primary" id="swing">Sweep \xB7 Space</button><button id="rise">Rise \xB7 R</button><button id="drop">Drop \xB7 F</button><button id="leaveTrial">Leave</button></footer>`,t.append(_);let E=N=>_.querySelector("#"+N),w=_.querySelector("output"),T=_.querySelector("progress"),A=_.querySelector(".range"),M=()=>"Assessment complete \xB7 "+L[F].quality+" \xB7 Practice freely",b=!1,I=null,D=["swing","rise","drop"].map(E),L=[],F=0,H=0,V=0,Y=null,B=!1,$=Xd[0],ie=0;function W(){h.traverse(N=>{N.isMesh&&(N.geometry.dispose(),N.material.map?.image instanceof HTMLCanvasElement&&N.material.map.dispose(),N.material.dispose())}),h.clear(),I=null,b=!1,p.position.y=0,p.scale.y=1,p.rotation.set(0,0,0),x.visible=c.visible=!1,Y=null,D.forEach(N=>N.classList.remove("acting")),_.ariaBusy="false",B=!1}function ae(){T.value=H,_.querySelector(".assessment").classList.toggle("complete",H===3),_.querySelector("label").textContent=H===3?"\u2713 Tested":"Testing progress",_.querySelector("b").textContent=Math.round(H/3*100)+"%"}function ce(){W();let N=L[F];if(H=no(N),A.textContent="",ae(),E("cycle").hidden=L.length<2,D.forEach(U=>U.hidden=!N),_.querySelector(".assessment").hidden=!N,_.querySelector("strong").textContent=N?N.name+" \xB7 Tier "+N.tier+" \xB7 #"+N.id:"The straw knight",w.textContent=N?H===3?M():H?"Assessment in progress\u2026":"Choose an action or tap the scene.":"Forge a piece and bring it here to test.",!N)return;let{frame:R,size:le}=Bd(N,n,r),Q=[.83,.71,1,.53,.72][N.type]??.78;R.scale.setScalar(Q/le.x),R.position.x=Q*[.35,.29,.19,.27,.29][N.type],V=R.position.x+Q*.47,h.add(R),ie=performance.now(),c.visible=!0}function J(){W(),_.hidden=!0,t.classList.remove("testing"),L=[]}function ne(N=0){if(L.length){if(Y!==null){b&&(I=N);return}I=null,$=Xd[N],Y=performance.now(),D.forEach((R,le)=>R.classList.toggle("acting",le===N)),_.ariaBusy="true",B=!1,H<3&&(w.textContent=$.name+"\u2026"),o(!1,N)}}E("leaveTrial").onclick=J,D.forEach((N,R)=>N.onclick=()=>ne(R)),E("cycle").onclick=()=>{L.length&&(F=(F+1)%L.length,ce())};let xe=N=>Dn.smoothstep(N,0,1),me=new k,Te=new k,Ie=new k,ve=new rn,De=new rn,Ue=new fn;return{get active(){return!_.hidden},leave:J,swing:ne,enter(N){let R=s();R&&(L=R.items.filter(le=>le.id&&le.parts),F=Math.max(0,L.findIndex(le=>le.id===(N??R.equipped))),_.hidden=!1,t.classList.add("testing"),ce())},update(N){if(_.hidden||!L.length)return;let{duration:R,side:le,lift:Q,name:U,impact:O,ready:ee,touch:K,finish:C}=$,S=Math.hypot(e.position.x-xn[0],e.position.z-xn[2]),G=S<=1.74+V*.32,te=(G?"In range":"Move closer")+" \xB7 "+S.toFixed(1)+" m \xB7 "+(matchMedia("(pointer:coarse)").matches?"Drag stick":"WASD")+" to move";A.textContent!==te&&(A.textContent=te),A.classList.toggle("far",!G);let z=Y===null?0:Math.min(1,Math.max(0,(N-Y)/R));if(!b&&z>=O)if(b=!0,Y=N-O*R,z=O,B=G,B){let Se=H===2;H<3&&(L[F].trialHits=++H,a(),ae()),w.textContent=H===3?M():U+" strike \xB7 Assessment in progress\u2026",o(!0,Xd.indexOf($),Se)}else w.textContent=H===3?M():"Out of range \xB7 Move closer";let X=N*.0023,he=xe((N-ie)/360),de=Math.min(.31,.31*e.aspect);u.position.set(de+.006*Math.sin(X),-.162+.009*Math.cos(X),-.72),u.rotation.set(.04,.32+.02*Math.cos(X),1.54+.025*Math.sin(X),"YXZ");let pe=xe(z/(O-.18)),Oe=xe((z-O+.18)/.18),fe=xe((z-O-.045)/.205),_e=xe((z-O-.25)/(.75-O)),Ce=pe*(1-_e);if(Ce>0){let Se=Math.min(1,e.aspect+.18);me.set(ee[0]*Se,ee[1],ee[2]),De.setFromEuler(Ue.set(ee[3],ee[4],ee[5],"YXZ")),ve.setFromEuler(Ue.set(K[0],K[1],K[2],"YXZ")),Ie.set(xn[0],1.28,xn[2]+.31),e.worldToLocal(Ie),Ie.z=Math.max(Ie.z,-(1.43+V*.32)),Te.set(-V,0,0).applyQuaternion(ve),me.lerp(Ie.add(Te),Oe),De.slerp(ve,Oe),Ie.set(C[0]*Se,C[1],C[2]),me.lerp(Ie,fe),De.slerp(ve.setFromEuler(Ue.set(C[3],C[4],C[5],"YXZ")),fe),u.position.lerp(me,Ce),u.quaternion.slerp(De,Ce)}if(u.position.y-=.32*(1-he)*(1-Ce),g(.3+.65*Ce+.05*Math.sin(X)),B){let Se=Math.min(1,(z-O)/(1-O)),be=Math.sin(Se*10)*(1-Se)**2;p.rotation.set(-(.1+.06*Q)*be,-le*.26*be,le*.085*be),p.position.y=-Q*.12*be,p.scale.y=1-Math.max(Q,0)*.045*be,u.position.z+=.08*be,x.visible=Se<1,x.children.forEach((He,Fe)=>{He.position.set(Se*(.55*Math.sin(Fe*7)-le*.47),1.28+Se*(.98+Math.cos(Fe*7)-Q*.68)-1.64*Se*Se,.32+Se*(Fe%7)*.093),He.rotation.set(Se*11,Fe,Fe+Se*9),He.scale.setScalar(1-Se)})}z>=1&&(Y=null,D.forEach(Se=>Se.classList.remove("acting")),_.ariaBusy="false",B=b=!1,I!==null&&ne(I))}}}function TM(i){let e=i.createBuffer(1,Math.ceil(i.sampleRate*.32),i.sampleRate),t=e.getChannelData(0),n=.075+Math.random()*.035,r=0,s=0,o=0,a=0,l=0,c=g=>1-Math.exp(-Math.PI*2*g/i.sampleRate),u=c(174+Math.random()*68),h=c(126),f=c(470+Math.random()*100);for(let g=0;g<t.length;g++){let x=g/i.sampleRate,m=Math.random()*2-1;r+=(m-r)*u,s+=(r-s)*h,o+=(m-o)*f,a+=(o-a)*f;let d=(1-Math.exp(-x*74))*Math.exp(-x*17),v=Math.exp(-(((x-n)/.054)**2)),y=Math.min(1,x/.01,(t.length-g-1)/(.045*i.sampleRate));t[g]=y*(s*(d*2.5+.48*v)+(a-r)*(.19*v+.34*d)),l=Math.max(l,Math.abs(t[g]))}let p=(.057+Math.random()*.012)/l;for(let g=0;g<t.length;g++)t[g]*=p;return e}function gg(i){let e,t,n,r=0,s=0,o,a,l,c=18,u=9,h=[],f,p,g=6;function x(){if(!i()||!window.AudioContext)return;if(e){e.state==="suspended"&&e.resume();return}e=new AudioContext;let y=e.createBuffer(1,e.sampleRate*7,e.sampleRate),_=y.getChannelData(0),E=e.createBuffer(1,y.length,e.sampleRate),w=E.getChannelData(0),T=0,A=0;for(let F=0;F<_.length;F++){let H=Math.random()*2-1;Math.random()<69e-6&&(A=.25+Math.random()*.62),A*=.993,T=T*.975+H*.025,w[F]=T,_[F]=H*(.011+A)}o=e.createStereoPanner(),o.connect(e.destination),a=e.createStereoPanner(),a.connect(e.destination);function M(F,H=o){let V=e.createBufferSource();V.buffer=F,V.loop=!0;let Y=e.createGain();return Y.gain.value=0,V.connect(Y),Y.connect(H),V.start(),Y}t=M(y),n=M(E);let b=e.createBiquadFilter();b.type="lowpass",b.frequency.value=510,b.Q.value=1.4,b.connect(a),l=M(E,b);for(let F=0;F<10;F++)h.push(TM(e));f=e.createGain(),f.gain.value=0,f.connect(a),p=e.createBuffer(1,e.sampleRate,e.sampleRate);let I=p.getChannelData(0),D=0,L=0;for(let F=0;F<I.length;F++){let H=F/e.sampleRate,V=H<.49?H:H-.49,Y=(H<.49?107:91)+32*Math.sin(V*10)-48*V+3*Math.sin(94*V);D+=Math.PI*2*Y/e.sampleRate,L=.81*L+.19*(Math.random()*2-1);let B=Math.sin(Math.PI*Math.min(1,V/.34))**2,$=.13*Math.sin(D*2)+.21*Math.sin(D*4)+.08*Math.sin(D*5);I[F]=B*($*(.36+.64*Math.max(0,Math.sin(D)))+L*.34)}}function m(y=0,_=0){e&&(!y||!i()||document.hidden)&&l.gain.setTargetAtTime(0,e.currentTime,.08),e&&n.gain.setTargetAtTime(i()&&!document.hidden?_:0,e.currentTime,.11),e&&(!y||!i()||document.hidden)&&f.gain.setTargetAtTime(0,e.currentTime,.04),e&&t.gain.setTargetAtTime(i()&&!document.hidden?y:0,e.currentTime,.065)}document.addEventListener("visibilitychange",()=>m());function d(y,_,E,w,T){if(!e||(m(.045+.38/(1+y),.064*Math.max(0,Math.min(1,(3.4-y)/1.8))**2),!i()||document.hidden))return;let A=e.currentTime;function M(D,L,F){D.pan.setTargetAtTime(.81*(L*Math.cos(T)-F*Math.sin(T))/Math.max(1,Math.hypot(L,F)),A,.12)}if(M(o,-E,-3.2-w),M(a,5-E,-2-w),l.gain.setTargetAtTime((.016+.008*Math.sin(A*.48)+.005*Math.sin(A*.79))/(1+.13*Math.hypot(5-E,-2-w)),A,.32),A>c){for(let[D,L,F]of[[246,.18,3],[493,.14,2.3],[589,.073,1.6],[1011,.045,.7]]){let H=e.createOscillator(),V=e.createGain();H.frequency.value=D,V.gain.setValueAtTime(0,A),V.gain.linearRampToValueAtTime(L,A+.022),V.gain.exponentialRampToValueAtTime(1e-4,A+F),H.connect(V),V.connect(f),H.start(A),H.stop(A+F)}c=A+62+Math.random()*48}if(A>u){let D=e.createOscillator(),L=e.createGain();D.type="triangle",D.frequency.setValueAtTime(172,A),D.frequency.exponentialRampToValueAtTime(99+Math.random()*28,A+.41),L.gain.setValueAtTime(0,A),L.gain.linearRampToValueAtTime(.045,A+.11),L.gain.linearRampToValueAtTime(0,A+.49),D.connect(L),L.connect(t),D.start(),D.stop(A+.51),u=A+15+Math.random()*27}if(f.gain.setTargetAtTime(Math.max(.004,Math.min(.051,(y-4)*.006)),e.currentTime,.16),e.currentTime>=g&&y>7.5){let D=e.createBufferSource();D.buffer=p,D.playbackRate.value=.79+Math.random()*.29,D.connect(f),D.start(),g=e.currentTime+23+Math.random()*26}if(!_||A<r)return;let b=e.createBufferSource(),I=e.createStereoPanner();I.pan.value=s%2?.11:-.11,b.buffer=h[s++%h.length],b.playbackRate.value=.94+.1*Math.random(),b.connect(I).connect(e.destination),b.start(),r=A+.2}function v(y,_,E=!1){if(x(),!e||!i())return;let w=e.createBuffer(1,Math.ceil(e.sampleRate*.35),e.sampleRate),T=w.getChannelData(0),A=0;for(let b=0;b<T.length;b++){let I=b/e.sampleRate;A+=.23*(Math.random()*2-1-A);let D=Math.sin((104-_*11)*6.28*I+3*(1-Math.exp(-80*I)));T[b]=y?(D*.22+A*.45)*Math.exp(-21*I):A*.18*Math.sin(I*9)**2}let M=e.createBufferSource();if(M.buffer=w,M.playbackRate.value=1.1-_*.1,M.connect(e.destination),M.start(),E)for(let[b,I]of[392,493.88,587.33].entries()){let D=e.createOscillator(),L=e.createGain(),F=e.currentTime+.09+b*.08;D.frequency.value=I,L.gain.setValueAtTime(0,F),L.gain.linearRampToValueAtTime(.042,F+.012),L.gain.exponentialRampToValueAtTime(1e-4,F+.7),D.connect(L).connect(e.destination),D.start(F),D.stop(F+.71)}}return{start:x,volume:m,update:d,trial:v}}var yu=class extends ci{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Jd(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new cf(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new tf(t)}),this.register(function(t){return new nf(t)}),this.register(function(t){return new rf(t)}),this.register(function(t){return new sf(t)}),this.register(function(t){return new jd(t)}),this.register(function(t){return new of(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new lf(t)}),this.register(function(t){return new af(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new df(t)}),this.register(function(t){return new ff(t)})}load(e,t,n,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Di.extractUrlBase(e);o=Di.resolveURL(c,this.path)}else o=Di.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new zs(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===bg){try{o[nt.KHR_BINARY_GLTF]=new pf(e)}catch(h){r&&r(h);return}s=JSON.parse(o[nt.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new bf(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let h=s.extensionsUsed[u],f=s.extensionsRequired||[];switch(h){case nt.KHR_MATERIALS_UNLIT:o[h]=new Kd;break;case nt.KHR_DRACO_MESH_COMPRESSION:o[h]=new mf(s,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:o[h]=new gf;break;case nt.KHR_MESH_QUANTIZATION:o[h]=new xf;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function AM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Zd=class{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,u=new Ne(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Wt);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ya(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new $n(u),c.distance=h;break;case"spot":c=new xa(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),zi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Kd=class{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return rt}extendParams(e,t,n){let r=[];e.color=new Ne(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Wt),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,tt))}return Promise.all(r)}},jd=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Jd=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ge(a,a)}return Promise.all(s)}},Qd=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},ef=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},tf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Ne(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Wt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,tt)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},nf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},rf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ne().setRGB(a[0],a[1],a[2],Wt),Promise.all(s)}},sf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},of=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ne().setRGB(a[0],a[1],a[2],Wt),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,tt)),Promise.all(s)}},af=class{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},lf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:mn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},cf=class{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},uf=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},hf=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},df=class{constructor(e){this.name=nt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=r.byteOffset||0,c=r.byteLength||0,u=r.count,h=r.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,r.mode,r.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(p),u,h,f,r.mode,r.filter),p})})}else return null}},ff=class{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==Un.TRIANGLES&&c.mode!==Un.TRIANGLE_STRIP&&c.mode!==Un.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,p=[];for(let g of h){let x=new $e,m=new k,d=new rn,v=new k(1,1,1),y=new Ko(g.geometry,g.material,f);for(let _=0;_<f;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&d.fromBufferAttribute(l.ROTATION,_),l.SCALE&&v.fromBufferAttribute(l.SCALE,_),y.setMatrixAt(_,x.compose(m,d,v));for(let _ in l)if(_==="_COLOR_0"){let E=l[_];y.instanceColor=new ir(E.array,E.itemSize,E.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,l[_]);xt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),p.push(y)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},bg="glTF",ka=12,xg={JSON:1313821514,BIN:5130562},pf=class{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,ka),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==bg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-ka,s=new DataView(e,ka),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===xg.JSON){let c=new Uint8Array(e,ka+o,a);this.content=n.decode(c)}else if(l===xg.BIN){let c=ka+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},mf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=vf[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=vf[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],p=so[f.componentType];c[h]=p.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(h,f){r.decodeDracoFile(u,function(p){for(let g in p.attributes){let x=p.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}h(p)},a,c,Wt,f)})})}},gf=class{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},xf=class{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}},vu=class extends Ii{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=r-t,h=(n-t)/u,f=h*h,p=f*h,g=e*c,x=g-c,m=-2*p+3*f,d=p-f,v=1-m,y=d-f+h;for(let _=0;_!==a;_++){let E=o[x+_+a],w=o[x+_+l]*u,T=o[g+_+a],A=o[g+_]*u;s[_]=v*E+y*w+m*T+d*A}return s}},EM=new rn,yf=class extends vu{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return EM.fromArray(s).normalize().toArray(s),s}},Un={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},so={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},yg={9728:Gt,9729:nn,9984:bc,9985:Hs,9986:Zr,9987:Zn},vg={33071:ii,33648:er,10497:Pt},qd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},vf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ur={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},RM={CUBICSPLINE:void 0,LINEAR:Dr,STEP:Lr},Yd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function CM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new St({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:qn})),i.DefaultMaterial}function os(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function zi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function IM(i,e,t){let n=!1,r=!1,s=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(r=!0),h.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(r){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(s){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=h),s&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function PM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function LM(i){let e,t=i.extensions&&i.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+$d(t.attributes):e=i.indices+":"+$d(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+$d(i.targets[n]);return e}function $d(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function _f(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function DM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var NM=new $e,bf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new AM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);r=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&o<98?this.textureLoader=new Bt(this.options.manager):this.textureLoader=new va(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new zs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return os(s,a,r),zi(a,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())s(u,a.children[c])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){n.load(Di.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=qd[r.type],a=so[r.componentType],l=r.normalized===!0,c=new a(r.count*o);return Promise.resolve(new wt(c,o,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=qd[r.type],c=so[r.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=r.byteOffset||0,p=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,x,m;if(p&&p!==h){let d=Math.floor(f/p),v="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+d+":"+r.count,y=t.cache.get(v);y||(x=new c(a,d*p,r.count*p/u),y=new Or(x,p/u),t.cache.add(v,y)),m=new tr(y,l,f%p/u,g)}else a===null?x=new c(r.count*l):x=new c(a,f,r.count*l),m=new wt(x,l,g);if(r.sparse!==void 0){let d=qd.SCALAR,v=so[r.sparse.indices.componentType],y=r.sparse.indices.byteOffset||0,_=r.sparse.values.byteOffset||0,E=new v(o[1],y,r.sparse.count*d),w=new c(o[2],_,r.sparse.count*l);a!==null&&(m=new wt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let T=0,A=E.length;T<A;T++){let M=E[T];if(m.setX(M,w[T*l]),l>=2&&m.setY(M,w[T*l+1]),l>=3&&m.setZ(M,w[T*l+2]),l>=4&&m.setW(M,w[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let r=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(s.samplers||{})[o.sampler]||{};return u.magFilter=yg[f.magFilter]||nn,u.minFilter=yg[f.minFilter]||Zn,u.wrapS=vg[f.wrapS]||Pt,u.wrapT=vg[f.wrapT]||Pt,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Gt&&u.minFilter!==nn,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=r.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(f,p){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Lt(x);m.needsUpdate=!0,f(m)}),t.load(Di.resolveURL(h,s.path),g,void 0,p)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),zi(h,o),h.userData.mimeType=o.mimeType||DM(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[nt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Yn,jt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Fs,jt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(r||s||o){let a="ClonedMaterial:"+n.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return St}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],o,a={},l=s.extensions||{},c=[];if(l[nt.KHR_MATERIALS_UNLIT]){let h=r[nt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,s,t))}else{let h=s.pbrMetallicRoughness||{};if(a.color=new Ne(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Wt),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,tt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=bt);let u=s.alphaMode||Yd.OPAQUE;if(u===Yd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Yd.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==rt&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new ge(1,1),s.normalTexture.scale!==void 0)){let h=s.normalTexture.scale;a.normalScale.set(h,h)}if(s.occlusionTexture!==void 0&&o!==rt&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==rt){let h=s.emissiveFactor;a.emissive=new Ne().setRGB(h[0],h[1],h[2],Wt)}return s.emissiveTexture!==void 0&&o!==rt&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,tt)),Promise.all(c).then(function(){let h=new o(a);return s.name&&(h.name=s.name),zi(h,s),t.associations.set(h,{materials:e}),s.extensions&&os(r,h,s),h})}createUniqueName(e){let t=mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(a){return n[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return _g(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=LM(c),h=r[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=_g(new Qe,c,t),r[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?CM(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let p=0,g=u.length;p<g;p++){let x=u[p],m=o[p],d,v=c[p];if(m.mode===Un.TRIANGLES||m.mode===Un.TRIANGLE_STRIP||m.mode===Un.TRIANGLE_FAN||m.mode===void 0)d=s.isSkinnedMesh===!0?new $o(x,v):new Xe(x,v),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),m.mode===Un.TRIANGLE_STRIP?d.geometry=Hd(d.geometry,Aa):m.mode===Un.TRIANGLE_FAN&&(d.geometry=Hd(d.geometry,qs));else if(m.mode===Un.LINES)d=new jo(x,v);else if(m.mode===Un.LINE_STRIP)d=new Vr(x,v);else if(m.mode===Un.LINE_LOOP)d=new Jo(x,v);else if(m.mode===Un.POINTS)d=new si(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&PM(d,s),d.name=t.createUniqueName(s.name||"mesh_"+e),zi(d,s),m.extensions&&os(r,d,m),t.assignFinalMaterial(d),h.push(d)}for(let p=0,g=h.length;p<g;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return s.extensions&&os(r,h[0],s),h[0];let f=new ct;s.extensions&&os(r,f,s),t.associations.set(f,{meshes:e});for(let p=0,g=h.length;p<g;p++)f.add(h[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Et(Dn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new wn(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),zi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),o=r,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new $e;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Zo(a,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=r.channels.length;h<f;h++){let p=r.channels[h],g=r.samplers[p.sampler],x=p.target,m=x.node,d=r.parameters!==void 0?r.parameters[g.input]:g.input,v=r.parameters!==void 0?r.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",d)),l.push(this.getDependency("accessor",v)),c.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],p=h[1],g=h[2],x=h[3],m=h[4],d=[];for(let v=0,y=f.length;v<y;v++){let _=f[v],E=p[v],w=g[v],T=x[v],A=m[v];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let M=n._createAnimationTracks(_,E,w,T,A);if(M)for(let b=0;b<M.length;b++)d.push(M[b])}return new pa(s,void 0,d)})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=r.weights.length;l<c;l++)a.morphTargetInfluences[l]=r.weights[l]}),o})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=r.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(f,NM)});for(let p=0,g=h.length;p<g;p++)u.add(h[p]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(s.isBone===!0?u=new ks:c.length>1?u=new ct:c.length===1?u=c[0]:u=new xt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(s.name&&(u.userData.name=s.name,u.name=o),zi(u,s),s.extensions&&os(n,u,s),s.matrix!==void 0){let h=new $e;h.fromArray(s.matrix),u.applyMatrix4(h)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);return r.associations.has(u)||r.associations.set(u,{}),r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new ct;n.name&&(s.name=r.createUniqueName(n.name)),zi(s,n),n.extensions&&os(t,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(r.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)s.add(l[u]);let c=u=>{let h=new Map;for(let[f,p]of r.associations)(f instanceof jt||f instanceof Lt)&&h.set(f,p);return u.traverse(f=>{let p=r.associations.get(f);p!=null&&h.set(f,p)}),h};return r.associations=c(s),s})}_createAnimationTracks(e,t,n,r,s){let o=[],a=e.name?e.name:e.uuid,l=[];ur[s.path]===ur.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(ur[s.path]){case ur.weights:c=oi;break;case ur.rotation:c=ai;break;case ur.translation:case ur.scale:c=li;break;default:n.itemSize===1?c=oi:c=li;break}let u=r.interpolation!==void 0?RM[r.interpolation]:Dr,h=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let g=new c(l[f]+"."+ur[s.path],t.array,h,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=_f(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof ai?yf:vu;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function kM(i,e,t){let n=e.attributes,r=new Xt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(r.set(new k(l[0],l[1],l[2]),new k(c[0],c[1],c[2])),a.normalized){let u=_f(so[a.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new k,l=new k;for(let c=0,u=s.length;c<u;c++){let h=s[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],p=f.min,g=f.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),f.normalized){let x=_f(so[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}i.boundingBox=r;let o=new dn;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function _g(i,e,t){let n=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=vf[o]||o.toLowerCase();a in i.attributes||r.push(s(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});r.push(o)}return it.workingColorSpace!==Wt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),zi(i,e),kM(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?IM(i,e.targets,t):i})}function Mg(i,e,t){let n=new Bt;function r(c){let u=n.load("textures/"+c+".jpg");return u.wrapS=u.wrapT=Pt,u.anisotropy=4,u}t.normalMap=r("wood_normal"),t.normalScale.setScalar(.68),t.roughnessMap=r("wood_rough"),t.bumpMap=null;let s=r("rock_ao");s.channel=0;let o=new St({vertexColors:!0,map:r("rock_diff"),normalMap:r("rock_nor_gl"),roughnessMap:r("rock_rough"),aoMap:s,aoMapIntensity:.86});o.map.colorSpace=tt;let a=new St({vertexColors:!0,roughness:.44}),l=new St({vertexColors:!0,roughness:1,bumpMap:o.map,bumpScale:.002});new yu().load("textures/workshop.glb",({scene:c})=>{c.traverse(u=>{u instanceof Xe&&(u.material=u.name==="Gritstone"?o:u.name==="Clay"?a:l)}),i.add(c),e.visible=!1},void 0,()=>console.warn("Workshop masonry unavailable, retaining iron hood"))}function Sg({box:i,cyl:e,piece:t,timber:n,metal:r,iron:s,beam:o,oak:a,brick:l,rand:c,software:u,lit:h,halo:f}){let p=Math.PI;for(let m of[-1,1]){for(let d of[-4.24,4.26])for(let v of[m*1.74,m*5]){let y=Math.abs(v)>3?-m:m;i(v+y*.54,2.85,d,.168,1.42,.156,n,o,.014,0,-y*.79),i(v,3.34,d,.154,.149,.39,n,a,.012);for(let _ of[2.48,3.26])e(v,_,d,.027,.027,.29,n,a,p/2,0,9)}for(let d of[2])i(m*4.94,1.69,d,.185,3.39,.17,n,o,.012),i(m*4.51,2.82,d,.16,1.36,.14,n,o,.012,0,m*.78);for(let d=0;d<8;d++)i(m*(1.99+d*.178),1.21,4.47,.173,2.34,.081,n,d%3?o:a,.008);for(let d of[.42,1.98]){i(m*2.56,d,4.53,1.48,.104,.052,r,s,.009),e(m*1.82,d,4.52,.048,.048,.25);for(let v=0;v<6;v++)e(m*(1.99+.223*v),d,4.57,.023,.023,.036,r,8615015,p/2,0,8)}if(i(m*2.61,1.18,4.54,.124,1.86,.058,n,o,.009,0,-m*.72),m<0)for(let d of[1.08,2.96])i(3.36,d,-4.29,3.31,.155,.28,n,o,.013),i(5,d,-2.14,.28,.155,4.12,n,o,.013);i(3.33+m*.87,2.01,-4.29,.093,1.87,.14,n,o,.008),i(5,2.01,-2.12+m*.96,.13,1.87,.105,n,o,.009)}for(let m=0;m<17;m++){let d=1.92+m*.18;i(d,2.69,-4.26,.023,.48,.029,r,s,0,0,m%2?.39:-.39)}i(3.35,2.46,-4.29,3.28,.067,.13,n,o);for(let m of[1.52,2.12]){i(4.78,m,1.64,.42,.118,2.91,n,a,.012);for(let d of[.44,2.78])i(4.81,m-.18,d,.067,.41,.088,n,o,.007,0,-.81)}let g=new Rt(1.74,1.38,36,26),x=g.attributes.position;for(let m=0;m<x.count;m++){let d=x.getX(m),v=x.getY(m),y=Math.max(0,Math.abs(d)-.56);x.setXYZ(m,Math.sign(d)*(Math.min(.56,Math.abs(d))+.09*Math.sin(y*5))+.009*Math.cos(27*v),.74-y*.84+.015*Math.sin(21*d+2*Math.sin(v*5))+.007*Math.sin(39*v+5*d),-v+.022*Math.sin(9*d))}if(g.computeVertexNormals(),t(g,l,3625042,4.29,0,1.56),!u){for(let m of[-1,1]){let d=m*1.52,v=-2.04;for(let y=0;y<12;y++)t(new Yt(.041,.009,5,12).scale(.78,1.55,1),r,s,d,3.17-y*.102,v,0,y%2?1.48:.14);t(new Yt(.081,.014,7,18,4.85),r,s,d,1.905,v,0,.33,1.57)}for(let m of[-1,1]){for(let d=0;d<4;d++)i(4.11,.09+d*.119,2.9+m*.29,.92,.11,.04,n,o,.006),i(4.11+m*.44,.09+d*.119,2.9,.05,.11,.56,n,a,.006);for(let d of[-1,1]){i(4.11+m*.39,.27,2.9+d*.323,.076,.53,.038,n,a,.006);for(let v of[.09,.45])e(4.11+m*.39,v,2.9+d*.345,.014,.014,.014,r,s,p/2,0,7)}}for(let m=0;m<18;m++)t(new Yt(.221+m*.003,.013,5,28),n,m%2?a:o,3.59,.027+m*.023,-3.45,p/2);for(let m=0;m<16;m++){let d=m*p/8;i(3.59+.25*Math.sin(d),.22,-3.45+.25*Math.cos(d),.016,.44,.019,n,a,0,d,0,.13)}for(let m of[3.92,4.05,4.17]){let d=.11+c()*.14;e(m,.94+d/2,-3.4,.033,.041,d,l,16505244),e(m,.965+d,-3.4,.001,.014,.057,h,16767107),f(m,.965+d,-3.4,.24,16758360,.46)}}}function wg(i,e){let t={value:0};for(let[o,a]of[[2.18,.68],[3.26,1.37],[4.5,.72]]){let l=new Xe(new Rt(1,1),new Dt({side:bt,transparent:!0,depthWrite:!1,blending:ki,uniforms:{origin:{value:o},width:{value:a},time:t},vertexShader:`uniform float origin,width; varying vec2 v; varying float fade;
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
       }`}));l.frustumCulled=!1,i.add(l)}let n=new Qe,r=new ke(new Float32Array(72),3);n.setAttribute("position",r);let s=new si(n,new Yn({size:.59,map:e,transparent:!0,opacity:.12,color:11773082,depthWrite:!1}));return s.frustumCulled=!1,i.add(s),o=>{t.value=o;for(let a=0;a<24;a++){let l=(o*.39+a*.618)%1;r.setXYZ(a,(1-l*.64)*.75*Math.sin(a*5)+.1*Math.sin(o+l*7),1.02+l*1.34,-3.08-.31*l)}r.needsUpdate=!0}}function Tg({shadow:i,piece:e,software:t,box:n,cyl:r,timber:s,beam:o,oak:a,metal:l,iron:c,brick:u,brass:h,lump:f,rand:p}){let g=Math.PI;function x(d,v){i(d,v,3.6,1.95);for(let y of[-1,1]){for(let _ of[-1,1])n(d+.96*y,.43,v+_*.31,.125,.86,.125,s,o,.01),i(d+.96*y,v+_*.31,.51,.51);n(d,.73,v+y*.32,2.16,.17,.09,s,o),n(d+.96*y,.28,v,.1,.12,.81)}for(let y of[-1,1]){n(d+.731*y,.52,v,.082,.76,.094,s,o,.009,0,y*.72);for(let _=-2;_<=2;_++)r(d+.96*y,.932,v+_*.193,.013,.014,.005,l,c,0,0,8)}n(d,.22,v,2.11,.1,.11);for(let y=-2;y<=2;y++)n(d,.87,v+y*.193,2.32,.125,.19,s,a,.009);for(let y of[-1,1])r(d+.96*y,.74,v+.38,.025,.025,.04,l,c,g/2)}function m(d,v,y=1){if(i(d,v,1.46*y,1.46*y),!t){for(let _=0;_<20;_++){let E=new sr;E.moveTo(.36,0),E.bezierCurveTo(.45,.28,.45,.64,.36,.92),E.lineTo(.336,.92),E.bezierCurveTo(.426,.64,.426,.28,.336,0),E.closePath();let w=E.getPoints(5).map(A=>A.multiplyScalar(y)),T=new Ci(w,2,_*g/10,g/10-.006);e(T,s,[10777161,12158553,9856061,9066292,11631700][_%5],d,0,v)}for(let[_,E]of[[.09,.386],[.36,.428],[.57,.428],[.83,.386]]){r(d,_*y,v,(E+.011)*y,(E+.011)*y,.048*y,l,c,0,0,40);for(let w=0;w<10;w++)e(new Wr(.014*y),l,8681063,d+y*(E+.01)*Math.cos(.628*w),_*y,v+y*(E+.01)*Math.sin(.628*w))}for(let _=-3;_<=3;_++)n(d+_*.095*y,.91*y,v,.093*y,.029*y,2*y*Math.sqrt(.335**2-(_*.095)**2),s,o,.004);return}r(d,.23*y,v,.434*y,.369*y,.46*y,s,o,0,0,14),r(d,.69*y,v,.37*y,.434*y,.46*y,s,a,0,0,14);for(let _ of[.09,.36,.57,.84]){let E=(_>.2&&_<.7?.438:.398)*y;r(d,_*y,v,E,E,.062*y,l,c,0,0,14)}r(d,.923*y,v,.357*y,.357*y,.02,s,o)}x(-3.25,-3.65),x(3.25,-3.65),m(-4.45,-2.74),m(-4.34,-1.78,.84),x(3.73,2.9),n(3.73,.942,2.9,2.21,.014,.85,u,6104348);for(let d of[2.5,3.3])n(3.73,.952,d,2.2,.006,.014,l,h);for(let d of[1.52,2.12])n(4.99,d,1.63,.1,.125,2.95,s,o);n(-4.57,.87,.54,.78,.125,1.24,s,a);for(let d of[-4.83,-4.31])for(let v of[.04,1.05])n(d,.42,v,.09,.85,.09,s,o);n(-4.57,.65,.54,.75,.15,1.13,s,o);for(let d=0;d<4;d++)for(let v=0;v<5-d;v++){let y=-4.1+v*.19+d*.09,_=-3.53+p()*.15;r(y,1.02+d*.16,_,.097,.094,.67,s,o,g/2,0,9),r(y,1.02+d*.16,_+.338,.082,.082,.01,s,13345139,g/2,0,9)}for(let d of[-1,1])n(-2.76+d*.38,1.06,-3.61,.049,.26,.74),n(-2.76,1.06,-3.61+d*.36,.8,.26,.045);for(let d=0;d<35;d++)f(-3.03+p()*.54,1.19+p()*.1,-3.87+p()*.51,.104,.113,.098,u,p()<.5?3289907:6841185);for(let d=0;d<3;d++)n(-3.05,1.92+d*.33,-4.17,2.12,.137,.081,s,o);for(let d=0;d<7;d++){let v=-3.96+d*.282,y=1.95+p()*.25;r(v,y,-4.03,.022,.025,.7,s,a),n(v,y+.31,-4.03,.216,.131,.12,l,c,.015),r(v,2.25,-4.07,.015,.015,.19,l,h,g/2)}}function Fa(i){return()=>(i=i*16807%2147483647,i/2147483647)}function Ua(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"));let r=new Mn(n);return r.wrapS=r.wrapT=Pt,r.anisotropy=4,r}function Ag(){let i=Fa(321),e=Float32Array.from({length:65536},()=>i()-.5);function t(h,f,p){h*=p,f*=p;let g=Math.floor(h),x=Math.floor(f),m=g&p-1,d=g+1&p-1,v=(x&p-1)*256,y=(x+1&p-1)*256;return h-=g,f-=x,h=h*h*(3-2*h),f=f*f*(3-2*f),(e[m+v]*(1-h)+e[d+v]*h)*(1-f)+(e[m+y]*(1-h)+e[d+y]*h)*f}let n=Ua(512,512,h=>{let f=h.createImageData(512,512);for(let p=0;p<512*512;p++){let g=p%512/512,x=(p>>9)/512,m=t(g,x,4)*.4+t(g,x,8)*.3+t(g,x,16)*.19,d=t(g,x,32)*.2+t(g,x,64)*.16+t(g,x,128)*.22,y=(.68+m+d+t(g,x,256)*.27+(i()-.5)*.27)*255;f.data.set([y,y,y,255],p*4)}h.putImageData(f,0,0);for(let p=0;p<3300;p++){h.strokeStyle=i()<.5?"#140d0744":"#fff5dc27",h.lineWidth=i()*1.4;let g=i()*512,x=i()*512;h.beginPath(),h.moveTo(g,x),h.lineTo(g+4*i(),x+(i()-.5)*3),h.stroke()}}),r=new St({roughness:.84,vertexColors:!0}),s=new St({map:n,bumpMap:n,bumpScale:.004,roughness:.92,vertexColors:!0}),o=new St({bumpMap:n,bumpScale:.0015,roughnessMap:n,roughness:.69,metalness:.74,vertexColors:!0}),a=new Xr({vertexColors:!0}),l=new rt({vertexColors:!0}),c=Ua(128,128,h=>{let f=h.createRadialGradient(64,64,0,64,64,64);f.addColorStop(0,"#000f"),f.addColorStop(.46,"#000b"),f.addColorStop(1,"#0000"),h.fillStyle=f,h.fillRect(0,0,128,128)}),u=Ua(128,128,h=>{let f=h.createRadialGradient(64,64,0,64,64,64);for(let[p,g]of[[0,1],[.12,.65],[.36,.21],[.66,.06],[1,0]])f.addColorStop(p,"rgba(255,255,255,"+g+")");h.fillStyle=f,h.fillRect(0,0,128,128)});return{timber:r,brick:s,metal:o,flat:a,lit:l,shade:c,glow:u}}function Eg(i,e,t,n){let r={value:0},s=new Dt({transparent:!0,depthWrite:!1,blending:ki,side:bt,uniforms:{time:r},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 q;uniform float time;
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
 `});for(let o=0;o<3;o++){let a=new Xe(new Rt(1.65-o*.22,1.1-o*.23),s);a.position.set(e+.07*o,t+.55-o*.115,n+o*.19),a.rotation.y=(o-1)*.37,i.add(a)}return r}function Rg(i,e,t){let n=Fa(117),r=Math.PI*2,s=Math.PI,o=new Bt().load("textures/vale.png");o.colorSpace=tt,o.wrapS=er,o.repeat.x=4;let a=new Xe(new Ot(48,48,25,96,1,!0),new rt({map:o,side:zt,fog:!1}));a.renderOrder=12,a.position.y=2.1,i.add(a);let l=new Xe(new pn(63,32,24),new rt({color:11121076,side:zt,fog:!1}));l.renderOrder=13,i.add(l);let c=new Bt().load("textures/oak.png");c.colorSpace=tt;for(let[M,b,I]of[[-9,9,10],[10.5,13,12],[15,4,14],[-7,-13,14],[8,-14,11],[-12,-4,9],[-17,16,15],[5,21,16],[-5,19,11],[16,-11,14],[-19,6,15]]){let D=new Xe(new Rt(I,I),new rt({map:c,transparent:!1,alphaTest:.44,side:bt,color:14341311}));D.renderOrder=9,D.position.set(M,I*.47,b),D.rotation.y=Math.atan2(-M,4-b),i.add(D)}let u=Ua(1024,1024,M=>{M.fillStyle="#fff",M.fillRect(0,0,1024,1024),M.translate(512,512),M.scale(16,16);function b(I,D,L,F,H,V,Y=0){M.save(),M.translate(I,D),M.rotate(Y),M.filter="blur("+V+"px)",M.fillStyle="rgba(0,0,0,"+H+")",M.fillRect(-L/2,-F/2,L,F),M.restore()}b(0,1,10.7,10,.42,5),b(-1.32,2.83,10.7,8.6,.38,2);for(let I of[-4.8,-1.68,1.68,4.8])b(I-.51,5.52,.22,3.35,.52,1,.38);for(let I of[-1,1])b(I*3.13-.22,4.74,3.6,.93,.61,2),b(I*7.58,7.86,.63,7,.72,3),b(I*4.92,0,.68,9,.62,4);b(4.04,7.58,2.34,2.62,.65,4,-.38),b(4.38,7.1,2.2,1.22,.83,4,-.36),b(0,11.8,16,.81,.76,3);for(let[I,D]of[[-11,5],[12,7],[12,-4],[-3,16],[5,16],[-2,-12],[6,-12]])b(I-.8,D+1.37,8.6,7,.74,7),b(I,D,8.4,5.6,.52,4);for(let I=0;I<550;I++){let D=n()*26-13,L=n()*27-13;Math.abs(D)<5||Math.abs(D)<7&&L>6||(M.fillStyle="rgba(0,0,0,.12)",M.beginPath(),M.ellipse(D,L,n()*.88,n()*.4,0,0,r),M.fill())}}),h=[0,1,2,3,4].map(()=>({p:[],uv:[],c:[]})),f=[e("rough_woodDiffuse"),e("plastered_wall_03Diffuse"),e("reed_roof_04Diffuse"),e("old_stone_wallDiffuse"),null],p=k,g=new p(.56,.79,.24).normalize(),x=new p,m=0;function d(M,b,I){return new p(M*Math.cos(m)+I*Math.sin(m)+x.x,b,-M*Math.sin(m)+I*Math.cos(m)+x.z)}function v(M,b,I,D,L,F,H=1,V=1,Y=1){let B=h[M],$=new p().crossVectors(D.clone().sub(I),F.clone().sub(I)).normalize(),ie=.24+.92*Math.max(0,$.dot(g))+.1*$.y,W=new Ne(b).multiplyScalar(ie*(M===2?1:.81+n()*.32)),ae=n()*.8;for(let ce of[0,1,2,0,2,3]){let J=[I,D,L,F][ce],ne=(ce>1?Y:1)*(.6+.4*Math.min(1,Math.max(0,J.y*3)));B.p.push(J.x,J.y,J.z),B.uv.push(ae+(ce===1||ce===2?H:0),ce>1?V:0),B.c.push(W.r*ne,W.g*ne,W.b*ne)}}function y(M,b,I,D,L=5){let F=b.clone().sub(M).normalize(),H=new p().crossVectors(F,Math.abs(F.y)>.92?new p(0,0,1):new p(0,1,0)).normalize(),V=new p().crossVectors(F,H),Y=B=>H.clone().multiplyScalar(I*Math.cos(r*B/L)).addScaledVector(V,I*Math.sin(r*B/L));for(let B=0;B<L;B++){let $=Y(B),ie=Y(B+1);v(0,D,M.clone().add($),M.clone().add(ie),b.clone().add(ie),b.clone().add($),I*2.5,M.distanceTo(b)*.86)}}function _(M,b,I,D,L=1){x.set(M,0,b),m=D;let F=Math.round(I/.51),H=I/F;for(let V=0;V<=F;V++){let Y=V===0||V===F,B=L+.065+n()*.17,$=d(V*H,-.08,0),ie=d(V*H+n()*.13-.065,B,n()*.04);y($,ie,Y?.085:.043,9860183),y(ie,ie.clone().add(new p(.008,.05,0)),Y?.066:.031,12231556)}for(let V=0;V<Math.floor(L/.065);V++){let Y;for(let B=0;B<=F*2;B++){let $=d(B*H/2,.044+V*.065+.021*Math.sin(B*.7+V*.26)+n()*.012,.069*Math.cos(B*s/2+V*s)+n()*.015);Y&&y(Y,$,.026+n()*.012,[11242086,9728341,7691850,10389102][V%4],4),Y=$}}}_(-5,4.29,3.52,0,1.13),_(1.48,4.29,3.52,0,1.13),_(-7.6,4.31,2.6,0),_(5,4.31,2.6,0),_(7.6,4.3,7.26,-s/2,.86),_(-7.6,4.3,7.26,-s/2,.86),_(-7.6,11.56,15.2,0,.89),_(5.08,-4.22,4.27,-s/2,.86),_(-1,-7.2,9,0,.83);let E=[];function w(M,b,I,D,L){x.set(M,0,b),m=I;let F=6508609,H=2.25+L,V=($,ie,W,ae,ce,J,ne=.074)=>y(d($,ie,W),d(ae,ce,J),ne,F,6);for(let $=0;$<4;$++){m=I+$*s/2;let ie=$%2?2.09:D,W=$%2?D:2.09,ae=(ce,J,ne,xe,me,Te,Ie,ve=1)=>v(Te,Ie,d(ce,ne,me),d(J,ne,me),d(J,xe,me),d(ce,xe,me),(J-ce)*.48,(xe-ne)*.48,ve);ae(-ie,ie,0,.46,W,3,8747370),ae(-ie,ie,.46,H,W,1,13747365,.32);for(let ce of[-ie,-ie*.46,ie*.46,ie])V(ce,.15,W+.01,ce+.03,H,W);for(let ce of[.42,H-.19])V(-ie,ce,W+.01,ie,ce,W+.01);for(let ce of[-1,1])V(ie*ce,.54,W+.015,(ie-.77)*ce,H-.3,W+.015,.05);if($%2===0){let ce=$===0?-.62:.66;for(let ne=0;ne<7;ne++)ae(ce-.53+ne*.154,ce-.374+ne*.154,.02,1.9,W+.079,0,7230008);for(let ne of[.32,1.57,1.93])V(ce-.56,ne,W+.115,ce+.56,ne,W+.115,.044);for(let ne of[-1,1])V(ce+ne*.56,.02,W+.105,ce+ne*.56,1.96,W+.105);let J=ce<0?1.1:-1.1;ae(J-.43,J+.43,.94,1.73,W+.104,4,1972498);for(let ne=-2;ne<=2;ne++)V(J+ne*.15,.94,W+.149,J+ne*.15,1.73,W+.149,.021);for(let ne of[.91,1.75])V(J-.51,ne,W+.158,J+.51,ne,W+.158,.058)}}m=I;let Y=($,ie,W)=>d($,H-.12+W*2.67+.054*Math.cos($*1.6)+.03*Math.sin(ie*4),ie);for(let $ of[-1,1]){let ie=Y(-(D+.51),2.72*$,0),W=Y(D+.51,2.72*$,0),ae=Y(1.41-D,0,1),ce=Y(D-1.41,0,1);for(let[J,ne,xe,me]of $===1?[[ie,W,ce,ae],[W,Y(D+.51,-2.72,0),ce,ce]]:[[W,ie,ae,ce],[ie,Y(-D-.51,2.72,0),ae,ae]]){let ve=function(De,Ue){let N=J.clone().lerp(ne,De).lerp(me.clone().lerp(xe,De),Ue);return N.y+=.24-.117*Math.sin(s*Ue)+.035*Math.sin(N.x*4+N.z*2)*(1-Ue),N},Te=J.distanceTo(ne),Ie=Math.ceil(Te*3);for(let De=0;De<Ie;De++){let Ue=De/Ie,N=(De+1)/Ie,R=ve(Ue,0),le=ve(N,0);for(let O=0;O<5;O++){let ee=O/5,K=(O+1)/5,C=ve(Ue,ee),S=ve(N,ee),G=ve(N,K),te=ve(Ue,K),z=h[2],X=z.uv.length;v(2,O===4?11509884:11379854,C,S,G,te);for(let he of[C,S,G,C,G,te])z.uv[X++]=((he.x-J.x)*(ne.x-J.x)+(he.z-J.z)*(ne.z-J.z))/Te*.46,z.uv[X++]=.08+.73*(he===C||he===S?ee:K)}let Q=R.clone(),U=le.clone();Q.y-=.29,U.y-=.29,v(2,7098420,Q,U,le,R,.16,.15);for(let O=0;O<13;O++){let ee=n(),K=R.clone().lerp(le,ee),C=K.clone();C.y-=.19+n()*.21,C.x+=n()*.09-.045,C.z+=n()*.09-.045,v(4,11046240,C,C,K.clone().lerp(le,.143),K)}}y(J.clone().add(new p(0,.26,0)),me.clone().add(new p(0,.26,0)),.046,7820597)}}y(Y(1.41-D,0,1).add(new p(0,.23,0)),Y(D-1.41,0,1).add(new p(0,.23,0)),.158,10588270,8);let B=d(D*.35,H+3.02,.48);y(d(D*.35,H+1.24,.48),B,.18,7360571,8),E.push(B)}w(-3,16,s+.07,3.52,.12),w(5.4,16.1,s-.11,3.08,0),w(-11.85,6,1.45,3.3,.32),w(12.4,6,-1.46,3.66,.16),w(12.75,-4,-1.62,3.69,.02),w(4.1,-12,.09,4,.17),w(-5.22,-12.6,-.19,3.51,.04),x.set(0,0,0),m=0;for(let M=0;M<42;M++){let b=-5.46+M*.26,I=3.86+.037*Math.cos(M*.81);v(2,10453843,d(b,I,5.22),d(b+.27,I,5.22),d(b+.27,4.31,5.11),d(b,4.31,5.11),.147,.34);for(let D=0;D<13;D++){let L=b+n()*.26,F=d(L,I-.043-n()*.185,5.244);v(4,8874045,F,F,d(L+.026,I+.05,5.23),d(L,I+.05,5.23))}}x.set(4.46,0,7.07),m=-.36;for(let M of[-1,1]){let b=M*.91,I=d(b,.62,0);for(let D=0;D<24;D++){let L=(F,H)=>d(b,.62+H*Math.cos(F*r/24),H*Math.sin(F*r/24));y(L(D,.574),L(D+1,.574),.058,9069115),y(L(D,.624),L(D+1,.624),.017,3683638),D%2===0&&y(I,L(D,.57),.034,11371090)}y(d(b-.19,.62,0),d(b+.19,.62,0),.12,8872003,8),y(d(b*.66,.68,-1.01),d(b*.66,.147,2.19),.057,7360822);for(let D=0;D<5;D++){let L=.64+.133*D,F=M*(.538+D*.048);v(0,9596753,d(F,L,-.92),d(F,L,1.05),d(F+M*.04,L+.113,1.05),d(F+M*.04,L+.113,-.92),.88,.09),D<4&&v(0,9596494,d(-.565,L,M*.928),d(.565,L,M*.928),d(.62,L+.116,M*.928),d(-.62,L+.116,M*.928),.8,.08)}for(let D of[-.79,.79])y(d(.5*M,.53,D),d(.778*M,1.4,D),.046,7624254)}v(0,7951667,d(-.57,.61,-1),d(-.57,.61,1),d(.57,.61,1),d(.57,.61,-1)),y(d(-.94,.62,0),d(.94,.62,0),.082,5388072);for(let M=0;M<5900;M++){let b=n()*28-14,I=n()*26-13;if(!(Math.abs(b)<5.28&&I<4.21&&I>-4.83)&&(Math.abs(I-4.48)<.63&&Math.abs(b)>1.58||Math.abs(Math.abs(b)-7.6)<.57||Math.abs(I-11.56)<.81||Math.abs(b)>8||I<-6.8||I>11.2||I>5&&Math.abs(b)>3.4&&n()<.24)){let D=.06+n()**2*.32;for(let L=0;L<8;L++){let F=new p(b+n()*.16,-.01,I+n()*.17),H=F.clone().add(new p(.016+n()*.017,0,.014)),V=F.clone().add(new p(n()*.38-.14,D*(.54+n()*.78),n()*.27-.11));v(4,[7694389,7629108,10454337,6314029][L%4],F,H,V,V,1,1,2.05)}}}let T=e("brown_mud_02Diffuse");h.forEach((M,b)=>{let I=new Qe;for(let[L,F,H]of[["position",M.p,3],["color",M.c,3],["uv",M.uv,2]])I.setAttribute(L,new ke(F,H));let D=new rt({vertexColors:!0,map:f[b],side:bt});b<4&&(D.customProgramCacheKey=()=>"weather"+b,D.onBeforeCompile=L=>{L.uniforms.grit={value:T},L.vertexShader=`varying vec3 wPos;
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
 `)}),i.add(new Xe(I,D))});let A=E.flatMap((M,b)=>Array.from({length:12},(I,D)=>{let L=new Br(new nr({map:t,transparent:!0,depthWrite:!1,color:12695461}));return i.add(L),{p:M,k:b,i:D,o:L}}));return{shade:u,update(M){for(let{p:b,k:I,i:D,o:L}of A){let F=(D/12+M*.14+I*.13)%1;L.position.copy(b).add(new p(F*F*2+Math.sin(D+M)*.09,F*3.1,.11*Math.cos(D*M))),L.scale.setScalar(.86+3.61*F),L.material.opacity=.56*(1-F)}}}}function Cg({scene:i,software:e,timber:t,glow:n,rand:r,box:s,flat:o,lump:a,brick:l}){let c=Math.PI,u=new Bt;function h(A){let M=u.load("textures/"+A+".jpg");return M.wrapS=M.wrapT=Pt,M.anisotropy=e?1:6,M}t.map=h("rough_woodDiffuse"),t.bumpMap=t.map,t.bumpScale=.003;let f=new St({roughness:.94,map:h("old_stone_wallDiffuse"),vertexColors:!0});f.bumpMap=f.map,f.bumpScale=.009;let p=Rg(i,h,n),g=h("brown_mud_02Diffuse"),x=h("sparse_grassDiffuse");g.colorSpace=x.colorSpace=tt;let m=h("dirt_floorDiffuse"),d=h("dirt_floornor_gl");m.colorSpace=tt,m.repeat.set(13,13),d.repeat.copy(m.repeat);let v=new Rt(64,64,144,144);v.rotateX(-c/2);let y=v.attributes.position,_=[];for(let A=0;A<y.count;A++){let M=y.getX(A),b=y.getZ(A),I=Math.max(Math.min((M-1.75)*2,(-b-3.6)*1.1),Math.min((M-4)*1.2,(-b+.42)*2)),D=Dn.smoothstep(Math.max(I,b-3.9,Math.abs(M)-5,-b-4),-1.25,1.25),L=Math.exp(-.83*M*M-.52*(b+2.48)**2),F=.64+.16*Math.sin(3*M+b)*Math.cos(2*b)+r()*.16-L*.42,H=Math.exp(-.44*M*M-.46*(b+2.74)**2);_.push(F*(.169+D*.59)+H*.74,F*(.146+D*.66)+H*.22,F*(.133+D*.71)+H*.06),y.setY(A,-.006+r()*.009+D*.004*Math.sin(4*b+M))}v.computeVertexNormals(),v.setAttribute("color",new ke(_,3));let E=new rt({vertexColors:!0,map:m}),w={value:1};E.onBeforeCompile=A=>{A.uniforms.hearthLight=w,A.uniforms.grain={value:d},A.uniforms.sod={value:x},A.uniforms.mud={value:g},A.uniforms.ao={value:p.shade},A.fragmentShader=`uniform float hearthLight; uniform sampler2D grain,mud,sod,ao;
`+A.fragmentShader.replace("#include <map_fragment>",`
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
 `)};let T=new Xe(v,E);T.renderOrder=4,i.add(T);for(let A=0;A<780;A++){let M=r()*10-5,b=r()*8.7-4.35;if(!(Math.abs(M)<2.8&&Math.abs(b)<2.8&&r()<.88))if(r()<.48)s(M,.006,b,.005+r()*.008,.004,.06+r()*.18,o,r()<.5?11635530:8480311,0,r()*c);else{let I=.009+r()**3*.055;a(M,.003,b,I,I*.45,I*.71,l,r()<.65?6837056:3156261)}}return{yard:p,rubble:f,hearthLight:w}}var Oa=new k;function Fn(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Oa.copy(e),Oa[n]=0,Oa.normalize();let c=.5*o/(o+a),u=1-Oa.angleTo(i)/l;return Math.sign(Oa[t])===1?u*c:a/(o+a)+c+c*(1-u)}var _u=class extends qt{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new k,l=new k,c=new k(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,g=new k,x=.5/r;for(let m=0,d=0;m<u.length;m+=3,d+=2)switch(a.fromArray(u,m),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),u[m+0]=c.x*Math.sign(a.x)+l.x*s,u[m+1]=c.y*Math.sign(a.y)+l.y*s,u[m+2]=c.z*Math.sign(a.z)+l.z*s,h[m+0]=l.x,h[m+1]=l.y,h[m+2]=l.z,Math.floor(m/p)){case 0:g.set(1,0,0),f[d+0]=Fn(g,l,"z","y",s,n),f[d+1]=1-Fn(g,l,"y","z",s,t);break;case 1:g.set(-1,0,0),f[d+0]=1-Fn(g,l,"z","y",s,n),f[d+1]=1-Fn(g,l,"y","z",s,t);break;case 2:g.set(0,1,0),f[d+0]=1-Fn(g,l,"x","z",s,e),f[d+1]=Fn(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),f[d+0]=1-Fn(g,l,"x","z",s,e),f[d+1]=1-Fn(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),f[d+0]=1-Fn(g,l,"x","y",s,e),f[d+1]=1-Fn(g,l,"y","x",s,t);break;case 5:g.set(0,0,-1),f[d+0]=Fn(g,l,"x","y",s,e),f[d+1]=1-Fn(g,l,"y","x",s,t);break}}};function Ig({scene:i,fallback:e,hoodIron:t,software:n,piece:r,metal:s,iron:o,cyl:a,lit:l,box:c,halo:u,light:h,batches:f,streetStone:p,streetWood:g}){let x=Math.PI,m=k;function d(_,E,w){for(let T=E+.23;T<3.42;T+=.114)r(new Yt(.047,.009,5,10).scale(.73,1.6,1),s,o,_,T,w,0,T%.228<.114?0:x/2);a(_,E,w,.106,.106,.298,l,16763498);for(let T=0;T<6;T++)c(_+.112*Math.sin(T*x/3),E,w+.112*Math.cos(T*x/3),.018,.341,.018,s);a(_,E+.205,w,.052,.175,.131),a(_,E-.167,w,.142,.119,.058),u(_,E,w,.99,16755277,.53),h(_,E,w,16753232,1.64,4)}d(-2.33,2.34,-2.96),d(-1.87,2.54,3.26),i.add(new ma(12179455,14194018,.46)),h(3.59,2.2,-4.75,12902911,10.8,7),h(5.46,2.51,-1.18,12902911,9.8,7),h(0,2.24,5.43,16772559,17,7),h(-1.4,2.7,.7,16758132,1.32,4.8);let v=i.children.filter(_=>_.isPointLight),y={value:0};for(let[_,E]of f){let w=xu(E);if(_===p||_===g){let{position:M,normal:b,color:I}=w.attributes;for(let D=0;D<M.count;D++){let L=.46+.35*Math.min(1,M.getY(D)*.52)+.16*b.getZ(D)+.19*b.getY(D);I.setXYZ(D,L*I.getX(D),L*I.getY(D),L*I.getZ(D))}}E.forEach(M=>M.dispose());let T=_;if(n&&!_.isMeshBasicMaterial){let{position:M,normal:b,color:I}=w.attributes,D=new m,L=new m,F=new m;for(let H=0;H<M.count;H++){D.fromBufferAttribute(M,H),L.fromBufferAttribute(b,H);let V=.078+.004*L.y,Y=.073+.035*L.y,B=.079+.057*L.y;for(let $ of v){F.subVectors($.position,D);let ie=F.length();if(ie>=$.distance)continue;let W=Math.max(0,L.dot(F)/ie),ae=$.intensity*W*(1-(ie/$.distance)**4)**2/(x*Math.max(.05,ie**1.65));V+=$.color.r*ae,Y+=$.color.g*ae,B+=$.color.b*ae}I.setXYZ(H,V*I.getX(H),Y*I.getY(H),B*I.getZ(H))}_.map&&(_.map.anisotropy=1),T=new rt({map:_.map,vertexColors:!0})}n&&!_.isMeshBasicMaterial&&(T.onBeforeCompile=M=>{M.uniforms.pulse=y,M.vertexShader=`uniform float pulse;
`+M.vertexShader.replace("#include <color_vertex>",`
          #include <color_vertex>
          vec3 hearth = position - vec3(0.,1.26,-2.78);
          vColor.rgb *= 1. + pulse * exp(-.32*dot(hearth,hearth));`)}),(_===t?e:i).add(new Xe(w,T))}return y}function Pg(i,e=!1){let t=Fa(587),n=Math.PI,{timber:r,brick:s,metal:o,flat:a,lit:l,shade:c,glow:u}=Ag(),h=14394748,f=10253138,p=8880505,g=4736840,x=10778957,m=new Map;function d(N,R,le,Q,U,O,ee=0,K=0,C=0){let S=N.index?N.toNonIndexed():N,{position:G,normal:te,uv:z}=S.attributes,X=new Ne(le),he=[],de=t(),pe=t(),Oe=R===r;for(let fe=0;fe<G.count;fe++){let _e=G.getX(fe),Ce=G.getY(fe),Se=G.getZ(fe),be=Math.abs(te.getY(fe))>.65,He=Math.abs(te.getX(fe))>.65,Fe=N.parameters,et=Oe&&Fe?.depth>Math.max(Fe.width,Fe.height),q=Oe&&Fe?.height>Fe?.width,Me=He?Se:_e,oe=be?Se:Ce;z.setXY(fe,de+(Oe?(et?He?Ce:_e:q?Me:oe)*.69:Me*.41),pe+(Oe?(et?Se:q?oe:Me)*.37:oe*.41)),he.push(X.r,X.g,X.b)}S.setAttribute("color",new ke(he,3)),S.rotateZ(C),S.rotateX(ee),S.rotateY(K),S.translate(Q,U,O),m.has(R)||m.set(R,[]),m.get(R).push(S)}function v(N,R,le,Q,U,O,ee=r,K=h,C=0,S=0,G=0,te=0){d(C&&!(e&&ee===s&&C<=.025)?new _u(Q,U,O,1,C):new qt(Q,U,O),ee,K,N,R,le,te,S,G)}function y(N,R,le,Q,U,O,ee=o,K=g,C=0,S=0,G=16){d(new Ot(Q,U,O,G),ee,K,N,R,le,C,0,S)}function _(N,R,le,Q,U,O,ee=s,K=p){d(new aa(1,0).scale(Q,U,O),ee,K,N,R,le,0,t()*6,t()*.4)}function E(N,R,le,Q,U,O,ee=0){let K=new Xe(new Rt(U,O),new rt({map:N,side:bt,transparent:!0,depthWrite:!1}));return K.position.set(R,le,Q),K.rotation.y=ee,i.add(K),K}function w(N,R,le,Q,U=.012,O=.91){let ee=E(c,N,U,R,le,Q);ee.rotation.x=-n/2,ee.material.opacity=O}function T(N,R,le,Q,U,O){let ee=new Br(new nr({map:u,color:U,opacity:O,depthWrite:!1,blending:ki}));return ee.position.set(N,R,le),ee.scale.setScalar(Q),i.add(ee),ee}function A(N,R,le,Q,U,O){let ee=new $n(Q,U,O,1.65);return ee.position.set(N,R,le),i.add(ee),ee}let{yard:M,rubble:b,hearthLight:I}=Cg({scene:i,software:e,timber:r,glow:u,rand:t,box:v,flat:a,lump:_,brick:s}),D=[9985332,10053956,8606775,7557431,10713430],L=()=>D[Math.floor(t()*D.length)];for(let N of[-1,1]){for(let R=0;R<36;R++){let le=(R-17.5)*.29;if(N===1||le>1.66)continue;let Q=3.55+t()*.11;v(le,Q/2-.04,N*(4.46+t()*.034),.289,Q,.089,r,L(),0,0,(t()-.5)*.002)}for(let R=0;R<31;R++){let le=(R-15)*.29;N===1&&le<.04||v(N*(5.14+t()*.036),1.76,le,.29,3.65,.088,r,L(),0,n/2)}for(let R of[-5,-1.74,1.74,5])v(R,1.79,N*4.29,.222,3.65,.24,r,f,.009),w(R,N*4.29,1.05,1.17),N>0&&w(R-.24,3.46,.76,3.4,.013,.48),v(R,.145,N*4.29,.285,.31,.295,s,p,.025);for(let R of[-4.25,-.07,4.25])v(N*5,1.8,R,.235,3.65,.24,r,f,.014),v(N*4.52,2.92,R,.147,1.67,.169,r,f,.008,0,N*.79);v(0,3.38,N*4.25,10.4,.26,.25,r,f),v(N*5,3.38,0,.25,.26,9,r,f),v(-1.67,.24,-4.32,6.56,.14,.12,r,f),N<0&&w(0,N*4.34,17,2.45),w(4.8*N,0,2,12)}for(let N=-12;N<=12;N++)v(N*.46,3.74,0,.455,.1,10.32,r,L(),0,0,0,-.044);for(let N of[-4.25,-2,0,2,4.25])v(0,3.375+.044*N,N,10.4,.216,.22,r,f,.01);for(let N=-5;N<=5;N++)v(N,3.58,0,.13,.167,10.18,r,f,0,0,0,-.044);v(0,.37,-3.63,2.35,.76,1.51,b,6771781),v(0,1.44,-4.075,2.35,1.59,.42,b,2300952),v(0,.745,-3.53,2.68,.138,1.67,s,4800053,.024);for(let N of[-1.066,1.066])v(N,1.375,-3.635,.208,1.192,1.275,b,7690051),v(N,1.475,-3.03,.074,1.38,.074,o,g);let F=new ct,H=o.clone();i.add(F),e||Mg(i,F,r),Sg({box:v,cyl:y,piece:d,timber:r,metal:o,iron:g,beam:f,oak:h,brick:s,rand:t,software:e,lit:l,halo:T});let V=new Ot(.39,1,1.08,4,1,!1,n/4);V.scale(1.92,1,1.21),d(V,H,3550504,0,2.63,-3.62),v(0,2.073,-3.62,2.77,.149,1.763,H,g,.019),v(0,3.418,-3.62,1.06,.77,.685,H,2695972);for(let N=-1.27;N<1.34;N+=.19)y(N,2.072,-2.73,.018,.018,.034,H,8880506,n/2,0,8);for(let N=0;N<110;N++){let R=t()*1.86-.93,le=-2.88-t()*.47;_(R,.82+t()*.07,le,.1,.069,.081,t()<.32?l:s,t()<.5?14958344:4726806)}for(let N=0;N<90;N++){let R=t()*1.65-.825,le=-3.42+t()*.48;_(R,.865+t()*.035,le,.057,.024,.044,l,t()<.28?16759367:13184004)}if(!e)for(let N=0;N<150;N++){let R=(t()-.5)*2.83,le=-2.69+t()**2*1.38,Q=Math.abs(R)<1.47&&le<-1.84?.037:.005,U=.009+t()**4*.044;_(R,Q,le,U,.45*U,.74*U,s,t()<.28?11183258:2762274)}let Y=e?null:wg(i,u),B=Eg(i,0,.81,-3.26),$=A(0,1.26,-2.78,16742438,8,6),ie=T(0,1.18,-2.7,3.6,16737557,.58);w(0,-3.04,5,2.4),Tg({piece:d,software:e,shadow:w,box:v,cyl:y,timber:r,beam:f,oak:h,metal:o,iron:g,brick:s,brass:x,lump:_,rand:t});let W=-1.72,ae=.46;w(W,ae,2.2,1.8),w(W-.36,ae-.24,1.86,1.23,.013,.62),y(W,.325,ae,.38,.444,.65,r,f,0,0,13);for(let N of[.095,.58])y(W,N,ae,N<.4?.46:.404,N<.4?.46:.404,.054);v(W,.69,ae,.68,.126,.361,o,g,.024),v(W,.812,ae,.378,.23,.29,o,g,.03),v(W,.953,ae,.832,.179,.338,o,5855321,.028),v(W,1.055,ae,.876,.065,.342,o,11183521,.012),y(W-.62,.975,ae,.017,.145,.473,o,7367783,0,n/2),v(W+.45,.93,ae,.25,.134,.282,o,g,.02),v(W+.12,1.105,ae+.12,.066,.056,.58,r,h,.012,-.53),v(W+.22,1.158,ae-.057,.32,.138,.136,o,6380629,.016,-.53);for(let N=0;N<5;N++)for(let R=0;R<5-N;R++)y(-4.5+R*.38+N*.19,.19+N*.33,3.51,.19,.19,1+t()*.21,r,h,n/2,0,10);v(0,2.86,4.49,1.16,.57,.088,r,9657912,.012);for(let N of[-.442,.442]){v(N,3.21,4.459,.045,.36,.048,o,g);for(let R of[2.67,3.05])y(N,R,4.55,.024,.022,.04,o,9799028,n/2)}ne(0,2.875,4.553,.19,0),w(4.21,1.12,2.52,3.6),v(4.29,.392,1.12,1.32,.19,2.31,r,f,.027);for(let N of[-1,1])for(let R of[-1,1])v(4.29+N*.598,.34,1.12+R*1.08,.126,.681,.126,r,h,.019);v(4.29,.552,1.12,1.21,.231,2.17,s,14796193,.087),v(4.29,.696,.421,.94,.222,.491,s,15126954,.1,.062),v(4.29,.652,1.52,1.237,.125,1.374,s,6702388,.04);let ce=new rt({map:r.map,vertexColors:!0}),J=new rt({map:b.map,vertexColors:!0});i.background=new Ne(11381148),i.fog=new Ur(9602163,.017);for(let[N,R,le]of[[6.8,-7.73,.46],[7.72,-7.86,.38],[9.35,-.87,.49],[9.11,.04,.4],[1.48,-8.45,.46]]){w(N,R,1.83,1.68,.023,.7),y(N,.55*le,R,le,.83*le,1.1*le,ce,h),y(N,1.65*le,R,.83*le,le,1.1*le,ce,f);for(let Q of[.24,1,1.95])y(N,Q*le,R,(Q===1?1.01:.89)*le,(Q===1?1.01:.89)*le,.06,l,4470834)}for(let N=0;N<5;N++){let R=2.37+N%3*.75,le=N<3?.332:.98;v(R,le,-8.43,.721,.635,.619,ce,h);for(let Q of[-1,1])v(R,le+.269*Q,-8.1,.732,.073,.054,ce,f);v(R,le,-8.086,.818,.067,.041,ce,f,0,0,.658)}d(new Yt(.682,.05,7,44),ce,f,3.42,.69,-7.93,.18);for(let N=0;N<7;N++)v(3.42,.69,-7.93,.034,1.39,.036,ce,f,0,0,N*n/7,.18);y(3.42,.69,-7.93,.104,.104,.25,ce,h,n/2),w(3.13,-8.47,4.3,2.26,.023,.8);for(let N=0;N<350;N++){let R=1.69+t()*8.04,le=-4.7-t()*3.92,Q=.023+t()**3*.086;_(R,.002,le,Q,Q*.49,Q*.695,J,t()<.6?8546373:7693658)}for(let N=0;N<5;N++)d(new Yt(.162+N*.011,.011,6,22).scale(.79,1.82,1),r,15711864,-2.024,2.47,-3.993+N*.018,0,.21,N*.046);function ne(N,R,le,Q,U){let O=new Yt(Q,.024,6,26,n*1.52);O.scale(1,1.19,.48),O.rotateZ(n*.746+U),d(O,o,9801866,N,R,le),y(N,R+Q*1.01,le-.03,.017,.017,.132,o,g,n/2);for(let ee=0;ee<7;ee++){let K=U+n*(.84+.22*ee);y(N+Q*Math.cos(K),R+1.19*Q*Math.sin(K),le+.014,.009,.009,.004,a,1380622,n/2,0,6)}}v(-3.01,2.73,-4.177,2.55,.203,.119,r,h);for(let N=0;N<6;N++)ne(-4.02+N*.388,2.62,-4.044,.121+t()*.03,t()*.37-.18);for(let N of[-1.74,1.74])for(let R=0;R<2;R++)ne(N,1.59+R*.39,-4.109,.127,t()*.27-.145);v(-1.54,.079,-.586,.66,.128,.512,r,h);for(let N of[-1,1])v(-1.54+N*.312,.18,-.586,.04,.19,.51,r,f),v(-1.54,.18,-.586+N*.24,.635,.19,.042,r,f);for(let N=0;N<47;N++){let R=-1.74+t()*.4,le=-.73+t()*.31,Q=.153+N*.0019;y(R,Q,le,.01,.001,.137,o,8617073,0,n/2,6),y(R-.065,Q,le,.02,.02,.011,o,11182743,0,n/2,6)}w(-1.54,-.61,1.03,.93);for(let N=0;N<1;N++)v(3.98,.982+N*.092,-3.78,.396,.088,.48,s,[7613985,2572346,f,8274468][N],.016,N*.113);for(let N of[-1,1]){v(3.17+N*.161,.954,-3.42,.31,.046,.432,a,15390384,.008,0,N*.062);for(let R=0;R<10;R++)v(3.17+N*.161,.988,-3.57+R*.033,.172+t()*.059,.003,.006,a,f)}y(2.61,1.279,-3.65,.022,.028,.68,o,x),y(2.61,.97,-3.65,.114,.165,.075,o,x),v(2.61,1.57,-3.65,.674,.027,.034,o,x);for(let N of[-1,1]){let R=2.61+N*.27;y(R,1.21,-3.65,.144,.083,.056,o,x);for(let le of[-1,1])v(R+.053*le,1.4,-3.65,.008,.361,.008,o,x,0,0,le*.32)}let xe=Ig({fallback:F,hoodIron:H,scene:i,software:e,piece:d,metal:o,iron:g,cyl:y,lit:l,box:v,halo:T,light:A,batches:m,streetStone:J,streetWood:ce}),me=new Qe,Te=[],Ie=[];for(let N=0;N<300;N++)Te.push(t()*8-4,t()*3.5,t()*7-3.5),Ie.push(.85,.65,.31);me.setAttribute("position",new ke(Te,3)),me.setAttribute("color",new ke(Ie,3));let ve=new si(me,new Yn({size:.023,map:u,vertexColors:!0,transparent:!0,opacity:.62,depthWrite:!1}));i.add(ve);let De=new Qe,Ue=new ke(new Float32Array(135),3);return De.setAttribute("position",Ue),i.add(new si(De,new Yn({size:.016,color:16756039}))),N=>{Y?.(N),M.update(N),B.value=N;let R=document.querySelector("#working:not(:has(.dawn))")?1:0;ve.position.y=.13*Math.sin(N*.47);for(let le=0;le<45;le++){let Q=(N*(.5+.24*Math.cos(le))+le*.3351)%1;Ue.setXYZ(le,Math.cos(le*74)*.79+.065*Math.sin(N*3+le),.86+Q*(1+R*.6),-2.78-.14*Math.sin(le))}Ue.needsUpdate=!0,$.intensity=10.8+R*(4+3*Math.sin(N*10))+.64*Math.sin(12*N)+.42*Math.sin(18.4*N),$.intensity+=.88*Math.sin(6.3*N+Math.sin(4.9*N)),xe.value=$.intensity/8-1,I.value=$.intensity/9,ie.material.opacity=.56+.055*Math.sin(12*N)}}var oo=["Refine","Smelt","Trade","Forge","Rest"];var Mf=[...oo,"Guild poster","Market rates","Coffee & food","Display","Straw knight"],bu=[[-3.23,1.45,-3.52,-3.22,-2.13],[0,1.85,-3.1,0,-1.62],[3.28,1.55,-3.62,3.28,-2.18],[-1.74,1.32,.46,-1.72,1.85],[4.33,1.04,1.2,2.68,1.19],[-5.03,1.77,1.85,-3.42,1.85],[-5.02,1.95,-1.98,-3.16,-1.88],[-4.55,1.12,.53,-3.23,.55],[3.77,1.13,2.86,1.02,2.12],xn],UM=[[-4.33,-3.07,6,7],[3.08,5.8,5.78,8.17],[2.96,4.93,8.1,9.32],[-5.2,-1.88,-4.5,-3.09],[-5.2,-3.82,-3.45,-1.18],[-1.58,1.58,-4.5,-2.7],[1.9,4.6,-4.5,-3.1],[-2.64,-1.12,.02,.9],[-1.86,-1.21,-.85,-.33],[3.53,5.2,-.15,2.42],[-5,-2.48,3.07,4.5],[2.54,5,2.41,3.4],[-5,-4.16,-.09,1.17]];function Sf(i,e){let t=Math.abs(i)<4.56&&e>-3.78&&e<3.95,n=Math.abs(i)<1.2&&e>=3.9&&e<4.85,r=Math.abs(i)<7.26&&e>4.63&&e<11.22;return(t||n||r)&&!UM.some(([s,o,a,l])=>i>s-.22&&i<o+.22&&e>a-.22&&e<l+.22)}function FM(i,e,t,n){let s=[{x:i,z:e,prev:null}],o=new Set;for(let a=0;a<s.length;a++){let l=s[a];if(Math.hypot(l.x-t,l.z-n)<.15){let c=[{x:t,z:n}];for(let u=l;u.prev;u=u.prev)c.push(u);return c.reverse()}for(let c=-1;c<=1;c++)for(let u=-1;u<=1;u++){let h=l.x+.16*c,f=l.z+.16*u,p=Math.round(h/.16)*100+Math.round(f/.16);!o.has(p)&&Sf(h,f)&&(o.add(p),s.push({x:h,z:f,prev:l}))}}return[]}function Lg(i,e,t,n,r,s,o,a,l,c){i.innerHTML='<canvas id="walkCanvas" tabindex="0" aria-label="First-person workshop"></canvas><div class="edges"></div><div id="aim"></div><div id="stick"><div></div></div><div id="places"></div><button id="use"></button><div id="tips">WASD to walk &nbsp; \xB7 &nbsp; Mouse to look \xB7 Hold Alt for cursor &nbsp; \xB7 &nbsp; E to interact &nbsp; \xB7 &nbsp; H to hide labels</div>';let u=z=>document.getElementById(z),h=u("walkCanvas"),f=u("use"),p=u("stick"),g=Mf.map((z,X)=>{let he=document.createElement("button");return he.className="pin",he.id="walk"+X,he.textContent=z,he.onclick=()=>ee(X),u("places").append(he),he}),x,m,d,v,y,_,E,w=document.getElementById("scene").getContext("webgl2"),T=w?.getExtension("WEBGL_debug_renderer_info"),A=au(),M=!1,b,I=T&&/swiftshader|llvmpipe|software/i.test(w.getParameter(T.UNMASKED_RENDERER_WEBGL)),D=A==="low"||A==="auto"&&I,L=new k(-1.48,1.59,10.43),F=new k,H=0,V=-.202,Y=-.058,B=0,$=0,ie=.5,W=0,ae=0,ce=-1,J=[],ne=-1,xe=0,me=0,Te=null,Ie=!1,ve=!0,De=new Set,Ue=(z,X,he)=>Math.min(he,Math.max(X,z)),N=gg(s);function R(){Ie&&t()&&N.start()}document.addEventListener("pointerdown",R),document.addEventListener("keydown",R),u("sound").addEventListener("click",()=>{R(),N.volume()});function le(){if(!d||!h.clientWidth)return;let z=h.clientWidth,X=h.clientHeight;m.aspect=z/X,m.fov=Ue(89-17*z/X,56,82),m.updateProjectionMatrix(),d.setPixelRatio(Math.min(devicePixelRatio,1.55,Math.sqrt((D?61e4:M?33e5:165e4)/(z*X)))),d.setSize(z,X,!1),ve=!0}function Q(){x=new Fr,x.background=new Ne(2365713),x.fog=new Ur(3154204,.037),m=new Et(64,1,.038,78),d=new js({canvas:h,antialias:!D,powerPreference:"high-performance"});let z=d.extensions.has("EXT_color_buffer_float");M=!!(z&&!D&&(A==="high"||A==="auto"&&!matchMedia("(pointer: coarse)").matches)),z&&!D&&(x.environment=R0(d),x.environmentIntensity=.22),b=M?C0(d,m):X=>d.render(X,m),v=Pg(x,D),lg(x),y=og(x),_=ag(x,o,a),E=mg(x,m,i,o,a,l,N.trial,c),new ResizeObserver(le).observe(h),le()}function U(){i.classList.remove("steering"),ae=0,De.clear(),J=[],ne=-1,Te=null,xe=me=0,p.firstElementChild.style.transform=""}let O;function ee(z,X=void 0){if(!Ie)return;r(),U(),ne=z,O=X;let[,,,he,de]=bu[z];J=FM(L.x,L.z,he,de),J.length||(ne=-1,ve=!0)}function K(z){if(U(),document.pointerLockElement===h&&document.exitPointerLock(),z===9){if(!l())return;L.set(xn[3],1.59,xn[4]),V=0,Y=-.18,ve=!0,E.enter(O),O=void 0;return}e(z>=5?z+4:z)}function C(z,X){!Ie||!t()||n()||E.active||(J=[],ne=-1,V-=z*.0036,Y=Ue(Y-X*.0036,-1.24,1.27),ve=!0)}function S(){ce!==-1?K(ce):f.dataset.station&&ee(+f.dataset.station)}f.onclick=S;function G(){ce=-1;let z=1/0,X=h.clientWidth,he=h.clientHeight;for(let pe=0;pe<bu.length;pe++){let[Oe,fe,_e]=bu[pe],Ce=Math.hypot(Oe-L.x,_e-L.z);F.set(Oe,fe,_e).project(m);let Se=Ce<2.18,be=Math.abs(F.x)+Ce*.13;if(pe===9&&!l()){g[pe].hidden=!0;continue}Se&&F.z<1&&Math.abs(F.x)<1.18&&be<z&&(ce=pe,z=be);let He=g[pe];He.hidden=L.z>5&&pe!==0&&pe!==1&&pe!==9||pe===9&&(L.z<4.6||!l())||F.z>1||F.z<0||Math.abs(F.x)>.94||F.y>.84||F.y<-.88||ne>=0,He.hidden||(He.style.left=Ue((F.x+1)*X/2,48,X-48)+"px",He.style.top=Ue((1-F.y)*he/2,70,he-96)+"px")}ce>=0&&(g[ce].hidden=!0);let de=g.filter(pe=>!pe.hidden);for(let pe=0;pe<de.length;pe++)for(let Oe=0;Oe<pe;Oe++){let fe=de[pe],_e=de[Oe];Math.abs(parseFloat(fe.style.left)-parseFloat(_e.style.left))<106&&Math.abs(parseFloat(fe.style.top)-parseFloat(_e.style.top))<43&&(fe.style.top=parseFloat(_e.style.top)+46+"px")}f.hidden=ne<0&&ce<0,f.hidden||(f.textContent=ne>=0?"Walking to "+Mf[ne]+"\u2026":"E  \xB7  "+Mf[ce]),f.disabled=ne>=0}function te(z){if(!Ie)return;if($=requestAnimationFrame(te),!t()){U(),N.volume(),ve=!0,B=z;return}let X=Math.max(0,Math.min(J.length?.42:.12,(z-B)/1e3));B=z;let he=et=>Number(De.has(et)),de=he("d")-he("a")+xe,pe=he("s")-he("w")+me,Oe=L.x,fe=L.z,_e=!1,Ce=-1;if(D&&!E.active&&!ve&&!J.length&&!De.size&&!xe&&!me&&z-H<(n()?800:160))return;if(H=z,E.active){de+=he("arrowright")-he("arrowleft"),pe+=he("arrowdown")-he("arrowup");let et=X*(De.has("shift")?2.15:1.35)/Math.max(1,Math.hypot(de,pe)),q=Ue(Math.hypot(L.x-xn[0],L.z-xn[2])+pe*et,1.41,3.25);V=Ue(V+de*et/q,-.78,.78),L.x=xn[0]+q*Math.sin(V),L.z=xn[2]+q*Math.cos(V),Y=-Math.atan2(.29,q),_e=!!(de||pe)}else if(!n()){let et=he("arrowright")-he("arrowleft"),q=he("arrowdown")-he("arrowup");if((et||q)&&C(et*X*500,q*X*400),J.length){let[Me,,oe,ue,Re]=bu[ne],Ae=Math.hypot(L.x-ue,L.z-Re);ae=Math.min(1.9,ae+X*6,.55+Ae*2.6);let Ge=X*ae;for(;J.length&&Ge>0;){let yn=J[0],pr=Math.hypot(yn.x-L.x,yn.z-L.z);pr<=Ge?(L.x=yn.x,L.z=yn.z,Ge-=pr,J.shift()):(L.x+=(yn.x-L.x)*Ge/pr,L.z+=(yn.z-L.z)*Ge/pr,Ge=0)}let gt=J[Math.min(J.length-1,7)],It=Ue(1-Ae/1.8,0,1),ot=Math.atan2(L.x-Me,L.z-oe),an=gt?Math.atan2(L.x-gt.x,L.z-gt.z):ot,An=yn=>Math.atan2(Math.sin(yn),Math.cos(yn)),qa=an+An(ot-an)*It,Ya=[5,6].includes(ne)?.1:ne===7?-.4:ne===8?-.04:-.26,Qn=1-Math.exp(-X*6);V+=An(qa-V)*Qn,Y+=(-.12+(Ya+.12)*It-Y)*Qn,_e=!0,J.length||(Ce=ne)}else if(de||pe){let Me=X*(De.has("shift")?3.8:2.35)/Math.max(1,Math.hypot(de,pe)),oe=L.x+(de*Math.cos(V)+pe*Math.sin(V))*Me,ue=L.z+(pe*Math.cos(V)-de*Math.sin(V))*Me;Sf(oe,L.z)&&(L.x=oe),Sf(L.x,ue)&&(L.z=ue),_e=!0}}let Se=Math.hypot(L.x-Oe,L.z-fe),be=Math.floor(ie);ie+=Se/(De.has("shift")&&ne<0?1.04:.84);let He=Math.floor(ie)>be;W+=((Se>0?1:0)-W)*(1-Math.exp(-X*12));let Fe=.018*Math.sin(ie*Math.PI)*W;m.position.copy(L),m.position.x+=Fe*Math.cos(V),m.position.z-=Fe*Math.sin(V),m.position.y-=.024*Math.cos(ie*2*Math.PI)*W,m.rotation.set(Y,V,0,"YXZ"),m.updateMatrixWorld(),(_e||ve||Ce>=0)&&(G(),ve=!1),Ce>=0&&(K(Ce),ve=!0),N.update(Math.hypot(L.x,L.z+3.2),He,L.x,L.z,V),v(z*.001),y(z*.001),E.update(z),b(x)}return document.addEventListener("keydown",z=>{if(z.key==="Alt"&&i.classList.remove("steering"),document.getElementById("working")||!Ie||!t()||z.altKey||z.ctrlKey||z.metaKey)return;let X=z.key.toLowerCase();if(E.active){X==="escape"&&(U(),E.leave(),ve=!0),["w","a","s","d","arrowleft","arrowright","arrowup","arrowdown","shift"].includes(X)&&(z.preventDefault(),De.add(X));let he=[" ","r","f"].indexOf(X);he>=0&&(z.preventDefault(),z.repeat||E.swing(he));return}if(X==="h"&&!z.repeat&&!n()){i.classList.toggle("quiet");return}if(X==="j"&&!n()&&!z.repeat){K(-1);return}if(X==="escape"){U(),r();return}n()||["INPUT","SELECT"].includes(z.target.tagName)||(X==="e"&&!z.repeat&&ne<0&&ce>=0&&S(),["w","a","s","d","arrowleft","arrowright","arrowup","arrowdown","shift"].includes(X)&&(z.preventDefault(),De.add(X),ne=-1,J=[],ve=!0))}),window.addEventListener("keyup",z=>De.delete(z.key.toLowerCase())),window.addEventListener("blur",U),h.oncontextmenu=z=>{E.active&&z.preventDefault()},h.onpointerdown=z=>{if(E.active){E.swing(z.button===2?1:z.button===1?2:0);return}if(n()){r();return}h.focus(),h.setPointerCapture(z.pointerId),Te={id:z.pointerId,x:z.clientX,y:z.clientY}},i.onpointermove=z=>{if(document.pointerLockElement!==h){if(z.pointerType==="mouse"){let X=!z.altKey&&ne<0&&Ie&&t()&&!n()&&!E.active;i.classList.toggle("steering",X),X&&C(z.movementX,z.movementY);return}Te?.id===z.pointerId&&(C(z.clientX-Te.x,z.clientY-Te.y),Te.x=z.clientX,Te.y=z.clientY)}},i.onpointerleave=()=>i.classList.remove("steering"),h.onlostpointercapture=()=>Te=null,h.ondblclick=()=>{!E.active&&!n()&&ne<0&&h.requestPointerLock?.()?.catch?.(()=>{})},document.addEventListener("mousemove",z=>{document.pointerLockElement===h&&ne<0&&!z.altKey&&C(z.movementX,z.movementY)}),p.onpointerdown=z=>{p.setPointerCapture(z.pointerId),J=[],ne=-1,p.onpointermove(z)},p.onpointermove=z=>{if(!p.hasPointerCapture(z.pointerId))return;let X=p.getBoundingClientRect(),he=z.clientX-X.left-X.width/2,de=z.clientY-X.top-X.height/2,pe=Math.max(28,Math.hypot(he,de));xe=he/pe,me=de/pe,p.firstElementChild.style.transform="translate("+xe*27+"px,"+me*27+"px)"},p.onlostpointercapture=()=>{xe=me=0,p.firstElementChild.style.transform=""},{go:ee,exhibit(z){_?.(z)},set(z){E?.leave(),U(),N.volume(),cancelAnimationFrame($),Ie=z,z?(d||Q(),le(),ve=!0,B=performance.now(),$=requestAnimationFrame(te)):document.pointerLockElement===h&&document.exitPointerLock()},pause(){E?.leave(),document.pointerLockElement===h&&document.exitPointerLock(),U(),ve=!0}}}function Dg(i,e,t,n,r,s,o,a,l,c){let u=U=>document.getElementById(U),h=u("desk"),f=u("shop"),p=document.querySelector("main"),g=-1,x="",m=!1,d="",v=()=>!f.hidden&&!document.querySelector("dialog[open]:not(#working)"),y=Lg(u("world"),b,v,()=>m,E,l,vt,to,()=>e,t);function _(U){y.go(U)}function E(){m=!1,f.classList.remove("reading"),y.pause()}u("log").onclick=()=>m?E():b(),new MutationObserver(()=>{f.hidden&&y.set(!1)}).observe(f,{attributes:!0,attributeFilter:["hidden"]});let w=new Map;function T(U,O,ee=!0,K="",C="action"){let S="act"+w.size;return w.set(S,O),`<button data-act="${S}" ${K?'id="'+K+'"':""} class="${C}" ${ee?"":"disabled"}>${U}</button>`}let A=(U,O,ee="")=>T(U,O,!0,ee,"link"),M=1;function b(U=-1,O=""){M=1,y.pause(),m=!0,f.classList.add("reading"),g=U,x=O,le(),h.scrollTop=0}function I(U,O){return!U||d!==U?!1:(c.close(),Q(!0,O),!0)}function D(U,O=""){U&&(t(),n(330+Ye(e)*2),I(O,U)||(x=U,le(),h.scrollTop=0))}function L(){return'<hr><small>SUPPLIES</small><div class="bag">'+Ut.map((U,O)=>`<span><b>${e.stock[O]}</b> ${U}<div class="by">${ei(un(e)[O])}</div></span>`).join("")+"</div>"}function F(){return e.pending?.length?[3,"Resume your unfinished work. Materials are already paid."]:!o().locked&&e.items.some(U=>U.id&&U.type===0)?[5,"Choose Inspect beside your sword. Match the requested finish for 5 extra silver."]:e.stamina<10?[4,"Sleep at the cot to recover stamina and refresh daily salvage.","rest"]:!e.stock[1]&&e.stock[0]<2&&e.lootDay===e.day?[4,"Rest to refresh daily salvage.","rest"]:e.stock[1]?!e.stock[4]&&e.items.some(U=>!U.id)?e.stamina<16?[4,"Rest before smelting.","rest"]:[1,"Smelt a spare relic for metal and a design.","smelt"]:!e.practice&&!e.stock[2]?e.lootDay===e.day?[4,"Rest to refresh daily salvage.","rest"]:[2,"Collect ore with your daily salvage.","loot"]:!e.practice||Ye(e)<5&&e.stock[2]?[3,"Choose Forge \u2192 Tools and make nails. Reach Smithing 5 to choose your mark. You can sell nails later in Production.","nails"]:yr(e)&&!i.signature?[3,"Choose your mark, then trace the points or use the step button.","mark"]:nl(e)>0&&Ye(e)>=po(e)?[6,"Raise Endurance to keep gaining Smithing XP."]:Ye(e)<10||e.stock[4]<2?yr(e)&&Ye(e)<10&&e.stock[2]?[3,"Make nails at Tools to reach Smithing 10 for your first dagger.","nails"]:e.stock[3]>=2?[0,"Refine two crude iron into wrought iron.","ref2"]:e.stock[2]?[0,"Refine one iron ore into crude iron.","ref1"]:e.lootDay===e.day?[4,"Rest to refresh daily salvage.","rest"]:[2,"Collect daily salvage for ore and spare metal.","loot"]:e.stamina<Mr?[4,"Rest before starting a piece.","rest"]:[3,Ye(e)<100?"Start with a dagger. Choose a style for each part. Work up to harder designs and raise Endurance in Perks.":"Choose four sword parts. After hammering, quench in the gold band and finish grinding."]:e.stock[0]>=2?[0,"Turn two hardwood into charcoal at Refine.","ref0"]:[2,"Collect daily salvage for more hardwood.","loot"]}function H(){let U=o(),[O,ee,K]=F();d=i.count===0&&(!i.signature||Ye(e)<10)?K??"":"";let S=O>=5?()=>b(O):()=>_(O),G=U.locked?"<p>Complete village orders to reach "+U.required+" renown.</p>":"<small>"+U.client+" \xB7 "+U.title+"</small><p>\u201C"+U.brief+'\u201D</p><div class="by">Signed sword \xB7 Smithing 100 \xB7 '+["Moonsteel","Midnight","River mist"][U.finish]+" earns 5 extra silver</div>",te=e.pending?.[0],z=te?T("Resume "+te.stage+" \xB7 "+e.pending.length+" \xD7 "+$t[te.type],()=>c.resume(),c.canResume(),"resume","primary")+T("Scrap unfinished work \xB7 no material refund",()=>{confirm("Discard unfinished work? All committed materials will be lost.")&&(c.scrap(),D("Work scrapped \xB7 no materials returned"))},!0,"scrap")+(c.canResume()?"":T("Rest to recover stamina",()=>_(4))):"";if(g>=0&&g!==O)return"";let X=T((O>=5?"Open ":"Walk to ")+[...oo,"Inventory","Perks"][O]+" \u2192",S,!0,"next"),he="<p>"+ee+"</p>"+(te?z:g===O?"":X);if(g>=0)return he;let de="<small>Next step</small>"+he;return x||te||!i.count&&e.xp>0?de+"<hr>"+G:G+"<hr>"+de}function V(){return'<small>WALK TO</small><div class="two">'+oo.map((U,O)=>T(U,()=>_(O),!0,"visit"+O)).join("")+'</div><div class="milestone">'+sl(e)+"<br>Renown "+e.shift.rep+" \xB7 "+yo(e)+"</div>"+T(Ye(e)<30&&!xi(e).length?"Visitors arrive at Smithing 30":"Village orders \xB7 "+xi(e).length,()=>b(8),!0,"orders")+T("Production & staff",()=>b(7),!0,"staff")+'<div class="two">'+T("Guild poster",()=>_(5),!0,"visitPoster")+T("Market rates",()=>_(6),!0,"visitMarket")+T("Coffee & food",()=>_(7),!0,"visitFood")+T("Display",()=>_(8),!0,"visitDisplay")+"</div>"+T("Yard \xB7 Straw knight",()=>_(9),!0,"visitKnight")+L()}function Y(){return'<div class="by">Smithing '+Ye(e)+" \xB7 "+e.stamina+" stamina</div>"}let B=(U,O,ee)=>ol(e,U,O,n,ee),$=ug(i,T,D,b,B,()=>_(3));function ie(){if(!v()||Cn||e.pending?.length||Ye(e)<30||document.hidden)return;let U=e.shift,O=xi(e).find(S=>!S.due&&!S.seen);if(!O||U.visitDay===e.day)return;y.pause();let ee=document.createElement("dialog");ee.id="visitor";let K={},C=(S,G,te,z)=>(K[z]=G,'<button id="'+z+'" class="'+(z.startsWith("accept")?"primary":"sub")+'">'+S+"</button>");ee.innerHTML="<small>A VISITOR AT THE SMITHY</small><br>"+$.orders(O,C)+'<button id="later" class="sub">Review later in the journal</button>',document.body.append(ee),ee.onclose=()=>ee.remove(),ee.onclick=S=>{let G=S.target.id;(G==="later"||K[G])&&(ee.close(),ee.remove(),K[G]&&(b(8),K[G]()))},ee.showModal(),O.seen=!0,U.visitDay=e.day,t(),n(580)}function W(){return"<p>One serving of each per day. Stamina stops at 100.</p>"+zu.map((U,O)=>{let ee=e.shift.meals?.[O]===e.day;return T(U.name+" \xB7 "+U.price+' silver<div class="by">'+(ee?"Back tomorrow":"+"+U.gain+" stamina")+"</div>",()=>D(Jf(i,O)),!ee&&e.stamina<100&&i.silver>=U.price,"meal"+O)}).join("")+T("Return to work",E)}function ae(){return[!1,!0].map(U=>"<small>"+(U?"Dagger table":"Wall rack")+"</small>"+(gu(e.items,U).map(O=>'<p class="stockLine">'+c.image(O)+O.name+" \xB7 #"+O.id+" \xB7 "+O.value+" silver</p>").join("")||"<p>Space for five pieces.</p>")).join("<hr>")+T("Inspect stock",()=>c.open(!0))}let ce=performance.now(),J=0;function ne(){u("log").textContent="Day "+e.day+" \xB7 "+hs(e)+" \xB7 Journal",u("world").style.filter="brightness("+(e.shift.minute<360||e.shift.minute>=1260?.57:e.shift.minute>=1020?.8:1)+")",u("deskTime")&&(u("deskTime").textContent="D"+e.day+" \xB7 "+hs(e).slice(0,5)),u("queue")&&(u("queue").textContent=Vd(e))}setInterval(()=>{let U=performance.now(),O=(U-ce)/1e3;ce=U;let ee=Ht(e);if(i.loading||ie(),i.loading||c.running()||document.querySelector("#working .dawn")||document.hidden||Cn!==e&&!ee.queue.length)return;let K=ee.queue.length,C=e.day;if(qi(i,O),(C!==e.day||K!==ee.queue.length||U-J>1e3)&&(J=U,t(),f.hidden&&(C!==e.day||K!==ee.queue.length)&&c.refresh(),!f.hidden&&(C!==e.day||K!==ee.queue.length))){let S=h.querySelector(".scrollDesk")?.scrollTop||0;le(),h.querySelector(".scrollDesk").scrollTop=S}ne()},200),window.addEventListener("pagehide",()=>{!i.loading&&e.shift?.queue.length&&t()});function xe(){return'<small>Batch size</small><div class="row">'+Array.from({length:10},(U,O)=>T((M===O+1?"\u25C6":"")+(O+1),()=>{M=O+1,le()},!0,"batch"+(O+1),"link")).join("")+"</div>"}function me(){return Y()+xe()+Fu(e).map(([[U,O],[ee,K],C],S)=>{let G=mo(e,10)*M,te=ti(e,S?S<4?3.5:5:2.5)*M,z=vr(e)>=C&&e.stock[U]>=O*M&&(!S||e.stock[1]>=M)&&il(e)>=G;return T(O*M+" "+Ut[U]+" \u2192 "+K*M+" "+Ut[ee]+(S===7?" + "+M+" crude iron":"")+'<div class="by">'+(vr(e)<C?"Requires Smithing "+C:(S?M+" charcoal \xB7 ":"")+G+" stamina \xB7 "+te.toFixed(1)+"s")+"</div>",()=>B("Refining "+Ut[ee],te,()=>{let X=[],he=e.xp;for(let de=0;de<M;de++){let pe=xr(Ye(e),C).q;if(!Gf(e,S))break;Hi(e,ee,K,pe),S===7&&Hi(e,3,1,pe),X.push(pe)}D(ei(X)+" \xB7 +"+(e.xp-he)+" XP \xB7 "+K*X.length+" "+Ut[ee],"ref"+S)}),z,"ref"+S)}).join("")+L()}function Te(){return Y()+xe()+"<p>Choose the first piece. The batch consumes the listed pieces in order.</p>"+(e.items.map((U,O)=>{let ee=e.items.slice(O,O+M),K=ee.reduce((S,G)=>S+ti(e,3+G.tier*.55),0),C=mo(e,16)*M;return T(ee.map(S=>S.name+(S.id?" #"+S.id:"")).join(" + ")+'<div class="by">'+M+" charcoal \xB7 "+C+" stamina \xB7 "+K.toFixed(1)+"s</div>",()=>B("Salvage \xB7 "+U.name,K,()=>{let S=[],G=[];for(let te of ee){let z=xr(Ye(e),te.tier*5).q,X=Wf(e,O);if(!X)break;S.push(z),G.push(X),Hi(e,te.id?3+te.tier:Math.max(4,te.tier+2),2,z)}D(ei(S)+" \xB7 "+G.join(" / "),"smelt")}),ee.length===M&&e.stock[1]>=M&&il(e)>=C,"smelt"+O)}).join("")||"<p>No salvage. Visit Trade.</p>")+L()}function Ie(U){let O=i.silver-U;return O<0?-O+" silver short":O+" silver left"}function ve(){return(e.shift.tools?"":T("Improve bench \xB7 45 silver \xB7 10% faster routine work",()=>{i.silver-=45,e.shift.tools=!0,D("Bench improved")},i.silver>=45))+T("Sell from stock \u2192",()=>c.open(!0),!0,"tradeStudio")+T("Collect salvage \xB7 Free daily",()=>{let U=(e.day-1)%$t.length,O=Math.min(5,2+Math.floor(Ye(e)/20));e.items.push({type:U,tier:O,name:"Salvaged "+$t[U]}),e.stock[0]+=4,e.stock[2]+=2,e.lootDay=e.day,D("+4 hardwood \xB7 +2 ore \xB7 "+$t[U],"loot")},e.lootDay!==e.day,"loot")+[0,2,1].map(U=>{let O=[3,5,4][U];return T("Buy 4 "+Ut[U]+" \xB7 "+O+' silver<div class="by">'+e.stock[U]+" in stock \xB7 "+Ie(O)+"</div>",()=>{i.silver-=O,qi(i,1),e.stock[U]+=4,D("Bought 4 "+Ut[U]+" \xB7 \u2212"+O+" silver")},i.silver>=O,"buy"+U)}).join("")+(e.helper?"<p>Mira \xB7 "+e.energy+" stamina</p>":T('Hire a charcoal burner \xB7 30 silver<div class="by">'+Ie(30)+"</div>",()=>{i.silver-=30,e.helper=!0,D("Mira hired \xB7 Open Production to assign work")},i.silver>=30,"hire"))+L()}function De(){let U=T("Open forge \u2192",()=>c.open(!1),!0,"forgeStudio","primary"),O=T("Tools \xB7 Nails & horseshoes",()=>c.open(!1,0),!0,"openTools")+T("Production & staff",()=>b(7));return yr(e)?(i.signature?"":T("Choose your mark",s,!0,"stamp","primary"))+U+O+L():U+O+"<p>Make nails and reach Smithing 5 to sign your mark. First dagger at 10.</p>"+L()}function Ue(){return $.bed()}function N(){return T(e.shift.goods[0]+" nails \xB7 "+e.shift.goods[1]+" horseshoes \u2192",()=>b(7))+T("Browse stock in 3D \u2192",()=>c.open(!0),!0,"stockStudio","primary")+(e.items.map((U,O)=>'<p class="stockLine">'+c.image(U)+U.name+" \xB7 Tier "+U.tier+(U.id&&U.parts?" \xB7 #"+U.id+' <b class="testStatus">'+fu(U)+"</b>":"")+(U.id===e.equipped?" \xB7 Equipped":"")+'</p><div class="row">'+(U.id&&U.parts?A(no(U)===3?"Practice":no(U)?"Continue test":"Test",()=>y.go(9,U.id),"testPiece"+U.id):"")+(U.id&&!U.type?A("Inspect",()=>r(U),"inspect"+O):"")+(U.id?A(U.id===e.equipped?"Unequip":"Equip",()=>{e.equipped=e.equipped===U.id?null:U.id,D("Loadout updated")}):"")+A("Sell \xB7 "+(U.value||5),()=>{_r(e,O),i.silver+=U.value||5,D("Sold "+U.name)},"sell"+O)+A("Smelt \u2192",()=>_(1))+"</div><hr>").join("")||"<p>No weapons in stock.</p>")+L()}function R(){return"<p>"+sl(e)+"</p><p>Endurance "+e.end+" \xB7 +"+e.end*10+"% XP<br>Learning limit "+po(e)+" \xB7 "+e.xp+" XP</p>"+T("Raise Endurance \xB7 "+nl(e)+" points",()=>{e.end++,D("Learning limit raised")},nl(e)>0,"raise")+'<div class="by">Earn a point every 15 levels. Nails train to 10, horseshoes to 25. Forged designs train 50 levels past their requirement.</div>'+Hf.map(([U,O,ee])=>"<p>"+(Ye(e)>=U?"\u2713 ":"")+U+" \xB7 "+O+'</p><div class="by">'+ee+"</div>").join("")+(e.helper?"<p>Mira \xB7 Smithing "+Math.floor(e.helperXP/10)+" \xB7 "+e.energy+" stamina</p>":"")}function le(){w.clear(),Ht(e),ne(),f.hidden||y.exhibit(e.items),f.dataset.station=String(g),u("meters").innerHTML=A("Smithing "+Ye(e)+" \u203A",()=>b(6),"skills")+'<span>Stamina <span class="bar"><div style="width:'+e.stamina+'%"></div></span>'+e.stamina+"</span><span>"+i.silver+" silver</span>"+A("Inventory ("+e.items.length+")",()=>b(5),"bag");let U='<div id="funds"><b id="balance">'+i.silver+" silver</b><span>"+e.stamina+' stamina</span><span id="deskTime">D'+e.day+" \xB7 "+hs(e).slice(0,5)+"</span>"+T("\xD7 Close",E,!0,"shut","link")+"</div>",O=g<0?"":"<small>DAY "+e.day+" \xB7 SMITHING "+Ye(e)+" \xB7 "+e.xp+" XP</small><h1>"+[...oo,"Inventory","Perks","Production","Village orders","Guild poster","Market rates","Coffee & food","Finest stock"][g]+"</h1>",ee=g<0?V():[me,Te,ve,De,Ue,N,R,$.staff,$.orders,()=>'<img style="width:100%" src="'+zd+'" alt="Ye Smith\u2019s Calling \xB7 A guide to the trade">',()=>'<img style="width:100%" src="'+Od+'" alt="Market rates by quality in silver">',W,ae][g](),K='<div class="resources">'+Ut.map((C,S)=>'<span title="'+C+" \xB7 "+ei(un(e)[S])+'">'+ro(S)+e.stock[S]+"</span>").join("")+"</div>";u("purse")?.remove(),f.insertAdjacentHTML("beforeend",'<div id="purse"><div class="milestone">'+(Ye(e)<30?"Visitors at Smithing 30 \xB7 "+Ye(e)+" / 30":sl(e))+"</div>"+K+"</div>"),h.innerHTML=U+K+'<div class="scrollDesk"><div class="row deskNav">'+A("Overview",()=>b())+A("Inventory",()=>b(5))+A("Perks",()=>b(6))+(i.signature?A("Mark",s):"")+"</div><hr>"+O+(a()?"":"<p>Session only \xB7 Storage unavailable</p>")+(x?'<div role="status" id="notice">'+x+"</div>":"")+(g<0?$.bed(!0):"")+'<div id="advice">'+H()+"</div>"+(g>=0&&g<=3&&(g===3?e.stamina:il(e))<Mr?T("Low stamina \xB7 Walk to rest",()=>_(4)):"")+ee+"</div>",document.querySelectorAll("#shop [data-act]").forEach(C=>C.onclick=w.get(C.dataset.act))}function Q(U=!1,O=""){let ee=f.hidden;if(f.hidden=!1,p.hidden=!0,x="",E(),y.set(!0),U)return b(-1,O);ee&&g>=0?b(g):le()}return Object.assign(Q,{follow:I})}var Ve=i=>document.getElementById(i),On=Ve("scene"),jn=Ve("panel"),Tu=document.querySelector("dialog"),Ng=document.querySelector("article"),Tf=new Fr,Mu=new wn(-6,6,4,-4,.1,1e4);Mu.position.z=5e3;Tf.add(vt);var Au=new js({canvas:On,alpha:!0,antialias:!0});Au.setPixelRatio(Math.min(devicePixelRatio,2));var Jn=1,Eu=.095,Ru=0,pi,Tn,kg,as,Af=0,co=0,ls=0,Ug=0,lo=new Map;function dr(){vt.rotation.set(Eu,Ru,kg,"ZYX"),vt.scale.setScalar(as*Jn);let i=new k(Af,0,0).applyQuaternion(vt.quaternion).multiplyScalar(-as*Jn);vt.position.set(i.x+co,i.y+ls+Tn*.015,0),Au.render(Tf,Mu),Ve("zoom").textContent=Math.round(Jn*100)+"%",Ve("hint").textContent=Jn>1?"Drag to pan":"Drag to rotate"}function Cu(i,e){Jn=e,Af=i,co=ls=Ru=0,Eu=.095,dr()}function mi(){uu.value=0,Ve("light").value=0,Cu(0,1)}function Ef(){if(!On.clientWidth)return;pi=On.clientWidth,Tn=On.clientHeight;let i=!Ve("atelier").hidden&&!Ve("heat"),e=i&&[1,2,4].includes(Ug),t=i?Math.max(0,Tn-(e?185:155))*(e?.43:.72):Tn*.59,n=e?Math.min(pi*.78,Math.max(Tn-110,80)*2.35):pi*.83;kg=-Math.atan2(t,n),as=Math.hypot(t,n)/10,Au.setSize(pi,Tn,!1),Object.assign(Mu,{left:-pi/2,right:pi/2,top:Tn/2,bottom:-Tn/2}),Mu.updateProjectionMatrix(),dr()}new ResizeObserver(Ef).observe(On);function Ga(i,e=pi/2,t=Tn*.485){let n=Math.max(1,Math.min(10,Jn*i));co=(co-e+pi/2)*n/Jn+e-pi/2,ls=(ls+t-Tn*.485)*n/Jn-t+Tn*.485,Jn=n,n===1&&(Af=co=ls=0),dr()}Ve("minus").onclick=()=>Ga(.8);Ve("plus").onclick=()=>Ga(1.25);Ve("reset").onclick=mi;Ve("blade").onclick=()=>Cu(1.1,2.55);Ve("hilt").onclick=()=>{let i=Math.min(2.4,(Tn-165)/as/3.38,pi/as/4.35);Cu(-3.21,i),ls=.39*as*i,dr()};Ve("seal").onclick=()=>Cu(-4.7,Math.min(7,Tn/as*.88));Ve("light").oninput=i=>{uu.value=i.target.value*.016,dr()};On.onwheel=i=>{i.preventDefault(),Ga(Math.exp(-i.deltaY*.0016),i.offsetX,i.offsetY)};On.ondblclick=i=>Jn>1?mi():Ga(3,i.offsetX,i.offsetY);On.onpointerdown=i=>{On.setPointerCapture(i.pointerId),lo.set(i.pointerId,i)};On.onlostpointercapture=i=>lo.delete(i.pointerId);On.onpointermove=i=>{let e=lo.get(i.pointerId);if(!e)return;lo.set(i.pointerId,i);let t=i.clientX-e.clientX,n=i.clientY-e.clientY;if(lo.size===2){let r=[...lo.values()].find(o=>o!==i),s=o=>Math.max(1,Math.hypot(o.clientX-r.clientX,o.clientY-r.clientY));Ga(s(i)/s(e),(r.offsetX+i.offsetX)/2,(r.offsetY+i.offsetY)/2)}else Jn>1&&!i.shiftKey?(co+=t,ls-=n):(Eu+=n*.014,Ru+=t*.008);dr()};On.onkeydown=i=>{i.key.startsWith("Arrow")&&(i.preventDefault(),Ru+=i.key==="ArrowRight"?.15:i.key==="ArrowLeft"?-.15:0,Eu+=i.key==="ArrowUp"?.15:i.key==="ArrowDown"?-.15:0,dr())};var ao,Va=!0;function fr(i=470){if(!Va||!window.AudioContext)return;ao??=new AudioContext;let e=ao.createOscillator(),t=ao.createGain();e.frequency.value=i,e.connect(t),t.connect(ao.destination),t.gain.value=.05,t.gain.exponentialRampToValueAtTime(1e-4,ao.currentTime+.7),e.start(),e.stop(ao.currentTime+.71)}function Fg(){Ve("sound").innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none"><path d="M3 9H7L12 4V20L7 15H3Z '+(Va?"M15 8Q19 12 15 16M18 4Q26 12 18 20":"M16 9L22 15M22 9L16 15")+'"/></svg>'}Fg();Ve("sound").onclick=()=>{Va=!Va,Fg(),fr()};var Ba=["Moonsteel","Midnight","River mist"],OM=["#697580,#f6fcff,#919fa8","#223241,#9aafcd,#364962","#817463,#efe8d5,#80796c"];function Iu(i){return'<svg width="41" height="41" viewBox="0 0 100 100"><path fill="none" stroke="currentColor" stroke-width="4" d="M'+eo[i].join(" L")+'"/></svg>'}var Og="makers-career-v2",je={signature:null,skill:0,silver:0,count:0,archive:[],finish:0,royal:!1},Ha=!0;try{let i=localStorage.getItem(Og);i?(je=JSON.parse(i),!je.version&&!localStorage.getItem("makers-before-09")&&localStorage.setItem("makers-before-09",i)):je.archive=JSON.parse(localStorage.getItem("makers-v1")||"[]").map(({m:e,f:t,initials:n})=>({m:e,f:t,initials:n||""}))}catch{Ha=!1}function Wa(){je.version=Pa;try{localStorage.setItem(Og,JSON.stringify(je)),Ha=!0}catch{Ha=!1}}var Vi=()=>Pd(je.skill),Pu=()=>Ld(je.count,je.skill,je.royal,hr.shift?.rep??0),wf=i=>ns[i.m]+(i.initials?" \xB7 "+i.initials:"");function uo(i){to(i.f,i.m,i.initials,i.wear??(Ct?.wear||0),i.parts||Ct?.parts),dr()}function Lu(i){Ng.innerHTML=i,Tu.showModal()}Ve("close").onclick=()=>Tu.close();Ve("bench").onclick=()=>za();Ve("help").onclick=()=>{Lu(`<small>WORKSHOP GUIDE</small>
<p><label>Workshop graphics <select id="graphics"><option value="auto">Automatic</option><option value="low">Performance</option><option value="medium">Balanced</option><option value="high">High</option></select></label> <span id="graphicsStatus"></span></p><h2>Your first shift</h2><p>Walk in through the gap in the woven fence, or select a station to walk there. Use WASD to walk, move the mouse to look and press E near a station. Hold Alt to point at a label. Double-click for continuous mouse capture and press Esc to release. On touchscreens use the left stick and swipe to look. J opens the journal with routes to every station. H hides labels. Read your patron\u2019s brief in the journal. Rest at the cot and visit Trade for daily salvage.</p>
<p>Trace your mark once. Each new commission bears it automatically. Choose Mark in the workshop to update it. Earlier pieces keep their original signatures.</p>
<p>Deliver for 1 guild point or pass the optional guild trial for 2. Match a patron\u2019s preferred finish for 5 extra silver. Select your rank to see unlocks.</p>
<p>Drag to rotate, scroll or pinch to zoom, then drag to pan. Shift-drag or use the arrow keys on the sword to rotate a close-up.</p>
<p>At Forge, choose parts and start work. Resume unfinished pieces from the journal. Inspect or sell finished work in Stock. Progress is stored in this browser.</p>`);let i=Ve("graphics");i.value=au(),i.onchange=()=>{try{localStorage.setItem(wd,i.value),Ve("graphicsStatus").textContent="Applies on reload."}catch{Ve("graphicsStatus").textContent="Storage unavailable."}}};function Su(){let i=Vi(),e=fi[i+1];return`<button id="career"><span>${fi[i].name} \u203A</span><span>${je.silver} silver</span></button>
 <div class="track"><div style="width:${e?100*(je.skill-fi[i].skill)/(e.skill-fi[i].skill):100}%"></div></div>
 <div class="by stats">${je.skill} guild points \xB7 ${e?e.skill-je.skill+" to "+e.name:"All marks unlocked"}</div>
 ${Ha?"":"<p>Storage unavailable. Progress lasts for this session only.</p>"}`}function Bg(){Lu("<small>GUILD REGISTER</small><h2>Mark progression</h2><p>"+je.skill+" guild points \xB7 "+je.count+" delivered \xB7 "+je.silver+" silver</p>"+fi.map((i,e)=>`
 <div class="tier ${e>Vi()?"locked":""}"><div class="label">${i.name}<span>${i.skill} guild points \xB7 ${e?e+" letter"+(e>1?"s":""):"No letters"}</span></div>
 <div class="row">${i.marks.map(t=>Iu(t)).join("")}</div></div>`).join("")+"<p>Deliver for 1 guild point or complete the guild trial for 2. The king\u2019s commission opens at Master after the royal steward\u2019s order.</p>")}function wu(){Ve("career").onclick=Bg}function Xa(){if(!Ct)return za();if(!je.signature)return Rf();let i=Pu();if(i.locked){jn.innerHTML=Su()+"<h1>"+Ct.name+"</h1><p>Renown "+hr.shift.rep+" / "+i.required+' \xB7 Complete village orders to unlock the next patron.</p><button class="primary" id="keepPiece">Keep in stock</button>',Ve("keepPiece").onclick=za,wu(),uo(Ct);return}jn.innerHTML=Su()+`<small>${Ct.quality.toUpperCase()} \xB7 COMMISSION &nbsp; ${String(je.count+1).padStart(2,"0")}</small><h1>${i.title}</h1>
 <p>\u201C${i.brief}\u201D</p><div class="by">\u2014 ${i.client}</div>
 <div class="label">Finish<span>${Ba[je.finish]}</span></div><div class="row">${OM.map((e,t)=>`<button title="${Ba[t]}" aria-pressed="${t===je.finish}" class="metal choice ${t===je.finish?"selected":""}" style="background:linear-gradient(130deg,${e})"></button>`).join("")}</div>
 <div class="by bonus">+5 silver for ${Ba[i.finish]}${i.finish===je.finish?" \u2713":""}</div>
 <button id="edit">${Iu(Ct.m)}<span>${wf(Ct)}</span><span>Keep in stock \u203A</span></button>
 <button class="primary" id="deliver">Deliver \xB7 ${i.fee+(Ct.value||0)+(i.finish===je.finish?5:0)} silver</button>
 <button id="trial" class="sub">Guild trial \xB7 +1 bonus guild point</button>`,wu(),jn.querySelectorAll(".metal").forEach((e,t)=>e.onclick=()=>{je.finish=t,Ct.f=t,Wa(),fr(),Xa(),jn.querySelectorAll(".metal")[t].focus()}),Ve("edit").onclick=za,Ve("deliver").onclick=()=>zg(!1),Ve("trial").onclick=zM,uo({...Ct,f:je.finish})}function Rf(){Ct=null,Cf(),mi();let i={...je.signature||{m:16,initials:""}},e=Vi(),t=fi.slice(0,e+1).flatMap(r=>r.marks);jn.innerHTML=Su()+`<small>SMITH\u2019S SIGNATURE</small><h1>${je.signature?"Change your mark":"Choose your mark"}</h1>
 <p>${je.signature?"Your new mark will appear on future pieces. Your collection keeps its original seals.":"Every piece you deliver will carry this mark. You can change it as your skill grows."}</p>
 <div class="label">Symbol<span id="symbol"></span></div>
 <div class="marks ${e===0?"starter":""}">${t.map(r=>`<button title="${ns[r]}" class="choice">${Iu(r)}</button>`).join("")}</div>
 ${e?`<label class="label">Initials \xB7 up to ${e}<input id="letters" maxlength="${e}" placeholder="${"ABC".slice(0,e)}" autocomplete="off"></label>`:'<div class="by bonus">Lettering unlocks at Journeyman \xB7 3 guild points</div>'}
 <button class="primary" id="sign">${je.signature?"Update":"Set"} maker\u2019s mark</button>
 <button class="sub" id="cancel">${je.signature?"Keep current mark":"View skill unlocks"}</button>`,wu();function n(){Ve("symbol").textContent=ns[i.m],jn.querySelectorAll(".choice").forEach((r,s)=>{r.classList.toggle("selected",t[s]===i.m),r.setAttribute("aria-pressed",String(t[s]===i.m))}),uo({...i,f:0,wear:Math.max(0,1-Ye(hr)/28)})}jn.querySelectorAll(".choice").forEach((r,s)=>r.onclick=()=>{i.m=t[s],fr(),n(),Ve("seal").click()}),e&&(Ve("letters").value=i.initials,Ve("letters").oninput=r=>{i.initials=r.target.value.toUpperCase().replace(/[^A-Z]/g,"").slice(0,e),r.target.value=i.initials,n(),Ve("seal").click()}),Ve("sign").onclick=()=>BM(i),Ve("cancel").onclick=je.signature?()=>{mi(),Xa()}:Bg,n()}Ve("library").onclick=()=>{let i=je.archive;Lu("<small>WORKSHOP ARCHIVE</small><h2>Collection</h2>"+(i.length?i.map((e,t)=>`<button class="entry">${Iu(e.m)}<div>${e.title||"Prototype"} \xB7 #${i.length-t}<div class="by">${Ba[e.f]} \xB7 ${wf(e)}</div></div></button>`).join(""):"<p>Deliver your first commission to display it here.</p>")),Ng.querySelectorAll(".entry").forEach((e,t)=>e.onclick=()=>{Tu.close(),Ct=null,Cf(),mi();let n=i[t];uo(n),jn.innerHTML=`<small>COLLECTION \xB7 #${i.length-t}</small><h1>${n.title||"Prototype"}</h1><p>${n.client||"From your original workshop"}</p><div class="by">${n.quality||""}</div>
 <div class="divider"></div><p>${Ba[n.f]} \xB7 ${wf(n)}</p>${n.paid?`<p>${n.paid} silver \xB7 +${n.gain} guild points</p>`:""}
 <button class="primary" id="back">Return to workshop</button>`,Ve("back").onclick=Ve("bench").onclick})};function zg(i){let e=Vi(),t=Pu();if(t.locked||!Ct||!hr.items.includes(Ct))return;let n=q0(je,i,Ct);Object.assign(je,n),Ct=null,Wa(),fr(780);let r=n.archive[0];mi(),uo(r),jn.innerHTML=Su()+`<small>COMMISSION DELIVERED</small><h1>${t.title}</h1><p>\u201C${t.reply}${cp(r.results?.grind)}\u201D</p><div class="by">\u2014 ${t.client}</div>
 <div class="divider"></div><p>+${r.paid} silver &nbsp; \xB7 &nbsp; +${r.gain} guild points</p>
 ${e<Vi()?`<button class="promotion" id="upgrade">Promoted to ${fi[Vi()].name}<br><span>${fi[Vi()].marks.length} new symbols \xB7 ${Vi()} initial${Vi()>1?"s":""} \u203A</span></button>`:""}
 <button class="primary" id="back">Return to workshop \u2192</button>`,wu(),Ve("upgrade")&&(Ve("upgrade").onclick=Rf),Ve("back").onclick=Xa}function BM(i){let e=eo[i.m],t=0;Lu("<small>YOUR SIGNATURE</small><h2>"+ns[i.m]+'</h2><p>Trace the gold points in order, returning to the start. Drag or tap each point.</p><svg id="trace" viewBox="0 0 100 100"></svg><button class="primary" id="step"></button>');let n=Ve("trace");function r(){n.innerHTML='<circle cx="50" cy="50" r="48" stroke="#977443" fill="#101617"/><path stroke="#73634a" stroke-dasharray="2 2" fill="none" d="M'+e.join(" L")+'"/>'+(t?'<path stroke="#fbd489" stroke-width="2" fill="none" d="M'+e.slice(0,t).join(" L")+'"/>':"")+e.slice(0,-1).map(([a,l])=>'<circle cx="'+a+'" cy="'+l+'" r="1.5" fill="#b9a681"/>').join("")+'<circle cx="'+e[t][0]+'" cy="'+e[t][1]+'" r="5" fill="#f4c77d"/><text x="'+e[t][0]+'" y="'+(e[t][1]+2)+'" text-anchor="middle" fill="#101010" font-size="7">'+(t+1)+"</text>",Ve("step").textContent="Trace point "+(t+1)+" of "+e.length}function s(){if(fr(350+t*45),++t<e.length)return r();je.signature={...i},Wa(),Tu.close(),mi(),Du.follow("mark","Your mark is ready")||Xa()}Ve("step").onclick=s,n.onpointerdown=a=>{n.setPointerCapture(a.pointerId),o(a)},n.onpointermove=a=>{a.buttons&&o(a)};function o(a){if(t>=e.length)return;let l=n.getBoundingClientRect(),[c,u]=e[t];Math.hypot((a.clientX-l.left)*100/l.width-c,(a.clientY-l.top)*100/l.height-u)<8&&s()}r()}function zM(){let i={...Ct,f:je.finish};mi();let e=[i,{...i,m:(i.m+1)%ns.length},{...i,f:(i.f+1)%3}];for(let r=2;r;r--){let s=Math.floor(Math.random()*(r+1));[e[r],e[s]]=[e[s],e[r]]}jn.innerHTML='<small>GUILD TRIAL</small><h1>Find your work</h1><p>Compare all three pieces. Look closely at the finish and your seal.</p><div class="row">'+["I","II","III"].map(r=>'<button class="choice">'+r+"</button>").join("")+'</div><p id="note" role="status"></p><button class="primary" id="pick">Identify & deliver</button><button class="sub" id="leave">Return to workshop</button>';let t=jn.querySelectorAll(".choice"),n;t.forEach((r,s)=>r.onclick=()=>{n=s,t.forEach(o=>o.classList.toggle("selected",o===r)),uo(e[s]),Ve("note").textContent=""}),Ve("leave").onclick=Ve("bench").onclick,t[0].click(),Ve("pick").onclick=()=>{if(e[n]!==i){fr(170),Ve("note").textContent="Look again. The "+(e[n].m===i.m?"finish":"mark")+" is different.";return}zg(!0)}}var hr=je.shop??=tl(),Ct=null;function Cf(){If.close(),Ve("shop").hidden=!0,document.querySelector("main").hidden=!1,Ef()}function Vg(i){Ct=i,je.finish=i.f||0,Cf(),mi(),Xa()}el(hr);var If=sg(je,Wa,i=>{Ug=i.type,to(i.f||0,i.m??16,i.initials,i.wear||0,i.parts,i.type),Ef()},(i,e)=>X0(Au,Tf,i,e),za,Vg,fr,mi,Pu,(i,e)=>Du.follow(i,e)),Du=Dg(je,hr,Wa,fr,Vg,Rf,Pu,()=>Ha,()=>Va,If);function za(){If.close(),Ct=null,Du()}Du(!!hr.pending?.length||!je.count&&Ye(hr)<30);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
