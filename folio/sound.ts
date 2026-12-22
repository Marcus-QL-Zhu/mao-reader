import {Mix} from '../concept/score'
// Locally synthesised sound. All actions work muted.
class AudioStage{
  chair=new Mix()
  name=''
  ctx?:AudioContext
  amp?:GainNode
  noise?:AudioBuffer
  veil?:BiquadFilterNode
  timer=0
  at=0
  strike=0
  worker(n:number){
    this.strike=n
    if(this.name==='mill'&&this.ctx)this.amp?.gain.setTargetAtTime([.56,.35,.025][n],this.ctx.currentTime,.055)
  }
  stop(){
    clearInterval(this.timer)
    this.chair.stop()
    if(this.ctx){
     const ctx=this.ctx
     this.amp?.gain.setTargetAtTime(.00001,ctx.currentTime,.015)
     window.setTimeout(()=>{void ctx.close()},130)
     this.ctx=undefined
    }
    this.name=''
  }
  private beat(f:number,length:number,volume:number,pan=0,offset=0,end=f){
    const c=this.ctx
    if(!c||!this.amp||!this.noise||!this.veil)return
    const gate=c.createGain(),st=c.createStereoPanner(),time=c.currentTime+offset
    st.pan.value=pan
    gate.gain.setValueAtTime(.00001,time)
    gate.gain.exponentialRampToValueAtTime(volume,time+Math.min(.05,length*.15))
    gate.gain.exponentialRampToValueAtTime(.00001,time+length)
    gate.connect(st).connect(this.veil)
    if(f<0){
      const b=c.createBufferSource(),band=c.createBiquadFilter()
      b.buffer=this.noise;band.type='bandpass';band.Q.value=1.5;band.frequency.value=-f
      b.connect(band).connect(gate);b.start(time,Math.random()*2);b.stop(time+length)
    }else{
      const o=c.createOscillator();o.type='sine'
      o.frequency.setValueAtTime(f,time);o.frequency.exponentialRampToValueAtTime(end,time+length)
      o.connect(gate);o.start(time);o.stop(time+length)
    }
  }
  async start(name:string,at:number){
   this.stop()
   this.name=name
   if(name==='chair')return this.chair.start(at)
   this.at=at
   const c=this.ctx=new AudioContext()
   const m=this.amp=c.createGain(),v=this.veil=c.createBiquadFilter()
   v.type='lowpass';v.frequency.value=name==='hall'&&at===0?680:9300
   v.connect(m).connect(c.destination)
   m.gain.value=.0001;m.gain.setTargetAtTime(name==='mill'?[.56,.35,.025][this.strike]:.56,c.currentTime,.15)
   const noise=this.noise=c.createBuffer(1,6*c.sampleRate,c.sampleRate)
   const a=noise.getChannelData(0)
   for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
   const gust=c.createBufferSource(),wind=c.createBiquadFilter(),vol=c.createGain()
   wind.type='lowpass';wind.frequency.value=440
   vol.gain.value=.092;gust.buffer=noise;gust.loop=true
   gust.connect(wind).connect(vol).connect(v);gust.start()
   await c.resume()
   if(this.ctx!==c)return
   const beat=()=>{
    const side=Math.random()*1.5-.75
    if(name==='hall'||name==='office'){
     this.beat(1960,.45,.023,side)
     this.beat(2400,.21,.012,side,.23)
     this.beat(-600,.27,.08,side,.24)
    }else if(['salt','rice','talks','valley'].includes(name)){
      this.beat(-900,1.9,.1,side)
      this.beat(-500,1.3,.13,-side,1.2)
      this.beat(262,.67,.012,-side,.95,170)
    }else if(name==='lights'){
      if(this.at===2){
       for(let i=0;i<4;i++)this.beat(-680,.44,.08,i*.37-.52,i*.54)
       for(const dt of [0,.28]){
        this.beat(1068,.84,.013,.2,dt+.31,1048)
        this.beat(1679,.44,.008,.15,dt+.31,1664)
       }
      }else{
       this.beat(99,3.37,.012,-.4,0,102)
       for(let n=0;n<7;n++)this.beat(-630,.45,.085,.35,n*.44)
      }
    }else if(['mill','print','war'].includes(name)){
      const count=name==='mill'?16:name==='war'?6:3
      for(let i=0;i<count;i++){
       const delay=i*2.85/count
       this.beat(118,.17,.048,side,delay,48)
       this.beat(-1140,.14,.07,-side,delay+.09)
      }
    }else if(['interview','practice','school','paper','observer','stage'].includes(name)){
      for(let i=0;i<6;i++)this.beat(-3000,.19,.045,side,.14*i+Math.random()*.04)
      this.beat(-1300,.54,.08,-side,1.4)
    }else{
     this.beat(1980,.23,.014,side,.2,2750)
     this.beat(2370,.2,.012,side,.39,1800)
     this.beat(-470,2.5,.18,-side)
    }
   }
   beat();this.timer=window.setInterval(beat,3210)
  }
  place(at:number){
    if(this.name==='chair'||!this.ctx)return
    if(this.name==='hall'){
     this.veil?.frequency.setTargetAtTime(at===0?680:9300,this.ctx.currentTime,.16)
     this.beat(119,.26,.17,-.15,0,40)
     this.beat(-830,.2,.18,.15,.27)
    }else if(this.at!==at)this.beat(-1400,.38,.125,.18)
    this.at=at
  }
  threshold(v:number){
    if(this.ctx&&this.name==='hall')this.veil?.frequency.setTargetAtTime(630+v*v*9800,this.ctx.currentTime,.042)
  }
}
export const audio=new AudioStage()
