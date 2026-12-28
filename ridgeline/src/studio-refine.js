// A single optional worker serves the active inspection canvas. Rapid
// browsing replaces queued work. Never paint a late result over a new
// selection, a camera drag or a canvas from a previous trip to the rack.
let worker,busy,pending,idle,timer
let unavailable=typeof __STUDIO_WORKER__==='undefined'||typeof Worker==='undefined'

function close(){
  clearTimeout(timer)
  clearTimeout(idle)
  worker?.terminate()
  worker=null
}
function fallback(error){
  error?.preventDefault?.()
  const job=pending||busy
  busy=pending=null
  unavailable=true
  close()
  if(job?.canvas.isConnected)job.paint()
}
function dispatch(){
  if(!pending||busy)return
  if(!pending.canvas.isConnected){pending=null;idle=setTimeout(close,15000);return}
  busy=pending
  pending=null
  try{
    if(!worker){
      const url=URL.createObjectURL(new Blob([__STUDIO_WORKER__],{type:'text/javascript'}))
      try{worker=new Worker(url)}finally{URL.revokeObjectURL(url)}
      worker.onerror=worker.onmessageerror=fallback
      worker.onmessage=({data})=>{
        const job=busy
        busy=null
        clearTimeout(timer)
        if(job?.canvas.isConnected)job.paint(data)
        if(pending)dispatch()
        else idle=setTimeout(close,15000)
      }
    }
    // Structured cloning snapshots the projected vertices. Mesh builders
    // and the game's live material objects stay on the main thread.
    worker.postMessage(busy.frame)
    timer=setTimeout(fallback,8000)
  }catch{queueMicrotask(fallback)}
}
export function cancelRefine(){
  pending=null
  if(busy)busy.paint=()=>{}
}
export function refine(canvas,frame,paint){
  if(unavailable)return false
  clearTimeout(idle)
  pending={canvas,frame,paint}
  dispatch()
  return !unavailable
}
