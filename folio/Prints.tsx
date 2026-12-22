import {useRef,useState,useLayoutEffect,type CSSProperties,type ReactNode} from 'react'
import {ArrowRight,ArrowUpRight,ChevronLeft,ChevronRight,MoveHorizontal,Hand,ChevronsLeft,ChevronsRight} from 'lucide-react'
import {useInk,plate} from './model'
import {safe,type Words} from './catalog'

export function ScrollPrint({art,lens,saveKey,center,children}:{art:string;lens:string;saveKey:string;center:number;children:ReactNode}){
 const {t,choice,setChoice}=useInk()
 const track=useRef<HTMLDivElement>(null)
 const range=useRef<HTMLInputElement>(null)
 const drag=useRef<{client:number;id:number;offset:number}|null>(null)
 const saved=choice(saveKey,-1),offset=useRef(saved)
 const go=(n:number)=>{
   const el=track.current!,room=el.scrollWidth-el.clientWidth
   el.scrollLeft=n<0?el.scrollWidth*center-el.clientWidth/2:room*n/100
 }
 function record(){
  const v=+(range.current?.value||0)
  offset.current=v;setChoice(saveKey,v)
 }
 useLayoutEffect(()=>{
   const el=track.current!
   offset.current=saved
   const sync=()=>{
    const max=el.scrollWidth-el.clientWidth
    if(range.current){range.current.value=max?String(el.scrollLeft/max*100):'0';range.current.parentElement!.hidden=max<5}
   }
   const size=()=>{if(el.clientWidth){go(offset.current);sync()}}
   const observer=new ResizeObserver(size);observer.observe(el);observer.observe(el.firstElementChild!)
   el.addEventListener('scroll',sync);size()
   return ()=>{observer.disconnect();el.removeEventListener('scroll',sync)}
 },[lens])
 return <div className="scroll-print">
  <div className="wood-track" ref={track}
   onPointerDown={e=>{
    if((e.target as Element).closest('button')||e.button!==0||!e.isPrimary)return
    drag.current={client:e.clientX,id:e.pointerId,offset:e.currentTarget.scrollLeft}
    e.currentTarget.setPointerCapture(e.pointerId)
   }}
   onPointerMove={e=>{
    const d=drag.current
    if(d?.id===e.pointerId)e.currentTarget.scrollLeft=d.offset+d.client-e.clientX
   }}
   onPointerUp={e=>{if(drag.current?.id===e.pointerId){drag.current=null;record()}}}
   onPointerCancel={()=>{drag.current=null}}>
   <div className="registered">
    <img src={plate(art)} draggable="false" alt=""/>
    {children}
   </div>
  </div>
  <div className="roll-drag">
   <button aria-label={t('左卷|Pan left|左へ')} onClick={()=>{offset.current=0;go(0);setChoice(saveKey,0)}}><ChevronLeft/></button>
   <input type="range" min="0" max="100" aria-label={t('左右看长卷|Pan across the print|絵巻を左右に見る')} defaultValue={50} ref={range} onChange={e=>{go(+e.target.value);record()}}/>
   <button aria-label={t('右卷|Pan right|右へ')} onClick={()=>{offset.current=100;go(100);setChoice(saveKey,100)}}><ChevronRight/></button>
  </div>
  <span className="made">{t('示意长卷|Illustrative panorama|絵巻・想像図')}</span>
 </div>
}
export function Spot({x,y,hit,label,active}:{x:number;y:number;hit:()=>void;label:Words;active?:boolean}){
 const {t}=useInk()
 return <button type="button" className="hot" style={{top:y+'%',left:x+'%'}} onClick={hit} aria-pressed={active}>{t(label)}</button>
}
function Way({d,shade,tip}:{d:string;shade:string;tip:string}){
 return <>
  <path d={d} fill="none" stroke="#16130ec9" strokeWidth="13" strokeLinecap="round"/>
  <path d={d} fill="none" stroke={shade} strokeWidth="7.8" strokeLinecap="round" markerEnd={'url(#'+tip+')'}/>
  <path d={d} fill="none" stroke="#fff0ba" strokeWidth="3.4" strokeDasharray="9 14" className="running"/>
 </>
}
export function Paddies(){
 const {t,choice,setChoice,route:{cue:n},seek}=useInk()
 const work=choice('dam',0)
 const line=t('水渠|Canal|用水路')
 const act=()=>setChoice('dam',work===0?1:work===1?2:0)
 return <ScrollPrint art={n===0||n===2&&work?'valley':'dry'} lens={'valley'+n} saveKey={'scrollvalley'+n} center={n?.73:.308}>
   <svg className="overprint" viewBox="0 0 1672 940" preserveAspectRatio="none">
    <defs>{['#d3532f','#57b4cb'].map((col,k)=><marker key={k} id={'val'+k} viewBox="0 0 10 10" markerWidth="4" markerHeight="4" refX="8.5" refY="5" orient="auto"><path d="M0 0L10 5L0 10L2 5Z" fill={col} stroke="#241b11" strokeWidth=".85"/></marker>)}</defs>
    {n===0?<g>
     <path d="M729 782L1049 702L1166 731L733 880L714 859L728 831Z M427 408L567 397L713 408L535 437L433 436Z" fill="#c537253e" stroke="#a53823" strokeWidth="2"/>
     <Way d="M664 843C550 788 501 733 469 687S354 536 343 487Q299 394 300 354L331 266" shade="#d3532f" tip="val0"/>
    </g>:<g>
     <path d="M930 479Q1210 491 1380 533L1352 560L1198 595L663 546Z M1398 592L1670 626L1665 665L1322 696L1027 656Z" stroke="#372811" strokeDasharray="9 6" strokeWidth="2.7"
      fill={n===2&&work?'#2d849463':'#ce53273d'}/>
     <path d="M1157 384Q1278 307 1493 330Q1596 331 1649 394Q1581 443 1464 432Q1213 434 1157 384Z" fill={n===2&&work?"#3c87944d":"none"} stroke={n===2&&work?"#166679":"#805034"} strokeWidth="2"/>
     {n===2&&!!work&&<Way d="M1367 370Q1477 398 1452 476T1295 585L1065 531" shade="#57b4cb" tip="val1"/>}
     {!(n===2&&work)&&<path d="M1406 455L1470 503M1470 455L1406 503" fill="none" stroke="#ab2317" strokeWidth="14"/>}
    </g>}
   </svg>
   {!n?<><Spot x={18} y={14} label="东家收谷|Rent to owner|地主へ" hit={()=>setChoice('rentlens',1)} active={choice('rentlens')===1}/>
   <Spot x={37} y={78} label="佃户交租|Tenant pays|小作料" hit={()=>setChoice('rentlens',0)} active={!choice('rentlens')}/>
   <Spot x={82} y={36} label="塘坝|The dam|堤" hit={()=>seek(1)}/></>:
   <><Spot x={82} y={33} label={n===1?'上游塘坝|The dam|上流の堤':!work?'分派修塘|Assign repairs|修理を割当て':work===1?'东家修|Owner repairs|地主が修理':'出谷雇工|Pay in grain|穀物を出す'} hit={()=>n===1?seek(2):act()}/>
   <Spot x={64} y={69} label={work&&n===2?'水到田头|Water arrives|田に水が届く':'下游缺水|Fields go dry|下流の水不足'} hit={()=>n===1?seek(2):act()}/></>}
 </ScrollPrint>
}
const water='M-50 185Q34 187 103 124T245 136Q336 214 421 116T576 95Q626 120 712 47'
const inland='M276 410Q253 334 295 291T283 216L279 155'
export function SaltRoute(){
 const {t,choice,setChoice}=useInk()
 const n=choice('saltline',100),closed=n>54
 return <div className="routes-plate">
  <div className="pano-head"><span>{t('商路关系示意|Trade connections|交易の関係図')}</span><strong>{t(closed?'长江战事|Wartime|長江の戦火':'往日|Before disruption|平時')}</strong></div>
  <svg viewBox="0 0 640 365" className="rivers" role="img" aria-label={t('长江商旅同湖南盐价的关系|Yangtze trade and the price of salt in Hunan|長江の交易と湖南の塩価の関係')}>
   <defs>
    <pattern id="tradegrid" width="42" height="42" patternUnits="userSpaceOnUse"><path d="M0 42V0H42" fill="none" stroke="#c5aa7d" opacity=".26" strokeWidth=".9"/></pattern>
    <marker id="tin" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#fce0a7"/></marker>
   </defs>
   <path d="M0 0H640V365H0Z" fill="url(#tradegrid)"/>
   <g stroke="#bfa880" fill="none" opacity=".29" strokeWidth="1.2"><path d="M-6 85L125 59L217 93L277 33L372 66L403 18L573 43L679 12M52 0L96 80L86 207L156 408M483 388L449 284L467 169L580 126L627 145M510 0L496 67L414 119L350 245L451 309L561 267L670 326M212 0L230 104L165 214L263 322L256 384"/></g>
   {[water,inland].map((d,i)=><g key={d} fill="none">
    <path d={d} stroke="#4c777e" strokeWidth={i?9:13}/>
    <path d={d} stroke="#88a6a5" strokeWidth={i?2:4}/></g>)}
   <g opacity={closed?.28:1}>
    <path d="M578 95Q505 20 421 116T279 155L284 213Q309 234 302 271" stroke="#fce0a7" strokeDasharray="6 9" className={closed?'':'running'} fill="none" strokeWidth="3.3" markerEnd="url(#tin)"/>
    {[580,280].map((x,i)=><circle key={x} cx={x} cy={i?154:96} r="7" fill="#131512" stroke="#fce0a7" strokeWidth="3"/>)}
   </g>
   <g fontSize="22" fill="#efdebb" fontWeight="600">
    <text x="145" y="78">{t('长 江|Yangtze|長 江')}</text>
    <text x="80" y="238" fill="#98babb">{t('湘 江|Xiang River|湘 江')}</text>
    <text x="400" y="207">{t(closed?'商旅路断|Trade cut|交易の途絶':'商旅往来|Trade|交易')}</text>
    <text x="333" y="307">{t(closed?'湖南　盐贵|Hunan · Salt costs more|湖南　塩の値上がり':'湖南|Hunan|湖 南')}</text>
   </g>
   <g transform="translate(302 298)" fill="#ea734a"><circle r={closed?26:15} opacity=".2"/><circle r="8"/></g>
   {closed&&<g transform="translate(423 117)" stroke="#ef7043" strokeWidth="9" fill="none"><path d="M-21 -21L21 21M-21 21L21 -21"/></g>}
  </svg>
  <div className="trade-range"><button onClick={()=>setChoice('saltline',0)}>{t('通|Open|通')}</button>
   <input type="range" value={n} onChange={e=>setChoice('saltline',+e.target.value)} aria-label={t('对照通航与阻断|Compare open and cut|開通と途絶を比べる')}/>
   <button onClick={()=>setChoice('saltline',100)}>{t('断|Cut|断')}</button></div>
  <small>{t('仅示联系，航道、断航地点均未考定。|Diagram only. The precise trade route and location of the break are unknown.|関係を示す略図。航路も途絶地点も未詳。')}</small>
 </div>
}
