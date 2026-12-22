import {useState,useEffect,useRef} from 'react'
import {ArrowRight,ArrowLeft,ArrowLeftRight,ChevronRight,ChevronLeft,MapPinned,BookOpen} from 'lucide-react'
import {go} from './book'
import {useBook,Footer,Sheet,SourceLink,IconBtn} from './common'
import {L,ui} from './edition'
import {eras,byDate,originDate,towns,type Power,type Era,color,ink,pin,familyOf,palette,type Faction} from './epochs'
import {Chart} from './Chart'
import {Extract} from './Extract'
const sourceHint=L('图示为编者据史料概括的势力核心与联系。色块边缘不表示精确界线。空白处未绘，水系参考今貌。|Editorial sketch of principal areas and links. Edges are approximate. Blank areas are omitted. Waterways use modern references.|史料をもとにした勢力の中心と関係の概略。色の縁は境界線ではない。空白部は省略。水系は現代を参考にした。')
const pairable=['jun26','jan27','apr38','may38']
const mates:Record<string,string>={jun26:'jan27',jan27:'jun26',apr38:'may38',may38:'apr38'}
const summaries={
 jun26:L('叶开鑫占长沙，唐生智退守衡阳。|Ye holds Changsha. Tang withdraws to Hengyang.|葉開鑫は長沙を占め、唐生智は衡陽に退いた。'),
 jan27:L('北伐军已取长沙、武昌，吴佩孚退到河南。|The expedition has taken Changsha and Wuchang. Wu has retreated to Henan.|北伐軍は長沙、武昌を攻略。呉佩孚は河南に退いた。'),
 apr38:L('中国军队在台儿庄反攻得手，第五战区仍守徐州。|After a successful counterattack at Tai’erzhuang, the Fifth War Area still holds Xuzhou.|中国軍が台児荘で反撃に成功。第五戦区は徐州を守る。'),
 may38:L('中国军队主力撤出，日军在 5 月 19 日占领徐州。|The main Chinese force withdraws. Japan occupies Xuzhou on 19 May.|中国軍主力は撤退。日本軍が5月19日に徐州を占領。')
}
function SplitHandle({n,onChange}:{n:number;onChange:(n:number)=>void}){
 const {t}=useBook(),slider=useRef<HTMLInputElement>(null)
 const drag=useRef<{x:number;n:number}|null>(null)
 const track=(ev:React.PointerEvent<HTMLDivElement>)=>{
  const d=drag.current
  if(!d)return
  const w=ev.currentTarget.parentElement?.clientWidth||1
  onChange(Math.min(100,Math.max(0,Math.round(d.n+100*(ev.clientX-d.x)/w))))
 }
 return <>
  <div className="chart-divider" aria-hidden style={{left:n+'%'}}
    onPointerDown={ev=>{ev.preventDefault();drag.current={n,x:ev.clientX};ev.currentTarget.setPointerCapture(ev.pointerId);slider.current?.focus({preventScroll:true})}}
    onLostPointerCapture={()=>{drag.current=null}}
    onPointerMove={track} onPointerUp={ev=>{track(ev);drag.current=null}}>
    <ArrowLeftRight size={27}/>
  </div>
  <input ref={slider} className="split-slider" type="range" aria-label={t(L('左右拖动比较两期|Slide to compare|左右に動かして比較'))} value={n} min="0" max="100" onChange={x=>onChange(+x.currentTarget.value)}/>
 </>
}
function ColorKey({era,group,change}:{era:Era;group?:Faction;change:(group?:Faction)=>void}){
 const {t}=useBook()
 const visible=new Set(era.groups.map(familyOf))
 return <div className="political-key" role="group" aria-label={t(L('按颜色筛选地图|Filter by colour|色別に表示'))}>
  <button data-group="all" aria-pressed={!group} onClick={()=>change()}>{t(L('全部|All|すべて'))}</button>
  {(Object.keys(palette) as Faction[]).filter(id=>visible.has(id)).map(id=>{
    const colors=Array.from(new Set(era.groups.filter(g=>familyOf(g)===id).map(g=>color[g.tone])))
    const pressed=id===group
    return <button key={id} data-group={id} aria-pressed={pressed} title={t(pressed?L('再次点击恢复全图|Select again for all groups|もう一度押すと全体を表示'):L('只看这一组|Show this group only|この集団だけを表示'))} onClick={()=>change(pressed?undefined:id)}>
     <svg aria-hidden width="16" height="16" viewBox="-8 -8 16 16"><path fill={colors[0]} d={pin[id]}/></svg><em aria-hidden>{colors.map(c=><i key={c} style={{backgroundColor:c}}/>)}</em>{t(palette[id].label)}</button>
  })}
 </div>
}
function within(e:Era,f?:Faction):Era{
 if(!f)return e
 const groups=e.groups.filter(g=>familyOf(g)===f)
 return {...e,groups,lines:e.lines.filter(l=>l.kind==='rail'||l.kind==='river'||groups.some(g=>g.id===l.owner))}
}
function initialPower(e:Era,id:string){
 return e.groups.find(g=>g.id===id)||e.groups.find(g=>g.places.includes(id))||e.groups.find(g=>g.id===e.start)||e.groups[0]
}
export function SourceMap({date,point='',allowed,onClose,wipe=false}:{date:string;point?:string;allowed?:string[];onClose:()=>void;wipe?:boolean}){
 const {t}=useBook()
 const closeRef=useRef(onClose)
 closeRef.current=onClose
 useEffect(()=>{
   // Browser Back from the map should keep the reader at the same sentence.
   const tag='atlas-'+Math.random().toString(36).slice(2),origin=location.href
   try{history.pushState({inspectChart:tag},'',origin)}catch{return}
   const back=()=>{if(history.state?.inspectChart!==tag&&location.href===origin)closeRef.current()}
   window.addEventListener('popstate',back)
   return ()=>{
     window.removeEventListener('popstate',back)
     if(history.state?.inspectChart===tag&&location.href===origin)history.back()
   }
 },[])
 return <Sheet title={t(L('当时的局势|The situation then|当時の情勢'))} onClose={onClose} wide extra="chart-sheet">
  <Timeline date={date} point={point} restricted={allowed} close={onClose} wipe={wipe}/>
 </Sheet>
}
const swatch=(p:Power)=>({backgroundColor:color[p.tone]})
export function Timeline({date,point='',close,restricted,wipe=false}:{date:string;point?:string;close?:()=>void;restricted?:string[];wipe?:boolean}){
 const {t}=useBook(),rail=useRef<HTMLDivElement>(null),note=useRef<HTMLElement>(null)
 const [target,aim]=useState({date:originDate(date,point),point})
 const [category,restrict]=useState<Faction>()
 const [compare,both]=useState(wipe),[mark,slide]=useState(33)
 const list=restricted?eras.filter(e=>restricted.includes(e.id)):eras
 const e=list.find(a=>a.id===target.date)||list[0]||eras[2]
 const subset=category&&e.groups.some(g=>familyOf(g)===category)?category:undefined
 const layer=within(e,subset)
 const i=list.indexOf(e),p=initialPower(layer,target.point)
 const other=list.find(a=>a.id===mates[e.id])
 const split=!!other&&compare
 const move=(day:string,key='',reset=true)=>{
   if(reset){both(false);restrict(undefined)}
   aim({date:day,point:key})
   if(!close){
     const u=new URL(location.href)
     u.hash='atlas/'+day+'/'+initialPower(byDate(day),key).id
     try{history.replaceState(null,'',u)}catch{}
   }
 }
 useEffect(()=>{aim({date:originDate(date,point),point});both(wipe);restrict(undefined)},[date,point,wipe])
 useEffect(()=>{
  const el=rail.current?.querySelector<HTMLButtonElement>('[aria-current="date"]')
  if(el&&rail.current)rail.current.scrollLeft=el.offsetLeft+el.offsetWidth*.5-rail.current.clientWidth/2
 },[e.id])
 const left=e.id==='may38'||e.id==='jan27'?other:e,right=left===e?other:e
 const change=(f?:Faction)=>{
    restrict(f)
    const next=initialPower(within(e,f),p.id)
    move(e.id,next.id,false)
 }
 const shift=(value:number)=>{
   slide(value)
   const side=value<=6?right:value>=94?left:null
   if(!side||e===side)return
   const match=within(side,subset).groups
   if(!match.length)return
   const choice=match.find(g=>g.id===p.id)||match.find(g=>g.id===side.start)||match[0]
   move(side.id,choice.id,false)
 }
 const chooseView=(era:Era)=>{
   const g=initialPower(era,era.id==='apr38'||era.id==='may38'?'junction':'tang')
   if(category&&familyOf(g)!==category)restrict(undefined)
   move(era.id,g.id,false)
   slide(era===left?70:33)
 }
 const anchor=p.related
 const isBaby=e.id==='village'
 const help=()=>{
  if(!other)return
  both(!compare);slide(e===left?70:33)
 }
 const settings=<div className="chart-switch">
  {pairable.includes(e.id)&&other&&<button className="secondary" aria-pressed={split} onClick={help}><ArrowLeftRight size={16}/>{t(split?L('关掉对照|End comparison|比較を終了'):L('两期叠看|Compare dates|二時点を比較'))}</button>}
  {['jun26','jan27'].includes(e.id)&&list.includes(byDate('village'))&&<button className="text-btn" onClick={()=>move('village')}><MapPinned size={15}/>{t(L('进入湖南五县|Inside Hunan|湖南五県へ'))}</button>}
  {isBaby&&list.includes(byDate('jan27'))&&<button className="text-btn" onClick={()=>move('jan27')}>{t(L('看大局|Wider map|広域図'))}<ChevronRight size={16}/></button>}
 </div>
 return <section className="chronology">
  {list.length>1&&<div className="period-bar">
    <IconBtn label={t(L('上一期|Earlier|一つ前'))} disabled={!i} onClick={()=>move(list[i-1].id)}><ChevronLeft/></IconBtn>
    <div ref={rail} className="periods">{list.map(item=><button key={item.id} data-period={item.id} aria-current={item===e?'date':undefined} onClick={()=>move(item.id)}>
     <small>{item.when}</small>{t(item.tab)}</button>)}</div>
    <IconBtn label={t(L('下一期|Later|一つ後'))} disabled={i>=list.length-1} onClick={()=>move(list[i+1].id)}><ChevronRight/></IconBtn>
  </div>}
  <div className="chart-heading"><div>{split&&left&&right?<><h2>{t(left.id==='jun26'?L('从衡阳到长沙，谁进，谁退？|Who advanced from Hengyang to Changsha?|衡陽から長沙へ、誰が進み、誰が退いたか。'):L('台儿庄打赢了，徐州怎么又丢了？|A win at Tai’erzhuang, then the loss of Xuzhou?|台児荘で勝ったのに、なぜ徐州を失ったのか。'))}</h2><p>{t(L('左右拖动竖线。点任一侧的地名，读这一期的记录。|Drag the divider. Select a place on either side to read its record for that date.|境目を左右に動かす。どちらかの地名を押すとその時期の記録が読める。'))}</p></>:<><h2><em>{e.when}</em>{t(e.title)}</h2><p>{t(e.summary)}</p></>}</div>{settings}</div>
  <div className="map-layout">
   <div className="chart-main">
    {split&&left&&right&&<div className="pair-voices">{[left,right].map(day=><button key={day.id} data-view={day.id} aria-pressed={e===day} onClick={()=>chooseView(day)}>
      <strong>{day.when}<ChevronRight size={13}/></strong><span>{t(summaries[day.id as keyof typeof summaries])}</span>
    </button>)}</div>}
    <ColorKey era={e} group={subset} change={change}/>
    {(e.id==='jun26'||e.id==='jan27')?<div className="key-role"><i style={{backgroundColor:color.tang}}/>{t(L('赭色按地方军系区分。唐生智的湘军已编入北伐军，仍与吴佩孚部同属赭色。|Ochre marks regional armies on both sides. Tang’s Hunan troops joined the expedition against Wu’s forces.|黄褐色は地方軍系を示す。唐生智の湘軍は北伐軍に編入され、同じ黄褐色の呉佩孚軍と戦った。'))}</div>:e.groups.some(x=>familyOf(x)==='resistance')?<div className="key-role"><i style={{backgroundColor:color.eighth}}/>{t(L('各支抗日力量用不同深浅的红色。它们的指挥系统各不相同。|Shades of red distinguish resistance forces under different commands.|抗日勢力は赤の濃淡で分けた。指揮系統はそれぞれ異なる。'))}</div>:null}
    {split&&left&&right?<div className="chart-comparison">
     <Chart clip={[mark,100]} era={within(right,subset)} chosen={e===right?p.id:''} plain onChange={g=>move(right.id,g.id,false)}/>
     <div className="chart-before" style={{clipPath:'inset(0 '+(100-mark)+'% 0 0)'}}><Chart clip={[0,mark]} era={within(left,subset)} chosen={e===left?p.id:''} plain onChange={g=>move(left.id,g.id,false)}/></div>
     <span style={{visibility:mark<12?'hidden':'visible'}}>{left.when}</span><span style={{visibility:mark>88?'hidden':'visible'}}>{right.when}</span>
     <SplitHandle n={mark} onChange={shift}/>
    </div>:<Chart era={layer} chosen={p.id} onChange={g=>move(e.id,g.id,false)}/>}
    <button className="chart-peek" onClick={()=>note.current?.scrollIntoView({block:'center'})} style={{borderLeftColor:color[p.tone]}}><strong>{split&&e.when+' · '}{t(p.title)}</strong><ChevronRight size={17}/><span>{t(p.fact)}</span></button>
    <div className="chart-symbols">
     {subset&&<button className="undo-layer" onClick={()=>change()}>{layer.groups.length} / {e.groups.length}　{t(L('恢复全图|Show all|全体を表示'))} ×</button>}
     {split?<b>{t(L('拖动竖线，比较两期|Drag the divider to compare|縦線を左右に動かして比較'))}</b>:<b>{t(L('点图或图例查人和事|Select the map or key|地図か凡例を選択'))}</b>}
     {layer.groups.some(g=>g.fields)&&<span><i/>{t(L('大致势力区|Influence|勢力圏'))}</span>}
     {layer.groups.some(g=>g.stripe)&&<span><i className="pat"/>{t(L('分散、重叠或间接管辖|Divided, overlapping or indirect authority|分立・重複・間接支配'))}</span>}
     {layer.lines.some(l=>l.kind==='rail')&&<span><i className="rail"/>{t(L('铁路|Rail|鉄道'))}</span>}
     {layer.lines.some(l=>l.kind==='move')&&<span>➝ {t(L('行进方向|Movement|移動'))}</span>}
     {layer.lines.some(l=>l.kind==='road'||l.kind==='exchange')&&<span>┄ {t(L('联系示意|Links|関係'))}</span>}
     {isBaby&&<span>∿ {t(L('湘江与支流示意|Xiang and tributaries|湘江と支流の概略'))}</span>}
    </div>
    <div className="chart-keys">{layer.groups.map(g=><button key={g.id} style={{borderColor:g===p?color[g.tone]:undefined}} data-faction={g.id} aria-pressed={g===p} onClick={()=>move(e.id,g.id,false)}><i style={swatch(g)}/>{t(g.name)}</button>)}</div>
   </div>
   <aside ref={note} className="atlas-note" aria-live="polite" key={e.id+p.id} style={{borderTopColor:color[p.tone]}}>
    <div className="chart-note-row"><b style={{color:ink[p.tone]}}>{t(p.name)}</b><span>{e.when}</span></div>
    <h3>{t(p.title)}</h3>
    <p>{t(p.fact)}</p>
    <p className="chart-stake">{t(p.stake)}</p>
    <div className="chart-power" style={{color:ink[p.tone]}}>{t(palette[familyOf(p)].label)}</div><div className="chart-places">{p.places.map(k=>t(towns[k].name)).join(' · ')}</div>
    <div className="chart-sources">{p.links.map(k=><SourceLink key={k} source={k}/>)}</div>
    {other&&<button className="quiet change-era" onClick={()=>move(other.id,p.id)}><ArrowLeftRight size={16}/>{other.when} · {t(other.tab)}</button>}
    {anchor&&<Extract aid={anchor[0]} at={anchor[1]} compact label={t(L('对读选集|Read alongside|本文と読み比べる'))}/>}
    {p.story&&<button className="link-line" onClick={()=>go(p.story!)}>{t(L('走进相关专题|Explore the documents|関連資料を開く'))}<ArrowRight size={15}/></button>}
    {!close&&<button className="primary" onClick={()=>go(entryFor(e.id))}><BookOpen size={16}/>{t(L('走进这一刻|Enter the story|この時代に入る'))}<ArrowRight size={15}/></button>}
    {close&&<button className="text-btn" onClick={close}><ArrowLeft size={15}/>{t(L('回到刚才的地方|Back to where I was|元の場面に戻る'))}</button>}
   </aside>
  </div>
  <div className="chart-bottom">{t(sourceHint)} <SourceLink source="coast"/></div>
 </section>
}
export const entryFor=(id:string)=>({
 print:'crossing/0',mill:'thread/mill',jun26:'thread/lease',jan27:'thread/roll',village:'village',may27:'thread/raid',oct28:'thread/base',nov31:'thread/council',oct35:'thread/council',
 jul37:'scene/practice',oct37:'scene/bertram/1',apr38:'scene/war/0',may38:'scene/war/1',may42:'scene/yanan',oct45:'scene/chongqing',aug49:'thread/verdict'
} as Record<string,string>)[id]||'home'
export default function Atlas({mapId,pointId}:{mapId:string;pointId:string}){
 const {t}=useBook()
 return <><main className="atlas-page wrap">
   <div className="chart-title"><h1>{t(L('时局地图|Maps of power|情勢地図'))}</h1>
   <select aria-label={t(L('跳到年代|Go to period|時期を選択'))} value="" onChange={ev=>{if(ev.target.value)go('atlas/'+ev.target.value)}}><option value="">{t(L('全部时点|All periods|全時期'))} · {eras.length}</option>{eras.map(e=><option value={e.id} key={e.id}>{e.when}　{t(e.tab)}</option>)}</select></div>
   <Timeline date={mapId} point={pointId}/>
  </main><Footer/></>
}
