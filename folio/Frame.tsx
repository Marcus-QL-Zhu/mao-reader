import {type ReactNode,useRef,useState,useLayoutEffect} from 'react'
import {ArrowRight,ArrowUpRight,BookOpen,Map as MapIcon,PanelTopClose,PanelTopOpen,ScrollText} from 'lucide-react'
import {num,find,tables} from '../src/book'
import {bookIntroduction} from './contents'
import {includedNote} from '../src/references'
import {sourceBook,type Ref} from '../src/edition'
import {type Visit,type Words,type Point,report} from './catalog'
import {useInk,plate,zh,atText} from './model'
import {further,extraReading} from './atlas'
import {Occasion,OccasionEnd} from './readings/Leaves'
import {annotations} from './annotations'
import {studies} from './studies'
import {sketches} from './Sketches'

// The visit index gives a span. In the scene show the time and place of the particular evidence in hand.
function dateline({id,when,where}:Visit,i:number,pick:(key:string,initial?:number)=>number):[string,Words]{
 const at=(time:string,place:Words=where):[string,Words]=>[time,place]
 switch(id){
  case 'march':return at(['1926.06','1926.07','1926.10','1927.01–02'][i],[
   '湖南 · 湘潭|Xiangtan, Hunan|湖南・湘潭','湖南 · 长沙|Changsha, Hunan|湖南・長沙',
   '湖南 · 湘江两岸|Xiang River, Hunan|湖南・湘江両岸','湖南 · 五县调查|Five counties, Hunan|湖南・五県調査'][i])
  case 'judgment':if(i===3)return pick('after')?at('1927.05–06','长沙 · 衡山|Changsha · Hengshan|長沙・衡山'):at('1927.03','湖南 · 调查报告|Report on Hunan|湖南・調査報告')
   break
  case 'print':return i===0?at('1905','东京 · 印刷所|Print shop, Tokyo|東京・印刷所'):i===1?at('1904–20'):
    pick('empire')?at('1931.11','中国东北|Northeast China|中国東北部'):at('1905–20','东亚|East Asia|東アジア')
  case 'mill':return at(['1925.05.15','1925.05.30','1925.05–06'][i],
   ['上海 · 日资纱厂|Japanese-owned mill, Shanghai|上海・日系紡績工場','上海 · 公共租界|International Settlement, Shanghai|上海・共同租界','上海 · 纱厂|Mill, Shanghai|上海・紡績工場'][i])
  case 'border':return at(i===2?'1928.11':'1928.10')
  case 'practice':return i<2?at(['1925','1927 / 1930'][i],'湖南 · 乡村|Rural Hunan|湖南・農村'):at('1927 / 1937')
  case 'interview':return at('1937.10.25')
  case 'war':return i===0?at('1938.04.11','上海来电|Cable from Shanghai|上海発'):i===1?
    at('1938.05.21','东京来电|Cable from Tokyo|東京発'):at('1938.05–06','延安 · 讲演|Lecture, Yan’an|延安・講演')
  case 'stage':return at(i===2?'1942.05.23':'1942.05.02')
  case 'observer':return at(i===0?'1944':i===1?'1944.07.28':['1944.07.28','1944.09.04','1944.09.08'][pick('observed')])
  case 'talks':return at(['1945.10.10–12','1945.10.12','1945.10'][i])
  case 'land':return at('1948.02')
  case 'lights':return i===0?at('1925 / 1949','上海|Shanghai|上海'):i===1?at('1949.04','布告 · 工商与公职|Proclamation · Work|布告・職場'):at('1949.05')
 }
 return at(when)
}
const scrolls=new Map<string,number>()
const foot=([id,n]:Point)=>tables.cn[id]?.[n]?.[0]==='note'||includedNote(id,n)>=0
export function Frame({title,art,scene,children,kind='read',position='50%',decor='',at,top}:{
 title:Words;art?:string;scene?:ReactNode;children:ReactNode;kind?:'read'|'try'|'evidence'|'desk';position?:string;decor?:string;at?:Point;top?:ReactNode
}){
 const {visit,route,cue,t,read,open,sources,lang,choice}=useInk()
 const [date,place]=dateline(visit,route.cue,choice)
 const aid=at||cue.at,article=find(aid[0])!
 // Keep the historical question attached to the essay, even if a choice changes the excerpt.
 const work=cue.at[0],note=annotations[work]
 const primary=note&&!studies[work]&&!sketches[work]&&note.scene.startsWith(visit.id+'.')
 const first=primary&&note.scene===visit.id+'.'+route.cue
 const last=primary&&!visit.cues.slice(route.cue+1).some(q=>q.at[0]===work)
 const ref=useRef<HTMLDivElement>(null)
 const [wideText,expand]=useState(false)
 const viewLabel=t(wideText?'还原图文|Show picture|絵を表示':'展开文字|Expand text|文章を広げる')
 useLayoutEffect(()=>{
   const roll=ref.current!,key=visit.id+'/'+route.cue
   expand(false)
   roll.scrollTop=scrolls.get(key)||0
   let anchor:HTMLButtonElement|null=null, width=roll.clientWidth, height=roll.clientHeight
   // Opening the side map reflows the script. Remember the full-width position,
   // unless the reader scrolls or makes a different choice alongside the map.
   let settled=roll.scrollTop
   let beforeMap:{width:number;height:number;y:number}|undefined
   const save=()=>{
     if(!roll.clientWidth||roll.clientWidth!==width||roll.clientHeight!==height)return
     if(settled!==roll.scrollTop)beforeMap=undefined
     settled=roll.scrollTop
     scrolls.set(key,settled)
     if(anchor){
       const {top,bottom}=anchor.getBoundingClientRect(),pane=roll.getBoundingClientRect()
       if(top>=pane.bottom||bottom<=pane.top)anchor=null
     }
   }
   const remember=(event:MouseEvent)=>{
     beforeMap=undefined
     anchor=event.target instanceof Element?event.target.closest<HTMLButtonElement>('[data-pick] button'):null
   }
   // Keep the last choice under the reader's eyes through a rotation, including while the map is open.
   const resize=new ResizeObserver(()=>{
     if(!roll.clientWidth||!roll.clientHeight)return
     if(width===roll.clientWidth&&height===roll.clientHeight)return
     const side=roll.closest('#folio')?.hasAttribute('data-desk')
     if(side&&!beforeMap)beforeMap={width,height,y:settled}
     width=roll.clientWidth;height=roll.clientHeight
     if(!side&&beforeMap&&width===beforeMap.width&&height===beforeMap.height){
       roll.scrollTop=beforeMap.y
     }else if(anchor?.isConnected){
       const {top,bottom}=anchor.getBoundingClientRect(),pane=roll.getBoundingClientRect()
       if(bottom>pane.bottom-8)roll.scrollBy({top:bottom-pane.bottom+8,behavior:'instant'})
       else if(top<pane.top+8)roll.scrollBy({top:top-pane.top-8,behavior:'instant'})
     }
     if(!side)beforeMap=undefined
     settled=roll.scrollTop
     scrolls.set(key,settled)
   })
   resize.observe(roll)
   roll.addEventListener('click',remember,true)
   roll.addEventListener('scroll',save,{passive:true})
   return ()=>{resize.disconnect();roll.removeEventListener('scroll',save);roll.removeEventListener('click',remember,true)}
 },[route.cue])
 useLayoutEffect(()=>{
   const roll=ref.current!,foot=roll.parentElement!
   const sync=()=>{foot.dataset.more=String(roll.scrollHeight-roll.clientHeight-roll.scrollTop>10)}
   const resize=new ResizeObserver(sync)
   resize.observe(roll);resize.observe(roll.lastElementChild!);sync()
   roll.addEventListener('scroll',sync)
   return ()=>{resize.disconnect();roll.removeEventListener('scroll',sync)}
 },[route.cue])
 const tags={read:'编者叙述|Editorial account|編者の叙述',try:'设例推演|Illustrative model|仮定の例',evidence:'材料对读|Source comparison|史料の比較',desk:'试写|Writing desk|試し書き'}
 return <section className={'frame '+decor} data-wide={wideText||undefined} data-step={route.cue} data-work-id={aid[0]} data-passage={aid[1]}>
  <div className="panorama">
   {art!==''&&<img className="wood" src={plate(art||visit.art)} style={{objectPosition:position}} alt={t(visit.lead)} draggable="false"/>}
   {scene}
   {art!==''&&<span className="made">{t('木刻想象图|Imagined woodcut|創作版画')}</span>}
  </div>
  <div className="script paper">
   <div className="script-roll" aria-label={t(title)} role="region" ref={ref} tabIndex={0}>
    <div className="rubric"><span>{date}</span><span>{t(place)}</span></div>
    <div key={route.cue} className="frame-body">
     {top}
     <h1>{t(title)}</h1>
     <div className="subline"><i/>{t(tags[kind])}<span> / </span>{num(route.cue+1)}　{t(cue.name)}</div>
     {first&&<Occasion id={work}/>}
     {children}
     {last&&<><OccasionEnd id={work}/>
      <Passage id={work} n={note.focus[0]}>{t(note.focus[1])}</Passage>
      {note.contextNote&&<Passage id={work} n={note.contextNote[0]}>{t(note.contextNote[1])}</Passage>}</>}
    </div>
   </div>

   <div className="frame-print">
    <button className="read-this" onClick={()=>read(...aid,true)} title={t(article.titles)}>
     <BookOpen/><span><small>{t(bookIntroduction(...aid)?'读题解|Editors’ note|解題へ':foot(aid)?'读编注|Edition note|編者注':'读原段|In the text|本文へ')}　·　§ {aid[1]+1}{lang!=='zh'?'　'+t('译稿|Draft|試訳'):''}</small><b>{t(article.titles)}</b></span><ArrowRight/>
    </button>
    <div className="roll-more"><button type="button" onClick={()=>ref.current?.scrollBy({top:ref.current.clientHeight*.72,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'})} aria-label={t('向下读本幕|Read further in this scene|この場面の続きを読む')}>↓</button></div>
    <button className="icon expand-text" title={viewLabel} aria-label={viewLabel} aria-expanded={wideText} onClick={()=>expand(!wideText)}>{wideText?<PanelTopOpen/>:<PanelTopClose/>}</button>
    <button className="icon" title={t('本幕出处|Scene sources|この場面の出典')} onClick={()=>sources(aid)}><ScrollText/></button>
   </div>
  </div>
 </section>
}
export function ExtraSources({name}:{name:string}){
 const {t}=useInk()
 return <>{extraReading[name]?.map(k=>{
  const [url,title]=further[k]
  return <a key={k} className="cite" href={url} target="_blank" rel="noreferrer">{t(title)} <ArrowUpRight size={14}/></a>
 })}</>
}
export function Cite({k}:{k:Ref}){
 const {t}=useInk()
 const [url,name]=sourceBook[k]
 return <a className="cite" href={url} target="_blank" rel="noreferrer">{t(name)} <ArrowUpRight size={14}/></a>
}
export function Passage({n,id=report,children}:{n:number;id?:string;children:ReactNode}){
 const {read,cue}=useInk()
 return <button className="inline-ref" data-book-intro={bookIntroduction(id,n)?n:undefined} onClick={()=>read(id,n,true)}>{children}<span>{id!==cue.at[0]&&('ⅠⅡⅢⅣ'[Number(id[1])-1]+' · '+id.slice(3)+' ')}§ {n+1}</span><ArrowUpRight/></button>
}
export function Quote({words,at}:{words:string;at?:Point}){
 const {t,cue,read,lang}=useInk()
 const aid=at||cue.at
 if(!zh(...aid).includes(words.split('|')[0]))throw new Error('Check excerpt: '+aid.join('/')+words)
 return <button className="pullquote" onClick={()=>read(...aid,true)}>
  <span>{t(words)}</span><small>{t(bookIntroduction(...aid)?'原书题解|Editors’ note · Draft|原書の解題・試訳':foot(aid)?'编者注|Edition note · Draft|編者注・試訳':'原文|Working translation|試訳')}　§ {aid[1]+1} <ArrowUpRight/></small>
 </button>
}
export function Choice({id,labels,initial=0,then,vertical=false}:{
 id:string;labels:Words[];initial?:number;then?:(k:number)=>void;vertical?:boolean
}){
 const {t,choice,setChoice}=useInk()
 return <div className={vertical?'choices list':'choices'} data-pick={id}>{labels.map((s,i)=>
 <button key={i} aria-pressed={choice(id,initial)===i} onClick={()=>{setChoice(id,i);then?.(i)}}>{t(s)}</button>)}</div>
}
export function Write({id,label,placeholder,rows=3}:{id:string;label:Words;placeholder?:Words;rows?:number}){
 const {t,mem,draft}=useInk()
 return <label className="write">{t(label)}
 <textarea value={mem.drafts[id]||''} placeholder={placeholder?t(placeholder):undefined} onChange={e=>draft(id,e.target.value)} maxLength={6000} rows={rows}/></label>
}
export function MapLink({children}:{children?:ReactNode}){
 const {open,t}=useInk()
 return <button className="inline-ref" onClick={()=>open('map')}><MapIcon/>{children??t('摊开时局图|Open map|地図を開く')}</button>
}
export function Step({to,children}:{to:number;children:ReactNode}){
 const {seek}=useInk()
 return <button className="action" onClick={()=>seek(to)}>{children}<ArrowRight/></button>
}
