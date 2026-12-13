// engine.js: Python runtime. Real CPython (Pyodide) in a Web Worker; the mini interpreter in game.js is the fallback.
let wk,ready=false,nid=0;const pend={};
function krn(t,c){const e=document.getElementById('krn');if(e){e.textContent='KERNEL: '+t;e.style.color=c||''}}
function boot(){ready=false;krn('BOOTING PYTHON… (mini-py standing by)');
 try{wk=new Worker('worker.js')}catch(e){return krn('MINI-PY (no worker support)')}
 wk.onmessage=({data})=>{if(data.ready){ready=true;return krn('PYTHON 3.12 ONLINE','#35ff8a')}
  const f=pend[data.id];if(f){delete pend[data.id];clearTimeout(f.t);f.r(data)}};
 wk.onerror=()=>krn('MINI-PY (python failed to load)')}
function runPy(code,need){return new Promise(res=>{if(!ready)return res(need?{o:'',e:'KERNEL OFFLINE: this contract needs real Python. Wait for PYTHON 3.12 ONLINE in the header.'}:runMini(code));
 const id=++nid,t=setTimeout(()=>{delete pend[id];wk.terminate();res({o:'',e:'TimeoutError: your code ran for over 5 seconds. Infinite loop?'});boot()},5000);
 pend[id]={r:res,t};wk.postMessage({id,code})})}
boot();
