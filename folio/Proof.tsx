import {useLayoutEffect,useRef,useState,type ReactNode} from 'react'
import {AmbientLight, BoxGeometry, CylinderGeometry, DirectionalLight,Group,Mesh,MeshStandardMaterial,OrthographicCamera,Scene,WebGLRenderer} from 'three'
import {MoveVertical} from 'lucide-react'
import {useInk} from './model'
import {safe,type Words} from './catalog'
// Orthographic cutaway of a hand ink roller. The printing is HTML so every language remains legible.
function roller(node:HTMLCanvasElement){
 const renderer=new WebGLRenderer({canvas:node,alpha:true,antialias:true,powerPreference:'low-power'})
 renderer.setPixelRatio(Math.min(1.75,devicePixelRatio))
 const cam=new OrthographicCamera(-5,5,1.2,-1.2,.1,12)
 const world=new Scene()
 const colors=[0x252422,0x181716,0x865d3f,0xb09365,0x4a392c,0x393935,0x0e0d0e]
 const mats=colors.map((color,i)=>new MeshStandardMaterial({color,metalness:i===3?.46:.06,roughness:i===3?.28:.79}))
 const roller=new Group()
 world.add(roller)
 const pole=new CylinderGeometry(1,1,1,72)
 const box=new BoxGeometry()
 const cylinder=(r:number,w:number,x:number,m:number,target:Group=roller)=>{
   const mesh=new Mesh(pole,mats[m])
   mesh.scale.set(r,w,r);mesh.rotation.z=Math.PI/2;mesh.position.x=x
   target.add(mesh)
 }
 cylinder(.42,8.08,0,1)
 cylinder(.12,9.78,0,3)
 for(const s of [-1,1]){
   cylinder(.34,.22,s*4.1,3)
   cylinder(.3,.13,s*4.24,4)
   cylinder(.23,.56,s*4.6,2)
   cylinder(.24,.075,s*4.88,4)
   cylinder(.429,.038,s*3.87,0)
 }
 for(let i=0;i<84;i++){
   const a=i*Math.PI/42
   const m=new Mesh(box,mats[i%4===0?5:i%3?0:6])
   m.position.set(Math.sin(i*3)*.45,.419*Math.sin(a),.419*Math.cos(a))
   m.scale.set(6+Math.sin(i*37),.003+(i%6)*.0011,.004);m.rotation.x=-a
   roller.add(m)
 }
 for(let i=0;i<18;i++){
   const a=i*Math.PI/9
   const tooth=new Mesh(box,mats[3])
   tooth.position.set(4.1,.348*Math.sin(a),.348*Math.cos(a))
   tooth.scale.set(.175,.041,.063);tooth.rotation.x=-a
   roller.add(tooth)
 }
 const key=new DirectionalLight(0xffedd5,3.15)
 key.position.set(3,8,2)
 world.add(key,new AmbientLight(0xd7c8bb,1.24))
 cam.position.z=5
 return {
  size(){
   renderer.setSize(node.offsetWidth||720,node.offsetHeight||122,false)
   cam.top=5*node.offsetHeight/Math.max(1,node.offsetWidth);cam.bottom=-cam.top;cam.updateProjectionMatrix()
  },
  draw(x:number){
    roller.rotation.x=x*(10*node.parentElement!.offsetHeight/Math.max(1,node.offsetWidth))/.42
    renderer.render(world,cam)
  },
  dispose(){pole.dispose();box.dispose();mats.forEach(m=>m.dispose());renderer.dispose()}
 }
}
export function Proof({name,action,children}:{name:string;action:Words;children:ReactNode}){
 const {t,choice,setChoice,drawer}=useInk()
 const track=useRef<HTMLDivElement>(null)
 const bar=useRef<HTMLCanvasElement>(null)
 const slider=useRef<HTMLInputElement>(null)
 const [still,backup]=useState(!window.WebGL2RenderingContext)
 const roll=useRef<ReturnType<typeof roller>|null>(null)
 const progress=useRef(safe(choice(name,14),0,100)/100)
 const [ready,set]=useState(progress.current>.89)
 const req=useRef(0)
 const pointer=useRef<{id:number;y:number;moved:boolean}|null>(null)
 function update(f:number){
   const p=safe(f);progress.current=p
   track.current?.style.setProperty('--rolled',(p*100)+'%')
   if(slider.current)slider.current.value=String(Math.round(p*100))
   roll.current?.draw(p)
   set(p>.89)
 }
 function stop(){cancelAnimationFrame(req.current)}
 function travel(end:number){
   stop()
   const from=progress.current,start=performance.now()
   const turn=(time:number)=>{
    const r=matchMedia('(prefers-reduced-motion:reduce)').matches?1:safe((time-start)/Math.max(180,Math.abs(end-from)*1270))
    update(from+(end-from)*(r*r*(3-2*r)))
    if(r<1)req.current=requestAnimationFrame(turn)
    else setChoice(name,Math.round(end*100))
   }
   req.current=requestAnimationFrame(turn)
 }
 useLayoutEffect(()=>{
   const canvas=bar.current
   const lost=()=>{roll.current?.dispose();roll.current=null;backup(true)}
   canvas?.addEventListener('webglcontextlost',lost)
   if(!still)try{roll.current=roller(canvas!)}catch{backup(true)}
   const resize=()=>{roll.current?.size();update(progress.current)}
   const ro=new ResizeObserver(resize);ro.observe(track.current!);resize()
   return ()=>{canvas?.removeEventListener('webglcontextlost',lost);stop();ro.disconnect();roll.current?.dispose();roll.current=null}
 },[])
 useLayoutEffect(()=>{if(drawer){stop();setChoice(name,Math.round(100*progress.current))}},[drawer])
 return <div className="hand-print">
  <div className="proof-block" ref={track}
   onPointerDown={e=>{if(e.button||!e.isPrimary)return;stop();pointer.current={id:e.pointerId,y:e.clientY,moved:false};e.currentTarget.setPointerCapture(e.pointerId)}}
   onPointerMove={e=>{
    const d=pointer.current
    if(!d||d.id!==e.pointerId)return
    if(Math.abs(e.clientY-d.y)>5)d.moved=true
    if(d.moved)update((e.clientY-e.currentTarget.getBoundingClientRect().top)/e.currentTarget.clientHeight)
   }}
   onPointerUp={e=>{
    const d=pointer.current
    if(!d||d.id!==e.pointerId)return
    pointer.current=null
    if(!d.moved)travel(ready?0:1)
    else if(progress.current>.84)travel(1)
    else setChoice(name,Math.round(100*progress.current))
   }}
   onPointerCancel={()=>{pointer.current=null}}>
   <div className="proof-copy" aria-hidden={!ready}>{children}</div>
   {still?<div className="roll-still"/>:<canvas aria-hidden="true" ref={bar}/>}
  </div>
  <div className="proof-controls">
   <button onClick={()=>travel(ready?0:1)}><MoveVertical/>{t(ready?'复位|Reset|戻す':action)}</button>
   <input ref={slider} type="range" min="0" max="100" onChange={e=>{stop();update(+e.target.value/100);setChoice(name,+e.target.value)}} defaultValue={14} aria-label={t(action)}/>
  </div>
 </div>
}
