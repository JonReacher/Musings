import {drawItem} from './armory.js'

const clamp=(value,low,high)=>Math.min(high,Math.max(value,low))
const home=part=>({angle:part?.53:.19,tilt:part?.29:.18,zoom:1,panX:0,panY:0})

// All camera motion is local to the studio. Neither the field camera nor
// the equipped build should change when inspecting a catalog entry.
export class ArmoryStage {
  constructor(canvas,assetQuality){
    this.canvas=canvas
    this.assetQuality=assetQuality
    this.camera=home()
    this.part=null
    this.lowPower=this.braced=false
    const pointers=new Map()
    const point=e=>({x:e.clientX,y:e.clientY})
    const pinch=()=>{
      const [a,b]=pointers.values()
      return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,span:Math.max(2,Math.hypot(a.x-b.x,a.y-b.y))}
    }
    canvas.oncontextmenu=e=>e.preventDefault()
    canvas.onpointerdown=e=>{
      if(pointers.size>=2)return
      pointers.set(e.pointerId,point(e))
      canvas.setPointerCapture(e.pointerId)
    }
    canvas.onpointermove=e=>{
      const last=pointers.get(e.pointerId)
      if(!last)return
      const start=pointers.size===2?pinch():null
      pointers.set(e.pointerId,point(e))
      if(start){
        const end=pinch()
        this.move({panX:end.x-start.x,panY:end.y-start.y,zoom:end.span/start.span,anchor:start})
      }else{
        const x=e.clientX-last.x,y=e.clientY-last.y
        this.move(e.shiftKey||e.buttons&6?{panX:x,panY:y}:{angle:x*.009,tilt:y*.008})
      }
    }
    canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=e=>{
      if(pointers.delete(e.pointerId)&&!pointers.size)this.draw()
    }
    canvas.ondblclick=()=>this.reset()
  }
  scroll(inward,e){
    const step=e?.deltaMode?.045:.0014
    const amount=Math.abs(e?.deltaY||e?.deltaX||100)
    const anchor=e?.clientX==null?null:{x:e.clientX,y:e.clientY}
    this.move({zoom:Math.exp((inward?1:-1)*amount*step),anchor})
  }
  set(gun){
    if(this.gun?.key===gun.key)return
    if(this.gun?.id!==gun.id)this.camera=home()
    this.gun=gun
    this.canvas.dataset.model=gun.id
    this.draw()
  }
  // Preserve both camera positions while comparing a fitting with its
  // mounted view. The rack always resumes with the weapon camera.
  viewPart(part){
    if(part===this.part)return
    const previous=this.camera
    this.camera=this.otherCamera||home(part)
    this.otherCamera=previous
    this.part=part
    if(part)this.canvas.dataset.part=part
    else delete this.canvas.dataset.part
  }
  endInspection(){
    this.viewPart(null)
    this.otherCamera=null
    this.lowPower=this.braced=false
  }
  reset(){
    this.camera=home(this.part)
    this.draw()
  }
  move({angle=0,tilt=0,zoom=1,panX=0,panY=0,anchor}){
    const cam=this.camera,rect=this.canvas.getBoundingClientRect()
    const next=clamp(cam.zoom*zoom,.7,4)
    const x=anchor?(anchor.x-rect.left)/rect.width-.5:0
    const y=anchor?(anchor.y-rect.top)/rect.height-.5:0
    cam.panX=x+(cam.panX-x)*next/cam.zoom+panX/rect.width
    cam.panY=y+(cam.panY-y)*next/cam.zoom+panY/rect.height
    cam.angle=(cam.angle+angle)%(Math.PI*2)
    cam.tilt=clamp(cam.tilt+tilt,-1.54,1.54)
    cam.zoom=next
    // Coalesce high-rate pointer events. Re-render at full quality as
    // soon as motion stops, including after a wheel or analog stick move.
    if(!this.frame)this.frame=requestAnimationFrame(()=>{
      this.frame=0
      this.draw(true)
    })
    clearTimeout(this.settle)
    this.settle=setTimeout(()=>this.draw(),140)
  }
  // A long rifle is a thin strip in portrait, even at high zoom. Limit
  // travel per axis from the current projected bounds after rotation.
  constrainPan(width,height){
    const x=Math.max(.23,.44*width),y=Math.max(.23,.44*height)
    const cam=this.camera
    cam.panX=clamp(cam.panX,-x,x)
    cam.panY=clamp(cam.panY,-y,y)
    return cam
  }
  draw(moving=false){
    if(!moving)this.stop()
    if(!this.canvas.isConnected)return
    drawItem(this.canvas,this.gun.model||this.gun,{...this.camera,moving,progressive:true,part:this.part,assetQuality:this.assetQuality,
      lowPower:!this.part&&this.lowPower,braced:(!this.part||this.part==='under')&&this.braced,
      constrainPan:(w,h)=>this.constrainPan(w,h)})
    const root=this.canvas.closest('#sq-armory')
    root.querySelector('.arm-zoom').textContent=Math.round(this.camera.zoom*100)+'%'
    root.querySelector('[data-do="sq-arm-in"]').disabled=this.camera.zoom>=4
    root.querySelector('[data-do="sq-arm-out"]').disabled=this.camera.zoom<=.7
  }
  stop(){
    clearTimeout(this.settle)
    if(this.frame)cancelAnimationFrame(this.frame)
    this.frame=0
  }
}
