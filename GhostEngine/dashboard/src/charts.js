// Scaled canvases stay sharp on high-DPI displays without changing the
// resolution of the 3D render, which is controlled separately by FrameBudget.
export function chart(canvas,points,metric,windowMs,live=true){
  const w=canvas.clientWidth,h=canvas.clientHeight
  if(!w||!h)return
  const ratio=Math.min(devicePixelRatio,2)
  canvas.width=Math.round(w*ratio)
  canvas.height=Math.round(h*ratio)
  const ctx=canvas.getContext('2d')
  ctx.scale(ratio,ratio)
  const end=points.at(-1)?.at??0
  const start=live?Math.max(end-windowMs,Math.min(points[0]?.at??0,end-1000)):0
  const span=end-start||1
  const rows=points.filter(p=>p.at>=start)
  const peak=Math.max(0,...rows.map(p=>p[metric]))
  const fps=metric==='fps'
  const tick=fps?(peak<=100?10:20):peak<10?1:peak<40?5:10
  const n=fps?3:2
  const ceiling=Math.max(fps?60:2,Math.ceil(peak*1.03/(n*tick))*tick*n)
  const left=ceiling<100?23:30, right=w-6, top=7, bottom=h-20
  const x=t=>left+(t-start)/span*(right-left)
  const y=v=>bottom-(bottom-top)*v/ceiling
  ctx.font='10px JetBrains,monospace'
  ctx.fillStyle='#9299a4'
  ctx.textBaseline='middle'
  ctx.lineWidth=1
  ctx.strokeStyle='#36393f'
  ctx.setLineDash([3,4])
  for(let i=0;i<=n;i++){
    const v=i*ceiling/n,lineY=Math.round(y(v))+.5
    ctx.beginPath();ctx.moveTo(left,lineY);ctx.lineTo(right,lineY);ctx.stroke()
    ctx.fillText(v,0,lineY)
  }
  ctx.setLineDash([])
  const tickCount=w<500?4:6
  for(let i=0;i<=tickCount;i++){
    const label=live?(i===tickCount?'Now':'−'+seconds(span*(1-i/tickCount))):seconds(span*i/tickCount)
    ctx.textAlign=i===0?'left':i===tickCount?'right':'center'
    ctx.fillText(label,i===tickCount?w:x(start+span*i/tickCount),h-6)
  }
  if(!rows.length)return
  const line=new Path2D()
  if(!live)line.moveTo(left,y(rows[0][metric]))
  for(const p of rows)line.lineTo(x(p.at),y(p[metric]))
  const area=new Path2D(line)
  area.lineTo(right,bottom);area.lineTo(live?x(rows[0].at):left,bottom);area.closePath()
  const fill=ctx.createLinearGradient(0,top,0,bottom)
  fill.addColorStop(0,'#ffb64338')
  fill.addColorStop(1,'#ffb64302')
  ctx.fillStyle=fill;ctx.fill(area)
  ctx.lineJoin='round';ctx.strokeStyle='#ffb643';ctx.lineWidth=1.75
  ctx.stroke(line)
  const last=y(rows.at(-1)[metric])
  for(const radius of [5,2.6]){
    ctx.beginPath();ctx.arc(right,last,radius,0,Math.PI*2)
    ctx.fillStyle=radius===5?'#ffb6433d':'#ffc264'
    ctx.fill()
  }
}
function seconds(ms){return +(ms/1000).toFixed(ms%1000===0?0:1)+'s'}

// A slight oblique view keeps the vertical and depth axes distinguishable.
export function orientation(canvas,{yaw,pitch}){
  const ctx=canvas.getContext('2d')
  const a=yaw-.52,b=pitch+.42
  const axes=[
    ['X','#f86c68',Math.cos(a),Math.sin(a)*Math.sin(b)],
    ['Y','#7dd89b',0,-Math.cos(b)],
    ['Z','#6bacfe',Math.sin(a),Math.cos(a)*Math.sin(b)]
  ]
  ctx.clearRect(0,0,180,180)
  ctx.save()
  ctx.translate(90,94)
  ctx.lineWidth=3.5
  ctx.font='bold 21px Inter,sans-serif'
  ctx.textAlign='center';ctx.textBaseline='middle'
  for(const [label,color,x,y] of axes){
    ctx.fillStyle=ctx.strokeStyle=color
    ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(x*51,y*51);ctx.stroke()
    ctx.fillText(label,x*73,y*73)
    ctx.beginPath();ctx.arc(x*48,y*48,4.4,0,Math.PI*2);ctx.fill()
  }
  ctx.beginPath();ctx.arc(0,0,6,0,Math.PI*2);ctx.fillStyle='white';ctx.fill()
  ctx.restore()
}
