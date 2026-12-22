import {useEffect,useLayoutEffect,useRef,useState,useMemo,Fragment,type CSSProperties} from 'react'
import {ArrowLeft,ArrowRight,ArrowUpRight,Bookmark,BookmarkCheck,BookOpen,ChevronDown,ChevronRight,CornerUpLeft,FileText,List,Map as MapIcon,Minus,NotebookPen,Plus,Search,Settings2,Square,Volume2,ScrollText} from 'lucide-react'
import {type Lang,type Block,passage,tables,num,locales,vol,linkKey,issued,find} from '../src/book'
import {splitMarkers,numberOf,noteTitle,includedNote,noteRange,endnotes,hasVariants,variantText,uncertainText,matchedText} from '../src/references'
import {readingBreaks} from '../src/readingBreaks'
import {vocabulary} from '../src/context'
import {ui} from '../src/edition'
import {plate,atText,useInk,zh,sceneFor,isNoteMarker,type Column,type NoteVariant} from './model'
import {trail,nearby,safe,report,type Point} from './catalog'
import {preface} from './preface'
import {Fold} from './Fold'
import {Sketch,SketchLink,sketches} from './Sketches'
import {studies} from './studies'
import {Study,StudyBack} from './Study'
import './fold.css'
import {cut} from './Cabinet'

type Offset={at:number;f:number;text?:Column}
function voiceLabel(l:Lang){return l==='zh'?'本机未找到中文朗读声音。':l==='ja'?'この端末に日本語の音声がありません。':'No local English voice on this device.'}
function useVoice(id:string,l:Lang){
 const {notify,t}=useInk()
 const [speaking,set]=useState(-1)
 const voice=useRef<SpeechSynthesisUtterance|null>(null)
 function end(){
   if(voice.current){voice.current=null;window.speechSynthesis?.cancel()}
   set(-1)
 }
 function start(n:number){
   end()
   const synth=window.speechSynthesis
   const v=synth?.getVoices().find(x=>x.localService&&x.lang.toLowerCase().startsWith(l))
   if(!v){notify(voiceLabel(l));return}
   const q=new SpeechSynthesisUtterance(passage(id,n,l))
   voice.current=q;q.voice=v;q.lang=v.lang;q.rate=.98
   q.onend=()=>{if(voice.current===q){voice.current=null;set(-1)}}
   q.onerror=()=>{if(voice.current===q){voice.current=null;set(-1);notify(voiceLabel(l))}}
   synth.speak(q);set(n)
 }
 useEffect(()=>{window.speechSynthesis?.getVoices();return end},[id,l])
 return {speaking,play:(at:number)=>speaking===-1?start(at):end()}
}
function bodyText(id:string,i:number,l:Lang,soft:boolean,see:(n:number,variant?:NoteVariant)=>void,refIndex:ReturnType<typeof endnotes>){
 const [kind]=tables.cn[id][i],text=passage(id,i,l)
 const parts=soft&&kind!=='h'?readingBreaks(text,l):[text]
 const counts:Record<number,number>={}
 return parts.map((p,z)=><span className="sentence" key={z}>{kind==='note'||includedNote(id,i)>=0?p:p.split(splitMarkers).map((part,j)=>{
   if(!(j%2)||!isNoteMarker(id,part))return part
   const n=numberOf(part),ref=refIndex(i,n,counts[n]||0)
   counts[n]=(counts[n]||0)+1
   return <button className="foot-ref" key={j} title={ref.index<0?part+' · '+uncertainText[['zh','en','ja'].indexOf(l)]:String(n)} data-match={ref.index<0?'missing':ref.changed?'shifted':'same'} onClick={()=>see(ref.index,ref.changed||ref.index<0?{printed:part,missing:ref.index<0}:undefined)}>{part}</button>
 })}</span>)
}
function EditionDetail({id,n}:{id:string;n:number}){
 const {t,examine}=useInk()
 if(id==='v2-10'&&n===29)return <aside className="edition-detail">
   {t('校读　底本此处作“遵议会议”。英、日译文依前后两段作“遵义会议”。|Textual note　The Chinese copy prints 遵议会议 here. Both translations follow the preceding and following paragraphs, which read 遵义会议 (Zunyi Conference).|校記　底本のこの箇所は「遵议会议」。訳文は前後の段落に従い「遵義会議」とした。')}{' '}
   <button onClick={()=>examine([id,52])}>{t('对照本篇编注〔8〕|Compare endnote 8|本篇の注〔8〕を読む')}</button>
 </aside>
 if(id==='v3-09'&&n===8)return <aside className="edition-detail">
   {t('校读　“因跳踉大㘎”的末字，底本用了旧字码。本版显示为“㘎”，意为虎吼。|Textual note　An older character code in the fable is shown here as 㘎, the roar of the tiger.|校記　「因跳踉大㘎」の末字は古い文字コードで記録されている。ここでは虎のほえる声を表す「㘎」を表示した。')}{' '}
   <a href="https://www.shidianguji.com/book/SBCK148/chapter/1kru68ox13hgb" target="_blank" rel="noopener noreferrer">{t('参看《柳宗元集》|Compare Liu Zongyuan’s text|『柳宗元集』を参照')} ↗</a>
 </aside>
 return null
}
// A swipe across a long work must make one history entry, even if it crosses a hundred paragraphs.
function PositionControl({max}:{max:number}){
 const {line,article,lang,t,read,open}=useInk()
 const holding=useRef<number|null>(null)
 const pending=useRef<number|null>(null)
 const [shown,preview]=useState<number|null>(null)
 const target=shown??line
 const pct=Math.round(100*target/Math.max(1,max))
 const finish=(go:boolean,id?:number)=>{
   if(holding.current===null||id!==undefined&&holding.current!==id)return
   holding.current=null
   const at=pending.current
   pending.current=null
   preview(null)
   if(go&&at!==null&&at!==line)read(article.id,at,true)
 }
 const excerpt=shown!==null?cut(atText([article.id,target],lang),'',lang==='en'?90:48):''
 return <>
   {shown!==null&&<output className="passage-preview"><b>§ {target+1}</b> {excerpt}</output>}
   <input type="range" aria-label={t('段落定位|Passage|段落')} aria-valuetext={'§ '+(target+1)+' / '+(max+1)} value={target} max={max} min={0}
     onPointerDown={e=>{
       if(!e.isPrimary||e.button!==0){e.preventDefault();return}
       holding.current=e.pointerId
       pending.current=null
     }}
     onChange={e=>{
       const at=+e.target.value
       if(holding.current===null){read(article.id,at,true);return}
       pending.current=at;preview(at)
     }}
     onPointerUp={e=>finish(true,e.pointerId)} onLostPointerCapture={e=>finish(true,e.pointerId)}
     onPointerCancel={e=>finish(false,e.pointerId)} onBlur={()=>finish(false)}
     onKeyDown={e=>{if(e.key==='Escape')finish(false)}}/>
   <button className="count" onClick={()=>open('outline')}>§ {target+1} / {max+1}　{pct}%</button>
 </>
}
export function Reader(){
 const {t,article:a,mem,lang:l,open,drawer,read,route,enter,back,visit,toggleMark,examine,line,focus,sources}=useInk()
 const id=a.id,blocks=tables.cn[id],idx=tables.meta.indexOf(a),max=blocks.length-1
 const pairL=l==='zh'?(mem.decisions.pair===1?'ja':'en'):'zh'
 const scroll=useRef<HTMLDivElement>(null)
 const content=useRef<HTMLElement>(null)
 const rows=useRef<Array<HTMLElement|null>>([])
 const anchor=useRef<Offset>({at:route.at,f:route.fraction,text:route.column})
 const old=useRef<RouteKey|null>(null)
 type RouteKey=typeof route
 const positioned=useRef(-1)
 const offset=26
 const {speaking,play}=useVoice(id,l)
 const guide=preface(a), sketch=sketches[id],study=studies[id]
 const [expandedStudy,setExpandedStudy]=useState(false)
 const toc=useMemo(()=>blocks.flatMap(([kind],n)=>kind==='h'?[n]:[]),[id])
 const refIndex=useMemo(()=>endnotes(id,blocks),[id])
 const readlines=useMemo(()=>blocks.map(([kind,raw],n)=>{
   const foot=kind==='note'||includedNote(id,n)>=0
   const entry=nearby(id,n)
   const see=(target:number,issue?:NoteVariant)=>examine([id,target<0?n:target],issue)
   const m=mem.marks[linkKey(id,n)]
   return <section key={n} ref={el=>{rows.current[n]=el}} data-block={n} className={'text-block'+(foot?' foot':'')+(kind==='h'?' heading':'')+(route.at===n&&n?' located':'')}>
    <button className={'number'+(m?' marked':'')} aria-label={t(ui.note)+' '+(n+1)} onClick={()=>examine([id,n])}>{m?.favorite?<BookmarkCheck/>:m?.note?<NotebookPen/>:n+1}</button>
    <div className="cols">
     <div className="lang-block" lang={locales[l]}>{bodyText(id,n,l,mem.breaks,see,refIndex)}</div>
     {mem.dual&&<div className="lang-block parallel" lang={locales[pairL]}>{bodyText(id,n,pairL,mem.breaks,see,refIndex)}</div>}
    </div>
    {((id==='v2-10'&&n===29)||(id==='v3-09'&&n===8))&&<EditionDetail id={id} n={n}/>}
    {sketch?.at===n&&<Sketch spec={sketch}/>}
    {study?.sources.some(([i])=>i===n)&&<StudyBack spec={study}/>}
    {m?.note&&<button className="memo" onClick={()=>examine([id,n])}><NotebookPen/> {cut(m.note,'',94)}</button>}
    {!!entry.length&&<div className="inset">{entry.map(({visit:k,step})=><button key={k} data-walk={trail[k].id} onClick={()=>enter(k,step,n)}>
     <img loading="lazy" width="52" height="34" src={plate(trail[k].art)} alt=""/>
     <span>{t(trail[k].name)}<small>{t(trail[k].where)}　·　{trail[k].when}</small></span><ArrowUpRight/>
    </button>)}</div>}
   </section>
 }),[id,l,mem.breaks,mem.dual,pairL,mem.marks,route.at])
 function update(){
   const x=scroll.current
   if(!x||Math.abs(x.scrollTop-positioned.current)<.25||!x.clientWidth||!rows.current[0])return
   positioned.current=x.scrollTop
   const origin=x.getBoundingClientRect().top+offset
   let lo=0,hi=max
   while(lo<hi){
    const mid=Math.ceil((lo+hi)/2)
    if((rows.current[mid]?.getBoundingClientRect().top||0)<=origin+.5)lo=mid
    else hi=mid-1
   }
   const node=rows.current[lo]!,bounds=node.getBoundingClientRect()
   const f=x.scrollTop<2?0:safe((origin-bounds.top)/bounds.height)
   if(lo===0&&origin<bounds.top){
     const limit=x.scrollTop+bounds.top-origin
     anchor.current={at:0,f:limit>0?-safe(x.scrollTop/limit):0}
   }else{
     anchor.current={at:lo,f:f||.0001}
     for(const column of node.querySelectorAll<HTMLElement>('.lang-block')){
       const {top,bottom,height}=column.getBoundingClientRect()
       if(origin>=top&&origin<bottom){
         anchor.current.text={language:column.lang,fraction:safe((origin-top)/height)}
         break
       }
     }
   }
   focus(lo,anchor.current.f,anchor.current.text)
 }
 function restore(){
   const x=scroll.current
   if(!x||!x.clientWidth)return
   const {at,f}=anchor.current,el=rows.current[at]
   if(!el)return
   // Compare actual offsets instead of swallowing every scroll until the next animation frame.
   const r=el.getBoundingClientRect()
   const lineTop=x.scrollTop+r.top-x.getBoundingClientRect().top-offset
   const text=anchor.current.text
   const column=text&&(el.querySelector<HTMLElement>('.lang-block[lang="'+text.language+'"]')||el.querySelector<HTMLElement>('.lang-block'))
   if(column&&text){
     const bounds=column.getBoundingClientRect()
     x.scrollTop=lineTop+(bounds.top-r.top)+text.fraction*bounds.height
   }else x.scrollTop=at===0&&f<=0?-f*lineTop:lineTop+f*r.height
   positioned.current=x.scrollTop
 }
 useLayoutEffect(()=>{
   if(old.current!==route){anchor.current={at:route.at,f:route.fraction,text:route.column};old.current=route}
   restore()
 },[route,l,drawer,mem.dual,mem.size,mem.breaks,pairL,mem.marks])
 useLayoutEffect(()=>{
   const obs=new ResizeObserver(restore)
   obs.observe(content.current!)
   obs.observe(scroll.current!)
   const onScroll=()=>{
    if(!scroll.current?.clientWidth)return
    update()
   }
   const s=scroll.current!
   s.addEventListener('scroll',onScroll,{passive:true})
   document.addEventListener('pointerdown',onScroll,true)
   return ()=>{obs.disconnect();s.removeEventListener('scroll',onScroll);document.removeEventListener('pointerdown',onScroll,true)}
 },[id])
 const fav=!!mem.marks[linkKey(id,line)]?.favorite
 const title=[...toc].reverse().find(n=>n<=line)
 const contained=includedNote(id,line)
 const noteRef=blocks[contained>=0?contained:line]
 const noteId=noteRef?.[0]==='note'?noteRef[1].match(/^〔(\d+)〕/u)?.[1]:undefined
 const where=[['I','II','III','IV'][a.vol-1]+' · '+num(a.order),a.date.slice(0,4),noteRef?.[0]==='note'?t('编注|Note|編注')+(noteId?' '+noteId:''):''].filter(Boolean).join('  ·  ')
 const sceneCaption=t(mem.moments[visit.id]!==undefined?'上次|Last|前回':'相关|Related|関連')+' '+num(route.visit+1)
 const related=trail[guide.scene]
 const previous=tables.meta[idx-1],next=tables.meta[idx+1]
 return <div id="reader" data-article={id} data-dual={mem.dual} data-stock={mem.paper} style={{'--pt':mem.size+'px'} as CSSProperties}>
  <nav className="book-head">
   <button className="toc-btn" onClick={()=>open('outline')} aria-pressed={drawer==='outline'}><List/><span className="pocket"><small>{where}</small><b>{t(a.titles)}</b></span><span className="chapter-tab">{title!==undefined?atText([id,title],l):t(a.titles)}</span><ChevronDown/></button>
   <div>
    <button title={t(fav?ui.unmark:ui.mark)} aria-pressed={fav} onClick={()=>toggleMark(id,line)}>{fav?<BookmarkCheck/>:<Bookmark/>}</button>
    <button title={t(ui.note)} data-pen onClick={()=>examine([id,line])}><NotebookPen/></button>
    <button title={t(speaking<0?'朗读当前段|Read this passage aloud|この段落を朗読':'停止|Stop|停止')} aria-pressed={speaking>=0} onClick={()=>play(line)}>{speaking<0?<Volume2/>:<Square/>}</button>
    <button title={t('排版与对照|Type & parallel text|組版と対訳')} data-settings aria-pressed={drawer==='settings'} onClick={()=>open('settings')}><Settings2/></button>
    <button title={t('出处|Sources|出典')} data-source onClick={()=>sources()}><ScrollText/></button>
   </div>
  </nav>
  <div id="pages" ref={scroll} tabIndex={0} aria-label={t(a.titles)}>
   <article ref={content} className="bound">
    <header className="front">
     <div className="front-meta">{vol(a.vol,l)}　/　{num(a.order)}　　 {issued(a.date,l)}</div>
     <h1>{t(a.titles)}</h1>
     {l!=='zh'&&<p className="draft">{t(ui.translation)}</p>}
     <div className="orientation">
      <div>
       <small>{t('编者按　·　时代背景|Editor’s note · Setting|編者より・時代背景')}</small>
       <p>{t(guide.text)}</p>
       <div><button onClick={()=>open('map')}><MapIcon/>{t('时局图|Map|地図')}</button>
       <button onClick={()=>open('outline')}><Search/>{t('查词与目录|Terms & outline|用語と目次')}</button>
       {sketch&&<SketchLink spec={sketch}/>}
       {id===report&&<button onClick={()=>open('fourteen')}>{t('十四件大事|14 measures|十四項目')}</button>}</div>
      </div>
      <button className="front-scene" onClick={()=>enter(guide.scene,guide.step)}>
       <img width="220" height="138" src={plate(related.art)} alt=""/>
       <span>{t(guide.related?'现场|Scene|場面':'参照|Related|参照')}　{t(related.name)} <ArrowUpRight/></span>
      </button>
     </div>
     {hasVariants(id)&&<p className="draft">{t(variantText)}</p>}
     {study&&<Study spec={study} onExpanded={setExpandedStudy}/>}
     <Fold key={a.id} pair={guide.pair}/>
    </header>
    {readlines}
    <footer className="colophon">
     <button onClick={()=>sources()} className="link"><ScrollText/>{t(ui.from)}</button>
     <div>{previous&&<button onClick={()=>read(previous.id,0)}><ArrowLeft/>{t(previous.titles)}</button>}
      {next?<button onClick={()=>read(next.id,0)}>{t(next.titles)}<ArrowRight/></button>:<button onClick={()=>enter(trail.length-1,2)}>{t(trail[trail.length-1].name)}<ArrowRight/></button>}</div>
    </footer>
   </article>
   <div className="after-book"/>
  </div>
  <nav className="book-foot">
   {study&&expandedStudy?<StudyBack spec={study} bar/>:<button data-back onClick={back} aria-label={sceneCaption+' · '+t(visit.name)} title={t(mem.moments[visit.id]!==undefined?'上次行程|Last scene|前の場面':'相关现场|Related scene|関連場面')+' · '+t(visit.name)}><CornerUpLeft/><span className="scene-short">{sceneCaption}</span><span className="scene-long">{t(visit.name)}</span></button>}
   <button className="first" onClick={()=>read(id,0)}>{t('篇首|Top|冒頭')}</button>
   <PositionControl max={max}/>

  </nav>
 </div>
}
function CitationCheck({id,line,issue}:{id:string;line:number;issue:NoteVariant}){
 const {t,read}=useInk()
 const first=tables.cn[id].findIndex(b=>b[0]==='note')
 const marker=zh(id,line).match(splitMarkers)?.[0]||''
 const explanation=id==='v1-15'?
  '这段把几件事接着写，十二月决议后连排两个注号，八月致国民党书后连排三个。篇末同号的注讲的是别件事。|There are two markers after the December resolution and three after the August letter. An endnote with the same number discusses a different event.|十二月決議の後に二つ、八月の国民党宛書簡の後に三つの注番号が並ぶ。巻末の同番号の注は別の出来事を扱う。':
  numberOf(issue.printed)===35?
  '正文说到抗日和团结。翻到篇末，第三十五注讲的是出国留学。两头说的事对不上。|The paragraph concerns resistance and unity. Endnote 35 discusses studying abroad. The subjects do not match.|本文は抗日と団結を論じるが、末尾の注35は海外留学について述べている。内容が合わない。':
  '这里说到对民族资产阶级的政策。本篇注释到第三十五条为止。|This passage deals with policy towards the national bourgeoisie. The notes in this copy stop at 35.|民族資産階級に対する政策を述べた箇所。この底本の注は35で終わる。'
 return <aside className="citation-check" data-status={issue.missing?'missing':'shifted'}>
   <b>{t('正文|Text|本文')} {issue.printed}{issue.missing?' · '+t('对应未定|Unresolved|対応未確定'):' → '+t('篇末|Endnote|末尾')+' '+marker}</b>
   <p>{t(issue.missing?explanation:matchedText)}</p>
   {issue.missing&&first>=0&&<button className="link" data-notes-start onClick={()=>read(id,first)}>{t('查本篇全部注释|See all endnotes|本文の注を一覧する')} <ArrowUpRight/></button>}
 </aside>
}
export function Note(){
 const {t,note,variant,route,lang,read,toggleMark,mem,open}=useInk()
 const [id,n]=note,article=find(id)!,m=mem.marks[linkKey(id,n)]
 const text=noteRange(id,n)
 return <>
  <div className="eyebrow">{vol(article.vol,lang)}　·　§ {n+1}</div><h3>{t(article.titles)}</h3>
  {variant&&<CitationCheck id={id} line={n} issue={variant}/>}
  <div className="actions">
   <button className="link" onClick={()=>toggleMark(id,n)}>{m?.favorite?<BookmarkCheck/>:<Bookmark/>}{t(m?.favorite?ui.unmark:ui.mark)}</button>
   <button className="link" onClick={()=>read(id,n,true)}><BookOpen/>{t(ui.locate)}</button>
  </div>
  <label className="write">{t('批注 · 自动保存|Annotation · autosaved|メモ・自動保存')}
   <textarea rows={3} value={m?.note||''} maxLength={8000} onChange={e=>toggleMark(id,n,{note:e.target.value})}/></label>
  <div className="note-extract">
   {text.map(k=><Fragment key={k}><p lang={locales[lang]}>{atText([id,k],lang)}</p>
   {lang!=='zh'&&<p lang="zh-CN">{zh(id,k)}</p>}</Fragment>)}
  </div>
  <EditionDetail id={id} n={n}/>
  <button className="link" onClick={()=>open('journal')}>{t('全部手记|All notes|全ノート')} <ArrowRight/></button>
 </>
}
export function Settings(){
 const {mem,patch,lang,t,setChoice}=useInk()
 return <div className="settings">
  <div><b>{t('字号|Type size|文字の大きさ')}</b>
   <div className="line"><button aria-label={t('缩小字号|Smaller type|文字を小さく')} disabled={mem.size<=16} onClick={()=>patch({size:mem.size-1})}><Minus/></button>
   <span>{mem.size} px</span>
   <button aria-label={t('放大字号|Larger type|文字を大きく')} disabled={mem.size>=32} onClick={()=>patch({size:mem.size+1})}><Plus/></button></div>
  </div>
  <div><b>{t('纸色|Page colour|紙色')}</b>
   <div className="line">{(['cream','white','night'] as const).map((p,i)=><button key={i} onClick={()=>patch({paper:p})} aria-pressed={mem.paper===p}>{t(['米色|Warm|生成り','白纸|White|白紙','夜读|Dark|夜'][i])}</button>)}</div>
  </div>
  <label><input type="checkbox" checked={mem.breaks} onChange={()=>patch({breaks:!mem.breaks})}/>{t('长段分行|Space long passages|長い段落を分ける')}</label>
  <label><input type="checkbox" checked={mem.dual} onChange={()=>patch({dual:!mem.dual})}/>{t('双语对读|Parallel text|対訳を表示')}</label>
  {lang==='zh'&&mem.dual&&<div className="line">{['English','日本語'].map((n,i)=><button key={n} aria-pressed={(mem.decisions.pair||0)===i} onClick={()=>setChoice('pair',i)}>{n}</button>)}</div>}
  <p className="micro">{t(ui.translation)}</p>
  <p className="micro">{t('朗读只用浏览器已安装的本机声音，按段播放。|Read-aloud uses installed local voices, one passage at a time.|朗読には端末の音声だけを使い、一段落ずつ再生します。')}</p>
 </div>
}
let lastId='',lastSearch=''
export function Outline(){
 const {t,lang,article,read,line,open}=useInk()
 const id=article.id,blocks=tables.cn[id]
 const [value,put]=useState(lastId===id?lastSearch:'')
 const [terms,showTerms]=useState(false)
 const q=value.trim().toLowerCase()
 const words=useMemo(()=>vocabulary(article),[id])
 const heads=blocks.flatMap(([kind],n)=>kind==='h'?[n]:[])
 const [start,set]=useState(String(line+1))
 const rows=q?blocks.flatMap(([,s],n)=>s.toLowerCase().includes(q)||atText([id,n],lang).toLowerCase().includes(q)?[n]:[]):heads.length?Array.from(new Set([0,...heads])):blocks.flatMap((b,n)=>n%8===0||b[0]==='note'&&blocks[n-1]?.[0]!=='note'?[n]:[])
 return <div className="outline">
  <h3>{t(article.titles)}</h3>
  <div className="fields"><Search/><input type="search" placeholder={t('在本篇查找|Find in this work|この篇を検索')} value={value} onChange={e=>{lastId=id;lastSearch=e.target.value;put(lastSearch);showTerms(false)}}/></div>
  <div className="tools-row">
   <form onSubmit={e=>{e.preventDefault();read(id,safe(Math.floor(+start)-1,0,blocks.length-1),true)}}>§ <input aria-label={t(ui.paragraph)} type="number" min={1} max={blocks.length} value={start} onChange={e=>set(e.target.value)}/> / {blocks.length}<button aria-label={t('跳到该段|Go to passage|指定した段落へ')}><ArrowRight/></button></form>
   {!!words.length&&<button onClick={()=>showTerms(!terms)}>{t(terms?'目录|Contents|目次':'名词小注|Key terms|用語注')}　{terms?'':words.length}</button>}
   {id===report&&<button onClick={()=>open('fourteen')}>{t('十四件大事|14 measures|十四項目')}</button>}
  </div>
  {terms?words.map(w=><button key={w.aliases} className="item" onClick={()=>read(id,w.at,true)}><b>{t(w.name)}　§ {w.at+1}</b><p>{t(w.definition)}</p></button>):<>
   {q&&<p className="micro">{t('匹配的段落|Matching passages|該当する段落')}　{rows.length}</p>}
   {rows.map(n=>{
    const s=atText([id,n],lang)
    return <button className="heading-link" key={n} onClick={()=>read(id,n,true)} aria-current={line===n?'true':undefined}>
     <small>{n+1}</small><span>{cut(q&&!s.toLowerCase().includes(q)?zh(id,n):s,q,lang==='en'?104:52)}</span><ChevronRight/></button>
   })}
  </>}
 </div>
}
