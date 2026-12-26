import {heightRows,at,types,size,PI,TAU,rng,actors,singles,clamp,pos,BOUND,dist} from './world.js'
import {EXFIL,leaders} from './sim.js'
import {squadRoutes} from './orders.js'
export const ALPHA='#75edc5',BRAVO='#8acfff',FOE='#ff785d',GOLD='#ffc36f'
const N=960,S=N/160
const X=n=>S*(80+n)
const route=(c,points,style,width,dash=[])=>{
  c.beginPath()
  for(const p of points)c.lineTo(X(p.x),X(p.z))
  c.strokeStyle=style;c.lineWidth=width;c.setLineDash(dash);c.stroke();c.setLineDash([])
}
function label(c,x,y,str,color='#fff',align='center',font='600 18px Condensed',bg=true){
  c.font=font;c.textAlign=align;c.textBaseline='middle'
  if(bg){
    const w=c.measureText(str).width
    const sx=align==='left'?x:align==='right'?x-w:x-w*.5
    c.fillStyle='#081312de'
    c.fillRect(sx-6,y-12,w+12,24)
  }
  c.fillStyle=color;c.fillText(str,x,y)
}
function ring(c,x,y,r,color,width=1,fill=null){
  c.beginPath();c.arc(x,y,r,0,TAU)
  if(fill){c.fillStyle=fill;c.fill()}
  if(width){c.lineWidth=width;c.strokeStyle=color;c.stroke()}
}
function arrow(c,x,y,yaw,color,scale){
  c.save();c.translate(x,y);c.rotate(yaw);c.scale(scale,scale)
  c.fillStyle=color;c.strokeStyle='#0a1713';c.lineWidth=1.7
  c.beginPath();c.moveTo(0,-12);c.lineTo(8,9);c.lineTo(0,6);c.lineTo(-8,9);c.closePath();c.fill();c.stroke();c.restore()
}
let ground
function contours(){
  if(ground)return ground
  const canvas=ground=document.createElement('canvas')
  canvas.width=canvas.height=N
  const ctx=canvas.getContext('2d'),image=ctx.createImageData(N,N),arr=image.data
  const rand=rng(617),elevation=heightRows(N,1/S,-80),offset=heightRows(N,1/S,-80.8)
  for(let y=0;y<N;y++){
    const z=y/S-80,heights=elevation(z),slopes=offset(z-.83)
    for(let x=0;x<N;x++){
      const i=(y*N+x)*4,h=heights[x],slope=h-slopes[x]
      const line=(h+.04)%1
      let value=53+h*.72+rand()*7+slope*59
      if(h>.6&&Math.abs(line)<.05)value+=Math.floor(h)%5?12:24
      arr[i]=value*.81;arr[i+1]=value*1.08;arr[i+2]=value*.92;arr[i+3]=255
    }
  }
  ctx.putImageData(image,0,0)
  return canvas
}
function mapCanvas(){
  const canvas=document.createElement('canvas');canvas.width=canvas.height=N
  return canvas
}
function landscape(map,canvas=mapCanvas()){
  const c=canvas.getContext('2d');c.drawImage(contours(),0,0)
  c.lineJoin='round';c.lineCap='round'
  for(const r of map.roads){route(c,r,'#97886b70',23);route(c,r,'#ccb79162',16);route(c,r,'#d5c59f81',1.55,[6,6])}
  for(const o of map.items){
    const x=X(o.x),z=X(o.z),{w,d,h}=size(o)
    if(o.k==='fir'||o.k==='bush'){
      const r=(o.k==='fir'?14:9)*o.s
      ring(c,x-3,z+5,r,'#253b30',1,'#12251dd6')
      ring(c,x,z,r*.76,'#5c766040',1,'#38533d')
      ring(c,x,z,r*.47,'#445e4399',1,'#506548')
    }else if(o.k==='rock'){
      c.fillStyle='#96968b';c.strokeStyle='#504e44';c.lineWidth=2
      c.beginPath();c.ellipse(x,z,w*S*.58,d*S*.52,.27,0,TAU);c.fill();c.stroke()
    }else if(h){
      c.save();c.translate(x,z);c.rotate(o.r*PI/2)
      const a=types[o.k][1]*S*o.s,b=types[o.k][2]*S*o.s
      c.fillStyle='#111e19aa';c.fillRect(-a/2-h*1.14,-b/2+h*1.95,a,b)
      c.fillStyle=h>=3?'#ab9f86':'#98947e';c.strokeStyle='#2e342e';c.lineWidth=1.6
      c.fillRect(-a/2,-b/2,a,b);c.strokeRect(-a/2,-b/2,a,b)
      if(h>3){
        c.fillStyle='#e1d9bb5e';c.fillRect(-a/2,-b/2,a/2,b)
        c.fillStyle='#534833';c.fillRect(-6,b/2-3,12,4)
      }
      if(o.k==='chapel'){c.fillStyle='#655738';c.fillRect(-2,-12,4,25);c.fillRect(-9,-5,18,4)}
      c.restore()
    }
  }
  c.strokeStyle='#dfe7d623';c.lineWidth=1
  for(let i=1;i<32;i++){
    c.globalAlpha=i%4?.33:1
    c.beginPath();c.moveTo(i*30,0);c.lineTo(i*30,N);c.moveTo(0,i*30);c.lineTo(N,i*30);c.stroke()
  }
  c.globalAlpha=1
  return canvas
}
function objective(c,p,name,color,hide=false){
  const x=X(p.x),z=X(p.z)
  c.save();c.translate(x,z);c.rotate(PI*.25)
  c.lineWidth=2.7;c.strokeStyle=color;c.fillStyle='#14201ad9'
  c.fillRect(-11,-11,22,22);c.strokeRect(-11,-11,22,22)
  c.fillStyle=color;c.fillRect(-5,-5,10,10);c.restore()
  if(!hide)label(c,clamp(x,67,891),z<44?z+32:z-29,name,color,'center','600 20px Condensed')
}
function guard(c,g,dir,patrol=false){
  const x=X(g.x),z=X(g.z)
  c.save();c.translate(x,z);c.rotate(dir)
  c.fillStyle='#ff705637'
  c.beginPath();c.moveTo(0,0);c.arc(0,0,39,-PI/2-.8,-PI/2+.8);c.closePath();c.fill()
  c.strokeStyle='#451c12';c.lineWidth=2;c.fillStyle=patrol?'#feae7f':FOE
  c.beginPath();c.moveTo(0,-10);c.lineTo(8,6);c.lineTo(-8,6);c.closePath();c.fill();c.stroke()
  c.restore()
}
export class Chart {
  constructor(canvas,map){
    this.canvas=canvas;canvas.width=canvas.height=N;this.ctx=canvas.getContext('2d')
    this.canvas.style.touchAction='none'
    this.map=map;this.rebuild()
  }
  rebuild(){this.base=landscape(this.map,this.base);this.editMap=null}
  fromEvent(e,r=this.canvas.getBoundingClientRect()){
    return pos(clamp((e.clientX-r.left)/r.width*160-80,-79,79),clamp((e.clientY-r.top)/r.height*160-80,-79,79))
  }
  plot(c,sim,edit,side,group){
    const m=this.map
    c.drawImage(this.base,0,0);c.lineCap='round'
    for(let i=0;i<8;i++){
      label(c,60+120*i,17,String.fromCharCode(65+i),'#d1dccc95','center','16px Mono',false)
      label(c,16,60+i*120,i+1,'#d1dccc95','center','16px Mono',false)
    }
    c.fillStyle='#dbe7d4';c.beginPath();c.moveTo(913,32);c.lineTo(903,65);c.lineTo(913,57);c.lineTo(923,65);c.fill()
    label(c,913,82,'N','#f4f5df','center','600 21px Condensed',false)
    c.fillStyle='#03140a60';c.fillRect(23,904,158,40);c.fillStyle='#d0d7c8';c.fillRect(34,928,120,3);c.fillRect(34,920,3,9);c.fillRect(151,920,3,9)
    label(c,94,917,'20 M','#e1e4d8','center','16px Mono',false)
    const extract=at(m,'extract'),vip=sim?sim.prisoner:at(m,'prisoner')
    ring(c,X(extract.x),X(extract.z),EXFIL*S,ALPHA,2.5,'#9dffcd1f')
    if(!edit)label(c,clamp(X(extract.x),74,887),X(extract.z)>900?X(extract.z)-48:X(extract.z)+47,'EXTRACT',ALPHA,'center','600 20px Condensed')
    else label(c,X(extract.x),X(extract.z),'LZ',ALPHA)
    objective(c,vip,sim?.saved?'ESCORT':'PRISONER',GOLD,edit)
    if(!sim){
      for(const [i,name] of ['alpha','bravo'].entries()){
        const p=at(m,name),col=i===0?ALPHA:BRAVO
        arrow(c,X(p.x),X(p.z),0,col,1.37)
        label(c,clamp(X(p.x),60,900),X(p.z)>900?X(p.z)-28:X(p.z)+29,name.toUpperCase(),col)
      }
      if(edit)for(const o of m.items){
        if(!actors.includes(o.k))continue
        if(o.to){route(c,[o,o.to],FOE,2,[7,6]);ring(c,X(o.to.x),X(o.to.z),5,FOE,2)}
        guard(c,o,o.to?Math.atan2(o.to.x-o.x,o.z-o.to.z):o.r*PI/2,!!o.to)
      }
    }else{
      for(const u of sim.guards)if(u.hp>0&&u.known>0)guard(c,u,u.yaw)
      sim.players.forEach((p,i)=>{
        const col=i===0?ALPHA:BRAVO
        for(let j=0;j<2;j++){
          const o=sim.teams[i][j],who=sim.squads[i][2*j]
          if(o.mark)route(c,[who,o.mark],o.mode==='suppress'?FOE:col,2,[3,6])
          if(o.staged?.p){route(c,[who,o.staged.p],GOLD,2,[10,8]);ring(c,X(o.staged.p.x),X(o.staged.p.z),9,GOLD,2)}
        }
        for(const {pair,kind,points,first} of squadRoutes(sim.teams[i])){
          const selected=side===i&&(!pair||!group||group===pair)
          const draft=kind==='draft',staged=kind==='staged',paused=kind==='paused'
          c.save()
          c.globalAlpha=selected?1:.78
          for(const j of pair?[pair-1]:[0,1]){
            const who=sim.squads[i][2*j]
            const origin=who.hp?who:sim.squads[i][2*j+1]
            if(origin.hp)route(c,[origin,...points],col,selected?3.4:2,draft?[8,6]:staged?[3,6]:[])
          }
          points.forEach((q,k)=>{
            const x=X(q.x),y=X(q.z)
            ring(c,x,y,12,staged||paused?GOLD:col,2.5,draft||staged?'#0c1718':col)
            label(c,x,y+.6,first+k,draft||staged?col:'#10201e','center','600 20px Condensed',false)
            if(!k){
              const id=(i?'B':'A')+pair
              label(c,clamp(x,56,N-56),y<43?y+28:y-28,
                (pair?id:leaders[i].toUpperCase())+(paused?' Ⅱ':staged?' · WAIT':''),col)
            }
          })
          c.restore()
        }
        for(const a of sim.squads[i]){
          const x=X(a.x),z=X(a.z)
          ring(c,x,z,8,'#081c1b',2,a.hp?col:FOE)
          label(c,x,z+.5,a.hp?Math.floor(a.slot/2)+1:'+','#0c1717','center','600 15px Condensed',false)
        }
        if(side===i)ring(c,X(p.x),X(p.z),20,col,2)
        arrow(c,X(p.x),X(p.z),p.yaw,col,1.37)
        const ping=sim.pings[i]
        if(ping)objective(c,ping,ping.kind.toUpperCase(),ping.kind==='danger'?FOE:col)
      })
    }
  }
  draw({sim=null,edit=false,side=0,group=0,selected=null,cursor=null,draft=null,ghost=null}={}){
    const c=this.ctx
    // MapEdits replaces the map on commit, undo and redo. Cache the fixed
    // markers, routes and labels only when a preview starts, so keyboard
    // nudges and other single paints don't need a second full canvas copy.
    if(edit&&!sim&&(cursor||this.editMap===this.map)){
      this.editLayer??=mapCanvas()
      if(this.editMap!==this.map){
        this.plot(this.editLayer.getContext('2d'),null,true)
        this.editMap=this.map
      }
      c.drawImage(this.editLayer,0,0);c.lineCap='round'
    }else this.plot(c,sim,edit,side,group)
    if(selected){
      const {w,d}=size(selected)
      const x=X(selected.x),z=X(selected.z),a=Math.max(w*S+10,28),b=Math.max(d*S+10,28)
      c.strokeStyle='#fff6d6';c.lineWidth=3;c.setLineDash([9,4]);c.strokeRect(x-a/2,z-b/2,a,b);c.setLineDash([])
    }
    if(cursor){
      const x=X(cursor.x),z=X(cursor.z)
      if(draft)route(c,[draft,cursor],GOLD,3,[8,6])
      if(ghost){const {w,d}=size(ghost);c.fillStyle='#ffcf884d';c.fillRect(x-w*S/2,z-d*S/2,w*S,d*S)}
      ring(c,x,z,14,'#ffcc75',2);c.strokeStyle='#ffcc75';c.lineWidth=2
      c.beginPath();c.moveTo(x-25,z);c.lineTo(x+25,z);c.moveTo(x,z-25);c.lineTo(x,z+25);c.stroke()
    }
  }
}
