
// --- matrix rain
const cv=document.getElementById('rain'),cx=cv.getContext('2d');let ys;
function rs(){cv.width=innerWidth;cv.height=innerHeight;ys=Array(Math.ceil(cv.width/16)).fill(0).map(()=>Math.random()*60)}
rs();addEventListener('resize',rs);const CH='01$#<>{}/\\;=+';
setInterval(()=>{cx.fillStyle='rgba(5,8,7,.12)';cx.fillRect(0,0,cv.width,cv.height);cx.fillStyle='#35ff8a';cx.font='14px monospace';
ys.forEach((y,i)=>{cx.fillText(CH[Math.random()*CH.length|0],i*16,y*16);ys[i]=y*16>cv.height&&Math.random()>.975?0:y+1})},60);

// --- mini Python (a Python subset translated to JS; runs fully in the browser)
const S=v=>v===true?'True':v===false?'False':v===null?'None':String(v);
function T(e){return e.split(/(f?"(?:[^"\\]|\\.)*"|f?'(?:[^'\\]|\\.)*')/).map((p,i)=>{
 if(i%2){if(p[0]=='f')return'`'+p.slice(2,-1).replace(/`/g,'\\`').replace(/\{([^}]+)\}/g,(_,x)=>'${'+T(x)+'}')+'`';return p}
 return p.replace(/\bTrue\b/g,'true').replace(/\bFalse\b/g,'false').replace(/\bNone\b/g,'null').replace(/\band\b/g,'&&').replace(/\bor\b/g,'||').replace(/\bnot\b/g,'!').replace(/\bstr\(/g,'String(').replace(/\bint\(/g,'parseInt(').replace(/\bfloat\(/g,'parseFloat(').replace(/\.upper\(\)/g,'.toUpperCase()').replace(/\.lower\(\)/g,'.toLowerCase()').replace(/\blen\(([^()]*)\)/g,'($1).length').replace(/([\w.)\]]+)\s*\/\/\s*([\w.(]+)/g,'Math.floor($1/$2)')}).join('')}
function compile(src){let o=[],st=[],hd=-1;const IE='IndentationError: expected an indented block';
 for(const r of src.split('\n')){const t=r.trim();if(!t||t[0]=='#')continue;const ind=r.length-r.trimStart().length;
  if(hd>=0&&ind<=hd)throw Error(IE);hd=-1;
  while(st.length&&ind<=st[st.length-1]){st.pop();o.push('}')}
  const s=t.replace(/\s+#[^"']*$/,'');let m;
  if(m=s.match(/^(if|elif|while) (.*):$/)){o.push((m[1]=='elif'?'else if':m[1])+'('+T(m[2])+'){'+(m[1]=='while'?'__g();':''));st.push(ind);hd=ind}
  else if(s=='else:'){o.push('else{');st.push(ind);hd=ind}
  else if(m=s.match(/^for (\w+) in range\((.*)\):$/)){const a=m[2].split(',').map(T);if(a.length<2)a.unshift('0');o.push(`for(var ${m[1]}=${a[0]};${m[1]}<${a[1]};${m[1]}++){`);st.push(ind);hd=ind}
  else if(m=s.match(/^for (\w+) in (.*):$/)){o.push(`for(var ${m[1]} of ${T(m[2])}){`);st.push(ind);hd=ind}
  else if(m=s.match(/^([A-Za-z_]\w*)\s*=(?!=)\s*(.*)$/))o.push('var '+m[1]+'='+T(m[2])+';');
  else o.push(T(s)+';')}
 if(hd>=0)throw Error(IE);return o.concat(st.map(()=>'}')).join('\n')}
function runMini(src){const o=[];let n=0;const SAFE={String,parseInt,parseFloat,Math,Number};
 const P=new Proxy({print:(...a)=>o.push(a.map(S).join(' '))},{has:(t,k)=>typeof k=='string'&&k!='__g'&&k!='P'&&k!='undefined',
  get:(t,k)=>{if(typeof k=='symbol')return;if(k in t)return t[k];if(k in SAFE)return SAFE[k];throw new ReferenceError(k)},set:(t,k,v)=>(t[k]=v,true)});
 try{new Function('P','__g','with(P){'+compile(src)+'\n}')(P,()=>{if(++n>1e5)throw Error('RuntimeError: infinite loop')})}
 catch(e){return{o:o.join('\n'),e:e instanceof ReferenceError?`NameError: name '${e.message}' is not defined`:e instanceof SyntaxError?'SyntaxError: invalid syntax':/^\w+Error:/.test(e.message)?e.message:'RuntimeError: '+e.message}}
 return{o:o.join('\n'),e:null}}
async function grade(code,s){const r=await runPy(code);if(r.e)return[0,r.e];
 if(r.o.trim()!==s.x)return[0,'OUTPUT MISMATCH\n--- expected ---\n'+s.x+'\n--- got ---\n'+r.o];
 if(s.m&&!s.m.every(m=>m.test(code)))return[0,'Output is right, but the mission wants the technique from the briefing. Re-read it and try again.'];
 if(s.n&&s.n.some(n=>n.test(code)))return[0,'Output is right, but you typed the answer instead of computing it.'];
 return[1,r.o]}

// --- levels
const B1='GHOSTKEY v1.0 ONLINE',B2=B1+'\nWelcome, ghost';
const LV=[
{t:'PRINT()',host:'gate.motorpool.kremlin.ru',
 l:`NODE 01 — gate.motorpool.kremlin.ru\n\nEvery program starts by talking. In Python, print() makes the machine speak.\n\nText inside quotes is called a string:\n\n    print("hello, world")\n\nEach print() writes one new line. Quotes and parentheses must match, or the machine refuses you.\n\nTEST LAB: pass 3 drills to unlock your terminal.`,
 d:[{p:'Print exactly: HELLO WORLD',x:'HELLO WORLD',m:[/print\(/]},{p:'Print exactly: ACCESS GRANTED',x:'ACCESS GRANTED',m:[/print\(/]},{p:'Use two print() calls to output two lines: LOADING then DONE',x:'LOADING\nDONE',m:[/print[\s\S]*print/]}],
 b:{p:'Print the banner: GHOSTKEY v1.0 ONLINE',x:B1,m:[/print\(/]}},
{t:'VARIABLES',host:'vault.cayman-ledger.ky',
 l:`NODE 02 — vault.cayman-ledger.ky\n\nA variable is a labeled box that stores a value:\n\n    agent = "ghost"\n    power = 6 * 7\n\nPrint the box by its name (no quotes):\n\n    print(agent)\n\nAn f-string drops variables into text. Put an f before the quote and wrap names in curly braces:\n\n    print(f"Welcome, {agent}")`,
 d:[{p:'Make a variable agent holding "ghost", then print the variable.',x:'ghost',m:[/agent\s*=/,/print\(agent\)/]},{p:'Make target = "CIA", then use an f-string to print: Hacking CIA',x:'Hacking CIA',m:[/target\s*=/,/f["'].*\{target\}/]},{p:'Set power = 6 * 7 and print power.',x:'42',m:[/power\s*=\s*6\s*\*\s*7/,/print\(power\)/]}],
 b:{p:'Store handle = "ghost", then print an f-string that says: Welcome, ghost (use {handle}).',x:B2,m:[/handle\s*=/,/f["'].*\{handle\}/]}},
{t:'IF / ELSE',host:'mainframe.langley.gov',
 l:`NODE 03 — mainframe.langley.gov\n\nPrograms make decisions. "if" runs code only when a condition is true. The code under it is indented 4 spaces, and the header ends with a colon:\n\n    if hp > 5:\n        print("STRONG")\n    elif hp > 0:\n        print("ALIVE")\n    else:\n        print("DEAD")\n\nOne = stores a value. Two == asks "are these equal?"`,
 d:[{p:'Set x = 10. If x > 5, print BIG.',x:'BIG',m:[/x\s*=\s*10/,/if\s+x\s*>\s*5\s*:/]},{p:'Set code = "1337". If code == "1337" print OPEN, else print LOCKED.',x:'OPEN',m:[/if[\s\S]*==[\s\S]*else\s*:/]},{p:'Set hp = 3. If hp > 5 print STRONG, elif hp > 0 print ALIVE, else print DEAD.',x:'ALIVE',m:[/hp\s*=\s*3/,/elif/,/else\s*:/]}],
 b:{p:'Create password = "ghost". If password == "ghost" print ACCESS GRANTED, else print ACCESS DENIED.',x:B2+'\nACCESS GRANTED',m:[/password\s*=/,/if\s+password\s*==/,/else\s*:/]}}];
const V=[['E','#35ff8a','Oligarch’s Yacht Wi-Fi','MY Leviathan, Monaco','variables · f-strings'],['D','#27e6ff','Kremlin Motor Pool Gate','Moscow, RU','if / else'],['C','#ffe14d','Offshore Ledger Heist','Kozlov Holdings, Cayman Islands','loops · lists'],['B','#ff9b2b','Langley After Dark','CIA mainframe, Virginia','functions'],['A','#ff2bd6','Satellite Uplink Hijack','Orbital relay SAT-7','dictionaries'],['S','#ff4d5e','The Lunar Vault','Selene Colony server farm','everything']];

// --- game state & UI
const $=id=>document.getElementById(id);
let L=0,D=0,ok=[0,0,0],labs=['','',''],tw;const PH='# write your code below\n';
function typeIt(el,t){clearInterval(tw);let i=0;el.textContent='';el.classList.add('cur');tw=setInterval(()=>{el.textContent=t.slice(0,i+=3);if(i>=t.length){clearInterval(tw);el.classList.remove('cur')}},12)}
function pips(){$('dp').innerHTML=[0,1,2].map(i=>`<button class="dp ${D==i?'on':''} ${ok[i]?'ok':''}" onclick="sel(${i})">${ok[i]?'✔':i+1}</button>`).join('');
 const n=ok.filter(x=>!x).length;$('lock').hidden=!n;$('lock').innerHTML='🔒 TERMINAL LOCKED<br>pass '+n+' more drill'+(n>1?'s':'')+' to unlock'}
function sel(i){labs[D]=$('lab').value;D=i;$('lab').value=labs[i]||PH;$('lo').textContent='';$('lo').className='out';
 $('mis').innerHTML='<b>DRILL '+(i+1)+'/3:</b> '+LV[L].d[i].p;pips()}
function load(){const v=LV[L];ok=[0,0,0];labs=['','',''];D=0;$('lab').value='';const t=$('term').value.replace(/\s*$/,'');
 $('term').value=t+'\n\n# --- LEVEL '+(L+1)+': '+v.t+' ---\n';$('ex').disabled=false;$('to').textContent='';$('to').className='out';
 $('obj').innerHTML='<b>BUILD:</b> '+v.b.p;typeIt($('les'),v.l);sel(0);
 $('pips').innerHTML=LV.map((_,i)=>`<i class="${i<L?'d':i==L?'a':''}"></i>`).join('');$('stat').textContent='NODE '+(L+1)+'/'+LV.length+' // '+v.host}
$('rt').onclick=async()=>{const[p,t]=await grade($('lab').value,LV[L].d[D]);$('lo').className='out '+(p?'ok':'bad');$('lo').textContent=(p?'✔ PASS\n':'✘ FAIL\n')+t;
 if(p){ok[D]=1;pips();setTimeout(()=>{const n=ok.indexOf(0);if(n>=0)sel(n)},1300)}};
$('ex').onclick=async()=>{const[p,t]=await grade($('term').value,LV[L].b);$('to').className='out '+(p?'ok':'bad');$('to').textContent=(p?'$ python ghostkey.py\n':'✘ BREACH FAILED\n')+t;if(p){$('ex').disabled=true;setW(W+250);toast('+◈ 250 // NODE BREACHED');setTimeout(()=>breach(L==LV.length-1),700)}};
function breach(last){if(last===0&&L==LV.length-1)last=true;const o=$('ov'),ol=$('ol'),bg=$('big');o.hidden=false;ol.textContent='';bg.style.opacity=0;
 bg.textContent=last?'CONTRACTS UNLOCKED':'ACCESS GRANTED';
 ['> scanning ports ............ [OK]','> bypassing firewall ........ [OK]','> injecting ghostkey.py ..... [OK]',last?'> CONTRACT BOARD DECRYPTED':'> ROOT ACCESS: '+LV[L].host].forEach((l,i)=>setTimeout(()=>ol.textContent+=l+'\n',i*450));
 setTimeout(()=>bg.style.opacity=1,1900);setTimeout(()=>{o.hidden=true;if(last)vault();else{L++;load()}},3400)}
function vault(){$('game').hidden=true;$('vault').hidden=false;$('stat').textContent='VAULT // UNLOCKED';$('pips').innerHTML=LV.map(()=>'<i class="d"></i>').join('');
 $('vg').innerHTML=V.map((v,i)=>`<div class="p card" style="color:${v[1]};border-color:${v[1]}" onclick="pick(${i})"><span class="rk">${v[0]}</span><h4>${v[2]}</h4><small>TARGET: ${v[3]}</small><span class="tag">${i?'OPTIONAL':'RECOMMENDED NEXT'}</span> <span class="tag">${v[4]}</span></div>`).join('')}
function pick(i){const v=V[i];$('vm').textContent='> contract: '+v[2]+' [RANK '+v[0]+']\n> target: '+v[3]+'\n> decrypting ....... [DEMO]\n> The full mission loads here: a story briefing, your ghostkey.py as the starting toolkit, and goals to solve with '+v[4]+'.'}
document.addEventListener('keydown',e=>{const a=e.target;if(a.tagName!='TEXTAREA')return;
 if(e.key=='Tab'){e.preventDefault();a.setRangeText('    ',a.selectionStart,a.selectionEnd,'end')}
 if(e.key=='Enter'){const s=a.selectionStart,ln=a.value.slice(0,s).split('\n').pop(),ind=ln.match(/^ */)[0]+(ln.trimEnd().endsWith(':')?'    ':'');e.preventDefault();a.setRangeText('\n'+ind,s,a.selectionEnd,'end')}});
// --- economy, exams, contracts (these override the old vault()/pick())
const K=[
{w:'The gate guard shouts two lines into the intercom: first the word BREACH, then, on a new line, the word DETECTED. Make your program shout exactly that.',x:'BREACH\nDETECTED',m:[/print[\s\S]*print/],s:'print("GHOSTKEY v1.0 ONLINE")'},
{w:'Agent viper starts with 9 credits and buys a tool for 4. Store the agent’s name and the credits remaining, then announce exactly: viper has 5 credits left. The name and the remaining credits must come from your stored values, not be typed into the announcement.',x:'viper has 5 credits left',m:[/=\s*"viper"/,/-/],n:[/5 credits/],s:'handle = "ghost"\nprint(f"Welcome, {handle}")'},
{w:'A firewall reports a threat level of 7. Above 5 means LOCKDOWN. Above 0 but not above 5 means WATCHING. Anything else means CLEAR. Store the level and have the program print the right word.',x:'LOCKDOWN',m:[/=\s*7/,/elif/,/else\s*:/],s:'password = "ghost"\nif password == "ghost":\n    print("ACCESS GRANTED")\nelse:\n    print("ACCESS DENIED")'}];
const C=[
{r:'E',c:'#35ff8a',t:'Oligarch’s Yacht Wi-Fi',tg:'MY Leviathan, Monaco',p:500,s:'The oligarch’s superyacht beams its guest list to a rented satellite, and you are inside the router. Store the yacht’s name, Leviathan, and the guest count, 12, as variables, then have your payload report exactly: Leviathan hosting 12 guests',x:'Leviathan hosting 12 guests',m:[/=\s*"Leviathan"/,/=\s*12/]},
{r:'D',c:'#27e6ff',t:'Kremlin Motor Pool Gate',tg:'Moscow, RU',p:900,s:'A badge reader guards the motor pool. Badge 4471 was just scanned. Badges numbered above 4000 are cleared; everything else trips the alarm. Print what the reader should say for badge 4471: GATE OPEN or ALARM.',x:'GATE OPEN',m:[/4471/,/if/,/else/]},
{r:'C',c:'#ffe14d',t:'Offshore Ledger Heist',tg:'Kozlov Holdings, Cayman Islands',p:1800,s:'The ledger prints one account number per line, 1 through 5. Reproduce the printout exactly.',x:'1\n2\n3\n4\n5',m:[/for\s|while\s/],intel:'NULLBYTE’s packet: “Repetition is the whole game. for n in range(1, 4): runs its indented lines with n = 1, 2, 3. The top number is never reached.”'},
{r:'B',c:'#ff9b2b',t:'Langley After Dark',tg:'CIA night-shift mainframe, Virginia',p:4000,s:'The night shift logged ten sensor pings, numbered 1 through 10. Auditing wants one number: their sum. Print only that total.',x:'55',m:[/for\s|while\s/,/\+/],intel:'DELILAH’s packet: “Start a counter at 0. Each pass through a loop, add to it. Print after the loop, not inside it.”'},
{r:'A',c:'#ff2bd6',t:'Satellite Uplink Hijack',tg:'Orbital relay SAT-7',p:9000,demo:1},{r:'S',c:'#ff4d5e',t:'The Lunar Vault',tg:'Selene Colony server farm',p:25000,demo:1}];
const FX=[{id:'NULLBYTE',av:'N0',p:600,c:2,q:'Kozlov keeps his books like a man who expects to be robbed. Wire me, and I will send you the door.'},{id:'DELILAH',av:'DD',p:1500,c:3,q:'Langley’s night shift runs on cold coffee and legacy code. I know which door they forgot to lock.'}];
const TL=[{id:'sniff',n:'SNIFFER.py',p:400,d:'Intercepts the target’s expected output and shows it in every contract briefing.'},{id:'tor',n:'TORCHAIN',p:1000,d:'Routes every job through a 7-hop relay chain. +25% payout on all contracts.'},{id:'amb',n:'AMBER CRT SKIN',p:700,d:'Warm phosphor display mod. Adds an AMBER switch to your HUD.'}];
let W=0,shown=0,wi,U={0:1,1:1},DN={},O={};
function setW(v){W=v;clearInterval(wi);wi=setInterval(()=>{const d=W-shown;shown+=Math.abs(d)<5?d:Math.trunc(d/5);$('wal').textContent='◈ '+shown.toLocaleString();if(shown==W)clearInterval(wi)},40);$('wal').classList.add('fl');setTimeout(()=>$('wal').classList.remove('fl'),500)}
function toast(t){const e=$('ts');e.textContent=t;e.hidden=false;clearTimeout(e._t);e._t=setTimeout(()=>e.hidden=true,3200)}
function tx(el,ls,cb){el.style.display='block';el.textContent='';ls.forEach((l,i)=>setTimeout(()=>el.textContent+=l+'\n',i*500));setTimeout(cb,ls.length*500+300)}
function tt(el,t){let i=0;const v=setInterval(()=>{el.textContent=t.slice(0,i+=2);if(i>=t.length)clearInterval(v)},18)}
function modal(h,story,spec,onPass){$('mb').innerHTML=`<h3><span>${h}</span><button class="tb" onclick="$('md').hidden=true">✕ CLOSE</button></h3><div class="les" style="min-height:0">${story}</div>`+(spec?`<textarea id="mc" spellcheck="false" autocapitalize="off" autocomplete="off">${PH}</textarea><button id="mr">▶ RUN</button><pre id="mo" class="out"></pre>`:'');$('md').hidden=false;
 if(spec)$('mr').onclick=async()=>{const[p,t]=await grade($('mc').value,spec);$('mo').className='out '+(p?'ok':'bad');$('mo').textContent=(p?'✔ PASS\n':'✘ FAIL\n')+t;if(p){$('mr').disabled=true;setTimeout(()=>{$('md').hidden=true;onPass()},1100)}}}
$('sk').onclick=()=>{const k=K[L];modal('// SKIP EXAM // NODE '+(L+1),'<b style="color:var(--m)">NO HINTS.</b> Solve this and the lesson is cleared.<br><br>'+k.w,k,()=>{const t=$('term').value,i=t.lastIndexOf('# --- LEVEL');$('term').value=t.slice(0,t.indexOf('\n',i)+1)+k.s+'\n';breach(L==LV.length-1)})};
function vault(){$('game').hidden=true;$('vault').hidden=false;$('stat').textContent='CONTRACTS // ONLINE';$('pips').innerHTML=LV.map(()=>'<i class="d"></i>').join('');tabs(0)}
function tabs(i){[0,1,2].forEach(j=>$('t'+j).classList.toggle('on',j==i));[cont,mkt,dark][i]()}
[0,1,2].forEach(i=>$('t'+i).onclick=()=>tabs(i));
function cont(){$('vv').innerHTML='<div class="vg">'+C.map((c,i)=>{const lk=!U[i]&&!c.demo,v=Math.round(c.p*(O.tor?1.25:1));return`<div class="p card ${DN[i]?'done':''}" style="color:${c.c};border-color:${c.c}" onclick="job(${i})"><span class="rk">${lk?'?':c.r}</span><h4>${lk?'SEALED CONTRACT':c.t}</h4><small>${lk?'Access sold by a fixer on the DARKNET':'TARGET: '+c.tg}</small><span class="tag" style="color:#ffe14d">PAYS ◈ ${v.toLocaleString()}</span> <span class="tag">${DN[i]?'✔ COMPLETE':lk?'LOCKED':c.demo?'DEMO PLACEHOLDER':i?'OPTIONAL':'START HERE'}</span></div>`}).join('')+'</div>'}
function job(i){const c=C[i];if(c.demo||!U[i])return modal('// '+(U[i]?c.t:'SEALED'),c.demo?'A placeholder in the demo. The full game loads a multi-stage mission here.':'No access yet. Somebody on the DARKNET sells this one.');if(DN[i])return;
 modal('// '+c.t+' [RANK '+c.r+'] // PAYS ◈ '+Math.round(c.p*(O.tor?1.25:1)),(c.intel?'<i style="color:var(--m)">'+c.intel+'</i><br><br>':'')+c.s+(O.sniff?'<br><br><span style="color:var(--c)">SNIFFER intercept, expected output:\n'+c.x+'</span>':''),c,()=>{const v=Math.round(c.p*(O.tor?1.25:1));DN[i]=1;setW(W+v);toast('+◈ '+v.toLocaleString()+' // '+c.t+' // EXFIL COMPLETE');cont()})}
function mkt(){$('vv').innerHTML=TL.map((t,i)=>`<div class="p" style="margin-bottom:12px"><h3><span>${t.n}</span><span style="color:#ffe14d">◈ ${t.p}</span></h3>${t.d}<br><button ${O[t.id]?'disabled':''} onclick="buy(${i})">${O[t.id]?'✔ INSTALLED':'⬇ ACQUIRE'}</button><pre class="out" id="tx${i}" style="min-height:0;display:none"></pre></div>`).join('')}
function buy(i){const t=TL[i];if(W<t.p)return toast('✘ INSUFFICIENT FUNDS // run more contracts');tx($('tx'+i),['> negotiating with vendor ..... [OK]','> mixing coins, 3 hops ....... [OK]','> downloading '+t.n+' ...... [OK]'],()=>{O[t.id]=1;setW(W-t.p);if(t.id=='amb')$('am').hidden=false;toast('⬇ '+t.n+' INSTALLED');mkt()})}
function dark(){$('vv').innerHTML=FX.map((f,i)=>`<div class="p fx" style="margin-bottom:12px"><div class="av">${f.av}</div><div style="flex:1"><h3><span>@${f.id}</span><span style="color:#ffe14d">◈ ${f.p.toLocaleString()}</span></h3><div class="les" id="fq${i}" style="min-height:46px"></div><button ${U[f.c]?'disabled':''} onclick="wire(${i})">${U[f.c]?'✔ ACCESS PURCHASED':'⚡ WIRE PAYMENT'}</button><pre class="out" id="fx${i}" style="min-height:0;display:none"></pre></div></div>`).join('');FX.forEach((f,i)=>tt($('fq'+i),'“'+f.q+'”'))}
function wire(i){const f=FX[i];if(W<f.p)return toast('@'+f.id+': “Come back when you can pay.”');tx($('fx'+i),['> opening encrypted channel ... [OK]','> wiring ◈ '+f.p+' via mixers ..... [OK]','> @'+f.id+': “Received. Sending coordinates.”'],()=>{U[f.c]=1;setW(W-f.p);toast('NEW CONTRACT UNLOCKED: '+C[f.c].t);dark()})}
$('bw').onclick=()=>{const h=document.documentElement;h.classList.remove('amber');h.classList.toggle('bw')};
$('am').onclick=()=>{const h=document.documentElement;h.classList.remove('bw');h.classList.toggle('amber')};
$('term').value='# ghostkey.py — your toolkit. It grows every level.';load();
