import {useState,useEffect,useRef,useId,useMemo,type CSSProperties,type PointerEvent as PE} from 'react'
import {Crosshair,Minus,Plus,Route,Layers} from 'lucide-react'
import {useBook,IconBtn} from './common'
import {L} from './edition'
import {coords,color,ink,pin,familyOf,towns,shape,type XY,type Era,type Power} from './epochs'
import physical from './physical.json'
const bound=(v:number,min:number,max:number)=>Math.min(max,Math.max(min,v))
type Size={w:number;h:number}
type View={x:number;y:number;z:number}
const normal={x:0,y:0,z:1}
const measure=(s:string,sz:number)=>Math.ceil([...s].reduce((n,c)=>n+(/[\u3000-\uffff]/.test(c)?1:.59)*sz,0))
const textStyle:CSSProperties={pointerEvents:'none',paintOrder:'stroke',strokeWidth:3.1,strokeLinejoin:'round',stroke:'#fcf4dc'}
export function Chart({era,chosen,onChange,plain=false,mini=false,routes=true,visible=true,clip}:{clip?:[number,number];era:Era;chosen:string;onChange?:(p:Power)=>void;plain?:boolean;mini?:boolean;routes?:boolean;visible?:boolean}){
 const {t,user}=useBook()
 const frame=useRef<HTMLDivElement>(null)
 const [size,setSize]=useState<Size>({w:800,h:530})
 const [v,view]=useState(normal),[hover,over]=useState('')
 const [lines,lineSwitch]=useState(routes),[fills,fillSwitch]=useState(visible)
 const slug='p'+useId().replace(/[^0-9A-Za-z]/g,'')
 const drag=useRef<{x:number;y:number;v:View;slid:boolean}|null>(null)
 useEffect(()=>{
  const el=frame.current!
  function resize(){setSize({w:el.clientWidth||760,h:el.clientHeight||440})}
  const observer=new ResizeObserver(resize);observer.observe(el);resize()
  return ()=>observer.disconnect()
 },[])
 useEffect(()=>{view(normal);over('');lineSwitch(routes);fillSwitch(visible)},[era.id,routes,visible])
 const {w,h}=size,small=w<550,compact=w<415
 const [west,south,east,north]=era.area
 const local=era.id==='village',land=slug+'-land'
 const [cx,cy]=coords((west+east)/2,(north+south)/2)
 const spanx=(east-west)*32,spany=(north-south)*39
 
 const approx=Math.min((w-(compact?27:54))/spanx,(h-(small?54:36))/spany)
 const k=approx*v.z
 const ox=w/2+v.x-cx*k,oy=h/2+v.y-cy*k
 const pixel=([x,y]:XY):XY=>{const [a,b]=coords(x,y);return [ox+a*k,oy+b*k]}
 const active=hover||chosen,selected=era.groups.find(g=>g.id===active)||era.groups[0]
 const stroke=(g:Power)=>color[g.tone]
 const step=(z:number)=>{
  const n=bound(v.z*z,1,4.6)
  view(n<=1.01?normal:{x:v.x*n/v.z,y:v.y*n/v.z,z:n})
 }
 const start=(e:PE<SVGSVGElement>)=>{
  drag.current={x:e.clientX,y:e.clientY,v,slid:false}
 }
 const move=(e:PE<SVGSVGElement>)=>{
  const d=drag.current
  if(!d||!e.buttons||v.z<=1)return
  const x=e.clientX-d.x,y=e.clientY-d.y
  if(!d.slid&&Math.abs(x)+Math.abs(y)>6){d.slid=true;e.currentTarget.setPointerCapture(e.pointerId)}
  if(d.slid)view({x:bound(d.v.x+x,-spanx*k*.48,spanx*k*.48),y:bound(d.v.y+y,-spany*k*.48,spany*k*.48),z:v.z})
 }
 const tap=(g:Power)=>{if(!drag.current?.slid)onChange?.(g)}
 const areaLayers=useMemo(()=>era.groups.flatMap(g=>(g.fields||[]).map(f=>({g,d:shape(f)}))).sort((a,b)=>Number(a.g.id==='tang')-Number(b.g.id==='tang')||Number(a.g.id==='red')-Number(b.g.id==='red')),[era])
 const cityList=era.groups.flatMap(g=>g.places.map((key,i)=>({g,key,i})))
 const latitude=(south+north)/2
 const length=local?(v.z>1.55?10:20):((east-west)>19?500:200)/(v.z>2?2:1)
 const lengthPx=length/(111.32*Math.cos(latitude*Math.PI/180))*32*k
 const taken:number[][]=[]
 const compactSize=compact?11:small?12:13
 const font=mini?11:compact?11.5:small?12.5:w>900?15:14
 const en=user.lang==='en'
 type Label={g:Power;x:number;y:number;w:number;h:number;fx:number;fy:number;label:string;title:boolean;key:string}
 const labels:Label[]=[]
 const inside=(x:number,y:number,a:number,b:number)=>x>=7&&x+a<w-6&&y>=5&&y+b<h-6&&!taken.some(([l,u,r,d])=>x<r&&x+a>l&&y<d&&y+b>u)
 const add=(g:Power,title:boolean,place:string)=>{
  const pt=towns[place]
  const at=title&&g.labelAt?g.labelAt:pt.at
  const [fx,fy]=pixel(at)
  if(fx< -5||fy< -6||fx>w+5||fy>h+6)return
  const label=title?t(g.name):t(pt.name)
  if(!title&&(t(g.name)===label||t(g.name).startsWith(label)&&label.length>1))return
  const width=measure(label,title?font:compactSize)+(title?14:6),height=title?font+10:compactSize+5
  let offsets:XY[]=title&&g.labelAt?[[0,0],[0,-15],[0,16],[8,0]]:[[0,-19],[0,20],[width/2+8,0],[-width/2-8,0]]
  if(!title)offsets=[[width/2+6,1],[-width/2-6,1],[0,16],[0,-16],[width*.4,-13],[-width*.4,13]]
  if(title)for(const dist of [24,36,49,65,81,104])for(const ang of [0,Math.PI,Math.PI*.5,-Math.PI*.5,.75*Math.PI,1.75*Math.PI])offsets.push([Math.cos(ang)*dist,Math.sin(ang)*dist])
  for(const [dx,dy] of offsets){
   if(!title&&Math.hypot(dx,dy)>width+12)continue
   const x=bound(fx+dx,9+width*.5,w-9-width*.5),y=bound(fy+dy,7+height*.5,h-7-height*.5)
   const a=x-width/2,b=y-height/2
   if(!inside(a,b,width,height))continue
   taken.push([a-2,b-1,a+width+2,b+height+1])
   labels.push({g,w:width,h:height,x,y,fx,fy,label,title,key:(title?'name':'town')+g.id+place})
   return
  }
 }
 if(!plain)taken.push([w-49,h-134,w,h],[w-146,0,w,48])
 if(plain&&!mini)taken.push([30,0,155,48],[w-137,0,w,48])
 if(!mini)taken.push([0,0,37,52],[0,h-38,Math.max(76,24+lengthPx),h])
 for(const g of era.groups)for(const id of g.places){const [x,y]=pixel(towns[id].at);taken.push([x-4,y-4,x+4,y+4])}
 const priorities=era.id==='apr38'||era.id==='may38'?['xuzhou','taierzhuang']:era.id==='jan27'||era.id==='jun26'?['changsha','hengyang','wuchang','wuhan','nanchang']:[]
 if(!mini)for(const {g,key} of cityList)if(priorities.includes(key))add(g,false,key)
 const ordered=[...era.groups].sort((a,b)=>Number(b.id===chosen)-Number(a.id===chosen))
 for(const g of ordered)add(g,true,g.places[0])
 if(!mini||!small)for(const {g,key} of cityList)if(mini||!priorities.includes(key))add(g,false,key)
 // The two editions may have different wording at the same place. Never splice
 // bits of two labels into a false name at the comparison curtain.
 const legible=clip?labels.filter(({x,w:b})=>x-b/2>clip[0]*w/100+3&&x+b/2<clip[1]*w/100-3):labels
 const latStep=local?.25:4,lonStep=local?.3:5
 const grid=Array.from({length:18},(_,i)=>[(Math.floor(west/lonStep)-4+i)*lonStep,(Math.floor(south/latStep)-4+i)*latStep] as XY)
 const water=era.id==='village'?undefined:era.id==='print'||era.id==='mill'?[130,29.45] as XY:[123,34.7] as XY
 const [wx,wy]=water?pixel(water):[-1,-1]



 const changes={onPointerEnter:(p:Power)=>over(p.id),onPointerLeave:()=>over('')}
 const fLen=(a:number,b:number)=>Math.sqrt(a*a+b*b)
 return <div ref={frame} className={'print-map'+(plain?' simple':'')+(mini?' mini':'')} data-epoch={era.id}>
  <svg className="cartography" width={w} height={h} viewBox={'0 0 '+w+' '+h} role="img" aria-label={era.when+' · '+t(era.title)}
   style={{cursor:v.z>1?'grab':'auto',touchAction:v.z>1?'none':'pan-y'}} onPointerDown={start} onPointerMove={move} onPointerUp={()=>{if(drag.current&&!drag.current.slid)drag.current=null}} onPointerCancel={()=>{drag.current=null}}>
   <defs>
    <clipPath id={land}><path d={physical.land}/></clipPath>
    <pattern id={slug+'waves'} patternUnits="userSpaceOnUse" width="26" height="11"><path d="M0 5 Q7 2 13 5 T26 5" stroke="#94a99f" strokeWidth=".55" opacity=".57" fill="none"/></pattern>
    {era.groups.map(g=><pattern key={g.id} id={slug+g.id} patternUnits="userSpaceOnUse" width={6/k} height={6/k} patternTransform="rotate(32)">
     <path d={'M0 0 V'+6/k} stroke={stroke(g)} strokeWidth={1.7/k} opacity=".73"/></pattern>)}
   </defs>
   <rect width={w} height={h} fill="#bad2ca"/>
   <rect width={w} height={h} fill={'url(#'+slug+'waves)'}/>
   <g transform={'translate('+ox+' '+oy+') scale('+k+')'}>
    <path d={physical.land} fill="#e9dec3" stroke="#829890" vectorEffect="non-scaling-stroke" strokeWidth="1.5"/>
    <g clipPath={'url(#'+land+')'}>
     {fills&&areaLayers.map(({g,d},i)=><g key={g.id+i} style={{cursor:'pointer'}} onPointerEnter={()=>changes.onPointerEnter(g)} onPointerLeave={changes.onPointerLeave} onClick={()=>tap(g)}>
      <path d={d} fill={stroke(g)} fillOpacity={g.id===active?.64:g.stripe?.25:.42} vectorEffect="non-scaling-stroke" stroke={stroke(g)} strokeWidth={g.id===active?2:1.24} strokeDasharray="5 2" strokeLinejoin="round"/>
      {g.stripe&&<path d={d} fill={'url(#'+slug+g.id+')'} pointerEvents="none"/>}
     </g>)}
     {!local&&<g pointerEvents="none">
      <path d={physical.lakes} fill="#a4c4c1"/>
      <path d={physical.rivers} stroke="#80a7ab" vectorEffect="non-scaling-stroke" strokeWidth=".95" fill="none" opacity=".84"/>
      <path d={physical.yangtze} stroke="#6698a1" vectorEffect="non-scaling-stroke" strokeWidth="1.86" fill="none"/>
     </g>}
    </g>
   </g>
   <g className="chart-lines" pointerEvents="none">
    {grid.map(([x,y])=><g key={x} stroke="#534838" strokeWidth=".6" opacity=".133"><line x1={pixel([x,0])[0]} y1={0} x2={pixel([x,0])[0]} y2={h}/><line y1={pixel([0,y])[1]} x1={0} y2={pixel([0,y])[1]} x2={w}/></g>)}
    {water&&wx<w-35&&wx>52&&wy<h-20&&wy>20&&<text textAnchor="middle" x={wx} y={wy} fill="#416a71" opacity=".7" fontSize="12" letterSpacing={en?1:4}>{t(water[0]===130?L('东 海|East China Sea|東シナ海'):L('黄 海|Yellow Sea|黄海'))}</text>}
    {era.lines.map((l,i)=>{
     const focus=l.owner===active,rail=l.kind==='rail',drift=l.kind==='move',river=l.kind==='river'
     if(!lines&&!river)return null
     const c=river?'#5999ac':rail?'#3c4240':color[era.groups.find(g=>g.id===l.owner)?.tone||'slate']
     const pts=l.points.map(pixel),p='M'+pts.map(([x,y])=>x.toFixed(1)+','+y.toFixed(1)).join('L')
     const a=pts.at(-2)!,b=pts.at(-1)!,angle=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI
     return <g key={i} opacity={river?.77:rail||focus?1:.91}>
      {!river&&<path d={p} fill="none" stroke="#f4e9d2" strokeWidth={rail?4.5:5} strokeLinejoin="round"/>}
      <path d={p} fill="none" stroke={c} strokeWidth={river?i===0?5:2.3:rail?2:focus?3.6:2.4} strokeDasharray={rail?'6 3':drift||river?undefined:'4 5'} strokeLinejoin="round" strokeLinecap={rail?'butt':'round'} className={l.kind==='exchange'?'dot-trip':''}/>
      {drift&&<path d="M-5,0 -21,-6 -17,0 -21,6Z" transform={'translate('+b[0]+' '+b[1]+') rotate('+angle+')'} fill={c}/>}
     </g>
    })}
   </g>
   {legible.map(({x,y,fx,fy,w:b,h:a,key,g,title})=>title&&fLen(x-fx,y-fy)>19?<line key={key} x1={x} x2={fx} y1={y} y2={fy} stroke={stroke(g)} strokeWidth="1.3" pointerEvents="none"/>:null)}
   {cityList.map(({g,key})=>{
    const [x,y]=pixel(towns[key].at),hot=g.id===active
    return <g key={g.id+key} transform={'translate('+x+' '+y+')'} onClick={()=>tap(g)} onPointerEnter={()=>over(g.id)} onPointerLeave={()=>over('')} className="chart-point">
     {hot&&<circle r={11} fill={stroke(g)} opacity=".16"/>}<path data-pin={familyOf(g)} d={pin[familyOf(g)]} transform={hot?'scale(1.16)':'scale(.94)'} stroke="#fff4d9" strokeLinejoin="round" strokeWidth="1.48" paintOrder="stroke" fill={stroke(g)}/>
     <circle r={9} fill="transparent"/><title>{t(towns[key].name)+' · '+t(g.name)}</title>
    </g>
   })}
   {legible.map(({x,y,w:b,h:a,label,key,g,title})=><g className="chart-point" transform={'translate('+x+' '+y+')'} key={key} data-name={g.id} onClick={()=>tap(g)} onPointerEnter={()=>over(g.id)} onPointerLeave={()=>over('')}>
     <rect x={-b/2} y={-a/2} width={b} height={a} rx={2} strokeWidth={1.15} stroke={title?stroke(g):'none'} fill={!title?'transparent':g.id===active?ink[g.tone]:'#fcf3dc'} fillOpacity={title?.97:0}/>
     <text textAnchor="middle" dy=".36em" style={title?{pointerEvents:'none'}:textStyle} fontWeight={title?'700':600} fontSize={title?font:compactSize} fill={!title?'#233636':g.id===active?'white':ink[g.tone]}>{label}</text>
   </g>)}
   {!mini&&<g data-north="" transform="translate(22 33)" fill="#4f5747" pointerEvents="none"><path d="M0 -13 L6 9 0 5 -6 9Z"/><path d="M0 -13 L6 9 0 5Z" fill="#fff6df"/><text fontSize="11" textAnchor="middle" y="-15">N</text></g>}
   {!mini&&<g data-scale="" transform={'translate(18 '+(h-16)+')'} pointerEvents="none">
    <path d={'M0 -4v4h'+lengthPx+'v-4'} stroke="#374a41" fill="none" strokeWidth={1.7}/>
    <text fontSize={11} y={-6} fill="#242f2a" style={textStyle}>≈ {length} km</text>
   </g>}
  </svg>
  {!era.groups.length&&<div className="omitted-map">{t(L('本期没有绘出这一组|No entries drawn for this group at this date|この時期の図にはこの集団の表示がありません'))}</div>}
  {!plain&&<>
   <div className="chart-tools"><IconBtn label={t(L('放大|Zoom in|拡大'))} onClick={()=>step(1.37)}><Plus/></IconBtn>
    <IconBtn label={t(L('缩小|Zoom out|縮小'))} onClick={()=>step(1/1.37)}><Minus/></IconBtn>
    <IconBtn label={t(L('复位|Recenter|初期位置'))} onClick={()=>view(normal)}><Crosshair/></IconBtn></div>
   <div className="chart-layers">
    {!!areaLayers.length&&<button aria-pressed={fills} onClick={()=>fillSwitch(!fills)}><Layers/>{t(L('势力|Power|勢力'))}</button>}
    {!!era.lines.some(l=>l.kind!=='river')&&<button aria-pressed={lines} onClick={()=>lineSwitch(!lines)}><Route/>{t(L('路线|Routes|経路'))}</button>}
   </div>
   <span className="sr-only">{selected&&t(selected.title)}</span>
  </>}
 </div>
}
