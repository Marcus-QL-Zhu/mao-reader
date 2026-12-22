import {useRef,useLayoutEffect,useState} from 'react'
import {BoxGeometry,Color,DirectionalLight,HemisphereLight,Mesh,MeshStandardMaterial,PerspectiveCamera,Scene,WebGLRenderer,Group} from 'three'
import {ArrowUp,ChevronRight} from 'lucide-react'
import {plate,useInk} from './model'
import {safe} from './catalog'
import {audio} from './sound'

function buildDoor(canvas:HTMLCanvasElement){
 const renderer=new WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'})
 renderer.setClearColor(0,0)
 renderer.setPixelRatio(Math.min(1.65,devicePixelRatio))
 const scene=new Scene(),cam=new PerspectiveCamera(55,1,.025,18)
 const key=new DirectionalLight(0xffedda,2.05)
 key.position.set(4,6,1)
 scene.add(new HemisphereLight(0xfcf1df,0xa6988d,1.4),key)
 const unit=new BoxGeometry(1,1,1)
 const surfaces=[0x1b1814,0x46352a,0x261e18,0x825b37,0x171619,0x312318,0x72614c,0x5f2518,0x453e34,0x5b4635].map(color=>new MeshStandardMaterial({color,roughness:.95}))
 const frame=new Group()
 scene.add(frame)
 function timber(x:number,y:number,z:number,w:number,h:number,d:number,tone=0){
  const mesh=new Mesh(unit,surfaces[tone])
  mesh.position.set(x,y,z)
  mesh.scale.set(w,h,d)
  frame.add(mesh)
  return mesh
 }
 // A standing observer takes a step, with an unobstructed sightline above the sill.
 const top=2.27
 for(const sign of [-1,1]){
   timber(sign*2.7,1.15,0,3.62,3,.145,0)
   for(let x=0;x<27;x++){
    timber(sign*(1.19+x*.122),1.12,.125,.117,2.42,.07,x%3===0?2:0)
    if(x%2===0)timber(sign*(1.202+x*.122),1.1,.161,.006,2.04,.003,1)
   }
   for(const y of [.26,.61,1.93,2.12]){
    timber(sign*2.5,y,.2,2.96,.075,.13,2)
    timber(sign*2.5,y+.023,.268,2.96,.009,.01,1)
   }
   for(let n=0;n<12;n++){
     const x=sign*(1.25+n*.29)
     timber(x,1.26,.185,.056,1.32,.055,5)
     for(const y of [1,1.52])timber(x,y,.218,.244,.244,.032,2).rotation.z=.7854
   }
   timber(sign*.99,1.29,.06,.31,2.65,.38,2)
   timber(sign*.912,1.24,.26,.135,2.4,.075,5)
   timber(sign*.832,1.22,.261,.015,2.41,.071,3)
   timber(sign*.989,1.23,.29,.017,2.41,.012,7)
   for(let k=0;k<17;k++)timber(sign*(.96+.14*Math.sin(18*k)),.33+(k%9)*.22,.3,.003+k%3*.0008,.17+(k%5)*.12,.005,k%3?0:1)
   timber(sign*1.0,.114,.09,.4,.255,.51,8)
   timber(sign*1,.244,.09,.367,.047,.48,6)
 }
 timber(0,2.89,0,9,1.22,.52,0)
 timber(0,top+.15,.24,9,.3,.25,2)
 timber(0,top,.19,8,.07,.27,5)
 timber(0,top+.024,.37,8,.02,.022,3)
 timber(0,top+.222,.37,8,.014,.021,1)
 timber(0,.115,.035,1.68,.23,.32,2)
 timber(0,.219,.057,1.69,.042,.31,1)
 timber(0,.223,.218,1.68,.013,.018,3)
 timber(0,-.08,.46,7,.16,1.9,8)
 for(let i=0;i<9;i++){
    timber(0,.001,.19+i*.146,7,.003,.005,0)
    for(let j=-6;j<=6;j++)timber(.515*j+.26*(i%2),.001,.26+i*.146,.005,.003,.145,0)
 }
 return {
  resize(w:number,h:number){
    const aspect=w/h
    renderer.setSize(w,h,false);cam.aspect=aspect
    frame.scale.x=aspect*1.31;cam.updateProjectionMatrix()
  },
  draw(p:number){
    const v=safe(p/.91)
    cam.position.set(-.033*Math.sin(v*6.28),1.225+.055*Math.sin(v*8)+.09*v,2.86-3.13*v)
    cam.rotation.x=-.029-.035*Math.sin(v*3.14)
    renderer.render(scene,cam)
  },
  dispose(){unit.dispose();surfaces.forEach(s=>s.dispose());renderer.dispose()}
 }
}
export function Gate(){
 const {t,choice,setChoice,seek,drawer}=useInk()
 const v=choice('gate')/100
 const canvas=useRef<HTMLCanvasElement>(null)
 const stage=useRef<HTMLDivElement>(null)
 const door=useRef<ReturnType<typeof buildDoor>|undefined>(undefined)
 const [fallback,show]=useState(false)
 const angle=useRef(v),request=useRef(0)
 const hand=useRef<{y:number;x:number;id:number;at:number;slide:boolean}|null>(null)
 const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
 const update=(f:number)=>{
   const p=safe(f)
   angle.current=p
   audio.threshold(p)
   if(!reduced)door.current?.draw(p)
   stage.current?.style.setProperty('--entry',String(p))
   stage.current?.setAttribute('data-in',String(p>.875))

 }
 function pause(){cancelAnimationFrame(request.current)}
 function stepIn(){
   pause()
   if(reduced){update(1);setChoice('gate',0);seek(1);return}
   const from=angle.current
   const start=performance.now()
   const walk=(time:number)=>{
     const x=safe((time-start)/Math.max(240,1650*(1-from)))
     update(from+(1-from)*(x*x*(3-2*x)))
     if(x>=1){setChoice('gate',0);seek(1)}
     else request.current=requestAnimationFrame(walk)
   }
   request.current=requestAnimationFrame(walk)
 }
 useLayoutEffect(()=>{
   const surface=canvas.current!,room=stage.current!
   if(!window.WebGL2RenderingContext||reduced)show(true)
   else try{door.current=buildDoor(surface)}catch{show(true)}
   const lost=()=>{door.current=undefined;show(true)}
   surface.addEventListener('webglcontextlost',lost)
   const draw=()=>{if(!room.offsetWidth)return;door.current?.resize(room.offsetWidth,room.offsetHeight);update(angle.current)}
   const ro=new ResizeObserver(draw);ro.observe(room);draw()
   return ()=>{pause();ro.disconnect();surface.removeEventListener('webglcontextlost',lost);door.current?.dispose()}
 },[])
 useLayoutEffect(()=>{if(drawer){pause();setChoice('gate',Math.round(100*angle.current))}},[drawer])
 return <div className="gate" ref={stage} onPointerDown={e=>{
   if((e.target as Element).closest('button,input')||e.button!==0||!e.isPrimary)return
   pause()
   hand.current={id:e.pointerId,y:e.clientY,x:e.clientX,at:angle.current,slide:false}
   e.currentTarget.setPointerCapture(e.pointerId)
 }} onPointerMove={e=>{
   const h=hand.current
   if(!h||e.pointerId!==h.id)return
   const dy=h.y-e.clientY,dx=e.clientX-h.x
   if(Math.abs(dy)>5)h.slide=true
   if(h.slide)update(h.at+dy/Math.min(330,e.currentTarget.clientHeight*.62))
 }} onPointerUp={e=>{
  const h=hand.current
  if(h?.id!==e.pointerId)return
  hand.current=null
  if(!h.slide||angle.current>.48)stepIn()
  else setChoice('gate',Math.round(angle.current*100))
 }} onPointerCancel={()=>{hand.current=null}}>
   <img className="gate-seated" alt="" src={plate('hall')}/>
   <canvas ref={canvas} hidden={fallback}/>
   {fallback&&<div className="gate-posts"/>}
   <div className="gate-control">
    <button onClick={stepIn}><ArrowUp/>{t('跟她们跨过门槛|Step inside with them|連れ立って入る')}</button>
   </div>
  </div>
}
