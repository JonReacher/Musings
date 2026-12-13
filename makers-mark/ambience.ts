// Soft boot impacts and short, brushed-soil tails. No looping footstep sample.
function footfall(ctx:AudioContext){
 const buf=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*.32),ctx.sampleRate)
 const data=buf.getChannelData(0)
 const toe=.065+Math.random()*.055
 let warm=0,deep=0,grain=0,peak=0
 const filter=(hz:number)=>1-Math.exp(-Math.PI*2*hz/ctx.sampleRate)
 const sole=filter(174+Math.random()*68),body=filter(126),soil=filter(1250)
 for(let i=0;i<data.length;i++){
 const t=i/ctx.sampleRate,noise=Math.random()*2-1
 warm+=(noise-warm)*sole;deep+=(warm-deep)*body;grain+=(noise-grain)*soil
 const press=(1-Math.exp(-t*74))*Math.exp(-t*17)
 const slide=Math.exp(-(((t-toe)/.054)**2))
 const gate=Math.min(1,t/.01,(data.length-i-1)/(.045*ctx.sampleRate))
 data[i]=gate*(deep*(press*2.5+.53*slide)+(grain-warm)*(.028*slide+.012*press))
 peak=Math.max(peak,Math.abs(data[i]))
 }
 const gain=(.0015+Math.random()*.0005)/peak
 for(let i=0;i<data.length;i++)data[i]*=gain
 return buf
}
export function ambience(enabled:()=>boolean){
 let ctx:AudioContext,bed:GainNode,rumble:GainNode,next=0,progress=.28,index=0
 const steps:AudioBuffer[]=[]
 let field:GainNode,snort:AudioBuffer,nextCall=6
 function start(){
 if(!enabled()||!window.AudioContext)return
 if(ctx){if(ctx.state==='suspended')void ctx.resume();return}
 ctx=new AudioContext()
 const loop=ctx.createBuffer(1,ctx.sampleRate*7,ctx.sampleRate),samples=loop.getChannelData(0)
 const bass=ctx.createBuffer(1,loop.length,ctx.sampleRate),coals=bass.getChannelData(0)
 let low=0,pop=0
 for(let k=0;k<samples.length;k++){
 const white=Math.random()*2-1
 if(Math.random()<.000069)pop=.25+Math.random()*.62
 pop*=.993;low=low*.975+white*.025
 coals[k]=low; samples[k]=white*(.011+pop)
 }
 function play(buffer:AudioBuffer){
 const source=ctx.createBufferSource();source.buffer=buffer;source.loop=true
 const bus=ctx.createGain();bus.gain.value=0;source.connect(bus);bus.connect(ctx.destination);source.start()
 return bus}
 bed=play(loop);rumble=play(bass)
 for(let i=0;i<10;i++)steps.push(footfall(ctx))
 // A pair of distant, breathy grunts beyond the paddock.
 field=ctx.createGain();field.gain.value=0;field.connect(ctx.destination)
 snort=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate)
 const calls=snort.getChannelData(0)
 let phase=0,breath=0
 for(let i=0;i<calls.length;i++){
 const seconds=i/ctx.sampleRate,t=seconds<.49?seconds:seconds-.49
 const f=(seconds<.49?107:91)+32*Math.sin(t*10)-48*t+3*Math.sin(94*t)
 phase+=Math.PI*2*f/ctx.sampleRate
 breath=.81*breath+.19*(Math.random()*2-1)
 const contour=Math.sin(Math.PI*Math.min(1,t/.34))**2
 const nasal=.13*Math.sin(phase*2)+.21*Math.sin(phase*4)+.08*Math.sin(phase*5)
 calls[i]=contour*(nasal*(.36+.64*Math.max(0,Math.sin(phase)))+breath*.34)
 }
 }
 function volume(value=0,low=0){
 if(ctx)rumble.gain.setTargetAtTime(enabled()&&!document.hidden?low:0,ctx.currentTime,.11)
 if(ctx&&(!value||!enabled()||document.hidden))field.gain.setTargetAtTime(0,ctx.currentTime,.04)
 if(ctx)bed.gain.setTargetAtTime(enabled()&&!document.hidden?value:0,ctx.currentTime,.065)}
 document.addEventListener('visibilitychange',()=>volume())
 function update(distance,travelled){
 if(!ctx)return
 // Crackle carries across the shed. Low frequencies fade just beyond the hearth.
 volume(.045+.38/(1+distance),.064*Math.max(0,Math.min(1,(3.4-distance)/1.8))**2)
 if(!enabled()||document.hidden)return
 field.gain.setTargetAtTime(Math.max(.004,Math.min(.051,(distance-4)*.006)),ctx.currentTime,.16)
 if(ctx.currentTime>=nextCall&&distance>7.5){
 const call=ctx.createBufferSource();call.buffer=snort;call.playbackRate.value=.79+Math.random()*.29
 call.connect(field);call.start();nextCall=ctx.currentTime+23+Math.random()*26}
 if(!travelled)return
 progress+=travelled
 if(progress<.81)return
 progress%=.81
 if(ctx.currentTime<next)return
 const f=ctx.createBufferSource()
 f.buffer=steps[index++%steps.length];f.playbackRate.value=.96+.08*Math.random()
 f.connect(ctx.destination);f.start();next=ctx.currentTime+.18}
 return {start,volume,update}
}
