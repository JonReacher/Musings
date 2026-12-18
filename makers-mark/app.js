(()=>{var up=["Straight","Slender","Broad","Tapered","Flared","Curved","Swept","Recurved","Arched","Crescent"],dp=["Plain","Swept","Downswept","Compact","Wide","Short","Hooked","Long","Upswept","Bow"],cd=["Chestnut","Russet","Teal","Ochre","Indigo","Flax","Olive","Black","Crimson","Blue"],hp=cd,fp=["Plain","Rimmed","Twin rim","Engraved","Gilded","Stepped","Ridged","Inlaid","Ornate","Regal"],ld=Array.from({length:10},(i,e)=>e+2+" bands"),pp=cd,Ox=["Compact","Short","Broad","Wide","Great","Twin","Twin short","Twin broad","Twin wide","Twin great"],zx=["Leaf","Broad leaf","Wide leaf","Great leaf","Slim leaf","Winged","Broad wing","Wide wing","Great wing","Slim wing"],Hx=cd,Gx=Array.from({length:10},(i,e)=>e+5+" flutes"),Vx=[[up,dp,hp,fp],[Ox,ld,pp],[zx,ld,Hx],[up,dp,hp,fp],[Gx,ld,pp]];function Ii(i,e,t){return Vx[i]?.[e]?.[t-1]||""}var vn=["Rough","Common","Fine","Masterwork"],bl=[.65,1,1.4,2],Wx=[12,30,70,10,50],_l=(i,e)=>Wx[i]+(e-1)*15;var Nr=(i,e,t)=>Math.round([85,31,65,19,47][i]*(1+(e-1)*.65)*bl[t]),No=(i,e)=>i<e?0:Math.min(3,1+Math.floor((i-e)/25));function Ur(i,e,t=Math.random()){let n=No(i,e);return{normal:n,q:Math.max(0,Math.min(3,n+(t<.1?-1:t>=.9?1:0))),target:e}}function Pi(i){return vn.map((e,t)=>i.filter(n=>n===t).length+" "+e).filter(e=>!e.startsWith("0 ")).join(" \xB7 ")}function mp(i){return'<div class="assay"><b>'+i+'</b><div><i style="height:'+i/1.8+'%"></i><em style="bottom:'+i/1.8+'%"></em></div><small>Skill</small></div>'}function gp(i){return'<svg class="labour" viewBox="0 0 160 104" fill="#b4996c">'+(/Refining|Salvage|Charcoal/i.test(i)?'<path class="flame" fill="#dc5924" d="M37 75Q19 55 45 25Q39 47 55 49Q76 26 69 2Q113 29 105 52L124 30Q147 66 120 82Z"/><path class="flame" fill="#ffca59" d="M55 86Q42 58 69 45L70 64L89 31Q119 73 95 85Z"/><path d="M19 72H141L123 93H37Z"/><path fill="#473429" d="M27 76H133L129 81H31Z"/>':'<path d="M14 59H145Q132 73 106 74L99 85L119 94H40L59 85L52 73Q20 72 14 59"/><path fill="#ffac47" d="M34 53H115V59H34Z"/><g class="mallet"><path fill="#ac733a" d="M79 33H152V42H79Z"/><path d="M57 22H91V53H57Z"/><path fill="#f9de9c" d="M57 22H91V27H57Z"/></g><path class="flash" stroke="#ffbe47" stroke-width="3" d="M49 42L32 32M44 50L21 47M98 49L122 42"/>')+"</svg>"}function Xt(i){return i.lots??=Array.from({length:11},()=>[]),[...i.stock,...i.shift?.goods||[0,0]].forEach((t,n)=>{let r=i.lots[n];for(r.length>t&&r.splice(0,r.length-t);r.length<t;)r.push(1)}),i.lots}function Fr(i,e,t,n){Xt(i)[e].fill(n,-t)}function Ml(i,e,t,n){let r=Xt(i)[e].slice(0,t);return Math.round(r.reduce((s,o)=>s+bl[o]*n,0))}var kt=["Hardwood","Charcoal","Iron ore","Crude iron","Wrought iron","Iron","Steel","Fine steel","Thamaskene steel"],Ut=["Sword","Axe","Polearm","Dagger","Mace"],Kn=[["Blade","Guard","Grip","Pommel"],["Head","Shaft","Binding"],["Head","Shaft","Banner"],["Blade","Guard","Grip","Pommel"],["Crown","Shaft","Binding"]],Xx=[1,2,3,4,5],cr=i=>(i-1)%5+1;function wl(i){for(;i.parts.length<Kn.length;)i.parts.push(Kn[i.parts.length].map(()=>[1]));return i.serial=Math.max(i.serial??0,...i.items.map(e=>e.id||0)),i.pending??=[],i}var xp=[[10,"Charcoal Burner","Extra charcoal each batch"],[25,"Steel Maker","Direct steel recipe with crude iron returned"],[50,"Journeyman","First mace designs available"],[75,"Curious Smith","Double discovery chance"],[100,"Thamaskene","Refine the highest grade"],[125,"Practical Refiner & Smelter","Half stamina for both tasks"]];function vp(){return{pending:[],day:1,stamina:120,xp:0,end:2,stock:[8,0,5,0,0,0,0,0,0],practice:0,lootDay:0,helper:!1,assistant:!1,energy:100,helperXP:0,parts:Kn.map(i=>i.map(()=>[1])),items:[{type:0,tier:2,name:"River watch relic"},{type:1,tier:2,name:"Abandoned axe"}],equipped:null,serial:0}}var Uo=i=>25+i.end*25,je=i=>Math.min(Uo(i),Math.floor(i.xp/10)),Sl=i=>2+Math.floor(je(i)/15)-i.end,Br=i=>i.practice>0&&je(i)>=5,Or=i=>i.assistant?Math.floor(i.helperXP/10):je(i),Tl=i=>i.assistant?i.energy:i.stamina,Fo=(i,e)=>Or(i)>=125?e/2:e;function ur(i,e,t,n=!1,r=1/0){if(i.assistant&&!n)return i.energy<e?"":(i.energy-=e,i.helperXP+=t,"Mira +"+t+" XP");if(i.stamina<e)return"";let s=Math.max(0,Math.min(Math.min(Uo(i),r)*10-i.xp,Math.round(t*.5*(1+i.end*.1))));return i.stamina-=e,i.xp+=s,s?"+"+s+" Smithing XP":je(i)>=r?"Mastered \xB7 No XP":"Raise Endurance for more XP"}function Bo(i){let e=Or(i);return[[[0,2],[1,e>=10?4:3],0],[[2,1],[3,2],0],[[3,2],[4,2],0],[[4,2],[5,2],0],[[5,2],[6,2],10],[[6,2],[7,2],40],[[7,2],[8,2],100],[[5,1],[6,1],25]]}function yp(i,e){let[[t,n],[r,s],o]=Bo(i)[e];if(Or(i)<o||i.stock[t]<n||e&&!i.stock[1])return"";let a=ur(i,Fo(i,10),10+e*2,!1,30+o);return a?(i.stock[t]-=n,i.stock[r]+=s,e&&i.stock[1]--,e===7&&i.stock[3]++,a+" \xB7 +"+s+" "+kt[r]+(e===7?" \xB7 +1 Crude iron":"")):""}function zr(i,e){let[t]=i.items.splice(e,1);return(t===i.equipped||t.id&&t.id===i.equipped)&&(i.equipped=null),t}function bp(i,e){let t=i.items[e];if(!t||!i.stock[1])return"";let n=ur(i,Fo(i,16),14+t.tier*4,!1,20+10*t.tier);if(!n)return"";zr(i,e),i.stock[1]--;let r=t.id?t.tier+3:Math.max(4,t.tier+2);i.stock[r]+=2,n+=" \xB7 +2 "+kt[r];let s=i.parts[t.type];function o(){let a=s.flatMap((f,p)=>Xx.map((g,x)=>[p,x+1]).filter(([,g])=>!f.includes(g)));if(!a.length)return"";let l=Math.min(...a.map(f=>f[1])),c=a.filter(f=>f[1]<=Math.max(l,t.tier)),[u,d]=c[Math.floor(Math.random()*c.length)];return s[u].push(d),s[u].sort()," \xB7 Learned "+Ii(t.type,u,d)+" "+Ut[t.type]+" "+Kn[t.type][u]}return t.tier>1&&(n+=o()),Math.random()<(Or(i)>=75?.4:.2)&&(n+=o()),n}function Hr(i,e){let t=Math.max(...e.map(cr)),n=_l(i,t),[r,s,o,a=1]=e.map(l=>cr(l)+(l>5?.5:0));return{tier:t,d:n,mat:t+3,stats:[12+i*3+r*5,48+s*3+o-r,36+o*4+a,45+i*19+r*4+s,(1+(r+s+i)*.15).toFixed(2),28+a*3+o*2+s]}}var Gr=40;function _p(i,e,t,n,r){if(!Kn[e]||!Number.isInteger(r)||r<1||r>5||i.pending.length)return!1;let{d:s,mat:o}=Hr(e,t);return!!n&&Br(i)&&je(i)>=s&&i.stamina>=Gr*r&&i.stock[1]>=r&&i.stock[o]>=2*r&&t.length===Kn[e].length&&t.every((a,l)=>Ii(e,l,a)&&i.parts[e][l].includes(cr(a)))}function Mp(i,e,t,n,r){let{tier:s,stats:o}=Hr(i,e),a=vn[n],l=Math.min(1,[.88,.43,.14,.03][n]+(1-r)*.25),c=Math.round(Nr(i,s,n)*r);return{type:i,tier:s,name:a+" "+Ut[i],quality:a,wear:l,value:c,stats:o,parts:[...e],...t}}var Li="river-gate";function Al(i,e){let t=i.items.findIndex(n=>n.id&&n.id===e);return t<0?null:zr(i,t)}function wp(i,e,t){let n=Al(i,e);return n&&t.push(n),n}function Vr(i,e){return e===Li?i.shop.shift.rep:i.regions?.[e]??0}function Wr(i,e,t){let n=Math.max(0,Vr(i,e)+t);return e===Li?i.shop.shift.rep=n:(i.regions??={})[e]=n,n}var Ls=i=>(i.day-1)*1440+i.shift.minute;function Sp(i,e,t,n,r,s){if(!Number.isSafeInteger(r)||r<0||r>i.silver||!Number.isFinite(s)||s<=Ls(i.shop)||!t||!n)return null;let o=Al(i.shop,e);if(!o)return null;i.silver-=r;let a={id:"gift-"+e,patronId:t,regionId:n,item:o,fee:r,arrival:s,status:"sent"};return i.shipments??=[],i.shipments.push(a),a}function El(i){for(let e of i.shipments??[])e.status==="sent"&&e.arrival<=Ls(i.shop)&&(e.status="arrived")}function Tp(i,e,t,n){let r=i.shipments?.find(s=>s.id===e);return r?.status!=="arrived"?!1:(r.reply=t,r.status="answered",Wr(i,r.regionId,n),!0)}var Ap=`<svg class="labour dawn" viewBox="0 0 280 100" aria-hidden="true">
<defs><linearGradient id="sunrise" x2="0" y2="1"><stop stop-color="#6483a1"/><stop offset=".67" stop-color="#ffc278"/><stop offset="1" stop-color="#ff9347"/></linearGradient><radialGradient id="halo"><stop stop-color="#fffaca"/><stop offset="1" stop-color="#ffcd5e" stop-opacity="0"/></radialGradient></defs>
<rect width="280" height="100" fill="#101d38"/><g fill="#ffefc6">${Array.from({length:33},(i,e)=>`<circle cx="${e*71%279}" cy="${e*e*7%65}" r="${e%3*.4+.4}"/>`).join("")}</g>
<rect class="daylight" width="280" height="100" fill="url(#sunrise)"/>
<path class="moon" fill="#fff5cb" d="M74 12a17 17 0 1 0 14 26A19 19 0 0 1 74 12"/>
<g class="sun"><circle cx="189" cy="33" r="55" fill="url(#halo)"/><circle cx="189" cy="33" r="16" fill="#fffbd8"/></g>
<path fill="#494044" d="M0 56L32 44L66 60L122 40L160 67L202 56L220 65L258 42L280 53V100H0Z"/>
<path fill="#1e1c20" d="M0 64L41 73V59H35L60 42L82 59H77V77L110 82L157 76L181 81L224 67V52L219 55L231 28L243 55L237 52V68L280 50V100H0Z"/>
<path fill="#edb565" d="M53 62h5v7h-5zM63 62h5v7h-5z"/></svg>`;function Ep(i){for(let e of i.orders)e.patronId??=["osric","edwin","matthias","agnes"][e.id],e.regionId??=Li,e.orderId??="village-"+(i.orderSerial=(i.orderSerial??0)+1)}var Oo=4,qx=15,En=[{name:"Nails",count:10,ore:1,energy:8,mastery:10,seconds:3,price:3,xp:18},{name:"Horseshoes",count:4,ore:2,energy:11,mastery:25,seconds:4,price:7,xp:22},{name:"Charcoal",count:3,ore:2,energy:10,seconds:2.5,price:0,xp:10},{name:"Gather hardwood",count:2,ore:0,energy:18,seconds:6,price:0,xp:6}],Rp=[35,51,96,210],ui=[["Osric","Village carpenter","The millwright finally laid the sill. Can you keep my lads in nails until the roof goes on?",100,3,2],["Edwin","Stablemaster","Six horses still stand barefoot. The south road is all flint.",24,2,3],["Matthias","Travelling merchant","Three marked daggers for the river fair. My buyers know good work.",3,2,4],["Agnes","Household steward","His lordship wants a ceremonial sword with a Swept guard for the oath taking.",1,4,8]];function qt(i){i.assistant=!1,Xt(i);let e=i.shift??={minute:420,rep:0,relations:[0,0,0,0],goods:[0,0],queue:[],orders:[],message:"",tools:!1,debt:0};if(e.queueUnit!=="minutes"){for(let t of e.queue)t.left*=qx;e.queueUnit="minutes"}return!e.visitsStarted&&je(i)>=30&&(e.visitsStarted=!0,ki(i).length||e.orders.push({id:0})),Ep(e),e}var ud=[0,2,5,10];function zo(i,e){return je(i)>=30&&i.shift.rep>=ud[e]&&(e!==3||i.shift.relations[2]>0)}var ki=i=>i.shift.orders.filter(e=>e.due||zo(i,e.id));function Ho(i){if(je(i)<30)return"First visitors at Smithing 30";let e=ud.findIndex((t,n)=>n>0&&!zo(i,n));return e<0?"All visitor ranks unlocked":ui[e][1]+" \xB7 "+ud[e]+" renown"+(e===3&&i.shift.relations[2]<=0?" and merchant trust":"")}var dd=[{name:"Black coffee",gain:8,price:1},{name:"Bread & cheese",gain:15,price:2}];function Cp(i,e){let t=i.shop,n=qt(t),r=dd[e];if(!r||t.stamina>=120||i.silver<r.price||n.meals?.[e]===t.day)return"";let s=Math.min(r.gain,120-t.stamina);return i.silver-=r.price,t.stamina+=s,(n.meals??=[])[e]=t.day,r.name+" \xB7 +"+s+" stamina"}function Rl(i){let e=je(i),n=[[5,"Choose your mark"],[10,"First dagger"],[12,"First sword"],[30,"Visiting customers and axes"],[40,"Fine steel"],[50,"First mace"],[70,"First polearm"],[72,"Tier V swords"],[75,"More discoveries"],[122,"Masterwork Tier V swords"],[125,"Lower refining costs"]].find(([r])=>e<r);return e>=25+i.end*25?"Raise Endurance in Perks to keep learning":n?n[1]+" at Smithing "+n[0]:"Next goal \xB7 Earn "+(i.shift.rep+1)+" renown"}function Di(i){let e=Math.floor(qt(i).minute),t=Math.floor(e/60);return[t,e%60].map(n=>String(n).padStart(2,"0")).join(":")+" \xB7 "+(t<6?"Night":t<12?"Morning":t<17?"Afternoon":t<21?"Evening":"Night")}function Ip(i){let e=i.shop,t=qt(e),n=t.minute<420?420-t.minute:1860-t.minute;Pp(i,n),t.minute=420,e.energy=100,e.stamina=120}function Go(i,e,t=!1){return Math.round(e*10*(i.shift?.tools?.9:1)*(1-Math.min(.2,(t?i.helperXP/10:je(i))*.002)))/10}function Pp(i,e){if(!Number.isFinite(e)||e<=0)return;let t=e,n=i.shop,r=qt(n);for(r.minute+=e;r.minute>=1440;){if(r.minute-=1440,n.day++,n.energy=100,n.helper){r.debt+=Oo;let a=Math.min(r.debt,i.silver);i.silver-=a,r.debt-=a,r.message="Mira received "+a+" silver. Balance due "+r.debt}let s=new Set;r.orders=r.orders.filter(a=>a.due&&a.due<=n.day?(s.add(a.id),r.rep=Math.max(0,r.rep-1),r.relations[a.id]--,r.message=ui[a.id][0]+" left disappointed. \u22121 renown",!1):!0);let o=[3,2,1,0].find(a=>!s.has(a)&&!r.orders.some(l=>l.id===a)&&zo(n,a));je(n)>=30&&o!=null&&ki(n).length<3&&r.orders.push({id:o})}for(Ep(r),El(i);t>0&&r.queue.length;){let s=r.queue[0],o=Math.min(s.left,t);if(t-=o,s.left-=o,s.left>0)break;if(s.outputs){for(let[c,u]of s.outputs)n.stock[c]+=u;Xt(n),n.helperXP+=s.xp,r.message="Mira finished "+s.name,r.queue.shift();continue}let a=En[s.id];s.id===3?n.stock[0]+=s.output:s.id===2?n.stock[1]+=s.output:r.goods[s.id]+=s.output;let l=Ur(Math.floor(n.helperXP/10),[0,5,0,0][s.id]).q;Fr(n,[9,10,1,0][s.id],s.output,l),n.helperXP+=a.xp,r.queue.shift(),r.message="Mira finished "+vn[l]+" \xB7 "+s.output+" "+a.name+" \xB7 +"+a.xp+" XP"}}function hd(i,e,t){let n=qt(i),r=En[e],s=e===2?0:2;if(!r||!i.helper||n.debt||!Number.isInteger(t)||t<1||t>10||i.energy<t*r.energy||i.stock[s]<t*r.ore)return!1;i.energy-=t*r.energy,i.stock[s]-=t*r.ore;for(let o=0;o<t;o++)n.queue.push({id:e,left:[45,60,30,30][e],day:i.day,output:e===2&&i.helperXP>=100?4:r.count});return Xt(i),!0}function fd(i,e){return i.items.filter(t=>t.id&&!t.commission&&t.quality&&t.quality!=="Rough"&&(e===2?t.type===3:t.type===0&&t.parts?.[1]===2)).sort((t,n)=>t.value-n.value)}function Lp(i,e){let t=i.shop,n=qt(t),r=e.id,[s,,,o,,a]=ui[r];if(!n.orders.includes(e)||!(e.due>t.day))return"";let l=[];if(r<2){if(n.goods[r]<o)return"";n.goods[r]-=o}else{let c=fd(t,r).slice(0,o);if(c.length<o)return"";for(let u of c)wp(t,u.id,l)}return i.silver+=e.pay,n.deliveries??=[],n.deliveries.push({...e,items:l,day:t.day}),Wr(i,e.regionId,a),n.relations[r]++,n.orders.splice(n.orders.indexOf(e),1),s+" paid "+e.pay+" silver \xB7 +"+a+" renown"}var jn=null;function Cl(i,e,t,n,r,s=!1){if(jn)return;let o=e==="Until morning";jn=i;let a=document.createElement("dialog");a.id="working",a.oncancel=d=>d.preventDefault(),a.innerHTML='<small>RIVER GATE \xB7 AT WORK</small><h2></h2><progress max="1"></progress><p></p>',o&&(a.querySelector("small").textContent="RIVER GATE \xB7 REST"),a.querySelector("h2").textContent=e,a.querySelector("h2").insertAdjacentHTML("afterend",(o?Ap:gp(e))+'<div id="temper"></div>'),document.body.append(a),a.showModal();let l=performance.now();a.querySelector("p").textContent=t.toFixed(1)+" seconds remaining",a.querySelector("progress").value=0;let c=-1,u=setInterval(()=>{let d=(performance.now()-l)/1e3;if(!o&&Math.floor(d*1.6)!==c&&(c=Math.floor(d*1.6),n(/Refining|Salvage/i.test(e)?85+Math.random()*45:c%2?460:290)),a.querySelector("progress").value=d/t,a.querySelector("p").textContent=Math.max(0,t-d).toFixed(1)+" seconds remaining",d<t)return;if(clearInterval(u),a.close(),a.remove(),s){r(()=>{jn=null});return}jn=null;let f=[...i.stock],p=i.xp,g=i.serial;if(r(),o){n(530);return}let x=i.stock.map((h,b)=>h===f[b]?"":(h>f[b]?"+":"")+(h-f[b])+" "+kt[b]).filter(Boolean),m=document.createElement("div");m.className="receipt",m.textContent=[i.serial!==g?i.items[0].name:e,...x,"+"+(i.xp-p)+" XP"].join(" \xB7 "),document.body.append(m),setTimeout(()=>m.remove(),3200),n(730)},80)}function kp(i,e){return i<420?420-i+e:i>=1320?1860-i+e:e+(i+e>1320?540:0)}function di(i,e){let t=qt(i.shop).minute;Pp(i,kp(t,e))}function hi(i,e,t=!1){let n=i.shift.minute+(t?e:kp(i.shift.minute,Math.ceil(e))),r=[Math.floor(n/60)%24,Math.floor(n%60)].map(s=>String(s).padStart(2,"0")).join(":");return e+" min \u2192 "+(n>=1440?"D"+(i.day+Math.floor(n/1440))+" ":"")+r}function Dp(i){let e=Bo(i).slice(1).map(([[t,n],[r,s],o],a)=>({name:"Refine "+kt[r],inputs:[[t,n],[1,1]],outputs:a===6?[[r,s],[3,1]]:[[r,s]],energy:10,minutes:30,min:o,xp:12+a*2,item:null}));for(let t of i.items)t.id||e.push({name:"Smelt "+t.name,inputs:[[1,1]],outputs:[[Math.max(4,t.tier+2),2]],energy:16,minutes:45,min:0,xp:14+t.tier*4,item:t});return e}function Np(i,e){let t=qt(i);if(!i.helper||t.debt||!e||i.helperXP<e.min*10||i.energy<e.energy||e.inputs.some(([n,r])=>i.stock[n]<r)||e.item&&!i.items.includes(e.item))return!1;e.item&&i.items.splice(i.items.indexOf(e.item),1);for(let[n,r]of e.inputs)i.stock[n]-=r;return i.energy-=e.energy,Xt(i),t.queue.push({...e,day:i.day,left:e.minutes}),!0}function Up(i,e){let t=qt(i);if(!Number.isInteger(e)||e<1||e>=t.queue.length)return!1;let[n]=t.queue.splice(e,1),r=En[n.id];for(let[s,o]of n.inputs??[[n.id===2?0:2,r.ore]])i.stock[s]+=o;return n.item&&i.items.push(n.item),n.day===i.day&&(i.energy=Math.min(100,i.energy+(n.energy??r.energy))),Xt(i),!0}var dr=["hammer","quench","grind"];function pd(i){let e=(i-1)*15;return{hammer:95+e,quench:85+e,grind:90+e}}function Fp(i,e,t,n,r,s,o){if(!_p(i,e,t,n,r))return!1;let{d:a,tier:l,mat:c}=Hr(e,t),u=pd(l),d={difficulty:a,ceiling:No(je(i),a)},f=o&&{patronId:o.patronId,orderId:o.orderId,regionId:o.regionId};return i.pending=Array.from({length:r},()=>({id:++i.serial,type:e,parts:[...t],material:c,stamp:{...n},commission:f,stage:"hammer",results:{},challenges:{hammer:{...d,minutes:u.hammer,stamina:16},quench:{...d,minutes:u.quench,stamina:12},grind:{...d,minutes:u.grind,stamina:12}}})),i.stock[1]-=r,i.stock[c]-=2*r,Xt(i),s(),!0}function Bp(i){return i.pending.reduce((e,t)=>e+dr.slice(dr.indexOf(t.stage)).reduce((n,r)=>n+t.challenges[r].stamina,0),0)}function Op(i,e,t){return!i.pending.length||i.pending[0].id!==e?!1:(i.pending=[],t(),!0)}function Yx(i){let e=dr.map(r=>i.results[r]),t=Math.min(e.every(r=>r.score>=90)?3:2,i.challenges.hammer.ceiling,...e.map(r=>r.gradeCap??3)),n=Math.min(...e.map(r=>r.valueFactor??1));return{...Mp(i.type,i.parts,i.stamp,t,n),id:i.id,material:i.material,commission:i.commission,results:i.results}}function Vo(i,e,t,n,r,s){let o=i.shop,a=o.pending;if(!a.length||a[0].id!==e||a.some(d=>d.stage!==t||d.results[t]))return!1;let l=a.reduce((d,f)=>d+f.challenges[t].stamina,0);if(o.stamina<l)return!1;let c=a.map(d=>n(d,d.challenges[t],r));for(let d of c){let f=d.gradeCap??3,p=d.valueFactor??1;if(!Array.isArray(d.reasons)||!d.reasons.every(g=>typeof g=="string")||!Number.isFinite(d.score)||d.score<0||d.score>100||!Number.isInteger(f)||f<0||f>3||!Number.isFinite(p)||p<0||p>1||!["continue","scrap"].includes(d.disposition))throw Error("Invalid stage result")}let u=dr[dr.indexOf(t)+1];return o.pending=[],a.forEach((d,f)=>{let p=d.results[t]=c[f],{tier:g,d:x}=Hr(d.type,d.parts);ur(o,d.challenges[t].stamina,u?0:28+g*7,!0,x+50),p.disposition!=="scrap"&&(u?(d.stage=u,o.pending.push(d)):o.items.unshift(Yx(d)))}),di(i,a.reduce((d,f)=>d+f.challenges[t].minutes,0)),s(),!0}var dn=["Base","Center","Tip"],Xr=5,Pl=12;function Ll(i){return 3600-200*Math.max(0,i.ceiling-1)}var Wo=(i,e)=>Math.min(100,i*100/e),xd=i=>i===1?-1:1,Il=(i,e,t)=>i+xd(e)*t*.24,md=5+1e-9,Xo=i=>Math.abs(i-50)<=md;function vd(i,e,t){let n=Wo(i.lift,t),r=i.angle,s=0,o=0,a=100,l=0;if(!Number.isFinite(i.lift)||i.lift<0||!Number.isInteger(r/Xr)||r<0||r>100)throw Error("Invalid contact");function c(m){if(!Number.isFinite(m)||m<s||m>i.lift)throw Error("Invalid contact time");let h=Il(r,e,Wo(s,t))-50,b=Il(r,e,Wo(m,t))-50;(m>s||i.lift===0)&&(a=Math.min(a,h,b),l=Math.max(l,h,b),o+=(m-s)*(h*h+h*b+b*b)/3),s=m}for(let m of i.turns){if(m.at>=t)throw Error("Turn after sweep");if(c(m.at),r+=m.delta,Math.abs(m.delta)!==Xr||r<0||r>100)throw Error("Invalid turn")}s<t&&i.lift>t&&c(t),c(i.lift);let u=[];a<-md&&u.push("angle-low"),l>md&&u.push("angle-high"),Xo(n)||u.push(n<50?"early":"late");let d=Math.sqrt(o/(i.lift||1)),f=Math.max(0,1-Math.max(0,d-4)/30),p=Math.max(0,1-Math.max(0,Math.abs(n-50)-5)/40),g=(55*f+45*p)*Math.min(1,n/20),x=dn[e].toLowerCase();return{score:u.length?Math.min(99,Math.round(g)):100,reasons:(u.length?u:["steady"]).map(m=>x+"-"+m)}}function gd(i,e){let t=i.map((l,c)=>vd(l,c,e)),n=t.map(l=>l.score),r=Math.max(...n)-Math.min(...n),s=t.flatMap(l=>l.reasons);r>=20&&s.push("uneven");let o=n.reduce((l,c)=>l+c)/dn.length;return{score:o===100?100:Math.round(.89*(o-r*.15)),reasons:s,weakest:n.indexOf(Math.min(...n))}}var yd=(i,e,t)=>{if(t.passes.length!==dn.length)throw Error("Expected three passes");let n=Ll(e),r=gd(t.passes,n),{score:s,reasons:o}=r;if(t.rework){if(r.score>=90)throw Error("Edge already excellent");let a=[...t.passes];a[r.weakest]=t.rework;let l=gd(a,n);s=Math.min(l.score,r.score+Pl);let c=dn[r.weakest].toLowerCase();o=[...l.reasons,"reworked-"+c,...r.reasons.filter(u=>u.startsWith(c+"-")).map(u=>"first-"+u)],s<l.score&&o.push("limited")}return{score:s,reasons:o,disposition:"continue",gradeCap:s>=90?3:s>=75?2:s>=50?1:0,valueFactor:.5+s/200}};function bd(i,e){let t=i.pending,n=gd(e,Ll(t[0].challenges.grind)),r=t.reduce((a,l)=>a+l.challenges.grind.stamina,0),s=t.reduce((a,l)=>a+l.challenges.grind.minutes,0),o=Math.ceil(r/2);return{section:n.weakest,stamina:o,minutes:Math.ceil(s/2),eligible:n.score<90&&i.stamina>=r+o}}function zp(i,e,t,n){let r=i.shop;if(r.pending[0]?.id!==e||r.pending[0].stage!=="grind")return!1;let s=t.rework&&bd(r,t.passes);return s&&!s.eligible?!1:Vo(i,e,"grind",yd,t,()=>{s&&(ur(r,s.stamina,0,!0),di(i,s.minutes)),n()})}function kl(i,e){let t=n=>i.includes(e.toLowerCase()+"-"+n);return[t("angle-low")&&t("angle-high")?"angle unsteady":t("angle-low")?"angle low":t("angle-high")?"angle high":"",t("early")?"ended early":t("late")?"ended late":""].filter(Boolean).join(", ")||"steady"}function Vp(i,e=!0){let{score:t,reasons:n}=i,r=t>=90?"Excellent":t>=75?"Good":t>=50?"Fair":"Rough",s=["Edge "+t+"/100",r];e&&s.push(...dn.map(a=>a+" "+kl(n,a))),n.includes("uneven")&&s.push("Uneven edge");let o=dn.find(a=>n.includes("reworked-"+a.toLowerCase()));if(o){let a=n.filter(l=>l.startsWith("first-")).map(l=>l.slice(6));s.push(o+" reworked (was "+kl(a,o)+")"),n.includes("limited")&&s.push("Gain capped at +"+Pl)}return s.join(" \xB7 ")}function Wp(i){return i&&!i.reasons.includes("automatic")?'<p class="edge-report">'+Vp(i)+"</p>":""}function Xp(i){if(!i||i.reasons.includes("automatic"))return"";if(i.score>=90)return" The edge is even from base to tip.";let e=dn.find(r=>kl(i.reasons,r)!=="steady");if(!e)return" I can still see where the edge was reworked.";let t=r=>i.reasons.includes(e.toLowerCase()+"-"+r),n=" at the "+e.toLowerCase();return t("early")?" The edge looks rushed"+n+".":t("late")?" You lingered too long"+n+".":" The angle wanders"+n+"."}var Hp=i=>Xo(i)?Math.round(i):i<45?Math.floor(i):Math.ceil(i),Gp=(i,e)=>`
  <div class="readout">${e}<span class="${i}-text"></span></div>
  <div class="gauge"><b class="${i}"></b></div>`;function qp(i,e,t){let n=i.pending[0],r=n.challenges.grind,s=Ll(r),o={passes:[]},a=document.createElement("dialog");a.id="grind",a.setAttribute("aria-labelledby","wheel-title"),a.innerHTML=`
    <small>Grinding wheel \xB7 3 of 3</small>
    <h2 id="wheel-title"></h2>
    <div class="passes">${dn.map(W=>"<div>"+W+"<span></span></div>").join("")}</div>
    <div class="scene" aria-hidden="true">
      <div class="stone"></div><div class="blank"><b></b></div><div class="glint">\u2726</div>
    </div>
    <div class="play">
      ${Gp("angle","Angle")}${Gp("time","Lift")}
      <p>Use \u2190 / \u2192 to keep the angle in the bracket. Hold Space or Contact, then release in the lift bracket. Aim for 45\u201355 on both.</p>
      <div class="keys">
        <button aria-label="Lower angle">\u2190</button>
        <button class="primary" autofocus>Contact</button>
        <button aria-label="Raise angle">\u2192</button>
      </div>
    </div>
    <p role="status"></p>
    <button class="redo" hidden></button>
    <button class="accept primary" hidden>Finish &amp; stock</button>`;let l=W=>a.querySelector(W);l("h2").textContent=e;let c=[...a.querySelectorAll(".passes div")],u=l(".play"),d=l("[role=status]"),f=l(".angle"),p=l(".time"),g=l(".blank"),x=l(".angle-text"),m=l(".time-text"),[h,b,v,y,C]=a.querySelectorAll("button"),E=0,A=0,R=0,M=0,_,T;function k(W){let ge=Wo(W,s),pe=Math.max(0,Math.min(100,Il(A,E,ge)));f.style.left=pe+"%",p.style.left=ge+"%",g.style.transform="rotate("+(pe-50)/5+"deg)",x.textContent=Hp(pe)+" \xB7 "+(Xo(pe)?"Aligned":pe<45?"Raise \u2192":"\u2190 Lower"),m.textContent=Hp(ge)+" \xB7 "+(_===void 0?"Ready":Xo(ge)?"Lift now":ge<45?"Hold":"Late")}function L(W){E=W,A=[30,70,25][E],u.hidden=!1,y.hidden=C.hidden=!0,a.style.setProperty("--section",String(W)),c.forEach((ge,pe)=>ge.classList.toggle("current",pe===E)),c[E].querySelector("span").textContent=xd(E)>0?"Drifts \u2192":"\u2190 Drifts",d.textContent=(o.passes.length===dn.length?"Rework \xB7 ":"")+dn[E]+" pass \xB7 Adjust even while holding.",b.focus(),k(0)}function F(){u.hidden=!0,c[E].classList.remove("current");let W=yd(n,r,o);if(d.textContent=Vp(W,!1),C.hidden=!1,C.focus(),o.rework||W.score>=90)return;let ge=bd(i,o.passes);y.hidden=!1,y.disabled=!ge.eligible,y.textContent="Rework "+dn[ge.section]+" \xB7 +"+ge.minutes+" min \xB7 "+ge.stamina+" stamina",d.textContent+=ge.eligible?". One retry replaces this pass, even if worse. Gain up to "+Pl+" points.":". Too little stamina for rework.",y.onclick=()=>{!y.hidden&&!y.disabled&&!o.rework&&L(ge.section)}}function B(){let W=Math.max(0,performance.now()-R);k(W),W<s&&(M=requestAnimationFrame(B))}function N(W,ge){u.hidden||_!==void 0||document.hidden||(_=W,R=ge,T={angle:A,turns:[],lift:0},a.classList.add("holding"),B())}function V(W,ge){if(u.hidden||document.hidden||A+W<0||A+W>100)return;let pe=_===void 0?0:Math.max(0,ge-R);pe>=s||(A+=W,_!==void 0&&T.turns.push({at:pe,delta:W}),k(pe))}function O(){_=void 0,cancelAnimationFrame(M),a.classList.remove("holding")}function Q(){_!==void 0&&(O(),k(0),d.textContent="Contact interrupted. Hold again to restart this pass.")}function re(W,ge){if(_!==W)return;if(document.hidden)return Q();O(),T.lift=Math.max(0,ge-R);let pe=vd(T,E,s);c[E].querySelector("span").textContent=kl(pe.reasons,dn[E]),o.passes.length===dn.length?o.rework=T:o.passes.push(T),o.passes.length<dn.length?L(o.passes.length):F()}b.onpointerdown=W=>{W.button!==0||_!==void 0||(b.setPointerCapture(W.pointerId),N(W.pointerId,W.timeStamp))},b.oncontextmenu=W=>W.preventDefault(),b.onpointerup=W=>re(W.pointerId,W.timeStamp),b.onlostpointercapture=W=>{_===W.pointerId&&Q()};for(let W of[h,v]){let ge=W===h?-Xr:Xr;W.onpointerdown=pe=>{pe.button===0&&V(ge,pe.timeStamp)},W.onclick=pe=>{pe.detail||V(ge,pe.timeStamp)}}a.oncancel=W=>W.preventDefault(),a.onkeydown=W=>{if(W.stopPropagation(),W.repeat&&(W.key===" "||W.key==="Enter"))return W.preventDefault();u.hidden||W.altKey||W.ctrlKey||W.metaKey||["ArrowLeft","ArrowRight"," "].includes(W.key)&&(W.preventDefault(),W.key===" "?N("space",W.timeStamp):V(W.key==="ArrowLeft"?-Xr:Xr,W.timeStamp))},a.onkeyup=W=>{W.key===" "&&_==="space"&&(W.preventDefault(),re("space",W.timeStamp))},window.addEventListener("blur",Q),document.addEventListener("visibilitychange",Q),C.onclick=()=>{!a.open||C.hidden||(window.removeEventListener("blur",Q),document.removeEventListener("visibilitychange",Q),a.close(),a.remove(),t(o))},document.body.append(a),a.showModal(),L(0)}var Nm=0,uh=1,Um=2;var dh=1,Fm=2,_i=3,ni=0,Kt=1,Rt=2,ji=0,jr=1,Ji=2,hh=3,fh=4,Bm=5,vr=100,Om=101,zm=102,Hm=103,Gm=104,Vm=200,Wm=201,Xm=202,qm=203,dc=204,hc=205,Ym=206,$m=207,Zm=208,Km=209,jm=210,Jm=211,Qm=212,e0=213,t0=214,Nc=0,Uc=1,Fc=2,Jr=3,Bc=4,Oc=5,zc=6,Hc=7,Gc=0,n0=1,i0=2,Qi=0,r0=1,s0=2,o0=3,a0=4,l0=5,c0=6,u0=7,Kd="attached",d0="detached",ph=300,ps=301,ms=302,lo=303,Vc=304,Va=306,zt=1e3,pi=1001,yr=1002,Qt=1003,Wc=1004;var gs=1005;var fn=1006,co=1007;var si=1008;var Mi=1009,mh=1010,gh=1011,uo=1012,Xc=1013,Tr=1014,zn=1015,er=1016,qc=1017,Yc=1018,ho=1020,xh=35902,vh=1021,yh=1022,mn=1023,bh=1024,_h=1025,Js=1026,fo=1027,$c=1028,Zc=1029,Mh=1030,Kc=1031;var jc=1033,Wa=33776,Xa=33777,qa=33778,Ya=33779,Jc=35840,Qc=35841,eu=35842,tu=35843,nu=36196,iu=37492,ru=37496,su=37808,ou=37809,au=37810,lu=37811,cu=37812,uu=37813,du=37814,hu=37815,fu=37816,pu=37817,mu=37818,gu=37819,xu=37820,vu=37821,$a=36492,yu=36494,bu=36495,wh=36283,_u=36284,Mu=36285,wu=36286;var Qr=2300,es=2301,uc=2302,jd=2400,Jd=2401,Qd=2402,h0=2500;var Sh=0,Za=1,po=2,f0=3200,p0=3201;var Su=0,m0=1,tr="",lt="srgb",en="srgb-linear",la="linear",bt="srgb";var Kr=7680;var eh=519,g0=512,x0=513,v0=514,Th=515,y0=516,b0=517,_0=518,M0=519,fc=35044;var Ah="300 es",mi=2e3,ca=2001;var Xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Yp=1234567,ra=Math.PI/180,ts=180/Math.PI;function On(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function it(i,e,t){return Math.max(e,Math.min(t,i))}function Eh(i,e){return(i%e+e)%e}function $x(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Zx(i,e,t){return i!==e?(t-i)/(e-i):0}function sa(i,e,t){return(1-t)*i+t*e}function Kx(i,e,t,n){return sa(i,e,1-Math.exp(-t*n))}function jx(i,e=1){return e-Math.abs(Eh(i,e*2)-e)}function Jx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Qx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function e1(i,e){return i+Math.floor(Math.random()*(e-i+1))}function t1(i,e){return i+Math.random()*(e-i)}function n1(i){return i*(.5-Math.random())}function i1(i){i!==void 0&&(Yp=i);let e=Yp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function r1(i){return i*ra}function s1(i){return i*ts}function o1(i){return(i&i-1)===0&&i!==0}function a1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function l1(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function c1(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),d=s((e-n)/2),f=o((e-n)/2),p=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*u,l*d,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*d,a*c);break;case"ZXZ":i.set(l*d,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ti(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function yt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Hn={DEG2RAD:ra,RAD2DEG:ts,generateUUID:On,clamp:it,euclideanModulo:Eh,mapLinear:$x,inverseLerp:Zx,lerp:sa,damp:Kx,pingpong:jx,smoothstep:Jx,smootherstep:Qx,randInt:e1,randFloat:t1,randFloatSpread:n1,seededRandom:i1,degToRad:r1,radToDeg:s1,isPowerOfTwo:o1,ceilPowerOfTwo:a1,floorPowerOfTwo:l1,setQuaternionFromProperEuler:c1,normalize:yt,denormalize:ti},be=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nt=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],p=n[5],g=n[8],x=r[0],m=r[3],h=r[6],b=r[1],v=r[4],y=r[7],C=r[2],E=r[5],A=r[8];return s[0]=o*x+a*b+l*C,s[3]=o*m+a*v+l*E,s[6]=o*h+a*y+l*A,s[1]=c*x+u*b+d*C,s[4]=c*m+u*v+d*E,s[7]=c*h+u*y+d*A,s[2]=f*x+p*b+g*C,s[5]=f*m+p*v+g*E,s[8]=f*h+p*y+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,f=a*l-u*s,p=c*s-o*l,g=t*d+n*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=d*x,e[1]=(r*c-u*n)*x,e[2]=(a*n-r*o)*x,e[3]=f*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(_d.makeScale(e,t)),this}rotate(e){return this.premultiply(_d.makeRotation(-e)),this}translate(e,t){return this.premultiply(_d.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_d=new nt;function Rh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function w0(){let i=Qs("canvas");return i.style.display="block",i}var $p={};function Ka(i){i in $p||($p[i]=!0,console.warn(i))}function S0(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function T0(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function A0(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Zp=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kp=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function u1(){let i={enabled:!0,workingColorSpace:en,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===bt&&(r.r=Wi(r.r),r.g=Wi(r.g),r.b=Wi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===bt&&(r.r=Ks(r.r),r.g=Ks(r.g),r.b=Ks(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===tr?la:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[en]:{primaries:e,whitePoint:n,transfer:la,toXYZ:Zp,fromXYZ:Kp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:lt},outputColorSpaceConfig:{drawingBufferColorSpace:lt}},[lt]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:Zp,fromXYZ:Kp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:lt}}}),i}var ut=u1();function Wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ks,pc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ks===void 0&&(ks=Qs("canvas")),ks.width=e.width,ks.height=e.height;let r=ks.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=ks}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Wi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wi(t[n]/255)*255):t[n]=Wi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},d1=0,eo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:d1++}),this.uuid=On(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Md(r[o].image)):s.push(Md(r[o]))}else s=Md(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Md(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var h1=0,Ht=class i extends Xi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=pi,r=pi,s=fn,o=si,a=mn,l=Mi,c=i.DEFAULT_ANISOTROPY,u=tr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:h1++}),this.uuid=On(),this.name="",this.source=new eo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ph)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zt:e.x=e.x-Math.floor(e.x);break;case pi:e.x=e.x<0?0:1;break;case yr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zt:e.y=e.y-Math.floor(e.y);break;case pi:e.y=e.y<0?0:1;break;case yr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=ph;Ht.DEFAULT_ANISOTROPY=1;var mt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],p=l[5],g=l[9],x=l[2],m=l[6],h=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,y=(p+1)/2,C=(h+1)/2,E=(u+f)/4,A=(d+x)/4,R=(g+m)/4;return v>y&&v>C?v<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(v),r=E/n,s=A/n):y>C?y<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),n=E/r,s=R/r):C<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),n=A/s,r=R/s),this.set(n,r,s,t),this}let b=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-x)/b,this.z=(f-u)/b,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mc=class extends Xi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Ht(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new eo(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends mc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ua=class extends Ht{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var gc=class extends Ht{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],d=n[r+3],f=s[o+0],p=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(d!==x||l!==f||c!==p||u!==g){let m=1-a,h=l*f+c*p+u*g+d*x,b=h>=0?1:-1,v=1-h*h;if(v>Number.EPSILON){let C=Math.sqrt(v),E=Math.atan2(C,h*b);m=Math.sin(m*E)/C,a=Math.sin(a*E)/C}let y=a*b;if(l=l*m+f*y,c=c*m+p*y,u=u*m+g*y,d=d*m+x*y,m===1-a){let C=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=C,c*=C,u*=C,d*=C}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],d=s[o],f=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+u*d+l*p-c*f,e[t+1]=l*g+u*f+c*d-a*p,e[t+2]=c*g+u*p+a*f-l*d,e[t+3]=u*g-a*d-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),d=a(s/2),f=l(n/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*d+c*p*g,this._y=c*p*d-f*u*g,this._z=c*u*g+f*p*d,this._w=c*u*d-f*p*g;break;case"YXZ":this._x=f*u*d+c*p*g,this._y=c*p*d-f*u*g,this._z=c*u*g-f*p*d,this._w=c*u*d+f*p*g;break;case"ZXY":this._x=f*u*d-c*p*g,this._y=c*p*d+f*u*g,this._z=c*u*g+f*p*d,this._w=c*u*d-f*p*g;break;case"ZYX":this._x=f*u*d-c*p*g,this._y=c*p*d+f*u*g,this._z=c*u*g-f*p*d,this._w=c*u*d+f*p*g;break;case"YZX":this._x=f*u*d+c*p*g,this._y=c*p*d+f*u*g,this._z=c*u*g-f*p*d,this._w=c*u*d-f*p*g;break;case"XZY":this._x=f*u*d-c*p*g,this._y=c*p*d-f*u*g,this._z=c*u*g+f*p*d,this._w=c*u*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=n+a+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=r*d+this._y*f,this._z=s*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),d=2*(s*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-s*d,this.z=r+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wd.copy(this).projectOnVector(e),this.sub(wd)}reflect(e){return this.sub(wd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wd=new U,jp=new pn,tn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Jn):Jn.fromBufferAttribute(s,o),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Dl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Dl.copy(n.boundingBox)),Dl.applyMatrix4(e.matrixWorld),this.union(Dl)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qo),Nl.subVectors(this.max,qo),Ds.subVectors(e.a,qo),Ns.subVectors(e.b,qo),Us.subVectors(e.c,qo),hr.subVectors(Ns,Ds),fr.subVectors(Us,Ns),qr.subVectors(Ds,Us);let t=[0,-hr.z,hr.y,0,-fr.z,fr.y,0,-qr.z,qr.y,hr.z,0,-hr.x,fr.z,0,-fr.x,qr.z,0,-qr.x,-hr.y,hr.x,0,-fr.y,fr.x,0,-qr.y,qr.x,0];return!Sd(t,Ds,Ns,Us,Nl)||(t=[1,0,0,0,1,0,0,0,1],!Sd(t,Ds,Ns,Us,Nl))?!1:(Ul.crossVectors(hr,fr),t=[Ul.x,Ul.y,Ul.z],Sd(t,Ds,Ns,Us,Nl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ni=[new U,new U,new U,new U,new U,new U,new U,new U],Jn=new U,Dl=new tn,Ds=new U,Ns=new U,Us=new U,hr=new U,fr=new U,qr=new U,qo=new U,Nl=new U,Ul=new U,Yr=new U;function Sd(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Yr.fromArray(i,s);let a=r.x*Math.abs(Yr.x)+r.y*Math.abs(Yr.y)+r.z*Math.abs(Yr.z),l=e.dot(Yr),c=t.dot(Yr),u=n.dot(Yr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var f1=new tn,Yo=new U,Td=new U,bn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):f1.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yo.subVectors(e,this.center);let t=Yo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Yo,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Td.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yo.copy(e.center).add(Td)),this.expandByPoint(Yo.copy(e.center).sub(Td))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ui=new U,Ad=new U,Fl=new U,pr=new U,Ed=new U,Bl=new U,Rd=new U,ns=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ui.copy(this.origin).addScaledVector(this.direction,t),Ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ad.copy(e).add(t).multiplyScalar(.5),Fl.copy(t).sub(e).normalize(),pr.copy(this.origin).sub(Ad);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Fl),a=pr.dot(this.direction),l=-pr.dot(Fl),c=pr.lengthSq(),u=Math.abs(1-o*o),d,f,p,g;if(u>0)if(d=o*l-a,f=o*a-l,g=s*u,d>=0)if(f>=-g)if(f<=g){let x=1/u;d*=x,f*=x,p=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=s,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-o*s+a)),f=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(d=Math.max(0,-(o*s+a)),f=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+f*(f+2*l)+c);else f=o>0?-s:s,d=Math.max(0,-(o*f+a)),p=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Ad).addScaledVector(Fl,f),p}intersectSphere(e,t){Ui.subVectors(e.center,this.origin);let n=Ui.dot(this.direction),r=Ui.dot(Ui)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ui)!==null}intersectTriangle(e,t,n,r,s){Ed.subVectors(t,e),Bl.subVectors(n,e),Rd.crossVectors(Ed,Bl);let o=this.direction.dot(Rd),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;pr.subVectors(this.origin,e);let l=a*this.direction.dot(Bl.crossVectors(pr,Bl));if(l<0)return null;let c=a*this.direction.dot(Ed.cross(pr));if(c<0||l+c>o)return null;let u=-a*pr.dot(Rd);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tt=class i{constructor(e,t,n,r,s,o,a,l,c,u,d,f,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,d,f,p,g,x,m)}set(e,t,n,r,s,o,a,l,c,u,d,f,p,g,x,m){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=d,h[14]=f,h[3]=p,h[7]=g,h[11]=x,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Fs.setFromMatrixColumn(e,0).length(),s=1/Fs.setFromMatrixColumn(e,1).length(),o=1/Fs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let f=o*u,p=o*d,g=a*u,x=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,p=l*d,g=c*u,x=c*d;t[0]=f+x*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,p=l*d,g=c*u,x=c*d;t[0]=f-x*a,t[4]=-o*d,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,p=o*d,g=a*u,x=a*d;t[0]=l*u,t[4]=g*c-p,t[8]=f*c+x,t[1]=l*d,t[5]=x*c+f,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-f*d,t[8]=g*d+p,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*d+g,t[10]=f-x*d}else if(e.order==="XZY"){let f=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+x,t[5]=o*u,t[9]=p*d-g,t[2]=g*d-p,t[6]=a*u,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(p1,e,m1)}lookAt(e,t,n){let r=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),mr.crossVectors(n,Rn),mr.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),mr.crossVectors(n,Rn)),mr.normalize(),Ol.crossVectors(Rn,mr),r[0]=mr.x,r[4]=Ol.x,r[8]=Rn.x,r[1]=mr.y,r[5]=Ol.y,r[9]=Rn.y,r[2]=mr.z,r[6]=Ol.z,r[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],p=n[13],g=n[2],x=n[6],m=n[10],h=n[14],b=n[3],v=n[7],y=n[11],C=n[15],E=r[0],A=r[4],R=r[8],M=r[12],_=r[1],T=r[5],k=r[9],L=r[13],F=r[2],B=r[6],N=r[10],V=r[14],O=r[3],Q=r[7],re=r[11],W=r[15];return s[0]=o*E+a*_+l*F+c*O,s[4]=o*A+a*T+l*B+c*Q,s[8]=o*R+a*k+l*N+c*re,s[12]=o*M+a*L+l*V+c*W,s[1]=u*E+d*_+f*F+p*O,s[5]=u*A+d*T+f*B+p*Q,s[9]=u*R+d*k+f*N+p*re,s[13]=u*M+d*L+f*V+p*W,s[2]=g*E+x*_+m*F+h*O,s[6]=g*A+x*T+m*B+h*Q,s[10]=g*R+x*k+m*N+h*re,s[14]=g*M+x*L+m*V+h*W,s[3]=b*E+v*_+y*F+C*O,s[7]=b*A+v*T+y*B+C*Q,s[11]=b*R+v*k+y*N+C*re,s[15]=b*M+v*L+y*V+C*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],p=e[14],g=e[3],x=e[7],m=e[11],h=e[15];return g*(+s*l*d-r*c*d-s*a*f+n*c*f+r*a*p-n*l*p)+x*(+t*l*p-t*c*f+s*o*f-r*o*p+r*c*u-s*l*u)+m*(+t*c*d-t*a*p-s*o*d+n*o*p+s*a*u-n*c*u)+h*(-r*a*u-t*l*d+t*a*f+r*o*d-n*o*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],p=e[11],g=e[12],x=e[13],m=e[14],h=e[15],b=d*m*c-x*f*c+x*l*p-a*m*p-d*l*h+a*f*h,v=g*f*c-u*m*c-g*l*p+o*m*p+u*l*h-o*f*h,y=u*x*c-g*d*c+g*a*p-o*x*p-u*a*h+o*d*h,C=g*d*l-u*x*l-g*a*f+o*x*f+u*a*m-o*d*m,E=t*b+n*v+r*y+s*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return e[0]=b*A,e[1]=(x*f*s-d*m*s-x*r*p+n*m*p+d*r*h-n*f*h)*A,e[2]=(a*m*s-x*l*s+x*r*c-n*m*c-a*r*h+n*l*h)*A,e[3]=(d*l*s-a*f*s-d*r*c+n*f*c+a*r*p-n*l*p)*A,e[4]=v*A,e[5]=(u*m*s-g*f*s+g*r*p-t*m*p-u*r*h+t*f*h)*A,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*h-t*l*h)*A,e[7]=(o*f*s-u*l*s+u*r*c-t*f*c-o*r*p+t*l*p)*A,e[8]=y*A,e[9]=(g*d*s-u*x*s-g*n*p+t*x*p+u*n*h-t*d*h)*A,e[10]=(o*x*s-g*a*s+g*n*c-t*x*c-o*n*h+t*a*h)*A,e[11]=(u*a*s-o*d*s-u*n*c+t*d*c+o*n*p-t*a*p)*A,e[12]=C*A,e[13]=(u*x*r-g*d*r+g*n*f-t*x*f-u*n*m+t*d*m)*A,e[14]=(g*a*r-o*x*r-g*n*l+t*x*l+o*n*m-t*a*m)*A,e[15]=(o*d*r-u*a*r+u*n*l-t*d*l-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,d=a+a,f=s*c,p=s*u,g=s*d,x=o*u,m=o*d,h=a*d,b=l*c,v=l*u,y=l*d,C=n.x,E=n.y,A=n.z;return r[0]=(1-(x+h))*C,r[1]=(p+y)*C,r[2]=(g-v)*C,r[3]=0,r[4]=(p-y)*E,r[5]=(1-(f+h))*E,r[6]=(m+b)*E,r[7]=0,r[8]=(g+v)*A,r[9]=(m-b)*A,r[10]=(1-(f+x))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Fs.set(r[0],r[1],r[2]).length(),o=Fs.set(r[4],r[5],r[6]).length(),a=Fs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Qn.copy(this);let c=1/s,u=1/o,d=1/a;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=u,Qn.elements[5]*=u,Qn.elements[6]*=u,Qn.elements[8]*=d,Qn.elements[9]*=d,Qn.elements[10]*=d,t.setFromRotationMatrix(Qn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=mi){let l=this.elements,c=2*s/(t-e),u=2*s/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,g;if(a===mi)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===ca)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=mi){let l=this.elements,c=1/(t-e),u=1/(n-r),d=1/(o-s),f=(t+e)*c,p=(n+r)*u,g,x;if(a===mi)g=(o+s)*d,x=-2*d;else if(a===ca)g=s*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Fs=new U,Qn=new tt,p1=new U(0,0,0),m1=new U(1,1,1),mr=new U,Ol=new U,Rn=new U,Jp=new tt,Qp=new pn,_n=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],d=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(it(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-it(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Jp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qp.setFromEuler(this),this.setFromQuaternion(Qp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER="XYZ";var da=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},g1=0,em=new U,Bs=new pn,Fi=new tt,zl=new U,$o=new U,x1=new U,v1=new pn,tm=new U(1,0,0),nm=new U(0,1,0),im=new U(0,0,1),rm={type:"added"},y1={type:"removed"},Os={type:"childadded",child:null},Cd={type:"childremoved",child:null},St=class i extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:g1++}),this.uuid=On(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new _n,n=new pn,r=new U(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new tt},normalMatrix:{value:new nt}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(tm,e)}rotateY(e){return this.rotateOnAxis(nm,e)}rotateZ(e){return this.rotateOnAxis(im,e)}translateOnAxis(e,t){return em.copy(e).applyQuaternion(this.quaternion),this.position.add(em.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tm,e)}translateY(e){return this.translateOnAxis(nm,e)}translateZ(e){return this.translateOnAxis(im,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?zl.copy(e):zl.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),$o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt($o,zl,this.up):Fi.lookAt(zl,$o,this.up),this.quaternion.setFromRotationMatrix(Fi),r&&(Fi.extractRotation(r.matrixWorld),Bs.setFromRotationMatrix(Fi),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rm),Os.child=e,this.dispatchEvent(Os),Os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(y1),Cd.child=e,this.dispatchEvent(Cd),Cd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rm),Os.child=e,this.dispatchEvent(Os),Os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,e,x1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,v1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};St.DEFAULT_UP=new U(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=new U,Bi=new U,Id=new U,Oi=new U,zs=new U,Hs=new U,sm=new U,Pd=new U,Ld=new U,kd=new U,Dd=new mt,Nd=new mt,Ud=new mt,Hi=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ei.subVectors(e,t),r.cross(ei);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ei.subVectors(r,t),Bi.subVectors(n,t),Id.subVectors(e,t);let o=ei.dot(ei),a=ei.dot(Bi),l=ei.dot(Id),c=Bi.dot(Bi),u=Bi.dot(Id),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let f=1/d,p=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Oi.x),l.addScaledVector(o,Oi.y),l.addScaledVector(a,Oi.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Dd.setScalar(0),Nd.setScalar(0),Ud.setScalar(0),Dd.fromBufferAttribute(e,t),Nd.fromBufferAttribute(e,n),Ud.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Dd,s.x),o.addScaledVector(Nd,s.y),o.addScaledVector(Ud,s.z),o}static isFrontFacing(e,t,n,r){return ei.subVectors(n,t),Bi.subVectors(e,t),ei.cross(Bi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),ei.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;zs.subVectors(r,n),Hs.subVectors(s,n),Pd.subVectors(e,n);let l=zs.dot(Pd),c=Hs.dot(Pd);if(l<=0&&c<=0)return t.copy(n);Ld.subVectors(e,r);let u=zs.dot(Ld),d=Hs.dot(Ld);if(u>=0&&d<=u)return t.copy(r);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(zs,o);kd.subVectors(e,s);let p=zs.dot(kd),g=Hs.dot(kd);if(g>=0&&p<=g)return t.copy(s);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Hs,a);let m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return sm.subVectors(s,r),a=(d-u)/(d-u+(p-g)),t.copy(r).addScaledVector(sm,a);let h=1/(m+x+f);return o=x*h,a=f*h,t.copy(n).addScaledVector(zs,o).addScaledVector(Hs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},E0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gr={h:0,s:0,l:0},Hl={h:0,s:0,l:0};function Fd(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=ut.workingColorSpace){if(e=Eh(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Fd(o,s,e+1/3),this.g=Fd(o,s,e),this.b=Fd(o,s,e-1/3)}return ut.toWorkingColorSpace(this,r),this}setStyle(e,t=lt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=lt){let n=E0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}copyLinearToSRGB(e){return this.r=Ks(e.r),this.g=Ks(e.g),this.b=Ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=lt){return ut.fromWorkingColorSpace(on.copy(this),e),Math.round(it(on.r*255,0,255))*65536+Math.round(it(on.g*255,0,255))*256+Math.round(it(on.b*255,0,255))}getHexString(e=lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.fromWorkingColorSpace(on.copy(this),t);let n=on.r,r=on.g,s=on.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-n)/d+2;break;case s:l=(n-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.fromWorkingColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=lt){ut.fromWorkingColorSpace(on.copy(this),e);let t=on.r,n=on.g,r=on.b;return e!==lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(gr),this.setHSL(gr.h+e,gr.s+t,gr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gr),e.getHSL(Hl);let n=sa(gr.h,Hl.h,t),r=sa(gr.s,Hl.s,t),s=sa(gr.l,Hl.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Ge;Ge.NAMES=E0;var b1=0,an=class extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:b1++}),this.uuid=On(),this.name="",this.type="Material",this.blending=jr,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dc,this.blendDst=hc,this.blendEquation=vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kr,this.stencilZFail=Kr,this.stencilZPass=Kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==jr&&(n.blending=this.blending),this.side!==ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==dc&&(n.blendSrc=this.blendSrc),this.blendDst!==hc&&(n.blendDst=this.blendDst),this.blendEquation!==vr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Jr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==eh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Kr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Kr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Kr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},dt=class extends an{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gi=_1();function _1(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,r[l]=24,r[l|256]=24):(n[l]=31744,n[l|256]=64512,r[l]=13,r[l|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,s[l]=c|u}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function M1(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=it(i,-65504,65504),Gi.floatView[0]=i;let e=Gi.uint32View[0],t=e>>23&511;return Gi.baseTable[t]+((e&8388607)>>Gi.shiftTable[t])}function w1(i){let e=i>>10;return Gi.uint32View[0]=Gi.mantissaTable[Gi.offsetTable[e]+(i&1023)]+Gi.exponentTable[e],Gi.floatView[0]}var ha=class{static toHalfFloat(e){return M1(e)}static fromHalfFloat(e){return w1(e)}},Ft=new U,Gl=new be,S1=0,Dt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:S1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=fc,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Gl.fromBufferAttribute(this,t),Gl.applyMatrix3(e),this.setXY(t,Gl.x,Gl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ti(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ti(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ti(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ti(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),r=yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),r=yt(r,this.array),s=yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fc&&(e.usage=this.usage),e}};var fa=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var pa=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ve=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}},T1=0,Bn=new tt,Bd=new St,Gs=new U,Cn=new tn,Zo=new tn,Yt=new U,at=class i extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:T1++}),this.uuid=On(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rh(e)?pa:fa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new nt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return Bd.lookAt(e),Bd.updateMatrix(),this.applyMatrix4(Bd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ve(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Cn.setFromBufferAttribute(s),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Zo.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(Cn.min,Zo.min),Cn.expandByPoint(Yt),Yt.addVectors(Cn.max,Zo.max),Cn.expandByPoint(Yt)):(Cn.expandByPoint(Zo.min),Cn.expandByPoint(Zo.max))}Cn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Yt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Yt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Yt.fromBufferAttribute(a,c),l&&(Gs.fromBufferAttribute(e,c),Yt.add(Gs)),r=Math.max(r,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<n.count;R++)a[R]=new U,l[R]=new U;let c=new U,u=new U,d=new U,f=new be,p=new be,g=new be,x=new U,m=new U;function h(R,M,_){c.fromBufferAttribute(n,R),u.fromBufferAttribute(n,M),d.fromBufferAttribute(n,_),f.fromBufferAttribute(s,R),p.fromBufferAttribute(s,M),g.fromBufferAttribute(s,_),u.sub(c),d.sub(c),p.sub(f),g.sub(f);let T=1/(p.x*g.y-g.x*p.y);isFinite(T)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(T),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(T),a[R].add(x),a[M].add(x),a[_].add(x),l[R].add(m),l[M].add(m),l[_].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let R=0,M=b.length;R<M;++R){let _=b[R],T=_.start,k=_.count;for(let L=T,F=T+k;L<F;L+=3)h(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let v=new U,y=new U,C=new U,E=new U;function A(R){C.fromBufferAttribute(r,R),E.copy(C);let M=a[R];v.copy(M),v.sub(C.multiplyScalar(C.dot(M))).normalize(),y.crossVectors(E,M);let T=y.dot(l[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,T)}for(let R=0,M=b.length;R<M;++R){let _=b[R],T=_.start,k=_.count;for(let L=T,F=T+k;L<F;L+=3)A(e.getX(L+0)),A(e.getX(L+1)),A(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let r=new U,s=new U,o=new U,a=new U,l=new U,c=new U,u=new U,d=new U;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,f=new c.constructor(l.length*u),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*u;for(let h=0;h<u;h++)f[g++]=c[p++]}return new Dt(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){let f=c[u],p=e(f,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let p=c[d];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],d=s[c];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},om=new tt,$r=new ns,Vl=new bn,am=new U,Wl=new U,Xl=new U,ql=new U,Od=new U,Yl=new U,lm=new U,$l=new U,Qe=class extends St{constructor(e=new at,t=new dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Yl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],d=s[l];u!==0&&(Od.fromBufferAttribute(d,e),o?Yl.addScaledVector(Od,u):Yl.addScaledVector(Od.sub(t),u))}t.add(Yl)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vl.copy(n.boundingSphere),Vl.applyMatrix4(s),$r.copy(e.ray).recast(e.near),!(Vl.containsPoint($r.origin)===!1&&($r.intersectSphere(Vl,am)===null||$r.origin.distanceToSquared(am)>(e.far-e.near)**2))&&(om.copy(s).invert(),$r.copy(e.ray).applyMatrix4(om),!(n.boundingBox!==null&&$r.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$r)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],h=o[m.materialIndex],b=Math.max(m.start,p.start),v=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=b,C=v;y<C;y+=3){let E=a.getX(y),A=a.getX(y+1),R=a.getX(y+2);r=Zl(this,h,e,n,c,u,d,E,A,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,h=x;m<h;m+=3){let b=a.getX(m),v=a.getX(m+1),y=a.getX(m+2);r=Zl(this,o,e,n,c,u,d,b,v,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],h=o[m.materialIndex],b=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=b,C=v;y<C;y+=3){let E=y,A=y+1,R=y+2;r=Zl(this,h,e,n,c,u,d,E,A,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,h=x;m<h;m+=3){let b=m,v=m+1,y=m+2;r=Zl(this,o,e,n,c,u,d,b,v,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function A1(i,e,t,n,r,s,o,a){let l;if(e.side===Kt?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===ni,a),l===null)return null;$l.copy(a),$l.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo($l);return c<t.near||c>t.far?null:{distance:c,point:$l.clone(),object:i}}function Zl(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Wl),i.getVertexPosition(l,Xl),i.getVertexPosition(c,ql);let u=A1(i,e,t,n,Wl,Xl,ql,lm);if(u){let d=new U;Hi.getBarycoord(lm,Wl,Xl,ql,d),r&&(u.uv=Hi.getInterpolatedAttribute(r,a,l,c,d,new be)),s&&(u.uv1=Hi.getInterpolatedAttribute(s,a,l,c,d,new be)),o&&(u.normal=Hi.getInterpolatedAttribute(o,a,l,c,d,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new U,materialIndex:0};Hi.getNormal(Wl,Xl,ql,f.normal),u.face=f,u.barycoord=d}return u}var nn=class i extends at{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],d=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(u,3)),this.setAttribute("uv",new Ve(d,2));function g(x,m,h,b,v,y,C,E,A,R,M){let _=y/A,T=C/R,k=y/2,L=C/2,F=E/2,B=A+1,N=R+1,V=0,O=0,Q=new U;for(let re=0;re<N;re++){let W=re*T-L;for(let ge=0;ge<B;ge++){let pe=ge*_-k;Q[x]=pe*b,Q[m]=W*v,Q[h]=F,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[m]=0,Q[h]=E>0?1:-1,u.push(Q.x,Q.y,Q.z),d.push(ge/A),d.push(1-re/R),V+=1}}for(let re=0;re<R;re++)for(let W=0;W<A;W++){let ge=f+W+B*re,pe=f+W+B*(re+1),ee=f+(W+1)+B*(re+1),ne=f+(W+1)+B*re;l.push(ge,pe,ne),l.push(pe,ee,ne),O+=6}a.addGroup(p,O,M),p+=O,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function xs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function ln(i){let e={};for(let t=0;t<i.length;t++){let n=xs(i[t]);for(let r in n)e[r]=n[r]}return e}function E1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ch(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var R0={clone:xs,merge:ln},R1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gt=class extends an{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=R1,this.fragmentShader=C1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xs(e.uniforms),this.uniformsGroups=E1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ma=class extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=mi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xr=new U,cm=new be,um=new be,Bt=class extends ma{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ts*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ra*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ts*2*Math.atan(Math.tan(ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xr.x,xr.y).multiplyScalar(-e/xr.z),xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xr.x,xr.y).multiplyScalar(-e/xr.z)}getViewSize(e,t){return this.getViewBounds(e,cm,um),t.subVectors(um,cm)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ra*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Vs=-90,Ws=1,xc=class extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Bt(Vs,Ws,e,t);r.layers=this.layers,this.add(r);let s=new Bt(Vs,Ws,e,t);s.layers=this.layers,this.add(s);let o=new Bt(Vs,Ws,e,t);o.layers=this.layers,this.add(o);let a=new Bt(Vs,Ws,e,t);a.layers=this.layers,this.add(a);let l=new Bt(Vs,Ws,e,t);l.layers=this.layers,this.add(l);let c=new Bt(Vs,Ws,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===mi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ca)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(d,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ga=class extends Ht{constructor(e=[],t=ps,n,r,s,o,a,l,c,u){super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vc=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ga(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:fn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new nn(5,5,5),s=new Gt({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:ji});s.uniforms.tEquirect.value=t;let o=new Qe(r,s),a=t.minFilter;return t.minFilter===si&&(t.minFilter=fn),new xc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},gt=class extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}},I1={type:"move"},to=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),h=this._getHandJoint(c,x);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(I1)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},is=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var rs=class extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ss=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=fc,this.updateRanges=[],this.version=0,this.uuid=On()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=On()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=On()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},hn=new U,br=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ti(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ti(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ti(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ti(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),r=yt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),r=yt(r,this.array),s=yt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},_r=class extends an{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xs,Ko=new U,qs=new U,Ys=new U,$s=new be,jo=new be,C0=new tt,Kl=new U,Jo=new U,jl=new U,dm=new be,zd=new be,hm=new be,os=class extends St{constructor(e=new _r){if(super(),this.isSprite=!0,this.type="Sprite",Xs===void 0){Xs=new at;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ss(t,5);Xs.setIndex([0,1,2,0,2,3]),Xs.setAttribute("position",new br(n,3,0,!1)),Xs.setAttribute("uv",new br(n,2,3,!1))}this.geometry=Xs,this.material=e,this.center=new be(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qs.setFromMatrixScale(this.matrixWorld),C0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ys.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qs.multiplyScalar(-Ys.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;Jl(Kl.set(-.5,-.5,0),Ys,o,qs,r,s),Jl(Jo.set(.5,-.5,0),Ys,o,qs,r,s),Jl(jl.set(.5,.5,0),Ys,o,qs,r,s),dm.set(0,0),zd.set(1,0),hm.set(1,1);let a=e.ray.intersectTriangle(Kl,Jo,jl,!1,Ko);if(a===null&&(Jl(Jo.set(-.5,.5,0),Ys,o,qs,r,s),zd.set(0,1),a=e.ray.intersectTriangle(Kl,jl,Jo,!1,Ko),a===null))return;let l=e.ray.origin.distanceTo(Ko);l<e.near||l>e.far||t.push({distance:l,point:Ko.clone(),uv:Hi.getInterpolation(Ko,Kl,Jo,jl,dm,zd,hm,new be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Jl(i,e,t,n,r,s){$s.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(jo.x=s*$s.x-r*$s.y,jo.y=r*$s.x+s*$s.y):jo.copy($s),i.copy(e),i.x+=jo.x,i.y+=jo.y,i.applyMatrix4(C0)}var fm=new U,pm=new mt,mm=new mt,P1=new U,gm=new tt,Ql=new U,Hd=new bn,xm=new tt,Gd=new ns,xa=class extends Qe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Kd,this.bindMatrix=new tt,this.bindMatrixInverse=new tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new tn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ql),this.boundingBox.expandByPoint(Ql)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ql),this.boundingSphere.expandByPoint(Ql)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hd.copy(this.boundingSphere),Hd.applyMatrix4(r),e.ray.intersectsSphere(Hd)!==!1&&(xm.copy(r).invert(),Gd.copy(e.ray).applyMatrix4(xm),!(this.boundingBox!==null&&Gd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Gd)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new mt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Kd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===d0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;pm.fromBufferAttribute(r.attributes.skinIndex,e),mm.fromBufferAttribute(r.attributes.skinWeight,e),fm.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=mm.getComponent(s);if(o!==0){let a=pm.getComponent(s);gm.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(P1.copy(fm).applyMatrix4(gm),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},no=class extends St{constructor(){super(),this.isBone=!0,this.type="Bone"}},as=class extends Ht{constructor(e=null,t=1,n=1,r,s,o,a,l,c=Qt,u=Qt,d,f){super(null,o,a,l,c,u,r,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vm=new tt,L1=new tt,va=class i{constructor(e=[],t=[]){this.uuid=On(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new tt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new tt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:L1;vm.multiplyMatrices(a,t[s]),vm.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new as(t,e,e,mn,zn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new no),this.bones.push(o),this.boneInverses.push(new tt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Mr=class extends Dt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zs=new tt,ym=new tt,ec=[],bm=new tn,k1=new tt,Qo=new Qe,ea=new bn,ya=class extends Qe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Mr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,k1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zs),bm.copy(e.boundingBox).applyMatrix4(Zs),this.boundingBox.union(bm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zs),ea.copy(e.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(ea)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Qo.geometry=this.geometry,Qo.material=this.material,Qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ea.copy(this.boundingSphere),ea.applyMatrix4(n),e.ray.intersectsSphere(ea)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Zs),ym.multiplyMatrices(n,Zs),Qo.matrixWorld=ym,Qo.raycast(e,ec);for(let o=0,a=ec.length;o<a;o++){let l=ec[o];l.instanceId=s,l.object=this,t.push(l)}ec.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new as(new Float32Array(r*this.count),r,this.count,$c,zn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Vd=new U,D1=new U,N1=new nt,fi=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Vd.subVectors(n,t).cross(D1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Vd),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||N1.getNormalMatrix(e),r=this.coplanarPoint(Vd).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zr=new bn,tc=new U,io=class{constructor(e=new fi,t=new fi,n=new fi,r=new fi,s=new fi,o=new fi){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mi){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],d=r[6],f=r[7],p=r[8],g=r[9],x=r[10],m=r[11],h=r[12],b=r[13],v=r[14],y=r[15];if(n[0].setComponents(l-s,f-c,m-p,y-h).normalize(),n[1].setComponents(l+s,f+c,m+p,y+h).normalize(),n[2].setComponents(l+o,f+u,m+g,y+b).normalize(),n[3].setComponents(l-o,f-u,m-g,y-b).normalize(),n[4].setComponents(l-a,f-d,m-x,y-v).normalize(),t===mi)n[5].setComponents(l+a,f+d,m+x,y+v).normalize();else if(t===ca)n[5].setComponents(a,d,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zr)}intersectsSprite(e){return Zr.center.set(0,0,0),Zr.radius=.7071067811865476,Zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(tc.x=r.normal.x>0?e.max.x:e.min.x,tc.y=r.normal.y>0?e.max.y:e.min.y,tc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(tc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ro=class extends an{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},yc=new U,bc=new U,_m=new tt,ta=new ns,nc=new bn,Wd=new U,Mm=new U,ls=class extends St{constructor(e=new at,t=new ro){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)yc.fromBufferAttribute(t,r-1),bc.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=yc.distanceTo(bc);e.setAttribute("lineDistance",new Ve(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nc.copy(n.boundingSphere),nc.applyMatrix4(r),nc.radius+=s,e.ray.intersectsSphere(nc)===!1)return;_m.copy(r).invert(),ta.copy(e.ray).applyMatrix4(_m);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let h=u.getX(x),b=u.getX(x+1),v=ic(this,e,ta,l,h,b,x);v&&t.push(v)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(p),h=ic(this,e,ta,l,x,m,g-1);h&&t.push(h)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let h=ic(this,e,ta,l,x,x+1,x);h&&t.push(h)}if(this.isLineLoop){let x=ic(this,e,ta,l,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ic(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(yc.fromBufferAttribute(a,r),bc.fromBufferAttribute(a,s),t.distanceSqToSegment(yc,bc,Wd,Mm)>n)return;Wd.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Wd);if(!(c<e.near||c>e.far))return{distance:c,point:Mm.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var wm=new U,Sm=new U,ba=class extends ls{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)wm.fromBufferAttribute(t,r),Sm.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+wm.distanceTo(Sm);e.setAttribute("lineDistance",new Ve(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},_a=class extends ls{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ii=class extends an{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Tm=new tt,th=new ns,rc=new bn,sc=new U,gi=class extends St{constructor(e=new at,t=new ii){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rc.copy(n.boundingSphere),rc.applyMatrix4(r),rc.radius+=s,e.ray.intersectsSphere(rc)===!1)return;Tm.copy(r).invert(),th.copy(e.ray).applyMatrix4(Tm);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=f,x=p;g<x;g++){let m=c.getX(g);sc.fromBufferAttribute(d,m),Am(sc,m,l,r,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let g=f,x=p;g<x;g++)sc.fromBufferAttribute(d,g),Am(sc,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Am(i,e,t,n,r,s,o){let a=th.distanceSqToPoint(i);if(a<t){let l=new U;th.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var In=class extends Ht{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},cs=class extends Ht{constructor(e,t,n=Tr,r,s,o,a=Qt,l=Qt,c,u=Js){if(u!==Js&&u!==fo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new eo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],f=n[r+1]-u,p=(o-u)/f;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new be:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],s=[],o=[],a=new U,l=new tt;for(let p=0;p<=e;p++){let g=p/e;r[p]=this.getTangentAt(g,new U)}s[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(it(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(it(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},so=class extends Pn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new be){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*d+this.aX,c=f*d+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_c=class extends so{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ih(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,d){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+d)+(l-a)/d;f*=u,p*=u,r(o,a,f,p)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var oc=new U,Xd=new Ih,qd=new Ih,Yd=new Ih,wr=class extends Pn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(oc.subVectors(r[0],r[1]).add(r[0]),c=oc);let d=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(oc.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=oc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(u),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Xd.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,g,x,m),qd.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,g,x,m),Yd.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(Xd.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),qd.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),Yd.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return n.set(Xd.calc(l),qd.calc(l),Yd.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Em(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function U1(i,e){let t=1-i;return t*t*e}function F1(i,e){return 2*(1-i)*i*e}function B1(i,e){return i*i*e}function oa(i,e,t,n){return U1(i,e)+F1(i,t)+B1(i,n)}function O1(i,e){let t=1-i;return t*t*t*e}function z1(i,e){let t=1-i;return 3*t*t*i*e}function H1(i,e){return 3*(1-i)*i*i*e}function G1(i,e){return i*i*i*e}function aa(i,e,t,n,r){return O1(i,e)+z1(i,t)+H1(i,n)+G1(i,r)}var Ma=class extends Pn{constructor(e=new be,t=new be,n=new be,r=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new be){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(aa(e,r.x,s.x,o.x,a.x),aa(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Mc=class extends Pn{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(aa(e,r.x,s.x,o.x,a.x),aa(e,r.y,s.y,o.y,a.y),aa(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wa=class extends Pn{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wc=class extends Pn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends Pn{constructor(e=new be,t=new be,n=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new be){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(oa(e,r.x,s.x,o.x),oa(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ta=class extends Pn{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(oa(e,r.x,s.x,o.x),oa(e,r.y,s.y,o.y),oa(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Aa=class extends Pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return n.set(Em(a,l.x,c.x,u.x,d.x),Em(a,l.y,c.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new be().fromArray(r))}return this}},Sc=Object.freeze({__proto__:null,ArcCurve:_c,CatmullRomCurve3:wr,CubicBezierCurve:Ma,CubicBezierCurve3:Mc,EllipseCurve:so,LineCurve:wa,LineCurve3:wc,QuadraticBezierCurve:Sa,QuadraticBezierCurve3:Ta,SplineCurve:Aa}),Tc=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Sc[r.type]().fromJSON(r))}return this}},Ea=class extends Tc{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new wa(this.currentPoint.clone(),new be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Sa(this.currentPoint.clone(),new be(e,t),new be(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Ma(this.currentPoint.clone(),new be(e,t),new be(n,r),new be(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Aa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new so(e,t,n,r,s,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},qi=class i extends at{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=it(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,d=new U,f=new be,p=new U,g=new U,x=new U,m=0,h=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,h=e[b+1].y-e[b].y,p.x=h*1,p.y=-m,p.z=h*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[b+1].x-e[b].x,h=e[b+1].y-e[b].y,p.x=h*1,p.y=-m,p.z=h*0,g.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(g)}for(let b=0;b<=t;b++){let v=n+b*u*r,y=Math.sin(v),C=Math.cos(v);for(let E=0;E<=e.length-1;E++){d.x=e[E].x*y,d.y=e[E].y,d.z=e[E].x*C,o.push(d.x,d.y,d.z),f.x=b/t,f.y=E/(e.length-1),a.push(f.x,f.y);let A=l[3*E+0]*y,R=l[3*E+1],M=l[3*E+0]*C;c.push(A,R,M)}}for(let b=0;b<t;b++)for(let v=0;v<e.length-1;v++){let y=v+b*e.length,C=y,E=y+e.length,A=y+e.length+1,R=y+1;s.push(C,E,R),s.push(A,R,E)}this.setIndex(s),this.setAttribute("position",new Ve(o,3)),this.setAttribute("uv",new Ve(a,2)),this.setAttribute("normal",new Ve(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Ra=class i extends at{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new U,u=new be;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let p=n+d/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(a,3)),this.setAttribute("uv",new Ve(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},$t=class i extends at{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],f=[],p=[],g=0,x=[],m=n/2,h=0;b(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Ve(d,3)),this.setAttribute("normal",new Ve(f,3)),this.setAttribute("uv",new Ve(p,2));function b(){let y=new U,C=new U,E=0,A=(t-e)/n;for(let R=0;R<=s;R++){let M=[],_=R/s,T=_*(t-e)+e;for(let k=0;k<=r;k++){let L=k/r,F=L*l+a,B=Math.sin(F),N=Math.cos(F);C.x=T*B,C.y=-_*n+m,C.z=T*N,d.push(C.x,C.y,C.z),y.set(B,A,N).normalize(),f.push(y.x,y.y,y.z),p.push(L,1-_),M.push(g++)}x.push(M)}for(let R=0;R<r;R++)for(let M=0;M<s;M++){let _=x[M][R],T=x[M+1][R],k=x[M+1][R+1],L=x[M][R+1];(e>0||M!==0)&&(u.push(_,T,L),E+=3),(t>0||M!==s-1)&&(u.push(T,k,L),E+=3)}c.addGroup(h,E,0),h+=E}function v(y){let C=g,E=new be,A=new U,R=0,M=y===!0?e:t,_=y===!0?1:-1;for(let k=1;k<=r;k++)d.push(0,m*_,0),f.push(0,_,0),p.push(.5,.5),g++;let T=g;for(let k=0;k<=r;k++){let F=k/r*l+a,B=Math.cos(F),N=Math.sin(F);A.x=M*N,A.y=m*_,A.z=M*B,d.push(A.x,A.y,A.z),f.push(0,_,0),E.x=B*.5+.5,E.y=N*.5*_+.5,p.push(E.x,E.y),g++}for(let k=0;k<r;k++){let L=C+k,F=T+k;y===!0?u.push(F,F+1,L):u.push(F+1,F,L),R+=3}c.addGroup(h,R,y===!0?1:2),h+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ca=class i extends at{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),c(n),u(),this.setAttribute("position",new Ve(s,3)),this.setAttribute("normal",new Ve(s.slice(),3)),this.setAttribute("uv",new Ve(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let v=new U,y=new U,C=new U;for(let E=0;E<t.length;E+=3)p(t[E+0],v),p(t[E+1],y),p(t[E+2],C),l(v,y,C,b)}function l(b,v,y,C){let E=C+1,A=[];for(let R=0;R<=E;R++){A[R]=[];let M=b.clone().lerp(y,R/E),_=v.clone().lerp(y,R/E),T=E-R;for(let k=0;k<=T;k++)k===0&&R===E?A[R][k]=M:A[R][k]=M.clone().lerp(_,k/T)}for(let R=0;R<E;R++)for(let M=0;M<2*(E-R)-1;M++){let _=Math.floor(M/2);M%2===0?(f(A[R][_+1]),f(A[R+1][_]),f(A[R][_])):(f(A[R][_+1]),f(A[R+1][_+1]),f(A[R+1][_]))}}function c(b){let v=new U;for(let y=0;y<s.length;y+=3)v.x=s[y+0],v.y=s[y+1],v.z=s[y+2],v.normalize().multiplyScalar(b),s[y+0]=v.x,s[y+1]=v.y,s[y+2]=v.z}function u(){let b=new U;for(let v=0;v<s.length;v+=3){b.x=s[v+0],b.y=s[v+1],b.z=s[v+2];let y=m(b)/2/Math.PI+.5,C=h(b)/Math.PI+.5;o.push(y,1-C)}g(),d()}function d(){for(let b=0;b<o.length;b+=6){let v=o[b+0],y=o[b+2],C=o[b+4],E=Math.max(v,y,C),A=Math.min(v,y,C);E>.9&&A<.1&&(v<.2&&(o[b+0]+=1),y<.2&&(o[b+2]+=1),C<.2&&(o[b+4]+=1))}}function f(b){s.push(b.x,b.y,b.z)}function p(b,v){let y=b*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function g(){let b=new U,v=new U,y=new U,C=new U,E=new be,A=new be,R=new be;for(let M=0,_=0;M<s.length;M+=9,_+=6){b.set(s[M+0],s[M+1],s[M+2]),v.set(s[M+3],s[M+4],s[M+5]),y.set(s[M+6],s[M+7],s[M+8]),E.set(o[_+0],o[_+1]),A.set(o[_+2],o[_+3]),R.set(o[_+4],o[_+5]),C.copy(b).add(v).add(y).divideScalar(3);let T=m(C);x(E,_+0,b,T),x(A,_+2,v,T),x(R,_+4,y,T)}}function x(b,v,y,C){C<0&&b.x===1&&(o[v]=b.x-1),y.x===0&&y.z===0&&(o[v]=C/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function h(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Ia=class i extends Ca{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Sr=class extends Ea{constructor(e){super(e),this.uuid=On(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Ea().fromJSON(r))}return this}};function V1(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=I0(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(n&&(s=$1(i,e,s,t)),i.length>80*t){a=1/0,l=1/0;let u=-1/0,d=-1/0;for(let f=t;f<r;f+=t){let p=i[f],g=i[f+1];p<a&&(a=p),g<l&&(l=g),p>u&&(u=p),g>d&&(d=g)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return Pa(s,o,t,a,l,c,0),o}function I0(i,e,t,n,r){let s;if(r===sv(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Rm(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Rm(o/n|0,i[o],i[o+1],s);return s&&oo(s,s.next)&&(ka(s),s=s.next),s}function us(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(oo(t,t.next)||Et(t.prev,t,t.next)===0)){if(ka(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Pa(i,e,t,n,r,s,o){if(!i)return;!o&&s&&Q1(i,n,r,s);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(s?X1(i,n,r,s):W1(i)){e.push(l.i,i.i,c.i),ka(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=q1(us(i),e),Pa(i,e,t,n,r,s,2)):o===2&&Y1(i,e,t,n,r,s):Pa(us(i),e,t,n,r,s,1);break}}}function W1(i){let e=i.prev,t=i,n=i.next;if(Et(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(r,s,o),d=Math.min(a,l,c),f=Math.max(r,s,o),p=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=d&&g.y<=p&&ia(r,a,s,l,o,c,g.x,g.y)&&Et(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function X1(i,e,t,n){let r=i.prev,s=i,o=i.next;if(Et(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,u=r.y,d=s.y,f=o.y,p=Math.min(a,l,c),g=Math.min(u,d,f),x=Math.max(a,l,c),m=Math.max(u,d,f),h=nh(p,g,e,t,n),b=nh(x,m,e,t,n),v=i.prevZ,y=i.nextZ;for(;v&&v.z>=h&&y&&y.z<=b;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&ia(a,u,l,d,c,f,v.x,v.y)&&Et(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&ia(a,u,l,d,c,f,y.x,y.y)&&Et(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=h;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&ia(a,u,l,d,c,f,v.x,v.y)&&Et(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=b;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&ia(a,u,l,d,c,f,y.x,y.y)&&Et(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function q1(i,e){let t=i;do{let n=t.prev,r=t.next.next;!oo(n,r)&&L0(n,t,t.next,r)&&La(n,r)&&La(r,n)&&(e.push(n.i,t.i,r.i),ka(t),ka(t.next),t=i=r),t=t.next}while(t!==i);return us(t)}function Y1(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&nv(o,a)){let l=k0(o,a);o=us(o,o.next),l=us(l,l.next),Pa(o,e,t,n,r,s,0),Pa(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function $1(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=I0(i,a,l,n,!1);c===c.next&&(c.steiner=!0),r.push(tv(c))}r.sort(Z1);for(let s=0;s<r.length;s++)t=K1(r[s],t);return t}function Z1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function K1(i,e){let t=j1(i,e);if(!t)return e;let n=k0(t,i);return us(n,n.next),us(t,t.next)}function j1(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(oo(i,t))return t;do{if(oo(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>s&&(s=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&P0(r<c?n:s,r,l,c,r<c?s:n,r,t.x,t.y)){let d=Math.abs(r-t.y)/(n-t.x);La(t,i)&&(d<u||d===u&&(t.x>o.x||t.x===o.x&&J1(o,t)))&&(o=t,u=d)}t=t.next}while(t!==a);return o}function J1(i,e){return Et(i.prev,i,e.prev)<0&&Et(e.next,i,i.next)<0}function Q1(i,e,t,n){let r=i;do r.z===0&&(r.z=nh(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,ev(r)}function ev(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function nh(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function tv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function P0(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function ia(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&P0(i,e,t,n,r,s,o,a)}function nv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!iv(i,e)&&(La(i,e)&&La(e,i)&&rv(i,e)&&(Et(i.prev,i,e.prev)||Et(i,e.prev,e))||oo(i,e)&&Et(i.prev,i,i.next)>0&&Et(e.prev,e,e.next)>0)}function Et(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function oo(i,e){return i.x===e.x&&i.y===e.y}function L0(i,e,t,n){let r=lc(Et(i,e,t)),s=lc(Et(i,e,n)),o=lc(Et(t,n,i)),a=lc(Et(t,n,e));return!!(r!==s&&o!==a||r===0&&ac(i,t,e)||s===0&&ac(i,n,e)||o===0&&ac(t,i,n)||a===0&&ac(t,e,n))}function ac(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function lc(i){return i>0?1:i<0?-1:0}function iv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&L0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function La(i,e){return Et(i.prev,i,i.next)<0?Et(i,e,i.next)>=0&&Et(i,i.prev,e)>=0:Et(i,e,i.prev)<0||Et(i,i.next,e)<0}function rv(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function k0(i,e){let t=ih(i.i,i.x,i.y),n=ih(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Rm(i,e,t,n){let r=ih(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function ka(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ih(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sv(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var rh=class{static triangulate(e,t,n=2){return V1(e,t,n)}},js=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Cm(e),Im(n,e);let o=e.length;t.forEach(Cm);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Im(n,t[l]);let a=rh.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Cm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Im(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Da=class i extends at{constructor(e=new Sr([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ve(r,3)),this.setAttribute("uv",new Ve(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,h=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:ov,v,y=!1,C,E,A,R;h&&(v=h.getSpacedPoints(u),y=!0,f=!1,C=h.computeFrenetFrames(u,!1),E=new U,A=new U,R=new U),f||(m=0,p=0,g=0,x=0);let M=a.extractPoints(c),_=M.shape,T=M.holes;if(!js.isClockWise(_)){_=_.reverse();for(let z=0,q=T.length;z<q;z++){let $=T[z];js.isClockWise($)&&(T[z]=$.reverse())}}function L(z){let $=10000000000000001e-36,te=z[0];for(let Z=1;Z<=z.length;Z++){let I=Z%z.length,S=z[I],H=S.x-te.x,ie=S.y-te.y,ce=H*H+ie*ie,se=Math.max(Math.abs(S.x),Math.abs(S.y),Math.abs(te.x),Math.abs(te.y)),Ae=$*se*se;if(ce<=Ae){z.splice(I,1),Z--;continue}te=S}}L(_),T.forEach(L);let F=T.length,B=_;for(let z=0;z<F;z++){let q=T[z];_=_.concat(q)}function N(z,q,$){return q||console.error("THREE.ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(q,$)}let V=_.length;function O(z,q,$){let te,Z,I,S=z.x-q.x,H=z.y-q.y,ie=$.x-z.x,ce=$.y-z.y,se=S*S+H*H,Ae=S*ce-H*ie;if(Math.abs(Ae)>Number.EPSILON){let K=Math.sqrt(se),de=Math.sqrt(ie*ie+ce*ce),Ie=q.x-H/K,he=q.y+S/K,ye=$.x-ce/de,Ue=$.y+ie/de,Ee=((ye-Ie)*ce-(Ue-he)*ie)/(S*ce-H*ie);te=Ie+S*Ee-z.x,Z=he+H*Ee-z.y;let Se=te*te+Z*Z;if(Se<=2)return new be(te,Z);I=Math.sqrt(Se/2)}else{let K=!1;S>Number.EPSILON?ie>Number.EPSILON&&(K=!0):S<-Number.EPSILON?ie<-Number.EPSILON&&(K=!0):Math.sign(H)===Math.sign(ce)&&(K=!0),K?(te=-H,Z=S,I=Math.sqrt(se)):(te=S,Z=H,I=Math.sqrt(se/2))}return new be(te/I,Z/I)}let Q=[];for(let z=0,q=B.length,$=q-1,te=z+1;z<q;z++,$++,te++)$===q&&($=0),te===q&&(te=0),Q[z]=O(B[z],B[$],B[te]);let re=[],W,ge=Q.concat();for(let z=0,q=F;z<q;z++){let $=T[z];W=[];for(let te=0,Z=$.length,I=Z-1,S=te+1;te<Z;te++,I++,S++)I===Z&&(I=0),S===Z&&(S=0),W[te]=O($[te],$[I],$[S]);re.push(W),ge=ge.concat(W)}let pe=[],ee=[];for(let z=0;z<m;z++){let q=z/m,$=p*Math.cos(q*Math.PI/2),te=g*Math.sin(q*Math.PI/2)+x;for(let Z=0,I=B.length;Z<I;Z++){let S=N(B[Z],Q[Z],te);fe(S.x,S.y,-$),q==0&&pe.push(S)}for(let Z=0,I=F;Z<I;Z++){let S=T[Z];W=re[Z];let H=[];for(let ie=0,ce=S.length;ie<ce;ie++){let se=N(S[ie],W[ie],te);fe(se.x,se.y,-$),q==0&&H.push(se)}q==0&&ee.push(H)}}let ne=js.triangulateShape(pe,ee),Me=ne.length,ue=g+x;for(let z=0;z<V;z++){let q=f?N(_[z],ge[z],ue):_[z];y?(A.copy(C.normals[0]).multiplyScalar(q.x),E.copy(C.binormals[0]).multiplyScalar(q.y),R.copy(v[0]).add(A).add(E),fe(R.x,R.y,R.z)):fe(q.x,q.y,0)}for(let z=1;z<=u;z++)for(let q=0;q<V;q++){let $=f?N(_[q],ge[q],ue):_[q];y?(A.copy(C.normals[z]).multiplyScalar($.x),E.copy(C.binormals[z]).multiplyScalar($.y),R.copy(v[z]).add(A).add(E),fe(R.x,R.y,R.z)):fe($.x,$.y,d/u*z)}for(let z=m-1;z>=0;z--){let q=z/m,$=p*Math.cos(q*Math.PI/2),te=g*Math.sin(q*Math.PI/2)+x;for(let Z=0,I=B.length;Z<I;Z++){let S=N(B[Z],Q[Z],te);fe(S.x,S.y,d+$)}for(let Z=0,I=T.length;Z<I;Z++){let S=T[Z];W=re[Z];for(let H=0,ie=S.length;H<ie;H++){let ce=N(S[H],W[H],te);y?fe(ce.x,ce.y+v[u-1].y,v[u-1].x+$):fe(ce.x,ce.y,d+$)}}}we(),Pe();function we(){let z=r.length/3;if(f){let q=0,$=V*q;for(let te=0;te<Me;te++){let Z=ne[te];ve(Z[2]+$,Z[1]+$,Z[0]+$)}q=u+m*2,$=V*q;for(let te=0;te<Me;te++){let Z=ne[te];ve(Z[0]+$,Z[1]+$,Z[2]+$)}}else{for(let q=0;q<Me;q++){let $=ne[q];ve($[2],$[1],$[0])}for(let q=0;q<Me;q++){let $=ne[q];ve($[0]+V*u,$[1]+V*u,$[2]+V*u)}}n.addGroup(z,r.length/3-z,0)}function Pe(){let z=r.length/3,q=0;_e(B,q),q+=B.length;for(let $=0,te=T.length;$<te;$++){let Z=T[$];_e(Z,q),q+=Z.length}n.addGroup(z,r.length/3-z,1)}function _e(z,q){let $=z.length;for(;--$>=0;){let te=$,Z=$-1;Z<0&&(Z=z.length-1);for(let I=0,S=u+m*2;I<S;I++){let H=V*I,ie=V*(I+1),ce=q+te+H,se=q+Z+H,Ae=q+Z+ie,K=q+te+ie;D(ce,se,Ae,K)}}}function fe(z,q,$){l.push(z),l.push(q),l.push($)}function ve(z,q,$){w(z),w(q),w($);let te=r.length/3,Z=b.generateTopUV(n,r,te-3,te-2,te-1);Y(Z[0]),Y(Z[1]),Y(Z[2])}function D(z,q,$,te){w(z),w(q),w(te),w(q),w($),w(te);let Z=r.length/3,I=b.generateSideWallUV(n,r,Z-6,Z-3,Z-2,Z-1);Y(I[0]),Y(I[1]),Y(I[3]),Y(I[1]),Y(I[2]),Y(I[3])}function w(z){r.push(l[z*3+0]),r.push(l[z*3+1]),r.push(l[z*3+2])}function Y(z){s.push(z.x),s.push(z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return av(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Sc[r.type]().fromJSON(r)),new i(n,e.options)}},ov={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[r*3],u=e[r*3+1];return[new be(s,o),new be(a,l),new be(c,u)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],d=e[n*3+2],f=e[r*3],p=e[r*3+1],g=e[r*3+2],x=e[s*3],m=e[s*3+1],h=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new be(o,1-l),new be(c,1-d),new be(f,1-g),new be(x,1-h)]:[new be(a,1-l),new be(u,1-d),new be(p,1-g),new be(m,1-h)]}};function av(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ds=class i extends Ca{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ot=class i extends at{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,d=e/a,f=t/l,p=[],g=[],x=[],m=[];for(let h=0;h<u;h++){let b=h*f-o;for(let v=0;v<c;v++){let y=v*d-s;g.push(y,-b,0),x.push(0,0,1),m.push(v/a),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let b=0;b<a;b++){let v=b+c*h,y=b+c*(h+1),C=b+1+c*(h+1),E=b+1+c*h;p.push(v,y,E),p.push(y,C,E)}this.setIndex(p),this.setAttribute("position",new Ve(g,3)),this.setAttribute("normal",new Ve(x,3)),this.setAttribute("uv",new Ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Mn=class i extends at{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new U,f=new U,p=[],g=[],x=[],m=[];for(let h=0;h<=n;h++){let b=[],v=h/n,y=0;h===0&&o===0?y=.5/t:h===n&&l===Math.PI&&(y=-.5/t);for(let C=0;C<=t;C++){let E=C/t;d.x=-e*Math.cos(r+E*s)*Math.sin(o+v*a),d.y=e*Math.cos(o+v*a),d.z=e*Math.sin(r+E*s)*Math.sin(o+v*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),m.push(E+y,1-v),b.push(c++)}u.push(b)}for(let h=0;h<n;h++)for(let b=0;b<t;b++){let v=u[h][b+1],y=u[h][b],C=u[h+1][b],E=u[h+1][b+1];(h!==0||o>0)&&p.push(v,y,E),(h!==n-1||l<Math.PI)&&p.push(y,C,E)}this.setIndex(p),this.setAttribute("position",new Ve(g,3)),this.setAttribute("normal",new Ve(x,3)),this.setAttribute("uv",new Ve(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var rn=class i extends at{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new U,d=new U,f=new U;for(let p=0;p<=n;p++)for(let g=0;g<=r;g++){let x=g/r*s,m=p/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(x),d.y=(e+t*Math.cos(m))*Math.sin(x),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(d,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=r;g++){let x=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,h=(r+1)*(p-1)+g,b=(r+1)*p+g;o.push(x,m,b),o.push(m,h,b)}this.setIndex(o),this.setAttribute("position",new Ve(a,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Na=class i extends at{constructor(e=new Ta(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new be,u=new U,d=[],f=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ve(d,3)),this.setAttribute("normal",new Ve(f,3)),this.setAttribute("uv",new Ve(p,2));function x(){for(let v=0;v<t;v++)m(v);m(s===!1?t:0),b(),h()}function m(v){u=e.getPointAt(v/t,u);let y=o.normals[v],C=o.binormals[v];for(let E=0;E<=r;E++){let A=E/r*Math.PI*2,R=Math.sin(A),M=-Math.cos(A);l.x=M*y.x+R*C.x,l.y=M*y.y+R*C.y,l.z=M*y.z+R*C.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,d.push(a.x,a.y,a.z)}}function h(){for(let v=1;v<=t;v++)for(let y=1;y<=r;y++){let C=(r+1)*(v-1)+(y-1),E=(r+1)*v+(y-1),A=(r+1)*v+y,R=(r+1)*(v-1)+y;g.push(C,E,R),g.push(E,A,R)}}function b(){for(let v=0;v<=t;v++)for(let y=0;y<=r;y++)c.x=v/t,c.y=y/r,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Sc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Pt=class extends an{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Su,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wn=class extends Pt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return it(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var hs=class extends an{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Su,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=Gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ac=class extends an{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=f0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ec=class extends an{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function lv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function cv(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function Pm(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let l=0;l!==e;++l)r[o++]=i[a+l]}return r}function D0(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}var Yi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Rc=class extends Yi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jd,endingEnd:jd}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jd:s=e,a=2*t-n;break;case Qd:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Jd:o=e,l=2*n-t;break;case Qd:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(r-t),x=g*g,m=x*g,h=-f*m+2*f*x-f*g,b=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-p)*m+(1.5+p)*x+.5*g,y=p*m-p*x;for(let C=0;C!==a;++C)s[C]=h*o[u+C]+b*o[c+C]+v*o[l+C]+y*o[d+C];return s}},Cc=class extends Yi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),d=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*d+o[l+f]*u;return s}},Ic=class extends Yi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Sn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cc(t,this.TimeBufferType),this.values=cc(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:cc(e.times,Array),values:cc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Qr:t=this.InterpolantFactoryMethodDiscrete;break;case es:t=this.InterpolantFactoryMethodLinear;break;case uc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qr;case this.InterpolantFactoryMethodLinear:return es;case this.InterpolantFactoryMethodSmooth:return uc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&lv(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===uc,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let d=a*n,f=d-n,p=d+n;for(let g=0;g!==n;++g){let x=t[d+g];if(x!==t[f+g]||x!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[d+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=es;var $i=class extends Sn{constructor(e,t,n){super(e,t,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Qr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends Sn{constructor(e,t,n,r){super(e,t,n,r)}};Ua.prototype.ValueTypeName="color";var xi=class extends Sn{constructor(e,t,n,r){super(e,t,n,r)}};xi.prototype.ValueTypeName="number";var Pc=class extends Yi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)pn.slerpFlat(s,0,o,c-a,o,c,l);return s}},vi=class extends Sn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Pc(this.times,this.values,this.getValueSize(),e)}};vi.prototype.ValueTypeName="quaternion";vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Sn{constructor(e,t,n){super(e,t,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Qr;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends Sn{constructor(e,t,n,r){super(e,t,n,r)}};yi.prototype.ValueTypeName="vector";var Fa=class{constructor(e="",t=-1,n=[],r=h0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=On(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(dv(n[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(Sn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let u=cv(l);l=Pm(l,1,u),c=Pm(c,1,u),!r&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new xi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(s);if(u&&u.length>1){let d=u[1],f=r[d];f||(r[d]=f=[]),f.push(c)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(d,f,p,g,x){if(p.length!==0){let m=[],h=[];D0(p,m,h,g),m.length!==0&&x.push(new d(f,m,h))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let d=0;d<c.length;d++){let f=c[d].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let p={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)p[f[g].morphTargets[x]]=-1;for(let x in p){let m=[],h=[];for(let b=0;b!==f[g].morphTargets.length;++b){let v=f[g];m.push(v.time),h.push(v.morphTarget===x?1:0)}r.push(new xi(".morphTargetInfluence["+x+"]",m,h))}l=p.length*o}else{let p=".bones["+t[d].name+"]";n(yi,p+".position",f,"pos",r),n(vi,p+".quaternion",f,"rot",r),n(yi,p+".scale",f,"scl",r)}}return r.length===0?null:new this(s,l,r,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function uv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return xi;case"vector":case"vector2":case"vector3":case"vector4":return yi;case"color":return Ua;case"quaternion":return vi;case"bool":case"boolean":return $i;case"string":return Zi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function dv(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=uv(i.type);if(i.times===void 0){let t=[],n=[];D0(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Vi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Lc=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}},N0=new Lc,bi=class{constructor(e){this.manager=e!==void 0?e:N0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};bi.DEFAULT_MATERIAL_NAME="__DEFAULT";var zi={},sh=class extends Error{constructor(e,t){super(e),this.response=t}},ao=class extends bi{constructor(e){super(e),this.mimeType="",this.responseType=""}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Vi.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(zi[e]!==void 0){zi[e].push({onLoad:t,onProgress:n,onError:r});return}zi[e]=[],zi[e].push({onLoad:t,onProgress:n,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=zi[e],d=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=f?parseInt(f):0,g=p!==0,x=0,m=new ReadableStream({start(h){b();function b(){d.read().then(({done:v,value:y})=>{if(v)h.close();else{x+=y.byteLength;let C=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let E=0,A=u.length;E<A;E++){let R=u[E];R.onProgress&&R.onProgress(C)}h.enqueue(y),b()}},v=>{h.error(v)})}}});return new Response(m)}else throw new sh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let d=/charset="?([^;"\s]*)"?/i.exec(a),f=d&&d[1]?d[1].toLowerCase():void 0,p=new TextDecoder(f);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{Vi.add(e,c);let u=zi[e];delete zi[e];for(let d=0,f=u.length;d<f;d++){let p=u[d];p.onLoad&&p.onLoad(c)}}).catch(c=>{let u=zi[e];if(u===void 0)throw this.manager.itemError(e),c;delete zi[e];for(let d=0,f=u.length;d<f;d++){let p=u[d];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var kc=class extends bi{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Vi.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=Qs("img");function l(){u(),Vi.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(d){u(),r&&r(d),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var Zt=class extends bi{constructor(e){super(e)}load(e,t,n,r){let s=new Ht,o=new kc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},fs=class extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ba=class extends fs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},$d=new tt,Lm=new U,km=new U,Oa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new io,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Lm.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lm),km.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(km),t.updateMatrixWorld(),$d.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix($d),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($d)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},oh=class extends Oa{constructor(){super(new Bt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=ts*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},za=class extends fs{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new oh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Dm=new tt,na=new U,Zd=new U,ah=class extends Oa{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new be(4,2),this._viewportCount=6,this._viewports=[new mt(2,1,1,1),new mt(0,1,1,1),new mt(3,1,1,1),new mt(1,1,1,1),new mt(3,0,1,1),new mt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),na.setFromMatrixPosition(e.matrixWorld),n.position.copy(na),Zd.copy(n.position),Zd.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Zd),n.updateMatrixWorld(),r.makeTranslation(-na.x,-na.y,-na.z),Dm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dm)}},ri=class extends fs{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new ah}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ln=class extends ma{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lh=class extends Oa{constructor(){super(new Ln(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ha=class extends fs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new lh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ki=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Ga=class extends bi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Vi.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{r&&r(c)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return Vi.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),Vi.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Vi.add(e,l),s.manager.itemStart(e)}};var Dc=class extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}};var Ph="\\[\\]\\.:\\/",hv=new RegExp("["+Ph+"]","g"),Lh="[^"+Ph+"]",fv="[^"+Ph.replace("\\.","")+"]",pv=/((?:WC+[\/:])*)/.source.replace("WC",Lh),mv=/(WCOD+)?/.source.replace("WCOD",fv),gv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Lh),xv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Lh),vv=new RegExp("^"+pv+mv+gv+xv+"$"),yv=["material","materials","bones","map"],ch=class{constructor(e,t,n){let r=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(hv,"")}static parseTrackName(e){let t=vv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);yv.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=ch;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iw=new Float32Array(1);function kh(i,e,t,n){let r=bv(n);switch(t){case vh:return i*e;case bh:return i*e;case _h:return i*e*2;case $c:return i*e/r.components*r.byteLength;case Zc:return i*e/r.components*r.byteLength;case Mh:return i*e*2/r.components*r.byteLength;case Kc:return i*e*2/r.components*r.byteLength;case yh:return i*e*3/r.components*r.byteLength;case mn:return i*e*4/r.components*r.byteLength;case jc:return i*e*4/r.components*r.byteLength;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qa:case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qc:case tu:return Math.max(i,16)*Math.max(e,8)/4;case Jc:case eu:return Math.max(i,8)*Math.max(e,8)/2;case nu:case iu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ru:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case su:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ou:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case au:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case lu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case cu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case uu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case du:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case hu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case fu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case pu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case mu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case gu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case xu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case vu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $a:case yu:case bu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case wh:case _u:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Mu:case wu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bv(i){switch(i){case Mi:case mh:return{byteLength:1,components:1};case uo:case gh:case er:return{byteLength:2,components:1};case qc:case Yc:return{byteLength:2,components:4};case Tr:case Xc:case zn:return{byteLength:4,components:1};case xh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"175"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="175");function sg(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Mv(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let u=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,u);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){let g=d[f],x=d[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,d[f]=x)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){let x=d[p];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var wv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sv=`#ifdef USE_ALPHAHASH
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
#endif`,Tv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Av=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ev=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cv=`#ifdef USE_AOMAP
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
#endif`,Iv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pv=`#ifdef USE_BATCHING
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
#endif`,Lv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Uv=`#ifdef USE_IRIDESCENCE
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
#endif`,Fv=`#ifdef USE_BUMPMAP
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
#endif`,Bv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ov=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qv=`#define PI 3.141592653589793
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
} // validated`,Yv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$v=`vec3 transformedNormal = objectNormal;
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
#endif`,Zv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Kv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qv="gl_FragColor = linearToOutputTexel( gl_FragColor );",ey=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ty=`#ifdef USE_ENVMAP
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
#endif`,ny=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,iy=`#ifdef USE_ENVMAP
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
#endif`,ry=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sy=`#ifdef USE_ENVMAP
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
#endif`,oy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ay=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ly=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uy=`#ifdef USE_GRADIENTMAP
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
}`,dy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,py=`uniform bool receiveShadow;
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
#endif`,my=`#ifdef USE_ENVMAP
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
#endif`,gy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,by=`PhysicalMaterial material;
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
#endif`,_y=`struct PhysicalMaterial {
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
}`,My=`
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
#endif`,wy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ty=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ay=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ey=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ry=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Iy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Py=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ly=`#if defined( USE_POINTS_UV )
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
#endif`,ky=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ny=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Uy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,By=`#ifdef USE_MORPHTARGETS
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
#endif`,Oy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xy=`#ifdef USE_NORMALMAP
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
#endif`,qy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$y=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ky=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ib=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ob=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ab=`float getShadowMask() {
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
}`,lb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cb=`#ifdef USE_SKINNING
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
#endif`,ub=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,db=`#ifdef USE_SKINNING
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
#endif`,hb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gb=`#ifdef USE_TRANSMISSION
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
#endif`,xb=`#ifdef USE_TRANSMISSION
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
#endif`,vb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_b=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wb=`uniform sampler2D t2D;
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
}`,Sb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ab=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rb=`#include <common>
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
}`,Cb=`#if DEPTH_PACKING == 3200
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
}`,Ib=`#define DISTANCE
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
}`,Pb=`#define DISTANCE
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
}`,Lb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Db=`uniform float scale;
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
}`,Nb=`uniform vec3 diffuse;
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
}`,Ub=`#include <common>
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
}`,Fb=`uniform vec3 diffuse;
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
}`,Bb=`#define LAMBERT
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
}`,Ob=`#define LAMBERT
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
}`,zb=`#define MATCAP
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
}`,Hb=`#define MATCAP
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
}`,Gb=`#define NORMAL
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
}`,Vb=`#define NORMAL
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
}`,Wb=`#define PHONG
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
}`,Xb=`#define PHONG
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
}`,qb=`#define STANDARD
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
}`,Yb=`#define STANDARD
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
}`,$b=`#define TOON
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
}`,Zb=`#define TOON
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
}`,Kb=`uniform float size;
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
}`,jb=`uniform vec3 diffuse;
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
}`,Jb=`#include <common>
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
}`,Qb=`uniform vec3 color;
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
}`,e_=`uniform float rotation;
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
}`,t_=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:wv,alphahash_pars_fragment:Sv,alphamap_fragment:Tv,alphamap_pars_fragment:Av,alphatest_fragment:Ev,alphatest_pars_fragment:Rv,aomap_fragment:Cv,aomap_pars_fragment:Iv,batching_pars_vertex:Pv,batching_vertex:Lv,begin_vertex:kv,beginnormal_vertex:Dv,bsdfs:Nv,iridescence_fragment:Uv,bumpmap_pars_fragment:Fv,clipping_planes_fragment:Bv,clipping_planes_pars_fragment:Ov,clipping_planes_pars_vertex:zv,clipping_planes_vertex:Hv,color_fragment:Gv,color_pars_fragment:Vv,color_pars_vertex:Wv,color_vertex:Xv,common:qv,cube_uv_reflection_fragment:Yv,defaultnormal_vertex:$v,displacementmap_pars_vertex:Zv,displacementmap_vertex:Kv,emissivemap_fragment:jv,emissivemap_pars_fragment:Jv,colorspace_fragment:Qv,colorspace_pars_fragment:ey,envmap_fragment:ty,envmap_common_pars_fragment:ny,envmap_pars_fragment:iy,envmap_pars_vertex:ry,envmap_physical_pars_fragment:my,envmap_vertex:sy,fog_vertex:oy,fog_pars_vertex:ay,fog_fragment:ly,fog_pars_fragment:cy,gradientmap_pars_fragment:uy,lightmap_pars_fragment:dy,lights_lambert_fragment:hy,lights_lambert_pars_fragment:fy,lights_pars_begin:py,lights_toon_fragment:gy,lights_toon_pars_fragment:xy,lights_phong_fragment:vy,lights_phong_pars_fragment:yy,lights_physical_fragment:by,lights_physical_pars_fragment:_y,lights_fragment_begin:My,lights_fragment_maps:wy,lights_fragment_end:Sy,logdepthbuf_fragment:Ty,logdepthbuf_pars_fragment:Ay,logdepthbuf_pars_vertex:Ey,logdepthbuf_vertex:Ry,map_fragment:Cy,map_pars_fragment:Iy,map_particle_fragment:Py,map_particle_pars_fragment:Ly,metalnessmap_fragment:ky,metalnessmap_pars_fragment:Dy,morphinstance_vertex:Ny,morphcolor_vertex:Uy,morphnormal_vertex:Fy,morphtarget_pars_vertex:By,morphtarget_vertex:Oy,normal_fragment_begin:zy,normal_fragment_maps:Hy,normal_pars_fragment:Gy,normal_pars_vertex:Vy,normal_vertex:Wy,normalmap_pars_fragment:Xy,clearcoat_normal_fragment_begin:qy,clearcoat_normal_fragment_maps:Yy,clearcoat_pars_fragment:$y,iridescence_pars_fragment:Zy,opaque_fragment:Ky,packing:jy,premultiplied_alpha_fragment:Jy,project_vertex:Qy,dithering_fragment:eb,dithering_pars_fragment:tb,roughnessmap_fragment:nb,roughnessmap_pars_fragment:ib,shadowmap_pars_fragment:rb,shadowmap_pars_vertex:sb,shadowmap_vertex:ob,shadowmask_pars_fragment:ab,skinbase_vertex:lb,skinning_pars_vertex:cb,skinning_vertex:ub,skinnormal_vertex:db,specularmap_fragment:hb,specularmap_pars_fragment:fb,tonemapping_fragment:pb,tonemapping_pars_fragment:mb,transmission_fragment:gb,transmission_pars_fragment:xb,uv_pars_fragment:vb,uv_pars_vertex:yb,uv_vertex:bb,worldpos_vertex:_b,background_vert:Mb,background_frag:wb,backgroundCube_vert:Sb,backgroundCube_frag:Tb,cube_vert:Ab,cube_frag:Eb,depth_vert:Rb,depth_frag:Cb,distanceRGBA_vert:Ib,distanceRGBA_frag:Pb,equirect_vert:Lb,equirect_frag:kb,linedashed_vert:Db,linedashed_frag:Nb,meshbasic_vert:Ub,meshbasic_frag:Fb,meshlambert_vert:Bb,meshlambert_frag:Ob,meshmatcap_vert:zb,meshmatcap_frag:Hb,meshnormal_vert:Gb,meshnormal_frag:Vb,meshphong_vert:Wb,meshphong_frag:Xb,meshphysical_vert:qb,meshphysical_frag:Yb,meshtoon_vert:$b,meshtoon_frag:Zb,points_vert:Kb,points_frag:jb,shadow_vert:Jb,shadow_frag:Qb,sprite_vert:e_,sprite_frag:t_},De={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},wi={basic:{uniforms:ln([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:ln([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ge(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:ln([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:ln([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:ln([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Ge(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:ln([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:ln([De.points,De.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:ln([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:ln([De.common,De.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:ln([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:ln([De.sprite,De.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:ln([De.common,De.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:ln([De.lights,De.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};wi.physical={uniforms:ln([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Tu={r:0,b:0,g:0},vs=new _n,n_=new tt;function i_(i,e,t,n,r,s,o){let a=new Ge(0),l=s===!0?0:1,c,u,d=null,f=0,p=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function x(v){let y=!1,C=g(v);C===null?h(a,l):C&&C.isColor&&(h(C,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,y){let C=g(y);C&&(C.isCubeTexture||C.mapping===Va)?(u===void 0&&(u=new Qe(new nn(1,1,1),new Gt({name:"BackgroundCubeMaterial",uniforms:xs(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),vs.copy(y.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(n_.makeRotationFromEuler(vs)),u.material.toneMapped=ut.getTransfer(C.colorSpace)!==bt,(d!==C||f!==C.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,d=C,f=C.version,p=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new Qe(new Ot(2,2),new Gt({name:"BackgroundMaterial",uniforms:xs(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ut.getTransfer(C.colorSpace)!==bt,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(d!==C||f!==C.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,d=C,f=C.version,p=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function h(v,y){v.getRGB(Tu,Ch(i)),n.buffers.color.setClear(Tu.r,Tu.g,Tu.b,y,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,h(a,l)},render:x,addToRenderList:m,dispose:b}}function r_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(_,T,k,L,F){let B=!1,N=d(L,k,T);s!==N&&(s=N,c(s.object)),B=p(_,L,k,F),B&&g(_,L,k,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,y(_,T,k,L),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function u(_){return i.deleteVertexArray(_)}function d(_,T,k){let L=k.wireframe===!0,F=n[_.id];F===void 0&&(F={},n[_.id]=F);let B=F[T.id];B===void 0&&(B={},F[T.id]=B);let N=B[L];return N===void 0&&(N=f(l()),B[L]=N),N}function f(_){let T=[],k=[],L=[];for(let F=0;F<t;F++)T[F]=0,k[F]=0,L[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:k,attributeDivisors:L,object:_,attributes:{},index:null}}function p(_,T,k,L){let F=s.attributes,B=T.attributes,N=0,V=k.getAttributes();for(let O in V)if(V[O].location>=0){let re=F[O],W=B[O];if(W===void 0&&(O==="instanceMatrix"&&_.instanceMatrix&&(W=_.instanceMatrix),O==="instanceColor"&&_.instanceColor&&(W=_.instanceColor)),re===void 0||re.attribute!==W||W&&re.data!==W.data)return!0;N++}return s.attributesNum!==N||s.index!==L}function g(_,T,k,L){let F={},B=T.attributes,N=0,V=k.getAttributes();for(let O in V)if(V[O].location>=0){let re=B[O];re===void 0&&(O==="instanceMatrix"&&_.instanceMatrix&&(re=_.instanceMatrix),O==="instanceColor"&&_.instanceColor&&(re=_.instanceColor));let W={};W.attribute=re,re&&re.data&&(W.data=re.data),F[O]=W,N++}s.attributes=F,s.attributesNum=N,s.index=L}function x(){let _=s.newAttributes;for(let T=0,k=_.length;T<k;T++)_[T]=0}function m(_){h(_,0)}function h(_,T){let k=s.newAttributes,L=s.enabledAttributes,F=s.attributeDivisors;k[_]=1,L[_]===0&&(i.enableVertexAttribArray(_),L[_]=1),F[_]!==T&&(i.vertexAttribDivisor(_,T),F[_]=T)}function b(){let _=s.newAttributes,T=s.enabledAttributes;for(let k=0,L=T.length;k<L;k++)T[k]!==_[k]&&(i.disableVertexAttribArray(k),T[k]=0)}function v(_,T,k,L,F,B,N){N===!0?i.vertexAttribIPointer(_,T,k,F,B):i.vertexAttribPointer(_,T,k,L,F,B)}function y(_,T,k,L){x();let F=L.attributes,B=k.getAttributes(),N=T.defaultAttributeValues;for(let V in B){let O=B[V];if(O.location>=0){let Q=F[V];if(Q===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(Q=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(Q=_.instanceColor)),Q!==void 0){let re=Q.normalized,W=Q.itemSize,ge=e.get(Q);if(ge===void 0)continue;let pe=ge.buffer,ee=ge.type,ne=ge.bytesPerElement,Me=ee===i.INT||ee===i.UNSIGNED_INT||Q.gpuType===Xc;if(Q.isInterleavedBufferAttribute){let ue=Q.data,we=ue.stride,Pe=Q.offset;if(ue.isInstancedInterleavedBuffer){for(let _e=0;_e<O.locationSize;_e++)h(O.location+_e,ue.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let _e=0;_e<O.locationSize;_e++)m(O.location+_e);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let _e=0;_e<O.locationSize;_e++)v(O.location+_e,W/O.locationSize,ee,re,we*ne,(Pe+W/O.locationSize*_e)*ne,Me)}else{if(Q.isInstancedBufferAttribute){for(let ue=0;ue<O.locationSize;ue++)h(O.location+ue,Q.meshPerAttribute);_.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ue=0;ue<O.locationSize;ue++)m(O.location+ue);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let ue=0;ue<O.locationSize;ue++)v(O.location+ue,W/O.locationSize,ee,re,W*ne,W/O.locationSize*ue*ne,Me)}}else if(N!==void 0){let re=N[V];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(O.location,re);break;case 3:i.vertexAttrib3fv(O.location,re);break;case 4:i.vertexAttrib4fv(O.location,re);break;default:i.vertexAttrib1fv(O.location,re)}}}}b()}function C(){R();for(let _ in n){let T=n[_];for(let k in T){let L=T[k];for(let F in L)u(L[F].object),delete L[F];delete T[k]}delete n[_]}}function E(_){if(n[_.id]===void 0)return;let T=n[_.id];for(let k in T){let L=T[k];for(let F in L)u(L[F].object),delete L[F];delete T[k]}delete n[_.id]}function A(_){for(let T in n){let k=n[T];if(k[_.id]===void 0)continue;let L=k[_.id];for(let F in L)u(L[F].object),delete L[F];delete k[_.id]}}function R(){M(),o=!0,s!==r&&(s=r,c(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function s_(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,d){d!==0&&(i.drawArraysInstanced(n,c,u,d),t.update(u,n,d))}function a(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,d);let p=0;for(let g=0;g<d;g++)p+=u[g];t.update(p,n,1)}function l(c,u,d,f){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,d);let g=0;for(let x=0;x<d;x++)g+=u[x]*f[x];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function o_(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==mn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let R=A===er&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Mi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==zn&&!R)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:C,maxSamples:E}}function a_(i){let e=this,t=null,n=0,r=!1,s=!1,o=new fi,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||n!==0||r;return r=f,n=d.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,p){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,h=i.get(d);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{let b=s?0:n,v=b*4,y=h.clippingState||null;l.value=y,y=u(g,f,v,p);for(let C=0;C!==v;++C)y[C]=t[C];h.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,p,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let h=p+x*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<h)&&(m=new Float32Array(h));for(let v=0,y=p;v!==x;++v,y+=4)o.copy(d[v]).applyMatrix4(b,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function l_(i){let e=new WeakMap;function t(o,a){return a===lo?o.mapping=ps:a===Vc&&(o.mapping=ms),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===lo||a===Vc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new vc(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var go=4,U0=[.125,.215,.35,.446,.526,.582],_s=20,Dh=new Ln,F0=new Ge,Nh=null,Uh=0,Fh=0,Bh=!1,bs=(1+Math.sqrt(5))/2,mo=1/bs,B0=[new U(-bs,mo,0),new U(bs,mo,0),new U(-mo,0,bs),new U(mo,0,bs),new U(0,bs,-mo),new U(0,bs,mo),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],c_=new U,vo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=c_}=s;Nh=this._renderer.getRenderTarget(),Uh=this._renderer.getActiveCubeFace(),Fh=this._renderer.getActiveMipmapLevel(),Bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=H0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=z0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Nh,Uh,Fh),this._renderer.xr.enabled=Bh,e.scissorTest=!1,Au(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ps||e.mapping===ms?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Nh=this._renderer.getRenderTarget(),Uh=this._renderer.getActiveCubeFace(),Fh=this._renderer.getActiveMipmapLevel(),Bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:er,format:mn,colorSpace:en,depthBuffer:!1},r=O0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=O0(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=u_(s)),this._blurMaterial=d_(s,e,t)}return r}_compileMaterial(e){let t=new Qe(this._lodPlanes[0],e);this._renderer.compile(t,Dh)}_sceneToCubeUV(e,t,n,r,s){let l=new Bt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,p=d.toneMapping;d.getClearColor(F0),d.toneMapping=Qi,d.autoClear=!1;let g=new dt({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1}),x=new Qe(new nn,g),m=!1,h=e.background;h?h.isColor&&(g.color.copy(h),e.background=null,m=!0):(g.color.copy(F0),m=!0);for(let b=0;b<6;b++){let v=b%3;v===0?(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[b],s.y,s.z)):v===1?(l.up.set(0,0,c[b]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[b],s.z)):(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[b]));let y=this._cubeSize;Au(r,v*y,b>2?y:0,y,y),d.setRenderTarget(r),m&&d.render(x,l),d.render(e,l)}x.geometry.dispose(),x.material.dispose(),d.toneMapping=p,d.autoClear=f,e.background=h}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===ps||e.mapping===ms;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=H0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=z0());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Qe(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Au(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Dh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=B0[(r-s-1)%B0.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Qe(this._lodPlanes[r],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*_s-1),x=s/g,m=isFinite(s)?1+Math.floor(u*x):_s;m>_s&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${_s}`);let h=[],b=0;for(let A=0;A<_s;++A){let R=A/x,M=Math.exp(-R*R/2);h.push(M),A===0?b+=M:A<m&&(b+=2*M)}for(let A=0;A<h.length;A++)h[A]=h[A]/b;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=h,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let y=this._sizeLods[r],C=3*y*(r>v-go?r-v+go:0),E=4*(this._cubeSize-y);Au(t,C,E,3*y,2*y),l.setRenderTarget(t),l.render(d,Dh)}};function u_(i){let e=[],t=[],n=[],r=i,s=i-go+1+U0.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-go?l=U0[o-i+go-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,x=3,m=2,h=1,b=new Float32Array(x*g*p),v=new Float32Array(m*g*p),y=new Float32Array(h*g*p);for(let E=0;E<p;E++){let A=E%3*2/3-1,R=E>2?0:-1,M=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];b.set(M,x*g*E),v.set(f,m*g*E);let _=[E,E,E,E,E,E];y.set(_,h*g*E)}let C=new at;C.setAttribute("position",new Dt(b,x)),C.setAttribute("uv",new Dt(v,m)),C.setAttribute("faceIndex",new Dt(y,h)),e.push(C),r>go&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function O0(i,e,t){let n=new yn(i,e,t);return n.texture.mapping=Va,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Au(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function d_(i,e,t){let n=new Float32Array(_s),r=new U(0,1,0);return new Gt({name:"SphericalGaussianBlur",defines:{n:_s,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:$h(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function z0(){return new Gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$h(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function H0(){return new Gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$h(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function $h(){return`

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
	`}function h_(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===lo||l===Vc,u=l===ps||l===ms;if(c||u){let d=e.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new vo(i)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new vo(i)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function f_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Ka("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function p_(i,e,t,n){let r={},s=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];let p=s.get(f);p&&(e.remove(p),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(d){let f=d.attributes;for(let p in f)e.update(f[p],i.ARRAY_BUFFER)}function c(d){let f=[],p=d.index,g=d.attributes.position,x=0;if(p!==null){let b=p.array;x=p.version;for(let v=0,y=b.length;v<y;v+=3){let C=b[v+0],E=b[v+1],A=b[v+2];f.push(C,E,E,A,A,C)}}else if(g!==void 0){let b=g.array;x=g.version;for(let v=0,y=b.length/3-1;v<y;v+=3){let C=v+0,E=v+1,A=v+2;f.push(C,E,E,A,A,C)}}else return;let m=new(Rh(f)?pa:fa)(f,1);m.version=x;let h=s.get(d);h&&e.remove(h),s.set(d,m)}function u(d){let f=s.get(d);if(f){let p=d.index;p!==null&&f.version<p.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function m_(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,p){i.drawElements(n,p,s,f*o),t.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,f*o,g),t.update(p,n,g))}function u(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,f,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];t.update(m,n,1)}function d(f,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<f.length;h++)c(f[h]/o,p[h],x[h]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,f,0,x,0,g);let h=0;for(let b=0;b<g;b++)h+=p[b]*x[b];t.update(h,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function g_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function x_(i,e,t){let n=new WeakMap,r=new mt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==d){let M=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],v=0;p===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,C=1;y>e.maxTextureSize&&(C=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*C*4*d),A=new ua(E,y,C,d);A.type=zn,A.needsUpdate=!0;let R=v*4;for(let _=0;_<d;_++){let T=m[_],k=h[_],L=b[_],F=y*C*4*_;for(let B=0;B<T.count;B++){let N=B*R;p===!0&&(r.fromBufferAttribute(T,B),E[F+N+0]=r.x,E[F+N+1]=r.y,E[F+N+2]=r.z,E[F+N+3]=0),g===!0&&(r.fromBufferAttribute(k,B),E[F+N+4]=r.x,E[F+N+5]=r.y,E[F+N+6]=r.z,E[F+N+7]=0),x===!0&&(r.fromBufferAttribute(L,B),E[F+N+8]=r.x,E[F+N+9]=r.y,E[F+N+10]=r.z,E[F+N+11]=L.itemSize===4?r.w:1)}}f={count:d,texture:A,size:new be(y,C)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function v_(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return d}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var og=new Ht,G0=new cs(1,1),ag=new ua,lg=new gc,cg=new ga,V0=[],W0=[],X0=new Float32Array(16),q0=new Float32Array(9),Y0=new Float32Array(4);function bo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=V0[r];if(s===void 0&&(s=new Float32Array(r),V0[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ru(i,e){let t=W0[e];t===void 0&&(t=new Int32Array(e),W0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function y_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function b_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function __(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function M_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function w_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;Y0.set(n),i.uniformMatrix2fv(this.addr,!1,Y0),Wt(t,n)}}function S_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;q0.set(n),i.uniformMatrix3fv(this.addr,!1,q0),Wt(t,n)}}function T_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;X0.set(n),i.uniformMatrix4fv(this.addr,!1,X0),Wt(t,n)}}function A_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function E_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function R_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function C_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function I_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function P_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function L_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function k_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function D_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(G0.compareFunction=Th,s=G0):s=og,t.setTexture2D(e||s,r)}function N_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||lg,r)}function U_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||cg,r)}function F_(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||ag,r)}function B_(i){switch(i){case 5126:return y_;case 35664:return b_;case 35665:return __;case 35666:return M_;case 35674:return w_;case 35675:return S_;case 35676:return T_;case 5124:case 35670:return A_;case 35667:case 35671:return E_;case 35668:case 35672:return R_;case 35669:case 35673:return C_;case 5125:return I_;case 36294:return P_;case 36295:return L_;case 36296:return k_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return U_;case 36289:case 36303:case 36311:case 36292:return F_}}function O_(i,e){i.uniform1fv(this.addr,e)}function z_(i,e){let t=bo(e,this.size,2);i.uniform2fv(this.addr,t)}function H_(i,e){let t=bo(e,this.size,3);i.uniform3fv(this.addr,t)}function G_(i,e){let t=bo(e,this.size,4);i.uniform4fv(this.addr,t)}function V_(i,e){let t=bo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function W_(i,e){let t=bo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function X_(i,e){let t=bo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function q_(i,e){i.uniform1iv(this.addr,e)}function Y_(i,e){i.uniform2iv(this.addr,e)}function $_(i,e){i.uniform3iv(this.addr,e)}function Z_(i,e){i.uniform4iv(this.addr,e)}function K_(i,e){i.uniform1uiv(this.addr,e)}function j_(i,e){i.uniform2uiv(this.addr,e)}function J_(i,e){i.uniform3uiv(this.addr,e)}function Q_(i,e){i.uniform4uiv(this.addr,e)}function eM(i,e,t){let n=this.cache,r=e.length,s=Ru(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),Wt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||og,s[o])}function tM(i,e,t){let n=this.cache,r=e.length,s=Ru(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),Wt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||lg,s[o])}function nM(i,e,t){let n=this.cache,r=e.length,s=Ru(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),Wt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||cg,s[o])}function iM(i,e,t){let n=this.cache,r=e.length,s=Ru(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),Wt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||ag,s[o])}function rM(i){switch(i){case 5126:return O_;case 35664:return z_;case 35665:return H_;case 35666:return G_;case 35674:return V_;case 35675:return W_;case 35676:return X_;case 5124:case 35670:return q_;case 35667:case 35671:return Y_;case 35668:case 35672:return $_;case 35669:case 35673:return Z_;case 5125:return K_;case 36294:return j_;case 36295:return J_;case 36296:return Q_;case 35678:case 36198:case 36298:case 36306:case 35682:return eM;case 35679:case 36299:case 36307:return tM;case 35680:case 36300:case 36308:case 36293:return nM;case 36289:case 36303:case 36311:case 36292:return iM}}var zh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=B_(t.type)}},Hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=rM(t.type)}},Gh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Oh=/(\w+)(\])?(\[|\.)?/g;function $0(i,e){i.seq.push(e),i.map[e.id]=e}function sM(i,e,t){let n=i.name,r=n.length;for(Oh.lastIndex=0;;){let s=Oh.exec(n),o=Oh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){$0(t,c===void 0?new zh(a,i,e):new Hh(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Gh(a),$0(t,d)),t=d}}}var xo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);sM(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function Z0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var oM=37297,aM=0;function lM(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var K0=new nt;function cM(i){ut._getMatrix(K0,ut.workingColorSpace,i);let e=`mat3( ${K0.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case la:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function j0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+lM(i.getShaderSource(e),o)}else return r}function uM(i,e){let t=cM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function dM(i,e){let t;switch(e){case r0:t="Linear";break;case s0:t="Reinhard";break;case o0:t="Cineon";break;case a0:t="ACESFilmic";break;case c0:t="AgX";break;case u0:t="Neutral";break;case l0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Eu=new U;function hM(){ut.getLuminanceCoefficients(Eu);let i=Eu.x.toFixed(4),e=Eu.y.toFixed(4),t=Eu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ja).join(`
`)}function pM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function mM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ja(i){return i!==""}function J0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Q0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vh(i){return i.replace(gM,vM)}var xM=new Map;function vM(i,e){let t=rt[e];if(t===void 0){let n=xM.get(e);if(n!==void 0)t=rt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Vh(t)}var yM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eg(i){return i.replace(yM,bM)}function bM(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function tg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function _M(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===dh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Fm?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===_i&&(e="SHADOWMAP_TYPE_VSM"),e}function MM(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ps:case ms:e="ENVMAP_TYPE_CUBE";break;case Va:e="ENVMAP_TYPE_CUBE_UV";break}return e}function wM(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ms&&(e="ENVMAP_MODE_REFRACTION"),e}function SM(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Gc:e="ENVMAP_BLENDING_MULTIPLY";break;case n0:e="ENVMAP_BLENDING_MIX";break;case i0:e="ENVMAP_BLENDING_ADD";break}return e}function TM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function AM(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=_M(t),c=MM(t),u=wM(t),d=SM(t),f=TM(t),p=fM(t),g=pM(s),x=r.createProgram(),m,h,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ja).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ja).join(`
`),h.length>0&&(h+=`
`)):(m=[tg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ja).join(`
`),h=[tg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qi?"#define TONE_MAPPING":"",t.toneMapping!==Qi?rt.tonemapping_pars_fragment:"",t.toneMapping!==Qi?dM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,uM("linearToOutputTexel",t.outputColorSpace),hM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ja).join(`
`)),o=Vh(o),o=J0(o,t),o=Q0(o,t),a=Vh(a),a=J0(a,t),a=Q0(a,t),o=eg(o),a=eg(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===Ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let v=b+m+o,y=b+h+a,C=Z0(r,r.VERTEX_SHADER,v),E=Z0(r,r.FRAGMENT_SHADER,y);r.attachShader(x,C),r.attachShader(x,E),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function A(T){if(i.debug.checkShaderErrors){let k=r.getProgramInfoLog(x).trim(),L=r.getShaderInfoLog(C).trim(),F=r.getShaderInfoLog(E).trim(),B=!0,N=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,C,E);else{let V=j0(r,C,"vertex"),O=j0(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+k+`
`+V+`
`+O)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(L===""||F==="")&&(N=!1);N&&(T.diagnostics={runnable:B,programLog:k,vertexShader:{log:L,prefix:m},fragmentShader:{log:F,prefix:h}})}r.deleteShader(C),r.deleteShader(E),R=new xo(r,x),M=mM(r,x)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=r.getProgramParameter(x,oM)),_},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=aM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=E,this}var EM=0,Wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xh(e),t.set(e,n)),n}},Xh=class{constructor(e){this.id=EM++,this.code=e,this.usedTimes=0}};function RM(i,e,t,n,r,s,o){let a=new da,l=new Wh,c=new Set,u=[],d=r.logarithmicDepthBuffer,f=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,_,T,k,L){let F=k.fog,B=L.geometry,N=M.isMeshStandardMaterial?k.environment:null,V=(M.isMeshStandardMaterial?t:e).get(M.envMap||N),O=V&&V.mapping===Va?V.image.height:null,Q=g[M.type];M.precision!==null&&(p=r.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let re=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,W=re!==void 0?re.length:0,ge=0;B.morphAttributes.position!==void 0&&(ge=1),B.morphAttributes.normal!==void 0&&(ge=2),B.morphAttributes.color!==void 0&&(ge=3);let pe,ee,ne,Me;if(Q){let st=wi[Q];pe=st.vertexShader,ee=st.fragmentShader}else pe=M.vertexShader,ee=M.fragmentShader,l.update(M),ne=l.getVertexShaderID(M),Me=l.getFragmentShaderID(M);let ue=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),Pe=L.isInstancedMesh===!0,_e=L.isBatchedMesh===!0,fe=!!M.map,ve=!!M.matcap,D=!!V,w=!!M.aoMap,Y=!!M.lightMap,z=!!M.bumpMap,q=!!M.normalMap,$=!!M.displacementMap,te=!!M.emissiveMap,Z=!!M.metalnessMap,I=!!M.roughnessMap,S=M.anisotropy>0,H=M.clearcoat>0,ie=M.dispersion>0,ce=M.iridescence>0,se=M.sheen>0,Ae=M.transmission>0,K=S&&!!M.anisotropyMap,de=H&&!!M.clearcoatMap,Ie=H&&!!M.clearcoatNormalMap,he=H&&!!M.clearcoatRoughnessMap,ye=ce&&!!M.iridescenceMap,Ue=ce&&!!M.iridescenceThicknessMap,Ee=se&&!!M.sheenColorMap,Se=se&&!!M.sheenRoughnessMap,Xe=!!M.specularMap,He=!!M.specularColorMap,ot=!!M.specularIntensityMap,X=Ae&&!!M.transmissionMap,Re=Ae&&!!M.thicknessMap,oe=!!M.gradientMap,me=!!M.alphaMap,ke=M.alphaTest>0,Ce=!!M.alphaHash,Ze=!!M.extensions,_t=Qi;M.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(_t=i.toneMapping);let Ct={shaderID:Q,shaderType:M.type,shaderName:M.name,vertexShader:pe,fragmentShader:ee,defines:M.defines,customVertexShaderID:ne,customFragmentShaderID:Me,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:_e,batchingColor:_e&&L._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&L.instanceColor!==null,instancingMorph:Pe&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:en,alphaToCoverage:!!M.alphaToCoverage,map:fe,matcap:ve,envMap:D,envMapMode:D&&V.mapping,envMapCubeUVHeight:O,aoMap:w,lightMap:Y,bumpMap:z,normalMap:q,displacementMap:f&&$,emissiveMap:te,normalMapObjectSpace:q&&M.normalMapType===m0,normalMapTangentSpace:q&&M.normalMapType===Su,metalnessMap:Z,roughnessMap:I,anisotropy:S,anisotropyMap:K,clearcoat:H,clearcoatMap:de,clearcoatNormalMap:Ie,clearcoatRoughnessMap:he,dispersion:ie,iridescence:ce,iridescenceMap:ye,iridescenceThicknessMap:Ue,sheen:se,sheenColorMap:Ee,sheenRoughnessMap:Se,specularMap:Xe,specularColorMap:He,specularIntensityMap:ot,transmission:Ae,transmissionMap:X,thicknessMap:Re,gradientMap:oe,opaque:M.transparent===!1&&M.blending===jr&&M.alphaToCoverage===!1,alphaMap:me,alphaTest:ke,alphaHash:Ce,combine:M.combine,mapUv:fe&&x(M.map.channel),aoMapUv:w&&x(M.aoMap.channel),lightMapUv:Y&&x(M.lightMap.channel),bumpMapUv:z&&x(M.bumpMap.channel),normalMapUv:q&&x(M.normalMap.channel),displacementMapUv:$&&x(M.displacementMap.channel),emissiveMapUv:te&&x(M.emissiveMap.channel),metalnessMapUv:Z&&x(M.metalnessMap.channel),roughnessMapUv:I&&x(M.roughnessMap.channel),anisotropyMapUv:K&&x(M.anisotropyMap.channel),clearcoatMapUv:de&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:Ie&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Se&&x(M.sheenRoughnessMap.channel),specularMapUv:Xe&&x(M.specularMap.channel),specularColorMapUv:He&&x(M.specularColorMap.channel),specularIntensityMapUv:ot&&x(M.specularIntensityMap.channel),transmissionMapUv:X&&x(M.transmissionMap.channel),thicknessMapUv:Re&&x(M.thicknessMap.channel),alphaMapUv:me&&x(M.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(q||S),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!B.attributes.uv&&(fe||me),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:we,skinning:L.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:ge,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:fe&&M.map.isVideoTexture===!0&&ut.getTransfer(M.map.colorSpace)===bt,decodeVideoTextureEmissive:te&&M.emissiveMap.isVideoTexture===!0&&ut.getTransfer(M.emissiveMap.colorSpace)===bt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Rt,flipSided:M.side===Kt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ze&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&M.extensions.multiDraw===!0||_e)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ct.vertexUv1s=c.has(1),Ct.vertexUv2s=c.has(2),Ct.vertexUv3s=c.has(3),c.clear(),Ct}function h(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let T in M.defines)_.push(T),_.push(M.defines[T]);return M.isRawShaderMaterial===!1&&(b(_,M),v(_,M),_.push(i.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function b(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function v(M,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){let _=g[M.type],T;if(_){let k=wi[_];T=R0.clone(k.uniforms)}else T=M.uniforms;return T}function C(M,_){let T;for(let k=0,L=u.length;k<L;k++){let F=u[k];if(F.cacheKey===_){T=F,++T.usedTimes;break}}return T===void 0&&(T=new AM(i,_,M,s),u.push(T)),T}function E(M){if(--M.usedTimes===0){let _=u.indexOf(M);u[_]=u[u.length-1],u.pop(),M.destroy()}}function A(M){l.remove(M)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:y,acquireProgram:C,releaseProgram:E,releaseShaderCache:A,programs:u,dispose:R}}function CM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function IM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ng(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function ig(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(d,f,p,g,x,m){let h=i[e];return h===void 0?(h={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[e]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=p,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=x,h.group=m),e++,h}function a(d,f,p,g,x,m){let h=o(d,f,p,g,x,m);p.transmission>0?n.push(h):p.transparent===!0?r.push(h):t.push(h)}function l(d,f,p,g,x,m){let h=o(d,f,p,g,x,m);p.transmission>0?n.unshift(h):p.transparent===!0?r.unshift(h):t.unshift(h)}function c(d,f){t.length>1&&t.sort(d||IM),n.length>1&&n.sort(f||ng),r.length>1&&r.sort(f||ng)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function PM(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new ig,i.set(n,[o])):r>=s.length?(o=new ig,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function LM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Ge};break;case"SpotLight":t={position:new U,direction:new U,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function kM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var DM=0;function NM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function UM(i){let e=new LM,t=kM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let r=new U,s=new tt,o=new tt;function a(c){let u=0,d=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,x=0,m=0,h=0,b=0,v=0,y=0,C=0,E=0,A=0;c.sort(NM);for(let M=0,_=c.length;M<_;M++){let T=c[M],k=T.color,L=T.intensity,F=T.distance,B=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=k.r*L,d+=k.g*L,f+=k.b*L;else if(T.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(T.sh.coefficients[N],L);A++}else if(T.isDirectionalLight){let N=e.get(T);if(N.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let V=T.shadow,O=t.get(T);O.shadowIntensity=V.intensity,O.shadowBias=V.bias,O.shadowNormalBias=V.normalBias,O.shadowRadius=V.radius,O.shadowMapSize=V.mapSize,n.directionalShadow[p]=O,n.directionalShadowMap[p]=B,n.directionalShadowMatrix[p]=T.shadow.matrix,b++}n.directional[p]=N,p++}else if(T.isSpotLight){let N=e.get(T);N.position.setFromMatrixPosition(T.matrixWorld),N.color.copy(k).multiplyScalar(L),N.distance=F,N.coneCos=Math.cos(T.angle),N.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),N.decay=T.decay,n.spot[x]=N;let V=T.shadow;if(T.map&&(n.spotLightMap[C]=T.map,C++,V.updateMatrices(T),T.castShadow&&E++),n.spotLightMatrix[x]=V.matrix,T.castShadow){let O=t.get(T);O.shadowIntensity=V.intensity,O.shadowBias=V.bias,O.shadowNormalBias=V.normalBias,O.shadowRadius=V.radius,O.shadowMapSize=V.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=B,y++}x++}else if(T.isRectAreaLight){let N=e.get(T);N.color.copy(k).multiplyScalar(L),N.halfWidth.set(T.width*.5,0,0),N.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=N,m++}else if(T.isPointLight){let N=e.get(T);if(N.color.copy(T.color).multiplyScalar(T.intensity),N.distance=T.distance,N.decay=T.decay,T.castShadow){let V=T.shadow,O=t.get(T);O.shadowIntensity=V.intensity,O.shadowBias=V.bias,O.shadowNormalBias=V.normalBias,O.shadowRadius=V.radius,O.shadowMapSize=V.mapSize,O.shadowCameraNear=V.camera.near,O.shadowCameraFar=V.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=T.shadow.matrix,v++}n.point[g]=N,g++}else if(T.isHemisphereLight){let N=e.get(T);N.skyColor.copy(T.color).multiplyScalar(L),N.groundColor.copy(T.groundColor).multiplyScalar(L),n.hemi[h]=N,h++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==p||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==h||R.numDirectionalShadows!==b||R.numPointShadows!==v||R.numSpotShadows!==y||R.numSpotMaps!==C||R.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+C-E,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,R.directionalLength=p,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=h,R.numDirectionalShadows=b,R.numPointShadows=v,R.numSpotShadows=y,R.numSpotMaps=C,R.numLightProbes=A,n.version=DM++)}function l(c,u){let d=0,f=0,p=0,g=0,x=0,m=u.matrixWorldInverse;for(let h=0,b=c.length;h<b;h++){let v=c[h];if(v.isDirectionalLight){let y=n.directional[d];y.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),d++}else if(v.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),o.identity(),s.copy(v.matrixWorld),s.premultiply(m),o.extractRotation(s),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function rg(i){let e=new UM(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function FM(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new rg(i),e.set(r,[a])):s>=o.length?(a=new rg(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var BM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,OM=`uniform sampler2D shadow_pass;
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
}`;function zM(i,e,t){let n=new io,r=new be,s=new be,o=new mt,a=new Ac({depthPacking:p0}),l=new Ec,c={},u=t.maxTextureSize,d={[ni]:Kt,[Kt]:ni,[Rt]:Rt},f=new Gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:BM,fragmentShader:OM}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new at;g.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Qe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dh;let h=this.type;this.render=function(E,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let M=i.getRenderTarget(),_=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),k=i.state;k.setBlending(ji),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let L=h!==_i&&this.type===_i,F=h===_i&&this.type!==_i;for(let B=0,N=E.length;B<N;B++){let V=E[B],O=V.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let Q=O.getFrameExtents();if(r.multiply(Q),s.copy(O.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Q.x),r.x=s.x*Q.x,O.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Q.y),r.y=s.y*Q.y,O.mapSize.y=s.y)),O.map===null||L===!0||F===!0){let W=this.type!==_i?{minFilter:Qt,magFilter:Qt}:{};O.map!==null&&O.map.dispose(),O.map=new yn(r.x,r.y,W),O.map.texture.name=V.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let re=O.getViewportCount();for(let W=0;W<re;W++){let ge=O.getViewport(W);o.set(s.x*ge.x,s.y*ge.y,s.x*ge.z,s.y*ge.w),k.viewport(o),O.updateMatrices(V,W),n=O.getFrustum(),y(A,R,O.camera,V,this.type)}O.isPointLightShadow!==!0&&this.type===_i&&b(O,R),O.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(M,_,T)};function b(E,A){let R=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new yn(r.x,r.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(A,null,R,f,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(A,null,R,p,x,null)}function v(E,A,R,M){let _=null,T=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(T!==void 0)_=T;else if(_=R.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let k=_.uuid,L=A.uuid,F=c[k];F===void 0&&(F={},c[k]=F);let B=F[L];B===void 0&&(B=_.clone(),F[L]=B,A.addEventListener("dispose",C)),_=B}if(_.visible=A.visible,_.wireframe=A.wireframe,M===_i?_.side=A.shadowSide!==null?A.shadowSide:A.side:_.side=A.shadowSide!==null?A.shadowSide:d[A.side],_.alphaMap=A.alphaMap,_.alphaTest=A.alphaTest,_.map=A.map,_.clipShadows=A.clipShadows,_.clippingPlanes=A.clippingPlanes,_.clipIntersection=A.clipIntersection,_.displacementMap=A.displacementMap,_.displacementScale=A.displacementScale,_.displacementBias=A.displacementBias,_.wireframeLinewidth=A.wireframeLinewidth,_.linewidth=A.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let k=i.properties.get(_);k.light=R}return _}function y(E,A,R,M,_){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===_i)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let L=e.update(E),F=E.material;if(Array.isArray(F)){let B=L.groups;for(let N=0,V=B.length;N<V;N++){let O=B[N],Q=F[O.materialIndex];if(Q&&Q.visible){let re=v(E,Q,M,_);E.onBeforeShadow(i,E,A,R,L,re,O),i.renderBufferDirect(R,null,L,re,E,O),E.onAfterShadow(i,E,A,R,L,re,O)}}}else if(F.visible){let B=v(E,F,M,_);E.onBeforeShadow(i,E,A,R,L,B,null),i.renderBufferDirect(R,null,L,B,E,null),E.onAfterShadow(i,E,A,R,L,B,null)}}let k=E.children;for(let L=0,F=k.length;L<F;L++)y(k[L],A,R,M,_)}function C(E){E.target.removeEventListener("dispose",C);for(let R in c){let M=c[R],_=E.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}var HM={[Nc]:Uc,[Fc]:zc,[Bc]:Hc,[Jr]:Oc,[Uc]:Nc,[zc]:Fc,[Hc]:Bc,[Oc]:Jr};function GM(i,e){function t(){let X=!1,Re=new mt,oe=null,me=new mt(0,0,0,0);return{setMask:function(ke){oe!==ke&&!X&&(i.colorMask(ke,ke,ke,ke),oe=ke)},setLocked:function(ke){X=ke},setClear:function(ke,Ce,Ze,_t,Ct){Ct===!0&&(ke*=_t,Ce*=_t,Ze*=_t),Re.set(ke,Ce,Ze,_t),me.equals(Re)===!1&&(i.clearColor(ke,Ce,Ze,_t),me.copy(Re))},reset:function(){X=!1,oe=null,me.set(-1,0,0,0)}}}function n(){let X=!1,Re=!1,oe=null,me=null,ke=null;return{setReversed:function(Ce){if(Re!==Ce){let Ze=e.get("EXT_clip_control");Ce?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),Re=Ce;let _t=ke;ke=null,this.setClear(_t)}},getReversed:function(){return Re},setTest:function(Ce){Ce?ue(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(Ce){oe!==Ce&&!X&&(i.depthMask(Ce),oe=Ce)},setFunc:function(Ce){if(Re&&(Ce=HM[Ce]),me!==Ce){switch(Ce){case Nc:i.depthFunc(i.NEVER);break;case Uc:i.depthFunc(i.ALWAYS);break;case Fc:i.depthFunc(i.LESS);break;case Jr:i.depthFunc(i.LEQUAL);break;case Bc:i.depthFunc(i.EQUAL);break;case Oc:i.depthFunc(i.GEQUAL);break;case zc:i.depthFunc(i.GREATER);break;case Hc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=Ce}},setLocked:function(Ce){X=Ce},setClear:function(Ce){ke!==Ce&&(Re&&(Ce=1-Ce),i.clearDepth(Ce),ke=Ce)},reset:function(){X=!1,oe=null,me=null,ke=null,Re=!1}}}function r(){let X=!1,Re=null,oe=null,me=null,ke=null,Ce=null,Ze=null,_t=null,Ct=null;return{setTest:function(st){X||(st?ue(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(st){Re!==st&&!X&&(i.stencilMask(st),Re=st)},setFunc:function(st,jt,cn){(oe!==st||me!==jt||ke!==cn)&&(i.stencilFunc(st,jt,cn),oe=st,me=jt,ke=cn)},setOp:function(st,jt,cn){(Ce!==st||Ze!==jt||_t!==cn)&&(i.stencilOp(st,jt,cn),Ce=st,Ze=jt,_t=cn)},setLocked:function(st){X=st},setClear:function(st){Ct!==st&&(i.clearStencil(st),Ct=st)},reset:function(){X=!1,Re=null,oe=null,me=null,ke=null,Ce=null,Ze=null,_t=null,Ct=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,u={},d={},f=new WeakMap,p=[],g=null,x=!1,m=null,h=null,b=null,v=null,y=null,C=null,E=null,A=new Ge(0,0,0),R=0,M=!1,_=null,T=null,k=null,L=null,F=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,V=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(O)[1]),N=V>=1):O.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),N=V>=2);let Q=null,re={},W=i.getParameter(i.SCISSOR_BOX),ge=i.getParameter(i.VIEWPORT),pe=new mt().fromArray(W),ee=new mt().fromArray(ge);function ne(X,Re,oe,me){let ke=new Uint8Array(4),Ce=i.createTexture();i.bindTexture(X,Ce),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<oe;Ze++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(Re,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,ke):i.texImage2D(Re+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ke);return Ce}let Me={};Me[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),Me[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Me[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(i.DEPTH_TEST),o.setFunc(Jr),z(!1),q(uh),ue(i.CULL_FACE),w(ji);function ue(X){u[X]!==!0&&(i.enable(X),u[X]=!0)}function we(X){u[X]!==!1&&(i.disable(X),u[X]=!1)}function Pe(X,Re){return d[X]!==Re?(i.bindFramebuffer(X,Re),d[X]=Re,X===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Re),X===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Re),!0):!1}function _e(X,Re){let oe=p,me=!1;if(X){oe=f.get(Re),oe===void 0&&(oe=[],f.set(Re,oe));let ke=X.textures;if(oe.length!==ke.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let Ce=0,Ze=ke.length;Ce<Ze;Ce++)oe[Ce]=i.COLOR_ATTACHMENT0+Ce;oe.length=ke.length,me=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,me=!0);me&&i.drawBuffers(oe)}function fe(X){return g!==X?(i.useProgram(X),g=X,!0):!1}let ve={[vr]:i.FUNC_ADD,[Om]:i.FUNC_SUBTRACT,[zm]:i.FUNC_REVERSE_SUBTRACT};ve[Hm]=i.MIN,ve[Gm]=i.MAX;let D={[Vm]:i.ZERO,[Wm]:i.ONE,[Xm]:i.SRC_COLOR,[dc]:i.SRC_ALPHA,[jm]:i.SRC_ALPHA_SATURATE,[Zm]:i.DST_COLOR,[Ym]:i.DST_ALPHA,[qm]:i.ONE_MINUS_SRC_COLOR,[hc]:i.ONE_MINUS_SRC_ALPHA,[Km]:i.ONE_MINUS_DST_COLOR,[$m]:i.ONE_MINUS_DST_ALPHA,[Jm]:i.CONSTANT_COLOR,[Qm]:i.ONE_MINUS_CONSTANT_COLOR,[e0]:i.CONSTANT_ALPHA,[t0]:i.ONE_MINUS_CONSTANT_ALPHA};function w(X,Re,oe,me,ke,Ce,Ze,_t,Ct,st){if(X===ji){x===!0&&(we(i.BLEND),x=!1);return}if(x===!1&&(ue(i.BLEND),x=!0),X!==Bm){if(X!==m||st!==M){if((h!==vr||y!==vr)&&(i.blendEquation(i.FUNC_ADD),h=vr,y=vr),st)switch(X){case jr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ji:i.blendFunc(i.ONE,i.ONE);break;case hh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case jr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ji:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case hh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}b=null,v=null,C=null,E=null,A.set(0,0,0),R=0,m=X,M=st}return}ke=ke||Re,Ce=Ce||oe,Ze=Ze||me,(Re!==h||ke!==y)&&(i.blendEquationSeparate(ve[Re],ve[ke]),h=Re,y=ke),(oe!==b||me!==v||Ce!==C||Ze!==E)&&(i.blendFuncSeparate(D[oe],D[me],D[Ce],D[Ze]),b=oe,v=me,C=Ce,E=Ze),(_t.equals(A)===!1||Ct!==R)&&(i.blendColor(_t.r,_t.g,_t.b,Ct),A.copy(_t),R=Ct),m=X,M=!1}function Y(X,Re){X.side===Rt?we(i.CULL_FACE):ue(i.CULL_FACE);let oe=X.side===Kt;Re&&(oe=!oe),z(oe),X.blending===jr&&X.transparent===!1?w(ji):w(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),s.setMask(X.colorWrite);let me=X.stencilWrite;a.setTest(me),me&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),te(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function z(X){_!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),_=X)}function q(X){X!==Nm?(ue(i.CULL_FACE),X!==T&&(X===uh?i.cullFace(i.BACK):X===Um?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),T=X}function $(X){X!==k&&(N&&i.lineWidth(X),k=X)}function te(X,Re,oe){X?(ue(i.POLYGON_OFFSET_FILL),(L!==Re||F!==oe)&&(i.polygonOffset(Re,oe),L=Re,F=oe)):we(i.POLYGON_OFFSET_FILL)}function Z(X){X?ue(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function I(X){X===void 0&&(X=i.TEXTURE0+B-1),Q!==X&&(i.activeTexture(X),Q=X)}function S(X,Re,oe){oe===void 0&&(Q===null?oe=i.TEXTURE0+B-1:oe=Q);let me=re[oe];me===void 0&&(me={type:void 0,texture:void 0},re[oe]=me),(me.type!==X||me.texture!==Re)&&(Q!==oe&&(i.activeTexture(oe),Q=oe),i.bindTexture(X,Re||Me[X]),me.type=X,me.texture=Re)}function H(){let X=re[Q];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function ie(){try{i.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ce(){try{i.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function se(){try{i.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ae(){try{i.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function de(){try{i.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ie(){try{i.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function he(){try{i.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ye(){try{i.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ue(){try{i.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ee(X){pe.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),pe.copy(X))}function Se(X){ee.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),ee.copy(X))}function Xe(X,Re){let oe=c.get(Re);oe===void 0&&(oe=new WeakMap,c.set(Re,oe));let me=oe.get(X);me===void 0&&(me=i.getUniformBlockIndex(Re,X.name),oe.set(X,me))}function He(X,Re){let me=c.get(Re).get(X);l.get(Re)!==me&&(i.uniformBlockBinding(Re,me,X.__bindingPointIndex),l.set(Re,me))}function ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Q=null,re={},d={},f=new WeakMap,p=[],g=null,x=!1,m=null,h=null,b=null,v=null,y=null,C=null,E=null,A=new Ge(0,0,0),R=0,M=!1,_=null,T=null,k=null,L=null,F=null,pe.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ue,disable:we,bindFramebuffer:Pe,drawBuffers:_e,useProgram:fe,setBlending:w,setMaterial:Y,setFlipSided:z,setCullFace:q,setLineWidth:$,setPolygonOffset:te,setScissorTest:Z,activeTexture:I,bindTexture:S,unbindTexture:H,compressedTexImage2D:ie,compressedTexImage3D:ce,texImage2D:ye,texImage3D:Ue,updateUBOMapping:Xe,uniformBlockBinding:He,texStorage2D:Ie,texStorage3D:he,texSubImage2D:se,texSubImage3D:Ae,compressedTexSubImage2D:K,compressedTexSubImage3D:de,scissor:Ee,viewport:Se,reset:ot}}function VM(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,S){return p?new OffscreenCanvas(I,S):Qs("canvas")}function x(I,S,H){let ie=1,ce=Z(I);if((ce.width>H||ce.height>H)&&(ie=H/Math.max(ce.width,ce.height)),ie<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let se=Math.floor(ie*ce.width),Ae=Math.floor(ie*ce.height);d===void 0&&(d=g(se,Ae));let K=S?g(se,Ae):d;return K.width=se,K.height=Ae,K.getContext("2d").drawImage(I,0,0,se,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+se+"x"+Ae+")."),K}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),I;return I}function m(I){return I.generateMipmaps}function h(I){i.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(I,S,H,ie,ce=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let se=S;if(S===i.RED&&(H===i.FLOAT&&(se=i.R32F),H===i.HALF_FLOAT&&(se=i.R16F),H===i.UNSIGNED_BYTE&&(se=i.R8)),S===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(se=i.R8UI),H===i.UNSIGNED_SHORT&&(se=i.R16UI),H===i.UNSIGNED_INT&&(se=i.R32UI),H===i.BYTE&&(se=i.R8I),H===i.SHORT&&(se=i.R16I),H===i.INT&&(se=i.R32I)),S===i.RG&&(H===i.FLOAT&&(se=i.RG32F),H===i.HALF_FLOAT&&(se=i.RG16F),H===i.UNSIGNED_BYTE&&(se=i.RG8)),S===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(se=i.RG8UI),H===i.UNSIGNED_SHORT&&(se=i.RG16UI),H===i.UNSIGNED_INT&&(se=i.RG32UI),H===i.BYTE&&(se=i.RG8I),H===i.SHORT&&(se=i.RG16I),H===i.INT&&(se=i.RG32I)),S===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(se=i.RGB8UI),H===i.UNSIGNED_SHORT&&(se=i.RGB16UI),H===i.UNSIGNED_INT&&(se=i.RGB32UI),H===i.BYTE&&(se=i.RGB8I),H===i.SHORT&&(se=i.RGB16I),H===i.INT&&(se=i.RGB32I)),S===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),H===i.UNSIGNED_INT&&(se=i.RGBA32UI),H===i.BYTE&&(se=i.RGBA8I),H===i.SHORT&&(se=i.RGBA16I),H===i.INT&&(se=i.RGBA32I)),S===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),S===i.RGBA){let Ae=ce?la:ut.getTransfer(ie);H===i.FLOAT&&(se=i.RGBA32F),H===i.HALF_FLOAT&&(se=i.RGBA16F),H===i.UNSIGNED_BYTE&&(se=Ae===bt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function y(I,S){let H;return I?S===null||S===Tr||S===ho?H=i.DEPTH24_STENCIL8:S===zn?H=i.DEPTH32F_STENCIL8:S===uo&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Tr||S===ho?H=i.DEPTH_COMPONENT24:S===zn?H=i.DEPTH_COMPONENT32F:S===uo&&(H=i.DEPTH_COMPONENT16),H}function C(I,S){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Qt&&I.minFilter!==fn?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function E(I){let S=I.target;S.removeEventListener("dispose",E),R(S),S.isVideoTexture&&u.delete(S)}function A(I){let S=I.target;S.removeEventListener("dispose",A),_(S)}function R(I){let S=n.get(I);if(S.__webglInit===void 0)return;let H=I.source,ie=f.get(H);if(ie){let ce=ie[S.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&M(I),Object.keys(ie).length===0&&f.delete(H)}n.remove(I)}function M(I){let S=n.get(I);i.deleteTexture(S.__webglTexture);let H=I.source,ie=f.get(H);delete ie[S.__cacheKey],o.memory.textures--}function _(I){let S=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(S.__webglFramebuffer[ie]))for(let ce=0;ce<S.__webglFramebuffer[ie].length;ce++)i.deleteFramebuffer(S.__webglFramebuffer[ie][ce]);else i.deleteFramebuffer(S.__webglFramebuffer[ie]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ie])}else{if(Array.isArray(S.__webglFramebuffer))for(let ie=0;ie<S.__webglFramebuffer.length;ie++)i.deleteFramebuffer(S.__webglFramebuffer[ie]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ie=0;ie<S.__webglColorRenderbuffer.length;ie++)S.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ie]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let H=I.textures;for(let ie=0,ce=H.length;ie<ce;ie++){let se=n.get(H[ie]);se.__webglTexture&&(i.deleteTexture(se.__webglTexture),o.memory.textures--),n.remove(H[ie])}n.remove(I)}let T=0;function k(){T=0}function L(){let I=T;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),T+=1,I}function F(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function B(I,S){let H=n.get(I);if(I.isVideoTexture&&$(I),I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){let ie=I.image;if(ie===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(H,I,S);return}}t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+S)}function N(I,S){let H=n.get(I);if(I.version>0&&H.__version!==I.version){ee(H,I,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+S)}function V(I,S){let H=n.get(I);if(I.version>0&&H.__version!==I.version){ee(H,I,S);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+S)}function O(I,S){let H=n.get(I);if(I.version>0&&H.__version!==I.version){ne(H,I,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+S)}let Q={[zt]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[yr]:i.MIRRORED_REPEAT},re={[Qt]:i.NEAREST,[Wc]:i.NEAREST_MIPMAP_NEAREST,[gs]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[co]:i.LINEAR_MIPMAP_NEAREST,[si]:i.LINEAR_MIPMAP_LINEAR},W={[g0]:i.NEVER,[M0]:i.ALWAYS,[x0]:i.LESS,[Th]:i.LEQUAL,[v0]:i.EQUAL,[_0]:i.GEQUAL,[y0]:i.GREATER,[b0]:i.NOTEQUAL};function ge(I,S){if(S.type===zn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===fn||S.magFilter===co||S.magFilter===gs||S.magFilter===si||S.minFilter===fn||S.minFilter===co||S.minFilter===gs||S.minFilter===si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Q[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Q[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Q[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,re[S.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,re[S.minFilter]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,W[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Qt||S.minFilter!==gs&&S.minFilter!==si||S.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function pe(I,S){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",E));let ie=S.source,ce=f.get(ie);ce===void 0&&(ce={},f.set(ie,ce));let se=F(S);if(se!==I.__cacheKey){ce[se]===void 0&&(ce[se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ce[se].usedTimes++;let Ae=ce[I.__cacheKey];Ae!==void 0&&(ce[I.__cacheKey].usedTimes--,Ae.usedTimes===0&&M(S)),I.__cacheKey=se,I.__webglTexture=ce[se].texture}return H}function ee(I,S,H){let ie=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ie=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ie=i.TEXTURE_3D);let ce=pe(I,S),se=S.source;t.bindTexture(ie,I.__webglTexture,i.TEXTURE0+H);let Ae=n.get(se);if(se.version!==Ae.__version||ce===!0){t.activeTexture(i.TEXTURE0+H);let K=ut.getPrimaries(ut.workingColorSpace),de=S.colorSpace===tr?null:ut.getPrimaries(S.colorSpace),Ie=S.colorSpace===tr||K===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let he=x(S.image,!1,r.maxTextureSize);he=te(S,he);let ye=s.convert(S.format,S.colorSpace),Ue=s.convert(S.type),Ee=v(S.internalFormat,ye,Ue,S.colorSpace,S.isVideoTexture);ge(ie,S);let Se,Xe=S.mipmaps,He=S.isVideoTexture!==!0,ot=Ae.__version===void 0||ce===!0,X=se.dataReady,Re=C(S,he);if(S.isDepthTexture)Ee=y(S.format===fo,S.type),ot&&(He?t.texStorage2D(i.TEXTURE_2D,1,Ee,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,Ee,he.width,he.height,0,ye,Ue,null));else if(S.isDataTexture)if(Xe.length>0){He&&ot&&t.texStorage2D(i.TEXTURE_2D,Re,Ee,Xe[0].width,Xe[0].height);for(let oe=0,me=Xe.length;oe<me;oe++)Se=Xe[oe],He?X&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Se.width,Se.height,ye,Ue,Se.data):t.texImage2D(i.TEXTURE_2D,oe,Ee,Se.width,Se.height,0,ye,Ue,Se.data);S.generateMipmaps=!1}else He?(ot&&t.texStorage2D(i.TEXTURE_2D,Re,Ee,he.width,he.height),X&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he.width,he.height,ye,Ue,he.data)):t.texImage2D(i.TEXTURE_2D,0,Ee,he.width,he.height,0,ye,Ue,he.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){He&&ot&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Ee,Xe[0].width,Xe[0].height,he.depth);for(let oe=0,me=Xe.length;oe<me;oe++)if(Se=Xe[oe],S.format!==mn)if(ye!==null)if(He){if(X)if(S.layerUpdates.size>0){let ke=kh(Se.width,Se.height,S.format,S.type);for(let Ce of S.layerUpdates){let Ze=Se.data.subarray(Ce*ke/Se.data.BYTES_PER_ELEMENT,(Ce+1)*ke/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,Ce,Se.width,Se.height,1,ye,Ze)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Se.width,Se.height,he.depth,ye,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,Ee,Se.width,Se.height,he.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else He?X&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Se.width,Se.height,he.depth,ye,Ue,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,Ee,Se.width,Se.height,he.depth,0,ye,Ue,Se.data)}else{He&&ot&&t.texStorage2D(i.TEXTURE_2D,Re,Ee,Xe[0].width,Xe[0].height);for(let oe=0,me=Xe.length;oe<me;oe++)Se=Xe[oe],S.format!==mn?ye!==null?He?X&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,Se.width,Se.height,ye,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,Ee,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?X&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Se.width,Se.height,ye,Ue,Se.data):t.texImage2D(i.TEXTURE_2D,oe,Ee,Se.width,Se.height,0,ye,Ue,Se.data)}else if(S.isDataArrayTexture)if(He){if(ot&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Ee,he.width,he.height,he.depth),X)if(S.layerUpdates.size>0){let oe=kh(he.width,he.height,S.format,S.type);for(let me of S.layerUpdates){let ke=he.data.subarray(me*oe/he.data.BYTES_PER_ELEMENT,(me+1)*oe/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,me,he.width,he.height,1,ye,Ue,ke)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,ye,Ue,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ee,he.width,he.height,he.depth,0,ye,Ue,he.data);else if(S.isData3DTexture)He?(ot&&t.texStorage3D(i.TEXTURE_3D,Re,Ee,he.width,he.height,he.depth),X&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,ye,Ue,he.data)):t.texImage3D(i.TEXTURE_3D,0,Ee,he.width,he.height,he.depth,0,ye,Ue,he.data);else if(S.isFramebufferTexture){if(ot)if(He)t.texStorage2D(i.TEXTURE_2D,Re,Ee,he.width,he.height);else{let oe=he.width,me=he.height;for(let ke=0;ke<Re;ke++)t.texImage2D(i.TEXTURE_2D,ke,Ee,oe,me,0,ye,Ue,null),oe>>=1,me>>=1}}else if(Xe.length>0){if(He&&ot){let oe=Z(Xe[0]);t.texStorage2D(i.TEXTURE_2D,Re,Ee,oe.width,oe.height)}for(let oe=0,me=Xe.length;oe<me;oe++)Se=Xe[oe],He?X&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,ye,Ue,Se):t.texImage2D(i.TEXTURE_2D,oe,Ee,ye,Ue,Se);S.generateMipmaps=!1}else if(He){if(ot){let oe=Z(he);t.texStorage2D(i.TEXTURE_2D,Re,Ee,oe.width,oe.height)}X&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Ue,he)}else t.texImage2D(i.TEXTURE_2D,0,Ee,ye,Ue,he);m(S)&&h(ie),Ae.__version=se.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function ne(I,S,H){if(S.image.length!==6)return;let ie=pe(I,S),ce=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+H);let se=n.get(ce);if(ce.version!==se.__version||ie===!0){t.activeTexture(i.TEXTURE0+H);let Ae=ut.getPrimaries(ut.workingColorSpace),K=S.colorSpace===tr?null:ut.getPrimaries(S.colorSpace),de=S.colorSpace===tr||Ae===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let Ie=S.isCompressedTexture||S.image[0].isCompressedTexture,he=S.image[0]&&S.image[0].isDataTexture,ye=[];for(let me=0;me<6;me++)!Ie&&!he?ye[me]=x(S.image[me],!0,r.maxCubemapSize):ye[me]=he?S.image[me].image:S.image[me],ye[me]=te(S,ye[me]);let Ue=ye[0],Ee=s.convert(S.format,S.colorSpace),Se=s.convert(S.type),Xe=v(S.internalFormat,Ee,Se,S.colorSpace),He=S.isVideoTexture!==!0,ot=se.__version===void 0||ie===!0,X=ce.dataReady,Re=C(S,Ue);ge(i.TEXTURE_CUBE_MAP,S);let oe;if(Ie){He&&ot&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Xe,Ue.width,Ue.height);for(let me=0;me<6;me++){oe=ye[me].mipmaps;for(let ke=0;ke<oe.length;ke++){let Ce=oe[ke];S.format!==mn?Ee!==null?He?X&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ke,0,0,Ce.width,Ce.height,Ee,Ce.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ke,Xe,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ke,0,0,Ce.width,Ce.height,Ee,Se,Ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ke,Xe,Ce.width,Ce.height,0,Ee,Se,Ce.data)}}}else{if(oe=S.mipmaps,He&&ot){oe.length>0&&Re++;let me=Z(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Xe,me.width,me.height)}for(let me=0;me<6;me++)if(he){He?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,ye[me].width,ye[me].height,Ee,Se,ye[me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Xe,ye[me].width,ye[me].height,0,Ee,Se,ye[me].data);for(let ke=0;ke<oe.length;ke++){let Ze=oe[ke].image[me].image;He?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ke+1,0,0,Ze.width,Ze.height,Ee,Se,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ke+1,Xe,Ze.width,Ze.height,0,Ee,Se,Ze.data)}}else{He?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Ee,Se,ye[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Xe,Ee,Se,ye[me]);for(let ke=0;ke<oe.length;ke++){let Ce=oe[ke];He?X&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ke+1,0,0,Ee,Se,Ce.image[me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ke+1,Xe,Ee,Se,Ce.image[me])}}}m(S)&&h(i.TEXTURE_CUBE_MAP),se.__version=ce.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Me(I,S,H,ie,ce,se){let Ae=s.convert(H.format,H.colorSpace),K=s.convert(H.type),de=v(H.internalFormat,Ae,K,H.colorSpace),Ie=n.get(S),he=n.get(H);if(he.__renderTarget=S,!Ie.__hasExternalTextures){let ye=Math.max(1,S.width>>se),Ue=Math.max(1,S.height>>se);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,se,de,ye,Ue,S.depth,0,Ae,K,null):t.texImage2D(ce,se,de,ye,Ue,0,Ae,K,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),q(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,ce,he.__webglTexture,0,z(S)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ie,ce,he.__webglTexture,se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(I,S,H){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){let ie=S.depthTexture,ce=ie&&ie.isDepthTexture?ie.type:null,se=y(S.stencilBuffer,ce),Ae=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=z(S);q(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,K,se,S.width,S.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,K,se,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,se,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,I)}else{let ie=S.textures;for(let ce=0;ce<ie.length;ce++){let se=ie[ce],Ae=s.convert(se.format,se.colorSpace),K=s.convert(se.type),de=v(se.internalFormat,Ae,K,se.colorSpace),Ie=z(S);H&&q(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,de,S.width,S.height):q(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ie,de,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,de,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ie=n.get(S.depthTexture);ie.__renderTarget=S,(!ie.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),B(S.depthTexture,0);let ce=ie.__webglTexture,se=z(S);if(S.depthTexture.format===Js)q(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0);else if(S.depthTexture.format===fo)q(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function Pe(I){let S=n.get(I),H=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let ie=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ie){let ce=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ie.removeEventListener("dispose",ce)};ie.addEventListener("dispose",ce),S.__depthDisposeCallback=ce}S.__boundDepthTexture=ie}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");we(S.__webglFramebuffer,I)}else if(H){S.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ie]),S.__webglDepthbuffer[ie]===void 0)S.__webglDepthbuffer[ie]=i.createRenderbuffer(),ue(S.__webglDepthbuffer[ie],I,!1);else{let ce=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=S.__webglDepthbuffer[ie];i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,se)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ue(S.__webglDepthbuffer,I,!1);else{let ie=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(I,S,H){let ie=n.get(I);S!==void 0&&Me(ie.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Pe(I)}function fe(I){let S=I.texture,H=n.get(I),ie=n.get(S);I.addEventListener("dispose",A);let ce=I.textures,se=I.isWebGLCubeRenderTarget===!0,Ae=ce.length>1;if(Ae||(ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture()),ie.__version=S.version,o.memory.textures++),se){H.__webglFramebuffer=[];for(let K=0;K<6;K++)if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[K]=[];for(let de=0;de<S.mipmaps.length;de++)H.__webglFramebuffer[K][de]=i.createFramebuffer()}else H.__webglFramebuffer[K]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let K=0;K<S.mipmaps.length;K++)H.__webglFramebuffer[K]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let K=0,de=ce.length;K<de;K++){let Ie=n.get(ce[K]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&q(I)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let K=0;K<ce.length;K++){let de=ce[K];H.__webglColorRenderbuffer[K]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[K]);let Ie=s.convert(de.format,de.colorSpace),he=s.convert(de.type),ye=v(de.internalFormat,Ie,he,de.colorSpace,I.isXRRenderTarget===!0),Ue=z(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,ye,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,H.__webglColorRenderbuffer[K])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ue(H.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(se){t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture),ge(i.TEXTURE_CUBE_MAP,S);for(let K=0;K<6;K++)if(S.mipmaps&&S.mipmaps.length>0)for(let de=0;de<S.mipmaps.length;de++)Me(H.__webglFramebuffer[K][de],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,de);else Me(H.__webglFramebuffer[K],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);m(S)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let K=0,de=ce.length;K<de;K++){let Ie=ce[K],he=n.get(Ie);t.bindTexture(i.TEXTURE_2D,he.__webglTexture),ge(i.TEXTURE_2D,Ie),Me(H.__webglFramebuffer,I,Ie,i.COLOR_ATTACHMENT0+K,i.TEXTURE_2D,0),m(Ie)&&h(i.TEXTURE_2D)}t.unbindTexture()}else{let K=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(K=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(K,ie.__webglTexture),ge(K,S),S.mipmaps&&S.mipmaps.length>0)for(let de=0;de<S.mipmaps.length;de++)Me(H.__webglFramebuffer[de],I,S,i.COLOR_ATTACHMENT0,K,de);else Me(H.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,K,0);m(S)&&h(K),t.unbindTexture()}I.depthBuffer&&Pe(I)}function ve(I){let S=I.textures;for(let H=0,ie=S.length;H<ie;H++){let ce=S[H];if(m(ce)){let se=b(I),Ae=n.get(ce).__webglTexture;t.bindTexture(se,Ae),h(se),t.unbindTexture()}}}let D=[],w=[];function Y(I){if(I.samples>0){if(q(I)===!1){let S=I.textures,H=I.width,ie=I.height,ce=i.COLOR_BUFFER_BIT,se=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(I),K=S.length>1;if(K)for(let de=0;de<S.length;de++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let de=0;de<S.length;de++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),K){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[de]);let Ie=n.get(S[de]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ie,0)}i.blitFramebuffer(0,0,H,ie,0,0,H,ie,ce,i.NEAREST),l===!0&&(D.length=0,w.length=0,D.push(i.COLOR_ATTACHMENT0+de),I.depthBuffer&&I.resolveDepthBuffer===!1&&(D.push(se),w.push(se),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,w)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,D))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),K)for(let de=0;de<S.length;de++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[de]);let Ie=n.get(S[de]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,Ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function z(I){return Math.min(r.maxSamples,I.samples)}function q(I){let S=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function $(I){let S=o.render.frame;u.get(I)!==S&&(u.set(I,S),I.update())}function te(I,S){let H=I.colorSpace,ie=I.format,ce=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==en&&H!==tr&&(ut.getTransfer(H)===bt?(ie!==mn||ce!==Mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),S}function Z(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=k,this.setTexture2D=B,this.setTexture2DArray=N,this.setTexture3D=V,this.setTextureCube=O,this.rebindTextures=_e,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=ve,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=q}function WM(i,e){function t(n,r=tr){let s,o=ut.getTransfer(r);if(n===Mi)return i.UNSIGNED_BYTE;if(n===qc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mh)return i.BYTE;if(n===gh)return i.SHORT;if(n===uo)return i.UNSIGNED_SHORT;if(n===Xc)return i.INT;if(n===Tr)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===er)return i.HALF_FLOAT;if(n===vh)return i.ALPHA;if(n===yh)return i.RGB;if(n===mn)return i.RGBA;if(n===bh)return i.LUMINANCE;if(n===_h)return i.LUMINANCE_ALPHA;if(n===Js)return i.DEPTH_COMPONENT;if(n===fo)return i.DEPTH_STENCIL;if(n===$c)return i.RED;if(n===Zc)return i.RED_INTEGER;if(n===Mh)return i.RG;if(n===Kc)return i.RG_INTEGER;if(n===jc)return i.RGBA_INTEGER;if(n===Wa||n===Xa||n===qa||n===Ya)if(o===bt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Wa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ya)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Wa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ya)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jc||n===Qc||n===eu||n===tu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Jc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===eu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nu||n===iu||n===ru)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===nu||n===iu)return o===bt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ru)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===su||n===ou||n===au||n===lu||n===cu||n===uu||n===du||n===hu||n===fu||n===pu||n===mu||n===gu||n===xu||n===vu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===su)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ou)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===au)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lu)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cu)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uu)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===du)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hu)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fu)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pu)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===mu)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gu)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xu)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vu)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$a||n===yu||n===bu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===$a)return o===bt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wh||n===_u||n===Mu||n===wu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===$a)return s.COMPRESSED_RED_RGTC1_EXT;if(n===_u)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ho?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var XM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qM=`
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

}`,qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Ht,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Gt({vertexShader:XM,fragmentShader:qM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qe(new Ot(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yh=class extends Xi{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,f=null,p=null,g=null,x=new qh,m=t.getContextAttributes(),h=null,b=null,v=[],y=[],C=new be,E=null,A=new Bt;A.viewport=new mt;let R=new Bt;R.viewport=new mt;let M=[A,R],_=new Dc,T=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ne=v[ee];return ne===void 0&&(ne=new to,v[ee]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(ee){let ne=v[ee];return ne===void 0&&(ne=new to,v[ee]=ne),ne.getGripSpace()},this.getHand=function(ee){let ne=v[ee];return ne===void 0&&(ne=new to,v[ee]=ne),ne.getHandSpace()};function L(ee){let ne=y.indexOf(ee.inputSource);if(ne===-1)return;let Me=v[ne];Me!==void 0&&(Me.update(ee.inputSource,ee.frame,c||o),Me.dispatchEvent({type:ee.type,data:ee.inputSource}))}function F(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",B);for(let ee=0;ee<v.length;ee++){let ne=y[ee];ne!==null&&(y[ee]=null,v[ee].disconnect(ne))}T=null,k=null,x.reset(),e.setRenderTarget(h),p=null,f=null,d=null,r=null,b=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(h=e.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",F),r.addEventListener("inputsourceschange",B),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(C),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,ue=null,we=null;m.depth&&(we=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=m.stencil?fo:Js,ue=m.stencil?ho:Tr);let Pe={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:s};d=new XRWebGLBinding(r,t),f=d.createProjectionLayer(Pe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new yn(f.textureWidth,f.textureHeight,{format:mn,type:Mi,depthTexture:new cs(f.textureWidth,f.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Me={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Me),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new yn(p.framebufferWidth,p.framebufferHeight,{format:mn,type:Mi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),pe.setContext(r),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function B(ee){for(let ne=0;ne<ee.removed.length;ne++){let Me=ee.removed[ne],ue=y.indexOf(Me);ue>=0&&(y[ue]=null,v[ue].disconnect(Me))}for(let ne=0;ne<ee.added.length;ne++){let Me=ee.added[ne],ue=y.indexOf(Me);if(ue===-1){for(let Pe=0;Pe<v.length;Pe++)if(Pe>=y.length){y.push(Me),ue=Pe;break}else if(y[Pe]===null){y[Pe]=Me,ue=Pe;break}if(ue===-1)break}let we=v[ue];we&&we.connect(Me)}}let N=new U,V=new U;function O(ee,ne,Me){N.setFromMatrixPosition(ne.matrixWorld),V.setFromMatrixPosition(Me.matrixWorld);let ue=N.distanceTo(V),we=ne.projectionMatrix.elements,Pe=Me.projectionMatrix.elements,_e=we[14]/(we[10]-1),fe=we[14]/(we[10]+1),ve=(we[9]+1)/we[5],D=(we[9]-1)/we[5],w=(we[8]-1)/we[0],Y=(Pe[8]+1)/Pe[0],z=_e*w,q=_e*Y,$=ue/(-w+Y),te=$*-w;if(ne.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(te),ee.translateZ($),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),we[10]===-1)ee.projectionMatrix.copy(ne.projectionMatrix),ee.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let Z=_e+$,I=fe+$,S=z-te,H=q+(ue-te),ie=ve*fe/I*Z,ce=D*fe/I*Z;ee.projectionMatrix.makePerspective(S,H,ie,ce,Z,I),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function Q(ee,ne){ne===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ne.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let ne=ee.near,Me=ee.far;x.texture!==null&&(x.depthNear>0&&(ne=x.depthNear),x.depthFar>0&&(Me=x.depthFar)),_.near=R.near=A.near=ne,_.far=R.far=A.far=Me,(T!==_.near||k!==_.far)&&(r.updateRenderState({depthNear:_.near,depthFar:_.far}),T=_.near,k=_.far),A.layers.mask=ee.layers.mask|2,R.layers.mask=ee.layers.mask|4,_.layers.mask=A.layers.mask|R.layers.mask;let ue=ee.parent,we=_.cameras;Q(_,ue);for(let Pe=0;Pe<we.length;Pe++)Q(we[Pe],ue);we.length===2?O(_,A,R):_.projectionMatrix.copy(A.projectionMatrix),re(ee,_,ue)};function re(ee,ne,Me){Me===null?ee.matrix.copy(ne.matrixWorld):(ee.matrix.copy(Me.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ne.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ne.projectionMatrix),ee.projectionMatrixInverse.copy(ne.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=ts*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(ee){l=ee,f!==null&&(f.fixedFoveation=ee),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ee)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let W=null;function ge(ee,ne){if(u=ne.getViewerPose(c||o),g=ne,u!==null){let Me=u.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let ue=!1;Me.length!==_.cameras.length&&(_.cameras.length=0,ue=!0);for(let _e=0;_e<Me.length;_e++){let fe=Me[_e],ve=null;if(p!==null)ve=p.getViewport(fe);else{let w=d.getViewSubImage(f,fe);ve=w.viewport,_e===0&&(e.setRenderTargetTextures(b,w.colorTexture,w.depthStencilTexture),e.setRenderTarget(b))}let D=M[_e];D===void 0&&(D=new Bt,D.layers.enable(_e),D.viewport=new mt,M[_e]=D),D.matrix.fromArray(fe.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.projectionMatrix.fromArray(fe.projectionMatrix),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.viewport.set(ve.x,ve.y,ve.width,ve.height),_e===0&&(_.matrix.copy(D.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ue===!0&&_.cameras.push(D)}let we=r.enabledFeatures;if(we&&we.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&d){let _e=d.getDepthInformation(Me[0]);_e&&_e.isValid&&_e.texture&&x.init(e,_e,r.renderState)}}for(let Me=0;Me<v.length;Me++){let ue=y[Me],we=v[Me];ue!==null&&we!==void 0&&we.update(ue,ne,c||o)}W&&W(ee,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}let pe=new sg;pe.setAnimationLoop(ge),this.setAnimationLoop=function(ee){W=ee},this.dispose=function(){}}},ys=new _n,YM=new tt;function $M(i,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,Ch(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,b,v,y){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(m,h):h.isMeshToonMaterial?(s(m,h),d(m,h)):h.isMeshPhongMaterial?(s(m,h),u(m,h)):h.isMeshStandardMaterial?(s(m,h),f(m,h),h.isMeshPhysicalMaterial&&p(m,h,y)):h.isMeshMatcapMaterial?(s(m,h),g(m,h)):h.isMeshDepthMaterial?s(m,h):h.isMeshDistanceMaterial?(s(m,h),x(m,h)):h.isMeshNormalMaterial?s(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?l(m,h,b,v):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===Kt&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===Kt&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);let b=e.get(h),v=b.envMap,y=b.envMapRotation;v&&(m.envMap.value=v,ys.copy(y),ys.x*=-1,ys.y*=-1,ys.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),m.envMapRotation.value.setFromMatrix4(YM.makeRotationFromEuler(ys)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,b,v){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*b,m.scale.value=v*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function d(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function f(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,b){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Kt&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function x(m,h){let b=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function ZM(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,v){let y=v.program;n.uniformBlockBinding(b,y)}function c(b,v){let y=r[b.id];y===void 0&&(g(b),y=u(b),r[b.id]=y,b.addEventListener("dispose",m));let C=v.program;n.updateUBOMapping(b,C);let E=e.render.frame;s[b.id]!==E&&(f(b),s[b.id]=E)}function u(b){let v=d();b.__bindingPointIndex=v;let y=i.createBuffer(),C=b.__size,E=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,C,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let v=r[b.id],y=b.uniforms,C=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,A=y.length;E<A;E++){let R=Array.isArray(y[E])?y[E]:[y[E]];for(let M=0,_=R.length;M<_;M++){let T=R[M];if(p(T,E,M,C)===!0){let k=T.__offset,L=Array.isArray(T.value)?T.value:[T.value],F=0;for(let B=0;B<L.length;B++){let N=L[B],V=x(N);typeof N=="number"||typeof N=="boolean"?(T.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,k+F,T.__data)):N.isMatrix3?(T.__data[0]=N.elements[0],T.__data[1]=N.elements[1],T.__data[2]=N.elements[2],T.__data[3]=0,T.__data[4]=N.elements[3],T.__data[5]=N.elements[4],T.__data[6]=N.elements[5],T.__data[7]=0,T.__data[8]=N.elements[6],T.__data[9]=N.elements[7],T.__data[10]=N.elements[8],T.__data[11]=0):(N.toArray(T.__data,F),F+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,v,y,C){let E=b.value,A=v+"_"+y;if(C[A]===void 0)return typeof E=="number"||typeof E=="boolean"?C[A]=E:C[A]=E.clone(),!0;{let R=C[A];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return C[A]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function g(b){let v=b.uniforms,y=0,C=16;for(let A=0,R=v.length;A<R;A++){let M=Array.isArray(v[A])?v[A]:[v[A]];for(let _=0,T=M.length;_<T;_++){let k=M[_],L=Array.isArray(k.value)?k.value:[k.value];for(let F=0,B=L.length;F<B;F++){let N=L[F],V=x(N),O=y%C,Q=O%V.boundary,re=O+Q;y+=Q,re!==0&&C-re<V.storage&&(y+=C-re),k.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=V.storage}}}let E=y%C;return E>0&&(y+=C-E),b.__size=y,b.__cache={},this}function x(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function m(b){let v=b.target;v.removeEventListener("dispose",m);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function h(){for(let b in r)i.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:l,update:c,dispose:h}}var yo=class{constructor(e={}){let{canvas:t=w0(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,h=null,b=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,C=!1;this._outputColorSpace=lt;let E=0,A=0,R=null,M=-1,_=null,T=new mt,k=new mt,L=null,F=new Ge(0),B=0,N=t.width,V=t.height,O=1,Q=null,re=null,W=new mt(0,0,N,V),ge=new mt(0,0,N,V),pe=!1,ee=new io,ne=!1,Me=!1,ue=new tt,we=new tt,Pe=new U,_e=new mt,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function D(){return R===null?O:1}let w=n;function Y(P,j){return t.getContext(P,j)}try{let P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"175"}`),t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),w===null){let j="webgl2";if(w=Y(j,P),w===null)throw Y(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let z,q,$,te,Z,I,S,H,ie,ce,se,Ae,K,de,Ie,he,ye,Ue,Ee,Se,Xe,He,ot,X;function Re(){z=new f_(w),z.init(),He=new WM(w,z),q=new o_(w,z,e,He),$=new GM(w,z),q.reverseDepthBuffer&&f&&$.buffers.depth.setReversed(!0),te=new g_(w),Z=new CM,I=new VM(w,z,$,Z,q,He,te),S=new l_(y),H=new h_(y),ie=new Mv(w),ot=new r_(w,ie),ce=new p_(w,ie,te,ot),se=new v_(w,ce,ie,te),Ee=new x_(w,q,I),he=new a_(Z),Ae=new RM(y,S,H,z,q,ot,he),K=new $M(y,Z),de=new PM,Ie=new FM(z),Ue=new i_(y,S,H,$,se,p,l),ye=new zM(y,se,q),X=new ZM(w,te,q,$),Se=new s_(w,z,te),Xe=new m_(w,z,te),te.programs=Ae.programs,y.capabilities=q,y.extensions=z,y.properties=Z,y.renderLists=de,y.shadowMap=ye,y.state=$,y.info=te}Re();let oe=new Yh(y,w);this.xr=oe,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let P=z.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=z.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(P){P!==void 0&&(O=P,this.setSize(N,V,!1))},this.getSize=function(P){return P.set(N,V)},this.setSize=function(P,j,ae=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=P,V=j,t.width=Math.floor(P*O),t.height=Math.floor(j*O),ae===!0&&(t.style.width=P+"px",t.style.height=j+"px"),this.setViewport(0,0,P,j)},this.getDrawingBufferSize=function(P){return P.set(N*O,V*O).floor()},this.setDrawingBufferSize=function(P,j,ae){N=P,V=j,O=ae,t.width=Math.floor(P*ae),t.height=Math.floor(j*ae),this.setViewport(0,0,P,j)},this.getCurrentViewport=function(P){return P.copy(T)},this.getViewport=function(P){return P.copy(W)},this.setViewport=function(P,j,ae,le){P.isVector4?W.set(P.x,P.y,P.z,P.w):W.set(P,j,ae,le),$.viewport(T.copy(W).multiplyScalar(O).round())},this.getScissor=function(P){return P.copy(ge)},this.setScissor=function(P,j,ae,le){P.isVector4?ge.set(P.x,P.y,P.z,P.w):ge.set(P,j,ae,le),$.scissor(k.copy(ge).multiplyScalar(O).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(P){$.setScissorTest(pe=P)},this.setOpaqueSort=function(P){Q=P},this.setTransparentSort=function(P){re=P},this.getClearColor=function(P){return P.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(P=!0,j=!0,ae=!0){let le=0;if(P){let J=!1;if(R!==null){let Te=R.texture.format;J=Te===jc||Te===Kc||Te===Zc}if(J){let Te=R.texture.type,Ne=Te===Mi||Te===Tr||Te===uo||Te===ho||Te===qc||Te===Yc,Fe=Ue.getClearColor(),Be=Ue.getClearAlpha(),et=Fe.r,Je=Fe.g,qe=Fe.b;Ne?(g[0]=et,g[1]=Je,g[2]=qe,g[3]=Be,w.clearBufferuiv(w.COLOR,0,g)):(x[0]=et,x[1]=Je,x[2]=qe,x[3]=Be,w.clearBufferiv(w.COLOR,0,x))}else le|=w.COLOR_BUFFER_BIT}j&&(le|=w.DEPTH_BUFFER_BIT),ae&&(le|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),w.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),Ue.dispose(),de.dispose(),Ie.dispose(),Z.dispose(),S.dispose(),H.dispose(),se.dispose(),ot.dispose(),X.dispose(),Ae.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",ar),oe.removeEventListener("sessionend",Ri),G.stop()};function me(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ke(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let P=te.autoReset,j=ye.enabled,ae=ye.autoUpdate,le=ye.needsUpdate,J=ye.type;Re(),te.autoReset=P,ye.enabled=j,ye.autoUpdate=ae,ye.needsUpdate=le,ye.type=J}function Ce(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Ze(P){let j=P.target;j.removeEventListener("dispose",Ze),_t(j)}function _t(P){Ct(P),Z.remove(P)}function Ct(P){let j=Z.get(P).programs;j!==void 0&&(j.forEach(function(ae){Ae.releaseProgram(ae)}),P.isShaderMaterial&&Ae.releaseShaderCache(P))}this.renderBufferDirect=function(P,j,ae,le,J,Te){j===null&&(j=fe);let Ne=J.isMesh&&J.matrixWorld.determinant()<0,Fe=lr(P,j,ae,le,J);$.setMaterial(le,Ne);let Be=ae.index,et=1;if(le.wireframe===!0){if(Be=ce.getWireframeAttribute(ae),Be===void 0)return;et=2}let Je=ae.drawRange,qe=ae.attributes.position,ft=Je.start*et,xt=(Je.start+Je.count)*et;Te!==null&&(ft=Math.max(ft,Te.start*et),xt=Math.min(xt,(Te.start+Te.count)*et)),Be!==null?(ft=Math.max(ft,0),xt=Math.min(xt,Be.count)):qe!=null&&(ft=Math.max(ft,0),xt=Math.min(xt,qe.count));let Nt=xt-ft;if(Nt<0||Nt===1/0)return;ot.setup(J,le,Fe,ae,Be);let It,pt=Se;if(Be!==null&&(It=ie.get(Be),pt=Xe,pt.setIndex(It)),J.isMesh)le.wireframe===!0?($.setLineWidth(le.wireframeLinewidth*D()),pt.setMode(w.LINES)):pt.setMode(w.TRIANGLES);else if(J.isLine){let Ye=le.linewidth;Ye===void 0&&(Ye=1),$.setLineWidth(Ye*D()),J.isLineSegments?pt.setMode(w.LINES):J.isLineLoop?pt.setMode(w.LINE_LOOP):pt.setMode(w.LINE_STRIP)}else J.isPoints?pt.setMode(w.POINTS):J.isSprite&&pt.setMode(w.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)Ka("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),pt.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(z.get("WEBGL_multi_draw"))pt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Ye=J._multiDrawStarts,Jt=J._multiDrawCounts,vt=J._multiDrawCount,Zn=Be?ie.get(Be).bytesPerElement:1,Ps=Z.get(le).currentProgram.getUniforms();for(let An=0;An<vt;An++)Ps.setValue(w,"_gl_DrawID",An),pt.render(Ye[An]/Zn,Jt[An])}else if(J.isInstancedMesh)pt.renderInstances(ft,Nt,J.count);else if(ae.isInstancedBufferGeometry){let Ye=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Jt=Math.min(ae.instanceCount,Ye);pt.renderInstances(ft,Nt,Jt)}else pt.render(ft,Nt)};function st(P,j,ae){P.transparent===!0&&P.side===Rt&&P.forceSinglePass===!1?(P.side=Kt,P.needsUpdate=!0,ht(P,j,ae),P.side=ni,P.needsUpdate=!0,ht(P,j,ae),P.side=Rt):ht(P,j,ae)}this.compile=function(P,j,ae=null){ae===null&&(ae=P),h=Ie.get(ae),h.init(j),v.push(h),ae.traverseVisible(function(J){J.isLight&&J.layers.test(j.layers)&&(h.pushLight(J),J.castShadow&&h.pushShadow(J))}),P!==ae&&P.traverseVisible(function(J){J.isLight&&J.layers.test(j.layers)&&(h.pushLight(J),J.castShadow&&h.pushShadow(J))}),h.setupLights();let le=new Set;return P.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Te=J.material;if(Te)if(Array.isArray(Te))for(let Ne=0;Ne<Te.length;Ne++){let Fe=Te[Ne];st(Fe,ae,J),le.add(Fe)}else st(Te,ae,J),le.add(Te)}),h=v.pop(),le},this.compileAsync=function(P,j,ae=null){let le=this.compile(P,j,ae);return new Promise(J=>{function Te(){if(le.forEach(function(Ne){Z.get(Ne).currentProgram.isReady()&&le.delete(Ne)}),le.size===0){J(P);return}setTimeout(Te,10)}z.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let jt=null;function cn(P){jt&&jt(P)}function ar(){G.stop()}function Ri(){G.start()}let G=new sg;G.setAnimationLoop(cn),typeof self<"u"&&G.setContext(self),this.setAnimationLoop=function(P){jt=P,oe.setAnimationLoop(P),P===null?G.stop():G.start()},oe.addEventListener("sessionstart",ar),oe.addEventListener("sessionend",Ri),this.render=function(P,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(j),j=oe.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,j,R),h=Ie.get(P,v.length),h.init(j),v.push(h),we.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),ee.setFromProjectionMatrix(we),Me=this.localClippingEnabled,ne=he.init(this.clippingPlanes,Me),m=de.get(P,b.length),m.init(),b.push(m),oe.enabled===!0&&oe.isPresenting===!0){let Te=y.xr.getDepthSensingMesh();Te!==null&&xe(Te,j,-1/0,y.sortObjects)}xe(P,j,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(Q,re),ve=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,ve&&Ue.addToRenderList(m,P),this.info.render.frame++,ne===!0&&he.beginShadows();let ae=h.state.shadowsArray;ye.render(ae,P,j),ne===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let le=m.opaque,J=m.transmissive;if(h.setupLights(),j.isArrayCamera){let Te=j.cameras;if(J.length>0)for(let Ne=0,Fe=Te.length;Ne<Fe;Ne++){let Be=Te[Ne];Oe(le,J,P,Be)}ve&&Ue.render(P);for(let Ne=0,Fe=Te.length;Ne<Fe;Ne++){let Be=Te[Ne];Le(m,P,Be,Be.viewport)}}else J.length>0&&Oe(le,J,P,j),ve&&Ue.render(P),Le(m,P,j);R!==null&&A===0&&(I.updateMultisampleRenderTarget(R),I.updateRenderTargetMipmap(R)),P.isScene===!0&&P.onAfterRender(y,P,j),ot.resetDefaultState(),M=-1,_=null,v.pop(),v.length>0?(h=v[v.length-1],ne===!0&&he.setGlobalState(y.clippingPlanes,h.state.camera)):h=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function xe(P,j,ae,le){if(P.visible===!1)return;if(P.layers.test(j.layers)){if(P.isGroup)ae=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(j);else if(P.isLight)h.pushLight(P),P.castShadow&&h.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||ee.intersectsSprite(P)){le&&_e.setFromMatrixPosition(P.matrixWorld).applyMatrix4(we);let Ne=se.update(P),Fe=P.material;Fe.visible&&m.push(P,Ne,Fe,ae,_e.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||ee.intersectsObject(P))){let Ne=se.update(P),Fe=P.material;if(le&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),_e.copy(P.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),_e.copy(Ne.boundingSphere.center)),_e.applyMatrix4(P.matrixWorld).applyMatrix4(we)),Array.isArray(Fe)){let Be=Ne.groups;for(let et=0,Je=Be.length;et<Je;et++){let qe=Be[et],ft=Fe[qe.materialIndex];ft&&ft.visible&&m.push(P,Ne,ft,ae,_e.z,qe)}}else Fe.visible&&m.push(P,Ne,Fe,ae,_e.z,null)}}let Te=P.children;for(let Ne=0,Fe=Te.length;Ne<Fe;Ne++)xe(Te[Ne],j,ae,le)}function Le(P,j,ae,le){let J=P.opaque,Te=P.transmissive,Ne=P.transparent;h.setupLightsView(ae),ne===!0&&he.setGlobalState(y.clippingPlanes,ae),le&&$.viewport(T.copy(le)),J.length>0&&$e(J,j,ae),Te.length>0&&$e(Te,j,ae),Ne.length>0&&$e(Ne,j,ae),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function Oe(P,j,ae,le){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[le.id]===void 0&&(h.state.transmissionRenderTarget[le.id]=new yn(1,1,{generateMipmaps:!0,type:z.has("EXT_color_buffer_half_float")||z.has("EXT_color_buffer_float")?er:Mi,minFilter:si,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));let Te=h.state.transmissionRenderTarget[le.id],Ne=le.viewport||T;Te.setSize(Ne.z*y.transmissionResolutionScale,Ne.w*y.transmissionResolutionScale);let Fe=y.getRenderTarget();y.setRenderTarget(Te),y.getClearColor(F),B=y.getClearAlpha(),B<1&&y.setClearColor(16777215,.5),y.clear(),ve&&Ue.render(ae);let Be=y.toneMapping;y.toneMapping=Qi;let et=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),h.setupLightsView(le),ne===!0&&he.setGlobalState(y.clippingPlanes,le),$e(P,ae,le),I.updateMultisampleRenderTarget(Te),I.updateRenderTargetMipmap(Te),z.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let qe=0,ft=j.length;qe<ft;qe++){let xt=j[qe],Nt=xt.object,It=xt.geometry,pt=xt.material,Ye=xt.group;if(pt.side===Rt&&Nt.layers.test(le.layers)){let Jt=pt.side;pt.side=Kt,pt.needsUpdate=!0,ze(Nt,ae,le,It,pt,Ye),pt.side=Jt,pt.needsUpdate=!0,Je=!0}}Je===!0&&(I.updateMultisampleRenderTarget(Te),I.updateRenderTargetMipmap(Te))}y.setRenderTarget(Fe),y.setClearColor(F,B),et!==void 0&&(le.viewport=et),y.toneMapping=Be}function $e(P,j,ae){let le=j.isScene===!0?j.overrideMaterial:null;for(let J=0,Te=P.length;J<Te;J++){let Ne=P[J],Fe=Ne.object,Be=Ne.geometry,et=Ne.group,Je=Ne.material;Je.allowOverride===!0&&le!==null&&(Je=le),Fe.layers.test(ae.layers)&&ze(Fe,j,ae,Be,Je,et)}}function ze(P,j,ae,le,J,Te){P.onBeforeRender(y,j,ae,le,J,Te),P.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),J.onBeforeRender(y,j,ae,le,P,Te),J.transparent===!0&&J.side===Rt&&J.forceSinglePass===!1?(J.side=Kt,J.needsUpdate=!0,y.renderBufferDirect(ae,j,le,J,P,Te),J.side=ni,J.needsUpdate=!0,y.renderBufferDirect(ae,j,le,J,P,Te),J.side=Rt):y.renderBufferDirect(ae,j,le,J,P,Te),P.onAfterRender(y,j,ae,le,J,Te)}function ht(P,j,ae){j.isScene!==!0&&(j=fe);let le=Z.get(P),J=h.state.lights,Te=h.state.shadowsArray,Ne=J.state.version,Fe=Ae.getParameters(P,J.state,Te,j,ae),Be=Ae.getProgramCacheKey(Fe),et=le.programs;le.environment=P.isMeshStandardMaterial?j.environment:null,le.fog=j.fog,le.envMap=(P.isMeshStandardMaterial?H:S).get(P.envMap||le.environment),le.envMapRotation=le.environment!==null&&P.envMap===null?j.environmentRotation:P.envMapRotation,et===void 0&&(P.addEventListener("dispose",Ze),et=new Map,le.programs=et);let Je=et.get(Be);if(Je!==void 0){if(le.currentProgram===Je&&le.lightsStateVersion===Ne)return Nn(P,Fe),Je}else Fe.uniforms=Ae.getUniforms(P),P.onBeforeCompile(Fe,y),Je=Ae.acquireProgram(Fe,Be),et.set(Be,Je),le.uniforms=Fe.uniforms;let qe=le.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(qe.clippingPlanes=he.uniform),Nn(P,Fe),le.needsLights=vl(P),le.lightsStateVersion=Ne,le.needsLights&&(qe.ambientLightColor.value=J.state.ambient,qe.lightProbe.value=J.state.probe,qe.directionalLights.value=J.state.directional,qe.directionalLightShadows.value=J.state.directionalShadow,qe.spotLights.value=J.state.spot,qe.spotLightShadows.value=J.state.spotShadow,qe.rectAreaLights.value=J.state.rectArea,qe.ltc_1.value=J.state.rectAreaLTC1,qe.ltc_2.value=J.state.rectAreaLTC2,qe.pointLights.value=J.state.point,qe.pointLightShadows.value=J.state.pointShadow,qe.hemisphereLights.value=J.state.hemi,qe.directionalShadowMap.value=J.state.directionalShadowMap,qe.directionalShadowMatrix.value=J.state.directionalShadowMatrix,qe.spotShadowMap.value=J.state.spotShadowMap,qe.spotLightMatrix.value=J.state.spotLightMatrix,qe.spotLightMap.value=J.state.spotLightMap,qe.pointShadowMap.value=J.state.pointShadowMap,qe.pointShadowMatrix.value=J.state.pointShadowMatrix),le.currentProgram=Je,le.uniformsList=null,Je}function Dn(P){if(P.uniformsList===null){let j=P.currentProgram.getUniforms();P.uniformsList=xo.seqWithValue(j.seq,P.uniforms)}return P.uniformsList}function Nn(P,j){let ae=Z.get(P);ae.outputColorSpace=j.outputColorSpace,ae.batching=j.batching,ae.batchingColor=j.batchingColor,ae.instancing=j.instancing,ae.instancingColor=j.instancingColor,ae.instancingMorph=j.instancingMorph,ae.skinning=j.skinning,ae.morphTargets=j.morphTargets,ae.morphNormals=j.morphNormals,ae.morphColors=j.morphColors,ae.morphTargetsCount=j.morphTargetsCount,ae.numClippingPlanes=j.numClippingPlanes,ae.numIntersection=j.numClipIntersection,ae.vertexAlphas=j.vertexAlphas,ae.vertexTangents=j.vertexTangents,ae.toneMapping=j.toneMapping}function lr(P,j,ae,le,J){j.isScene!==!0&&(j=fe),I.resetTextureUnits();let Te=j.fog,Ne=le.isMeshStandardMaterial?j.environment:null,Fe=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:en,Be=(le.isMeshStandardMaterial?H:S).get(le.envMap||Ne),et=le.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,Je=!!ae.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),qe=!!ae.morphAttributes.position,ft=!!ae.morphAttributes.normal,xt=!!ae.morphAttributes.color,Nt=Qi;le.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Nt=y.toneMapping);let It=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,pt=It!==void 0?It.length:0,Ye=Z.get(le),Jt=h.state.lights;if(ne===!0&&(Me===!0||P!==_)){let un=P===_&&le.id===M;he.setState(le,P,un)}let vt=!1;le.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Jt.state.version||Ye.outputColorSpace!==Fe||J.isBatchedMesh&&Ye.batching===!1||!J.isBatchedMesh&&Ye.batching===!0||J.isBatchedMesh&&Ye.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Ye.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Ye.instancing===!1||!J.isInstancedMesh&&Ye.instancing===!0||J.isSkinnedMesh&&Ye.skinning===!1||!J.isSkinnedMesh&&Ye.skinning===!0||J.isInstancedMesh&&Ye.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ye.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ye.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ye.instancingMorph===!1&&J.morphTexture!==null||Ye.envMap!==Be||le.fog===!0&&Ye.fog!==Te||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==he.numPlanes||Ye.numIntersection!==he.numIntersection)||Ye.vertexAlphas!==et||Ye.vertexTangents!==Je||Ye.morphTargets!==qe||Ye.morphNormals!==ft||Ye.morphColors!==xt||Ye.toneMapping!==Nt||Ye.morphTargetsCount!==pt)&&(vt=!0):(vt=!0,Ye.__version=le.version);let Zn=Ye.currentProgram;vt===!0&&(Zn=ht(le,j,J));let Ps=!1,An=!1,Do=!1,Tt=Zn.getUniforms(),Un=Ye.uniforms;if($.useProgram(Zn.program)&&(Ps=!0,An=!0,Do=!0),le.id!==M&&(M=le.id,An=!0),Ps||_!==P){$.buffers.depth.getReversed()?(ue.copy(P.projectionMatrix),T0(ue),A0(ue),Tt.setValue(w,"projectionMatrix",ue)):Tt.setValue(w,"projectionMatrix",P.projectionMatrix),Tt.setValue(w,"viewMatrix",P.matrixWorldInverse);let xn=Tt.map.cameraPosition;xn!==void 0&&xn.setValue(w,Pe.setFromMatrixPosition(P.matrixWorld)),q.logarithmicDepthBuffer&&Tt.setValue(w,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&Tt.setValue(w,"isOrthographic",P.isOrthographicCamera===!0),_!==P&&(_=P,An=!0,Do=!0)}if(J.isSkinnedMesh){Tt.setOptional(w,J,"bindMatrix"),Tt.setOptional(w,J,"bindMatrixInverse");let un=J.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Tt.setValue(w,"boneTexture",un.boneTexture,I))}J.isBatchedMesh&&(Tt.setOptional(w,J,"batchingTexture"),Tt.setValue(w,"batchingTexture",J._matricesTexture,I),Tt.setOptional(w,J,"batchingIdTexture"),Tt.setValue(w,"batchingIdTexture",J._indirectTexture,I),Tt.setOptional(w,J,"batchingColorTexture"),J._colorsTexture!==null&&Tt.setValue(w,"batchingColorTexture",J._colorsTexture,I));let Fn=ae.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&Ee.update(J,ae,Zn),(An||Ye.receiveShadow!==J.receiveShadow)&&(Ye.receiveShadow=J.receiveShadow,Tt.setValue(w,"receiveShadow",J.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(Un.envMap.value=Be,Un.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),le.isMeshStandardMaterial&&le.envMap===null&&j.environment!==null&&(Un.envMapIntensity.value=j.environmentIntensity),An&&(Tt.setValue(w,"toneMappingExposure",y.toneMappingExposure),Ye.needsLights&&$n(Un,Do),Te&&le.fog===!0&&K.refreshFogUniforms(Un,Te),K.refreshMaterialUniforms(Un,le,O,V,h.state.transmissionRenderTarget[P.id]),xo.upload(w,Dn(Ye),Un,I)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(xo.upload(w,Dn(Ye),Un,I),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&Tt.setValue(w,"center",J.center),Tt.setValue(w,"modelViewMatrix",J.modelViewMatrix),Tt.setValue(w,"normalMatrix",J.normalMatrix),Tt.setValue(w,"modelMatrix",J.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){let un=le.uniformsGroups;for(let xn=0,ad=un.length;xn<ad;xn++){let Dr=un[xn];X.update(Dr,Zn),X.bind(Dr,Zn)}}return Zn}function $n(P,j){P.ambientLightColor.needsUpdate=j,P.lightProbe.needsUpdate=j,P.directionalLights.needsUpdate=j,P.directionalLightShadows.needsUpdate=j,P.pointLights.needsUpdate=j,P.pointLightShadows.needsUpdate=j,P.spotLights.needsUpdate=j,P.spotLightShadows.needsUpdate=j,P.rectAreaLights.needsUpdate=j,P.hemisphereLights.needsUpdate=j}function vl(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(P,j,ae){let le=Z.get(P);le.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),Z.get(P.texture).__webglTexture=j,Z.get(P.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:ae,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,j){let ae=Z.get(P);ae.__webglFramebuffer=j,ae.__useDefaultFramebuffer=j===void 0};let yl=w.createFramebuffer();this.setRenderTarget=function(P,j=0,ae=0){R=P,E=j,A=ae;let le=!0,J=null,Te=!1,Ne=!1;if(P){let Be=Z.get(P);if(Be.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(w.FRAMEBUFFER,null),le=!1;else if(Be.__webglFramebuffer===void 0)I.setupRenderTarget(P);else if(Be.__hasExternalTextures)I.rebindTextures(P,Z.get(P.texture).__webglTexture,Z.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let qe=P.depthTexture;if(Be.__boundDepthTexture!==qe){if(qe!==null&&Z.has(qe)&&(P.width!==qe.image.width||P.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(P)}}let et=P.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Ne=!0);let Je=Z.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Je[j])?J=Je[j][ae]:J=Je[j],Te=!0):P.samples>0&&I.useMultisampledRTT(P)===!1?J=Z.get(P).__webglMultisampledFramebuffer:Array.isArray(Je)?J=Je[ae]:J=Je,T.copy(P.viewport),k.copy(P.scissor),L=P.scissorTest}else T.copy(W).multiplyScalar(O).floor(),k.copy(ge).multiplyScalar(O).floor(),L=pe;if(ae!==0&&(J=yl),$.bindFramebuffer(w.FRAMEBUFFER,J)&&le&&$.drawBuffers(P,J),$.viewport(T),$.scissor(k),$.setScissorTest(L),Te){let Be=Z.get(P.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+j,Be.__webglTexture,ae)}else if(Ne){let Be=Z.get(P.texture),et=j;w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,Be.__webglTexture,ae,et)}else if(P!==null&&ae!==0){let Be=Z.get(P.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Be.__webglTexture,ae)}M=-1},this.readRenderTargetPixels=function(P,j,ae,le,J,Te,Ne){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Z.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ne!==void 0&&(Fe=Fe[Ne]),Fe){$.bindFramebuffer(w.FRAMEBUFFER,Fe);try{let Be=P.texture,et=Be.format,Je=Be.type;if(!q.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!q.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=P.width-le&&ae>=0&&ae<=P.height-J&&w.readPixels(j,ae,le,J,He.convert(et),He.convert(Je),Te)}finally{let Be=R!==null?Z.get(R).__webglFramebuffer:null;$.bindFramebuffer(w.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(P,j,ae,le,J,Te,Ne){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Z.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ne!==void 0&&(Fe=Fe[Ne]),Fe)if(j>=0&&j<=P.width-le&&ae>=0&&ae<=P.height-J){$.bindFramebuffer(w.FRAMEBUFFER,Fe);let Be=P.texture,et=Be.format,Je=Be.type;if(!q.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!q.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=w.createBuffer();w.bindBuffer(w.PIXEL_PACK_BUFFER,qe),w.bufferData(w.PIXEL_PACK_BUFFER,Te.byteLength,w.STREAM_READ),w.readPixels(j,ae,le,J,He.convert(et),He.convert(Je),0);let ft=R!==null?Z.get(R).__webglFramebuffer:null;$.bindFramebuffer(w.FRAMEBUFFER,ft);let xt=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await S0(w,xt,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,qe),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,Te),w.deleteBuffer(qe),w.deleteSync(xt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,j=null,ae=0){let le=Math.pow(2,-ae),J=Math.floor(P.image.width*le),Te=Math.floor(P.image.height*le),Ne=j!==null?j.x:0,Fe=j!==null?j.y:0;I.setTexture2D(P,0),w.copyTexSubImage2D(w.TEXTURE_2D,ae,0,0,Ne,Fe,J,Te),$.unbindTexture()};let Ci=w.createFramebuffer(),kr=w.createFramebuffer();this.copyTextureToTexture=function(P,j,ae=null,le=null,J=0,Te=null){Te===null&&(J!==0?(Ka("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Te=J,J=0):Te=0);let Ne,Fe,Be,et,Je,qe,ft,xt,Nt,It=P.isCompressedTexture?P.mipmaps[Te]:P.image;if(ae!==null)Ne=ae.max.x-ae.min.x,Fe=ae.max.y-ae.min.y,Be=ae.isBox3?ae.max.z-ae.min.z:1,et=ae.min.x,Je=ae.min.y,qe=ae.isBox3?ae.min.z:0;else{let Fn=Math.pow(2,-J);Ne=Math.floor(It.width*Fn),Fe=Math.floor(It.height*Fn),P.isDataArrayTexture?Be=It.depth:P.isData3DTexture?Be=Math.floor(It.depth*Fn):Be=1,et=0,Je=0,qe=0}le!==null?(ft=le.x,xt=le.y,Nt=le.z):(ft=0,xt=0,Nt=0);let pt=He.convert(j.format),Ye=He.convert(j.type),Jt;j.isData3DTexture?(I.setTexture3D(j,0),Jt=w.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(I.setTexture2DArray(j,0),Jt=w.TEXTURE_2D_ARRAY):(I.setTexture2D(j,0),Jt=w.TEXTURE_2D),w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,j.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,j.unpackAlignment);let vt=w.getParameter(w.UNPACK_ROW_LENGTH),Zn=w.getParameter(w.UNPACK_IMAGE_HEIGHT),Ps=w.getParameter(w.UNPACK_SKIP_PIXELS),An=w.getParameter(w.UNPACK_SKIP_ROWS),Do=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,It.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,It.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,et),w.pixelStorei(w.UNPACK_SKIP_ROWS,Je),w.pixelStorei(w.UNPACK_SKIP_IMAGES,qe);let Tt=P.isDataArrayTexture||P.isData3DTexture,Un=j.isDataArrayTexture||j.isData3DTexture;if(P.isDepthTexture){let Fn=Z.get(P),un=Z.get(j),xn=Z.get(Fn.__renderTarget),ad=Z.get(un.__renderTarget);$.bindFramebuffer(w.READ_FRAMEBUFFER,xn.__webglFramebuffer),$.bindFramebuffer(w.DRAW_FRAMEBUFFER,ad.__webglFramebuffer);for(let Dr=0;Dr<Be;Dr++)Tt&&(w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Z.get(P).__webglTexture,J,qe+Dr),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Z.get(j).__webglTexture,Te,Nt+Dr)),w.blitFramebuffer(et,Je,Ne,Fe,ft,xt,Ne,Fe,w.DEPTH_BUFFER_BIT,w.NEAREST);$.bindFramebuffer(w.READ_FRAMEBUFFER,null),$.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(J!==0||P.isRenderTargetTexture||Z.has(P)){let Fn=Z.get(P),un=Z.get(j);$.bindFramebuffer(w.READ_FRAMEBUFFER,Ci),$.bindFramebuffer(w.DRAW_FRAMEBUFFER,kr);for(let xn=0;xn<Be;xn++)Tt?w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,Fn.__webglTexture,J,qe+xn):w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,Fn.__webglTexture,J),Un?w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,un.__webglTexture,Te,Nt+xn):w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,un.__webglTexture,Te),J!==0?w.blitFramebuffer(et,Je,Ne,Fe,ft,xt,Ne,Fe,w.COLOR_BUFFER_BIT,w.NEAREST):Un?w.copyTexSubImage3D(Jt,Te,ft,xt,Nt+xn,et,Je,Ne,Fe):w.copyTexSubImage2D(Jt,Te,ft,xt,et,Je,Ne,Fe);$.bindFramebuffer(w.READ_FRAMEBUFFER,null),$.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else Un?P.isDataTexture||P.isData3DTexture?w.texSubImage3D(Jt,Te,ft,xt,Nt,Ne,Fe,Be,pt,Ye,It.data):j.isCompressedArrayTexture?w.compressedTexSubImage3D(Jt,Te,ft,xt,Nt,Ne,Fe,Be,pt,It.data):w.texSubImage3D(Jt,Te,ft,xt,Nt,Ne,Fe,Be,pt,Ye,It):P.isDataTexture?w.texSubImage2D(w.TEXTURE_2D,Te,ft,xt,Ne,Fe,pt,Ye,It.data):P.isCompressedTexture?w.compressedTexSubImage2D(w.TEXTURE_2D,Te,ft,xt,It.width,It.height,pt,It.data):w.texSubImage2D(w.TEXTURE_2D,Te,ft,xt,Ne,Fe,pt,Ye,It);w.pixelStorei(w.UNPACK_ROW_LENGTH,vt),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Zn),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Ps),w.pixelStorei(w.UNPACK_SKIP_ROWS,An),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Do),Te===0&&j.generateMipmaps&&w.generateMipmap(Jt),$.unbindTexture()},this.copyTextureToTexture3D=function(P,j,ae=null,le=null,J=0){return Ka('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,j,ae,le,J)},this.initRenderTarget=function(P){Z.get(P).__webglFramebuffer===void 0&&I.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?I.setTextureCube(P,0):P.isData3DTexture?I.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?I.setTexture2DArray(P,0):I.setTexture2D(P,0),$.unbindTexture()},this.resetState=function(){E=0,A=0,R=null,$.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var KM=new Ln(-1,1,1,-1,0,1),Zh=class extends at{constructor(){super(),this.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ve([0,2,0,0,2,0],2))}},jM=new Zh,Cu=class{constructor(e){this._mesh=new Qe(jM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,KM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Kh="makers-workshop-graphics";function Iu(){try{return localStorage.getItem(Kh)||"auto"}catch{return"auto"}}function ug(i){let e=new Uint16Array(131072);for(let s=0;s<256*128;s++){let o=s%256/256,a=Math.floor(s/256)/128,l=Math.abs(o-.75)<.126&&a>.42&&a<.68,c=Math.abs(o-.5)<.056&&a>.46&&a<.64,u=l?2.6:c?4.2:.065,d=8*Math.exp(-350*(o-.25)**2-180*(a-.46)**2),f=a<.42?.22:.095,p=[u*.81+d+f,u+d*.24+f*.59,u*1.22+d*.04+f*.33,1];for(let g=0;g<4;g++)e[4*s+g]=ha.toHalfFloat(p[g])}let t=new as(e,256,128,mn,er);t.mapping=lo,t.needsUpdate=!0;let n=new vo(i),r=n.fromEquirectangular(t);return n.dispose(),t.dispose(),r.texture}function dg(i,e){let t=new yn(1,1,{type:er,depthTexture:new cs(1,1)}),n=new be,r=new Cu(new Gt({depthTest:!1,depthWrite:!1,uniforms:{frame:{value:t.texture},depthMap:{value:t.depthTexture},pixel:{value:n},clip:{value:new be(e.near,e.far)}},vertexShader:`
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
      }`}));return s=>{let{width:o,height:a}=i.domElement;t.setSize(o,a),n.set(1/o,1/a),i.setRenderTarget(t),i.render(s,e),i.setRenderTarget(null),r.render(i)}}var Mo=[[[10,22],[38,32],[50,49],[62,32],[90,22],[64,55],[50,81],[36,55],[10,22]],[[50,9],[60,40],[88,50],[60,60],[50,91],[40,60],[12,50],[40,40],[50,9]],[[19,77],[19,41],[35,55],[50,17],[65,55],[81,41],[81,77],[19,77]],[[12,70],[34,31],[45,50],[58,19],[88,70],[12,70]]],ku={value:0},ws=["Swallow","North Star","Crown","Peaks","Oak","Lightning","Crescent","Fox","Hourglass","Sun","Sail","Kite","Heart","Fir","Rune","Lotus"];Mo.push(...["50,90 50,61 20,45 12,23 40,34 50,9 60,34 88,23 80,45 50,61 50,90","61,9 17,56 44,56 34,91 83,39 55,39 61,9","68,11 39,14 18,34 16,62 35,84 60,88 82,72 56,73 38,53 44,29 68,11","10,14 43,33 57,33 90,14 79,61 50,89 21,61 10,14","19,15 81,15 19,85 81,85 19,15","50,8 62,27 84,25 74,47 91,65 64,67 50,91 36,67 9,65 26,47 16,25 38,27 50,8","47,11 47,63 13,65 26,83 73,83 88,65 60,63 47,11","50,8 84,39 50,90 16,39 50,8 50,90","50,87 11,45 18,21 37,17 50,32 63,17 82,21 89,45 50,87","50,9 23,45 36,45 13,76 44,76 50,92 56,76 87,76 64,45 77,45 50,9","23,86 23,16 79,50 23,86 79,16 79,86","50,83 18,66 10,32 36,48 50,12 64,48 90,32 82,66 50,83"].map(i=>i.split(" ").map(e=>e.split(",").map(Number))));function JM(){let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=e.createImageData(1024,1024),n=77;function r(){return n=n*16807%2147483647,n/2147483647}for(let o=0;o<t.data.length;o+=4){let a=80+r()*96;t.data.set([a,a,a,255],o)}e.putImageData(t,0,0);for(let o=0;o<22e3;o++){let a=r()*1024,l=r()*1024;e.strokeStyle=r()>.5?"#0005":"#fff6",e.lineWidth=.3+r()*.9,e.beginPath(),e.moveTo(a,l),e.lineTo(a+r()**4*160,l+(r()-.5)*(o<2e4?3:68)),e.stroke()}let s=new In(i);return s.wrapS=s.wrapT=zt,s.anisotropy=4,s}var vg={value:JM()},yg={value:0};function nr(i,e=0){return new Gt({side:Rt,uniforms:{age:yg,tint:{value:new Ge(i)},sun:ku,mode:{value:e},wear:vg},vertexShader:`varying vec3 n,p;void main(){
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
}`})}var Gn=nr(12237238),_o=nr(16052713),QM=nr(4407364),Du=nr(2631207,1),Vn=nr(12699598),Er=nr(16119284),e2=nr(5657684),At=new gt;function Rr(i,e,t=0,n=0,r=0){let s=new Qe(i,e);return s.position.set(t,n,r),At.add(s),s}function t2(i,e,t){Rr(new Na(new wr(i.map(n=>new U(...n))),i.length*5,e,7,!1),t)}function bg(i,e,t,n,r,s){Rr(new rn(n,r,9,52),s,i,e,t)}function n2(i,e,t,n,r,s,o){Rr(new Mn(1,32,16),o,i,e,t).scale.set(n,r,s)}var jh=[[-2.39,1],[-1.55,.97],[3.58,.62],[4.34,.43],[5,0]],hg=[[-.32,0],[-.254,.056],[-.084,.091],[-.062,.068],[.062,.068],[.084,.091],[.254,.056],[.32,0]];function Jh(i){let e=new at,t=[];for(let n=2;n<i.length;n+=2)t.push(n-2,n,n-1,n-1,n,n+1);return e.setAttribute("position",new Ve(i.flat(),3)),e.setIndex(t),e.computeVertexNormals(),e}var ef=[];for(let i of[-1,1])for(let e=0;e<7;e++)ef.push(Rr(new at,[Er,Vn,Er,e2,Er,Vn,Er][e]));var fg=0;function _g(i,e=!1){let t=e?-i:i;if(t===fg)return;let n=[1,.72,1.16,1.32,.93,1,.87,1.13,1.25,1.07][i-1],r=[0,0,0,0,-.23,.5,1.19,-.54,.89,1.57][i-1],s=[0,-.08,.25,-.4,.73,.06,.4,.02,-.18,.6][i-1],o=r?Array.from({length:97},(a,l)=>{let c=l/96;return[-2.39+7.39*c,1-.34*c-.18*c*c-.48*c**10]}):e?[jh[0],[-2.02,1-.03*.37/.84],...jh.slice(1)]:jh;ef.forEach((a,l)=>{let c=l%7,u=l<7?-1:1,d=[],f=[];for(let[p,g]of o){let x=(p+2.39)/7.39,m=r*(i===8?x*x*(4*x-3):x*x),h=g*(n+s*x*x),b=e?Hn.lerp(Math.min(.48,h),h,Hn.smoothstep(p,-2.39,-2.02)):h;for(let[v,y]of[hg[c],hg[c+1]])d.push([p,m+v*b,y*u*g]),f.push((.32-Math.abs(v))*b,0)}if(a.geometry.dispose(),r)a.geometry=Jh(d);else{let p=Jh(d);p.setAttribute("uv",new Ve(f,2)),a.geometry=p.toNonIndexed(),a.geometry.computeVertexNormals(),p.dispose()}r&&a.geometry.setAttribute("uv",new Ve(f,2))}),fg=t}Er.vertexShader=`varying float margin;
`+Er.vertexShader.replace("n=normalMatrix","margin=uv.x;n=normalMatrix");Er.fragmentShader=`varying float margin;
`+Er.fragmentShader.replace("vec3 N=",`
 float notch=max(0.,1.-abs(fract(p.x*1.51+sign(p.y)*.29)-.5)*13.);
 if(age>0. && margin<age*notch*(.038+.017*sin(12.*p.x)+.008*sin(p.x*620.)))discard;
 vec3 N=`);_g(1);var pg=At.children.length;function tf(i,e,t=0,n=0,r=!1){let s=new qi(i.map(([a,l])=>new be(l,a)),80),o=Rr(s,e,t,0,n);r?o.rotation.x=Math.PI/2:o.rotation.z=-Math.PI/2}tf([[-4.55,0],[-4.52,.17],[-4.27,.157],[-3.5,.177],[-2.55,.195]],Du);var Mg=[];for(let i=0;i<=880;i++){let e=i/880,t=-4.4+e*1.87,n=e*Math.PI*28;for(let r=0;r<=10;r++){let s=r/10,o=.156+.038*e+.015*Math.sin(s*Math.PI)+.003*Math.sin(n*3.7);Mg.push(t+s*.135,o*Math.cos(n),o*Math.sin(n))}}function wg(i,e,t){let n=new at,r=[];for(let s=e;s<i.length/3;s++)s%e&&r.push(s-e-1,s-1,s,s-e-1,s,s-e);n.setAttribute("position",new Ve(i,3)),n.setIndex(r),n.computeVertexNormals(),Rr(n,t)}wg(Mg,11,Du);for(let i of[-4.395,-2.536])tf([[-.12,0],[-.12,.213],[-.09,.23],[-.074,.228],[-.068,.211],[.064,.205],[.079,.22],[.09,.22],[.105,.196],[.105,0]],Gn,i);var Qa=At.children.length,Sg=i=>-2.37+.205*i*i,Tg=i=>.096+.134*Math.exp(-i*i*3.1)+.038*Math.pow(i/1.58,12),Ag=[];for(let i=-90;i<=90;i++){let e=i*1.58/90,t=Tg(e),n=Math.min(1,(90-Math.abs(i))*.46);for(let r=0;r<=48;r++){let s=r*Math.PI/24,o=a=>Math.sign(a)*Math.pow(Math.abs(a),.52);Ag.push(Sg(e)+t*o(Math.cos(s))*n,e,(t*.62+.048)*o(Math.sin(s))*n)}}wg(Ag,49,Gn);for(let i of[-1,1])for(let e of[-1,1])for(let t=0;t<14;t++){let n=(.41+t*.078)*e,r=[[0,-.028],[.041,0],[0,.028],[-.041,0],[0,-.028]].map(([s,o])=>[Sg(n+o)+s,n+o,i*(Tg(n+o)*.62+.048)]);t2(r,.005,QM)}var Pu=At.children.length;tf([[-.23,0],[-.225,.21],[-.203,.255],[-.13,.308],[0,.331],[.13,.308],[.203,.255],[.225,.21],[.23,0]],Gn,-4.7,0,!0);var Lu=document.createElement("canvas");Lu.width=Lu.height=512;var nf=new In(Lu);nf.colorSpace=lt;for(let i of[-1,1]){bg(-4.7,0,.22*i,.219,.013,_o);let e=Rr(new Ra(.209,64),new dt({map:nf}),-4.7,0,.232*i);e.rotation.y=i===1?0:Math.PI,e.rotation.z=.53*i}var Ar=At.children.slice(),Ms=nr(14854744),Qh=nr(7480350,1),mg=[4796715,7877920,2380881,6768164,2564931,9998715,3423520,1512992,8789518,2245490],gg=[12237238,12168345,8754327,11769188,14140052,9997175,12284997,5266037,13530691,16766838],i2=[12699598,8557973,10597052,14073751,15127978,10002343,12100488,5658743,13538424,14343405],xg=Ar[Qa].geometry.attributes.position.array.slice();function wo(i,e,t="",n=0,r=[1,1,1,1],s=0){yg.value=n;let[o,a,l,c=1]=r,u=s===3,d=!s||u;for(;At.children.length>Ar.length;){let x=At.children.at(-1);At.remove(x),x.geometry.dispose()}for(let[x,m]of Ar.entries())m.visible=d,m.userData.slot=x<pg?0:x<Qa?2:x<Pu?1:3;if(Du.uniforms.tint.value.set(mg[(d?l:a)-1]),Gn.uniforms.tint.value.set(gg[a-1]),Ms.uniforms.tint.value.set(gg[(d?c:l)-1]),Qh.uniforms.tint.value.set(mg[l-1]),d){let x=u?-1.36:0;_g(o,u);for(let _ of ef)_.scale.set(u?.81:1,u?1.36:1,1),_.position.x=u?.93:0;let m=[1,.35,-.6,1.2,.75,0,-1,.55,1.43,-.4][a-1],h=Ar[Qa],b=h.geometry.attributes.position;for(let _=0;_<b.count;_++){let T=xg[_*3+1];b.setX(_,xg[_*3]+.205*T*T*(m-1))}b.needsUpdate=!0,h.geometry.computeVertexNormals(),h.geometry.computeBoundingSphere();for(let _ of Ar.slice(Qa,Pu))_.visible=_===h||a===1,_.position.x=-x,_.scale.y=(u?.67:1)*[1,.88,1.1,.85,1.12,.78,.91,1.13,.93,1.03][a-1];let v=-4.395+(u?1:0),y=-2.665-x,C=(y-v)/(-2.395+4.395),[E,A,R,M]=Ar.slice(pg,Qa);E.scale.y=C,A.scale.x=C,E.position.x=A.position.x=v+4.395*C,R.position.x=v,M.position.x=y;for(let _ of Ar.slice(Pu))_.position.x=u?-3.7:-4.7,_.scale.y=.94+c*.06,_.material=_===Ar[Pu]?Ms:_.material;for(let _=1;_<=l%4;_++){let T=(y+v)/2+(_-(l%4+1)/2)*.28;bg(T,0,0,.2,.018,_o),At.children.at(-1).rotation.y=1.57,At.children.at(-1).userData.slot=2}if(a>1)for(let _ of[-1,1])n2(-2.37+.51*m-x,_*h.scale.y*1.56,0,.15,.13,.14,Ms),At.children.at(-1).userData.slot=1}else r2(s,o,a,l);Vn.uniforms.tint.value.set([i2[o-1],6583689,11971220][i]),Vn.uniforms.mode.value=[0,2,3][i];let f=Lu.getContext("2d");f.drawImage(vg.value.image,0,0,512,512);let p=f.createLinearGradient(0,0,300,510);p.addColorStop(0,"#09090bed"),p.addColorStop(.47,"#413c36e0"),p.addColorStop(1,"#100f0ef2"),f.fillStyle=p,f.fillRect(0,0,512,512),f.save(),f.beginPath(),f.arc(256,256,235,0,7),f.strokeStyle="#a39680",f.lineWidth=3,f.stroke();for(let x=1;x<r[3];x++)f.beginPath(),f.arc(256,256,235-x*6,0,7),f.stroke();f.translate(256,t?193:256);let g=t?3.24:4.48;f.scale(g,g),f.beginPath(),Mo[e].forEach(([x,m])=>f.lineTo(x-50,m-50)),f.shadowColor="#000",f.shadowOffsetY=5,f.shadowBlur=4,f.lineJoin="round",f.strokeStyle="#e4d6bf",f.lineWidth=4,f.stroke(),f.fillStyle="#eee2cc",f.font="bold 31px Georgia,serif",f.textAlign="center",f.fillText(t,0,61,87),f.restore(),nf.needsUpdate=!0}ws.push("Delta","Lozenge","Gate");Mo.push([[50,15],[86,79],[14,79],[50,15]],[[50,9],[81,50],[50,91],[19,50],[50,9]],[[18,80],[18,25],[82,25],[82,80],[18,80]]);function r2(i,e,t,n){let r=i===2,s=r?2.24:3.94;function o(p,g,x,m,h,b=0){let v=Rr(p,g,x,m,b);return v.userData.slot=h,v}function a(p,g,x,m,h=1){let b=o(new $t(g,g,x,32),m,p,0,h);return b.rotation.z=1.571,b}function l(p,g,x,m,h=0,b=0){return o(new ds(x,1),m,p,g,h,b)}function c(p,g,x,m=0){let h=new Sr(p.map(([b,v])=>new be(b,v)));return o(new Da(h,{depth:.024,bevelThickness:.008,bevelSize:.008,bevelSegments:3}),g,0,0,x,m-.012)}let u=(r?.117:.17)+.012*(t%4);a((s-4.82)/2,u,s+4.82,Du),a(-4.79,u+.055,.27,Gn);for(let p=0;p<t+1;p++)a(-4.38+p*.29,u+.018,.056,Gn);for(let p of[-1.76,s-.18])a(p,u+.065,.21,Gn);function d(p,g,x,m=0){let h=Array.from({length:65},(b,v)=>p(v/64));for(let b of[-1,1])for(let v=0;v<x.length;v++){let y=[];for(let[C,E,A,R,M]of h)for(let[_,T]of[g[v],g[v+1]])y.push([C+(A-C)*_,E+(R-E)*_,b*M*T]);o(Jh(y),x[v],0,0,0).rotation.x=m}}function f(p,g,x,m,h){let b=1-h;return p*b**3+3*g*b*b*h+3*x*b*h*h+m*h**3}if(r){let p=.35+e%5*.08;for(let x of[-1,1])d(m=>{let h=2.08+2.81*m,b=Math.sin(Math.PI*m**.72);return[h,0,h,x*p*b,.15*(1-m**2)]},[[0,1],[.15,.73],[.8,.36],[1,0]],[Gn,Vn,_o]),e>5&&d(m=>{let h=2.08+.69*m;return[h,0,h-.24*(1-m),x*(.94-.71*m**.55),.084*Math.sin(Math.PI*m)]},[[0,0],[.45,1],[.87,.43],[1,0]],[Vn,Vn,_o]);a(2.13,u+.086,.19,Gn,0);let g=.86+.13*n;c([[1.95,-.1],[1.19,-.1],[1.13,-g],[1.51,-g+.34],[1.94,-g-.06]],Qh,2),l(1.56,-.57,.18,Ms,2,.02)}else{for(let p=0;p<7+n;p++){let g=a(-1.39+p*.165,u+.035,.149,Qh,2);g.rotation.z+=.07}for(let p of[-1.52,-1.39+(7+n)*.165])a(p,u+.07,.1,Ms,2);if(i===1){let p=1.1+.14*((e-1)%5);for(let g of e>5?[1,-1]:[1])d(x=>{let m=Math.abs(2*x-1),h=x<.5?1.54:1.34,b=x<.5?p-.35:p-.09,v=3.61+Math.sign(x-.5)*f(0,.89,.21,h,m),y=.05+(b-.05)*m*m*(3-2*m),C=f(2.07,2.81,4.24,4.95,x),E=f(p-.35,p+.46,p+.48,p-.09,x);return[v,y*g,C,E*g,.135*Math.sin(Math.PI*x)]},[[0,0],[.08,1],[.78,.44],[.81,.47],[1,0]],[Vn,Vn,Gn,_o]);a(3.61,u+.057,1.12,Gn,0);for(let g of[-1,1])l(3.61,0,.128,Ms,0,g*(u+.037)).scale.z=.53}else{l(3.46,0,.7,Vn).scale.x=1.53;for(let p=0;p<e+4;p++)d(g=>{let x=2.38+2.16*g,m=Math.sin(Math.PI*g);return[x,.12,x,.12+(e>5?1.17:.92)*m**.58,.1*m]},[[0,0],[.43,1],[.89,.66],[1,0]],[Vn,p%2?Vn:Gn,_o],p*Math.PI*2/(e+4));l(4.59,0,.32,Ms)}}}var Ja=new Map;function Eg(i,e,t,n=-1){let r=JSON.stringify([t.type,t.parts,t.wear,t.m,t.initials,t.f,n]);if(Ja.has(r))return Ja.get(r);let s=n===-2;wo(t.f||0,t.m??16,t.initials,t.wear||0,s?t.parts.map(v=>v||1):t.parts,t.type),At.position.set(0,0,0),At.scale.setScalar(1),At.rotation.set(s?0:.18,0,n<0?-.48:n===1&&[0,3].includes(t.type)?1.28:-.28,"ZYX"),At.updateMatrixWorld(!0);let o=new tn;for(let v of At.children)n>=0&&v.userData.slot!==n&&(v.visible=!1),v.visible&&o.expandByObject(v),s&&!t.parts[v.userData.slot]&&(v.visible=!1);let a=o.getCenter(new U),l=o.getSize(new U),c=s?1280:224,u=s?720:128,d=Math.max(l.x/c,l.y/u)*.59,f=new Ln(-c*d,c*d,u*d,-u*d,.1,120);f.position.set(a.x,a.y,50);let p=new yn(c,u,{samples:2});p.texture.colorSpace=lt;let g=new Uint8Array(c*u*4);i.setRenderTarget(p),i.render(e,f),i.readRenderTargetPixels(p,0,0,c,u,g),i.setRenderTarget(null),p.dispose();let x=document.createElement("canvas");x.width=c,x.height=u;let m=x.getContext("2d"),h=m.createImageData(c,u);for(let v=0;v<u;v++)h.data.set(g.subarray(v*c*4,(v+1)*c*4),(u-v-1)*c*4);if(s)for(let v=0;v<h.data.length;v+=4)h.data[v]=228,h.data[v+1]=201,h.data[v+2]=148;m.putImageData(h,0,0);let b=x.toDataURL();return Ja.size>260&&Ja.clear(),Ja.set(r,b),b}var oi=[{id:Li,name:"River Gate",kingdom:"Acworth",kind:"Home",patron:"mara",contact:"Captain Mara",type:0,stage:"hammer",taste:"even shaping",fee:1,minutes:60},{id:"woolford",name:"Woolford",kingdom:"Wulfhamstead",kind:"Market",patron:"nell",contact:"Nell the factor",type:3,stage:"grind",taste:"a clean finish",fee:3,minutes:180,refers:"ashwick"},{id:"bellminster",name:"Bellminster",kingdom:"Thornburh",kind:"Guild",patron:"roan",contact:"Guildmaster Roan",type:0,stage:"quench",taste:"a sound quench",fee:5,minutes:300,refers:"highcourt"},{id:"ashwick",name:"Ashwick",kingdom:"Ashwold Keep",kind:"Estate",patron:"enid",contact:"Lady Enid",type:0,stage:"grind",taste:"a clean finish",fee:6,minutes:420,via:"woolford"},{id:"highcourt",name:"Highcourt",kingdom:"Eorlstan",kind:"Royal seat",patron:"steward",contact:"Royal Steward",type:0,stage:"hammer",taste:"even shaping",fee:9,minutes:600,via:"bellminster"}],ir=i=>oi.find(e=>e.id===i),rr=i=>i.shipments??[],el=(i,e)=>!e.via||i.archive?.some(t=>t.patronId===e.patron)||rr(i).some(t=>t.introduction===e.id||t.patronId===e.patron);function rf(i){let e=new Set(rr(i).map(t=>t.item.id));return i.shop.items.filter(t=>Number.isSafeInteger(t.id)&&t.id>0&&!t.commission&&!e.has(t.id))}function sf(i,e){let t=i.results?.[e.stage]?.score;return i.type!==e.type?{good:!1,reason:"I was looking for a "+Ut[e.type].toLowerCase()+"."}:t!=null&&t<70?{good:!1,reason:"I need "+e.taste+" ("+e.stage+" "+t+"/100)."}:{good:!0,reason:t==null?"Just the design I asked for.":"You gave me "+e.taste+" ("+e.stage+" "+t+"/100)."}}function of(i,e){return rr(i).reduce((t,n)=>n.patronId===e.patron?Math.max(t,n.arrival+1440):t,0)}function Rg(i,e,t,n){let r=ir(t),s=Ls(i.shop);if(!Number.isFinite(i.silver)||!r||!el(i,r)||s<of(i,r)||!rf(i).some(a=>a.id===e))return null;let o=Sp(i,e,r.patron,r.id,r.fee,s+r.minutes);return o&&n(),o}function tl(i){El(i);let e=!1;for(let t of rr(i)){if(t.status!=="arrived")continue;let n=ir(t.regionId);if(!n||n.patron!==t.patronId)continue;let{good:r,reason:s}=sf(t.item,n),o=r&&!rr(i).some(u=>u.patronId===n.patron&&u.recognition),a=o&&n.refers?ir(n.refers):void 0,l=o?2:r?1:0,c=(r?"I\u2019ll display it here. ":"Thank you. I\u2019ve passed it to the town stores. ")+s+(a?" I\u2019ve written to "+a.contact+" at "+a.name+".":"");Tp(i,t.id,c,l)&&(t.recognition=l,a&&(t.introduction=a.id,Wr(i,a.id,1)),e=!0)}return e}var Nu=14,Si=[{name:"Apprentice",skill:0,marks:[16,17,18]},{name:"Journeyman",skill:3,marks:[3,5,8,10,11]},{name:"Artisan",skill:8,marks:[0,1,6,7,12,14]},{name:"Master",skill:15,marks:[2,4,9,13,15]}],Ig=i=>Si.filter(e=>i>=e.skill).length-1,Pg=[{patronId:"osric",client:"Osric",title:"The working knife",finish:0,brief:"A working knife for the mill. I\u2019ll supply the ore for your nail work. Show me an even shape."},{patronId:"mara",client:"Captain Mara",title:"Last Crossing",finish:2,brief:"A plain sword for my brother. I value an even shape and a sound quench."},{patronId:"iven",client:"Quartermaster Iven",title:"First Light",finish:0,brief:"Bring me a sample sword. I\u2019ll look at all three stages."},{patronId:"iven",client:"Quartermaster Iven",title:"Tide Line",finish:1,brief:"This one goes on parade. Pay special attention to the finished edge."},{patronId:"nell",client:"Nell the factor",title:"Market day",finish:2,brief:"I want a knife to set out at my stall. A clean finish will draw the crowd."},{patronId:"roan",client:"Guildmaster Roan",title:"The Winter Hall",finish:0,brief:"A sword for the guild exhibition. Show us consistency across all three stages."},{patronId:"enid",client:"Lady Enid",title:"The Orchard",finish:2,brief:"I want a sword to present at court. The finish must be immaculate."},{patronId:"steward",client:"Royal Steward",title:"Vigil",finish:1,brief:"A ceremonial sword for the hall. I need an even shape from end to end."},{patronId:"edric",client:"King Edric",title:"The King\u2019s Oath",finish:0,brief:"Bring a sword worthy of the oath hall."}];function Cg(i,e){let t=Pg[e],n=oi.find(p=>p.patron===t.patronId),r=e===8?"highcourt":n?.id??Li,s=e===0||e===4?3:0,o=e===0||e===7?["hammer"]:e===1?["hammer","quench"]:e===3||e===4||e===6?["grind"]:dr,a=[0,0,40,60,55,65,75,75,90][e],l=e>=6?2:1,c=[20,30,42,48,50,65,90,100,180][e],u=e===0?5:e===1?6:0,d=e===8?Uu(i).referral:void 0,f=e===8&&d?"I remember your work for "+d.client+" on "+d.title+". "+t.brief:t.brief;return{...t,brief:f,index:e,regionId:r,type:s,focus:o,minimum:a,tier:l,fee:c,deposit:u,orderId:"letter-"+i.count,days:e===0?5:3,material:e===8?5:4}}function Uu(i){let e=new Set(i.archive.filter(n=>n.excellent).map(n=>n.title)).size,t=i.archive.find(n=>n.referral&&(i.trust?.[n.patronId]??0)>=4&&Vr(i,n.regionId)>=6&&n.regionId!==Li);return{excellent:e,referral:t,ready:i.legacyCourt||!!t&&e>=3&&i.skill>=15}}function Fu(i){if(i.active)return[i.active];if(i.count<4)return[Cg(i,i.count)];let e=[2,3];for(let t of[4,5,6,7]){let n=oi.find(r=>r.patron===Pg[t].patronId);el(i,n)&&(i.archive.some(r=>r.patronId==="iven"&&r.referral)||Vr(i,n.id)>0||i.royal)&&e.push(t)}return(i.royal||Uu(i).ready)&&e.unshift(8),e.map(t=>Cg(i,t))}function af(i){return i.active??Fu(i)[0]}function Lg(i,e=af(i).index){if(i.active||i.shop.pending?.length)return!1;let t=Fu(i).find(n=>n.index===e);return t?(i.active={...t,due:i.shop.day+t.days-1},i.silver+=t.deposit,e||(i.shop.stock[2]+=6),e<2&&(i.shop.stock[1]++,i.shop.stock[4]+=2),!0):!1}function kg(i){let e=i.active,t=i.shop;if(!e)return;let n=t.pending.find(r=>r.commission?.orderId===e.orderId);n?e.attempt=n.id:e.attempt&&(e.index<2&&!e.replacement&&!t.items.some(r=>r.id===e.attempt)&&(t.stock[1]++,t.stock[4]+=2,e.replacement=!0),delete e.attempt)}function nl(i,e,t=1){let n=dr.map(m=>e.results?.[m]?.score??0),r=Math.min(...n),s=i.focus.map(m=>({key:m,score:e.results?.[m]?.score??0})),o=s.reduce((m,h)=>m.score<=h.score?m:h),a=t>i.due,l=!e.id||e.type!==i.type?"Bring a signed "+(i.type?"working knife":"sword")+".":e.tier<i.tier||(e.material??e.tier+3)<i.material?"I need tier "+i.tier+" or better.":o.score<i.minimum?"Try another piece. Your "+o.key+" score was "+o.score+" and I need "+i.minimum+".":i.index===8&&e.quality!=="Masterwork"?"Bring a Masterwork for the oath hall.":"",c=!l,u=c&&!a&&o.score>=75,d=c&&!a&&i.finish===e.f?5:0,f=c?i.fee-i.deposit+d+(e.value||0):0,p=c&&!a&&r>=90&&e.quality==="Masterwork",g=["I\u2019ll tell Mara who made my knife.","I\u2019ll write to Iven on your behalf.","I\u2019ll show this to the guild and market buyers.","The guild should see your mark.","I\u2019ll vouch for you at the estate.","I\u2019ll send my recommendation to court.","I\u2019ll tell the king about your work.","I\u2019ll put your name before the king.","I\u2019ll ask for your mark again."][i.index],x=l||(a?"I\u2019ll take it, but it arrived late. The finish premium is lost.":u?g+" Even the "+o.key+" work scored "+o.score+"/100.":"I\u2019ll take it. Next time improve the "+o.key+" ("+o.score+"/100).");return{accepted:c,checks:s,late:a,strong:u,excellent:p,bonus:d,paid:f,verdict:x}}function Dg(i,e,t){let n=i.active;if(!n||!i.shop||!i.signature||!i.shop.items.includes(t))throw Error("No active delivery");let r=nl(n,{...t,f:i.finish},i.shop.day);if(!r.accepted||!Al(i.shop,t.id))throw Error(r.verdict);let{paid:s,excellent:o,strong:a,verdict:l}=r,{orderId:c,patronId:u,regionId:d,title:f,client:p}=n,g=r.late?0:a?2:1,x={...i.trust,[u]:(i.trust?.[u]??0)+g},m=a?2:1;Wr(i,d,m);let b=i.archive.filter(y=>y.title===f).length>=2&&!o?0:e?2:1,v={...structuredClone(t),orderId:c,patronId:u,regionId:d,title:f,client:p,f:i.finish,paid:s,gain:b,trustGain:g,standing:m,verdict:l,excellent:o,referral:a,day:i.shop.day};for(let y of i.shop.items)y.commission?.orderId===c&&delete y.commission;return{...i,active:void 0,trust:x,royal:i.royal||n.index===8,skill:i.skill+b,silver:i.silver+s,count:i.count+1,finish:0,archive:[v,...i.archive]}}var Ss=["Base","Middle","Tip"],lf=200;function cf({difficulty:i},e){let t=i-_l(e,1),n=t>=45?2:t>=15?1:0,r=[[2,2,2],[2,3,1],[3,2,3]][n];return{targets:r,count:r.reduce((s,o)=>s+o),sweep:[1200,1050,900][n],tolerance:[.15,.11,.08][n]}}function uf(i,e){return 1-Math.abs(1-i/e%2)}function df(i,e){let t=e.strikes.slice(0,i.count);if(e.replace!==void 0){if(!Number.isInteger(e.replace)||!t[e.replace]||t.length!==i.count)throw Error("Invalid correction");e.strikes.length>i.count?t[e.replace]=e.strikes[i.count]:t.splice(e.replace,1)}let n=Ss.map(()=>0),r=t.map(({zone:s,elapsed:o})=>{if(!Number.isInteger(s)||!Ss[s]||!Number.isFinite(o)||o<lf)throw Error("Invalid strike");n[s]++;let a=Math.abs(uf(o,i.sweep)-.5);return a<=i.tolerance+1e-9?1:a<=2*i.tolerance?.5:0});return{counts:n,timing:r}}var Bu=(i,e,t)=>{let n=cf(e,i.type),{counts:r,timing:s}=df(n,t);if(s.length!==n.count||t.strikes.length!==n.count+ +(t.replace!==void 0))throw Error("Incomplete or excess hammer input");let o=[],a=0;r.forEach((u,d)=>{let f=n.targets[d];u!==f&&o.push(Ss[d].toLowerCase()+(u<f?"-underworked":"-overworked")),a+=Math.min(u,f)});let l=s.reduce((u,d)=>u+d,0)/n.count;l<1&&o.push("off-beat");let c=Math.round(100*(a/n.count)**2*(.4+.6*l));return{score:c,reasons:o.length?o:["even"],disposition:c<10?"scrap":"continue",gradeCap:c>=90?3:c>=75?2:c>=50?1:0,valueFactor:.5+c/200}};function Ng(i,e,t){let n=i.challenges.hammer,r=cf(n,i.type),s={strikes:[]},o=document.createElement("dialog");o.id="anvil",o.setAttribute("aria-labelledby","anvil-title"),o.innerHTML=`
    <small>THE ANVIL \xB7 1 OF 3</small>
    <h2 id="anvil-title"></h2>
    <p>Select a zone (1\u20133). Strike (Space) as the line crosses the bracket. Fill each zone to its target.</p>
    <div class="blank" aria-hidden="true"></div>
    <div class="zones">${Ss.map((A,R)=>`
      <button><b>${R+1} \xB7 ${A}</b><span></span></button>`).join("")}</div>
    <div class="beat"><i></i><strong></strong></div>
    <p role="status"></p>
    <button class="primary" autofocus>Strike</button>
    <button class="redo" hidden></button>
    <button class="accept" hidden></button>`,o.querySelector("h2").textContent=e;let a=[...o.querySelectorAll(".zones button")],l=o.querySelector("strong"),c=o.querySelector(".beat");c.querySelector("i").style.width=r.tolerance*200+"%";let u=o.querySelector("[role=status]"),d=o.querySelector(".primary"),f=o.querySelector(".redo"),p=o.querySelector(".accept"),g=0,x=performance.now(),m=0,h;function b(A){g=A,a.forEach((R,M)=>R.setAttribute("aria-pressed",String(M===g))),d.textContent="Strike \xB7 "+Ss[g]}a.forEach((A,R)=>A.onclick=()=>b(R));function v(){l.style.left=uf(performance.now()-x,r.sweep)*100+"%",m=requestAnimationFrame(v)}function y(){document.hidden?h=performance.now():h!==void 0&&(x+=performance.now()-h,h=void 0)}function C(){let{counts:A,timing:R}=df(r,s),M=R.length===r.count;if(a.forEach((B,N)=>{let V=A[N],O=r.targets[N];B.querySelector("span").textContent=V+"/"+O+" \xB7 "+(V<O?"Low":V>O?"High":"On target"),B.disabled=M}),d.hidden=c.hidden=M,p.hidden=!M,f.hidden=!0,!M){let B=R.at(-1);u.textContent=s.replace!==void 0?"One replacement strike remaining.":R.length+" / "+r.count+" strikes"+(B===void 0?"":" \xB7 "+(B===1?"On beat":B?"Near beat":"Off beat"));return}cancelAnimationFrame(m);let _=Bu(i,n,s),T=_.disposition==="scrap"?"Scrap":"Max "+vn[Math.min(n.ceiling,_.gradeCap??3)],k=_.reasons.map(B=>B==="off-beat"?"Off beat":B==="even"?"Even and on beat":B[0].toUpperCase()+B.slice(1).replace("-"," "));if(u.textContent=[_.score+"/100",T,...k].join(" \xB7 "),p.textContent=_.disposition==="scrap"?"Scrap \xB7 materials lost":"Commit & continue to Quench",s.replace!==void 0)return;let L=A.some((B,N)=>B>r.targets[N]),F=-1;if(s.strikes.forEach(({zone:B},N)=>{L&&A[B]<=r.targets[B]||(F<0||R[N]<R[F])&&(F=N)}),L||R[F]<1){let B=s.strikes[F].zone;f.hidden=!1,f.textContent="Redo one "+Ss[B]+" strike",f.onclick=()=>{s.replace=F,b(L?A.findIndex((N,V)=>N<r.targets[V]):B),x=performance.now(),C(),v(),d.focus()}}}function E(){let A=performance.now(),R=A-x;h!==void 0||d.hidden||R<lf||(s.strikes.push({zone:g,elapsed:R}),x=A,C())}d.onclick=E,o.oncancel=A=>A.preventDefault(),o.onkeydown=A=>{if(A.stopPropagation(),A.repeat&&[" ","Enter"].includes(A.key))return A.preventDefault();d.hidden||A.altKey||A.ctrlKey||A.metaKey||(A.key===" "?(A.preventDefault(),E()):/^[123]$/.test(A.key)&&b(Number(A.key)-1))},p.onclick=()=>{p.hidden||!o.open||(document.removeEventListener("visibilitychange",y),o.close(),o.remove(),t(s))},document.addEventListener("visibilitychange",y),document.body.append(o),b(0),C(),o.showModal(),v()}function So(i){return[1,2,3].includes(i?.trialHits)?i.trialHits:0}function Ou(i){let e=So(i);return e===3?"\u2713 Tested":e?"Testing \xB7 "+e+"/3":"Untested"}var Bg=4400,hf=3.3,Og=Math.expm1(hf);function Ug(i){let e=Math.min(1,Math.max(0,i/Bg));return 100*(Math.expm1(hf*e)/Og)}function Fg(i){return Bg*Math.log1p(i/100*Og)/hf}function zg(i){let e=Math.max(0,i-1),t=8-2*e;return{low:60-t,high:60+t,tolerance:25-2*e}}function Hg(i,e){let{low:t,high:n,tolerance:r}=zg(e),s=Math.max(t-i,i-n),o=i>=100?"timeout":i<t?"early":i>n?"late":"ideal",a=s<=0?0:s<=7?1:s<=15?2:s<=r?3:4;return{reason:o,label:["Excellent","Good","Fair","Poor","Critical failure"][a],grade:Math.max(0,e-[0,0,1,2,3][a]),factor:[1,.92,.85,.6,0][a],pitch:[784,587,440,262,110][a]}}function Gg(i,e,t,n,r,s){let{low:o,high:a,tolerance:l}=zg(t),c=document.createElement("dialog");c.id="heat",c.onkeydown=R=>{R.repeat&&(R.key==="Enter"||R.key===" ")&&R.preventDefault()},c.oncancel=R=>R.preventDefault(),c.innerHTML=`
    <small>HEAT TREATMENT</small>
    <h2>${e} \xB7 Unfinished</h2>
    <div class="metalView"></div>
    <div class="scale"><span>Low</span><b>Ideal</b><span>High</span></div>
    <div class="track"><em></em><i></i><strong>\u25B2</strong></div>
    <p role="status">Drag to inspect \xB7 Max ${vn[t]}<br>Aim for gold. Outside the bronze band, the piece is lost.</p>
    <button class="primary" autofocus>Heat Treat</button>`;let u=c.querySelector(".metalView"),d=c.querySelector("strong"),f=c.querySelector("button"),p=c.querySelector("p"),g=c.querySelector("h2"),x=i.parentElement;u.append(i),i.style.visibility="visible",c.style.setProperty("--ideal",o+"%"),c.style.setProperty("--span",a-o+"%"),c.style.setProperty("--margin",l+"%"),document.body.append(c),c.showModal();let m,h,b,v=!1;function y(R){d.style.left=R+"%",u.style.setProperty("--heat",String(R/100)),c.classList.toggle("approaching",!v&&R>=o-l&&R<o)}function C(R){if(v)return;v=!0,cancelAnimationFrame(b),document.removeEventListener("visibilitychange",A),y(R);let M=Hg(R,t),_=M.reason==="early",T=Math.abs(Fg(R)-Fg(_?o:a)),k=M.reason==="timeout"?"Time ran out":M.reason==="ideal"?"Right on target":(_?"Early":"Late")+" by "+Math.ceil(T)+" ms";g.textContent=M.label+(M.factor?" \xB7 "+vn[M.grade]:" \xB7 Piece lost"),p.textContent=k+" \xB7 "+r(R),u.classList.add("cooled"),n(M.pitch),setTimeout(()=>n(M.pitch*(M.factor?1.5:.75)),130),f.textContent=M.factor?"Continue to Grind":"Return to Design",f.onclick=L=>{L.detail>1||(x.prepend(i),c.close(),c.remove(),s())}}function E(){if(v||h!==void 0)return;let R=Ug(performance.now()-m);if(R>=100)return C(100);y(R),b=requestAnimationFrame(E)}function A(){document.hidden&&h===void 0?(h=performance.now(),cancelAnimationFrame(b)):!document.hidden&&h!==void 0&&(m+=performance.now()-h,h=void 0,E())}f.onclick=R=>{m=R.timeStamp,g.textContent=e+" \xB7 Heating",p.innerHTML="The arrow speeds up. Watch for the glow.<br>Quench inside the gold band.",f.textContent="Quench",n(196),f.onclick=M=>{h===void 0&&M.detail<2&&C(Ug(M.timeStamp-m))},document.addEventListener("visibilitychange",A),A(),E()}}var Vg=(i,e,t)=>{let n=Hg(t,e.ceiling);return{score:Math.round(n.factor*100),reasons:[n.reason],disposition:n.factor?"continue":"scrap",gradeCap:n.grade,valueFactor:n.factor}};var zu=i=>`<svg viewBox="0 0 180 120" aria-hidden="true"><defs><linearGradient id="iron${i}" x2=".8" y2="1"><stop stop-color="#656057"/><stop offset=".34" stop-color="#fbedd0"/><stop offset=".58" stop-color="#89867d"/><stop offset=".8" stop-color="#dfd5bb"/><stop offset="1" stop-color="#575349"/></linearGradient></defs><g fill="url(#iron${i})" stroke="#393229" stroke-width="1.4">${i===0?[0,1,2].map(e=>`<g transform="translate(${48+e*36} 15) rotate(${12-e*13} 4 42)"><path d="M0 9H10L8 76L4 94L1 77Z"/><path d="M-7 4L0 0H12L17 4V12L10 15H-3L-7 12Z"/><path d="M-7 4L-2 8H11L17 4" fill="none"/></g>`).join(""):`<path d="M55 108Q33 72 43 43C58 -4 122 -4 137 43Q147 72 125 108L105 101C144 15 36 15 75 101Z"/><path fill="none" stroke="#655b4c" stroke-width="3" d="M62 96C5 -5 175 -5 118 96"/>${[0,1].map(e=>[0,1,2].map(t=>`<circle fill="#211d18" cx="${90+(e?1:-1)*[32,36,32][t]}" cy="${41+21*t}" r="3.8"/>`).join("")).join("")}`}</g></svg>`;function il(i,e,t){let n=En[e],r=qt(i),s=t*n.count,o=t*n.energy,a=t*n.ore,l=Number.isInteger(t)&&t>=1&&t<=10&&i.stamina>=o&&i.stock[2]>=a,c=r.orders.find(u=>u.id===e&&u.due);return{j:n,qty:s,energy:o,ore:a,make:l,seconds:t*Go(i,n.seconds),stock:r.goods[e],sale:r.goods[e]>=s?Ml(i,9+e,s,n.price/n.count):0,order:c?ui[e][0]+" \xB7 "+r.goods[e]+" / "+ui[e][3]+" \xB7 Due day "+(c.due-1):""}}function Wg(i,e,t){let{make:n,j:r,ore:s,energy:o,qty:a}=il(i,e,t);if(!n)return"";let l=Array.from({length:t},()=>Ur(je(i),e*5).q),c=ur(i,o,t*r.xp,!0,r.mastery);if(!c)return"";i.stock[2]-=s;for(let u of l)i.shift.goods[e]+=r.count,Fr(i,e+9,r.count,u);return e||(i.practice+=t),c+" \xB7 "+Pi(l)+" \xB7 Added "+a+" "+r.name}function Xg(i,e,t){let n=i.shop,{qty:r,sale:s}=il(n,e,t);return!s||!Number.isInteger(t)||t<1?"":(n.shift.goods[e]-=r,Xt(n),i.silver+=s,"Sold "+r+" \xB7 +"+s+" silver")}function qg(i,e,t,n,r){let{j:s,qty:o,energy:a,ore:l,make:c,seconds:u,stock:d,sale:f,order:p}=il(i,e,t),g=n?c?"Finished goods stay in stock for orders.":"Check your ore and stamina.":"Visit the Forge to make tools.";return{drawing:'<div id="drawing" class="toolArt">'+zu(e)+"</div>",list:`<div class="eyebrow">Tools <span>In stock</span></div><div class="toolKinds">${En.slice(0,2).map((x,m)=>`<button data-good="${m}" class="${e===m?"lit":""}" >${zu(m)}${x.name} \xB7 ${i.shift.goods[m]}</button>`).join("")}</div>
 <p>${p||g}</p> <p>${o} ${s.name.toLowerCase()} \xB7 ${l} iron ore \xB7 ${a} stamina<br>Trains to Smithing ${s.mastery} \xB7 Common sale \xB7 ${s.price*t} silver</p>
 <div class="eyebrow">Stock \xB7 ${d}</div><p>${Pi(Xt(i)[9+e])||"None yet"}</p>
 <div class="sale"><button id="sellTools" ${f?"":"disabled"}>Sell ${o}${f?" \xB7 "+f+" silver":""}</button></div>`,purchase:`<div role="status">${r||(!n||!c?g:l+" iron ore \xB7 "+a+" stamina \xB7 ~"+s.price*t+" silver")}</div><button id="makeTools" ${n&&c?"":"disabled"}>Make ${o} ${s.name} \xB7 ${hi(i,e?60:45)}</button>`,ore:l}}var Mt=i=>document.getElementById(i),Hu=["I","II","III","IV","V"],rl=i=>Kn[i].map(()=>1),To=(i,e=rl(i))=>({type:i,parts:e,m:16});function Ao(i){return'<svg viewBox="0 0 60 36" width="47"><g fill="'+["#a8794b","#424140","#8c6350","#6c6053","#948478","#aaa9a4","#b6c2cb","#fce4b6","#d7ccf5"][i]+'">'+(i===0?'<path d="M2 20L36 4l19 4v12L20 34 2 31Z"/><path fill="#0006" d="M20 21L55 8v12L20 34Z"/><path stroke="#ffe2b265" d="M10 21L43 6M16 22L51 8"/>':i<3?'<path d="M4 26L9 13 24 5 34 9 43 7 57 23 49 31 24 33Z"/><path fill="#fff4" d="M9 13L24 5 34 9 21 21Z"/><path fill="#0007" d="M21 21L34 9 38 24 57 23 49 31 24 33Z"/>':'<path d="M4 18L37 5 54 9 58 20 23 33 2 29Z"/><path fill="#0006" d="M4 18L23 22 54 9 58 20 23 33 2 29Z"/><path fill="#fff4" d="M4 18L23 22 23 33 2 29Z"/><path fill="none" stroke="#fff9" d="M4 18L23 22 54 9"/>')+"</g></svg>"}function Yg(i,e,t,n,r,s,o,a,l,c){let u=!1,d=Mt("atelier"),f=document.querySelector("section"),p=document.querySelector("main"),g=!1,x=0,m=!1,h=0,b=0,v=0,y=0,C="",E=Ut.map((B,N)=>rl(N).fill(0));function A(){d.hidden||(window.scrollTo(0,0),f.style.visibility="",d.hidden=!0,p.prepend(f),Mt("parts").hidden=!1,Mt("bench").classList.add("active"),document.body.classList.remove("designing"))}let R=(B,N=-1)=>'<img alt="" src="'+n(B,N)+'">';function M(B=!1,N=-1){g=N>=0,x=g?N:0,E=Ut.map((V,O)=>rl(O).fill(0)),h=i.active?.type??0,b=0,m=B,v=y=0,C="",wl(i.shop),document.exitPointerLock?.(),Mt("shop").hidden=!0,p.hidden=!0,d.hidden=!1,document.body.classList.add("designing"),window.scrollTo(0,0),Mt("bench").classList.remove("active"),Mt("display").prepend(f),Mt("parts").hidden=!0,a(),_()}function _(){let B=i,N=B.shop,V=E[h],O=Hr(h,V.map(fe=>fe||1)),Q=je(N),re=N.items[v],W=m?re:{...To(h,V),...B.signature},ge=V.some((fe,ve)=>fe&&!N.parts[h][ve].includes(cr(fe))),pe=No(Q,O.d),ee=Object.values(pd(O.tier)).reduce((fe,ve)=>fe+ve,0),ne=N.pending.length?"Resume or scrap unfinished work in the journal":V.includes(0)?"Select "+Kn[h].filter((fe,ve)=>!V[ve]).join(", "):Mt("shop").dataset.station!=="3"?"Visit Forge to craft":Br(N)?B.signature?Q<O.d?"Requires Smithing "+O.d:ge?"Learn this tier at Smelt":N.stamina<Gr?"Rest to recover stamina":N.stock[1]<1?"Need charcoal":N.stock[O.mat]<2?"Need 2 "+kt[O.mat]:"":"Choose a mark at the Forge":"Make nails and reach Smithing 5";if(Mt("aTop").innerHTML='<div><small>River Gate \xB7 Career</small><b id="forgeSkill">Smithing '+Q+"</b><strong>"+B.silver+" silver</strong><span>"+N.stamina+" stamina \xB7 "+Di(N).slice(0,5)+'</span></div><div><button id="blueprint" class="'+(m?"":"lit")+'">Design</button><button id="stock" class="'+(m?"lit":"")+'">Stock \xB7 '+N.items.length+'</button><button id="leave">Exit \xD7</button></div>',Mt("families").innerHTML=Ut.map((fe,ve)=>'<button data-family="'+ve+'" class="'+(!g&&!m&&h===ve?"lit":"")+'">'+R(To(ve))+"<span>"+fe+"</span></button>").join(""),Mt("families").innerHTML+='<button id="toolsFamily" class="'+(g?"lit":"")+'">'+zu(1)+"<span>Tools</span></button>",g){let fe=qg(N,x,1,Mt("shop").dataset.station==="3",C);f.style.visibility="hidden",Mt("drawing")?.remove(),Mt("display").insertAdjacentHTML("beforeend",fe.drawing),Mt("captionA").innerHTML="<small>Tools \xB7 Batch production</small><h2>"+(x?"Horseshoes":"Nails")+"</h2>",Mt("stores").innerHTML=kt.map((ve,D)=>'<div title="'+ve+'" class="'+(D!==2?"":N.stock[D]<fe.ore?"short":"used")+'">'+Ao(D)+"<b>"+N.stock[D]+(D===2?" <em>\u2212"+fe.ore+"</em>":"")+"</b><span>"+ve+"</span></div>").join(""),Mt("catalog").innerHTML=fe.list,Mt("purchase").innerHTML=fe.purchase;return}Mt("captionA").innerHTML="<small>"+(m?re?"In stock \xB7 Tier "+Hu[re.tier-1]:"Stockroom":"Design \xB7 "+V.filter(Boolean).length+" / "+V.length+" parts")+"</small><h2>"+(m?re?.name||"Empty rack":Ut[h]+(V[0]?" \xB7 "+Ii(h,0,V[0]):""))+"</h2>",Mt("stores").innerHTML=kt.map((fe,ve)=>{let D=m?0:ve===1?1:ve===O.mat?2:0;return'<div title="'+fe+'" class="'+(D?N.stock[ve]<D?"short":"used":"")+'">'+Ao(ve)+"<b>"+N.stock[ve]+(D?" <em>\u2212"+D+"</em>":"")+"</b><span>"+fe+"</span></div>"}).join("");let Me=W?.parts||rl(W?.type||0),ue=m?re?.stats:O.stats,we=Mt("catalog"),Pe=we.scrollTop,_e=Kn[h];we.innerHTML=m?'<div class="eyebrow">Workshop inventory <span>'+N.items.length+" pieces</span></div>"+(N.items.map((fe,ve)=>'<button class="stockRow '+(ve===v?"lit":"")+'" data-stock="'+ve+'">'+R(fe)+"<div>"+fe.name+"<span>Tier "+Hu[fe.tier-1]+(fe.id?" \xB7 \u2116 "+fe.id+(fe.parts?" \xB7 "+Ou(fe):""):" \xB7 Salvage")+"</span></div><b>"+(fe.value||5)+" silver</b></button>").join("")||"<p>Your rack is empty. Forge a piece to put it up for sale.</p>"):'<div class="eyebrow">Choose a part <span>'+_e.length+' parts</span></div><div class="slotbar">'+_e.map((fe,ve)=>'<button data-slot="'+ve+'" class="'+(b===ve?"lit":"")+'">'+fe+"<span>"+(Ii(h,ve,V[ve])||"Choose")+"</span></button>").join("")+'</div><div class="tierbar">'+["All",...Hu].map((fe,ve)=>'<button data-tier="'+ve+'" class="'+(y===ve?"lit":"")+'">'+fe+"</button>").join("")+'</div><div class="motifs">'+[1,6,2,7,3,8,4,9,5,10].filter(fe=>!y||cr(fe)===y).map(fe=>{let ve=rl(h);ve[b]=fe;let D=N.parts[h][b].includes(cr(fe));return'<button class="'+(V[b]===fe?"lit":"")+'" data-pattern="'+fe+'" aria-label="'+Ii(h,b,fe)+" "+_e[b]+(D?"":" locked")+'"><i>'+Hu[cr(fe)-1]+"</i>"+R(To(h,ve),b)+"<span>"+Ii(h,b,fe)+(D?"":" \xB7 Locked")+"</span></button>"}).join("")+"</div>",we.innerHTML+=(m&&re?.parts?"<p>"+Me.map((fe,ve)=>Kn[re.type][ve]+" \u2014 "+Ii(re.type,ve,fe)).join(" \xB7 ")+"</p>":"")+(ue?'<div class="eyebrow">'+(m?"Appraisal":"Smithing "+Q+" / Difficulty "+O.d)+"<span>"+(m?re.quality:Q<O.d?"Locked":"Max \xB7 "+vn[pe]+" \xB7 "+Nr(h,O.tier,pe)+" silver")+'</span></div><div class="ratings">'+["Damage","Speed","Handling","Length","Weight","Balance"].map((fe,ve)=>"<div>"+fe+" <b>"+Number((+ue[ve]).toFixed(2))+'</b><div><div style="width:'+Math.min(100,100*ue[ve]/[65,75,70,150,4,70][ve])+'%"></div></div></div>').join("")+"</div>":""),m&&re&&we.insertAdjacentHTML("beforeend",Wp(re.results?.grind)),we.scrollTop=Pe,Mt("purchase").innerHTML='<div role="status">'+(C||(m?re?"After sale \xB7 "+(B.silver+(re.value||5))+" silver":"Choose Design to begin":ne||"2 "+kt[O.mat]+" \xB7 1 charcoal \xB7 "+Gr+" stamina \xB7 ~"+Nr(h,O.tier,pe)+" silver"))+"</div>"+(m?re?'<div class="sale">'+(re.id&&[0,3].includes(re.type)?'<button id="commission">Commission</button>':"")+'<button id="sellA">Sell \xB7 '+(re.value||5)+" silver</button></div>":'<button id="newA">New design</button>':'<button id="makeA" '+(ne?"disabled":"")+">Forge "+Ut[h]+" \xB7 "+hi(N,ee)+"</button>"),f.style.visibility=m&&W?"visible":"hidden",Mt("drawing")?.remove(),m?t(W||To(h)):Mt("display").insertAdjacentHTML("beforeend",'<div id="drawing">'+mp(V.some(Boolean)?O.d:0)+(V.some(Boolean)?R(To(h,V),-2):"")+"</div>")}d.addEventListener("click",B=>{let N=B.target.closest("button");if(!N||N.disabled||u||jn||N.closest("section"))return;let V=N.dataset,O=i.shop;if(C="",N.id==="leave"){r();return}if(N.id==="commission"){let Q=O.items[v];A(),s(Q);return}if(N.id==="toolsFamily"&&(g=!0,m=!1),V.good!=null&&(x=+V.good),N.id==="makeTools"&&!jn&&!N.disabled){let Q=il(O,x,1);if(!Q.make||Mt("shop").dataset.station!=="3")return;Cl(O,Q.qty+" "+Q.j.name,Q.seconds,o,()=>{let re=je(O);C=Wg(O,x,1),C&&di(i,x?60:45),e();let W=re<5&&je(O)>=5||re<10&&je(O)>=10;(x!==0||!W||!C||!c("nails",C))&&_()});return}if(N.id==="sellTools"&&(C=Xg(i,x,1),e(),o(740)),(N.id==="blueprint"||N.id==="newA")&&(m=!1),(["blueprint","newA","stock"].includes(N.id)||V.family!=null)&&(g=!1),N.id==="stock"&&(v=0,m=!0),V.family!=null&&(h=+V.family,y=b=0,m=!1),V.slot!=null&&(b=+V.slot,y=0),V.pattern!=null){E[h][b]=+V.pattern;let Q=E[h].indexOf(0);Q>=0&&(b=Q,y=0)}if(V.tier!=null&&(y=+V.tier),V.stock!=null&&(v=+V.stock),N.id==="makeA"){if(Mt("shop").dataset.station!=="3")return;let Q=l();Fp(O,h,E[h],i.signature,1,e,i.active&&Q.type===h?Q:void 0)&&L();return}if(N.id==="sellA"&&O.items[v]){let Q=zr(O,v);i.silver+=Q.value||5,C="Sold "+Q.name+" \xB7 +"+(Q.value||5)+" silver",v=Math.max(0,Math.min(v,O.items.length-1)),o(800),e()}V.pattern==null&&V.tier==null&&(Mt("catalog").scrollTop=0),m&&["makeA","stock"].includes(N.id)&&window.innerWidth<=800&&window.scrollTo(0,0),(V.family!=null||V.stock!=null||["stock","makeA","sellA","blueprint","newA"].includes(N.id))&&a(),_()}),document.addEventListener("keydown",B=>{!u&&!jn&&!d.hidden&&B.key==="Escape"&&!document.querySelector("dialog").open&&r()});function T(){return!!i.shop.pending.length&&i.shop.stamina>=Bp(i.shop)}function k(){jn||!T()||(M(),L())}function L(){let B=i.shop,N=B.pending[0],{id:V,stage:O}=N;u=!0,h=N.type,E[h]=[...N.parts];let Q=Ut[h]+" \xB7 "+Di(B).slice(0,5)+" \xB7 "+N.challenges[O].minutes+" min \xB7 "+N.challenges[O].stamina+" stamina";function re(){u=!1,v=b=y=0,m&&E.forEach(W=>W.fill(0)),a(),_(),window.scrollTo(0,0)}if(O==="hammer"){Ng(N,Q,W=>{if(!Vo(i,V,O,Bu,W,e))return re();if(B.pending.length)return L();C="Materials spent",re()});return}if(O==="quench"){a(),Gg(f,Q,N.challenges.quench.ceiling,o,W=>(Vo(i,V,O,Vg,W,e),C=B.pending.length?"Ready to grind":"Materials spent",C),()=>B.pending.length?L():re()),t({...To(h,N.parts),...N.stamp,wear:.65});return}qp(B,Q,W=>{let ge=B.xp;if(!zp(i,V,W,e))return re();if(B.pending.length)return L();m=!0,C=Q+" \xB7 "+B.items[0].name+" \xB7 +"+(B.xp-ge)+" XP",re()})}function F(){Op(i.shop,i.shop.pending[0]?.id,e)}return{open:M,close:A,image:R,resume:k,scrap:F,canResume:T,running:()=>u,refresh(){!d.hidden&&!Mt("heat")&&_()}}}var $g=`<svg aria-hidden="true" class="defs" xmlns="http://www.w3.org/2000/svg">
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
`;var Zg=`:host {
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
`;var Wn={Stanburh:[274,423,124,108,11],Oakhaven:[275,734,112,97,8],Eorlstan:[872,133,136,116,1],"Bastards Haven":[518,164,119,101,3],"Ashwold Keep":[759,310,128,106,2],Thorncastel:[1255,381,122,104,5],Dunstanmere:[1025,362,111,94,10],Thornburh:[719,528,118,101,4],Brackenford:[447,603,129,108,6],Acworth:[988,650,159,132,0],Hrafnaburh:[1233,740,116,100,7],Wulfhamstead:[701,754,124,107,9]},pf=[["Bastards Haven","Stanburh",88,"C449 182 435 235 414 254 S353 267 357 314 S293 367 274 423"],["Stanburh","Brackenford",84,"C312 459 397 413 415 451 S442 470 464 509 Q483 534 447 603"],["Brackenford","Oakhaven",75,"C436 650 406 685 373 709 S313 693 275 734"],["Oakhaven","Wulfhamstead",128,"C298 795 393 795 421 768 S497 741 527 758 S605 797 641 774 Q679 755 701 754"],["Bastards Haven","Eorlstan",100,"C568 160 570 109 627 115 S686 136 714 118 S786 93 810 114 Q842 136 872 133"],["Eorlstan","Ashwold Keep",88,"C853 206 807 195 814 232 S773 274 759 310"],["Bastards Haven","Ashwold Keep",94,"C570 162 586 227 633 222 S671 270 714 281 Q744 291 759 310"],["Bastards Haven","Brackenford",159,"C541 248 511 272 536 318 S555 382 521 413 S499 471 477 497 S455 546 447 603"],["Ashwold Keep","Thornburh",98,"C774 372 709 372 726 422 S694 470 719 528"],["Ashwold Keep","Dunstanmere",89,"C838 328 846 290 885 309 S917 353 956 348 S994 366 1025 362"],["Dunstanmere","Thorncastel",64,"C1073 382 1091 426 1133 407 S1189 393 1255 381"],["Dunstanmere","Acworth",58,"C1020 432 938 394 931 454 S879 524 907 560 S946 607 988 650"],["Thorncastel","Acworth",114,"C1254 435 1200 439 1195 479 S1119 504 1104 553 S1041 620 988 650"],["Brackenford","Thornburh",73,"C495 586 513 529 565 548 S650 499 719 528"],["Thornburh","Acworth",60,"C752 571 766 551 803 558 S838 620 882 624 S936 659 988 650"],["Thornburh","Wulfhamstead",64,"C718 577 661 602 684 651 S677 707 701 754"],["Brackenford","Wulfhamstead",78,"C470 667 537 641 547 681 S593 688 621 720 S666 742 701 754"],["Wulfhamstead","Acworth",68,"C736 747 793 772 820 727 S896 734 930 681 Q957 663 988 650"],["Acworth","Hrafnaburh",61,"C1055 650 1048 703 1102 697 S1154 755 1233 740"]],Eo="Bastards Haven",Cr=Object.keys(Wn),ff=new Map(Cr.map(i=>[i,[]]));pf.forEach(([i,e,t],n)=>{ff.get(i).push({to:e,miles:t,index:n,reverse:!1}),ff.get(e).push({to:i,miles:t,index:n,reverse:!0})});function Kg(i,e){let t=new Set(Cr),n=new Map;for(n.set(i,{miles:0,legs:[]});t.size;){let r,s=1/0;for(let a of t){let l=n.get(a)?.miles??1/0;l<s&&(r=a,s=l)}if(!r)break;let o=n.get(r);if(r===e)return o;t.delete(r);for(let a of ff.get(r)){let l=o.miles+a.miles;l<(n.get(a.to)?.miles??1/0)&&n.set(a.to,{miles:l,legs:[...o.legs,a]})}}throw new Error("Unreachable kingdom: "+e)}var mf={"Bastards Haven":["#531f38","a b e f h g"],Eorlstan:["#4b92d5","b c r d e"],Stanburh:["#9473ca","g h k l m n"],"Ashwold Keep":["#f8ad21","e d i j k h f"],Dunstanmere:["#aa68bc","d r s t u j i"],Thorncastel:["#26ad76","r A B J C s"],Brackenford:["#20a09c","l k j o p q v m"],Thornburh:["#76b849","j u w x p o"],Acworth:["#e2464d","u t s C D E F x w"],Oakhaven:["#e8803c","n m v q G H"],Wulfhamstead:["#daa128","q p x F I G"],Hrafnaburh:["#6465c9","E D C J K I F"]},jg={a:[0,-20],b:[698,-20],c:[1170,-20],d:[931,209],e:[689,203],f:[636,263],g:[-10,226],h:[538,294],i:[888,280],j:[822,423],k:[572,399],l:[445,434],m:[409,628],n:[-10,613],o:[576,501],p:[605,634],q:[496,703],r:[1125,174],s:[1134,493],t:[1027,458],u:[892,480],v:[441,677],w:[828,554],x:[797,641],A:[1596,160],B:[1596,549],C:[1171,620],D:[1150,643],E:[1101,670],F:[889,721],G:[464,1012],H:[-10,1012],I:[1002,1012],J:[1596,601],K:[1596,1012]};function Jg(i){let e="http://www.w3.org/2000/svg",t=new Map;function n(r,s){if(r>s)return n(s,r).slice().reverse();let o=r+s;if(!t.has(o)){let l=function([c,u],[d,f]){if(Math.hypot(d-c,f-u)<10)return[[c,u],[d,f]];a=a*16807%2147483647;let p=(a/2147483647-.5)*.28,g=[(c+d)/2+(f-u)*p,(u+f)/2-(d-c)*p];return[...l([c,u],g).slice(0,-1),...l(g,[d,f])]},a=r.charCodeAt(0)*5569+s.charCodeAt(0)*5791;t.set(o,l(jg[r],jg[s]))}return t.get(o)}for(let[r,[s,o]]of Object.entries(mf)){let a=o.split(" "),l=a.flatMap((u,d)=>n(u,a[(d+1)%a.length]).slice(0,-1)),c=document.createElementNS(e,"path");c.setAttribute("d","M"+l.map(u=>u.map(d=>d.toFixed(1)).join(" ")).join("L")+"Z"),c.setAttribute("fill",s),c.style.setProperty("--ink",s),c.dataset.realm=r,i.append(c)}for(let r of t.values()){let s=document.createElementNS(e,"polyline");s.setAttribute("points",r.map(o=>o.join(",")).join(" ")),i.append(s)}}var Qg=(i,e)=>{let t="shade"+i.replaceAll(" ",""),n=e?["#54100c","#a72317","#c63c25","#7b1610","#ffdf88","#761d10"]:["#8a4b22","#e7b773","#ffebbe","#cf8943","#633116","#c48d4c"];return`<svg viewBox="0 0 160 45" preserveAspectRatio="none" aria-hidden="true">
 <defs><linearGradient id="${t}" x1="0" x2="0" y1="0" y2="1">
 <stop stop-color="${n[3]}"/><stop offset=".11" stop-color="${n[2]}"/><stop offset=".29" stop-color="${n[e?1:2]}"/><stop offset=".8" stop-color="${n[1]}"/><stop offset="1" stop-color="${n[3]}"/></linearGradient></defs>
 <g stroke="#492610" stroke-width="1.65" stroke-linejoin="round">
 <path fill="${n[5]}" d="M23 14 2 10 8 25 1 40 24 38 28 21ZM137 14 158 10 152 25 159 40 136 38 132 21Z"/>
 <path fill="${n[0]}" d="m12 37 11 6 4-10m121 4-11 6-4-10"/>
 <path fill="url(#${t})" d="M12 5Q80 1 148 5Q143 21 148 37Q83 34 12 37Q17 21 12 5Z"/>
 </g><path d="M15 7Q80 3 145 7M15 35Q80 32 145 35" fill="none" stroke="${n[4]}" stroke-width="1" opacity=".8"/>
 </svg>`};function ex(i,e){let t,n,r=!1,s;function o(f,p,g=.13,x=1.7){if(!r)return;let m=t.currentTime+p;[1,2,3,4].forEach((h,b)=>{let v=t.createOscillator(),y=t.createGain();v.frequency.value=f*h,v.type="sine",y.gain.setValueAtTime(1e-5,m),y.gain.exponentialRampToValueAtTime(g/[1,3,5,12][b],m+.012),y.gain.exponentialRampToValueAtTime(1e-5,m+x/(b*.7+1)),v.connect(y),y.connect(n),v.start(m),v.stop(m+x+.06)})}function a(){[293.66,440].forEach((f,p)=>o(f,p*.14))}function l(){[392,493.88,587.33,784].forEach((f,p)=>o(f,p*.14))}let c=0,u=[[146.83,293.66,440,392,329.63,293.66,220,246.94],[130.81,261.63,329.63,392,523.25,392,329.63,261.63],[98,196,293.66,392,493.88,392,293.66,246.94],[110,220,329.63,440,392,329.63,293.66,220],[146.83,293.66,440,587.33,659.26,587.33,493.88,440],[130.81,261.63,392,523.25,493.88,392,329.63,261.63],[110,220,329.63,392,440,329.63,261.63,246.94],[146.83,220,293.66,369.99,440,293.66,0,0]];function d(){u[c++%u.length].forEach((f,p)=>{f&&o(f,p*.51,p===0?.125:.075,p===0?3.6:2.1)}),s=setTimeout(d,4080)}return i.onclick=async()=>{t||(t=new AudioContext,n=t.createGain(),n.connect(t.destination)),await t.resume(),i.isConnected&&(r=!r,n.gain.setTargetAtTime(r?.75:0,t.currentTime,.045),r?d():clearTimeout(s),e(i,r?"Mute map music":"Play map music",r?"sound":"muted"),i.setAttribute("aria-pressed",String(r)))},{playDeparture:a,playArrival:l,close(){clearTimeout(s),t?.close()}}}function tx(i,{state:e,save:t,close:n,post:r,openPost:s}){let o=i.attachShadow({mode:"open"});o.innerHTML="<style>"+Zg+"</style>"+$g;let a=G=>o.getElementById(G),l=new AbortController,c=(G,xe)=>window.addEventListener(G,xe,{signal:l.signal}),u="http://www.w3.org/2000/svg",d=1586,f=992,p=(G,xe,Le)=>Math.min(Le,Math.max(G,xe)),g=G=>G*G*(3-2*G),x=matchMedia("(prefers-reduced-motion: reduce)"),m=a("world"),h=a("viewport"),b=a("traveler"),v=a("journal"),y=G=>'<svg aria-hidden="true"><use href="#'+G+'"/></svg>',C=(G,xe,Le)=>{G.setAttribute("aria-label",xe),G.querySelector("use").setAttribute("href","#"+Le)};o.querySelectorAll(".page-border,.framed").forEach(G=>{G.insertAdjacentHTML("beforeend",'<svg class="ornament" aria-hidden="true"><use href="#corner"/></svg>'.repeat(4))});let E=ex(a("audio"),C);Jg(a("realms"));let A={},R=[],M=new Set(["Acworth"]),_="Acworth",T=null,k=null,L=G=>Kg(_,G);function F(G,xe){R.push({from:_,stops:xe.legs.map(Le=>Le.to),miles:xe.miles});for(let Le of xe.legs)M.add(Le.to);_=G}let B=e.travel?.destinations,N=Array.isArray(B)?B.filter(G=>Cr.includes(G)):[];for(let G of N)F(G,L(G));a("current").textContent=_,a("restLabel").textContent=_===Eo?"Rebel territory":"Current location",b.setAttribute("aria-label","Your horse and wagon in "+_);function V(){e.travel={destinations:N},T&&(e.travel.underway={target:T.dest,progress:T.elapsed/T.duration,paused:T.paused&&!Ce}),t()}let O=!1,Q=0,re=(G,xe,Le)=>{G.style.left=xe/d*100+"%",G.style.top=Le/f*100+"%"},W=G=>"--pos:"+Wn[G][4]%4/3*100+"% "+Math.floor(Wn[G][4]/4)*50+"%",ge=(G,xe)=>{let Le=A[G];Le.classList.toggle("here",xe),Le.querySelector(".ribbon").innerHTML=Qg(G,xe)+"<b>"+G+"</b>",Le.setAttribute("aria-label",xe?G+", current location. Open travel journal":"Travel to "+G)};for(let G of Cr){let[xe,Le,Oe,$e]=Wn[G],ze=A[G]=document.createElement("button");ze.className="town",ze.style.cssText="--tw:"+Oe+"em;--th:"+$e+"em;"+W(G),re(ze,xe,Le),ze.innerHTML='<span class="town-inner"><span class="sprite"></span><span class="ribbon"></span></span>',G===Eo&&(ze.classList.add("rebel"),ze.title="Bastards Haven \xB7 Rebel territory",ze.querySelector(".town-inner").insertAdjacentHTML("beforeend",`<svg class="rebel-flag" viewBox="0 0 54 47" aria-hidden="true">
   <path d="M4 45V4" stroke="#422714" stroke-width="3"/>
   <circle cx="4" cy="4" r="3" fill="#f4cc70" stroke="#492913"/>
   <path d="M5 6C20 0 31 16 52 7L41 18L50 25Q38 23 32 29C22 29 16 21 5 26Z" fill="#191617" stroke="#d9ae68" stroke-width="1.3"/>
   <path d="M13 10L29 24M14 23L28 11" stroke="#fbe3a8" stroke-width="3"/>
  </svg>`)),ge(G,G===_),a("towns").append(ze),ze.addEventListener("pointerenter",ht=>{ht.pointerType==="mouse"&&!te.size&&!O&&Me(G)}),ze.addEventListener("pointermove",ht=>{ht.pointerType==="mouse"&&!te.size&&!O&&k!==G&&Me(G)}),ze.addEventListener("pointerleave",()=>{k===G&&Me(null)}),ze.addEventListener("focus",()=>{ze.matches(":focus-visible")&&!T&&(Ae(G),Me(G))}),ze.addEventListener("blur",()=>{k===G&&Me(null)}),ze.addEventListener("click",ht=>{T||performance.now()<Q||ht.detail>1||(G===_?_t(!1):ot(G))})}function pe(G,xe){let Le;for(let Oe of["dirt","track"])Le=document.createElementNS(u,"path"),Le.setAttribute("d",xe),Le.setAttribute("class",Oe),G.append(Le);return Le}let ee=pf.map(([G,xe,,Le])=>{let[Oe,$e]=Wn[G],ze="M"+Oe+" "+$e+Le,ht=pe(a("roads"),ze);return{a:G,b:xe,d:ze,line:ht,length:ht.getTotalLength()}});function ne(G){a("highlight").replaceChildren();for(let xe of G?.legs||[])pe(a("highlight"),ee[xe.index].d)}function Me(G){if(T)return;k&&A[k].classList.remove("over"),k=G===_?null:G,k&&A[k].classList.add("over");let xe=k?L(k):null;ne(xe),a("instruction").textContent=xe?(k===Eo?"Rebel territory":k)+" \xB7 "+xe.miles+" miles":"Select a town to travel"}let ue,we,Pe,_e,fe=0,ve,D=1,w=0,Y=0,z,q={x:0,y:0},$=!0,te=new Map,Z,I,S,H=()=>ue>=we*1.17;function ie(G,xe,Le){D=p(Le,1,3.5),w=p(G,ue-Pe*D,0),Y=p(xe,we-(_e+fe)*D,0),m.style.transform="translate3d("+w+"px,"+(Y+fe*D)+"px,0) scale("+D+")",a("out").disabled=D<=1.001,a("in").disabled=D>=3.499}function ce(G,xe,Le,Oe=300){cancelAnimationFrame(z);let $e=performance.now(),ze=w,ht=Y,Dn=D;G=p(G,ue-Pe*Le,0),xe=p(xe,we-(_e+fe)*Le,0);function Nn(lr){let $n=Oe&&!x.matches?g(p((lr-$e)/Oe,0,1)):1;ie(ze+(G-ze)*$n,ht+(xe-ht)*$n,Dn+(Le-Dn)*$n),$n<1&&(z=requestAnimationFrame(Nn))}Nn($e)}function se(G,xe,Le=D,Oe=300){ce(ue/2-G*Pe/d*Le,we/2-(fe+xe*_e/f)*Le,Le,Oe)}function Ae(G,xe=D,Le=300){let[Oe,$e]=Wn[G];se(Oe+(G==="Eorlstan"||G==="Bastards Haven"?25:0),$e-50,xe,Le)}function K(G){let[xe,Le,,Oe]=Wn[G],$e=ve*d/Pe,ze=ve*f/_e;return Le<(Oe*.8+118)*ze||G==="Eorlstan"||G==="Bastards Haven"?{x:xe+123*$e,y:Le-6*ze}:G==="Thornburh"||G==="Wulfhamstead"?{x:xe-22*$e,y:Le-Oe*.8*ze}:{x:xe,y:Le-Oe*.9*ze}}function de(G,xe){q={x:G,y:xe},re(b,G,xe)}function Ie(){let G=K(_);de(G.x,G.y)}function he(G=!1){let xe=ue?[(ue/2-w)*d/(Pe*D),(we/2-Y-fe*D)*f/(_e*D)]:null;ue=h.clientWidth,we=h.clientHeight;let Le=ue/we,Oe=Le<.7;fe=Le<1.2?Math.min(61,Math.max(38,we*.063)):0;let ze=Oe?Math.min(we*1.5,ue*2.98):Math.min(we*1.26,ue*1.53);Pe=Math.max(ue,ze,Math.min(860,ue*1.81)),_e=Math.max(we,Pe/2.01,530)-fe,m.style.setProperty("--topInset",fe+"px"),ve=Math.min(_e/f*1.09,Pe/d*1.13,(_e/f+Pe/d)/2),m.style.width=Pe+"px",m.style.height=_e+"px",m.style.fontSize=ve+"px",m.style.setProperty("--minLabel",Math.min(17,31*ve)+"px"),jt(),T?T.paused&&Re(T.elapsed/T.duration):Ie(),G&&_!=="Acworth"?Ae(_,1,0):G||!xe||D===1&&_==="Acworth"&&!T?se(H()?d/2:Oe?873:852,480,1,0):se(...xe,D,0)}function ye(G,xe,Le,Oe=220){Me(null);let $e=p(Le,1,3.5);ce(G-(G-w)*$e/D,xe-(xe-Y)*$e/D,$e,Oe)}function Ue(){$=!0,T?se(q.x,q.y-50):Ae(_)}a("in").onclick=()=>ye(ue/2,we/2,D*1.33),a("out").onclick=()=>ye(ue/2,we/2,D/1.33),a("center").onclick=Ue,h.addEventListener("wheel",G=>{if(G.ctrlKey||G.deltaY){G.preventDefault();let xe=G.deltaY*(G.deltaMode?18:1);ye(G.clientX,G.clientY,D*Math.exp(-xe*.002),0),T&&($=!1)}},{passive:!1}),h.addEventListener("dblclick",G=>{G.target.closest("button")||ye(G.clientX,G.clientY,D>1.5?1:2)});let Ee=(G,xe)=>Math.hypot(G.x-xe.x,G.y-xe.y);function Se(){let[G,xe]=te.values();return{x:(G.x+xe.x)/2,y:(G.y+xe.y)/2,d:Math.max(1,Ee(G,xe))}}h.addEventListener("pointerdown",G=>{G.button===0&&(cancelAnimationFrame(z),te.set(G.pointerId,{x:G.clientX,y:G.clientY}),te.size===1?(S=!1,Z={x:G.clientX,y:G.clientY,tx:w,ty:Y}):te.size===2&&(I={...Se(),tx:w,ty:Y,zoom:D},S=!0))}),c("pointermove",G=>{if(G.pointerType==="mouse"&&(O=!1),!te.has(G.pointerId))return;let xe={x:G.clientX,y:G.clientY};if(te.set(G.pointerId,xe),!(!S&&Ee(xe,Z)<5))if(S=!0,$=!1,Me(null),h.classList.add("dragging"),te.size>=2){let{d:Le,x:Oe,y:$e}=Se(),ze=I,ht=p(ze.zoom*Le/ze.d,1,3.5);ie(Oe-(ze.x-ze.tx)*ht/ze.zoom,$e-(ze.y-ze.ty)*ht/ze.zoom,ht)}else ie(Z.tx+xe.x-Z.x,Z.ty+xe.y-Z.y,D)});function Xe(G){te.delete(G.pointerId)&&(te.size===1&&(Z={...[...te.values()][0],tx:w,ty:Y}),te.size===0&&h.classList.remove("dragging"),S&&(Q=performance.now()+120))}c("pointerup",Xe),c("pointercancel",Xe),c("resize",()=>he()),o.addEventListener("keydown",G=>{if(v.open||G.ctrlKey||G.altKey||G.metaKey)return;let xe={ArrowLeft:[95,0],ArrowUp:[0,95],ArrowRight:[-95,0],ArrowDown:[0,-95]};if(G.key in xe){G.preventDefault(),$=!1;let[Le,Oe]=xe[G.key];ce(w+Le,Y+Oe,D,110)}(G.key==="+"||G.key==="=")&&a("in").click(),G.key==="-"&&a("out").click(),(G.key==="0"||G.key==="Home")&&(G.preventDefault(),Ae(_,1)),G.key===" "&&T&&!G.target.closest("button")&&(G.preventDefault(),oe())});let He;function ot(G,xe){if(T||G===_)return;let Le=L(G);clearTimeout(He),Me(null),ne(Le),[...a("highlight").querySelectorAll(".track")].forEach((Dn,Nn)=>{Le.legs[Nn].reverse&&(Dn.style.animationDirection="reverse")}),a("highlight").classList.add("tracing");let Oe=x.matches?950:Math.min(14500,2200+Le.miles*36),$e=Number.isFinite(xe?.progress)?p(xe.progress,0,1):0;T={...Le,dest:G,duration:Oe,elapsed:$e*Oe,paused:!1,last:0},$=!0,O=!0,ge(_,!1);for(let Dn of Object.values(A))Dn.disabled=!0;m.classList.add("moving"),a("atRest").hidden=!0,a("onRoad").hidden=!1,a("target").textContent=G,a("via").textContent="Traveling to",a("announce").textContent="Traveling from "+_+" to "+G+", "+Le.miles+" miles.",b.setAttribute("aria-label","Traveling to "+G),C(a("pauseJourney"),"Pause","pause");let[ze,ht]=Wn[_];(ze/d*Pe*D+w<40||ze/d*Pe*D+w>ue-40||(fe+ht/f*_e)*D+Y<60||(fe+ht/f*_e)*D+Y>we-65)&&Ae(_,1,0),h.focus({preventScroll:!0}),xe||E.playDeparture(),Re($e),xe?.paused?oe():T.frame=requestAnimationFrame(X)}function X(G){if(!T||T.paused)return;T.last&&(T.elapsed+=Math.min(80,G-T.last)),T.last=G;let xe=Math.min(1,T.elapsed/T.duration);Re(xe),xe>=1?me():T.frame=requestAnimationFrame(X)}function Re(G){let xe=T,Le=p(460/xe.duration,.035,.12),Oe=p((G-Le)/(1-2*Le),0,1),$e=Oe*xe.miles,ze=$e,ht;for(ht of xe.legs){if(ze<=ht.miles||ht.to===xe.dest)break;ze-=ht.miles}let Dn=p(ze/ht.miles,0,1),Nn=ee[ht.index];b.classList.toggle("west",Wn[ht.to][0]<Wn[ht.reverse?Nn.b:Nn.a][0]);let{x:lr,y:$n}=Nn.line.getPointAtLength((ht.reverse?1-Dn:Dn)*Nn.length);if(G<Le||G>1-Le){let Ci=K(G<Le?_:xe.dest),kr=g(p(Math.min(G,1-G)/Le,0,1));lr=Ci.x+(lr-Ci.x)*kr,$n=Ci.y+($n-Ci.y)*kr}if(de(lr,$n),$){let Ci=lr*Pe/d*D+w,kr=(fe+$n*_e/f)*D+Y,P=Math.min(140*D,ue*.32),j=Math.min(118*ve*D+40,we*.36),ae=Math.min(170,we*.32),le=Ci-p(Ci,P,ue-P),J=kr-p(kr,j,we-ae);(le||J)&&(cancelAnimationFrame(z),ie(w-le,Y-J,D))}a("progress").firstElementChild.style.transform="scaleX("+Oe+")",a("progress").setAttribute("aria-valuenow",Math.round(Oe*100));let vl=Math.max(0,Math.ceil(xe.miles-$e)),yl=vl+(vl===1?" mile left":" miles left");a("miles").textContent!==yl&&(a("miles").textContent=yl)}function oe(){if(!T)return;T.paused=!T.paused,b.firstElementChild.style.animationPlayState=T.paused?"paused":"running";let G=T.paused;C(a("pauseJourney"),G?"Resume":"Pause",G?"play":"pause"),a("via").textContent=G?"Paused en route to":"Traveling to",a("highlight").classList.toggle("tracing",!G),G?cancelAnimationFrame(T.frame):(T.last=0,T.frame=requestAnimationFrame(X))}function me(){if(T){cancelAnimationFrame(T.frame),F(T.dest,T),N.push(_),T=null,V(),a("highlight").classList.remove("tracing"),ne(null),ge(_,!0),m.classList.remove("moving"),b.firstElementChild.style.animationPlayState="running",Ie();for(let G of Object.values(A))G.disabled=!1;a("atRest").hidden=!1,a("onRoad").hidden=!0,a("current").textContent=_,a("restLabel").textContent="Arrived in",a("announce").textContent="You have arrived in "+_,b.setAttribute("aria-label","Your horse and wagon in "+_),He=setTimeout(()=>a("restLabel").textContent=_===Eo?"Rebel territory":"Current location",3e3),(!H()||D>1||_e+fe>we)&&Ae(_,D,380),E.playArrival()}}a("pauseJourney").onclick=oe,a("skipJourney").onclick=me;function ke(G){a("townIndex").setAttribute("aria-pressed",String(!G)),a("logIndex").setAttribute("aria-pressed",String(G)),a("summary").textContent=M.size+" of "+Cr.length+" kingdoms visited   \xB7   "+R.reduce((Le,Oe)=>Le+Oe.miles,0)+" miles traveled";let xe=a("journalPage");if(xe.replaceChildren(),G){R.length||(xe.innerHTML='<div class="empty">Your journey begins in '+_+".<br>Choose a town to take to the road.</div>");for(let Le of R.slice().reverse()){let Oe=document.createElement("div");Oe.className="journal-row log",Oe.innerHTML=y("pin")+'<span class="name">'+[Le.from,...Le.stops].join(" \u2192 ")+"</span><small>"+Le.miles+" mi</small>",xe.append(Oe)}}else{let Le=Cr.map(Oe=>({name:Oe,miles:L(Oe).miles})).sort((Oe,$e)=>Oe.miles-$e.miles);for(let{name:Oe,miles:$e}of Le){let ze=document.createElement("button");ze.className="journal-row",ze.style.borderLeft="4px solid "+mf[Oe][0],ze.innerHTML='<span class="sprite" style="'+W(Oe)+'"></span><span class="name">'+Oe+(Oe===Eo?'<small class="rebel-note">Rebel territory</small>':"")+"</span><small>"+($e?$e+" mi":"You are here")+"</small>"+y($e?"next":"pin"),T&&(ze.disabled=!0),ze.setAttribute("aria-label",$e?"Travel to "+Oe+", "+$e+" miles":"Find "+Oe),ze.onclick=()=>{v.close(),$e?ot(Oe):Ue()},xe.append(ze)}}xe.scrollTop=0}let Ce=!1;function Ze(){Me(null),Ce=T&&!T.paused,Ce&&oe()}function _t(G){Ze(),ke(G),v.showModal()}function Ct(){Ce&&T?.paused&&oe(),Ce=!1}v.addEventListener("close",Ct),v.addEventListener("click",G=>{let xe=v.getBoundingClientRect();(G.clientX<xe.left||G.clientX>xe.right||G.clientY<xe.top||G.clientY>xe.bottom)&&v.close()}),a("journalClose").onclick=()=>v.close(),a("journalOpen").onclick=()=>_t(!0),a("atRest").onclick=()=>_t(!1),a("townIndex").onclick=()=>ke(!1),a("logIndex").onclick=()=>ke(!0);let st=oi.map(G=>{let xe=document.createElement("button");return xe.className="post-office",xe.dataset.stop=G.id,xe.innerHTML=y("mail"),xe.title=G.name+" \xB7 "+G.contact+" \xB7 Gifts and letters",xe.setAttribute("aria-label",xe.title),xe.onclick=()=>{performance.now()>=Q&&ar(G)},xe.onfocus=()=>{xe.matches(":focus-visible")&&Ae(G.kingdom)},a("towns").append(xe),{stop:G,button:xe}});function jt(){for(let{stop:G,button:xe}of st){let[Le,Oe,$e,ze]=Wn[G.kingdom];re(xe,Le+$e*.39*ve*d/Pe,Oe-ze*.56*ve*f/_e)}}function cn(){for(let{stop:G,button:xe}of st){let Le=rr(e).some(Oe=>Oe.regionId===G.id&&Oe.status!=="answered");xe.classList.toggle("pending",Le)}}function ar(G){Ze(),s(G)}r.addEventListener("close",()=>{cn(),Ct()}),a("openGifts").onclick=()=>ar(oi.find(G=>G.kingdom===_)??oi[0]),a("leaveMap").onclick=n,cn(),he(!0),h.focus({preventScroll:!0});let Ri=e.travel?.underway;return Cr.includes(Ri?.target)&&ot(Ri.target,Ri),c("pagehide",()=>{T&&V()}),()=>{l.abort(),clearTimeout(He),cancelAnimationFrame(z),E.close(),T&&(cancelAnimationFrame(T.frame),V())}}var sl=i=>String(i).replaceAll("&","&amp;").replaceAll("<","&lt;"),Ts=i=>"Day "+(1+Math.floor(i/1440))+" \xB7 "+[Math.floor(i/60)%24,Math.floor(i%60)].map(e=>String(e).padStart(2,"0")).join(":"),Gu=i=>"#"+i.id+" "+sl(i.name);function a2(i,e){let t=(i.shop.shift.deliveries??[]).filter(r=>r.regionId===e).slice(-3).reverse(),n=i.archive.filter(r=>r.regionId===e).slice(0,3);return t.map(r=>{let s=ui[r.id];return s?`<p>Day ${r.day} \xB7 ${s[0]} received ${r.items?.length?r.items.map(Gu).join(", "):s[3]+(r.id===0?" nails":" horseshoes")}.
      +${s[5]} standing \xB7 +1 trust (now ${i.shop.shift.relations[r.id]})</p>`:""}).join("")+n.map(r=>`<p>${sl(r.client||r.patronId)} \xB7
    ${sl(r.title||r.orderId)} delivered here${r.standing!=null?" \xB7 +"+r.standing+" standing \xB7 +"+r.trustGain+" personal trust":""}</p>`).join("")}function nx(i,e,t,n){return e("Regional map & gifts",()=>l2(i,t,n),!0,"regionalMap")}function l2(i,e,t){let n=document.createElement("dialog");n.className="county",n.setAttribute("aria-label","Regional map and gifts");let r=document.createElement("div"),s=document.createElement("dialog");s.className="couriers",s.setAttribute("aria-label","Gifts and correspondence");let o=document.createElement("link");o.rel="stylesheet",o.href="textures/kingdoms/fonts.css",n.append(o,r,s),document.body.append(n),tl(i)&&e(),n.showModal();let a=oi[0],l=0,c=tx(r,{state:i,save:e,close:()=>n.close(),post:s,openPost(d){a=d,l=0,u(),s.showModal(),s.scrollTop=0}});n.onclose=()=>{c(),n.remove(),t(),document.getElementById("regionalMap")?.focus({preventScroll:!0})};function u(d=""){tl(i)&&e();let f=a,p=Ls(i.shop),g=rr(i).slice().reverse(),x=rf(i),m=x.find(_=>_.id===l),h=el(i,f),b=of(i,f),v=b>p?"Next courier accepted "+Ts(b):i.silver<f.fee?"Insufficient silver for this courier.":"",y=g.filter(_=>_.regionId===f.id),C=y.map(_=>`<p><b>${Gu(_.item)} \u2192 ${sl(_.patronId===f.patron?f.contact:_.patronId)}</b>
      \xB7 ${_.fee} silver<br>${_.status==="answered"?Ts(_.arrival)+" \xB7 \u201C"+sl(_.reply)+"\u201D"+(_.recognition!=null?" +"+_.recognition+" standing here.":"")+(_.introduction?" +1 standing in "+ir(_.introduction)?.name+".":""):"En route \xB7 Due "+Ts(_.arrival)}</p>`).join(""),E=g.filter(_=>_.introduction===f.id).map(_=>`<p>${Ts(_.arrival)} \xB7 +1 standing from ${ir(_.regionId)?.contact}\u2019s recommendation
      after receiving ${Gu(_.item)}.</p>`).join(""),A=m&&sf(m,f);s.innerHTML=`<div class="countyHead"><h2>Gifts &amp; letters</h2><button data-back>Back to map</button></div>
      <div role="group" aria-label="Destinations">${oi.map(_=>{let T=g.filter(L=>L.regionId===_.id),k=T.filter(L=>L.status!=="answered").length;return`<button data-region="${_.id}" aria-pressed="${_===f}"><b>${_.name}</b> \xB7 ${_.kingdom}
          <span>${Vr(i,_.id)} standing${k?" \xB7 "+k+" en route":T.length?" \xB7 "+T.length+" answered":""}</span></button>`}).join("")}</div>
      <div role="status">${d}</div>
      <h3>${f.name}, ${f.kingdom}</h3><p>${f.kind} \xB7 ${Vr(i,f.id)} standing</p>
      ${h?`<p><b>${f.contact}</b> \xB7 Trust ${i.trust?.[f.patron]??0} \xB7 Seeks a ${Ut[f.type].toLowerCase()} with ${f.taste}
        (${f.stage} 70+ when recorded). ${y.some(_=>_.recognition)?"Recognises your mark.":""}</p>
        <p>${Ts(p)} \xB7 ${i.silver} silver in hand \xB7 Courier ${f.fee} silver \xB7 Due ${Ts(p+f.minutes)}</p>
        ${x.length?`<label>Send from stock <select><option value="">Choose a piece</option>
          ${x.map(_=>`<option value="${_.id}" ${_===m?"selected":""}>${Gu(_)} \xB7 ${_.value||5} silver</option>`).join("")}</select></label>
          ${m?`<p>${A.good?"Likely welcome":"Poor fit"} \xB7 \u201C${A.reason}\u201D
            <br>Give up ${m.value||5} silver in sale value${i.shop.equipped===m.id?" and unequip this piece":""}.
            Gifts leave stock permanently. No order is promised.</p>
            <button data-send ${v?"disabled":""}>Confirm gift #${m.id} to ${f.contact} \xB7 Pay ${f.fee} silver</button>`:""}`:"<p>No uncommitted finished pieces in stock.</p>"}
        <p>${v}</p>`:`<p>Seek an introduction from ${ir(f.via)?.contact} in ${ir(f.via)?.name}.</p>`}
      <h3>Correspondence & deliveries</h3>
      ${E+C+a2(i,f.id)||"<p>No letters or deliveries here yet.</p>"}`,s.querySelector("[data-back]").onclick=()=>s.close(),s.querySelectorAll("[data-region]").forEach(_=>{_.onclick=()=>{a=ir(_.dataset.region),u(),s.querySelector("[aria-pressed=true]").focus()}});let R=s.querySelector("select");R&&(R.onchange=()=>{l=Number(R.value),u(),s.querySelector("select")?.focus()});let M=s.querySelector("[data-send]");M&&(M.onclick=()=>{let _=Rg(i,m.id,f.id,e);l=0,u(_?"Dispatched to "+f.contact+" \xB7 Due "+Ts(_.arrival):"Dispatch unavailable. Check stock and funds."),s.querySelector("[aria-pressed=true]").focus()})}}var c2=[...En.slice(0,2).map(i=>[i.count+" "+i.name,...bl.map(e=>Math.round(e*i.price))]),...[3,1,4,2,0].map(i=>[Ut[i],...vn.map((e,t)=>Nr(i,1,t))])],gf="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="740" height="920" viewBox="0 0 740 920">
<defs><radialGradient id="p"><stop stop-color="#ffe8b9"/><stop offset="1" stop-color="#c39357"/></radialGradient></defs>
<rect width="740" height="920" fill="url(#p)"/><g fill="none" stroke="#702f19"><rect x="20" y="20" width="700" height="880" stroke-width="6"/><rect x="31" y="31" width="678" height="858"/><path d="M65 165H675M65 235H675M65 740H675"/></g>
<g font-family="Georgia,serif" text-anchor="middle" fill="#462514">
<text x="370" y="94" font-size="54" font-weight="bold">Ye Market Rates</text><text x="370" y="139" font-size="31">Ever in demand at River Gate</text>
${[["Goods","Rough","Common","Fine","Master"],...c2].map((i,e)=>i.map((t,n)=>`<text x="${[54,320,440,551,642][n]}" text-anchor="${n?"middle":"start"}" y="${211+e*71}" font-size="${e?33:27}" fill="${e?"#462514":"#782f18"}">${t}</text>`).join("")).join("")}
<text x="370" y="793" font-size="30">Prices in silver \xB7 Tier I \xB7 Masterwork at right</text>
<text x="370" y="846" font-size="29">Sell batches at Production, pieces from Stock.</text></g></svg>`);function ix(i){let e=new Zt().load(gf);e.colorSpace=lt;let t=new Qe(new Ot(1.23,1.53),new dt({map:e,color:15258288}));t.rotation.y=Math.PI/2,t.position.set(-5.02,1.95,-1.98),i.add(t);let n=(l,c,u,d,f)=>{let p=new Qe(l,new hs({color:c}));return p.position.set(u,d,f),i.add(p),p},r=new ri(16764551,1.9,2.25);r.position.set(-3.83,1.81,.34),i.add(r);let s=11700549;for(let l=0;l<5;l++){let c=.49+l*.57;for(let u of[1.52,2.12])n(new $t(.024,.024,.21,10),s,4.88,u,c).rotation.z=Math.PI/2}let o=(l,c,u,d,f)=>n(new $t(l,c,u,24),d,-4.55,f,.23);o(.104,.075,.155,10703920,1.01),o(.093,.093,.01,2691081,1.088),n(new rn(.055,.014,8,20),11360563,-4.55,1.02,.119).rotation.y=Math.PI/2,n(new $t(.227,.18,.048,32),12884321,-4.55,.96,.78),n(new Mn(.144,16,12),12681272,-4.59,1.022,.75).scale.set(.79,.64,1.24),n(new $t(.106,.106,.07,3),16766081,-4.435,1.02,.83);let a=Array.from({length:3},(l,c)=>{let u=n(new Mn(.026,8,6),16772559,-4.55,1.13,.23);return u.material.transparent=!0,u.material.depthWrite=!1,u});return l=>a.forEach((c,u)=>{let d=(l*.57+u/3)%1;c.position.y=1.13+d*.28,c.position.z=.23+.04*Math.sin(7*d+u),c.scale.set(.6,1+d,.7),c.material.opacity=.21*(1-d)})}function Vu(i,e){return i.filter(t=>t.id&&t.parts&&t.type===3===e).sort((t,n)=>n.value-t.value||n.id-t.id).slice(0,5)}function rx(i,e,t){let n="",r=new gt;return i.add(r),s=>{let o=Vu(s,!1),a=Vu(s,!0),l=JSON.stringify([o,a]);if(n===l)return;n=l,r.traverse(u=>{u.isMesh&&(u.geometry.dispose(),u.material.map&&u.material.map.dispose(),u.material.dispose())}),r.clear();function c(u,d,f){let{frame:p,size:g}=xf(u,e,t);p.scale.setScalar(Math.min((f?.65:1.48)/g.x,(f?.36:.49)/g.y)),f?(p.rotation.set(-Math.PI/2,0,Math.PI/2),p.position.set(2.95+d*.39,.96+g.z*p.scale.x/2,2.9)):(p.rotation.set(0,-Math.PI/2,-Math.PI/2,"YXZ"),p.position.set(4.78,1.84,.49+d*.57)),r.add(p)}o.forEach((u,d)=>c(u,d,!1)),a.forEach((u,d)=>c(u,d,!0))}}function xf(i,e,t){t(i.f||0,i.m??16,i.initials||"",i.wear||0,i.parts,i.type);let n=new gt,r=new Map;for(let l of e.children){if(!l.visible)continue;let c=l.clone();if(c.geometry=l.geometry.clone(),r.has(l.material))c.material=r.get(l.material);else{if(c.material=l.material.clone(),c.material.uniforms?.wear&&(c.material.uniforms.wear.value=l.material.uniforms.wear.value),l.material.map?.image instanceof HTMLCanvasElement){let u=l.material.map.image,d=document.createElement("canvas");d.width=u.width,d.height=u.height,d.getContext("2d").drawImage(u,0,0),c.material.map=new In(d),c.material.map.colorSpace=lt}r.set(l.material,c.material)}n.add(c)}let s=new tn().setFromObject(n),o=s.getSize(new U);n.position.copy(s.getCenter(new U)).negate();let a=new gt;return a.add(n),{frame:a,size:o}}var u2=[[0,"I   Gather thy stores","Seek ore and wood at Trade each dawn."],[1,"II   Tend the coals","Visit Refine. Two woods yield three coals."],[4,"III   Reclaim the old","At Smelt, salvage yieldeth metal and designs."],[2,"IV   Earn thy keep","Make nails. Set thy mark at skill five."],[5,"V   Choose each part","Dagger 10 \xB7 Axe 30 \xB7 Mace 50","Polearm 70 \xB7 Sword 12 \xB7 Each tier adds 15."],[6,"VI   Watch the line","Above, a finer piece. Below, a lesser one.","Each piece taketh the full measure of time."],[7,"VII   Bring thy work to market","Sell thy stock or fulfil an order.","At the cot, save thy day and take thy rest."]],d2='<svg xmlns="http://www.w3.org/2000/svg" width="640" height="930" viewBox="0 0 640 930"><defs><radialGradient id="vellum"><stop stop-color="#fae4ae"/><stop offset="1" stop-color="#bc8e53"/></radialGradient></defs><rect width="640" height="930" fill="url(#vellum)"/><g stroke="#6c361e" fill="none"><rect x="17" y="17" width="606" height="896" stroke-width="5"/><rect x="26" y="26" width="588" height="878"/><path d="M60 117H580M60 125H580"/></g><g font-family="Georgia,serif" fill="#432516"><text x="320" y="85" font-weight="bold" text-anchor="middle" font-size="48">Ye Smith\u2019s Calling</text>'+u2.map(([i,e,t,n],r)=>'<g transform="translate(42 '+(164+r*105)+')">'+Ao(i).replace("<svg ",'<svg y="-16" height="45" ')+'<text x="70" font-size="31" fill="#702c18" font-weight="bold">'+e+'</text><text x="70" y="32" font-size="24">'+t+'</text><text x="70" y="60" font-size="24">'+(n||"")+"</text></g>").join("")+"</g></svg>",vf="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(d2);function sx(i){let e=new Zt().load(vf);e.colorSpace=lt;let t=new Qe(new Ot(1.12,1.63),new dt({map:e,color:14272421}));t.rotation.y=Math.PI/2,t.position.set(-5.03,1.77,1.85),i.add(t)}var h2=i=>i.replaceAll("&","&amp;").replaceAll("<","&lt;"),ox=i=>`<svg width="62" height="70" viewBox="0 0 64 74" style="float:left;margin-right:13px" aria-hidden="true">
<ellipse cx="32" cy="37" rx="30" ry="35" fill="#35261d" stroke="#bd9a5e"/>
<clipPath id="frame${i}"><ellipse cx="32" cy="37" rx="29" ry="34"/></clipPath>
<g clip-path="url(#frame${i})"><path fill="${["#956443","#495f56","#88453a","#514665","#43626a"][i]}" d="M0 76Q3 50 26 48L38 47Q61 51 66 76"/>
<path fill="#b07850" d="M18 20L46 21L43 43L32 54L20 44Z"/><path fill="#dca374" d="M31 24L44 25L41 40L34 46L30 38L34 37Z"/>
<path stroke="#40251a" stroke-width="2" d="M21 31l7 1m7 0l6-2M29 42h7"/>
<path fill="${i===1?"#aaa092":"#56321f"}" d="${i<3?"M18 32L26 41L34 39L43 37L39 55L30 59L20 50Z":"M16 18L22 22L17 54L9 57Z"}"/>
<path fill="${["#66372b","#362b22","#915326","#c9b897","#997143"][i]}" d="M12 28L16 ${12+i*2}L36 7L49 17L53 26L32 23Z"/><path stroke="#c5a26a" fill="none" d="M11 28L32 23L54 26M18 51L32 65L46 51"/></g></svg>`;function ax(i,e,t,n,r,s){let o=i.shop,a=1,l="";function c(){let p=qt(o);return(o.helper?'<hr><small>Mira \xB7 repeated jobs</small><div class="row">'+[1,2,3,4,5,6,7,8,9,10].map(g=>e((g===a?"\u25C6 ":"")+g,()=>{a=g,n(7)},!0,"qty"+g,"link")).join("")+"</div>":"")+En.map((g,x)=>{if(x===3)return o.helper?e("Mira \xB7 Gather "+a*2+" hardwood \xB7 "+a*g.energy+" stamina \xB7 "+[45,60,30,30][x]*a+" min \xB7 wage included",()=>{hd(o,x,a)&&t("Mira left for the woodlot")},o.energy>=a*g.energy&&!p.debt,"assign3"):"";if(x===2&&!o.helper)return"";let m=x===2?0:2,h=a*g.ore,b=a*g.energy,v=a*(x===2&&je(o)>=10?4:g.count),y=x<2?Ml(o,x+9,v,g.price/g.count):0,C=o.stock[m]>=h;return"<hr><b>"+g.name+" \xB7 "+(x===2?o.stock[1]:p.goods[x])+' in stock</b><div class="by">'+Pi(Xt(o)[x===2?1:x+9])+"</div><p>"+h+(m?" ore":" hardwood")+" of "+o.stock[m]+" \xB7 "+b+" stamina"+(g.price?" \xB7 Base sale "+a*g.price+" silver":"")+"</p>"+(x<2?e("Walk to Forge \u2192 Tools",s,!0,"walkTools"+x):"")+(o.helper?e("Mira \xB7 "+(x===2&&o.helperXP>=100?a*4:a*g.count)+" units \xB7 "+[45,60,30,30][x]*a+" min + queue \xB7 wage included",()=>{hd(o,x,a)&&t("Reserved supplies \xB7 "+g.name+" assigned")},C&&o.energy>=b&&!p.debt,"assign"+x):"")+(x<2?e("Sell "+v+" \xB7 "+y+" silver",()=>{p.goods[x]-=v,i.silver+=y,t("Stock sold")},p.goods[x]>=v,"goods"+x):"")}).join("")}function u(){let p=qt(o);return o.helper?ox(4)+"<b>Mira \xB7 Charcoal burner</b><p>Smithing "+Math.floor(o.helperXP/10)+" \xB7 "+o.helperXP+" XP \xB7 "+o.energy+" stamina \xB7 "+Oo+' silver/day</p><div class="by">At Smithing 10 Mira produces four charcoal per batch.</div>'+(p.debt?e("Pay arrears \xB7 "+p.debt,()=>{i.silver-=p.debt,p.debt=0,t("Wages settled")},i.silver>=p.debt):"")+'<p id="queue">'+yf(o)+"</p>"+p.queue.map((g,x)=>x?e("Cancel "+(g.name||En[g.id].name)+" \xB7 Return supplies",()=>{Up(o,x)&&t("Unstarted job cancelled")},!0,"cancelJob"+x):"").join("")+Dp(o).map((g,x)=>e("Mira \xB7 "+g.name+" \xB7 "+g.inputs.map(([m,h])=>h+" "+kt[m]).join(" + ")+" \xB7 "+g.energy+" stamina \xB7 "+g.minutes+" min"+(g.min?" \xB7 Smithing "+g.min:""),()=>{Np(o,g)&&t("Reserved supplies \xB7 "+g.name)},!p.debt&&o.helperXP>=g.min*10&&o.energy>=g.energy&&g.inputs.every(([m,h])=>o.stock[m]>=h),"job"+x)).join("")+'<div class="by">'+p.message+"</div>"+c():"<p>Hire a charcoal burner at Trade for 30 silver and "+Oo+" silver per day.</p>"+c()}function d(p=null,g=e){let x=qt(o);return!p&&!ki(o).length?"<p>"+(je(o)<30?"Customers begin visiting at Smithing 30.":"Renown "+x.rep+" \xB7 "+Ho(o)+". Check back tomorrow.")+"</p>"+e("Plan production \u2192",()=>n(7)):"<small>RIVER GATE \xB7 RENOWN "+x.rep+"</small><p>"+(p?"":Ho(o)+"<br>")+x.message+"</p>"+(p?[p]:ki(o)).map(m=>{let h=m.id,[b,v,y,C,E,A]=ui[h],R=fd(o,h),M=h<2?x.goods[h]:R.length,_=m.pay??Rp[h]+Math.max(0,x.relations[h])*2;return"<hr>"+ox(h)+"<b>"+b+"</b><p>"+v+" \xB7 Trust "+x.relations[h]+'</p><p style="clear:both"><i>\u201C'+y+"\u201D</i></p><b>"+Math.min(C,M)+" / "+C+" "+["nails","horseshoes","marked daggers \xB7 Common or better","Swept guard sword \xB7 Common or better"][h]+"</b><p>"+_+" silver \xB7 +"+A+" renown \xB7 +1 trust<br>"+(m.due?"Deliver by end of day "+(m.due-1):E+" days including today")+" \xB7 Late \u22121 trust & renown</p>"+(h<2?'<p class="by">Forge \u2192 Tools \u2192 '+En[h].name+" \xB7 Keep the batch in stock.</p>":"")+(m.due?g("Deliver from stock"+(h>=2?" \xB7 "+R.slice(0,C).map(T=>"#"+T.id).join(", "):""),()=>t(Lp(i,m)),M>=C,"deliver"+h):g("Accept order",()=>{!zo(o,h)||!x.orders.includes(m)||m.due||(m.due=o.day+E,m.pay=_,t(b+" expects delivery"))},!0,"accept"+h)+g("Decline",()=>{x.orders.splice(x.orders.indexOf(m),1),x.relations[h]--,t("Declined \xB7 \u22121 trust")},!0,"decline"+h,"link"))}).join("")+(p?"":e("Walk to Forge \u2192 Tools",s)+e("Production & staff \u2192",()=>n(7)))}function f(){let p="makers-slots-09",g=[];try{g=JSON.parse(localStorage.getItem(p)||"[]")}catch{return"<p>Save library unavailable</p>"}function x(v){try{localStorage.setItem(p,JSON.stringify(g)),t(v)}catch{t("Storage full \xB7 save failed")}}function m(v){try{localStorage.setItem("makers-career-v2",JSON.stringify(v)),i.loading=!0,location.reload()}catch{t("Load failed \xB7 check browser storage")}}function h(v){return{name:v,date:Date.now(),data:{...structuredClone(i),version:Nu}}}let b=qt(o);return"<p>Morning at 07:00 \xB7 Stamina restored."+(o.helper?" Mira works during the hours you skip. Wages "+Oo+" silver.":"")+"</p>"+e("Rest until morning",()=>r("Until morning",3,()=>{Ip(i),t("Day "+o.day+" \xB7 Stamina restored"+(b.message?" \xB7 "+b.message:""),"rest")}),!0,"sleep","primary")+e("Save game",()=>{l="save",n(4)},!0,"saveGame")+e("Load game",()=>{l="load",n(4)},!0,"loadGame")+e("Return to workshop",()=>{l="",document.getElementById("shut").click()})+(l==="save"?e("Name a new save\u2026",()=>{let v=prompt("Save name")?.trim().slice(0,48);if(!v)return;let y=g.findIndex(C=>C.name===v);y>=0&&!confirm("Overwrite "+v+"?")||(g[y<0?g.length:y]=h(v),x("Game saved"))},!0,"newSave"):"")+(l?g.map((v,y)=>{let C=v.data.shop;return"<hr><b>"+h2(v.name)+"</b><p>"+new Date(v.date).toLocaleString()+"<br>Day "+C.day+" \xB7 "+Di(C)+"<br>Smithing "+je(C)+" \xB7 "+v.data.silver+" silver \xB7 Renown "+C.shift.rep+"<br>"+(C.shift.tools?"Improved":"Rented")+" bench \xB7 "+(C.helper?"Staff employed":"Solo")+"</p>"+e(l==="save"?"Overwrite":"Load",()=>{confirm((l==="save"?"Overwrite ":"Restore and replace current progress with ")+v.name+"?")&&(l==="save"?(g[y]=h(v.name),x("Overwritten")):m(v.data))},!0,"slot"+y)+e("Delete",()=>{confirm("Delete "+v.name+"?")&&(g.splice(y,1),x("Deleted"))},!0,"delete"+y,"link")}).join("")||"<p>No named saves yet.</p>":"")}return{staff:u,orders:d,bed:f}}var yf=i=>i.shift.queue.length?"Finish \xB7 "+hi(i,Math.ceil(i.shift.queue.reduce((e,t)=>e+t.left,0)),!0)+" \xB7 "+i.shift.queue.map((e,t)=>(t?"Next":"Working")+" \xB7 "+(e.name||En[e.id].name)).join(" / "):"Available for work";function Wu(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new at,c=0;for(let u=0;u<i.length;++u){let d=i[u],f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(d.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.morphAttributes[p])}if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,d=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let g=0;g<p.count;++g)d.push(p.getX(g)+u);u+=i[f].attributes.position.count}l.setIndex(d)}for(let u in s){let d=lx(s[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,d)}for(let u in o){let d=o[u][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<d;++f){let p=[];for(let x=0;x<o[u].length;++x)p.push(o[u][x][f]);let g=lx(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function lx(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new Dt(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let d=l/t;for(let f=0,p=u.count;f<p;f++)for(let g=0;g<t;g++){let x=u.getComponent(f,g);a.setComponent(f+d,g,x)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}function bf(i,e){if(e===Sh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===po||e===Za){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===po)for(let o=1;o<=n;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function ai(i,e,t,n=0,r=0,s=0){let o=new Qe(e,t);return o.position.set(n,r,s),i.add(o),o}var As=i=>new Pt({color:i,roughness:.85}),f2=new Mn(1,16,12);function Es(i,e,t,n,r,s,o,a){let l=ai(i,f2,e,t,n,r);return l.scale.set(s,o,a),l}function ol(i,e,t,n,r,s=n){return ai(i,new $t(n,s,r,32),e,0,t)}function Mf(i){let e=new Map;for(let t of i.children){t.updateMatrix(),e.has(t.material)||e.set(t.material,[]);let n=t.geometry.clone().applyMatrix4(t.matrix);e.get(t.material).push(n.index?n.toNonIndexed():n)}i.clear();for(let[t,n]of e)ai(i,Wu(n),t)}function cx(i){let e=new gt;i.add(e);let t=As(11832161),n=As(5647131),r=As(16307343),s=As(3152917);t.map=new Zt().load("textures/oak.png"),t.map.colorSpace=lt;let o=document.createElement("canvas");o.width=o.height=256;let a=o.getContext("2d");a.fillStyle="#cfcbc3",a.fillRect(0,0,256,256);for(let x=0;x<256;x++)a.fillStyle=x%4?"#ffffff30":"#29160555",a.fillRect(x,0,1,256),a.fillRect(0,x,256,1);for(let x=0;x<9e3;x++)a.fillStyle=x%2?"#27150840":"#ffffff55",a.fillRect(Math.random()*256,Math.random()*256,1,4);let l=new In(o);l.wrapS=l.wrapT=zt,l.repeat.set(4,2);let c=x=>new Pt({color:x,map:l,bumpMap:l,bumpScale:.002}),u=c(15185525),d=c(11615017),f=As(13535546);for(let x of[-1,1])ai(i,new nn(1,.12,.14),t,0,.06).rotation.y=x*.8;ai(e,new nn(.15,1.68,.16),t,0,.84),ai(e,new nn(1.55,.12,.12),t,0,1.36);function p(x,m,h,b){let v=new qi(m.map(([C,E])=>new be(C,E)),64),y=v.attributes.position;for(let C=0;C<y.count;C++){let E=Math.atan2(y.getX(C),y.getZ(C)),A=y.getY(C),R=1+.019*Math.sin(E*15+A*6)+.012*Math.cos(E*23-A*11);y.setXYZ(C,y.getX(C)*R,A+.006*Math.sin(E*7),y.getZ(C)*R*b)}v.computeVertexNormals(),ai(e,v,x,0,h)}p(u,[[0,0],[.23,.02],[.26,.19],[.278,.4],[.31,.63],[.27,.72],[0,.78]],.75,.76),p(d,[[.29,0],[.32,.13],[.35,.26],[.38,.38],[.3,.46],[.16,.49]],1.02,.77),p(u,[[0,0],[.14,.035],[.185,.14],[.18,.32],[.13,.39],[.06,.41],[0,.42]],1.52,.91);for(let x of[1.49,1.52,1.55])ol(e,d,x,.204-(x-1.49),.039);for(let x of[.83,.88,1.04])ol(e,n,x,x>1?.31:.27,.048).scale.z=.81;for(let x of[-1,1]){for(let[m,h,b,v]of[[.485,.132,.34,u],[.37,.159,.15,d],[.44,.162,.025,f],[.604,.14,.059,n],[.645,.143,.014,r]]){let y=ol(e,v,1.36,h,b);y.position.x=x*m,y.rotation.z=Math.PI/2}for(let m of[-1,1]){Es(e,s,x*.07,1.765,.154,.012,.04,.011).rotation.z=m*.76;for(let h=0;h<8;h++)Es(e,r,x*(.182+h*.01),1.13+h*.038,.208+h*.0018,.004,.018,.006).rotation.z=m*.9}}for(let x=-4;x<=4;x++)Es(e,s,x*.019,1.664+x*x*.0016,.17-x*x*.0013,.004,.013,.006).rotation.z=.35;for(let[x,m,h]of[[.219,.274,n],[.184,.287,u],[.082,.3,d]])ai(e,new nn(x,x,.022),h,0,1.278,m).rotation.z=Math.PI/4;for(let x=0;x<4;x++)for(let m=-4;m<=4;m++){let h=(x+.5)*Math.PI/2;Es(e,r,.099*Math.cos(h)-m*.021*Math.sin(h),1.278+.099*Math.sin(h)+m*.021*Math.cos(h),.288,.003,.007,.003).rotation.z=h}let g=[f,r,As(9984032)];for(let x=0;x<360;x++){let m=x*2.4,h=x%2?1:-1,b=.065+Math.random()*.13,v=new $t(.001,.004,b,4);x<180?ai(e,v,g[x%3],.21*Math.sin(m),.79-b*.34,.15*Math.cos(m)).rotation.z=.4*Math.sin(m):ai(e,v,g[x%3],h*(.64+b*.36),1.36+.109*Math.sin(m),.102*Math.cos(m)).rotation.z=-h*(1.64+.32*Math.sin(m))}return Mf(e),e}var ux=24;function _f(i,e,t,n=[]){let r=new wr(t.map(([m,h,b])=>new U(m,h,b)),!1,"catmullrom",.43),s=[],o=[],a=[],l=[],c=ux,u=(t.length-1)*6,d=new U(1,0,0),f=new U,p=new U,g=m=>Math.sign(m)*Math.abs(m)**.76;for(let m=0;m<=u;m++){let h=m/u,b=r.getPoint(h),v=r.getTangent(Math.min(h,1-12/u));p.crossVectors(v,d).normalize(),f.crossVectors(p,v).normalize();let y=Math.min(Math.floor(m/6),t.length-2),C=A=>Hn.lerp(t[y][A],t[y+1][A],m/6-y),E=0;for(let A of n)E+=Math.exp(-(((h-A)*u/1.15)**2));for(let A=0;A<c;A++){let R=A*2*Math.PI/c,M=g(Math.cos(R)),_=g(Math.sin(R)),T=b.clone().addScaledVector(f,M*C(3)*(1-.06*E)).addScaledVector(p,_*C(4)*(1-.11*E));s.push(T.x/1e3,T.y/1e3,T.z/1e3);let k=(1-.49*Math.abs(M)**6)*(1-.42*E)*(.65+.35*Math.min(1,h*5));if(l.push(k,k,k),a.push(A/c,h*1.8),m<u){let L=m*c+A,F=m*c+(A+1)%c;o.push(L,F,L+c,F,F+c,L+c)}}}let x=new at;return x.setAttribute("position",new Ve(s,3)),x.setAttribute("uv",new Ve(a,2)),x.setAttribute("color",new Ve(l,3)),x.setIndex(o),x.computeVertexNormals(),ai(i,x,e)}function p2(){let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d"),t=e.createImageData(256,256),n=913;for(let s=0;s<t.data.length;s+=4){n=Math.imul(n,1664525)+1013904223>>>0;let o=135+(n>>>25)*.9;t.data.set([o,o,o,255],s)}e.putImageData(t,0,0);let r=new In(i);return r.wrapS=r.wrapT=zt,r.anisotropy=4,r}function dx(i){let e=p2(),t=(m,h=!1)=>new Pt({color:m,vertexColors:h,map:e,bumpMap:e,bumpScale:55e-5,roughness:.69}),n=t(7750957,!0),r=t(5779743,!0),s=t(9458227),o=t(3480597),a=t(4728604),l=new Pt({color:13014866,metalness:.6,roughness:.42}),c=As(13738858);_f(i,r,[[-31,-85,44,1,1],[-24,-72,36,40,34],[-15,-58,28,48,37],[-5,-45,18,55,39],[0,-33,10,59,36],[0,-25,3,55,24],[0,-21,0,1,1]],[.34,.41]);let u=[];for(let m=0;m<4;m++){let h=new gt;i.add(h),u.push(h),h.position.set([.043,.013,-.016,-.043][m],-.029,.026);let b=[15.2,15.6,14.6,12.8][m],v=[1,1.04,.985,.9][m];h.scale.set(1,v,v);let y=_f(h,n,[[0,-22,-9,1,1],[0,-12,2,b,19],[0,4,10,b,18],[0,22,12,b,16],[0,42,10,b,16],[0,56,3,b,15],[0,63,-12,b*.97,14],[0,65,-29,b*.94,14],[0,59,-47,b*.93,13],[0,45,-58,b*.89,13],[0,32,-61,b*.78,11],[0,25,-61,b*.52,7],[0,22,-61,b*.3,4],[0,21,-61,0,0]],[.27,.32,.51,.555,.72]),C=new gt;h.add(C);let E=y.geometry.attributes.position,A=R=>new U().fromBufferAttribute(E,R*ux+20);for(let R=12;R<47;R+=3){let M=A(R),_=A(R+1).sub(A(R-1));Es(C,c,M.x,M.y,M.z,75e-5,_.length()*.44,75e-5).quaternion.setFromUnitVectors(new U(0,1,0),_.normalize())}Mf(C)}let d=new gt;i.add(d),d.position.set(.025,-.04,-.016),_f(d,n,[[-16,-8,12,0,0],[1,0,2,27,25],[17,14,-9,24,22],[25,34,-16,20,20],[25,54,-24,19,18],[17,72,-31,18,17],[5,82,-31,17,16],[-6,85,-28,16,15],[-14,86,-23,13,13],[-18,86,-20,9,9],[-20,86,-18.5,5,5],[-21,86,-17.75,0,0]],[.27,.38,.43]);let f=new gt;i.parent.add(f),ol(f,a,-.67,.045,1.32,.113);for(let[m,h,b,v]of[[-.083,.063,.112,s],[-.03,.065,.012,o],[-.137,.069,.014,o],[-.047,.064,.003,o],[-.118,.064,.003,o],[-.08,.065,.042,a],[-.082,.066,.026,s],[-.181,.063,.066,a],[-.214,.067,.01,o],[-.239,.065,.04,s],[-.26,.067,.008,o]])ol(f,v,m,h,b);for(let m=0;m<48;m++){let h=m*Math.PI/24;for(let b of[-.041,-.125])Es(f,c,.063*Math.sin(h),b,.063*Math.cos(h),.0027,85e-5,.0011).rotation.y=h;if(m%6===0)for(let[b,v,y]of[[.066,.0075,o],[.067,.0056,l]])Es(f,y,b*Math.sin(h),-.082,b*Math.cos(h),v,v,.0026).rotation.y=h}Mf(f);let p=new U(0,-1,0),g=new U,x=new U(-.022,-.053,.031);return m=>{f.position.copy(x).applyQuaternion(i.quaternion).add(i.position),g.set(.47,-.52,-.17).sub(f.position),f.quaternion.setFromUnitVectors(p,g.normalize()),u.forEach((h,b)=>h.rotation.x=(1-m)*(.055+b*.025)),d.rotation.x=.09*(1-m)}}var Tn=[-3.7,1.45,6.5,-3.7,8.12],wf=[{name:"Sweep",duration:670,side:1,lift:0,impact:.39,ready:[.46,-.04,-.64,.8,.35,.48],touch:[.92,2.05,.04],finish:[-.29,-.1,-.69,1.4,2.8,.18]},{name:"Rise",duration:790,side:-1,lift:-1,impact:.43,ready:[-.16,-.35,-.7,-.65,2.35,-.45],touch:[-.55,1.31,.43],finish:[.28,.19,-.64,-.44,.86,1.18]},{name:"Drop",duration:930,side:0,lift:1,impact:.52,ready:[.12,.26,-.57,.08,.48,1.79],touch:[.13,1.53,-.39],finish:[-.045,-.32,-.68,.25,1.85,-1.04]}];function hx(i,e,t,n,r,s,o,a){let l=new gt,c=new gt,u=new gt,d=new gt;l.position.set(Tn[0],0,Tn[2]),i.add(l,e),e.add(c),c.add(u),u.add(d);let f=new ri(16770508,2.3,2.7);f.position.set(-.4,1.87,1.34),l.add(f);let p=cx(l),g=dx(u);c.visible=!1;let x=new gt;l.add(x);let m=new nn(.005,.047,.006),h=new Mn(.007,5,4),b=new dt({color:16768928}),v=new dt({color:13273149});for(let D=0;D<42;D++)x.add(new Qe(D%3?m:h,D%2?b:v));x.visible=!1;let y=document.createElement("div");y.id="trial",y.hidden=!0,y.innerHTML=`<div><small>Item testing</small><strong></strong>
 <span class="assessment"><label for="testingProgress">Testing progress</label><b></b>
 <progress id="testingProgress" max="3"></progress></span>
 <output aria-live="polite"></output><span class="range"></span></div>
 <footer><button id="cycle">Next item</button><button class="primary" id="swing">Sweep \xB7 Space</button><button id="rise">Rise \xB7 R</button><button id="drop">Drop \xB7 F</button><button id="leaveTrial">Leave</button></footer>`,t.append(y);let C=D=>y.querySelector("#"+D),E=y.querySelector("output"),A=y.querySelector("progress"),R=y.querySelector(".range"),M=()=>"Assessment complete \xB7 "+L[F].quality+" \xB7 Practice freely",_=!1,T=null,k=["swing","rise","drop"].map(C),L=[],F=0,B=0,N=0,V=null,O=!1,Q=wf[0],re=0;function W(){d.traverse(D=>{D.isMesh&&(D.geometry.dispose(),D.material.map?.image instanceof HTMLCanvasElement&&D.material.map.dispose(),D.material.dispose())}),d.clear(),T=null,_=!1,p.position.y=0,p.scale.y=1,p.rotation.set(0,0,0),x.visible=c.visible=!1,V=null,k.forEach(D=>D.classList.remove("acting")),y.ariaBusy="false",O=!1}function ge(){A.value=B,y.querySelector(".assessment").classList.toggle("complete",B===3),y.querySelector("label").textContent=B===3?"\u2713 Tested":"Testing progress",y.querySelector("b").textContent=Math.round(B/3*100)+"%"}function pe(){W();let D=L[F];if(B=So(D),R.textContent="",ge(),C("cycle").hidden=L.length<2,k.forEach(q=>q.hidden=!D),y.querySelector(".assessment").hidden=!D,y.querySelector("strong").textContent=D?D.name+" \xB7 Tier "+D.tier+" \xB7 #"+D.id:"The straw knight",E.textContent=D?B===3?M():B?"Assessment in progress\u2026":"Choose an action or tap the scene.":"Forge a piece and bring it here to test.",!D)return;let{frame:w,size:Y}=xf(D,n,r),z=[.83,.71,1,.53,.72][D.type]??.78;w.scale.setScalar(z/Y.x),w.position.x=z*[.35,.29,.19,.27,.29][D.type],N=w.position.x+z*.47,d.add(w),re=performance.now(),c.visible=!0}function ee(){W(),y.hidden=!0,t.classList.remove("testing"),L=[]}function ne(D=0){if(L.length){if(V!==null){_&&(T=D);return}T=null,Q=wf[D],V=performance.now(),k.forEach((w,Y)=>w.classList.toggle("acting",Y===D)),y.ariaBusy="true",O=!1,B<3&&(E.textContent=Q.name+"\u2026"),o(!1,D)}}C("leaveTrial").onclick=ee,k.forEach((D,w)=>D.onclick=()=>ne(w)),C("cycle").onclick=()=>{L.length&&(F=(F+1)%L.length,pe())};let Me=D=>Hn.smoothstep(D,0,1),ue=new U,we=new U,Pe=new U,_e=new pn,fe=new pn,ve=new _n;return{get active(){return!y.hidden},leave:ee,swing:ne,enter(D){let w=s();w&&(L=w.items.filter(Y=>Y.id&&Y.parts),F=Math.max(0,L.findIndex(Y=>Y.id===(D??w.equipped))),y.hidden=!1,t.classList.add("testing"),pe())},update(D){if(y.hidden||!L.length)return;let{duration:w,side:Y,lift:z,name:q,impact:$,ready:te,touch:Z,finish:I}=Q,S=Math.hypot(e.position.x-Tn[0],e.position.z-Tn[2]),H=S<=1.74+N*.32,ie=(H?"In range":"Move closer")+" \xB7 "+S.toFixed(1)+" m \xB7 "+(matchMedia("(pointer:coarse)").matches?"Drag stick":"WASD")+" to move";R.textContent!==ie&&(R.textContent=ie),R.classList.toggle("far",!H);let ce=V===null?0:Math.min(1,Math.max(0,(D-V)/w));if(!_&&ce>=$)if(_=!0,V=D-$*w,ce=$,O=H,O){let Ee=B===2;B<3&&(L[F].trialHits=++B,a(),ge()),E.textContent=B===3?M():q+" strike \xB7 Assessment in progress\u2026",o(!0,wf.indexOf(Q),Ee)}else E.textContent=B===3?M():"Out of range \xB7 Move closer";let se=D*.0023,Ae=Me((D-re)/360),K=Math.min(.31,.31*e.aspect);u.position.set(K+.006*Math.sin(se),-.162+.009*Math.cos(se),-.72),u.rotation.set(.04,.32+.02*Math.cos(se),1.54+.025*Math.sin(se),"YXZ");let de=Me(ce/($-.18)),Ie=Me((ce-$+.18)/.18),he=Me((ce-$-.045)/.205),ye=Me((ce-$-.25)/(.75-$)),Ue=de*(1-ye);if(Ue>0){let Ee=Math.min(1,e.aspect+.18);ue.set(te[0]*Ee,te[1],te[2]),fe.setFromEuler(ve.set(te[3],te[4],te[5],"YXZ")),_e.setFromEuler(ve.set(Z[0],Z[1],Z[2],"YXZ")),Pe.set(Tn[0],1.28,Tn[2]+.31),e.worldToLocal(Pe),Pe.z=Math.max(Pe.z,-(1.43+N*.32)),we.set(-N,0,0).applyQuaternion(_e),ue.lerp(Pe.add(we),Ie),fe.slerp(_e,Ie),Pe.set(I[0]*Ee,I[1],I[2]),ue.lerp(Pe,he),fe.slerp(_e.setFromEuler(ve.set(I[3],I[4],I[5],"YXZ")),he),u.position.lerp(ue,Ue),u.quaternion.slerp(fe,Ue)}if(u.position.y-=.32*(1-Ae)*(1-Ue),g(.3+.65*Ue+.05*Math.sin(se)),O){let Ee=Math.min(1,(ce-$)/(1-$)),Se=Math.sin(Ee*10)*(1-Ee)**2;p.rotation.set(-(.1+.06*z)*Se,-Y*.26*Se,Y*.085*Se),p.position.y=-z*.12*Se,p.scale.y=1-Math.max(z,0)*.045*Se,u.position.z+=.08*Se,x.visible=Ee<1,x.children.forEach((Xe,He)=>{Xe.position.set(Ee*(.55*Math.sin(He*7)-Y*.47),1.28+Ee*(.98+Math.cos(He*7)-z*.68)-1.64*Ee*Ee,.32+Ee*(He%7)*.093),Xe.rotation.set(Ee*11,He,He+Ee*9),Xe.scale.setScalar(1-Ee)})}ce>=1&&(V=null,k.forEach(Ee=>Ee.classList.remove("acting")),y.ariaBusy="false",O=_=!1,T!==null&&ne(T))}}}function m2(i){let e=i.createBuffer(1,Math.ceil(i.sampleRate*.32),i.sampleRate),t=e.getChannelData(0),n=.075+Math.random()*.035,r=0,s=0,o=0,a=0,l=0,c=g=>1-Math.exp(-Math.PI*2*g/i.sampleRate),u=c(174+Math.random()*68),d=c(126),f=c(470+Math.random()*100);for(let g=0;g<t.length;g++){let x=g/i.sampleRate,m=Math.random()*2-1;r+=(m-r)*u,s+=(r-s)*d,o+=(m-o)*f,a+=(o-a)*f;let h=(1-Math.exp(-x*74))*Math.exp(-x*17),b=Math.exp(-(((x-n)/.054)**2)),v=Math.min(1,x/.01,(t.length-g-1)/(.045*i.sampleRate));t[g]=v*(s*(h*2.5+.48*b)+(a-r)*(.19*b+.34*h)),l=Math.max(l,Math.abs(t[g]))}let p=(.057+Math.random()*.012)/l;for(let g=0;g<t.length;g++)t[g]*=p;return e}function fx(i){let e,t,n,r=0,s=0,o,a,l,c=18,u=9,d=[],f,p,g=6;function x(){if(!i()||!window.AudioContext)return;if(e){e.state==="suspended"&&e.resume();return}e=new AudioContext;let v=e.createBuffer(1,e.sampleRate*7,e.sampleRate),y=v.getChannelData(0),C=e.createBuffer(1,v.length,e.sampleRate),E=C.getChannelData(0),A=0,R=0;for(let F=0;F<y.length;F++){let B=Math.random()*2-1;Math.random()<69e-6&&(R=.25+Math.random()*.62),R*=.993,A=A*.975+B*.025,E[F]=A,y[F]=B*(.011+R)}o=e.createStereoPanner(),o.connect(e.destination),a=e.createStereoPanner(),a.connect(e.destination);function M(F,B=o){let N=e.createBufferSource();N.buffer=F,N.loop=!0;let V=e.createGain();return V.gain.value=0,N.connect(V),V.connect(B),N.start(),V}t=M(v),n=M(C);let _=e.createBiquadFilter();_.type="lowpass",_.frequency.value=510,_.Q.value=1.4,_.connect(a),l=M(C,_);for(let F=0;F<10;F++)d.push(m2(e));f=e.createGain(),f.gain.value=0,f.connect(a),p=e.createBuffer(1,e.sampleRate,e.sampleRate);let T=p.getChannelData(0),k=0,L=0;for(let F=0;F<T.length;F++){let B=F/e.sampleRate,N=B<.49?B:B-.49,V=(B<.49?107:91)+32*Math.sin(N*10)-48*N+3*Math.sin(94*N);k+=Math.PI*2*V/e.sampleRate,L=.81*L+.19*(Math.random()*2-1);let O=Math.sin(Math.PI*Math.min(1,N/.34))**2,Q=.13*Math.sin(k*2)+.21*Math.sin(k*4)+.08*Math.sin(k*5);T[F]=O*(Q*(.36+.64*Math.max(0,Math.sin(k)))+L*.34)}}function m(v=0,y=0){e&&(!v||!i()||document.hidden)&&l.gain.setTargetAtTime(0,e.currentTime,.08),e&&n.gain.setTargetAtTime(i()&&!document.hidden?y:0,e.currentTime,.11),e&&(!v||!i()||document.hidden)&&f.gain.setTargetAtTime(0,e.currentTime,.04),e&&t.gain.setTargetAtTime(i()&&!document.hidden?v:0,e.currentTime,.065)}document.addEventListener("visibilitychange",()=>m());function h(v,y,C,E,A){if(!e||(m(.045+.38/(1+v),.064*Math.max(0,Math.min(1,(3.4-v)/1.8))**2),!i()||document.hidden))return;let R=e.currentTime;function M(k,L,F){k.pan.setTargetAtTime(.81*(L*Math.cos(A)-F*Math.sin(A))/Math.max(1,Math.hypot(L,F)),R,.12)}if(M(o,-C,-3.2-E),M(a,5-C,-2-E),l.gain.setTargetAtTime((.016+.008*Math.sin(R*.48)+.005*Math.sin(R*.79))/(1+.13*Math.hypot(5-C,-2-E)),R,.32),R>c){for(let[k,L,F]of[[246,.18,3],[493,.14,2.3],[589,.073,1.6],[1011,.045,.7]]){let B=e.createOscillator(),N=e.createGain();B.frequency.value=k,N.gain.setValueAtTime(0,R),N.gain.linearRampToValueAtTime(L,R+.022),N.gain.exponentialRampToValueAtTime(1e-4,R+F),B.connect(N),N.connect(f),B.start(R),B.stop(R+F)}c=R+62+Math.random()*48}if(R>u){let k=e.createOscillator(),L=e.createGain();k.type="triangle",k.frequency.setValueAtTime(172,R),k.frequency.exponentialRampToValueAtTime(99+Math.random()*28,R+.41),L.gain.setValueAtTime(0,R),L.gain.linearRampToValueAtTime(.045,R+.11),L.gain.linearRampToValueAtTime(0,R+.49),k.connect(L),L.connect(t),k.start(),k.stop(R+.51),u=R+15+Math.random()*27}if(f.gain.setTargetAtTime(Math.max(.004,Math.min(.051,(v-4)*.006)),e.currentTime,.16),e.currentTime>=g&&v>7.5){let k=e.createBufferSource();k.buffer=p,k.playbackRate.value=.79+Math.random()*.29,k.connect(f),k.start(),g=e.currentTime+23+Math.random()*26}if(!y||R<r)return;let _=e.createBufferSource(),T=e.createStereoPanner();T.pan.value=s%2?.11:-.11,_.buffer=d[s++%d.length],_.playbackRate.value=.94+.1*Math.random(),_.connect(T).connect(e.destination),_.start(),r=R+.2}function b(v,y,C=!1){if(x(),!e||!i())return;let E=e.createBuffer(1,Math.ceil(e.sampleRate*.35),e.sampleRate),A=E.getChannelData(0),R=0;for(let _=0;_<A.length;_++){let T=_/e.sampleRate;R+=.23*(Math.random()*2-1-R);let k=Math.sin((104-y*11)*6.28*T+3*(1-Math.exp(-80*T)));A[_]=v?(k*.22+R*.45)*Math.exp(-21*T):R*.18*Math.sin(T*9)**2}let M=e.createBufferSource();if(M.buffer=E,M.playbackRate.value=1.1-y*.1,M.connect(e.destination),M.start(),C)for(let[_,T]of[392,493.88,587.33].entries()){let k=e.createOscillator(),L=e.createGain(),F=e.currentTime+.09+_*.08;k.frequency.value=T,L.gain.setValueAtTime(0,F),L.gain.linearRampToValueAtTime(.042,F+.012),L.gain.exponentialRampToValueAtTime(1e-4,F+.7),k.connect(L).connect(e.destination),k.start(F),k.stop(F+.71)}}return{start:x,volume:m,update:h,trial:b}}var Xu=class extends bi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new If(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new Gf(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new Vf(t)}),this.register(function(t){return new Wf(t)})}load(e,t,n,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Ki.extractUrlBase(e);o=Ki.resolveURL(c,this.path)}else o=Ki.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new ao(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===vx){try{o[ct.KHR_BINARY_GLTF]=new Xf(e)}catch(d){r&&r(d);return}s=JSON.parse(o[ct.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Jf(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](c);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[d.name]=d,o[d.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let d=s.extensionsUsed[u],f=s.extensionsRequired||[];switch(d){case ct.KHR_MATERIALS_UNLIT:o[d]=new Rf;break;case ct.KHR_DRACO_MESH_COMPRESSION:o[d]=new qf(s,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:o[d]=new Yf;break;case ct.KHR_MESH_QUANTIZATION:o[d]=new $f;break;default:f.indexOf(d)>=0&&a[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function g2(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ef=class{constructor(e){this.parser=e,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,u=new Ge(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],en);let d=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ha(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ri(u),c.distance=d;break;case"spot":c=new za(u),c.distance=d,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),sr(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Rf=class{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return dt}extendParams(e,t,n){let r=[];e.color=new Ge(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],en),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,lt))}return Promise.all(r)}},Cf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},If=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new be(a,a)}return Promise.all(s)}},Pf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Lf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},kf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Ge(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],en)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,lt)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},Df=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},Nf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ge().setRGB(a[0],a[1],a[2],en),Promise.all(s)}},Uf=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Ff=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ge().setRGB(a[0],a[1],a[2],en),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,lt)),Promise.all(s)}},Bf=class{constructor(e){this.parser=e,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},Of=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},zf=class{constructor(e){this.parser=e,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Hf=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Gf=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Vf=class{constructor(e){this.name=ct.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=r.byteOffset||0,c=r.byteLength||0,u=r.count,d=r.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,d,f,r.mode,r.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(u*d);return o.decodeGltfBuffer(new Uint8Array(p),u,d,f,r.mode,r.filter),p})})}else return null}},Wf=class{constructor(e){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==Xn.TRIANGLES&&c.mode!==Xn.TRIANGLE_STRIP&&c.mode!==Xn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),d=u.isGroup?u.children:[u],f=c[0].count,p=[];for(let g of d){let x=new tt,m=new U,h=new pn,b=new U(1,1,1),v=new ya(g.geometry,g.material,f);for(let y=0;y<f;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&h.fromBufferAttribute(l.ROTATION,y),l.SCALE&&b.fromBufferAttribute(l.SCALE,y),v.setMatrixAt(y,x.compose(m,h,b));for(let y in l)if(y==="_COLOR_0"){let C=l[y];v.instanceColor=new Mr(C.array,C.itemSize,C.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);St.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),p.push(v)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},vx="glTF",al=12,px={JSON:1313821514,BIN:5130562},Xf=class{constructor(e){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,al),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==vx)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-al,s=new DataView(e,al),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===px.JSON){let c=new Uint8Array(e,al+o,a);this.content=n.decode(c)}else if(l===px.BIN){let c=al+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},qf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let d=Kf[u]||u.toLowerCase();a[d]=o[u]}for(let u in e.attributes){let d=Kf[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],p=Ro[f.componentType];c[d]=p.name,l[d]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(d,f){r.decodeDracoFile(u,function(p){for(let g in p.attributes){let x=p.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}d(p)},a,c,en,f)})})}},Yf=class{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},$f=class{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}},qu=class extends Yi{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=r-t,d=(n-t)/u,f=d*d,p=f*d,g=e*c,x=g-c,m=-2*p+3*f,h=p-f,b=1-m,v=h-f+d;for(let y=0;y!==a;y++){let C=o[x+y+a],E=o[x+y+l]*u,A=o[g+y+a],R=o[g+y]*u;s[y]=b*C+v*E+m*A+h*R}return s}},x2=new pn,Zf=class extends qu{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return x2.fromArray(s).normalize().toArray(s),s}},Xn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ro={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},mx={9728:Qt,9729:fn,9984:Wc,9985:co,9986:gs,9987:si},gx={33071:pi,33648:yr,10497:zt},Sf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Kf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ir={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},v2={CUBICSPLINE:void 0,LINEAR:es,STEP:Qr},Tf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function y2(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Pt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ni})),i.DefaultMaterial}function Rs(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function sr(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function b2(i,e,t){let n=!1,r=!1,s=!1;for(let c=0,u=e.length;c<u;c++){let d=e[c];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(r=!0),d.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let d=e[c];if(n){let f=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;o.push(f)}if(r){let f=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;a.push(f)}if(s){let f=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],d=c[1],f=c[2];return n&&(i.morphAttributes.position=u),r&&(i.morphAttributes.normal=d),s&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function _2(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function M2(i){let e,t=i.extensions&&i.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Af(t.attributes):e=i.indices+":"+Af(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+Af(i.targets[n]);return e}function Af(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function jf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function w2(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var S2=new tt,Jf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new g2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);r=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&o<98?this.textureLoader=new Zt(this.options.manager):this.textureLoader=new Ga(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ao(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return Rs(s,a,r),sr(a,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())s(u,a.children[c])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){n.load(Ki.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=Sf[r.type],a=Ro[r.componentType],l=r.normalized===!0,c=new a(r.count*o);return Promise.resolve(new Dt(c,o,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=Sf[r.type],c=Ro[r.componentType],u=c.BYTES_PER_ELEMENT,d=u*l,f=r.byteOffset||0,p=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,x,m;if(p&&p!==d){let h=Math.floor(f/p),b="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+h+":"+r.count,v=t.cache.get(b);v||(x=new c(a,h*p,r.count*p/u),v=new ss(x,p/u),t.cache.add(b,v)),m=new br(v,l,f%p/u,g)}else a===null?x=new c(r.count*l):x=new c(a,f,r.count*l),m=new Dt(x,l,g);if(r.sparse!==void 0){let h=Sf.SCALAR,b=Ro[r.sparse.indices.componentType],v=r.sparse.indices.byteOffset||0,y=r.sparse.values.byteOffset||0,C=new b(o[1],v,r.sparse.count*h),E=new c(o[2],y,r.sparse.count*l);a!==null&&(m=new Dt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,R=C.length;A<R;A++){let M=C[A];if(m.setX(M,E[A*l]),l>=2&&m.setY(M,E[A*l+1]),l>=3&&m.setZ(M,E[A*l+2]),l>=4&&m.setW(M,E[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let r=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(s.samplers||{})[o.sampler]||{};return u.magFilter=mx[f.magFilter]||fn,u.minFilter=mx[f.minFilter]||si,u.wrapS=gx[f.wrapS]||zt,u.wrapT=gx[f.wrapT]||zt,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Qt&&u.minFilter!==fn,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=r.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Ht(x);m.needsUpdate=!0,f(m)}),t.load(Ki.resolveURL(d,s.path),g,void 0,p)})}).then(function(d){return c===!0&&a.revokeObjectURL(l),sr(d,o),d.userData.mimeType=o.mimeType||w2(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[ct.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ii,an.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ro,an.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(r||s||o){let a="ClonedMaterial:"+n.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Pt}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],o,a={},l=s.extensions||{},c=[];if(l[ct.KHR_MATERIALS_UNLIT]){let d=r[ct.KHR_MATERIALS_UNLIT];o=d.getMaterialType(),c.push(d.extendParams(a,s,t))}else{let d=s.pbrMetallicRoughness||{};if(a.color=new Ge(1,1,1),a.opacity=1,Array.isArray(d.baseColorFactor)){let f=d.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],en),a.opacity=f[3]}d.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",d.baseColorTexture,lt)),a.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,a.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",d.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",d.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Rt);let u=s.alphaMode||Tf.OPAQUE;if(u===Tf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Tf.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==dt&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new be(1,1),s.normalTexture.scale!==void 0)){let d=s.normalTexture.scale;a.normalScale.set(d,d)}if(s.occlusionTexture!==void 0&&o!==dt&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==dt){let d=s.emissiveFactor;a.emissive=new Ge().setRGB(d[0],d[1],d[2],en)}return s.emissiveTexture!==void 0&&o!==dt&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,lt)),Promise.all(c).then(function(){let d=new o(a);return s.name&&(d.name=s.name),sr(d,s),t.associations.set(d,{materials:e}),s.extensions&&Rs(r,d,s),d})}createUniqueName(e){let t=wt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(a){return n[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return xx(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=M2(c),d=r[u];if(d)o.push(d.promise);else{let f;c.extensions&&c.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?f=s(c):f=xx(new at,c,t),r[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?y2(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],d=[];for(let p=0,g=u.length;p<g;p++){let x=u[p],m=o[p],h,b=c[p];if(m.mode===Xn.TRIANGLES||m.mode===Xn.TRIANGLE_STRIP||m.mode===Xn.TRIANGLE_FAN||m.mode===void 0)h=s.isSkinnedMesh===!0?new xa(x,b):new Qe(x,b),h.isSkinnedMesh===!0&&h.normalizeSkinWeights(),m.mode===Xn.TRIANGLE_STRIP?h.geometry=bf(h.geometry,Za):m.mode===Xn.TRIANGLE_FAN&&(h.geometry=bf(h.geometry,po));else if(m.mode===Xn.LINES)h=new ba(x,b);else if(m.mode===Xn.LINE_STRIP)h=new ls(x,b);else if(m.mode===Xn.LINE_LOOP)h=new _a(x,b);else if(m.mode===Xn.POINTS)h=new gi(x,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(h.geometry.morphAttributes).length>0&&_2(h,s),h.name=t.createUniqueName(s.name||"mesh_"+e),sr(h,s),m.extensions&&Rs(r,h,m),t.assignFinalMaterial(h),d.push(h)}for(let p=0,g=d.length;p<g;p++)t.associations.set(d[p],{meshes:e,primitives:p});if(d.length===1)return s.extensions&&Rs(r,d[0],s),d[0];let f=new gt;s.extensions&&Rs(r,f,s),t.associations.set(f,{meshes:e});for(let p=0,g=d.length;p<g;p++)f.add(d[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Bt(Hn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new Ln(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),sr(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),o=r,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let d=o[c];if(d){a.push(d);let f=new tt;s!==null&&f.fromArray(s.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new va(a,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let d=0,f=r.channels.length;d<f;d++){let p=r.channels[d],g=r.samplers[p.sampler],x=p.target,m=x.node,h=r.parameters!==void 0?r.parameters[g.input]:g.input,b=r.parameters!==void 0?r.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",h)),l.push(this.getDependency("accessor",b)),c.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(d){let f=d[0],p=d[1],g=d[2],x=d[3],m=d[4],h=[];for(let b=0,v=f.length;b<v;b++){let y=f[b],C=p[b],E=g[b],A=x[b],R=m[b];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let M=n._createAnimationTracks(y,C,E,A,R);if(M)for(let _=0;_<M.length;_++)h.push(M[_])}return new Fa(s,void 0,h)})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=r.weights.length;l<c;l++)a.morphTargetInfluences[l]=r.weights[l]}),o})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=r.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let u=c[0],d=c[1],f=c[2];f!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(f,S2)});for(let p=0,g=d.length;p<g;p++)u.add(d[p]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(s.isBone===!0?u=new no:c.length>1?u=new gt:c.length===1?u=c[0]:u=new St,u!==c[0])for(let d=0,f=c.length;d<f;d++)u.add(c[d]);if(s.name&&(u.userData.name=s.name,u.name=o),sr(u,s),s.extensions&&Rs(n,u,s),s.matrix!==void 0){let d=new tt;d.fromArray(s.matrix),u.applyMatrix4(d)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);return r.associations.has(u)||r.associations.set(u,{}),r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new gt;n.name&&(s.name=r.createUniqueName(n.name)),sr(s,n),n.extensions&&Rs(t,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(r.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,d=l.length;u<d;u++)s.add(l[u]);let c=u=>{let d=new Map;for(let[f,p]of r.associations)(f instanceof an||f instanceof Ht)&&d.set(f,p);return u.traverse(f=>{let p=r.associations.get(f);p!=null&&d.set(f,p)}),d};return r.associations=c(s),s})}_createAnimationTracks(e,t,n,r,s){let o=[],a=e.name?e.name:e.uuid,l=[];Ir[s.path]===Ir.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Ir[s.path]){case Ir.weights:c=xi;break;case Ir.rotation:c=vi;break;case Ir.translation:case Ir.scale:c=yi;break;default:n.itemSize===1?c=xi:c=yi;break}let u=r.interpolation!==void 0?v2[r.interpolation]:es,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let g=new c(l[f]+"."+Ir[s.path],t.array,d,u);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=jf(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof vi?Zf:qu;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function T2(i,e,t){let n=e.attributes,r=new tn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(r.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),a.normalized){let u=jf(Ro[a.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new U,l=new U;for(let c=0,u=s.length;c<u;c++){let d=s[c];if(d.POSITION!==void 0){let f=t.json.accessors[d.POSITION],p=f.min,g=f.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),f.normalized){let x=jf(Ro[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}i.boundingBox=r;let o=new bn;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function xx(i,e,t){let n=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Kf[o]||o.toLowerCase();a in i.attributes||r.push(s(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});r.push(o)}return ut.workingColorSpace!==en&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),sr(i,e),T2(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?b2(i,e.targets,t):i})}function yx(i,e,t){let n=new Zt;function r(c){let u=n.load("textures/"+c+".jpg");return u.wrapS=u.wrapT=zt,u.anisotropy=4,u}t.normalMap=r("wood_normal"),t.normalScale.setScalar(.68),t.roughnessMap=r("wood_rough"),t.bumpMap=null;let s=r("rock_ao");s.channel=0;let o=new Pt({vertexColors:!0,map:r("rock_diff"),normalMap:r("rock_nor_gl"),roughnessMap:r("rock_rough"),aoMap:s,aoMapIntensity:.86});o.map.colorSpace=lt;let a=new Pt({vertexColors:!0,roughness:.44}),l=new Pt({vertexColors:!0,roughness:1,bumpMap:o.map,bumpScale:.002});new Xu().load("textures/workshop.glb",({scene:c})=>{c.traverse(u=>{u instanceof Qe&&(u.material=u.name==="Gritstone"?o:u.name==="Clay"?a:l)}),i.add(c),e.visible=!1},void 0,()=>console.warn("Workshop masonry unavailable, retaining iron hood"))}function bx({box:i,cyl:e,piece:t,timber:n,metal:r,iron:s,beam:o,oak:a,brick:l,rand:c,software:u,lit:d,halo:f}){let p=Math.PI;for(let m of[-1,1]){for(let h of[-4.24,4.26])for(let b of[m*1.74,m*5]){let v=Math.abs(b)>3?-m:m;i(b+v*.54,2.85,h,.168,1.42,.156,n,o,.014,0,-v*.79),i(b,3.34,h,.154,.149,.39,n,a,.012);for(let y of[2.48,3.26])e(b,y,h,.027,.027,.29,n,a,p/2,0,9)}for(let h of[2])i(m*4.94,1.69,h,.185,3.39,.17,n,o,.012),i(m*4.51,2.82,h,.16,1.36,.14,n,o,.012,0,m*.78);for(let h=0;h<8;h++)i(m*(1.99+h*.178),1.21,4.47,.173,2.34,.081,n,h%3?o:a,.008);for(let h of[.42,1.98]){i(m*2.56,h,4.53,1.48,.104,.052,r,s,.009),e(m*1.82,h,4.52,.048,.048,.25);for(let b=0;b<6;b++)e(m*(1.99+.223*b),h,4.57,.023,.023,.036,r,8615015,p/2,0,8)}if(i(m*2.61,1.18,4.54,.124,1.86,.058,n,o,.009,0,-m*.72),m<0)for(let h of[1.08,2.96])i(3.36,h,-4.29,3.31,.155,.28,n,o,.013),i(5,h,-2.14,.28,.155,4.12,n,o,.013);i(3.33+m*.87,2.01,-4.29,.093,1.87,.14,n,o,.008),i(5,2.01,-2.12+m*.96,.13,1.87,.105,n,o,.009)}for(let m=0;m<17;m++){let h=1.92+m*.18;i(h,2.69,-4.26,.023,.48,.029,r,s,0,0,m%2?.39:-.39)}i(3.35,2.46,-4.29,3.28,.067,.13,n,o);for(let m of[1.52,2.12]){i(4.78,m,1.64,.42,.118,2.91,n,a,.012);for(let h of[.44,2.78])i(4.81,m-.18,h,.067,.41,.088,n,o,.007,0,-.81)}let g=new Ot(1.74,1.38,36,26),x=g.attributes.position;for(let m=0;m<x.count;m++){let h=x.getX(m),b=x.getY(m),v=Math.max(0,Math.abs(h)-.56);x.setXYZ(m,Math.sign(h)*(Math.min(.56,Math.abs(h))+.09*Math.sin(v*5))+.009*Math.cos(27*b),.74-v*.84+.015*Math.sin(21*h+2*Math.sin(b*5))+.007*Math.sin(39*b+5*h),-b+.022*Math.sin(9*h))}if(g.computeVertexNormals(),t(g,l,3625042,4.29,0,1.56),!u){for(let m of[-1,1]){let h=m*1.52,b=-2.04;for(let v=0;v<12;v++)t(new rn(.041,.009,5,12).scale(.78,1.55,1),r,s,h,3.17-v*.102,b,0,v%2?1.48:.14);t(new rn(.081,.014,7,18,4.85),r,s,h,1.905,b,0,.33,1.57)}for(let m of[-1,1]){for(let h=0;h<4;h++)i(4.11,.09+h*.119,2.9+m*.29,.92,.11,.04,n,o,.006),i(4.11+m*.44,.09+h*.119,2.9,.05,.11,.56,n,a,.006);for(let h of[-1,1]){i(4.11+m*.39,.27,2.9+h*.323,.076,.53,.038,n,a,.006);for(let b of[.09,.45])e(4.11+m*.39,b,2.9+h*.345,.014,.014,.014,r,s,p/2,0,7)}}for(let m=0;m<18;m++)t(new rn(.221+m*.003,.013,5,28),n,m%2?a:o,3.59,.027+m*.023,-3.45,p/2);for(let m=0;m<16;m++){let h=m*p/8;i(3.59+.25*Math.sin(h),.22,-3.45+.25*Math.cos(h),.016,.44,.019,n,a,0,h,0,.13)}for(let m of[3.92,4.05,4.17]){let h=.11+c()*.14;e(m,.94+h/2,-3.4,.033,.041,h,l,16505244),e(m,.965+h,-3.4,.001,.014,.057,d,16767107),f(m,.965+h,-3.4,.24,16758360,.46)}}}function _x(i,e){let t={value:0};for(let[o,a]of[[2.18,.68],[3.26,1.37],[4.5,.72]]){let l=new Qe(new Ot(1,1),new Gt({side:Rt,transparent:!0,depthWrite:!1,blending:Ji,uniforms:{origin:{value:o},width:{value:a},time:t},vertexShader:`uniform float origin,width; varying vec2 v; varying float fade;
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
       }`}));l.frustumCulled=!1,i.add(l)}let n=new at,r=new Ve(new Float32Array(72),3);n.setAttribute("position",r);let s=new gi(n,new ii({size:.59,map:e,transparent:!0,opacity:.12,color:11773082,depthWrite:!1}));return s.frustumCulled=!1,i.add(s),o=>{t.value=o;for(let a=0;a<24;a++){let l=(o*.39+a*.618)%1;r.setXYZ(a,(1-l*.64)*.75*Math.sin(a*5)+.1*Math.sin(o+l*7),1.02+l*1.34,-3.08-.31*l)}r.needsUpdate=!0}}function Mx({shadow:i,piece:e,software:t,box:n,cyl:r,timber:s,beam:o,oak:a,metal:l,iron:c,brick:u,brass:d,lump:f,rand:p}){let g=Math.PI;function x(h,b){i(h,b,3.6,1.95);for(let v of[-1,1]){for(let y of[-1,1])n(h+.96*v,.43,b+y*.31,.125,.86,.125,s,o,.01),i(h+.96*v,b+y*.31,.51,.51);n(h,.73,b+v*.32,2.16,.17,.09,s,o),n(h+.96*v,.28,b,.1,.12,.81)}for(let v of[-1,1]){n(h+.731*v,.52,b,.082,.76,.094,s,o,.009,0,v*.72);for(let y=-2;y<=2;y++)r(h+.96*v,.932,b+y*.193,.013,.014,.005,l,c,0,0,8)}n(h,.22,b,2.11,.1,.11);for(let v=-2;v<=2;v++)n(h,.87,b+v*.193,2.32,.125,.19,s,a,.009);for(let v of[-1,1])r(h+.96*v,.74,b+.38,.025,.025,.04,l,c,g/2)}function m(h,b,v=1){if(i(h,b,1.46*v,1.46*v),!t){for(let y=0;y<20;y++){let C=new Sr;C.moveTo(.36,0),C.bezierCurveTo(.45,.28,.45,.64,.36,.92),C.lineTo(.336,.92),C.bezierCurveTo(.426,.64,.426,.28,.336,0),C.closePath();let E=C.getPoints(5).map(R=>R.multiplyScalar(v)),A=new qi(E,2,y*g/10,g/10-.006);e(A,s,[10777161,12158553,9856061,9066292,11631700][y%5],h,0,b)}for(let[y,C]of[[.09,.386],[.36,.428],[.57,.428],[.83,.386]]){r(h,y*v,b,(C+.011)*v,(C+.011)*v,.048*v,l,c,0,0,40);for(let E=0;E<10;E++)e(new ds(.014*v),l,8681063,h+v*(C+.01)*Math.cos(.628*E),y*v,b+v*(C+.01)*Math.sin(.628*E))}for(let y=-3;y<=3;y++)n(h+y*.095*v,.91*v,b,.093*v,.029*v,2*v*Math.sqrt(.335**2-(y*.095)**2),s,o,.004);return}r(h,.23*v,b,.434*v,.369*v,.46*v,s,o,0,0,14),r(h,.69*v,b,.37*v,.434*v,.46*v,s,a,0,0,14);for(let y of[.09,.36,.57,.84]){let C=(y>.2&&y<.7?.438:.398)*v;r(h,y*v,b,C,C,.062*v,l,c,0,0,14)}r(h,.923*v,b,.357*v,.357*v,.02,s,o)}x(-3.25,-3.65),x(3.25,-3.65),m(-4.45,-2.74),m(-4.34,-1.78,.84),x(3.73,2.9),n(3.73,.942,2.9,2.21,.014,.85,u,6104348);for(let h of[2.5,3.3])n(3.73,.952,h,2.2,.006,.014,l,d);for(let h of[1.52,2.12])n(4.99,h,1.63,.1,.125,2.95,s,o);n(-4.57,.87,.54,.78,.125,1.24,s,a);for(let h of[-4.83,-4.31])for(let b of[.04,1.05])n(h,.42,b,.09,.85,.09,s,o);n(-4.57,.65,.54,.75,.15,1.13,s,o);for(let h=0;h<4;h++)for(let b=0;b<5-h;b++){let v=-4.1+b*.19+h*.09,y=-3.53+p()*.15;r(v,1.02+h*.16,y,.097,.094,.67,s,o,g/2,0,9),r(v,1.02+h*.16,y+.338,.082,.082,.01,s,13345139,g/2,0,9)}for(let h of[-1,1])n(-2.76+h*.38,1.06,-3.61,.049,.26,.74),n(-2.76,1.06,-3.61+h*.36,.8,.26,.045);for(let h=0;h<35;h++)f(-3.03+p()*.54,1.19+p()*.1,-3.87+p()*.51,.104,.113,.098,u,p()<.5?3289907:6841185);for(let h=0;h<3;h++)n(-3.05,1.92+h*.33,-4.17,2.12,.137,.081,s,o);for(let h=0;h<7;h++){let b=-3.96+h*.282,v=1.95+p()*.25;r(b,v,-4.03,.022,.025,.7,s,a),n(b,v+.31,-4.03,.216,.131,.12,l,c,.015),r(b,2.25,-4.07,.015,.015,.19,l,d,g/2)}}function cl(i){return()=>(i=i*16807%2147483647,i/2147483647)}function ll(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"));let r=new In(n);return r.wrapS=r.wrapT=zt,r.anisotropy=4,r}function wx(){let i=cl(321),e=Float32Array.from({length:65536},()=>i()-.5);function t(d,f,p){d*=p,f*=p;let g=Math.floor(d),x=Math.floor(f),m=g&p-1,h=g+1&p-1,b=(x&p-1)*256,v=(x+1&p-1)*256;return d-=g,f-=x,d=d*d*(3-2*d),f=f*f*(3-2*f),(e[m+b]*(1-d)+e[h+b]*d)*(1-f)+(e[m+v]*(1-d)+e[h+v]*d)*f}let n=ll(512,512,d=>{let f=d.createImageData(512,512);for(let p=0;p<512*512;p++){let g=p%512/512,x=(p>>9)/512,m=t(g,x,4)*.4+t(g,x,8)*.3+t(g,x,16)*.19,h=t(g,x,32)*.2+t(g,x,64)*.16+t(g,x,128)*.22,v=(.68+m+h+t(g,x,256)*.27+(i()-.5)*.27)*255;f.data.set([v,v,v,255],p*4)}d.putImageData(f,0,0);for(let p=0;p<3300;p++){d.strokeStyle=i()<.5?"#140d0744":"#fff5dc27",d.lineWidth=i()*1.4;let g=i()*512,x=i()*512;d.beginPath(),d.moveTo(g,x),d.lineTo(g+4*i(),x+(i()-.5)*3),d.stroke()}}),r=new Pt({roughness:.84,vertexColors:!0}),s=new Pt({map:n,bumpMap:n,bumpScale:.004,roughness:.92,vertexColors:!0}),o=new Pt({bumpMap:n,bumpScale:.0015,roughnessMap:n,roughness:.69,metalness:.74,vertexColors:!0}),a=new hs({vertexColors:!0}),l=new dt({vertexColors:!0}),c=ll(128,128,d=>{let f=d.createRadialGradient(64,64,0,64,64,64);f.addColorStop(0,"#000f"),f.addColorStop(.46,"#000b"),f.addColorStop(1,"#0000"),d.fillStyle=f,d.fillRect(0,0,128,128)}),u=ll(128,128,d=>{let f=d.createRadialGradient(64,64,0,64,64,64);for(let[p,g]of[[0,1],[.12,.65],[.36,.21],[.66,.06],[1,0]])f.addColorStop(p,"rgba(255,255,255,"+g+")");d.fillStyle=f,d.fillRect(0,0,128,128)});return{timber:r,brick:s,metal:o,flat:a,lit:l,shade:c,glow:u}}function Sx(i,e,t,n){let r={value:0},s=new Gt({transparent:!0,depthWrite:!1,blending:Ji,side:Rt,uniforms:{time:r},vertexShader:"varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 q;uniform float time;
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
 `});for(let o=0;o<3;o++){let a=new Qe(new Ot(1.65-o*.22,1.1-o*.23),s);a.position.set(e+.07*o,t+.55-o*.115,n+o*.19),a.rotation.y=(o-1)*.37,i.add(a)}return r}function Tx(i,e,t){let n=cl(117),r=Math.PI*2,s=Math.PI,o=new Zt().load("textures/vale.png");o.colorSpace=lt,o.wrapS=yr,o.repeat.x=4;let a=new Qe(new $t(48,48,25,96,1,!0),new dt({map:o,side:Kt,fog:!1}));a.renderOrder=12,a.position.y=2.1,i.add(a);let l=new Qe(new Mn(63,32,24),new dt({color:11121076,side:Kt,fog:!1}));l.renderOrder=13,i.add(l);let c=new Zt().load("textures/oak.png");c.colorSpace=lt;for(let[M,_,T]of[[-9,9,10],[10.5,13,12],[15,4,14],[-7,-13,14],[8,-14,11],[-12,-4,9],[-17,16,15],[5,21,16],[-5,19,11],[16,-11,14],[-19,6,15]]){let k=new Qe(new Ot(T,T),new dt({map:c,transparent:!1,alphaTest:.44,side:Rt,color:14341311}));k.renderOrder=9,k.position.set(M,T*.47,_),k.rotation.y=Math.atan2(-M,4-_),i.add(k)}let u=ll(1024,1024,M=>{M.fillStyle="#fff",M.fillRect(0,0,1024,1024),M.translate(512,512),M.scale(16,16);function _(T,k,L,F,B,N,V=0){M.save(),M.translate(T,k),M.rotate(V),M.filter="blur("+N+"px)",M.fillStyle="rgba(0,0,0,"+B+")",M.fillRect(-L/2,-F/2,L,F),M.restore()}_(0,1,10.7,10,.42,5),_(-1.32,2.83,10.7,8.6,.38,2);for(let T of[-4.8,-1.68,1.68,4.8])_(T-.51,5.52,.22,3.35,.52,1,.38);for(let T of[-1,1])_(T*3.13-.22,4.74,3.6,.93,.61,2),_(T*7.58,7.86,.63,7,.72,3),_(T*4.92,0,.68,9,.62,4);_(4.04,7.58,2.34,2.62,.65,4,-.38),_(4.38,7.1,2.2,1.22,.83,4,-.36),_(0,11.8,16,.81,.76,3);for(let[T,k]of[[-11,5],[12,7],[12,-4],[-3,16],[5,16],[-2,-12],[6,-12]])_(T-.8,k+1.37,8.6,7,.74,7),_(T,k,8.4,5.6,.52,4);for(let T=0;T<550;T++){let k=n()*26-13,L=n()*27-13;Math.abs(k)<5||Math.abs(k)<7&&L>6||(M.fillStyle="rgba(0,0,0,.12)",M.beginPath(),M.ellipse(k,L,n()*.88,n()*.4,0,0,r),M.fill())}}),d=[0,1,2,3,4].map(()=>({p:[],uv:[],c:[]})),f=[e("rough_woodDiffuse"),e("plastered_wall_03Diffuse"),e("reed_roof_04Diffuse"),e("old_stone_wallDiffuse"),null],p=U,g=new p(.56,.79,.24).normalize(),x=new p,m=0;function h(M,_,T){return new p(M*Math.cos(m)+T*Math.sin(m)+x.x,_,-M*Math.sin(m)+T*Math.cos(m)+x.z)}function b(M,_,T,k,L,F,B=1,N=1,V=1){let O=d[M],Q=new p().crossVectors(k.clone().sub(T),F.clone().sub(T)).normalize(),re=.24+.92*Math.max(0,Q.dot(g))+.1*Q.y,W=new Ge(_).multiplyScalar(re*(M===2?1:.81+n()*.32)),ge=n()*.8;for(let pe of[0,1,2,0,2,3]){let ee=[T,k,L,F][pe],ne=(pe>1?V:1)*(.6+.4*Math.min(1,Math.max(0,ee.y*3)));O.p.push(ee.x,ee.y,ee.z),O.uv.push(ge+(pe===1||pe===2?B:0),pe>1?N:0),O.c.push(W.r*ne,W.g*ne,W.b*ne)}}function v(M,_,T,k,L=5){let F=_.clone().sub(M).normalize(),B=new p().crossVectors(F,Math.abs(F.y)>.92?new p(0,0,1):new p(0,1,0)).normalize(),N=new p().crossVectors(F,B),V=O=>B.clone().multiplyScalar(T*Math.cos(r*O/L)).addScaledVector(N,T*Math.sin(r*O/L));for(let O=0;O<L;O++){let Q=V(O),re=V(O+1);b(0,k,M.clone().add(Q),M.clone().add(re),_.clone().add(re),_.clone().add(Q),T*2.5,M.distanceTo(_)*.86)}}function y(M,_,T,k,L=1){x.set(M,0,_),m=k;let F=Math.round(T/.51),B=T/F;for(let N=0;N<=F;N++){let V=N===0||N===F,O=L+.065+n()*.17,Q=h(N*B,-.08,0),re=h(N*B+n()*.13-.065,O,n()*.04);v(Q,re,V?.085:.043,9860183),v(re,re.clone().add(new p(.008,.05,0)),V?.066:.031,12231556)}for(let N=0;N<Math.floor(L/.065);N++){let V;for(let O=0;O<=F*2;O++){let Q=h(O*B/2,.044+N*.065+.021*Math.sin(O*.7+N*.26)+n()*.012,.069*Math.cos(O*s/2+N*s)+n()*.015);V&&v(V,Q,.026+n()*.012,[11242086,9728341,7691850,10389102][N%4],4),V=Q}}}y(-5,4.29,3.52,0,1.13),y(1.48,4.29,3.52,0,1.13),y(-7.6,4.31,2.6,0),y(5,4.31,2.6,0),y(7.6,4.3,7.26,-s/2,.86),y(-7.6,4.3,7.26,-s/2,.86),y(-7.6,11.56,15.2,0,.89),y(5.08,-4.22,4.27,-s/2,.86),y(-1,-7.2,9,0,.83);let C=[];function E(M,_,T,k,L){x.set(M,0,_),m=T;let F=6508609,B=2.25+L,N=(Q,re,W,ge,pe,ee,ne=.074)=>v(h(Q,re,W),h(ge,pe,ee),ne,F,6);for(let Q=0;Q<4;Q++){m=T+Q*s/2;let re=Q%2?2.09:k,W=Q%2?k:2.09,ge=(pe,ee,ne,Me,ue,we,Pe,_e=1)=>b(we,Pe,h(pe,ne,ue),h(ee,ne,ue),h(ee,Me,ue),h(pe,Me,ue),(ee-pe)*.48,(Me-ne)*.48,_e);ge(-re,re,0,.46,W,3,8747370),ge(-re,re,.46,B,W,1,13747365,.32);for(let pe of[-re,-re*.46,re*.46,re])N(pe,.15,W+.01,pe+.03,B,W);for(let pe of[.42,B-.19])N(-re,pe,W+.01,re,pe,W+.01);for(let pe of[-1,1])N(re*pe,.54,W+.015,(re-.77)*pe,B-.3,W+.015,.05);if(Q%2===0){let pe=Q===0?-.62:.66;for(let ne=0;ne<7;ne++)ge(pe-.53+ne*.154,pe-.374+ne*.154,.02,1.9,W+.079,0,7230008);for(let ne of[.32,1.57,1.93])N(pe-.56,ne,W+.115,pe+.56,ne,W+.115,.044);for(let ne of[-1,1])N(pe+ne*.56,.02,W+.105,pe+ne*.56,1.96,W+.105);let ee=pe<0?1.1:-1.1;ge(ee-.43,ee+.43,.94,1.73,W+.104,4,1972498);for(let ne=-2;ne<=2;ne++)N(ee+ne*.15,.94,W+.149,ee+ne*.15,1.73,W+.149,.021);for(let ne of[.91,1.75])N(ee-.51,ne,W+.158,ee+.51,ne,W+.158,.058)}}m=T;let V=(Q,re,W)=>h(Q,B-.12+W*2.67+.054*Math.cos(Q*1.6)+.03*Math.sin(re*4),re);for(let Q of[-1,1]){let re=V(-(k+.51),2.72*Q,0),W=V(k+.51,2.72*Q,0),ge=V(1.41-k,0,1),pe=V(k-1.41,0,1);for(let[ee,ne,Me,ue]of Q===1?[[re,W,pe,ge],[W,V(k+.51,-2.72,0),pe,pe]]:[[W,re,ge,pe],[re,V(-k-.51,2.72,0),ge,ge]]){let _e=function(fe,ve){let D=ee.clone().lerp(ne,fe).lerp(ue.clone().lerp(Me,fe),ve);return D.y+=.24-.117*Math.sin(s*ve)+.035*Math.sin(D.x*4+D.z*2)*(1-ve),D},we=ee.distanceTo(ne),Pe=Math.ceil(we*3);for(let fe=0;fe<Pe;fe++){let ve=fe/Pe,D=(fe+1)/Pe,w=_e(ve,0),Y=_e(D,0);for(let $=0;$<5;$++){let te=$/5,Z=($+1)/5,I=_e(ve,te),S=_e(D,te),H=_e(D,Z),ie=_e(ve,Z),ce=d[2],se=ce.uv.length;b(2,$===4?11509884:11379854,I,S,H,ie);for(let Ae of[I,S,H,I,H,ie])ce.uv[se++]=((Ae.x-ee.x)*(ne.x-ee.x)+(Ae.z-ee.z)*(ne.z-ee.z))/we*.46,ce.uv[se++]=.08+.73*(Ae===I||Ae===S?te:Z)}let z=w.clone(),q=Y.clone();z.y-=.29,q.y-=.29,b(2,7098420,z,q,Y,w,.16,.15);for(let $=0;$<13;$++){let te=n(),Z=w.clone().lerp(Y,te),I=Z.clone();I.y-=.19+n()*.21,I.x+=n()*.09-.045,I.z+=n()*.09-.045,b(4,11046240,I,I,Z.clone().lerp(Y,.143),Z)}}v(ee.clone().add(new p(0,.26,0)),ue.clone().add(new p(0,.26,0)),.046,7820597)}}v(V(1.41-k,0,1).add(new p(0,.23,0)),V(k-1.41,0,1).add(new p(0,.23,0)),.158,10588270,8);let O=h(k*.35,B+3.02,.48);v(h(k*.35,B+1.24,.48),O,.18,7360571,8),C.push(O)}E(-3,16,s+.07,3.52,.12),E(5.4,16.1,s-.11,3.08,0),E(-11.85,6,1.45,3.3,.32),E(12.4,6,-1.46,3.66,.16),E(12.75,-4,-1.62,3.69,.02),E(4.1,-12,.09,4,.17),E(-5.22,-12.6,-.19,3.51,.04),x.set(0,0,0),m=0;for(let M=0;M<42;M++){let _=-5.46+M*.26,T=3.86+.037*Math.cos(M*.81);b(2,10453843,h(_,T,5.22),h(_+.27,T,5.22),h(_+.27,4.31,5.11),h(_,4.31,5.11),.147,.34);for(let k=0;k<13;k++){let L=_+n()*.26,F=h(L,T-.043-n()*.185,5.244);b(4,8874045,F,F,h(L+.026,T+.05,5.23),h(L,T+.05,5.23))}}x.set(4.46,0,7.07),m=-.36;for(let M of[-1,1]){let _=M*.91,T=h(_,.62,0);for(let k=0;k<24;k++){let L=(F,B)=>h(_,.62+B*Math.cos(F*r/24),B*Math.sin(F*r/24));v(L(k,.574),L(k+1,.574),.058,9069115),v(L(k,.624),L(k+1,.624),.017,3683638),k%2===0&&v(T,L(k,.57),.034,11371090)}v(h(_-.19,.62,0),h(_+.19,.62,0),.12,8872003,8),v(h(_*.66,.68,-1.01),h(_*.66,.147,2.19),.057,7360822);for(let k=0;k<5;k++){let L=.64+.133*k,F=M*(.538+k*.048);b(0,9596753,h(F,L,-.92),h(F,L,1.05),h(F+M*.04,L+.113,1.05),h(F+M*.04,L+.113,-.92),.88,.09),k<4&&b(0,9596494,h(-.565,L,M*.928),h(.565,L,M*.928),h(.62,L+.116,M*.928),h(-.62,L+.116,M*.928),.8,.08)}for(let k of[-.79,.79])v(h(.5*M,.53,k),h(.778*M,1.4,k),.046,7624254)}b(0,7951667,h(-.57,.61,-1),h(-.57,.61,1),h(.57,.61,1),h(.57,.61,-1)),v(h(-.94,.62,0),h(.94,.62,0),.082,5388072);for(let M=0;M<5900;M++){let _=n()*28-14,T=n()*26-13;if(!(Math.abs(_)<5.28&&T<4.21&&T>-4.83)&&(Math.abs(T-4.48)<.63&&Math.abs(_)>1.58||Math.abs(Math.abs(_)-7.6)<.57||Math.abs(T-11.56)<.81||Math.abs(_)>8||T<-6.8||T>11.2||T>5&&Math.abs(_)>3.4&&n()<.24)){let k=.06+n()**2*.32;for(let L=0;L<8;L++){let F=new p(_+n()*.16,-.01,T+n()*.17),B=F.clone().add(new p(.016+n()*.017,0,.014)),N=F.clone().add(new p(n()*.38-.14,k*(.54+n()*.78),n()*.27-.11));b(4,[7694389,7629108,10454337,6314029][L%4],F,B,N,N,1,1,2.05)}}}let A=e("brown_mud_02Diffuse");d.forEach((M,_)=>{let T=new at;for(let[L,F,B]of[["position",M.p,3],["color",M.c,3],["uv",M.uv,2]])T.setAttribute(L,new Ve(F,B));let k=new dt({vertexColors:!0,map:f[_],side:Rt});_<4&&(k.customProgramCacheKey=()=>"weather"+_,k.onBeforeCompile=L=>{L.uniforms.grit={value:A},L.vertexShader=`varying vec3 wPos;
`+L.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wPos=position;`),L.fragmentShader=`uniform sampler2D grit;varying vec3 wPos;
`+L.fragmentShader.replace("#include <color_fragment>",`
 #include <color_fragment>
 vec2 p=vec2(wPos.x+.73*wPos.z,wPos.y+.12*wPos.z);
 float stain=texture2D(grit,p*.31).r;
 float speck=texture2D(grit,p*1.47).r;
 float foot=smoothstep(0.,.8,wPos.y+stain*.68);
 diffuseColor.rgb*=clamp(.54+1.35*stain+.75*speck,.53,1.66)*mix(.38,1.,foot);
 ${_===2?"diffuseColor.rgb*=clamp(.04+1.74*stain+1.49*speck,.4,1.42);":""}
 ${_===1?"diffuseColor.rgb*=.67+.44*smoothstep(.02,.83,sin(wPos.y*1.64+stain*1.13));":""}
 `)}),i.add(new Qe(T,k))});let R=C.flatMap((M,_)=>Array.from({length:12},(T,k)=>{let L=new os(new _r({map:t,transparent:!0,depthWrite:!1,color:12695461}));return i.add(L),{p:M,k:_,i:k,o:L}}));return{shade:u,update(M){for(let{p:_,k:T,i:k,o:L}of R){let F=(k/12+M*.14+T*.13)%1;L.position.copy(_).add(new p(F*F*2+Math.sin(k+M)*.09,F*3.1,.11*Math.cos(k*M))),L.scale.setScalar(.86+3.61*F),L.material.opacity=.56*(1-F)}}}}function Ax({scene:i,software:e,timber:t,glow:n,rand:r,box:s,flat:o,lump:a,brick:l}){let c=Math.PI,u=new Zt;function d(R){let M=u.load("textures/"+R+".jpg");return M.wrapS=M.wrapT=zt,M.anisotropy=e?1:6,M}t.map=d("rough_woodDiffuse"),t.bumpMap=t.map,t.bumpScale=.003;let f=new Pt({roughness:.94,map:d("old_stone_wallDiffuse"),vertexColors:!0});f.bumpMap=f.map,f.bumpScale=.009;let p=Tx(i,d,n),g=d("brown_mud_02Diffuse"),x=d("sparse_grassDiffuse");g.colorSpace=x.colorSpace=lt;let m=d("dirt_floorDiffuse"),h=d("dirt_floornor_gl");m.colorSpace=lt,m.repeat.set(13,13),h.repeat.copy(m.repeat);let b=new Ot(64,64,144,144);b.rotateX(-c/2);let v=b.attributes.position,y=[];for(let R=0;R<v.count;R++){let M=v.getX(R),_=v.getZ(R),T=Math.max(Math.min((M-1.75)*2,(-_-3.6)*1.1),Math.min((M-4)*1.2,(-_+.42)*2)),k=Hn.smoothstep(Math.max(T,_-3.9,Math.abs(M)-5,-_-4),-1.25,1.25),L=Math.exp(-.83*M*M-.52*(_+2.48)**2),F=.64+.16*Math.sin(3*M+_)*Math.cos(2*_)+r()*.16-L*.42,B=Math.exp(-.44*M*M-.46*(_+2.74)**2);y.push(F*(.169+k*.59)+B*.74,F*(.146+k*.66)+B*.22,F*(.133+k*.71)+B*.06),v.setY(R,-.006+r()*.009+k*.004*Math.sin(4*_+M))}b.computeVertexNormals(),b.setAttribute("color",new Ve(y,3));let C=new dt({vertexColors:!0,map:m}),E={value:1};C.onBeforeCompile=R=>{R.uniforms.hearthLight=E,R.uniforms.grain={value:h},R.uniforms.sod={value:x},R.uniforms.mud={value:g},R.uniforms.ao={value:p.shade},R.fragmentShader=`uniform float hearthLight; uniform sampler2D grain,mud,sod,ao;
`+R.fragmentShader.replace("#include <map_fragment>",`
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
 `)};let A=new Qe(b,C);A.renderOrder=4,i.add(A);for(let R=0;R<780;R++){let M=r()*10-5,_=r()*8.7-4.35;if(!(Math.abs(M)<2.8&&Math.abs(_)<2.8&&r()<.88))if(r()<.48)s(M,.006,_,.005+r()*.008,.004,.06+r()*.18,o,r()<.5?11635530:8480311,0,r()*c);else{let T=.009+r()**3*.055;a(M,.003,_,T,T*.45,T*.71,l,r()<.65?6837056:3156261)}}return{yard:p,rubble:f,hearthLight:E}}var ul=new U;function qn(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;ul.copy(e),ul[n]=0,ul.normalize();let c=.5*o/(o+a),u=1-ul.angleTo(i)/l;return Math.sign(ul[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Yu=class extends nn{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new U,l=new U,c=new U(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,g=new U,x=.5/r;for(let m=0,h=0;m<u.length;m+=3,h+=2)switch(a.fromArray(u,m),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),u[m+0]=c.x*Math.sign(a.x)+l.x*s,u[m+1]=c.y*Math.sign(a.y)+l.y*s,u[m+2]=c.z*Math.sign(a.z)+l.z*s,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/p)){case 0:g.set(1,0,0),f[h+0]=qn(g,l,"z","y",s,n),f[h+1]=1-qn(g,l,"y","z",s,t);break;case 1:g.set(-1,0,0),f[h+0]=1-qn(g,l,"z","y",s,n),f[h+1]=1-qn(g,l,"y","z",s,t);break;case 2:g.set(0,1,0),f[h+0]=1-qn(g,l,"x","z",s,e),f[h+1]=qn(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),f[h+0]=1-qn(g,l,"x","z",s,e),f[h+1]=1-qn(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),f[h+0]=1-qn(g,l,"x","y",s,e),f[h+1]=1-qn(g,l,"y","x",s,t);break;case 5:g.set(0,0,-1),f[h+0]=qn(g,l,"x","y",s,e),f[h+1]=1-qn(g,l,"y","x",s,t);break}}};function Ex({scene:i,fallback:e,hoodIron:t,software:n,piece:r,metal:s,iron:o,cyl:a,lit:l,box:c,halo:u,light:d,batches:f,streetStone:p,streetWood:g}){let x=Math.PI,m=U;function h(y,C,E){for(let A=C+.23;A<3.42;A+=.114)r(new rn(.047,.009,5,10).scale(.73,1.6,1),s,o,y,A,E,0,A%.228<.114?0:x/2);a(y,C,E,.106,.106,.298,l,16763498);for(let A=0;A<6;A++)c(y+.112*Math.sin(A*x/3),C,E+.112*Math.cos(A*x/3),.018,.341,.018,s);a(y,C+.205,E,.052,.175,.131),a(y,C-.167,E,.142,.119,.058),u(y,C,E,.99,16755277,.53),d(y,C,E,16753232,1.64,4)}h(-2.33,2.34,-2.96),h(-1.87,2.54,3.26),i.add(new Ba(12179455,14194018,.46)),d(3.59,2.2,-4.75,12902911,10.8,7),d(5.46,2.51,-1.18,12902911,9.8,7),d(0,2.24,5.43,16772559,17,7),d(-1.4,2.7,.7,16758132,1.32,4.8);let b=i.children.filter(y=>y.isPointLight),v={value:0};for(let[y,C]of f){let E=Wu(C);if(y===p||y===g){let{position:M,normal:_,color:T}=E.attributes;for(let k=0;k<M.count;k++){let L=.46+.35*Math.min(1,M.getY(k)*.52)+.16*_.getZ(k)+.19*_.getY(k);T.setXYZ(k,L*T.getX(k),L*T.getY(k),L*T.getZ(k))}}C.forEach(M=>M.dispose());let A=y;if(n&&!y.isMeshBasicMaterial){let{position:M,normal:_,color:T}=E.attributes,k=new m,L=new m,F=new m;for(let B=0;B<M.count;B++){k.fromBufferAttribute(M,B),L.fromBufferAttribute(_,B);let N=.078+.004*L.y,V=.073+.035*L.y,O=.079+.057*L.y;for(let Q of b){F.subVectors(Q.position,k);let re=F.length();if(re>=Q.distance)continue;let W=Math.max(0,L.dot(F)/re),ge=Q.intensity*W*(1-(re/Q.distance)**4)**2/(x*Math.max(.05,re**1.65));N+=Q.color.r*ge,V+=Q.color.g*ge,O+=Q.color.b*ge}T.setXYZ(B,N*T.getX(B),V*T.getY(B),O*T.getZ(B))}y.map&&(y.map.anisotropy=1),A=new dt({map:y.map,vertexColors:!0})}n&&!y.isMeshBasicMaterial&&(A.onBeforeCompile=M=>{M.uniforms.pulse=v,M.vertexShader=`uniform float pulse;
`+M.vertexShader.replace("#include <color_vertex>",`
          #include <color_vertex>
          vec3 hearth = position - vec3(0.,1.26,-2.78);
          vColor.rgb *= 1. + pulse * exp(-.32*dot(hearth,hearth));`)}),(y===t?e:i).add(new Qe(E,A))}return v}function Rx(i,e=!1){let t=cl(587),n=Math.PI,{timber:r,brick:s,metal:o,flat:a,lit:l,shade:c,glow:u}=wx(),d=14394748,f=10253138,p=8880505,g=4736840,x=10778957,m=new Map;function h(D,w,Y,z,q,$,te=0,Z=0,I=0){let S=D.index?D.toNonIndexed():D,{position:H,normal:ie,uv:ce}=S.attributes,se=new Ge(Y),Ae=[],K=t(),de=t(),Ie=w===r;for(let he=0;he<H.count;he++){let ye=H.getX(he),Ue=H.getY(he),Ee=H.getZ(he),Se=Math.abs(ie.getY(he))>.65,Xe=Math.abs(ie.getX(he))>.65,He=D.parameters,ot=Ie&&He?.depth>Math.max(He.width,He.height),X=Ie&&He?.height>He?.width,Re=Xe?Ee:ye,oe=Se?Ee:Ue;ce.setXY(he,K+(Ie?(ot?Xe?Ue:ye:X?Re:oe)*.69:Re*.41),de+(Ie?(ot?Ee:X?oe:Re)*.37:oe*.41)),Ae.push(se.r,se.g,se.b)}S.setAttribute("color",new Ve(Ae,3)),S.rotateZ(I),S.rotateX(te),S.rotateY(Z),S.translate(z,q,$),m.has(w)||m.set(w,[]),m.get(w).push(S)}function b(D,w,Y,z,q,$,te=r,Z=d,I=0,S=0,H=0,ie=0){h(I&&!(e&&te===s&&I<=.025)?new Yu(z,q,$,1,I):new nn(z,q,$),te,Z,D,w,Y,ie,S,H)}function v(D,w,Y,z,q,$,te=o,Z=g,I=0,S=0,H=16){h(new $t(z,q,$,H),te,Z,D,w,Y,I,0,S)}function y(D,w,Y,z,q,$,te=s,Z=p){h(new Ia(1,0).scale(z,q,$),te,Z,D,w,Y,0,t()*6,t()*.4)}function C(D,w,Y,z,q,$,te=0){let Z=new Qe(new Ot(q,$),new dt({map:D,side:Rt,transparent:!0,depthWrite:!1}));return Z.position.set(w,Y,z),Z.rotation.y=te,i.add(Z),Z}function E(D,w,Y,z,q=.012,$=.91){let te=C(c,D,q,w,Y,z);te.rotation.x=-n/2,te.material.opacity=$}function A(D,w,Y,z,q,$){let te=new os(new _r({map:u,color:q,opacity:$,depthWrite:!1,blending:Ji}));return te.position.set(D,w,Y),te.scale.setScalar(z),i.add(te),te}function R(D,w,Y,z,q,$){let te=new ri(z,q,$,1.65);return te.position.set(D,w,Y),i.add(te),te}let{yard:M,rubble:_,hearthLight:T}=Ax({scene:i,software:e,timber:r,glow:u,rand:t,box:b,flat:a,lump:y,brick:s}),k=[9985332,10053956,8606775,7557431,10713430],L=()=>k[Math.floor(t()*k.length)];for(let D of[-1,1]){for(let w=0;w<36;w++){let Y=(w-17.5)*.29;if(D===1||Y>1.66)continue;let z=3.55+t()*.11;b(Y,z/2-.04,D*(4.46+t()*.034),.289,z,.089,r,L(),0,0,(t()-.5)*.002)}for(let w=0;w<31;w++){let Y=(w-15)*.29;D===1&&Y<.04||b(D*(5.14+t()*.036),1.76,Y,.29,3.65,.088,r,L(),0,n/2)}for(let w of[-5,-1.74,1.74,5])b(w,1.79,D*4.29,.222,3.65,.24,r,f,.009),E(w,D*4.29,1.05,1.17),D>0&&E(w-.24,3.46,.76,3.4,.013,.48),b(w,.145,D*4.29,.285,.31,.295,s,p,.025);for(let w of[-4.25,-.07,4.25])b(D*5,1.8,w,.235,3.65,.24,r,f,.014),b(D*4.52,2.92,w,.147,1.67,.169,r,f,.008,0,D*.79);b(0,3.38,D*4.25,10.4,.26,.25,r,f),b(D*5,3.38,0,.25,.26,9,r,f),b(-1.67,.24,-4.32,6.56,.14,.12,r,f),D<0&&E(0,D*4.34,17,2.45),E(4.8*D,0,2,12)}for(let D=-12;D<=12;D++)b(D*.46,3.74,0,.455,.1,10.32,r,L(),0,0,0,-.044);for(let D of[-4.25,-2,0,2,4.25])b(0,3.375+.044*D,D,10.4,.216,.22,r,f,.01);for(let D=-5;D<=5;D++)b(D,3.58,0,.13,.167,10.18,r,f,0,0,0,-.044);b(0,.37,-3.63,2.35,.76,1.51,_,6771781),b(0,1.44,-4.075,2.35,1.59,.42,_,2300952),b(0,.745,-3.53,2.68,.138,1.67,s,4800053,.024);for(let D of[-1.066,1.066])b(D,1.375,-3.635,.208,1.192,1.275,_,7690051),b(D,1.475,-3.03,.074,1.38,.074,o,g);let F=new gt,B=o.clone();i.add(F),e||yx(i,F,r),bx({box:b,cyl:v,piece:h,timber:r,metal:o,iron:g,beam:f,oak:d,brick:s,rand:t,software:e,lit:l,halo:A});let N=new $t(.39,1,1.08,4,1,!1,n/4);N.scale(1.92,1,1.21),h(N,B,3550504,0,2.63,-3.62),b(0,2.073,-3.62,2.77,.149,1.763,B,g,.019),b(0,3.418,-3.62,1.06,.77,.685,B,2695972);for(let D=-1.27;D<1.34;D+=.19)v(D,2.072,-2.73,.018,.018,.034,B,8880506,n/2,0,8);for(let D=0;D<110;D++){let w=t()*1.86-.93,Y=-2.88-t()*.47;y(w,.82+t()*.07,Y,.1,.069,.081,t()<.32?l:s,t()<.5?14958344:4726806)}for(let D=0;D<90;D++){let w=t()*1.65-.825,Y=-3.42+t()*.48;y(w,.865+t()*.035,Y,.057,.024,.044,l,t()<.28?16759367:13184004)}if(!e)for(let D=0;D<150;D++){let w=(t()-.5)*2.83,Y=-2.69+t()**2*1.38,z=Math.abs(w)<1.47&&Y<-1.84?.037:.005,q=.009+t()**4*.044;y(w,z,Y,q,.45*q,.74*q,s,t()<.28?11183258:2762274)}let V=e?null:_x(i,u),O=Sx(i,0,.81,-3.26),Q=R(0,1.26,-2.78,16742438,8,6),re=A(0,1.18,-2.7,3.6,16737557,.58);E(0,-3.04,5,2.4),Mx({piece:h,software:e,shadow:E,box:b,cyl:v,timber:r,beam:f,oak:d,metal:o,iron:g,brick:s,brass:x,lump:y,rand:t});let W=-1.72,ge=.46;E(W,ge,2.2,1.8),E(W-.36,ge-.24,1.86,1.23,.013,.62),v(W,.325,ge,.38,.444,.65,r,f,0,0,13);for(let D of[.095,.58])v(W,D,ge,D<.4?.46:.404,D<.4?.46:.404,.054);b(W,.69,ge,.68,.126,.361,o,g,.024),b(W,.812,ge,.378,.23,.29,o,g,.03),b(W,.953,ge,.832,.179,.338,o,5855321,.028),b(W,1.055,ge,.876,.065,.342,o,11183521,.012),v(W-.62,.975,ge,.017,.145,.473,o,7367783,0,n/2),b(W+.45,.93,ge,.25,.134,.282,o,g,.02),b(W+.12,1.105,ge+.12,.066,.056,.58,r,d,.012,-.53),b(W+.22,1.158,ge-.057,.32,.138,.136,o,6380629,.016,-.53);for(let D=0;D<5;D++)for(let w=0;w<5-D;w++)v(-4.5+w*.38+D*.19,.19+D*.33,3.51,.19,.19,1+t()*.21,r,d,n/2,0,10);b(0,2.86,4.49,1.16,.57,.088,r,9657912,.012);for(let D of[-.442,.442]){b(D,3.21,4.459,.045,.36,.048,o,g);for(let w of[2.67,3.05])v(D,w,4.55,.024,.022,.04,o,9799028,n/2)}ne(0,2.875,4.553,.19,0),E(4.21,1.12,2.52,3.6),b(4.29,.392,1.12,1.32,.19,2.31,r,f,.027);for(let D of[-1,1])for(let w of[-1,1])b(4.29+D*.598,.34,1.12+w*1.08,.126,.681,.126,r,d,.019);b(4.29,.552,1.12,1.21,.231,2.17,s,14796193,.087),b(4.29,.696,.421,.94,.222,.491,s,15126954,.1,.062),b(4.29,.652,1.52,1.237,.125,1.374,s,6702388,.04);let pe=new dt({map:r.map,vertexColors:!0}),ee=new dt({map:_.map,vertexColors:!0});i.background=new Ge(11381148),i.fog=new is(9602163,.017);for(let[D,w,Y]of[[6.8,-7.73,.46],[7.72,-7.86,.38],[9.35,-.87,.49],[9.11,.04,.4],[1.48,-8.45,.46]]){E(D,w,1.83,1.68,.023,.7),v(D,.55*Y,w,Y,.83*Y,1.1*Y,pe,d),v(D,1.65*Y,w,.83*Y,Y,1.1*Y,pe,f);for(let z of[.24,1,1.95])v(D,z*Y,w,(z===1?1.01:.89)*Y,(z===1?1.01:.89)*Y,.06,l,4470834)}for(let D=0;D<5;D++){let w=2.37+D%3*.75,Y=D<3?.332:.98;b(w,Y,-8.43,.721,.635,.619,pe,d);for(let z of[-1,1])b(w,Y+.269*z,-8.1,.732,.073,.054,pe,f);b(w,Y,-8.086,.818,.067,.041,pe,f,0,0,.658)}h(new rn(.682,.05,7,44),pe,f,3.42,.69,-7.93,.18);for(let D=0;D<7;D++)b(3.42,.69,-7.93,.034,1.39,.036,pe,f,0,0,D*n/7,.18);v(3.42,.69,-7.93,.104,.104,.25,pe,d,n/2),E(3.13,-8.47,4.3,2.26,.023,.8);for(let D=0;D<350;D++){let w=1.69+t()*8.04,Y=-4.7-t()*3.92,z=.023+t()**3*.086;y(w,.002,Y,z,z*.49,z*.695,ee,t()<.6?8546373:7693658)}for(let D=0;D<5;D++)h(new rn(.162+D*.011,.011,6,22).scale(.79,1.82,1),r,15711864,-2.024,2.47,-3.993+D*.018,0,.21,D*.046);function ne(D,w,Y,z,q){let $=new rn(z,.024,6,26,n*1.52);$.scale(1,1.19,.48),$.rotateZ(n*.746+q),h($,o,9801866,D,w,Y),v(D,w+z*1.01,Y-.03,.017,.017,.132,o,g,n/2);for(let te=0;te<7;te++){let Z=q+n*(.84+.22*te);v(D+z*Math.cos(Z),w+1.19*z*Math.sin(Z),Y+.014,.009,.009,.004,a,1380622,n/2,0,6)}}b(-3.01,2.73,-4.177,2.55,.203,.119,r,d);for(let D=0;D<6;D++)ne(-4.02+D*.388,2.62,-4.044,.121+t()*.03,t()*.37-.18);for(let D of[-1.74,1.74])for(let w=0;w<2;w++)ne(D,1.59+w*.39,-4.109,.127,t()*.27-.145);b(-1.54,.079,-.586,.66,.128,.512,r,d);for(let D of[-1,1])b(-1.54+D*.312,.18,-.586,.04,.19,.51,r,f),b(-1.54,.18,-.586+D*.24,.635,.19,.042,r,f);for(let D=0;D<47;D++){let w=-1.74+t()*.4,Y=-.73+t()*.31,z=.153+D*.0019;v(w,z,Y,.01,.001,.137,o,8617073,0,n/2,6),v(w-.065,z,Y,.02,.02,.011,o,11182743,0,n/2,6)}E(-1.54,-.61,1.03,.93);for(let D=0;D<1;D++)b(3.98,.982+D*.092,-3.78,.396,.088,.48,s,[7613985,2572346,f,8274468][D],.016,D*.113);for(let D of[-1,1]){b(3.17+D*.161,.954,-3.42,.31,.046,.432,a,15390384,.008,0,D*.062);for(let w=0;w<10;w++)b(3.17+D*.161,.988,-3.57+w*.033,.172+t()*.059,.003,.006,a,f)}v(2.61,1.279,-3.65,.022,.028,.68,o,x),v(2.61,.97,-3.65,.114,.165,.075,o,x),b(2.61,1.57,-3.65,.674,.027,.034,o,x);for(let D of[-1,1]){let w=2.61+D*.27;v(w,1.21,-3.65,.144,.083,.056,o,x);for(let Y of[-1,1])b(w+.053*Y,1.4,-3.65,.008,.361,.008,o,x,0,0,Y*.32)}let Me=Ex({fallback:F,hoodIron:B,scene:i,software:e,piece:h,metal:o,iron:g,cyl:v,lit:l,box:b,halo:A,light:R,batches:m,streetStone:ee,streetWood:pe}),ue=new at,we=[],Pe=[];for(let D=0;D<300;D++)we.push(t()*8-4,t()*3.5,t()*7-3.5),Pe.push(.85,.65,.31);ue.setAttribute("position",new Ve(we,3)),ue.setAttribute("color",new Ve(Pe,3));let _e=new gi(ue,new ii({size:.023,map:u,vertexColors:!0,transparent:!0,opacity:.62,depthWrite:!1}));i.add(_e);let fe=new at,ve=new Ve(new Float32Array(135),3);return fe.setAttribute("position",ve),i.add(new gi(fe,new ii({size:.016,color:16756039}))),D=>{V?.(D),M.update(D),O.value=D;let w=document.querySelector("#working:not(:has(.dawn))")?1:0;_e.position.y=.13*Math.sin(D*.47);for(let Y=0;Y<45;Y++){let z=(D*(.5+.24*Math.cos(Y))+Y*.3351)%1;ve.setXYZ(Y,Math.cos(Y*74)*.79+.065*Math.sin(D*3+Y),.86+z*(1+w*.6),-2.78-.14*Math.sin(Y))}ve.needsUpdate=!0,Q.intensity=10.8+w*(4+3*Math.sin(D*10))+.64*Math.sin(12*D)+.42*Math.sin(18.4*D),Q.intensity+=.88*Math.sin(6.3*D+Math.sin(4.9*D)),Me.value=Q.intensity/8-1,T.value=Q.intensity/9,re.material.opacity=.56+.055*Math.sin(12*D)}}var Co=["Refine","Smelt","Trade","Forge","Rest"];var Qf=[...Co,"Guild poster","Market rates","Coffee & food","Display","Straw knight"],$u=[[-3.23,1.45,-3.52,-3.22,-2.13],[0,1.85,-3.1,0,-1.62],[3.28,1.55,-3.62,3.28,-2.18],[-1.74,1.32,.46,-1.72,1.85],[4.33,1.04,1.2,2.68,1.19],[-5.03,1.77,1.85,-3.42,1.85],[-5.02,1.95,-1.98,-3.16,-1.88],[-4.55,1.12,.53,-3.23,.55],[3.77,1.13,2.86,1.02,2.12],Tn],A2=[[-4.33,-3.07,6,7],[3.08,5.8,5.78,8.17],[2.96,4.93,8.1,9.32],[-5.2,-1.88,-4.5,-3.09],[-5.2,-3.82,-3.45,-1.18],[-1.58,1.58,-4.5,-2.7],[1.9,4.6,-4.5,-3.1],[-2.64,-1.12,.02,.9],[-1.86,-1.21,-.85,-.33],[3.53,5.2,-.15,2.42],[-5,-2.48,3.07,4.5],[2.54,5,2.41,3.4],[-5,-4.16,-.09,1.17]];function ep(i,e){let t=Math.abs(i)<4.56&&e>-3.78&&e<3.95,n=Math.abs(i)<1.2&&e>=3.9&&e<4.85,r=Math.abs(i)<7.26&&e>4.63&&e<11.22;return(t||n||r)&&!A2.some(([s,o,a,l])=>i>s-.22&&i<o+.22&&e>a-.22&&e<l+.22)}function E2(i,e,t,n){let s=[{x:i,z:e,prev:null}],o=new Set;for(let a=0;a<s.length;a++){let l=s[a];if(Math.hypot(l.x-t,l.z-n)<.15){let c=[{x:t,z:n}];for(let u=l;u.prev;u=u.prev)c.push(u);return c.reverse()}for(let c=-1;c<=1;c++)for(let u=-1;u<=1;u++){let d=l.x+.16*c,f=l.z+.16*u,p=Math.round(d/.16)*100+Math.round(f/.16);!o.has(p)&&ep(d,f)&&(o.add(p),s.push({x:d,z:f,prev:l}))}}return[]}function Cx(i,e,t,n,r,s,o,a,l,c){i.innerHTML='<canvas id="walkCanvas" tabindex="0" aria-label="First-person workshop"></canvas><div class="edges"></div><div id="aim"></div><div id="stick"><div></div></div><div id="places"></div><button id="use"></button><div id="tips">WASD to walk &nbsp; \xB7 &nbsp; Mouse to look \xB7 Tap Alt to toggle cursor &nbsp; \xB7 &nbsp; E to interact &nbsp; \xB7 &nbsp; H to hide labels</div>';let u=K=>document.getElementById(K),d=u("walkCanvas"),f=u("use"),p=u("stick"),g=Qf.map((K,de)=>{let Ie=document.createElement("button");return Ie.className="pin",Ie.id="walk"+de,Ie.textContent=K,Ie.onclick=()=>S(de),u("places").append(Ie),Ie}),x,m,h,b,v,y,C,E=document.querySelector("#scene").getContext("webgl2"),A=E?.getExtension("WEBGL_debug_renderer_info"),R=Iu(),M=!1,_,T=A&&/swiftshader|llvmpipe|software/i.test(E.getParameter(A.UNMASKED_RENDERER_WEBGL)),k=R==="low"||R==="auto"&&T,L=new U(-1.48,1.59,10.43),F=new U,B=0,N=-.202,V=-.058,O=0,Q=0,re=.5,W=0,ge=0,pe=-1,ee=[],ne=-1,Me=0,ue=0,we=null,Pe=!1,_e=!0,fe=new Set,ve=(K,de,Ie)=>Math.min(Ie,Math.max(de,K)),D=fx(s);function w(){Pe&&t()&&D.start()}document.addEventListener("pointerdown",w),document.addEventListener("keydown",w),u("sound").addEventListener("click",()=>{w(),D.volume()});function Y(){if(!h||!d.clientWidth)return;let K=d.clientWidth,de=d.clientHeight;m.aspect=K/de,m.fov=ve(89-17*K/de,56,82),m.updateProjectionMatrix(),h.setPixelRatio(Math.min(devicePixelRatio,1.55,Math.sqrt((k?T?24e4:61e4:M?33e5:165e4)/(K*de)))),h.setSize(K,de,!1),_e=!0}function z(){x=new rs,x.background=new Ge(2365713),x.fog=new is(3154204,.037),m=new Bt(64,1,.038,78),h=new yo({canvas:d,antialias:!k,powerPreference:"high-performance"});let K=h.extensions.has("EXT_color_buffer_float");M=!!(K&&!k&&(R==="high"||R==="auto"&&!matchMedia("(pointer: coarse)").matches)),K&&!k&&(x.environment=ug(h),x.environmentIntensity=.22),_=M?dg(h,m):de=>h.render(de,m),b=Rx(x,k),sx(x),v=ix(x),y=rx(x,o,a),C=hx(x,m,i,o,a,l,D.trial,c),new ResizeObserver(Y).observe(d),Y()}function q(){te=0,i.classList.remove("steering"),ge=0,fe.clear(),ee=[],ne=-1,we=null,Me=ue=0,p.firstElementChild.style.transform=""}let $=!1,te=0;function Z(){!$&&!n()&&!C.active&&ne<0&&!document.pointerLockElement&&d.requestPointerLock?.()?.catch?.(()=>{})}let I;function S(K,de=void 0){if(!Pe)return;r(),q(),ne=K,I=de;let[,,,Ie,he]=$u[K];ee=E2(L.x,L.z,Ie,he),ee.length||(ne=-1,_e=!0)}function H(K){if(q(),document.pointerLockElement===d&&document.exitPointerLock(),K===9){if(!l())return;L.set(Tn[3],1.59,Tn[4]),N=0,V=-.18,_e=!0,C.enter(I),I=void 0;return}e(K>=5?K+4:K)}function ie(K,de){!Pe||!t()||n()||C.active||(ee=[],ne=-1,N-=K*.0036,V=ve(V-de*.0036,-1.24,1.27),_e=!0)}function ce(){pe!==-1?H(pe):f.dataset.station&&S(+f.dataset.station)}f.onclick=ce;function se(){pe=-1;let K=1/0,de=d.clientWidth,Ie=d.clientHeight;for(let ye=0;ye<$u.length;ye++){let[Ue,Ee,Se]=$u[ye],Xe=Math.hypot(Ue-L.x,Se-L.z);F.set(Ue,Ee,Se).project(m);let He=Xe<2.18,ot=Math.abs(F.x)+Xe*.13;if(ye===9&&!l()){g[ye].hidden=!0;continue}He&&F.z<1&&Math.abs(F.x)<1.18&&ot<K&&(pe=ye,K=ot);let X=g[ye];X.hidden=L.z>5&&ye!==0&&ye!==1&&ye!==9||ye===9&&(L.z<4.6||!l())||F.z>1||F.z<0||Math.abs(F.x)>.94||F.y>.84||F.y<-.88||ne>=0,X.hidden||(X.style.left=ve((F.x+1)*de/2,76,de-76)+"px",X.style.top=ve((1-F.y)*Ie/2,70,Ie-96)+"px")}pe>=0&&(g[pe].hidden=!0);let he=g.filter(ye=>!ye.hidden);for(let ye=0;ye<he.length;ye++)for(let Ue=0;Ue<ye;Ue++){let Ee=he[ye],Se=he[Ue];Math.abs(parseFloat(Ee.style.left)-parseFloat(Se.style.left))<146&&Math.abs(parseFloat(Ee.style.top)-parseFloat(Se.style.top))<43&&(Ee.style.top=parseFloat(Se.style.top)+46+"px")}f.hidden=ne<0&&pe<0,f.hidden||(f.textContent=ne>=0?"Walking to "+Qf[ne]+"\u2026":"E  \xB7  "+Qf[pe]),f.disabled=ne>=0}function Ae(K){if(!Pe)return;if(Q=requestAnimationFrame(Ae),!t()){q(),D.volume(),_e=!0,O=K;return}let de=Math.max(0,Math.min(ee.length?.42:.12,(K-O)/1e3));O=K;let Ie=oe=>Number(fe.has(oe)),he=Ie("d")-Ie("a")+Me,ye=Ie("s")-Ie("w")+ue,Ue=L.x,Ee=L.z,Se=!1,Xe=-1;if(k&&!te&&!C.active&&!_e&&!ee.length&&!fe.size&&!Me&&!ue&&K-B<(n()?1500:160))return;if(B=K,C.active){he+=Ie("arrowright")-Ie("arrowleft"),ye+=Ie("arrowdown")-Ie("arrowup");let oe=de*(fe.has("shift")?2.15:1.35)/Math.max(1,Math.hypot(he,ye)),me=ve(Math.hypot(L.x-Tn[0],L.z-Tn[2])+ye*oe,1.41,3.25);N=ve(N+he*oe/me,-.78,.78),L.x=Tn[0]+me*Math.sin(N),L.z=Tn[2]+me*Math.cos(N),V=-Math.atan2(.29,me),Se=!!(he||ye)}else if(!n()){let oe=Ie("arrowright")-Ie("arrowleft"),me=Ie("arrowdown")-Ie("arrowup");if((oe||me||te)&&ie((oe+te)*de*500,me*de*400),ee.length){let[ke,,Ce,Ze,_t]=$u[ne],Ct=Math.hypot(L.x-Ze,L.z-_t);ge=Math.min(1.9,ge+de*6,.55+Ct*2.6);let st=de*ge;for(;ee.length&&st>0;){let $e=ee[0],ze=Math.hypot($e.x-L.x,$e.z-L.z);ze<=st?(L.x=$e.x,L.z=$e.z,st-=ze,ee.shift()):(L.x+=($e.x-L.x)*st/ze,L.z+=($e.z-L.z)*st/ze,st=0)}let jt=ee[Math.min(ee.length-1,7)],cn=ve(1-Ct/1.8,0,1),ar=Math.atan2(L.x-ke,L.z-Ce),Ri=jt?Math.atan2(L.x-jt.x,L.z-jt.z):ar,G=$e=>Math.atan2(Math.sin($e),Math.cos($e)),xe=Ri+G(ar-Ri)*cn,Le=[5,6].includes(ne)?.1:ne===7?-.4:ne===8?-.04:-.26,Oe=1-Math.exp(-de*6);N+=G(xe-N)*Oe,V+=(-.12+(Le+.12)*cn-V)*Oe,Se=!0,ee.length||(Xe=ne)}else if(he||ye){let ke=de*(fe.has("shift")?3.8:2.35)/Math.max(1,Math.hypot(he,ye)),Ce=L.x+(he*Math.cos(N)+ye*Math.sin(N))*ke,Ze=L.z+(ye*Math.cos(N)-he*Math.sin(N))*ke;ep(Ce,L.z)&&(L.x=Ce),ep(L.x,Ze)&&(L.z=Ze),Se=!0}}let He=Math.hypot(L.x-Ue,L.z-Ee),ot=Math.floor(re);re+=He/(fe.has("shift")&&ne<0?1.04:.84);let X=Math.floor(re)>ot;W+=((He>0?1:0)-W)*(1-Math.exp(-de*12));let Re=.018*Math.sin(re*Math.PI)*W;m.position.copy(L),m.position.x+=Re*Math.cos(N),m.position.z-=Re*Math.sin(N),m.position.y-=.024*Math.cos(re*2*Math.PI)*W,m.rotation.set(V,N,0,"YXZ"),m.updateMatrixWorld(),(Se||_e||Xe>=0)&&(se(),_e=!1),Xe>=0&&(H(Xe),_e=!0),D.update(Math.hypot(L.x,L.z+3.2),X,L.x,L.z,N),b(K*.001),v(K*.001),C.update(K),_(x)}return document.addEventListener("keydown",K=>{if(K.key==="Alt"&&Pe&&t()&&!n()&&!C.active){if(K.preventDefault(),K.repeat)return;$=!$,te=0,i.classList.toggle("steering",!$),$?document.pointerLockElement===d&&document.exitPointerLock():Z();return}if(document.getElementById("working")||!Pe||!t()||K.altKey||K.ctrlKey||K.metaKey)return;let de=K.key.toLowerCase();if(C.active){de==="escape"&&(q(),C.leave(),_e=!0),["w","a","s","d","arrowleft","arrowright","arrowup","arrowdown","shift"].includes(de)&&(K.preventDefault(),fe.add(de));let Ie=[" ","r","f"].indexOf(de);Ie>=0&&(K.preventDefault(),K.repeat||C.swing(Ie));return}if(de==="h"&&!K.repeat&&!n()){i.classList.toggle("quiet");return}if(de==="j"&&!n()&&!K.repeat){H(-1);return}if(de==="escape"){q(),r();return}n()||["INPUT","SELECT"].includes(K.target.tagName)||(de==="e"&&!K.repeat&&ne<0&&pe>=0&&ce(),["w","a","s","d","arrowleft","arrowright","arrowup","arrowdown","shift"].includes(de)&&(K.preventDefault(),fe.add(de),ne=-1,ee=[],_e=!0))}),window.addEventListener("keyup",K=>fe.delete(K.key.toLowerCase())),window.addEventListener("blur",q),d.oncontextmenu=K=>{C.active&&K.preventDefault()},d.onpointerdown=K=>{if(C.active){C.swing(K.button===2?1:K.button===1?2:0);return}if(n()){r();return}K.pointerType==="mouse"&&Z(),d.focus(),d.setPointerCapture(K.pointerId),we={id:K.pointerId,x:K.clientX,y:K.clientY}},i.onpointermove=K=>{if(document.pointerLockElement!==d){if(K.pointerType==="mouse"){let de=!$&&!K.altKey&&ne<0&&Pe&&t()&&!n()&&!C.active;i.classList.toggle("steering",de),te=de?K.clientX<=4?-1:K.clientX>=innerWidth-5?1:0:0,de&&ie(K.movementX,K.movementY);return}we?.id===K.pointerId&&(ie(K.clientX-we.x,K.clientY-we.y),we.x=K.clientX,we.y=K.clientY)}},i.onpointerleave=()=>{te=0,i.classList.remove("steering")},d.onlostpointercapture=()=>we=null,d.ondblclick=Z,document.addEventListener("pointerlockchange",()=>{te=0,document.pointerLockElement===d&&($||n()||!t()||!Pe)&&document.exitPointerLock()}),document.addEventListener("mousemove",K=>{!$&&document.pointerLockElement===d&&ne<0&&!K.altKey&&ie(K.movementX,K.movementY)}),p.onpointerdown=K=>{p.setPointerCapture(K.pointerId),ee=[],ne=-1,p.onpointermove(K)},p.onpointermove=K=>{if(!p.hasPointerCapture(K.pointerId))return;let de=p.getBoundingClientRect(),Ie=K.clientX-de.left-de.width/2,he=K.clientY-de.top-de.height/2,ye=Math.max(28,Math.hypot(Ie,he));Me=Ie/ye,ue=he/ye,p.firstElementChild.style.transform="translate("+Me*27+"px,"+ue*27+"px)"},p.onlostpointercapture=()=>{Me=ue=0,p.firstElementChild.style.transform=""},{go:S,exhibit(K){y?.(K)},set(K){C?.leave(),q(),D.volume(),cancelAnimationFrame(Q),Pe=K,K?(h||z(),Y(),_e=!0,O=performance.now(),Q=requestAnimationFrame(Ae)):document.pointerLockElement===d&&document.exitPointerLock()},pause(){C?.leave(),document.pointerLockElement===d&&document.exitPointerLock(),q(),_e=!0}}}function Ix(i,e,t,n,r,s,o,a,l,c){let u=w=>document.getElementById(w),d=u("desk"),f=u("shop"),p=document.querySelector("main"),g=-1,x="",m=!1,h="",b=()=>!f.hidden&&!document.querySelector("dialog[open]:not(#working)"),v=Cx(u("world"),M,b,()=>m,C,l,At,wo,()=>e,t);function y(w){v.go(w)}function C(){m=!1,f.classList.remove("reading"),v.pause()}u("log").onclick=()=>m?C():M(),new MutationObserver(()=>{f.hidden&&v.set(!1)}).observe(f,{attributes:!0,attributeFilter:["hidden"]});let E=new Map;function A(w,Y,z=!0,q="",$="action"){let te="act"+E.size;return E.set(te,Y),`<button data-act="${te}" ${q?'id="'+q+'"':""} class="${$}" ${z?"":"disabled"}>${w}</button>`}let R=(w,Y,z="")=>A(w,Y,!0,z,"link");function M(w=-1,Y=""){v.pause(),m=!0,f.classList.add("reading"),g=w,x=Y,ve(),d.scrollTop=0}function _(w,Y){return!w||h!==w?!1:(c.close(),D(!0,Y),!0)}function T(w,Y=""){w&&(t(),n(330+je(e)*2),_(Y,w)||(x=w,ve(),d.scrollTop=0))}function k(){return'<hr><small>SUPPLIES</small><div class="bag">'+kt.map((w,Y)=>`<span><b>${e.stock[Y]}</b> ${w}<div class="by">${Pi(Xt(e)[Y])}</div></span>`).join("")+"</div>"}function L(){return e.pending?.length?[3,"Resume your unfinished work. Materials are already paid."]:i.active&&e.items.some(w=>nl(o(),w,e.day).accepted)?[5,"Choose Inspect beside the finished piece to deliver."]:e.stamina<10?[4,"Sleep at the cot to recover stamina and refresh daily salvage.","rest"]:!e.stock[1]&&e.stock[0]<2&&e.lootDay===e.day?[4,"Rest to refresh daily salvage.","rest"]:e.stock[1]?!e.stock[4]&&e.items.some(w=>!w.id)?e.stamina<16?[4,"Rest before smelting.","rest"]:[1,"Smelt a spare relic for metal and a design.","smelt"]:je(e)<10&&!e.stock[2]?e.lootDay===e.day?[4,"Rest to refresh daily salvage.","rest"]:[2,"Collect ore with your daily salvage.","loot"]:!e.practice||je(e)<5&&e.stock[2]?[3,"Choose Forge \u2192 Tools and make nails. Reach Smithing 5 to choose your mark. You can sell nails later in Production.","nails"]:Br(e)&&!i.signature?[3,"Choose your mark, then trace the points or use the step button.","mark"]:Sl(e)>0&&je(e)>=Uo(e)?[6,"Raise Endurance to keep gaining Smithing XP."]:i.active?.type===0&&je(e)<12?e.stock[2]<2?e.lootDay===e.day?[4,"Rest to refresh daily salvage.","rest"]:[2,"Collect daily salvage for horseshoe ore.","loot"]:e.stamina<11?[4,"Rest for horseshoe work.","rest"]:[3,"Make horseshoes in Tools to reach Smithing 12."]:je(e)<10||e.stock[4]<2?Br(e)&&je(e)<10&&e.stock[2]?[3,"Make nails at Tools to reach Smithing 10 for your first dagger.","nails"]:e.stock[3]>=2?[0,"Refine two crude iron into wrought iron.","ref2"]:e.stock[2]?[0,"Refine one iron ore into crude iron.","ref1"]:e.lootDay===e.day?[4,"Rest to refresh daily salvage.","rest"]:[2,"Collect daily salvage for ore and spare metal.","loot"]:e.stamina<Gr?[4,"Rest before starting a piece.","rest"]:[3,o().type===3?"Choose Dagger for the working knife. Choose a style for each part.":"Choose four sword parts. After hammering, quench in the gold band and finish grinding."]:e.stock[0]>=2?[0,"Turn two hardwood into charcoal at Refine.","ref0"]:[2,"Collect daily salvage for more hardwood.","loot"]}function F(){let[w,Y,z]=L();h=i.count===0&&(!i.signature||je(e)<10)?z??"":"";let $=w>=5?()=>M(w):()=>y(w),te=g<0?B():"",Z=e.pending?.[0],I=Z?A("Resume "+Z.stage+" \xB7 "+e.pending.length+" \xD7 "+Ut[Z.type],()=>c.resume(),c.canResume(),"resume","primary")+A("Scrap unfinished work \xB7 materials spent",()=>{confirm("Discard unfinished work? All committed materials will be lost.")&&(c.scrap(),T("Work scrapped"))},!0,"scrap")+(c.canResume()?"":A("Rest to recover stamina",()=>y(4))):"";if(g>=0&&g!==w)return"";let S=A((w>=5?"Open ":"Walk to ")+[...Co,"Inventory","Perks"][w]+" \u2192",$,!0,"next"),H="<p>"+Y+"</p>"+(Z?I:g===w?"":S);if(g>=0)return H;let ie='<div class="nextStep"><small>Next step</small>'+H+"</div>";return x||Z||!i.count&&e.xp>0?ie+"<hr>"+te:te+"<hr>"+ie}function B(){let w=Uu(i),Y=i.count>=4&&!i.royal?"<p>Court \xB7 "+w.excellent+"/3 distinct Masterwork briefs \xB7 "+i.skill+"/15 guild points \xB7 "+(w.referral?"Regional referral earned":"Earn a recommendation with 4 personal trust and 6 standing in that region.")+"</p>":"",z=i.archive[0];return(z?.verdict?"<p>"+z.client+" \xB7 "+z.verdict+"</p>":"")+Y+Fu(i).map(q=>{let $=i.active,te=(q.type?"Working knife (Dagger) \xB7 Smithing 10":"Sword \xB7 Smithing "+(12+(q.tier-1)*15))+" \xB7 Tier "+q.tier+"+ \xB7 "+kt[Math.max(q.material,q.tier+3)]+" or better \xB7 "+q.focus.join(", ")+(q.minimum?" \u2265 "+q.minimum:" preferred")+(q.index===8?" \xB7 Masterwork":""),Z=$?"Due day "+q.due:q.days+" days including today",I=q.fee+" silver including "+q.deposit+" deposit, plus stock value \xB7 +5 for "+["Moonsteel","Midnight","River mist"][q.finish]+" on time",S=$?(q.replacement?"<p>Replacement supplies issued.</p>":"")+(e.day>q.due?"<p>Late delivery accepted without premium or trust.</p>":"")+(q.index>=2&&!e.pending.length?A("Release brief",()=>{for(let H of e.items)H.commission?.orderId===q.orderId&&delete H.commission;delete i.active,T("Brief released. Your stock is unchanged.")},!0,"releaseBrief","link"):""):A("Accept \xB7 "+q.client,()=>{Lg(i,q.index)&&T("Accepted \xB7 "+q.title)},!e.pending.length,"brief"+q.index);return'<div class="commission"><small>'+q.client+" \xB7 "+q.title+"</small><p>\u201C"+q.brief+'\u201D</p><div class="by">'+te+"<br>"+Z+" \xB7 "+I+"<br>Personal trust "+(i.trust?.[q.patronId]??0)+(q.index<2?" \xB7 Metal and charcoal supplied":"")+"</div>"+S+"</div>"}).join("<hr>")}function N(){return nx(i,A,t,ve)+'<small>WALK TO</small><div class="two">'+Co.map((w,Y)=>A(w,()=>y(Y),!0,"visit"+Y)).join("")+'</div><div class="milestone">'+Rl(e)+"<br>Renown "+e.shift.rep+" \xB7 "+Ho(e)+"</div>"+A(je(e)<30&&!ki(e).length?"Visitors arrive at Smithing 30":"Village orders \xB7 "+ki(e).length,()=>M(8),!0,"orders")+A("Production & staff",()=>M(7),!0,"staff")+'<div class="two">'+A("Guild poster",()=>y(5),!0,"visitPoster")+A("Market rates",()=>y(6),!0,"visitMarket")+A("Coffee & food",()=>y(7),!0,"visitFood")+A("Display",()=>y(8),!0,"visitDisplay")+"</div>"+A("Yard \xB7 Straw knight",()=>y(9),!0,"visitKnight")+k()}function V(){return'<div class="by">Smithing '+je(e)+" \xB7 "+e.stamina+" stamina</div>"}let O=(w,Y,z)=>Cl(e,w,Y,n,z),Q=ax(i,A,T,M,O,()=>y(3));function re(){if(!b()||jn||e.pending?.length||je(e)<30||document.hidden)return;let w=e.shift,Y=ki(e).find(te=>!te.due&&!te.seen);if(!Y||w.visitDay===e.day)return;v.pause();let z=document.createElement("dialog");z.id="visitor";let q={},$=(te,Z,I,S)=>(q[S]=Z,'<button id="'+S+'" class="'+(S.startsWith("accept")?"primary":"sub")+'">'+te+"</button>");z.innerHTML="<small>A VISITOR AT THE SMITHY</small><br>"+Q.orders(Y,$)+'<button id="later" class="sub">Review later in the journal</button>',document.body.append(z),z.onclose=()=>z.remove(),z.onclick=te=>{let Z=te.target.id;(Z==="later"||q[Z])&&(z.close(),z.remove(),q[Z]&&(M(8),q[Z]()))},z.showModal(),Y.seen=!0,w.visitDay=e.day,t(),n(580)}function W(){return"<p>One serving of each per day. Stamina stops at 120.</p>"+dd.map((w,Y)=>{let z=e.shift.meals?.[Y]===e.day;return A(w.name+" \xB7 "+w.price+' silver<div class="by">'+(z?"Back tomorrow":"+"+w.gain+" stamina")+"</div>",()=>T(Cp(i,Y)),!z&&e.stamina<120&&i.silver>=w.price,"meal"+Y)}).join("")+A("Return to work",C)}function ge(){return[!1,!0].map(w=>"<small>"+(w?"Dagger table":"Wall rack")+"</small>"+(Vu(e.items,w).map(Y=>'<p class="stockLine">'+c.image(Y)+Y.name+" \xB7 #"+Y.id+" \xB7 "+Y.value+" silver</p>").join("")||"<p>Space for five pieces.</p>")).join("<hr>")+A("Inspect stock",()=>c.open(!0))}function pe(){u("log").textContent="Day "+e.day+" \xB7 "+Di(e)+" \xB7 Journal",u("world").style.filter="brightness("+(e.shift.minute<360||e.shift.minute>=1260?.57:e.shift.minute>=1020?.8:1)+")",u("deskTime")&&(u("deskTime").textContent="D"+e.day+" \xB7 "+Di(e).slice(0,5)),u("queue")&&(u("queue").textContent=yf(e))}setInterval(()=>{i.loading||re(),pe()},500);function ee(){return V()+Bo(e).map(([[w,Y],[z,q],$],te)=>{let Z=Fo(e,10),I=Go(e,te?te<4?3.5:5:2.5),S=Or(e)>=$&&e.stock[w]>=Y&&(!te||e.stock[1]>=1)&&Tl(e)>=Z;return A(Y+" "+kt[w]+" \u2192 "+q+" "+kt[z]+(te===7?" + 1 crude iron":"")+'<div class="by">'+(Or(e)<$?"Requires Smithing "+$:(te?"1 charcoal \xB7 ":"")+Z+" stamina \xB7 "+hi(e,30))+"</div>",()=>O("Refining "+kt[z],I,()=>{let H=Ur(je(e),$).q,ie=yp(e,te);ie&&(Fr(e,z,q,H),di(i,30),T(Pi([H])+" \xB7 "+ie,"ref"+te))}),S,"ref"+te)}).join("")+k()}function ne(){return V()+"<p>One piece per firing.</p>"+(e.items.map((w,Y)=>{let z=Fo(e,16);return A(w.name+(w.id?" #"+w.id:"")+" \xB7 1 charcoal \xB7 "+z+" stamina \xB7 "+hi(e,45),()=>O("Salvage \xB7 "+w.name,Go(e,3+w.tier*.55),()=>{let q=bp(e,Y);q&&(Fr(e,w.id?3+w.tier:Math.max(4,w.tier+2),2,Ur(je(e),w.tier*5).q),di(i,45),T(q,"smelt"))}),e.stock[1]>=1&&Tl(e)>=z,"smelt"+Y)}).join("")||"<p>No salvage. Visit Trade.</p>")+k()}function Me(w){let Y=i.silver-w;return Y<0?-Y+" silver short":Y+" silver left"}function ue(){return(e.shift.tools?"":A("Improve bench \xB7 45 silver \xB7 10% faster routine work",()=>{i.silver-=45,e.shift.tools=!0,T("Bench improved")},i.silver>=45))+A("Sell from stock \u2192",()=>c.open(!0),!0,"tradeStudio")+A("Collect salvage \xB7 Free daily",()=>{let w=(e.day-1)%Ut.length,Y=Math.min(5,2+Math.floor(je(e)/20));e.items.push({type:w,tier:Y,name:"Salvaged "+Ut[w]}),e.stock[0]+=4,e.stock[2]+=2,e.lootDay=e.day,T("+4 hardwood \xB7 +2 ore \xB7 "+Ut[w],"loot")},e.lootDay!==e.day,"loot")+[0,2,1].map(w=>{let Y=[3,5,4][w];return A("Buy 4 "+kt[w]+" \xB7 "+Y+' silver<div class="by">'+e.stock[w]+" in stock \xB7 "+hi(e,15)+" \xB7 "+Me(Y)+"</div>",()=>{i.silver-=Y,di(i,15),e.stock[w]+=4,T("Bought 4 "+kt[w]+" \xB7 \u2212"+Y+" silver")},i.silver>=Y,"buy"+w)}).join("")+(e.helper?"<p>Mira \xB7 "+e.energy+" stamina</p>":A('Hire a charcoal burner \xB7 30 silver<div class="by">'+Me(30)+"</div>",()=>{i.silver-=30,e.helper=!0,T("Mira hired \xB7 Open Production to assign work")},i.silver>=30,"hire"))+k()}function we(){let w=A("Open forge \u2192",()=>c.open(!1),!0,"forgeStudio","primary"),Y=A("Tools \xB7 Nails & horseshoes",()=>c.open(!1,0),!0,"openTools")+A("Production & staff",()=>M(7));return Br(e)?(i.signature?"":A("Choose your mark",s,!0,"stamp","primary"))+w+Y+k():w+Y+"<p>Make nails and reach Smithing 5 to sign your mark. First dagger at 10.</p>"+k()}function Pe(){return Q.bed()}function _e(){return A(e.shift.goods[0]+" nails \xB7 "+e.shift.goods[1]+" horseshoes \u2192",()=>M(7))+A("Browse stock in 3D \u2192",()=>c.open(!0),!0,"stockStudio","primary")+(e.items.map((w,Y)=>'<p class="stockLine">'+c.image(w)+w.name+" \xB7 Tier "+w.tier+(w.id&&w.parts?" \xB7 #"+w.id+' <b class="testStatus">'+Ou(w)+"</b>":"")+(w.id===e.equipped?" \xB7 Equipped":"")+'</p><div class="row">'+(w.id&&w.parts?R(So(w)===3?"Practice":So(w)?"Continue test":"Test",()=>v.go(9,w.id),"testPiece"+w.id):"")+(w.id&&[0,3].includes(w.type)?R("Inspect",()=>r(w),"inspect"+Y):"")+(w.id?R(w.id===e.equipped?"Unequip":"Equip",()=>{e.equipped=e.equipped===w.id?null:w.id,T("Loadout updated")}):"")+R("Sell \xB7 "+(w.value||5),()=>{zr(e,Y),i.silver+=w.value||5,T("Sold "+w.name)},"sell"+Y)+R("Smelt \u2192",()=>y(1))+"</div><hr>").join("")||"<p>No weapons in stock.</p>")+k()}function fe(){return"<p>"+Rl(e)+"</p><p>Endurance "+e.end+" \xB7 +"+e.end*10+"% XP<br>Learning limit "+Uo(e)+" \xB7 "+e.xp+" XP</p>"+A("Raise Endurance \xB7 "+Sl(e)+" points",()=>{e.end++,T("Learning limit raised")},Sl(e)>0,"raise")+'<div class="by">Earn a point every 15 levels. Nails train to 10, horseshoes to 25. Forged designs train 50 levels past their requirement.</div>'+xp.map(([w,Y,z])=>"<p>"+(je(e)>=w?"\u2713 ":"")+w+" \xB7 "+Y+'</p><div class="by">'+z+"</div>").join("")+(e.helper?"<p>Mira \xB7 Smithing "+Math.floor(e.helperXP/10)+" \xB7 "+e.energy+" stamina</p>":"")}function ve(){E.clear(),qt(e),pe(),f.hidden||v.exhibit(e.items),f.dataset.station=String(g),u("meters").innerHTML=R("Smithing "+je(e)+" \u203A",()=>M(6),"skills")+'<span>Stamina <span class="bar"><div style="width:'+e.stamina+'%"></div></span>'+e.stamina+"</span><span>"+i.silver+" silver</span>"+R("Inventory ("+e.items.length+")",()=>M(5),"bag");let w='<div id="funds"><b id="balance">'+i.silver+" silver</b><span>"+e.stamina+' stamina</span><span id="deskTime">D'+e.day+" \xB7 "+Di(e).slice(0,5)+"</span>"+A("\xD7 Close",C,!0,"shut","link")+"</div>",Y=g<0?"":"<small>DAY "+e.day+" \xB7 SMITHING "+je(e)+" \xB7 "+e.xp+" XP</small><h1>"+[...Co,"Inventory","Perks","Production","Village orders","Guild poster","Market rates","Coffee & food","Finest stock"][g]+"</h1>",z=g<0?N():[ee,ne,ue,we,Pe,_e,fe,Q.staff,Q.orders,()=>'<img style="width:100%" src="'+vf+'" alt="Ye Smith\u2019s Calling \xB7 A guide to the trade">',()=>'<img style="width:100%" src="'+gf+'" alt="Market rates by quality in silver">',W,ge][g](),q='<div class="resources">'+kt.map((Z,I)=>'<span title="'+Z+" \xB7 "+Pi(Xt(e)[I])+'">'+Ao(I)+e.stock[I]+"</span>").join("")+"</div>";u("purse")?.remove(),f.insertAdjacentHTML("beforeend",'<div id="purse"><div class="milestone">'+(je(e)<30?"Visitors at Smithing 30 \xB7 "+je(e)+" / 30":Rl(e))+"</div>"+q+"</div>");let te=[["Overview",-1],["Inventory",5],["Perks",6]].map(([Z,I])=>A(Z,()=>M(I),!0,"",g===I?"link current":"link")).join("");d.innerHTML=w+q+'<div class="row deskNav">'+te+(i.signature?R("Mark",s):"")+'</div><div class="scrollDesk">'+Y+(a()?"":"<p>Session only \xB7 Storage unavailable</p>")+(x?'<div role="status" id="notice">'+x+"</div>":"")+'<div id="advice">'+F()+"</div>"+(g>=0&&g<=3&&(g===3?e.stamina:Tl(e))<Gr?A("Low stamina \xB7 Walk to rest",()=>y(4)):"")+z+"</div>",d.querySelector(".deskNav .current")?.setAttribute("aria-current","page"),document.querySelectorAll("#shop [data-act]").forEach(Z=>Z.onclick=E.get(Z.dataset.act))}function D(w=!1,Y=""){let z=f.hidden;if(f.hidden=!1,p.hidden=!0,x="",C(),v.set(!0),w)return M(-1,Y);z&&g>=0?M(g):ve()}return Object.assign(D,{follow:_})}var Ke=i=>document.getElementById(i),Yn=Ke("scene"),li=Ke("panel"),Ju=document.querySelector("dialog"),Px=document.querySelector("article"),ip=new rs,Zu=new Ln(-6,6,4,-4,.1,1e4);Zu.position.z=5e3;ip.add(At);var Qu=new yo({canvas:Yn,alpha:!0,antialias:!0});Qu.setPixelRatio(Math.min(devicePixelRatio,2));var ci=1,ed=.095,td=0,Ti,kn,Lx,Cs,rp=0,Lo=0,Is=0,kx=0,Po=new Map;function Pr(){At.rotation.set(ed,td,Lx,"ZYX"),At.scale.setScalar(Cs*ci);let i=new U(rp,0,0).applyQuaternion(At.quaternion).multiplyScalar(-Cs*ci);At.position.set(i.x+Lo,i.y+Is+kn*.015,0),Qu.render(ip,Zu),Ke("zoom").textContent=Math.round(ci*100)+"%",Ke("hint").textContent=ci>1?"Drag to pan":"Drag to rotate"}function nd(i,e){ci=e,rp=i,Lo=Is=td=0,ed=.095,Pr()}function Ei(){ku.value=0,Ke("light").value=0,nd(0,1)}function sp(){if(!Yn.clientWidth)return;Ti=Yn.clientWidth,kn=Yn.clientHeight;let i=!Ke("atelier").hidden&&!Ke("heat"),e=i&&[1,2,4].includes(kx),t=i?Math.max(0,kn-(e?185:155))*(e?.43:.72):kn*.59,n=e?Math.min(Ti*.78,Math.max(kn-110,80)*2.35):Ti*.83;Lx=-Math.atan2(t,n),Cs=Math.hypot(t,n)/10,Qu.setSize(Ti,kn,!1),Object.assign(Zu,{left:-Ti/2,right:Ti/2,top:kn/2,bottom:-kn/2}),Zu.updateProjectionMatrix(),Pr()}new ResizeObserver(sp).observe(Yn);function ml(i,e=Ti/2,t=kn*.485){let n=Math.max(1,Math.min(10,ci*i));Lo=(Lo-e+Ti/2)*n/ci+e-Ti/2,Is=(Is+t-kn*.485)*n/ci-t+kn*.485,ci=n,n===1&&(rp=Lo=Is=0),Pr()}Ke("minus").onclick=()=>ml(.8);Ke("plus").onclick=()=>ml(1.25);Ke("reset").onclick=Ei;Ke("blade").onclick=()=>nd(1.1,2.55);Ke("hilt").onclick=()=>{let i=Math.min(2.4,(kn-165)/Cs/3.38,Ti/Cs/4.35);nd(-3.21,i),Is=.39*Cs*i,Pr()};Ke("seal").onclick=()=>nd(-4.7,Math.min(7,kn/Cs*.88));Ke("light").oninput=i=>{ku.value=i.target.value*.016,Pr()};Yn.onwheel=i=>{i.preventDefault(),ml(Math.exp(-i.deltaY*.0016),i.offsetX,i.offsetY)};Yn.ondblclick=i=>ci>1?Ei():ml(3,i.offsetX,i.offsetY);Yn.onpointerdown=i=>{Yn.setPointerCapture(i.pointerId),Po.set(i.pointerId,i)};Yn.onlostpointercapture=i=>Po.delete(i.pointerId);Yn.onpointermove=i=>{let e=Po.get(i.pointerId);if(!e)return;Po.set(i.pointerId,i);let t=i.clientX-e.clientX,n=i.clientY-e.clientY;if(Po.size===2){let r=[...Po.values()].find(o=>o!==i),s=o=>Math.max(1,Math.hypot(o.clientX-r.clientX,o.clientY-r.clientY));ml(s(i)/s(e),(r.offsetX+i.offsetX)/2,(r.offsetY+i.offsetY)/2)}else ci>1&&!i.shiftKey?(Lo+=t,Is-=n):(ed+=n*.014,td+=t*.008);Pr()};Yn.onkeydown=i=>{i.key.startsWith("Arrow")&&(i.preventDefault(),td+=i.key==="ArrowRight"?.15:i.key==="ArrowLeft"?-.15:0,ed+=i.key==="ArrowUp"?.15:i.key==="ArrowDown"?-.15:0,Pr())};var Io,fl=!0;function Lr(i=470){if(!fl||!window.AudioContext)return;Io??=new AudioContext;let e=Io.createOscillator(),t=Io.createGain();e.frequency.value=i,e.connect(t),t.connect(Io.destination),t.gain.value=.05,t.gain.exponentialRampToValueAtTime(1e-4,Io.currentTime+.7),e.start(),e.stop(Io.currentTime+.71)}function Dx(){Ke("sound").innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none"><path d="M3 9H7L12 4V20L7 15H3Z '+(fl?"M15 8Q19 12 15 16M18 4Q26 12 18 20":"M16 9L22 15M22 9L16 15")+'"/></svg>'}Dx();Ke("sound").onclick=()=>{fl=!fl,Dx(),Lr()};var dl=["Moonsteel","Midnight","River mist"],R2=["#697580,#f6fcff,#919fa8","#223241,#9aafcd,#364962","#817463,#efe8d5,#80796c"];function id(i){return'<svg width="41" height="41" viewBox="0 0 100 100"><path fill="none" stroke="currentColor" stroke-width="4" d="M'+Mo[i].join(" L")+'"/></svg>'}var Nx="makers-career-v2",We={signature:null,skill:0,silver:0,count:0,archive:[],finish:0,royal:!1},pl=!0;try{let i=localStorage.getItem(Nx);i?(We=JSON.parse(i),!We.version&&!localStorage.getItem("makers-before-09")&&localStorage.setItem("makers-before-09",i)):We.archive=JSON.parse(localStorage.getItem("makers-v1")||"[]").map(({m:e,f:t,initials:n})=>({m:e,f:t,initials:n||""}))}catch{pl=!1}var tp=document.hidden?null:performance.now();function op(){let i=performance.now();tp!=null&&(We.playMs=(We.playMs??0)+i-tp),tp=document.hidden?null:i}document.addEventListener("visibilitychange",op);function gl(){op(),We.shop?.shift&&(tl(We),kg(We),We.shop.pending.some(i=>i.type===0)&&(We.firstSwordMs??=We.playMs)),We.version=Nu;try{localStorage.setItem(Nx,JSON.stringify(We)),pl=!0}catch{pl=!1}}var or=()=>Ig(We.skill),rd=()=>af(We),np=i=>ws[i.m]+(i.initials?" \xB7 "+i.initials:"");function ko(i){wo(i.f,i.m,i.initials,i.wear??(Lt?.wear||0),i.parts||Lt?.parts,i.type??Lt?.type??0),Pr()}function sd(i){Px.innerHTML=i,Ju.showModal()}Ke("close").onclick=()=>Ju.close();Ke("bench").onclick=()=>hl();Ke("help").onclick=()=>{sd(`<small>WORKSHOP GUIDE</small>
<p><label>Workshop graphics <select id="graphics"><option value="auto">Automatic</option><option value="low">Performance</option><option value="medium">Balanced</option><option value="high">High</option></select></label> <span id="graphicsStatus"></span></p><h2>Your first shift</h2><p>Walk in through the gap in the woven fence, or select a station to walk there. Use WASD to walk, move the mouse to look and press E near a station. Tap Alt to toggle the cursor. Click the workshop for continuous mouse capture and press Esc to release. On touchscreens use the left stick and swipe to look. J opens the journal with routes to every station. H hides labels. Accept Osric\u2019s working knife in the journal. Make nails at Forge \u2192 Tools to train and choose your mark. Rest at the cot and visit Trade for daily salvage.</p>
<p>Trace your mark once. Each new commission bears it automatically. Choose Mark in the workshop to update it. Earlier pieces keep their original signatures.</p>
<p>Deliver for 1 guild point or pass the optional guild trial for 2. Match a patron\u2019s preferred finish for 5 extra silver. Select your rank to see unlocks.</p>
<p>Drag to rotate, scroll or pinch to zoom, then drag to pan. Shift-drag or use the arrow keys on the sword to rotate a close-up.</p>
<p>At Forge, choose parts and start work. Resume unfinished pieces from the journal. Inspect or sell finished work in Stock. Progress is stored in this browser.</p>`);let i=Ke("graphics");i.value=Iu(),i.onchange=()=>{try{localStorage.setItem(Kh,i.value),Ke("graphicsStatus").textContent="Applies on reload."}catch{Ke("graphicsStatus").textContent="Storage unavailable."}}};function Ku(){let i=or(),e=Si[i+1];return`<button id="career"><span>${Si[i].name} \u203A</span><span>${We.silver} silver</span></button>
 <div class="track"><div style="width:${e?100*(We.skill-Si[i].skill)/(e.skill-Si[i].skill):100}%"></div></div>
 <div class="by stats">${We.skill} guild points \xB7 ${e?e.skill-We.skill+" to "+e.name:"All marks unlocked"}</div>
 ${pl?"":"<p>Storage unavailable. Progress lasts for this session only.</p>"}`}function Ux(){sd("<small>GUILD REGISTER</small><h2>Mark progression</h2><p>"+We.skill+" guild points \xB7 "+We.count+" delivered \xB7 "+We.silver+" silver</p>"+Si.map((i,e)=>`
 <div class="tier ${e>or()?"locked":""}"><div class="label">${i.name}<span>${i.skill} guild points \xB7 ${e?e+" letter"+(e>1?"s":""):"No letters"}</span></div>
 <div class="row">${i.marks.map(t=>id(t)).join("")}</div></div>`).join("")+"<p>New briefs earn one point or two with the trial. Repeated work needs excellence after two deliveries. Read court requirements in the journal.</p>")}function ju(){Ke("career").onclick=Ux}function xl(){if(!Lt)return hl();if(!We.signature)return ap();let i=rd(),e=nl(i,{...Lt,f:We.finish},Ai.day);if(!We.active||!e.accepted){li.innerHTML=Ku()+"<h1>"+Lt.name+"</h1><p>"+(We.active?e.verdict:"Accept a brief in the journal first.")+'</p><button class="primary" id="keepPiece">Keep in stock</button>',Ke("keepPiece").onclick=hl,ju(),ko(Lt);return}li.innerHTML=Ku()+`<small>${Lt.quality.toUpperCase()} \xB7 COMMISSION &nbsp; ${String(We.count+1).padStart(2,"0")}</small><h1>${i.title}</h1>
 <p>\u201C${i.brief}\u201D</p><div class="by">\u2014 ${i.client}</div>
 <div class="label">Finish<span>${dl[We.finish]}</span></div><div class="row">${R2.map((t,n)=>`<button title="${dl[n]}" aria-pressed="${n===We.finish}" class="metal choice ${n===We.finish?"selected":""}" style="background:linear-gradient(130deg,${t})"></button>`).join("")}</div>
 <div class="by">${e.checks.map(t=>t.key+" "+t.score).join(" \xB7 ")} \xB7 ${e.late?"Late \xB7 no premium":"+5 silver for "+dl[i.finish]}</div>
 <button id="edit">${id(Lt.m)}<span>${np(Lt)}</span><span>Keep in stock \u203A</span></button>
 <button class="primary" id="deliver">Deliver \xB7 ${e.paid} silver</button>
 <button id="trial" class="sub">Guild trial \xB7 +1 bonus guild point</button>`,ju(),li.querySelectorAll(".metal").forEach((t,n)=>t.onclick=()=>{We.finish=n,Lt.f=n,gl(),Lr(),xl(),li.querySelectorAll(".metal")[n].focus()}),Ke("edit").onclick=hl,Ke("deliver").onclick=()=>Fx(!1),Ke("trial").onclick=I2,ko({...Lt,f:We.finish})}function ap(){Lt=null,lp(),Ei();let i={...We.signature||{m:16,initials:""}},e=or(),t=Si.slice(0,e+1).flatMap(r=>r.marks);li.innerHTML=Ku()+`<small>SMITH\u2019S SIGNATURE</small><h1>${We.signature?"Change your mark":"Choose your mark"}</h1>
 <p>${We.signature?"Your new mark will appear on future pieces. Your collection keeps its original seals.":"Every piece you deliver will carry this mark. You can change it as your skill grows."}</p>
 <div class="label">Symbol<span id="symbol"></span></div>
 <div class="marks ${e===0?"starter":""}">${t.map(r=>`<button title="${ws[r]}" class="choice">${id(r)}</button>`).join("")}</div>
 ${e?`<label class="label">Initials \xB7 up to ${e}<input id="letters" maxlength="${e}" placeholder="${"ABC".slice(0,e)}" autocomplete="off"></label>`:'<div class="by bonus">Lettering unlocks at Journeyman \xB7 3 guild points</div>'}
 <button class="primary" id="sign">${We.signature?"Update":"Set"} maker\u2019s mark</button>
 <button class="sub" id="cancel">${We.signature?"Keep current mark":"View skill unlocks"}</button>`,ju();function n(){Ke("symbol").textContent=ws[i.m],li.querySelectorAll(".choice").forEach((r,s)=>{r.classList.toggle("selected",t[s]===i.m),r.setAttribute("aria-pressed",String(t[s]===i.m))}),ko({...i,f:0,wear:Math.max(0,1-je(Ai)/28)})}li.querySelectorAll(".choice").forEach((r,s)=>r.onclick=()=>{i.m=t[s],Lr(),n(),Ke("seal").click()}),e&&(Ke("letters").value=i.initials,Ke("letters").oninput=r=>{i.initials=r.target.value.toUpperCase().replace(/[^A-Z]/g,"").slice(0,e),r.target.value=i.initials,n(),Ke("seal").click()}),Ke("sign").onclick=()=>C2(i),Ke("cancel").onclick=We.signature?()=>{Ei(),xl()}:Ux,n()}Ke("library").onclick=()=>{let i=We.archive;sd("<small>WORKSHOP ARCHIVE</small><h2>Collection</h2>"+(i.length?i.map((e,t)=>`<button class="entry">${id(e.m)}<div>${e.title||"Prototype"} \xB7 #${i.length-t}<div class="by">${dl[e.f]} \xB7 ${np(e)}</div></div></button>`).join(""):"<p>Deliver your first commission to display it here.</p>")),Px.querySelectorAll(".entry").forEach((e,t)=>e.onclick=()=>{Ju.close(),Lt=null,lp(),Ei();let n=i[t];ko(n),li.innerHTML=`<small>COLLECTION \xB7 #${i.length-t}</small><h1>${n.title||"Prototype"}</h1><p>${n.client||"From your original workshop"}</p><div class="by">${n.quality||""}</div>
 <div class="divider"></div><p>${dl[n.f]} \xB7 ${np(n)}</p>${n.paid?`<p>${n.paid} silver \xB7 +${n.gain} guild points${n.standing==null?"":`<br>+${n.trustGain} trust \xB7 +${n.standing} standing in ${n.regionId}`}</p>`:""}
 <button class="primary" id="back">Return to workshop</button>`,Ke("back").onclick=Ke("bench").onclick})};function Fx(i){let e=or(),t=rd();if(!We.active||!Lt||!Ai.items.includes(Lt))return;let n=Dg(We,i,Lt);Object.assign(We,n),op(),Lt.type===0&&(We.firstSwordDeliveryMs??=We.playMs),Lt=null,gl(),Lr(780);let r=n.archive[0];Ei(),ko(r),li.innerHTML=Ku()+`<small>COMMISSION DELIVERED</small><h1>${t.title}</h1><p>\u201C${r.verdict}${Xp(r.results?.grind)}\u201D</p><div class="by">\u2014 ${t.client}</div>
 <div class="divider"></div><p>+${r.paid} silver &nbsp; \xB7 &nbsp; +${r.gain} guild points<br>+${r.trustGain} trust \xB7 +${r.standing} standing in ${r.regionId}</p>
 ${e<or()?`<button class="promotion" id="upgrade">Promoted to ${Si[or()].name}<br><span>${Si[or()].marks.length} new symbols \xB7 ${or()} initial${or()>1?"s":""} \u203A</span></button>`:""}
 <button class="primary" id="back">Return to workshop \u2192</button>`,ju(),Ke("upgrade")&&(Ke("upgrade").onclick=ap),Ke("back").onclick=xl}function C2(i){let e=Mo[i.m],t=0;sd("<small>YOUR SIGNATURE</small><h2>"+ws[i.m]+'</h2><p>Trace the gold points in order, returning to the start. Drag or tap each point.</p><svg id="trace" viewBox="0 0 100 100"></svg><button class="primary" id="step"></button>');let n=Ke("trace");function r(){n.innerHTML='<circle cx="50" cy="50" r="48" stroke="#977443" fill="#101617"/><path stroke="#73634a" stroke-dasharray="2 2" fill="none" d="M'+e.join(" L")+'"/>'+(t?'<path stroke="#fbd489" stroke-width="2" fill="none" d="M'+e.slice(0,t).join(" L")+'"/>':"")+e.slice(0,-1).map(([a,l])=>'<circle cx="'+a+'" cy="'+l+'" r="1.5" fill="#b9a681"/>').join("")+'<circle cx="'+e[t][0]+'" cy="'+e[t][1]+'" r="5" fill="#f4c77d"/><text x="'+e[t][0]+'" y="'+(e[t][1]+2)+'" text-anchor="middle" fill="#101010" font-size="7">'+(t+1)+"</text>",Ke("step").textContent="Trace point "+(t+1)+" of "+e.length}function s(){if(Lr(350+t*45),++t<e.length)return r();We.signature={...i},gl(),Ju.close(),Ei(),od.follow("mark","Your mark is ready")||xl()}Ke("step").onclick=s,n.onpointerdown=a=>{n.setPointerCapture(a.pointerId),o(a)},n.onpointermove=a=>{a.buttons&&o(a)};function o(a){if(t>=e.length)return;let l=n.getBoundingClientRect(),[c,u]=e[t];Math.hypot((a.clientX-l.left)*100/l.width-c,(a.clientY-l.top)*100/l.height-u)<8&&s()}r()}function I2(){let i={...Lt,f:We.finish};Ei();let e=[i,{...i,m:(i.m+1)%ws.length},{...i,f:(i.f+1)%3}];for(let r=2;r;r--){let s=Math.floor(Math.random()*(r+1));[e[r],e[s]]=[e[s],e[r]]}li.innerHTML='<small>GUILD TRIAL</small><h1>Find your work</h1><p>Compare all three pieces. Look closely at the finish and your seal.</p><div class="row">'+["I","II","III"].map(r=>'<button class="choice">'+r+"</button>").join("")+'</div><p id="note" role="status"></p><button class="primary" id="pick">Identify & deliver</button><button class="sub" id="leave">Return to workshop</button>';let t=li.querySelectorAll(".choice"),n;t.forEach((r,s)=>r.onclick=()=>{n=s,t.forEach(o=>o.classList.toggle("selected",o===r)),ko(e[s]),Ke("note").textContent=""}),Ke("leave").onclick=Ke("bench").onclick,t[0].click(),Ke("pick").onclick=()=>{if(e[n]!==i){Lr(170),Ke("note").textContent="Look again. The "+(e[n].m===i.m?"finish":"mark")+" is different.";return}Fx(!0)}}var Ai=We.shop??=vp(),Lt=null;function lp(){cp.close(),Ke("shop").hidden=!0,document.querySelector("main").hidden=!1,sp()}function Bx(i){Lt=i,We.finish=i.f||0,lp(),Ei(),xl()}wl(Ai);if((We.version??0)<14){We.count>=8&&We.skill>=15&&(Ai.shift?.rep??0)>=20&&(We.legacyCourt=!0);for(let i of[...Ai.pending,...Ai.items])i.commission?.orderId?.startsWith("letter-")&&delete i.commission}var cp=Yg(We,gl,i=>{kx=i.type,wo(i.f||0,i.m??16,i.initials,i.wear||0,i.parts,i.type),sp()},(i,e)=>Eg(Qu,ip,i,e),hl,Bx,Lr,Ei,rd,(i,e)=>od.follow(i,e)),od=Ix(We,Ai,gl,Lr,Bx,ap,rd,()=>pl,()=>fl,cp);function hl(){cp.close(),Lt=null,od()}od(!!Ai.pending?.length||!We.count&&je(Ai)<30);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
