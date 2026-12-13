// worker.js: runs player code in real Python. Killing this worker is how infinite loops get stopped.
importScripts('https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js');
let py,out=[];
const ready=loadPyodide().then(p=>{py=p;py.setStdout({batched:s=>out.push(s)});py.setStderr({batched:s=>out.push(s)});postMessage({ready:1})});
onmessage=async({data})=>{await ready;out=[];let e=null;const g=py.globals.get('dict')();
 try{await py.runPythonAsync(data.code,{globals:g})}catch(x){e=String(x.message||x).trim().split('\n').pop()}
 g.destroy();postMessage({id:data.id,o:out.join('\n'),e})};
