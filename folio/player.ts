import {makeCurtain} from '../concept/curtain'
import {audio} from './sound'
import {safe,stops,phase,restAt} from './catalog'
export type Controller={toggle:()=>void;jump:(n:number,instant?:boolean)=>void;pause:()=>void;dispose:()=>void;where:()=>number}
function ease(v:number){const x=safe(v);return x*x*(3-2*x)}
const part=(p:number,a:number,b:number)=>ease((p-a)/(b-a))
export function project(film:HTMLElement,position:number,onTick:(p:number)=>void,onPlay:(p:boolean)=>void):Controller{
 const node=(id:string)=>film.querySelector<HTMLElement>('#'+id)!
 const stage=node('stage'),inside=node('inside'),outside=node('outside'),page=node('page'),canvas=node('cloth') as HTMLCanvasElement
 const arrival=node('arrival'),title=node('title'),gesture=node('gesture'),shutter=node('shutter'),backup=node('backup')
 const slider=node('seek') as HTMLInputElement,elapsed=node('elapsed')
 const caption=outside.querySelector<HTMLElement>('.caption')!
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 let gl:ReturnType<typeof makeCurtain>|undefined
 let p=restAt(position),playing=false,request=0,started=0,origin=0,painted=-1,lastDraw=0,slow=0,quick=false,settle=0
 let motion:{a:number;b:number;start:number;ms:number;then?:()=>void}|null=null
 const fallback=()=>{stage.classList.add('still');canvas.hidden=true}
 try{
   if(window.WebGL2RenderingContext&&canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'})){
    gl=makeCurtain(canvas)
   }else fallback()
 }catch{fallback()}
 const clothAt=()=>reduce.matches?(p<.18?0:1):part(p,.005,.402)
 const paint=(v:number,done=false)=>{
   if(!gl||p>.545||painted===v)return
   const now=performance.now(),dt=now-lastDraw
   if(!done&&lastDraw&&dt<260)slow=dt>46?slow+1:Math.max(0,slow-1)
   if(!done&&!quick&&slow>1&&v>0&&v<1){gl.resolution(true);quick=true}
   if(quick){clearTimeout(settle);settle=window.setTimeout(()=>{
     if(!gl||!quick)return
     quick=false;gl.resolution(false);painted=-1;paint(clothAt(),true)
   },185)}
   lastDraw=done?0:now
   gl.draw({p:v,grid:false,time:1.25+1.9*v,drift:reduce.matches?0:1})
   painted=v
 }
 let tall=false
 const draw=(n:number)=>{
   p=safe(n)
   inside.style.visibility=p>.54?'hidden':'visible'
   outside.style.visibility=p>.54?'visible':'hidden'
   canvas.style.visibility=backup.style.visibility=p>.54?'hidden':'visible'
   stage.dataset.phase=String(phase(p))
   arrival.style.opacity=title.style.opacity=String(1-part(p,0,.14))
   gesture.style.opacity=String(1-part(p,.015,.11))
   const v=clothAt()
   paint(v)
   if(!gl)backup.style.transform='translateX('+(v*99)+'%)'
   const cover=p<.54?part(p,.419,.53):1-part(p,.55,.627)
   shutter.style.visibility=!reduce.matches&&cover>0?'visible':'hidden'
   shutter.style.transform='translateX('+((1-cover)*(p<.54?95:-95))+'%)'
   const unfold=reduce.matches?(p<.85?0:1):part(p,.768,.978)
   page.style.transform=(tall?'translateY(':'translateX(')+((1-unfold)*101)+'%)'
   outside.style.setProperty('--paper',String(unfold))
   page.style.visibility=unfold>0?'visible':'hidden'
   page.inert=unfold<.92
   page.setAttribute('aria-hidden',String(page.inert))
   caption.style.opacity=String(part(p,.55,.61)*(1-part(p,.75,.81)))
   if(unfold<.01)page.scrollTop=0
   slider.value=String(Math.round(p*1200))
   slider.style.setProperty('--p',(p*100)+'%')
   elapsed.textContent=(p*12).toFixed(1).padStart(4,'0')
   slider.setAttribute('aria-valuetext',elapsed.textContent+' s')
   audio.chair.place(p)
   onTick(p)
 }
 const pause=()=>{
   if(request)cancelAnimationFrame(request)
   request=0;motion=null
   if(playing)onPlay(false)
   playing=false
 }
 const hold=()=>{
   pause()
   const next=restAt(p)
   if(next!==p)draw(next)
 }
 const run=(now:number)=>{
   request=0
   if(motion){
     const m=motion,f=safe((now-m.start)/m.ms)
     draw(m.a+(m.b-m.a)*ease(f))
     if(f>=1){motion=null;m.then?.();if(request)return}
   }else if(playing){
     draw(origin+Math.max(0,now-started)/12000)
     if(p>=1){pause();return}
   }
   if(motion||playing)request=requestAnimationFrame(run)
 }
 const play=()=>{
   pause()
   if(p>=.999)draw(0)
   origin=p;started=performance.now();playing=true;onPlay(true)
   request=requestAnimationFrame(run)
 }
 const seek=(n:number,ms=700,then?:()=>void)=>{
   pause()
   const distance=Math.abs(n-p)
   if(reduce.matches||distance<.006||ms<=0){draw(n);then?.();return}
   if(p<.4&&n>p)audio.chair.rub()
   motion={a:p,b:n,start:performance.now(),ms:Math.max(200,ms*safe(distance*2.3,.38,1)),then}
   request=requestAnimationFrame(run)
 }
 const measure=()=>{
   const w=stage.clientWidth,h=stage.clientHeight
   if(!w||!h)return
   tall=film.clientWidth<=760
   if(gl){gl.resize(w,h);quick=false}
   painted=-1;draw(p)
 }
 const observer=new ResizeObserver(measure)
 observer.observe(stage);measure()
 let drag:{id:number;x:number;start:number;distance:number}|null=null
 const control=new AbortController(),opt={signal:control.signal}
 canvas.addEventListener('webglcontextlost',()=>{gl?.dispose();gl=undefined;fallback();draw(p)},opt)
 stage.addEventListener('pointerdown',e=>{
   if((e.target as HTMLElement).closest('#page,button')||e.button!==0||!e.isPrimary)return
   pause()
   drag={id:e.pointerId,x:e.clientX,start:p,distance:0}
   stage.setPointerCapture(e.pointerId);stage.classList.add('holding')
 },opt)
 stage.addEventListener('pointermove',e=>{
   if(!drag||e.pointerId!==drag.id)return
   const dx=e.clientX-drag.x
   if(!drag.distance&&Math.abs(dx)<5)return
   if(!drag.distance&&drag.start<.38)audio.chair.rub()
   drag.distance=Math.max(drag.distance,Math.abs(dx))
   draw(drag.start+dx/stage.clientWidth*(drag.start<.41?.91:1.03))
 },opt)
 const release=(e:PointerEvent)=>{
   if(!drag||e.pointerId!==drag.id)return
   const side=drag;drag=null
   stage.classList.remove('holding')
   if(e.type!=='pointerup'){hold();return}
   if(side.distance<6){
    if(p<.36||!reduce.matches&&p<.41){seek(stops[1],950,reduce.matches?undefined:play);return}
    if(p>.96){seek(.69);return}
    seek(stops.find(n=>n>p+.01)??1);return
   }
   if(side.start<.38&&p<=.61&&e.clientX-side.x>=Math.min(54,stage.clientWidth*.13)){
     seek(stops[1],350,reduce.matches?undefined:play)
     return
   }
   seek(stops.reduce((a,b)=>Math.abs(a-p)<Math.abs(b-p)?a:b),350)
 }
 stage.addEventListener('pointerup',release,opt)
 stage.addEventListener('pointercancel',release,opt)
 stage.addEventListener('lostpointercapture',release,opt)
 slider.addEventListener('input',()=>{pause();draw(+slider.value/1200)},opt)
 for(const event of ['pointerup','pointercancel','lostpointercapture','blur','keyup'])slider.addEventListener(event,hold,opt)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)hold()},opt)
 return {toggle:()=>playing?hold():play(),jump:(n,instant=false)=>seek(stops[n],instant?0:690),pause:hold,where:()=>p,
  dispose(){control.abort();clearTimeout(settle);cancelAnimationFrame(request);observer.disconnect();gl?.dispose()}}
}
