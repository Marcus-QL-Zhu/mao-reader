import {useState,useLayoutEffect,useRef,type CSSProperties} from 'react'
import {ArrowLeftRight,ArrowDownRight,ChevronLeft,ChevronRight,BookOpen,LocateFixed} from 'lucide-react'
import {Chart} from '../src/Chart'
import {type Era,type Power,type Faction,palette,familyOf,ink,color,towns} from '../src/epochs'
import {L} from '../src/edition'
import {find,issued} from '../src/book'
import {useInk,eraFor,currentPassage} from './model'
import {compact} from './mobile'
import type {Point} from './catalog'
import {Cite,ExtraSources} from './Frame'
import {eras,byDate} from './atlas'
const dates=eras.map(e=>e.id)
const align=(e:Era)=>({...e,title:e.tab})
type Pair={a:string;b:string}
const pair=(e:Era):Pair|null=>{
 const pairs=[['jun26','jan27'],['apr38','may38'],['mar40','jan41'],['jan46','may47'],['feb48','jan49']]
 const match=pairs.find(p=>p.includes(e.id))
 return match?{a:match[0],b:match[1]}:null
}
const relatedPin:Record<string,string>={
 'v1-09':'county33','v1-11':'city33','v2-25':'surgeon39','v2-33':'assembly','v3-05':'assembly',
 'v2-35':'south40','v2-38':'pass41','v2-39':'renew41','v4-10':'north46','v4-11':'executive',
 'v4-12':'central46','v4-13':'central46','v4-18':'occupied47','v4-19':'occupied47','v4-20':'food47',
 'v4-40':'northEast48','v4-43':'letter48','v4-46':'northFort','v4-47':'letter48'
}
export function Wipe({a,b,value,set,change,chosen}:{a:string;b:string;value:number;set:(n:number)=>void;change?:(e:Era,p:Power)=>void;chosen?:string}){
 const {t,inspectMap}=useInk()
 const active=change??((e:Era,g:Power)=>inspectMap(e.id,g.id))
 const update=(clientX:number,x:HTMLElement)=>{
  const r=x.parentElement!.getBoundingClientRect()
  set(Math.min(100,Math.max(0,Math.round(100*(clientX-r.x)/r.width))))
 }
 const left=align(byDate(a)),right=align(byDate(b))
 return <div className="wipe-layer">
   <Chart plain clip={[value,100]} era={right} chosen={chosen||''} onChange={p=>active(right,p)}/>
   <div className="map-before" style={{clipPath:'inset(0 '+(100-value)+'% 0 0)'}}>
    <Chart plain clip={[0,value]} era={left} chosen={chosen||''} onChange={p=>active(left,p)}/>
   </div>
   <div className="seam" style={{left:value+'%'}}><span><ArrowLeftRight/></span></div>
   <div className="seam-touch" style={{left:value+'%'}} aria-hidden="true"
    onPointerDown={e=>{if(e.isPrimary&&e.button===0)e.currentTarget.setPointerCapture(e.pointerId)}}
    onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))update(e.clientX,e.currentTarget)}}/>
   <input type="range" min="0" max="100" value={value} onChange={e=>set(+e.target.value)} aria-label={t('左右拖动比较两期|Slide to compare dates|左右に動かして比較')}/>
   <span className="before-time">{left.when}</span><span className="after-time">{right.when}</span>
  </div>
}
export function MapDesk(){
 const {t,route:base,visit,article:original,read,line:current,lang,choice,mapFocus,mem}=useInk()
 const [active,point]=useState<Point>([base.id,current])
 useLayoutEffect(()=>{
   if(base.mode==='walk')point(currentPassage(base,current))
 },[base,current,mem.decisions])
 const route=base.mode==='walk'?{...base,id:active[0],at:active[1]}:base
 const line=base.mode==='walk'?active[1]:current
 const article=find(route.id)||original
 const play=route.mode==='walk'
 const origin=play&&visit.id==='judgment'&&route.cue===3&&choice('after')===1?'may27':
  play&&visit.id==='print'&&route.cue===2&&choice('empire')!==1?'print':
  play&&visit.id==='lights'&&!route.cue&&choice('shanghai',40)===100?'mill':
  eraFor({...route,at:line},article,visit)
 const [which,date]=useState(mapFocus?.[0]||origin)
 const [link,follow]=useState(!mapFocus)
 const [pinned,pick]=useState(mapFocus?.[1]||'')
 const [family,filter]=useState<Faction|null>(null)
 const [dual,split]=useState(false),[value,slide]=useState(45)
 const box=useRef<HTMLDivElement>(null)
 const chart=useRef<HTMLDivElement>(null)
 useLayoutEffect(()=>{
   const frame=chart.current,body=frame?.closest<HTMLElement>('.desk-body')
   if(!frame||!body)return
   // Keep the top of the chart in sight when a reader rotates after "Back to map".
   const top=()=>frame.getBoundingClientRect().top-body.getBoundingClientRect().top
   let w=frame.clientWidth,h=frame.clientHeight,aligned=false
   const remember=()=>{
     if(w===frame.clientWidth&&h===frame.clientHeight)aligned=Math.abs(top())<20
   }
   const observer=new ResizeObserver(()=>{
     const next=frame.clientWidth
     if(!next||!body.clientWidth||w===next&&h===frame.clientHeight)return
     w=next;h=frame.clientHeight
     if(aligned&&compact())body.scrollBy({top:top()-6,behavior:'instant'})
   })
   observer.observe(frame)
   body.addEventListener('scroll',remember,{passive:true})
   return ()=>{observer.disconnect();body.removeEventListener('scroll',remember)}
 },[])
 const toRegion=(target:HTMLElement|null)=>{
   if(!target)return
   const body=target.closest<HTMLElement>('.desk-body')
   if(!body)return
   const offset=target.getBoundingClientRect().top-body.getBoundingClientRect().top
   body.scrollBy({top:offset-6,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
 }
 const at=byDate(link?origin:which),index=dates.indexOf(at.id)
 const chair=at.id==='village'&&line===75&&route.id==='v1-02'
 const groups=at.groups.map((g):Power=>chair&&g.id==='court'?{
   ...g,name:L('轿工|Bearers|駕籠かき'),title:L('湘乡 · 轿工的生计|Xiangxiang · The bearers’ livelihood|湘郷・駕籠かきの生計'),
   fact:L('湘乡打轿子的风气最盛。把轿子打了，轿工失业。让轿子照走，轿工便可要求加钱。报告把这两件事挨在一处写。|Mao singled out Xiangxiang for the smashing of sedan chairs. Break one and the bearers lose work. Keep it and they can ask for higher pay. He put the two observations side by side.|駕籠の打ち壊しが盛んだった湘郷。壊せば駕籠かきは失業し、残せば賃上げを求められる。報告は二つを並べて記した。'),
   related:['v1-02',75]
 }:g)
 const e={...align(at),groups:groups.filter(p=>!family||familyOf(p)===family)}
 const localPoint=route.id==='v1-02'?({75:'court',53:'court',56:'clan',41:'fund',39:'fund',62:'bank',12:'city',14:'city'} as Record<number,string>)[line]:undefined
 const pinpoint=!play?route.id==='v1-11'&&line===5?'county33':route.id==='v4-20'&&(line===2||line===11)?'may20':
  route.id==='v4-18'&&(line===8||line===14)?'work47':route.id==='v4-12'&&line===8?'conference':
  route.id==='v2-38'&&line===1?'renew41':relatedPin[route.id]:undefined
 const selected=at.id==='village'?localPoint:at.id==='jun26'?'tang':at.id==='may38'?'junction':pinpoint
 const group=e.groups.find(g=>g.id===pinned)||e.groups.find(g=>g.id===selected)||e.groups.find(g=>g.id===e.start)||e.groups[0]
 const pairDates=pair(at),compare=dual&&pairDates
 const ctx=(id:string)=>{
  follow(false);date(id);filter(null);pick('');split(false)
 }
 useLayoutEffect(()=>{if(link){date(origin);filter(null);pick('');split(false)}},[origin,link,localPoint,pinpoint])
 useLayoutEffect(()=>{if(mapFocus){follow(false);date(mapFocus[0]);pick(mapFocus[1]);split(false);filter(null)}},[mapFocus])
 function select(g:Power){
  pick(g.id)
  requestAnimationFrame(()=>{
    const region=box.current,body=region?.closest('.desk-body')
    if(!region||!body)return
    if(compact()){toRegion(region);return}
    const above=region.getBoundingClientRect().top+Math.min(165,region.offsetHeight)-body.getBoundingClientRect().bottom
    if(above>0)body.scrollBy({top:Math.min(above+20,body.clientHeight*.33),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})
  })
 }
 const fams=Array.from(new Set(at.groups.map(familyOf)))
 return <div className="map-sheet" data-work-id={route.id} data-passage={line}>
  <div className="time-match">
   <span>{play?t('本幕|Scene|場面')+'　'+t(visit.name)+'　§ '+(line+1):t('写于|Written|執筆')+'　'+issued(article.date,lang)+'　§ '+(line+1)}</span>
   <strong>{t(compare?'对照图|Comparison|比較図':'参考图|Reference map|参考図')}　{compare?byDate(pairDates.a).when+' / '+byDate(pairDates.b).when:at.when}</strong>
  </div>
  <div className="mapdate"><button className="icon" disabled={!index} aria-label={t('上一期|Earlier|前の時期')} onClick={()=>ctx(dates[index-1])}><ChevronLeft/></button>
   <select value={at.id} aria-label={t('地图时点|Map date|地図の時点')} onChange={x=>ctx(x.target.value)}>
    {eras.map(a=><option key={a.id} value={a.id}>{a.when}　{t(a.tab)}</option>)}
   </select>
   <button className="icon" disabled={index===dates.length-1} aria-label={t('下一期|Later|次の時期')} onClick={()=>ctx(dates[index+1])}><ChevronRight/></button>
  </div>
  {['village','jun26','jan27','may27'].includes(at.id)&&<div className="local-switch">
   <button aria-pressed={at.id==='village'} onClick={()=>ctx('village')}>{t('五县调查|Five counties|五県調査')}</button>
   <button aria-pressed={at.id==='jun26'} onClick={()=>ctx('jun26')}>{t('北伐前|Before|北伐前')}　1926.06</button>
   <button aria-pressed={at.id==='jan27'} onClick={()=>ctx('jan27')}>{t('全国势力|Forces|全国の勢力')}　1927.01</button>
  </div>}
  <div className="mapmodes">
   <button aria-pressed={link} onClick={()=>{if(link)date(at.id);follow(!link)}}><LocateFixed/>{t(link?(play?'随场景选图|Scene map|場面に連動':'随原文选图|Linked to text|本文に連動'):'恢复联动|Relink map|連動に戻す')}</button>
   {pairDates&&<button aria-pressed={dual} onClick={()=>{filter(null);split(!dual)}}><ArrowLeftRight/>{t(dual?'收起对照|One date|比較終了':'两期叠看|Compare dates|二時点の比較')}</button>}
  </div>
  <div ref={chart} className="map-slot">
   {compare?<Wipe {...pairDates} value={value} set={slide} chosen={group?.id} change={(ep,g)=>{follow(false);date(ep.id);select(g)}}/>:
   <Chart era={e} chosen={group?.id||''} onChange={select}/>}
  </div>
  {group&&<button className="map-peek" onClick={()=>toRegion(box.current)}><b>{t(group.name)}</b><span>{t('看说明|Details|解説へ')} ↓</span></button>}
  <small className="micro">{t(compare?'拖动图中竖线比较两期。地名可点。|Drag the divider to compare. Select a place.|縦線を動かして比較。地名を選べます。':'点地名看势力，放大后拖动。色面为概略，斜线示交叠或间接控制。|Choose a place. Zoom, then pan. Areas are approximate. Hatching marks overlap or indirect control.|地名を選ぶ。拡大後ドラッグ。色面は概略、斜線は重複・間接支配。')}</small>
  {!compare&&<div className="families">{fams.map(f=><button style={{'--tone':palette[f].shades[0]} as CSSProperties} key={f} aria-pressed={family===f} onClick={()=>{filter(f===family?null:f);pick('')}}><i data-tone={f}/>{t(palette[f].label)}</button>)}</div>}
  {group&&<>
   <div className="power-choice">
    <span style={{background:color[group.tone]}}/>
    <select aria-label={t('查看人物或势力|Select a group|勢力を選ぶ')} value={group.id} onChange={x=>pick(x.target.value)}>
     {e.groups.map(g=>{
        const place=g.places.length===1?t(towns[g.places[0]].name):''
        const label=t(g.name)
        return <option key={g.id} value={g.id}>{place&&!label.includes(place)?place+' · '+label:label}</option>
      })}
    </select>
   </div>
   <div className="power-detail" ref={box}>
    <button className="return-chart" onClick={()=>toRegion(chart.current)}>↑ {t('回到地图|Back to map|地図に戻る')}</button>
    <div className="eyebrow" style={{color:ink[group.tone]}}>{at.when} · {t(palette[familyOf(group)].label)}</div>
    <h3>{/[？?]/.test(group.title[0])?t(group.name):t(group.title)}</h3>
    <span className="micro">{group.places.map(k=>t(towns[k].name)).join(' · ')}</span>

    <p>{t(group.fact)}</p>
    {group.related&&<button className="inline-ref" onClick={()=>read(...group.related!,true)}><BookOpen/>{t(find(group.related[0])!.titles)} · § {group.related[1]+1}</button>}
    {group.links.map((k,i)=><Cite k={k} key={k+i}/>)}<ExtraSources name={group.id}/>
   </div>
  </>}
  <p className="micro">{t('图上只标有材料可查的部分。图的日期与文章写作日期有时不同。色块只示大致范围，留白处未绘。|Dates refer to the map and can differ from the text. Only selected places are shown. Areas are approximate. Blank areas omit detail.|地図の日付は本文の執筆日と異なることがある。主要地点のみを示す。色の範囲は概略、空白は省略。')}</p>
 </div>
}
