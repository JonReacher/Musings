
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
async function grade(code,s){const r=await runPy((s.pre?s.pre+'\n':'')+code+(s.post?'\n'+s.post:''),!!s.pre);if(r.e)return[0,r.e];
 if(s.has?!r.o.includes(s.has):r.o.trim()!==s.x)return[0,s.has?'GOAL NOT MET: the lock is still sealed.\n--- your output ---\n'+r.o:'OUTPUT MISMATCH\n--- expected ---\n'+s.x+'\n--- got ---\n'+r.o];
 if(s.m&&!s.m.every(m=>m.test(code)))return[0,'Output is right, but the mission wants the technique from the briefing. Re-read it and try again.'];
 if(s.n&&s.n.some(n=>n.test(code)))return[0,'Output is right, but you typed the answer instead of computing it.'];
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
 if(p){ok[D]=1;pips();setTimeout(()=>{const n=ok.indexOf(0);if(n>=0)sel(n)},1300)}};
$('ex').onclick=async()=>{const[p,t]=await grade($('term').value,LV[L].b);$('to').className='out '+(p?'ok':'bad');$('to').textContent=(p?'$ python ghostkey.py\n':'✘ BREACH FAILED\n')+t;if(p){$('ex').disabled=true;setW(W+250);toast('+◈ 250 // NODE BREACHED');setTimeout(()=>breach(L==LV.length-1),700)}};
function breach(last){if(last===0&&L==LV.length-1)last=true;const o=$('ov'),ol=$('ol'),bg=$('big');o.hidden=false;ol.textContent='';bg.style.opacity=0;
 bg.textContent=last?'CONTRACTS UNLOCKED':'ACCESS GRANTED';
 ['> scanning ports ............ [OK]','> bypassing firewall ........ [OK]','> injecting ghostkey.py ..... [OK]',last?'> CONTRACT BOARD DECRYPTED':'> ROOT ACCESS: '+LV[L].host].forEach((l,i)=>setTimeout(()=>ol.textContent+=l+'\n',i*450));
 setTimeout(()=>bg.style.opacity=1,1900);setTimeout(()=>{o.hidden=true;if(last)vault();else{L++;load()}},3400)}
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
function vault(){$('game').hidden=true;$('vault').hidden=false;$('stat').textContent='CONTRACTS // ONLINE';$('pips').innerHTML=LV.map(()=>'<i class="d"></i>').join('');tabs(0)}
function tabs(i){[0,1,2].forEach(j=>$('t'+j).classList.toggle('on',j==i));[cont,mkt,dark][i]()}
[0,1,2].forEach(i=>$('t'+i).onclick=()=>tabs(i));
function cont(){$('vv').innerHTML='<div class="vg">'+C.map((c,i)=>{const lk=!U[i]&&!c.demo,v=Math.round(c.p*(O.tor?1.25:1));return`<div class="p card ${DN[i]?'done':''}" style="color:${c.c};border-color:${c.c}" onclick="job(${i})"><span class="rk">${lk?'?':c.r}</span><h4>${lk?'SEALED CONTRACT':c.t}</h4><small>${lk?'Access sold by a fixer on the DARKNET':'TARGET: '+c.tg+' // TEACHES: '+c.k}</small><span class="tag" style="color:#ffe14d">PAYS ◈ ${v.toLocaleString()}</span> <span class="tag">${DN[i]?'✔ COMPLETE':lk?'LOCKED':c.demo?'DEMO PLACEHOLDER':i?'OPTIONAL':'START HERE'}</span></div>`}).join('')+'</div>'}
function job(i){const c=C[i];if(c.demo||!U[i])return modal('// '+(U[i]?c.t:'SEALED'),c.demo?'A placeholder in the demo. The full game loads a multi-stage mission here.':'No access yet. Somebody on the DARKNET sells this one.');if(DN[i])return;
 const v=Math.round(c.p*(O.tor?1.25:1));
 modal('// '+c.t+' [RANK '+c.r+'] // PAYS ◈ '+v.toLocaleString(),'<span style="color:var(--m)">LESSON // '+c.k.toUpperCase()+'</span><div id="cl" class="les" style="min-height:0;margin:6px 0 14px"></div><span style="color:var(--m)">MISSION</span><br>'+c.story+(O.sniff?'<br><br><span style="color:var(--c)">SNIFFER intercept, success signal:\n'+(c.has||c.x)+'</span>':''),c,()=>{DN[i]=1;setW(W+v);toast('+◈ '+v.toLocaleString()+' // '+c.t+' // EXFIL COMPLETE');cont()});
 tt($('cl'),c.lesson)}
function mkt(){$('vv').innerHTML=TL.map((t,i)=>`<div class="p" style="margin-bottom:12px"><h3><span>${t.n}</span><span style="color:#ffe14d">◈ ${t.p}</span></h3>${t.d}<br><button ${O[t.id]?'disabled':''} onclick="buy(${i})">${O[t.id]?'✔ INSTALLED':'⬇ ACQUIRE'}</button><pre class="out" id="tx${i}" style="min-height:0;display:none"></pre></div>`).join('')}
function buy(i){const t=TL[i];if(W<t.p)return toast('✘ INSUFFICIENT FUNDS // run more contracts');tx($('tx'+i),['> negotiating with vendor ..... [OK]','> mixing coins, 3 hops ....... [OK]','> downloading '+t.n+' ...... [OK]'],()=>{O[t.id]=1;setW(W-t.p);if(t.id=='amb')$('am').hidden=false;toast('⬇ '+t.n+' INSTALLED');mkt()})}
function dark(){$('vv').innerHTML=FX.map((f,i)=>`<div class="p fx" style="margin-bottom:12px"><div class="av">${f.av}</div><div style="flex:1"><h3><span>@${f.id}</span><span style="color:#ffe14d">◈ ${f.p.toLocaleString()}</span></h3><div class="les" id="fq${i}" style="min-height:46px"></div><button ${U[f.c]?'disabled':''} onclick="wire(${i})">${U[f.c]?'✔ ACCESS PURCHASED':'⚡ WIRE PAYMENT'}</button><pre class="out" id="fx${i}" style="min-height:0;display:none"></pre></div></div>`).join('');FX.forEach((f,i)=>tt($('fq'+i),'“'+f.q+'”'))}
function wire(i){const f=FX[i];if(W<f.p)return toast('@'+f.id+': “Come back when you can pay.”');tx($('fx'+i),['> opening encrypted channel ... [OK]','> wiring ◈ '+f.p+' via mixers ..... [OK]','> @'+f.id+': “Received. Sending coordinates.”'],()=>{U[f.c]=1;setW(W-f.p);toast('NEW CONTRACT UNLOCKED: '+C[f.c].t);dark()})}
$('bw').onclick=()=>{const h=document.documentElement;h.classList.remove('amber');h.classList.toggle('bw')};
$('am').onclick=()=>{const h=document.documentElement;h.classList.remove('bw');h.classList.toggle('amber')};
const RX=a=>a&&a.map(s=>new RegExp(s)),fix=o=>{o.m=RX(o.m);o.n=RX(o.n);return o};
Promise.all([fetch('levels/lessons.json').then(r=>r.json()),fetch('levels/contracts.json').then(r=>r.json())]).then(([a,b])=>{
 LV=a.levels;LV.forEach(l=>{l.d.forEach(fix);fix(l.b);fix(l.exam)});K=LV.map(l=>l.exam);C=b.contracts.map(fix);FX=b.fixers;TL=b.tools;
 $('term').value='# ghostkey.py — your toolkit. It grows every level.';load()}).catch(e=>document.body.insertAdjacentHTML('afterbegin','<pre style="position:relative;z-index:5;color:#f55">Could not load game data: '+e+'\nServe the folder over http, e.g. python3 -m http.server</pre>'));
