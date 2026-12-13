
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
async function grade(code,s){const r=await runPy((s.pre?s.pre+'\n':'')+code+(s.post?'\n'+s.post:''),!!(s.pre||s.py));if(r.e)return[0,r.e];
 if(s.has?!r.o.includes(s.has):r.o.trim()!==s.x)return[0,s.has?'GOAL NOT MET: the lock is still sealed.\n--- your output ---\n'+r.o:'OUTPUT MISMATCH\n--- expected ---\n'+s.x+'\n--- got ---\n'+r.o];
 if(s.m&&!s.m.every(m=>m.test(code)))return[0,'Output is right, but the mission wants the technique from the briefing. Re-read it and try again.'];
 if(s.n&&s.n.some(n=>n.test(code)))return[0,s.nm||'Output is right, but you typed the answer instead of computing it.'];
 return[1,r.o]}

// --- levels
let LV,K,C,FX,TL;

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
 if(p){ok[D]=1;pips();autoSave();setTimeout(()=>{const n=ok.indexOf(0);if(n>=0)sel(n)},1300)}};
$('ex').onclick=async()=>{const[p,t]=await grade($('term').value,LV[L].b);$('to').className='out '+(p?'ok':'bad');$('to').textContent=(p?'$ python ghostkey.py\n':'✘ BREACH FAILED\n')+t;if(p){$('ex').disabled=true;setW(W+250);autoSave();toast('+◈ 250 // NODE BREACHED');setTimeout(()=>breach(L==LV.length-1),700)}};
function breach(last){if(last===0&&L==LV.length-1)last=true;const o=$('ov'),ol=$('ol'),bg=$('big');o.hidden=false;ol.textContent='';bg.style.opacity=0;
 bg.textContent=last?'CONTRACTS UNLOCKED':'ACCESS GRANTED';
 ['> scanning ports ............ [OK]','> bypassing firewall ........ [OK]','> injecting ghostkey.py ..... [OK]',last?'> CONTRACT BOARD DECRYPTED':'> ROOT ACCESS: '+LV[L].host].forEach((l,i)=>setTimeout(()=>ol.textContent+=l+'\n',i*450));
 setTimeout(()=>bg.style.opacity=1,1900);setTimeout(()=>{o.hidden=true;if(last)vault();else{L++;load();autoSave()}},3400)}
document.addEventListener('keydown',e=>{const a=e.target;if(a.tagName!='TEXTAREA')return;
 if(e.key=='Tab'){e.preventDefault();a.setRangeText('    ',a.selectionStart,a.selectionEnd,'end')}
 if(e.key=='Enter'){const s=a.selectionStart,ln=a.value.slice(0,s).split('\n').pop(),ind=ln.match(/^ */)[0]+(ln.trimEnd().endsWith(':')?'    ':'');e.preventDefault();a.setRangeText('\n'+ind,s,a.selectionEnd,'end')}});
// --- economy, exams, contracts (these override the old vault()/pick())
let W=0,shown=0,wi,U={0:1,1:1},DN={},O={};
function setW(v){W=v;clearInterval(wi);wi=setInterval(()=>{const d=W-shown;shown+=Math.abs(d)<5?d:Math.trunc(d/5);$('wal').textContent='◈ '+shown.toLocaleString();if(shown==W)clearInterval(wi)},40);$('wal').classList.add('fl');setTimeout(()=>$('wal').classList.remove('fl'),500)}
function toast(t){const e=$('ts');e.textContent=t;e.hidden=false;clearTimeout(e._t);e._t=setTimeout(()=>e.hidden=true,3200)}
function tx(el,ls,cb){el.style.display='block';el.textContent='';ls.forEach((l,i)=>setTimeout(()=>el.textContent+=l+'\n',i*500));setTimeout(cb,ls.length*500+300)}
function tt(el,t){let i=0;const v=setInterval(()=>{el.textContent=t.slice(0,i+=2);if(i>=t.length)clearInterval(v)},18)}
function modal(h,story,spec,onPass){$('mb').innerHTML=`<h3><span>${h}</span><button class="tb" onclick="$('md').hidden=true">✕ CLOSE</button></h3><div class="les" style="min-height:0">${story}</div>`+(spec?`<textarea id="mc" spellcheck="false" autocapitalize="off" autocomplete="off">${spec.start||PH}</textarea><button id="mr">▶ RUN</button><pre id="mo" class="out"></pre>`:'');$('md').hidden=false;
 if(spec)$('mr').onclick=async()=>{const[p,t]=await grade($('mc').value,spec);$('mo').className='out '+(p?'ok':'bad');$('mo').textContent=(p?'✔ PASS\n':'✘ FAIL\n')+t;if(p){$('mr').disabled=true;setTimeout(()=>{$('md').hidden=true;onPass()},1100)}}}
$('sk').onclick=()=>{const k=K[L];modal('// SKIP EXAM // NODE '+(L+1),'<b style="color:var(--m)">NO HINTS.</b> Solve this and the lesson is cleared.<br><br>'+k.w,k,()=>{const t=$('term').value,i=t.lastIndexOf('# --- LEVEL');$('term').value=t.slice(0,t.indexOf('\n',i)+1)+k.s+'\n';breach(L==LV.length-1)})};
function vault(){autoSave();$('game').hidden=true;$('vault').hidden=false;$('stat').textContent='CONTRACTS // ONLINE';$('pips').innerHTML=LV.map(()=>'<i class="d"></i>').join('');tabs(0)}
function tabs(i){activeTab=i;[0,1,2].forEach(j=>$('t'+j).classList.toggle('on',j==i));[cont,mkt,dark][i]();autoSave()}
[0,1,2].forEach(i=>$('t'+i).onclick=()=>tabs(i));
let NEW=-1,UU={};
const SAVE_KEY='ghostkey-save-v1';
let activeTab=0,saveTimer;
const vis=i=>U[i]||C[i].demo,pay=c=>Math.round(c.p*(O.tor?1.25:1));

// Save data is deliberately limited to player progress and editable work; level content
// remains in the shipped JSON files so saves stay small and don't duplicate game data.
function saveData(){
 if(!LV||!C.length)return null;
 return {version:1,savedAt:new Date().toISOString(),L,D,ok:[...ok],labs:[...labs],term:$('term').value,
  W,U:{...U},DN:{...DN},O:{...O},UU:{...UU},NEW,activeTab,vault:!$('vault').hidden,buildDone:$('ex').disabled,
  theme:{bw:document.documentElement.classList.contains('bw'),amber:document.documentElement.classList.contains('amber')}};
}
function autoSave(){
 clearTimeout(saveTimer);
 saveTimer=setTimeout(()=>{const data=saveData();if(!data)return;try{localStorage.setItem(SAVE_KEY,JSON.stringify(data));$('save').textContent='SAVED';setTimeout(()=>$('save').textContent='SAVE',1100)}catch(e){toast('SAVE FAILED // browser storage unavailable')}},450);
}
function saveGame(){clearTimeout(saveTimer);const data=saveData();if(!data)return toast('SAVE UNAVAILABLE // game is still loading');
 try{localStorage.setItem(SAVE_KEY,JSON.stringify(data));toast('GAME SAVED // '+new Date().toLocaleTimeString());$('save').textContent='SAVED';setTimeout(()=>$('save').textContent='SAVE',1400)}catch(e){toast('SAVE FAILED // browser storage unavailable')}}
function loadGame(){
 let data;try{const raw=localStorage.getItem(SAVE_KEY);if(!raw)return toast('NO SAVE FOUND');data=JSON.parse(raw)}catch(e){return toast('SAVE FILE CORRUPT OR UNREADABLE')}
 if(data.version!==1||!Number.isInteger(data.L)||data.L<0||data.L>=LV.length)return toast('SAVE VERSION NOT COMPATIBLE');
 if(!confirm('Load saved game? Current unsaved progress will be replaced.'))return;
 L=data.L;D=0;load();
 D=Number.isInteger(data.D)&&data.D>=0&&data.D<3?data.D:0;
 ok=Array.isArray(data.ok)?[0,1,2].map(i=>data.ok[i]?1:0):[0,0,0];
 labs=Array.isArray(data.labs)?[0,1,2].map(i=>typeof data.labs[i]==='string'?data.labs[i]:''):['','',''];
 $('term').value=typeof data.term==='string'?data.term:$('term').value;
 $('lab').value=labs[D]||PH;
 U=data.U&&typeof data.U==='object'?data.U:{0:1,1:1};DN=data.DN&&typeof data.DN==='object'?data.DN:{};
 O=data.O&&typeof data.O==='object'?data.O:{};UU=data.UU&&typeof data.UU==='object'?data.UU:{};
 NEW=Number.isInteger(data.NEW)?data.NEW:-1;setW(Number.isFinite(data.W)?Math.max(0,data.W):0);
 document.documentElement.classList.toggle('bw',!!data.theme?.bw);
 document.documentElement.classList.toggle('amber',!!data.theme?.amber);
 activeTab=Number.isInteger(data.activeTab)&&data.activeTab>=0&&data.activeTab<=2?data.activeTab:0;
 pips();$('dp').innerHTML='';sel(D);pips();
 $('ex').disabled=!!data.buildDone;
 if(data.vault){vault();tabs(activeTab)}
 else{$('game').hidden=false;$('vault').hidden=true;}
 if(O.amb)$('am').hidden=false;
 toast('GAME LOADED // NODE '+(L+1));
}
function cont(){const sealed=C.filter((c,i)=>!vis(i)&&!c.hid).length;
 $('vv').innerHTML='<div class="vg">'+C.map((c,i)=>{if(!vis(i))return'';return`<div class="p card ${DN[i]?'done':''} ${i==NEW?'new':''}" style="color:${c.c};border-color:${c.c}" onclick="job(${i})"><span class="rk">${c.r}</span><h4>${c.t}</h4><small>TARGET: ${c.tg}<br>TEACHES: ${c.k}</small><span class="tag" style="color:#ffe14d">PAYS ◈ ${pay(c).toLocaleString()}</span> <span class="tag">${DN[i]?'✔ COMPLETE':c.demo?'DEMO PLACEHOLDER':'READY'}</span> <span class="tag" style="color:var(--m)">${c.via||'BOARD'}</span>${i==NEW?' <span class="tag new">NEW</span>':''}</div>`}).join('')
 +(sealed?`<div class="p card" style="border-style:dashed;color:#8fbfa5" onclick="tabs(2)"><span class="rk">?</span><h4>${sealed} SEALED CONTRACT${sealed>1?'S':''}</h4><small>Fixers on the DARKNET sell access. Tools like PORTSCAN and WIRETAP can dig up more.</small></div>`:'')+'</div>'}
function job(i){const c=C[i];if(c.demo)return modal('// '+c.t,'A placeholder in the demo. The full game loads a multi-stage mission here.');if(DN[i])return toast('Contract already completed.');const v=pay(c);
 modal('// '+c.t+' [RANK '+c.r+'] // PAYS ◈ '+v.toLocaleString(),'<span style="color:var(--m)">LESSON // '+c.k.toUpperCase()+'</span><div id="cl" class="les" style="min-height:0;margin:6px 0 14px"></div><span style="color:var(--m)">MISSION</span><br>'+c.story+(O.sniff?'<br><br><span style="color:var(--c)">SNIFFER intercept, success signal:\n'+(c.has||c.x)+'</span>':''),c,()=>{DN[i]=1;NEW=-1;setW(W+v);autoSave();toast('+◈ '+v.toLocaleString()+' // '+c.t+' // EXFIL COMPLETE');cont()});
 tt($('cl'),c.lesson)}
function mkt(){$('vv').innerHTML=TL.map((t,i)=>`<div class="p" style="margin-bottom:12px"><h3><span>${t.n}${t.use?' // TOOL':''}</span><span style="color:#ffe14d">◈ ${t.p}</span></h3>${t.d}<br>${O[t.id]?(t.use?`<button onclick="useTool(${i})">▶ OPERATE</button> <span style="color:#4d7c62">runs: ${UU[t.id]||0}</span>`:'<button disabled>✔ INSTALLED</button>'):`<button onclick="buy(${i})">⬇ ACQUIRE</button>`}<pre class="out" id="tx${i}" style="min-height:0;display:none"></pre></div>`).join('')}
function buy(i){const t=TL[i];if(W<t.p)return toast('✘ INSUFFICIENT FUNDS // run more contracts');tx($('tx'+i),['> negotiating with vendor ..... [OK]','> mixing coins, 3 hops ....... [OK]','> downloading '+t.n+' ...... [OK]'],()=>{O[t.id]=1;setW(W-t.p);autoSave();if(t.id=='amb')$('am').hidden=false;toast('⬇ '+t.n+' INSTALLED'+(t.use?' // press OPERATE to run it':''));mkt()})}
function useTool(i){const t=TL[i],u=t.use;
 modal('// '+t.n+' // OPERATE','<span style="color:var(--m)">FIELD MANUAL</span><div id="cl" class="les" style="min-height:0;margin:6px 0 14px"></div><span style="color:var(--m)">OPERATION</span><br>'+u.story,u,()=>{const n=UU[t.id]||0;UU[t.id]=n+1;autoSave();
  if(u.pool){const k=C.findIndex((c,j)=>c.hid==u.pool&&!U[j]);if(k>=0){U[k]=1;NEW=k;toast('SIGNAL ACQUIRED: new contract on your board // '+C[k].t);setTimeout(()=>tabs(0),1500)}else{setW(W+250);toast('+◈ 250 // nothing new on the wire, sold the logs');mkt()}}
  else{const v=Math.round(u.pay/(1+n*.5));setW(W+v);toast('+◈ '+v+' // '+t.n+' // INTEL SOLD');mkt()}});tt($('cl'),u.manual)}
function dark(){$('vv').innerHTML=FX.map((f,i)=>`<div class="p fx" style="margin-bottom:12px"><div class="av">${f.av}</div><div style="flex:1"><h3><span>@${f.id}</span><span style="color:#ffe14d">◈ ${f.p.toLocaleString()}</span></h3><div class="les" id="fq${i}" style="min-height:46px"></div><small style="color:var(--c)">SELLS: RANK ${C[f.c].r} CONTRACT // TEACHES ${C[f.c].k.toUpperCase()}</small><br><button ${U[f.c]?'disabled':''} onclick="wire(${i})">${U[f.c]?'✔ ACCESS PURCHASED // check your board':'⚡ WIRE PAYMENT'}</button><pre class="out" id="fx${i}" style="min-height:0;display:none"></pre></div></div>`).join('');FX.forEach((f,i)=>tt($('fq'+i),'“'+f.q+'”'))}
function wire(i){const f=FX[i];if(W<f.p)return toast('@'+f.id+': “Come back when you can pay.”');tx($('fx'+i),['> opening encrypted channel ... [OK]','> wiring ◈ '+f.p+' via mixers ..... [OK]','> @'+f.id+': “Received. Sending coordinates.”'],()=>{U[f.c]=1;NEW=f.c;setW(W-f.p);autoSave();toast('NEW CONTRACT ON YOUR BOARD: '+C[f.c].t);setTimeout(()=>tabs(0),1400)})}
$('bw').onclick=()=>{const h=document.documentElement;h.classList.remove('amber');h.classList.toggle('bw');autoSave()};
$('am').onclick=()=>{const h=document.documentElement;h.classList.remove('bw');h.classList.toggle('amber');autoSave()};
$('save').onclick=saveGame;$('loadSave').onclick=loadGame;$('dp').addEventListener('click',autoSave);
$('lab').addEventListener('input',()=>{labs[D]=$('lab').value;autoSave()});
$('term').addEventListener('input',autoSave);
window.addEventListener('beforeunload',()=>{clearTimeout(saveTimer);const data=saveData();if(data)try{localStorage.setItem(SAVE_KEY,JSON.stringify(data))}catch(e){}});
const RX=a=>a&&a.map(s=>new RegExp(s)),fix=o=>{o.m=RX(o.m);o.n=RX(o.n);return o};
Promise.all([fetch('levels/lessons.json').then(r=>r.json()),fetch('levels/contracts.json').then(r=>r.json())]).then(([a,b])=>{
 LV=a.levels;LV.forEach(l=>{l.d.forEach(fix);fix(l.b);fix(l.exam)});K=LV.map(l=>l.exam);C=b.contracts.map(fix);FX=b.fixers;TL=b.tools;TL.forEach(t=>t.use&&fix(t.use));
 $('term').value='# ghostkey.py — your toolkit. It grows every level.';load();if(localStorage.getItem(SAVE_KEY))$('loadSave').textContent='LOAD*'}).catch(e=>document.body.insertAdjacentHTML('afterbegin','<pre style="position:relative;z-index:5;color:#f55">Could not load game data: '+e+'\nServe the folder over http, e.g. python3 -m http.server</pre>'));
