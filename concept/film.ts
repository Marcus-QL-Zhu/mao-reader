import {makeCurtain} from './curtain'
import {Mix} from './score'
const el=<E extends HTMLElement=HTMLElement>(id:string)=>document.getElementById(id) as E
const film=el('film'),stage=el('stage'),inside=el('inside'),outside=el('outside'),page=el('page'),canvas=el<HTMLCanvasElement>('cloth')
const label=el('label'),title=el('title'),gesture=el('gesture'),shutter=el('shutter'),fallback=el('fallback'),backup=el('backup')
const slider=el<HTMLInputElement>('seek'),playBtn=el('playBtn'),grid=el<HTMLButtonElement>('grid'),sound=el('sound')
const stops=[0,.375,.69,1],names=['轿中','掀帘','轿外','原文']
const marks=Array.from(document.querySelectorAll<HTMLButtonElement>('.stop'))
const reduce=matchMedia('(prefers-reduced-motion:reduce)')
const mix=new Mix()
const raw=JSON.parse(el('editions').textContent!) as Record<string,string[]>
const change=(which:string)=>{
 const [heading,rubric,body,mark,credit]=raw[which]
 document.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===which)))
 const target=el('quotation')
 const pos=body.indexOf(mark)
 const note=document.createElement('mark');note.textContent=mark
 target.replaceChildren(document.createTextNode(body.slice(0,pos)),note,document.createTextNode(body.slice(pos+mark.length)))
 el('paperTitle').textContent=heading
 el('rubric').textContent=rubric;el('credit').textContent=credit
 page.lang=which;page.scrollTop=0
}
change('zh')
document.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach(b=>b.addEventListener('click',()=>change(b.dataset.lang!)))
const icon=(b:HTMLElement,id:string)=>b.querySelector('use')!.setAttribute('href','#'+id)
const clamp=(v:number,min=0,max=1)=>Math.min(max,Math.max(min,v))
function ease(x:number){x=clamp(x);return x*x*(3-2*x)}
function between(p:number,a:number,b:number){return ease((p-a)/(b-a))}
let gl:ReturnType<typeof makeCurtain>|undefined
let p=0,playing=false,wire=false,request=0,started=0,origin=0,painted=-1
type Transition={from:number;to:number;begin:number;ms:number;then?:()=>void}
let motion:Transition|null=null
let lastDraw=0,slowFrames=0,quickPaint=false,settle=0
function sharpen(){
 if(!gl||!quickPaint)return
 quickPaint=false;gl.resolution(false)
 painted=-1
 if(p<=.54)drawCloth(reduce.matches?(p<.18?0:1):between(p,.005,.402),true)
}
function noGPU(){
 fallback.hidden=false;grid.disabled=true;wire=false
 grid.setAttribute('aria-pressed','false');grid.title='此设备没有可用的 WebGL 布面'
 stage.classList.add('still');canvas.hidden=true
 document.querySelectorAll<HTMLButtonElement>('[data-cue=grid]').forEach(b=>b.textContent='看掀帘静帧 ↗')
}
try{
 if(!window.WebGL2RenderingContext||!canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'}))noGPU()
 else{gl=makeCurtain(canvas);el('technical').textContent='网格简示　/　布面共 '+gl.triangles.toLocaleString('en-US')+' 个三角面'}
}catch{noGPU()}
canvas.addEventListener('webglcontextlost',()=>{gl=undefined;noGPU();painted=-1;render(p)})
const changeIcon=()=>{
 const end=p>=.999&&!playing
 icon(playBtn,playing?'pause':end?'again':'play')
 const text=playing?'暂停':end?'重放':'播放'
 playBtn.querySelector('span')!.textContent=text
 playBtn.setAttribute('aria-label',text)
}
function drawCloth(v:number,finished=false){
 if(!gl||p>.545||(v===painted))return
 const now=performance.now(),interval=now-lastDraw
 if(!finished&&lastDraw&&interval<260){
  if(interval>46)slowFrames++
  else slowFrames=Math.max(0,slowFrames-1)
 }
 if(!finished&&!wire&&!reduce.matches&&!quickPaint&&slowFrames>1&&v>0&&v<1){
  quickPaint=true;gl.resolution(true)
 }
 if(quickPaint){
  clearTimeout(settle)
  settle=window.setTimeout(sharpen,190)
 }
 lastDraw=finished?0:now
 gl.draw({p:v,grid:wire,time:1.25+v*1.9,drift:reduce.matches?0:1})
 painted=v
}
function render(next:number){
 const previous=p
 p=clamp(next)
 const phase=p<.15?0:p<.54?1:p<.85?2:3
 if(wire&&p>.50)toggleGrid(false)
 const ouverture=reduce.matches?(p<.18?0:1):between(p,.005,.402)
 inside.style.visibility=p>.54?'hidden':'visible'
 outside.style.visibility=p>.54?'visible':'hidden'
 stage.dataset.phase=String(phase)
 title.style.opacity=String(1-between(p,0,.14))
 gesture.style.opacity=String(1-between(p,.015,.11))
 drawCloth(ouverture)
 if(!gl)backup.style.transform='translateX('+(ouverture*99)+'%)'
 const cover=p<.54?between(p,.419,.53):1-between(p,.55,.627)
 shutter.style.visibility=!reduce.matches&&cover>0?'visible':'hidden'
 shutter.style.transform='translateX('+((1-cover)*(p<.54?95:-95))+'%)'
 label.textContent=p>.54?(p<.83?'人物想象　·　非史料影像':'木刻想象图'):'原画构想　·　非史料影像'
 const unfold=reduce.matches?(p<.85?0:1):between(p,.768,.978)
 const tall=matchMedia('(max-aspect-ratio: 6/7) and (max-width: 820px)').matches
 const reveal=(1-unfold)*101
 page.style.transform=tall?'translateY('+reveal+'%)':'translateX('+reveal+'%)'
 outside.style.setProperty('--paper',String(unfold))
 page.style.visibility=unfold>0?'visible':'hidden'
 page.inert=unfold<.92
 page.setAttribute('aria-hidden',String(page.inert))
 outside.querySelector<HTMLElement>('.caption')!.style.opacity=String(between(p,.55,.61)*(1-between(p,.75,.81)))
 if(unfold<.01)page.scrollTop=0
 slider.value=String(Math.round(p*1200))
 slider.style.setProperty('--p',(p*100)+'%')
 const elapsed=(p*12).toFixed(1).padStart(4,'0')
 el('elapsed').textContent=elapsed
 slider.setAttribute('aria-valuetext',elapsed+' 秒　'+names[phase])
 marks.forEach((b,i)=>i===phase?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current'))
 if(!playing&&((previous>=.999)!==(p>=.999)))changeIcon()
 mix.place(p)
}
function pause(){
 playing=false;motion=null
 if(request)cancelAnimationFrame(request)
 request=0;changeIcon()
}
function tick(now:number){
 request=0
 if(motion){
  const m=motion
  const portion=clamp((now-m.begin)/m.ms)
  render(m.from+(m.to-m.from)*ease(portion))
  if(portion>=1){motion=null;m.then?.();if(request)return}
 }else if(playing){
  render(origin+Math.max(0,now-started)/12000)
  if(p>=1){pause();return}
 }
 if(motion||playing)request=requestAnimationFrame(tick)
}
function play(){
 pause()
 if(wire)toggleGrid(false)
 if(p>=.999)render(0)
 origin=p;started=performance.now();playing=true;changeIcon()
 request=requestAnimationFrame(tick)
}
function seek(to:number,ms=700,then?:()=>void){
 pause()
 const far=Math.abs(p-to)
 if(reduce.matches||far<.006||ms<=0){render(to);then?.();return}
 if(p<.4&&to>p)mix.rub()
 motion={from:p,to,begin:performance.now(),ms:Math.max(210,ms*clamp(far*2.3,.38,1)),then}
 request=requestAnimationFrame(tick)
}
function toggleGrid(v:boolean){
 if(!gl)return
 if(quickPaint)sharpen()
 wire=v;painted=-1
 stage.classList.toggle('grid',wire)
 grid.setAttribute('aria-pressed',String(v))
 grid.querySelector('span')!.textContent=v?'看套色':'看网格'
 grid.title=v?'恢复木刻材质':'查看帘布网格'
 if(v&&p>.39)render(.125)
 else drawCloth(reduce.matches?(p<.18?0:1):between(p,.005,.402))
}
function step(n:number){
 if(wire)toggleGrid(false)
 const next=n>0?stops.find(v=>v>p+.01)??1:[...stops].reverse().find(v=>v<p-.01)??0
 seek(next)
}
const observer=new ResizeObserver(()=>{
 const w=stage.clientWidth,h=stage.clientHeight
 if(!w||!h)return
 if(gl){gl.resize(w,h);quickPaint=false}
 painted=-1;render(p)
})
observer.observe(stage)
grid.addEventListener('click',()=>{pause();toggleGrid(!wire)})
slider.addEventListener('input',()=>{pause();render(+slider.value/1200)})
playBtn.addEventListener('click',()=>playing?pause():play())
marks.forEach((b,i)=>b.addEventListener('click',()=>{if(wire)toggleGrid(false);seek(stops[i])}))
document.querySelectorAll<HTMLButtonElement>('[data-cue]').forEach(b=>b.addEventListener('click',()=>{
 film.scrollIntoView({behavior:'instant' as ScrollBehavior})
 pause();if(wire)toggleGrid(false)
 if(b.dataset.cue==='grid'){render(gl ? .12 : .37);if(gl)toggleGrid(true)}
 if(b.dataset.cue==='cut'){render(.355);play()}
 if(b.dataset.cue==='read')render(1)
}))
document.querySelectorAll<HTMLButtonElement>('.two').forEach(b=>b.addEventListener('click',()=>{
 const edited=b.closest('.fig')!.classList.toggle('on')
 b.textContent=edited?'←　恢复原图':b.dataset.label+'　→'
 b.setAttribute('aria-pressed',String(edited))
}))
let drag:{id:number;x:number;y:number;start:number;distance:number}|null=null
stage.addEventListener('pointerdown',e=>{
 if((e.target as HTMLElement).closest('#page')||e.button!==0||!e.isPrimary)return
 pause()
 drag={id:e.pointerId,x:e.clientX,y:e.clientY,start:p,distance:0}
 stage.setPointerCapture(e.pointerId)
 stage.classList.add('holding')
})
stage.addEventListener('pointermove',e=>{
 if(!drag||e.pointerId!==drag.id)return
 const dx=e.clientX-drag.x
 if(drag.distance===0&&Math.abs(dx)<5)return
 if(drag.distance===0&&drag.start<.38)mix.rub()
 drag.distance=Math.max(drag.distance,Math.abs(dx))
 const target=drag.start+dx/stage.clientWidth*(drag.start<.41 ? .83 : .98)
 render(clamp(target,0,wire ? .39 : 1))
})
function release(e:PointerEvent){
 if(!drag||drag.id!==e.pointerId)return
 const side=drag
 drag=null
 stage.classList.remove('holding')
 if(e.type==='pointercancel')return
 if(wire){if(!side.distance)seek(p>.19?0:.375);return}
 if(side.distance<6){
  if(p<.41){seek(.375,940,play);return}
  if(p>.96){seek(.69);return}
  step(1);return
 }
 if(side.start<.38&&p>=.304&&p<=.61&&e.clientX>=stage.clientWidth*.70){seek(.415,350,play);return}
 const target=stops.reduce((a,b)=>Math.abs(a-p)<Math.abs(b-p)?a:b)
 seek(target,360)
}
stage.addEventListener('pointerup',release)
stage.addEventListener('pointercancel',release)
document.addEventListener('keydown',e=>{
 if(e.defaultPrevented||e.altKey||e.metaKey||e.ctrlKey||e.repeat||film.getBoundingClientRect().bottom<innerHeight*.5)return
 if((e.target as Element).closest('button,a,input'))return
 if(e.key==='ArrowRight'){e.preventDefault();step(1)}
 if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}
 if(e.code==='Space'){e.preventDefault();playing?pause():play()}
})
function showMix(){
 icon(sound,mix.enabled?'loud':'silent')
 sound.setAttribute('aria-pressed',String(mix.enabled));sound.title=mix.enabled?'关闭声场':'开启声场'
 sound.setAttribute('aria-label',sound.title)
}
sound.addEventListener('click',async()=>{
 if(mix.enabled)mix.stop()
 else try{await mix.start(p)}catch{mix.stop();sound.title='此设备暂不能播放';sound.setAttribute('aria-label',sound.title);return}
 showMix()
})
if(!document.fullscreenEnabled)el('expand').hidden=true
el('expand').addEventListener('click',async()=>{
 try{if(document.fullscreenElement)await document.exitFullscreen();else await film.requestFullscreen()}catch{el('expand').hidden=true}
})
document.addEventListener('fullscreenchange',()=>{
 el('expand').title=document.fullscreenElement?'退出全屏':'全屏'
 el('expand').setAttribute('aria-label',el('expand').title)
})
const stopAll=()=>{pause();mix.stop();showMix()}
new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)stopAll()}).observe(film)
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopAll()})
document.querySelector('.goBelow')?.addEventListener('click',stopAll)
window.addEventListener('pagehide',stopAll)
render(0)
