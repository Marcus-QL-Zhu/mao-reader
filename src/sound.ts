// Locally synthesised ambience. Never plays until a visitor explicitly enables it.
class Atmosphere {
  ctx?:AudioContext
  gain?:GainNode
  timer?:number
  mode=''
  async play(place:string){
    if(this.ctx&&this.mode===place)return
    this.stop()
    this.mode=place
    const ctx=new AudioContext()
    this.ctx=ctx
    const master=ctx.createGain()
    this.gain=master
    master.gain.value=0
    master.connect(ctx.destination)
    const noise=ctx.createBuffer(1,ctx.sampleRate*6,ctx.sampleRate)
    const a=noise.getChannelData(0)
    for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
    const wash=(freq:number,q:number,vol:number,rate:number)=>{
      const src=ctx.createBufferSource(),f=ctx.createBiquadFilter(),level=ctx.createGain()
      src.buffer=noise;src.loop=true;src.playbackRate.value=rate
      f.type='lowpass';f.frequency.value=freq;f.Q.value=q;level.gain.value=vol
      src.connect(f).connect(level).connect(master);src.start()
      const lfo=ctx.createOscillator(),amount=ctx.createGain()
      lfo.frequency.value=.075*rate;amount.gain.value=freq*.38;lfo.connect(amount).connect(f.frequency);lfo.start()
    }
    wash(490,.5,.4,.77);wash(1600,.55,.036,1.21)
    const tone=(at:number,f:number,end:number,dur:number,v:number,pan:number,type:OscillatorType='sine')=>{
      const o=ctx.createOscillator(),g=ctx.createGain(),p=ctx.createStereoPanner()
      p.pan.value=pan;o.type=type
      o.frequency.setValueAtTime(f,at);o.frequency.exponentialRampToValueAtTime(end,at+dur)
      g.gain.setValueAtTime(.00001,at)
      g.gain.exponentialRampToValueAtTime(v,at+Math.min(.11,dur*.26))
      g.gain.exponentialRampToValueAtTime(.00001,at+dur)
      o.connect(g).connect(p).connect(master);o.start(at);o.stop(at+dur+.01)
    }
    let n=0
    const tick=()=>{
      const at=ctx.currentTime+.08, p=Math.random()*1.6-.8
      if(['war','chongqing'].includes(place)){
        if(n%4===0)for(const f of [149,222,296])tone(at,f,f*.96,3.1,.022,p,'triangle')
        if(place==='war')for(let i=0;i<8;i++)tone(at+i*.35,100,38,.22,.039,p/2)
      }else if(['practice','yanan'].includes(place)){
        for(let i=0;i<7;i++)tone(at+i*.105,3970,4130,.082,.005,p)
        if(n%4===0)for(const f of [196,294,393,555])tone(at+.61,f,f,4,.018,p-.15)
      }else{
        const f=1580+Math.random()*600
        if(n%3!==2)for(const [i,a,b] of [[0,.85,1.3],[.23,1.3,.97],[.48,1.02,1.35]])tone(at+i,f*a,f*b,.23,.027,p)
        if(place==='hunan')for(let i=0;i<6;i++)tone(at+Math.random()*3,460+Math.random()*260,800+Math.random()*450,.1,.006,Math.random()-.5)
      }
      n++
    }
    master.gain.linearRampToValueAtTime(.57,ctx.currentTime+1.4);tick()
    this.timer=window.setInterval(tick,3650)
    await ctx.resume()
  }
  cue(kind:'step'|'bell'|'paper'|'wire'|'boat'|'gong'|'stamp'|'rice'|'door',pan=0){
    const ctx=this.ctx,output=this.gain
    if(!ctx||!output||ctx.state!=='running')return
    const now=ctx.currentTime
    const beat=(delay:number,hz:number,tail:number,duration:number,volume:number,type:OscillatorType='sine')=>{
      const o=ctx.createOscillator(),g=ctx.createGain(),p=ctx.createStereoPanner()
      const a=now+delay;p.pan.value=pan;o.type=type;o.frequency.setValueAtTime(hz,a);o.frequency.exponentialRampToValueAtTime(tail,a+duration)
      g.gain.setValueAtTime(.0001,a);g.gain.exponentialRampToValueAtTime(volume,a+.011);g.gain.exponentialRampToValueAtTime(.0001,a+duration)
      o.connect(g).connect(p).connect(output);o.start(a);o.stop(a+duration+.04)
    }
    if(kind==='step'){beat(0,131+Math.random()*21,46,.18,.056,'triangle');beat(.02,311,74,.094,.018,'triangle')}
    if(kind==='bell'||kind==='gong')for(const f of [1,1.54,2.03,2.89,3.9])for(const at of [0,1.16])beat(at,f*(kind==='bell'?266:152),f*(kind==='bell'?264:158),4,.107/f)
    if(kind==='wire')for(let i=0;i<10;i++){beat(.107*i,170,88,.064,.049,'square');if(i%3!==1)beat(.107*i,717,714,.14,.029)}
    if(kind==='boat')for(const f of [136,204,265])beat(0,f,f*.916,2,.063,'triangle')
    if(kind==='stamp'||kind==='door'){beat(0,118,37,.26,.159,'triangle');beat(.077,195,170,.11,.087,'triangle')}
    if(kind==='paper'||kind==='rice')for(let i=0;i<17;i++)beat(.016*i,730+Math.random()*1600,600,.07,.014,'triangle')
  }
  stop(){
    window.clearInterval(this.timer)
    if(!this.ctx)return
    const c=this.ctx
    this.gain?.gain.cancelScheduledValues(c.currentTime)
    this.gain?.gain.setTargetAtTime(0,c.currentTime,.055)
    window.setTimeout(()=>{void c.close()},350)
    this.ctx=undefined
  }
}
export const sound=new Atmosphere()
