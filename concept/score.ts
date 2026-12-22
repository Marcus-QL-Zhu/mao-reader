/** Demonstration mix. No recordings are presented as historical sound. */
export class Mix{
 private ctx?:AudioContext
 private main?:GainNode
 private filter?:BiquadFilterNode
 private yard?:GainNode
 private inside?:GainNode
 private buffer?:AudioBuffer
 private timer=0
 private p=0
 private foot=0
 get enabled(){return !!this.ctx}
 private pulse(freq:number,until:number,level:number,pan:number,noise=false,high=2000,dest?:AudioNode){
  const c=this.ctx
  if(!c||!this.main)return
  const now=c.currentTime
  const gate=c.createGain(),direction=c.createStereoPanner()
  direction.pan.value=pan
  gate.gain.setValueAtTime(.00001,now)
  gate.gain.exponentialRampToValueAtTime(level,now+.014)
  gate.gain.exponentialRampToValueAtTime(.00001,now+until)
  gate.connect(direction);direction.connect(dest||this.main)
  if(noise){
   const src=c.createBufferSource(),bp=c.createBiquadFilter()
   bp.type='bandpass';bp.frequency.value=high;bp.Q.value=1.6
   src.buffer=this.buffer!;src.connect(bp);bp.connect(gate)
   src.start(now,Math.random()*2);src.stop(now+until)
  }else{
   const o=c.createOscillator()
   o.type='sine';o.frequency.setValueAtTime(freq,now);o.frequency.exponentialRampToValueAtTime(Math.max(30,high),now+until)
   o.connect(gate);o.start(now);o.stop(now+until)
  }
 }
 private step=()=>{
  if(!this.ctx)return
  const dir=this.foot++%2===0?-.35:.22
  this.pulse(118,.18,.145,dir,false,49,this.inside)
  this.pulse(0,.24,.14,dir,true,620,this.inside)
  this.pulse(0,.17,.18,-dir,true,2400,this.yard)
  if(this.foot%4===1)this.pulse(430,.29,.027,.32,false,215,this.inside)
  if(this.foot%5===2)this.pulse(1760,.27,.027,-.55,false,2360,this.yard)
 }
 async start(p:number){
  if(this.ctx)return
  const c=this.ctx=new AudioContext()
  this.main=c.createGain()
  this.main.connect(c.destination);this.main.gain.value=.55
  this.inside=c.createGain();this.inside.connect(this.main)
  this.yard=c.createGain();this.filter=c.createBiquadFilter()
  this.filter.type='lowpass';this.filter.Q.value=.13
  this.yard.connect(this.filter);this.filter.connect(this.main)
  const buffer=this.buffer=c.createBuffer(1,c.sampleRate*5,c.sampleRate)
  const a=buffer.getChannelData(0)
  for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
  const breeze=c.createBufferSource(),bp=c.createBiquadFilter(),vol=c.createGain()
  breeze.buffer=buffer;breeze.loop=true;bp.type='lowpass';bp.frequency.value=750;vol.gain.value=.095
  breeze.connect(bp);bp.connect(vol);vol.connect(this.yard);breeze.start()
  this.p=p;this.place(p)
  await c.resume()
  if(this.ctx!==c)return
  this.step()
  this.timer=window.setInterval(this.step,584)
 }
 place(p:number){
  const c=this.ctx
  if(!c)return
  const now=c.currentTime
  this.filter!.frequency.setTargetAtTime(540+7800*Math.min(1,p/.54),now,.055)
  this.inside!.gain.setTargetAtTime(p>.54?1.8:.86,now,.08)
  this.yard!.gain.setTargetAtTime(.28+Math.min(.62,p*1.7),now,.09)
  this.main!.gain.setTargetAtTime(p>.84?.063:.54,now,.14)
  if((p>.54)!==(this.p>.54))this.pulse(85,.4,.21,-.1,false,36)
  if(p>.80&&this.p<=.80)this.pulse(0,.42,.22,-.08,true,2600)
  this.p=p
 }
 rub(){this.pulse(0,.49,.16,.52,true,1380)}
 stop(){
  clearInterval(this.timer)
  const c=this.ctx
  if(!c)return
  this.ctx=undefined
  this.main!.gain.cancelScheduledValues(c.currentTime);this.main!.gain.setTargetAtTime(.00001,c.currentTime,.017)
  setTimeout(()=>{void c.close()},180)
 }
}
