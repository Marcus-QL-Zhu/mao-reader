import * as T from 'three'
import {actors} from './actors'
import {houses,porch,posts,terrain,type Pair} from './hamlet'
import {stops,type State,type Stop} from './life'
import {sound} from './sound'

const clamp=(v:number,a:number,b:number)=>Math.min(b,Math.max(a,v))
const range=(a:Pair,b:Pair)=>Math.hypot(a[0]-b[0],a[1]-b[1])
export function openGround(x:number,z:number):boolean{
 if(x< -17.06||x>15.15||z< -5.64||z>13||(z>12.42&&(x<3.87||x>6.19)))return false
 if(x< -15.75&&Math.abs(z-5)>.49)return false
 if(houses.some(h=>Math.abs(x-h.x)<h.width*.5+.46&&Math.abs(z-h.z)<h.depth*.5+.94))return false
 if(z>7&&z<9.45&&Math.abs(Math.abs(x)-9.25)<3.44)return false
 if(z< -1&&z> -3.32&&Math.abs(Math.abs(x)-9.25)<3.35)return false
 if(z>3.45&&z<5.92&&x< -1.08&&x> -2.97)return false
 return true
}
// On foot, don't pass through the walls. Grid costs in metres, diagonals check both edges.
export function walkPath(from:Pair,to:Pair):Pair[]{
 const pack=(x:number,z:number)=>(x+40)*100+z+24
 const unpack=(v:number):Pair=>[Math.floor(v/100)-40,v%100-24]
 const nearest=([x,z]:Pair)=>{
   for(let k=0;k<=7;k++)for(let i=-k;i<=k;i++)for(let j=-k;j<=k;j++){
    const u=Math.round(x*2)+i,v=Math.round(z*2)+j
    if(openGround(u/2,v/2))return pack(u,v)
   }
   return -1
 }
 const a=nearest(from),b=nearest(to)
 if(b<0||a<0)return []
 const delta=[[-1,0],[1,0],[0,1],[0,-1],[-1,1],[1,1],[1,-1],[-1,-1]]
 const distances=new Map<number,number>([[a,0]])
 const previous=new Map<number,number>()
 const list=[{at:a,cost:0}]
 const goal=unpack(b)
 while(list.length){
  let idx=0;for(let i=1;i<list.length;i++)if(list[i].cost<list[idx].cost)idx=i
  const {at}=list.splice(idx,1)[0],pos=unpack(at)
  if(at===b)break
  for(const [dx,dz] of delta){
   const x=pos[0]+dx,z=pos[1]+dz,p=pack(x,z)
   if(!openGround(x/2,z/2)||dx*dz!==0&&(!openGround(pos[0]/2,z/2)||!openGround(x/2,pos[1]/2)))continue
   const l=distances.get(at)!+Math.hypot(dx,dz)
   if(l>=(distances.get(p)??Infinity))continue
   distances.set(p,l);previous.set(p,at);list.push({at:p,cost:l+range([x,z],goal)})
  }
 }
 if(!distances.has(b))return []
 const path:Pair[]=[]
 for(let p=b;p!==a;p=previous.get(p)!){
  const [x,z]=unpack(p)
  path.unshift([x*.5,z*.5])
 }
 if(openGround(...to))path.push(to)
 return path
}
export type PlaceLabels=Partial<Record<Stop,HTMLButtonElement|null>>
export type WalkOptions={labels:PlaceLabels;arrive:(s:Stop)=>void;closeBy:(s:Stop|undefined)=>void;failed:()=>void;start?:Stop;view:(v:number)=>void;way:(s?:Stop)=>void}
export function createWalk(canvas:HTMLCanvasElement,state:State,opts:WalkOptions){
 const slow=window.matchMedia('(prefers-reduced-motion: reduce)').matches
 const renderer=new T.WebGLRenderer({antialias:true,canvas,alpha:false,powerPreference:'high-performance'})
 const scene=new T.Scene()
 const fog=new T.FogExp2('#ecce9a',.009)
 scene.fog=fog;scene.background=fog.color
 const hemi=new T.HemisphereLight('#fff1d1','#a98768',1.62)
 const sun=new T.DirectionalLight('#ffe2ad',2.38)
 scene.add(sun,hemi,sun.target)
 sun.position.set(-23,21,16)
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap
 renderer.shadowMap.autoUpdate=false
 sun.castShadow=true;sun.shadow.mapSize.set(1536,1536)
 Object.assign(sun.shadow.camera,{left:-25,right:25,top:24,bottom:-24,near:.25,far:91})
 sun.shadow.bias=-.00037;sun.shadow.normalBias=.028
 const lens=new T.OrthographicCamera(-21,21,16,-16,.15,166)
 const eyes=new T.PerspectiveCamera(58,1,.054,132)
 let w=0,h=0,span=1,mode=0,theta=-.155,tilt=.018
 let target:Stop|undefined,lastClose:Stop|undefined
 let cursor:Pair[]=[],keys=new Set<string>(),joy:Pair=[0,0],mounted=true,paused=false,dirty=true,routeSoundAt=0
 let now=state,time=.1,request=0,last=-1,frames=0,zoom=1
 const {wind}=terrain(scene),{player,animate}=actors(scene)
 const pos=():Pair=>[player.position.x,player.position.z]
 const teleport=(p:Pair)=>player.position.set(p[0],.1,p[1])
 if(opts.start)teleport(porch[opts.start])
 player.rotation.y=opts.start=== 'pier'?0:Math.PI
 let camera:T.Camera=lens
 const bounds=canvas.parentElement!
 function resize(){
  const rect=bounds.getBoundingClientRect()
  w=Math.round(rect.width);h=Math.round(rect.height);if(!w||!h)return
  const ratio=Math.min(1.6,window.devicePixelRatio||1,Math.sqrt(1450000/w/h))
  renderer.setPixelRatio(ratio);renderer.setSize(w,h,false)
  span=Math.max(29.3,40.9*h/w)
  eyes.aspect=w/h;eyes.updateProjectionMatrix()
  reframe();dirty=true
 }
 function reframe(){
  const sy=span/zoom/2,sx=sy*w/h
  Object.assign(lens,{top:sy,bottom:-sy,left:-sx,right:sx});lens.updateProjectionMatrix()
 }
 const ro=new ResizeObserver(resize);ro.observe(bounds)
 const idling=()=>{cursor=[];target=undefined;opts.way(undefined)}
 const setMode=(n:number)=>{
  if(n===mode)return
  mode=n;camera=mode?eyes:lens
  if(n!==0){theta= -Math.PI+player.rotation.y;tilt=0}
  if(n===1){theta=0;tilt=.1}
  if(n===2){theta=Math.PI-player.rotation.y;tilt=-.115}
  opts.view(n);dirty=true
 }
 const pivot=(p:Stop)=>{
  if(mode){theta=p==='pier'?Math.PI:p==='field'?-Math.PI*.5:0;tilt=mode===1?.095:-.112;player.rotation.y=Math.PI-theta}
 }
 const next=(p:Stop,instant=false)=>{
  if(!mounted)return
  if(mode)pivot(p)
  if(slow||instant||range(porch[p],pos())<1){
   teleport(porch[p]);idling();dirty=true;opts.arrive(p);return
  }
  if(target===p){teleport(porch[p]);idling();dirty=true;opts.arrive(p);return}
  target=p;cursor=walkPath(pos(),porch[p]);opts.way(p)
  if(cursor.length===0){teleport(porch[p]);idling();dirty=true;opts.arrive(p)}
 }
 const step=(dx:number,dz:number)=>{
  const [x,z]=pos()
  if(openGround(x+dx,z))player.position.x=x+dx
  if(openGround(player.position.x,z+dz))player.position.z=z+dz
 }
 const face=(a:number,dt:number)=>{player.rotation.y+=Math.atan2(Math.sin(a-player.rotation.y),Math.cos(a-player.rotation.y))*Math.min(1,dt*16)}
 function update(dt:number){
  let moving=false
  const value=(k:string)=>Number(keys.has(k))
  let u=value('KeyD')-value('KeyA')+value('ArrowRight')-value('ArrowLeft')+joy[0]
  let v=value('KeyS')-value('KeyW')+value('ArrowDown')-value('ArrowUp')+joy[1]
  if(mode)theta+=(value('KeyE')-value('KeyQ'))*dt*1.82
  if(u||v){
   const a=mode?theta:-.146
   const x=Math.cos(a)*u-Math.sin(a)*v,z=Math.sin(a)*u+Math.cos(a)*v
   const speed=(keys.has('ShiftLeft')?6:3.84)*dt/Math.max(1,Math.hypot(x,z))
   step(x*speed,z*speed);face(Math.atan2(x,z),dt);moving=true
  }else if(cursor.length){
   let distance=dt*(mode?5.2:8.6)
   while(distance>0&&cursor.length){
    const to=cursor[0],p=pos(),l=range(to,p),a=Math.atan2(to[0]-p[0],to[1]-p[1])
    if(l>.001)face(a,dt)
    if(l<=distance){teleport(to);cursor.shift();distance-=l}
    else{teleport([p[0]+(to[0]-p[0])*distance/l,p[1]+(to[1]-p[1])*distance/l]);distance=0}
    if(mode===2&&l>.001)theta=Math.PI-player.rotation.y
   }
   moving=true
   if(!cursor.length&&target){const at=target;idling();pivot(at);opts.arrive(at)}
  }
  const p=pos()
  const nearby=stops.find(id=>range(porch[id],p)<2.08)
  if(nearby!==lastClose){lastClose=nearby;opts.closeBy(nearby)}
  if(moving&&time-routeSoundAt>.315){routeSoundAt=time;sound.cue('step',clamp(p[0]/18,-1,1))}
  return moving
 }
 function project(){
  const p=player.position
  if(mode===0){
   const amount=clamp((zoom-1)*.84,0,1)
   const aim=new T.Vector3(-.84+amount*(p.x+.84),.85,1.55+amount*(p.z-1.55))
   lens.position.copy(aim).add(new T.Vector3(5.4,41.8,36.3))
   lens.lookAt(aim);fog.density=.00674
  }else{
    const forward=new T.Vector3(Math.sin(theta),0,-Math.cos(theta))
    const centre=new T.Vector3(p.x,mode===1?1.24:1.64,p.z)
    if(mode===1){
     let dist=5.8
     for(let d=.52;d<=5.8;d+=.12){
      const eye=centre.clone().addScaledVector(forward,-d)
      if(houses.some(b=>Math.abs(eye.x-b.x)<b.width*.5+.79&&Math.abs(eye.z-b.z)<b.depth*.5+.85)){dist=Math.max(.17,d-.39);break}
     }
     eyes.position.copy(centre).addScaledVector(forward,-dist)
     eyes.position.y+=.88+dist*clamp(.45+tilt,.14,.98)
     eyes.lookAt(centre.addScaledVector(forward,1.82))
    }else{
     eyes.position.copy(centre)
     centre.addScaledVector(forward,3);centre.y-=3*tilt;eyes.lookAt(centre)
    }
    fog.density=.018
  }
  player.visible=mode!==2
  camera.updateMatrixWorld()
  const label=new T.Vector3(),offsets:Pair[]=[]
  for(const id of [...stops].sort((a,b)=>range(pos(),porch[a])-range(pos(),porch[b]))){
   const node=opts.labels[id]
   if(!node)continue
   label.set(...posts[id]).project(camera)
   const x=(.5+.5*label.x)*w,y=(.5-.5*label.y)*h
   const visible=label.z<1&&label.z> -1&&x>3&&x<w-3&&y>=5&&y<h-8&&(!mode||range(pos(),porch[id])<18.6&&!offsets.some(([u,v])=>Math.abs(u-x)<104&&Math.abs(v-y)<45))
   node.hidden=!visible
   if(visible){
    const edge=Math.min(75,node.offsetWidth/2+6)
    node.style.left=clamp(x,edge,w-edge)+'px';node.style.top=clamp(y,29,h-18)+'px';offsets.push([x,y])
   }
  }
 }
 let down:{x:number;y:number;a:number;t:number;at:number}|null=null
 const drag=(e:PointerEvent)=>{
  if(!down||!mode)return
  theta=down.a-(e.clientX-down.x)*.006
  tilt=clamp(down.t-(e.clientY-down.y)*.004,-.42,.78)
  dirty=true
 }
 const press=(e:PointerEvent)=>{
  if(paused)return
  canvas.focus({preventScroll:true});canvas.setPointerCapture(e.pointerId)
  down={x:e.clientX,y:e.clientY,a:theta,t:tilt,at:Date.now()}
 }
 const lift=(e:PointerEvent)=>{
  if(!down)return
  const r=canvas.getBoundingClientRect(),move=Math.hypot(e.clientX-down.x,e.clientY-down.y)
  down=null
  if(paused||move>7)return
  const caster=new T.Raycaster()
  caster.setFromCamera(new T.Vector2(2*(e.clientX-r.left)/w-1,1-2*(e.clientY-r.top)/h),camera)
  let near=Infinity,dest:Stop|undefined
  for(const b of houses){
   const hit=caster.ray.intersectBox(new T.Box3(new T.Vector3(b.x-b.width/2,.12,b.z-b.depth/2),new T.Vector3(b.x+b.width/2,4.43,b.z+b.depth/2)),new T.Vector3())
   if(hit&&hit.distanceTo(caster.ray.origin)<near){
    near=hit.distanceTo(caster.ray.origin);dest=b.id
   }
  }
  if(dest)return next(dest)
  const hit=caster.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),-.079),new T.Vector3())
  if(!hit)return
  if(hit.z>12.2&&hit.x>1&&hit.x<10)return next('pier')
  if(hit.x< -15.5)return next('field')
  idling()
  const end:Pair=[clamp(hit.x,-15,14),clamp(hit.z,-5.5,12.2)]
  if(slow&&openGround(...end)){teleport(end);dirty=true}
  else cursor=walkPath(pos(),end)
 }
 const scroll=(ev:WheelEvent)=>{
  if(paused||mode!==0)return
  ev.preventDefault()
  setZoom(zoom+Math.sign(-ev.deltaY)*.18)
 }
 function setZoom(to:number){zoom=clamp(to,1,2.6);reframe();dirty=true}
 const keyDown=(e:KeyboardEvent)=>{
  if(paused||e.altKey||e.ctrlKey||e.metaKey||e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement||document.querySelector('dialog[open]'))return
  if(/^(Arrow(Up|Down|Right|Left)|Key[WASDQE]|ShiftLeft)$/.test(e.code)){keys.add(e.code);e.preventDefault();if(target||cursor.length)idling()}
  if(e.repeat)return
  if(e.code==='KeyF'&&lastClose){opts.arrive(lastClose);e.preventDefault()}
  if(e.code==='KeyV'){setMode((mode+1)%3);e.preventDefault()}
 }
 const keyUp=(e:KeyboardEvent)=>{keys.delete(e.code)}
 const cancel=()=>{keys.clear();joy=[0,0];down=null}
 const onLoss=(e:Event)=>{e.preventDefault();opts.failed()}
 canvas.addEventListener('pointerdown',press);canvas.addEventListener('pointermove',drag);canvas.addEventListener('pointerup',lift)
 canvas.addEventListener('pointercancel',cancel);canvas.addEventListener('wheel',scroll,{passive:false});canvas.addEventListener('webglcontextlost',onLoss)
 window.addEventListener('keydown',keyDown);window.addEventListener('keyup',keyUp);window.addEventListener('blur',cancel)
 function light(){
   const h=now.clock,factor=[.14,0,0,0,0,.11,.79][h]
   hemi.intensity=[1.78,1.94,1.99,2,1.9,1.72,.94][h]
   hemi.color.set('#f9f5de').lerp(new T.Color('#8298d8'),factor)
   sun.position.set([-25,-22,-10,2,16,26,32][h],[20,22,30,36,28,20,10][h],15)
   sun.intensity=[2.35,2.43,2.36,2.45,2.54,2.35,.65][h]
   sun.color.set(['#ffdbac','#ffe1a5','#fff0d3','#fff8e3','#ffe3b5','#ffc575','#ff9365'][h])
   fog.color.set(['#e9c9a0','#eee0c5','#c9d9d2','#adcdd6','#d7d8ba','#f4c18a','#586485'][h])
   return factor
 }
 function frame(stamp:number){
  if(!mounted)return
  request=requestAnimationFrame(frame)
  const active=down||cursor.length||keys.size||joy[0]||joy[1]
  if(document.hidden||!w||!h||!dirty&&((paused||slow)&&!active||stamp-last<(active?25:52)))return
  const dt=last<0?.016:Math.min(.094,(stamp-last)/1000)
  last=stamp
  if(!paused)time+=dt
  const moving=paused?false:update(dt)
  project()
  const dark=light()
  animate(time,now,moving,dt,slow)
  wind(time,dark)
  if(dirty||frames%6===0)renderer.shadowMap.needsUpdate=true
  renderer.render(scene,camera)
  dirty=false;frames++
  if(frames===1)canvas.dataset.rendered='yes'
 }
 resize()
 request=requestAnimationFrame(frame)
 return {
  goto:next,zoom:(n:number)=>setZoom(n===0?1:zoom+n),view:setMode,turn:(a:number)=>{theta+=a;dirty=true},
  steer:(x:number,z:number)=>{if(cursor.length)idling();joy=[x,z];dirty=true},
  jump:(id:Stop)=>{idling();teleport(porch[id]);dirty=true},
  refresh:(s:State,freeze:boolean)=>{now=s;paused=freeze;if(freeze)cancel();dirty=true},
  close:()=>{
   mounted=false;cancelAnimationFrame(request);ro.disconnect()
   canvas.removeEventListener('pointerdown',press);canvas.removeEventListener('pointermove',drag);canvas.removeEventListener('pointerup',lift)
   canvas.removeEventListener('pointercancel',cancel);canvas.removeEventListener('wheel',scroll);canvas.removeEventListener('webglcontextlost',onLoss)
   window.removeEventListener('keydown',keyDown);window.removeEventListener('keyup',keyUp);window.removeEventListener('blur',cancel)
   const geos=new Set<T.BufferGeometry>(),materials=new Set<T.Material>()
   scene.traverse(obj=>{if(obj instanceof T.Mesh){
    if(obj instanceof T.InstancedMesh)obj.dispose()
    geos.add(obj.geometry)
    const ms=Array.isArray(obj.material)?obj.material:[obj.material];ms.forEach(m=>materials.add(m))
   }})
   geos.forEach(g=>g.dispose());materials.forEach(m=>{const map=(m as T.MeshBasicMaterial).map;map?.dispose();m.dispose()})
   sun.shadow.dispose();renderer.dispose();renderer.forceContextLoss()
  }
 }
}
