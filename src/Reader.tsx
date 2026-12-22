import React,{useEffect,useLayoutEffect,useMemo,useRef,useState} from 'react'
import {ArrowLeft,ArrowRight,ArrowUp,ArrowUpRight,Bookmark,BookOpenText,Check,ChevronLeft,ChevronRight,Compass,FileText,Highlighter,Languages,List,MapPin,Minus,NotebookPen,Plus,Search,Settings2,Square,Volume2} from 'lucide-react'
import {go,linkKey,num,issued,vol,languages,locales,read,tables,find,passage,loadTranslation,type Saved,type Lang} from './book'
import {storyOf,ui,L} from './edition'
import {useBook,Sheet,IconBtn} from './common'

import {Margin} from './Margin'
import {doorways,starts} from './marks'
import {fromText} from './wayback'
import {stepAt,journey} from './Journey'
import {readingBreaks} from './readingBreaks'
import {Primer,Prompt,primerTitle} from './Primer'
import {splitMarkers,numberOf,noteTitle,includedNote,noteRange,endnotes,hasVariants,variantText,uncertainText,matchedText} from './references'
const tocNames=L('篇内目录|In this work|この篇の目次')
const where=L('阅读位置|Reading position|現在の位置')
const settings=L('阅读设置|Reading settings|表示設定')
const listen=L('从此段朗读|Read aloud from here|ここから読み上げ')
const speechUnavailable=L('当前设备没有该语言的本地朗读声音。|This device has no local voice for this language.|この言語のローカル音声が見つかりません。')
const searchText=L('在本篇中查找|Find in this text|本文中を検索')

function useSpeech(l:Lang,id:string,jump:(p:number)=>void){
 const [playing,speak]=useState<number|null>(null)
 const [voices,setVoices]=useState<SpeechSynthesisVoice[]>([])
 const token=useRef(0)
 const {t,toast}=useBook()
 const stop=()=>{token.current++;if(playing!==null)window.speechSynthesis?.cancel();speak(null)}
 useEffect(()=>{
  if(!window.speechSynthesis)return
  const update=()=>setVoices(window.speechSynthesis.getVoices().filter(v=>v.localService&&v.lang.startsWith(l)))
  update()
  window.speechSynthesis.addEventListener('voiceschanged',update)
  return ()=>{window.speechSynthesis.removeEventListener('voiceschanged',update);if(token.current)window.speechSynthesis.cancel();token.current++;speak(null)}
 },[l,id])
 const play=(from:number)=>{
  if(!voices.length){toast(t(speechUnavailable));return}
  if(playing!==null){stop();return}
  const key=++token.current
  function say(i:number,q?:string[]){
    if(key!==token.current)return
    if(i>=tables.cn[id].length){speak(null);return}
    const chunks=q||passage(id,i,l).match(/[^。！？!?；;.\n]+[。！？!?；;.]*|[。！？!?；;.]+/g)||[]
    if(!q){speak(i);jump(i)}
    const x=chunks.shift()
    if(x===undefined){say(i+1);return}
    const u=new SpeechSynthesisUtterance(x)
    u.lang=locales[l];u.voice=voices.find(v=>v.lang===locales[l])||voices[0];u.rate=.93
    u.onend=()=>say(i,chunks)
    u.onerror=()=>{if(key===token.current){speak(null);toast(t(speechUnavailable))}}
    window.speechSynthesis.speak(u)
  }
  say(from)
 }
 return {playing,play,stop,available:voices.length>0}
}

export default function Reader({id,start}:{id:string;start:string}){
 const {user,set,t,about,toast,langSwitch}=useBook(),l=user.lang
 const a=find(id)!,s=storyOf(id),blocks=tables.cn[id]
 const enter=starts[id],paths=doorways[id]
 const origin=location.hash.slice(1).split('/').slice(3).join('/')
 const homeward=/^(?:home|scene|thread|village|atlas|crossing|dispatch|journal)(?:\/[\w-]+){0,2}$/.test(origin)?origin:''
 const label=homeward==='journal'?L('回手记|Back to notebook|手記に戻る'):homeward==='home'?L('首页|Home|ホーム'):homeward==='atlas'||homeward.startsWith('atlas/')?L('地图|Map|地図'):L('回现场|Return|現場へ')
 const which=stepAt(homeward),backTitle=journey[which]?.name
 const max=blocks.length-1
 const safe=(x:number)=>Math.min(max,Math.max(0,Math.round(x)||0))
 const initial=()=>safe(start===''?(user.spots[id]?.line||0):+start)
 const [line,point]=useState(initial), [hot,light]=useState<number|null>(null)
 const [mode,show]=useState<''|'toc'|'settings'|'primer'|'note'|'endnote'|'search'>('')
 const [focus,pick]=useState(initial),[note,draft]=useState(''),[q,search]=useState('')
 const [parallel,compare]=useState<Lang>(l==='ja'?'ja':'en')
 const [linked,link]=useState({n:0,index:0,changed:false})
 const heading=useRef<HTMLDivElement>(null), nodes=useRef<(HTMLElement|null)[]>([])
 const last=useRef(line),old=useRef(user.spots)
 const timer=useRef(0),previous=useRef(-1)
 const toc=useMemo(()=>blocks.map(([kind],i)=>kind==='h'||(id==='v1-02'&&[11,13,15].includes(i))?i:-1).filter(i=>i>=0),[id])
 const noteStart=blocks.findIndex(b=>noteTitle(b[1]))
 const titles=toc.length>1?toc:blocks.map((_,i)=>i).filter(i=>i===0||i%5===0&&(noteStart<0||i<noteStart)||i===noteStart)
 const section=titles.filter(i=>i<=line).pop()??-1
 const refIndex=useMemo(()=>endnotes(id,blocks),[id])
 const pair=user.paired
 const mainL=l,pairL=l==='zh'?parallel:'zh'
 const [,render]=useState(0)
 const ready=l==='zh'?(!pair||!!tables[parallel as 'en'|'ja'][id]):!!tables[l][id]
 const progress=max?Math.round(100*line/max):0
 const noteKey=linkKey(id,focus)
 const annotation=user.marks[noteKey]
 const move=(num:number,highlight=true)=>{
   const i=safe(num)
   last.current=i;point(i);light(highlight?i:null)
   if(i===0&&!highlight){window.scrollTo(0,0);return}
   const e=nodes.current[i],head=heading.current
   if(e&&head){
     const y=e.getBoundingClientRect().top+window.scrollY-head.offsetHeight-22
     window.scrollTo({top:Math.max(0,y),behavior:'instant'})
   }
 }
 const voice=useSpeech(l,id,move)
 const jump=(i:number)=>{show('');requestAnimationFrame(()=>move(i))}
 const edit=(i:number)=>{pick(i);draft(user.marks[linkKey(id,i)]?.note||'');show('note')}
 const save=(i:number,update:Partial<Saved>)=>{
    const key=linkKey(id,i),marks={...user.marks}
    const row={...(marks[key]||{id,line:i,favorite:false,note:''}),...update,when:Date.now()}
    if(!row.note&&!row.favorite)delete marks[key]
    else marks[key]=row
    set({marks});show('')
    toast(t(!row.note&&!row.favorite?L('已移除|Removed|削除しました'):ui.saved))
 }
 useEffect(()=>{
   if(l==='zh'&&pair)loadTranslation(parallel).then(()=>render(x=>x+1)).catch(()=>set({paired:false}))
 },[pair,parallel,l])
 useLayoutEffect(()=>{
   const i=initial()
   move(i,i>0)
   const ref=requestAnimationFrame(()=>move(i,i>0))
   return ()=>cancelAnimationFrame(ref)
 },[id,start])
 const before=useRef(l+user.size+pair+parallel+ready+user.breaks+user.margins)
 useLayoutEffect(()=>{
   const current=l+user.size+pair+parallel+ready+user.breaks+user.margins
   if(current===before.current)return
   before.current=current
   const i=last.current
   move(i,i>0)
   let valid=true
   document.fonts.ready.then(()=>{if(valid&&Math.abs(last.current-i)<=1)move(i,i>0)})
   return ()=>{valid=false}
 },[l,user.size,pair,parallel,ready,user.breaks,user.margins])
 useEffect(()=>{
   const commit=()=>{
     const i=last.current
     if(previous.current===i)return
     previous.current=i
     old.current={...old.current,[id]:{id,line:i,when:Date.now()}}
     set({spots:old.current})
   }
   function measure(){
    let i=0,lo=0,hi=max
    const y=(heading.current?.offsetHeight||65)+Math.min(48,window.innerHeight*.08)
    while(lo<=hi){
      const m=(lo+hi)>>1
      if((nodes.current[m]?.getBoundingClientRect().top??Infinity)<=y){i=m;lo=m+1}else hi=m-1
    }
    if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-3)i=max
    if(last.current!==i){point(i);last.current=i}
    window.clearTimeout(timer.current);timer.current=window.setTimeout(commit,240)
   }
   let frame=0
   const scroll=()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;measure()})}
   const leave=()=>commit()
   window.addEventListener('scroll',scroll,{passive:true})
   window.addEventListener('pagehide',leave)
   const i=last.current
   let alive=true
   document.fonts.ready.then(()=>{if(alive&&last.current===i&&i)move(i)})
   commit()
   return ()=>{alive=false;cancelAnimationFrame(frame);window.clearTimeout(timer.current);window.removeEventListener('scroll',scroll);window.removeEventListener('pagehide',leave);commit()}
 },[id])
 const format=(p:string,i:number,counts:Record<number,number>)=>{
  if(blocks[i][0]==='note'||includedNote(id,i)>=0)return p
  const split=p.split(splitMarkers)
  if(split.length===1)return p
  return split.map((part,j)=>{
    if(j%2===0||(part[0]==='('&&!['v3-18','v3-25'].includes(id)))return part
    const n=numberOf(part),ref=refIndex(i,n,counts[n]||0)
    counts[n]=(counts[n]||0)+1
    return <button className="call-note" key={j} onClick={()=>{link(ref);pick(ref.index);show('endnote')}} aria-label={t(L('注释|Note|注釈'))+' '+n}>{n}{ref.index<0?'?':''}</button>
  })
 }
 const content=(i:number,lang:Lang)=>{
    const text=passage(id,i,lang)
    const title=toc.includes(i)
    const Tag=title?'h2':'p'
    const counts:Record<number,number>={}
    const parts=title||!user.breaks ? [text] : readingBreaks(text,lang)
    return <Tag className={'para p-'+lang} lang={locales[lang]}>{parts.length===1 ? format(text,i,counts) : parts.map((p,n)=><span className="reading-part" key={n}>{format(p,i,counts)}</span>)}</Tag>
 }
 const contents=<><button className="toc-start" onClick={()=>{show('');requestAnimationFrame(()=>move(0,false))}}><ArrowUp size={14}/>{t(ui.full)}</button>
   {titles.map((i,j)=><button key={i} className={section===i?'current':''} onClick={()=>jump(i)}>
   <span>{num(j+1)}</span>{toc.includes(i)?passage(id,i,l):passage(id,i,l).slice(0,l==='en'?48:14)+'…'}</button>)}</>
 const results=q.trim()?blocks.map((_,i)=>i).filter(i=>[passage(id,i,l),blocks[i][1]].some(s=>s.toLowerCase().includes(q.trim().toLowerCase()))):[]
 const prev=tables.meta[tables.meta.indexOf(a)-1],next=tables.meta[tables.meta.indexOf(a)+1]
 return <main className={'reader paper-'+user.paper+(pair?' paired':'')} style={{'--fs':user.size+'px'} as React.CSSProperties}>
  <div className="reader-tools" ref={heading}>
   <div className="wrap">
    <div className="read-nav">
     <button className="quiet" data-return={homeward||'library'} aria-label={t(homeward?label:L('文库|Library|選集'))} onClick={()=>go(homeward||'library')}><ChevronLeft size={18}/><span>{t(homeward?label:L('文库|Library|選集'))}</span></button>
     <IconBtn label={t(ui.toc)} onClick={()=>show('toc')}><List/></IconBtn>
     <span className="current-text">{t(a.titles)}</span>
    </div>
    <div className="read-actions">
      <IconBtn label={t(primerTitle)} onClick={()=>show('primer')}><BookOpenText/></IconBtn>
      <IconBtn label={t(searchText)} onClick={()=>show('search')}><Search/></IconBtn>
      <IconBtn label={t(voice.playing===null?listen:L('停止朗读|Stop listening|読み上げ停止'))} className={voice.playing!==null?'active':''} onClick={()=>voice.play(line)}>{voice.playing===null?<Volume2/>:<Square/>}</IconBtn>
      <IconBtn label={t(L('双语对照|Parallel reading|対訳表示'))} className={pair?'active':''} aria-pressed={pair} onClick={()=>set({paired:!pair})}><Languages/></IconBtn>
      <IconBtn label={t(ui.note)} onClick={()=>edit(line)}><NotebookPen/></IconBtn>
      <IconBtn label={t(settings)} onClick={()=>show('settings')}><Settings2/></IconBtn>
      <span className="percent" title={t(where)+' · '+(line+1)+' / '+blocks.length}>¶{line+1}</span>
    </div>
   </div>
   {homeward&&<button className="go-back-strip" onClick={()=>go(homeward)}><ArrowLeft size={14}/><b>{t(label)}</b>{backTitle&&<span>{t(backTitle)}</span>}<small>¶ {line+1} / {blocks.length}</small></button>}
   <div className="read-progress" aria-label={t(where)}><div style={{width:progress+'%'}}/></div>
  </div>
  <div className="reading-grid wrap">
   <aside className="read-left">
    {enter&&<button className="toc-scene" onClick={()=>fromText(enter,id,line)}><Compass size={18}/>{t(ui.open)}<ChevronRight size={15}/></button>}
    <h3>{t(tocNames)}</h3><div className="toc-inner">{contents}</div>
   </aside>
   <div className="read-body">
    <header className="read-head">
     <div className="kicker">{vol(a.vol,l)}　/　{num(a.order)}　·　{issued(a.date,l)}</div>
     <h1>{t(a.titles)}</h1>
     {l!=='zh'&&<div className="read-cn-title" lang="zh-CN">{a.titles[0]}</div>}
     {id==='v1-17'&&<h3>{t(L('论认识和实践的关系——知和行的关系|On the relation between knowledge and practice, between knowing and doing|認識と実践の関係、知ることと行うことの関係について'))}</h3>}
     <div className="read-links">
       {enter&&<button className="quiet" onClick={()=>fromText(enter,id,line)}><Compass size={16}/>{t(ui.open)}</button>}
       <button className="quiet" onClick={about}><FileText size={15}/>{t(ui[l==='zh'?'original':l])}</button>
       {s&&<button className="quiet" onClick={()=>go('atlas/'+s.map+'/'+s.point)}><MapPin size={15}/>{t(s.place)}</button>}
     </div>
     {(l!=='zh'||pair)&&<p className="translation-notice">{t(ui.translation)}</p>}
    </header>
    <Prompt a={a} open={()=>show('primer')}/>
    {hasVariants(id)&&<p className="source-warning">{t(variantText)}</p>}
    {pair&&<div className="parallel-head"><span>{t(ui[l==='zh'?'original':l])}</span>
      {l==='zh'?<select aria-label={t(ui.compare)} value={parallel} onChange={e=>compare(e.target.value as Lang)}>{(['en','ja'] as Lang[]).map(a=><option key={a} value={a}>{a==='en'?'English':'日本語'}</option>)}</select>:<span>{t(ui.original)}</span>}</div>}
    <article className="full-text">
    {blocks.map(([kind],i)=>{
     const mk=user.marks[linkKey(id,i)]
     return <section key={i} data-block={i} ref={el=>{nodes.current[i]=el}} className={['text-row',toc.includes(i)?'heading':'',kind==='note'||includedNote(id,i)>=0?'endnote':'',hot===i?'highlighted':'',mk?'annotated':'',voice.playing===i?'vocal':''].join(' ')}>
       <div className="row-content">{content(i,mainL)}{pair&&content(i,pairL)}</div>
       <button className={'side-note '+(mk?'has-mark':'')} title={t(ui.note)} aria-label={t(ui.note)+' '+(i+1)} onClick={()=>edit(i)}>
        {mk?.favorite?<Bookmark size={17} fill="currentColor"/>:mk?.note?<NotebookPen size={17}/>:<><span>{i+1}</span><Highlighter size={16}/></>}
       </button>
       {mk?.note&&<button className="note-preview" onClick={()=>edit(i)}>{mk.note}</button>}
       {user.margins&&paths?.[i]&&<Margin paths={paths[i]} aid={id} n={i}/>}
     </section>
    })}
    </article>
    <div className="end-credits"><h3>{t(ui.from)}</h3>
      <p>{t(L('求是网 · 《毛泽东选集》|Qiushi · Selected Works of Mao Zedong|求是網・『毛沢東選集』'))} · {vol(a.vol,l)}</p>
      <div className="cluster">{a.urls.map((u,j)=><a className="source-link" key={u} href={u} target="_blank" rel="noreferrer">{t(ui.original)} {a.urls.length>1?j+1:''}<ArrowUpRight size={14}/></a>)}<button className="source-link" onClick={about}>{t(ui.about)}</button></div>
    </div>
    <nav className="adjacent">{prev?<button onClick={()=>read(prev.id,0)}><ArrowLeft/>{t(prev.titles)}</button>:<span/>}
      {next?<button onClick={()=>read(next.id,0)}>{t(next.titles)}<ArrowRight/></button>:<span/>}</nav>
   </div>
   <aside className="read-right"><IconBtn label={t(ui.mark)} className={user.marks[linkKey(id,line)]?.favorite?'active':''} onClick={()=>save(line,{favorite:!user.marks[linkKey(id,line)]?.favorite})}><Bookmark/></IconBtn>
    <IconBtn label={t(ui.notes)} onClick={()=>go('journal')}><NotebookPen/></IconBtn><IconBtn label={t(ui.full)} onClick={()=>move(0,false)}><ArrowUp/></IconBtn></aside>
  </div>
  {mode==='primer'&&<Primer a={a} line={line} close={()=>show('')} jump={jump}/>}
  {mode==='toc'&&<Sheet title={t(tocNames)} onClose={()=>show('')}><div className="toc-inner">{contents}</div></Sheet>}
  {mode==='search'&&<Sheet title={t(searchText)} onClose={()=>show('')}><div className="in-search">
    <input type="search" autoFocus value={q} placeholder={t(searchText)} onChange={e=>search(e.target.value)}/>
    {q&&<p>{results.length} {t(L('段匹配|matching passages|件'))}</p>}
    {results.map(i=>{const v=q.trim().toLowerCase(),s=[passage(id,i,l),blocks[i][1]].find(p=>p.toLowerCase().includes(v))!,pos=s.toLowerCase().indexOf(v)
      return <button key={i} onClick={()=>jump(i)}><b>¶ {i+1}</b> {s.slice(Math.max(0,pos-20),pos)}<mark>{s.slice(pos,pos+v.length)}</mark>{s.slice(pos+v.length,pos+v.length+55)}…</button>})}
   </div></Sheet>}
  {mode==='settings'&&<Sheet title={t(settings)} onClose={()=>show('')}><div className="read-settings">
    <div><label htmlFor="read-lang">{t(L('语言|Language|言語'))}</label><select id="read-lang" value={l} onChange={e=>langSwitch(e.target.value as Lang)}>
      {languages.map((v,i)=><option key={v} value={v}>{['中文','English','日本語'][i]}</option>)}
    </select></div>
    {l==='zh'&&pair&&<div><label htmlFor="pair-lang">{t(ui.compare)}</label><select id="pair-lang" value={parallel} onChange={e=>compare(e.target.value as Lang)}>
       <option value="en">English</option><option value="ja">日本語</option></select></div>}
    <div><label>{t(L('正文字号|Text size|文字サイズ'))}</label><div className="cluster">
      <IconBtn disabled={user.size<=16} label="−" onClick={()=>set({size:user.size-2})}><Minus/></IconBtn>
      <span>{user.size}</span><IconBtn disabled={user.size>=30} label="+" onClick={()=>set({size:user.size+2})}><Plus/></IconBtn>
    </div></div>
    <div><label>{t(L('纸张|Page|背景色'))}</label><div className="cluster">
      {(['cream','white','night'] as const).map((p,i)=><button key={p} className={'skin paper-'+p} aria-pressed={p===user.paper} onClick={()=>set({paper:p})}>{t([L('米黄|Ivory|生成り'),L('白色|White|白'),L('夜间|Night|夜')][i])}</button>)}
    </div></div>
    <div><label>{t(L('双语对照|Parallel text|対訳表示'))}</label><button className="secondary" aria-pressed={pair} onClick={()=>set({paired:!pair})}>{pair?<Check/>:<Languages/>}{pair?t(L('已打开|On|表示中')):t(L('打开|Show|表示'))}</button></div>
    <div><label htmlFor="read-margins">{t(L('显示段旁历史现场|Show historical scenes by the text|段落の横に歴史場面を表示'))}</label><input id="read-margins" type="checkbox" checked={user.margins} onChange={e=>set({margins:e.target.checked})}/></div>
    <div><label htmlFor="read-breaks">{t(L('长段分读|Space out long paragraphs|長い段落に間隔を入れる'))}</label><input id="read-breaks" type="checkbox" checked={user.breaks} onChange={e=>set({breaks:e.target.checked})}/></div>
    <p className="setting-hint">{t(L('只在句间留白。原段号与笔记位置不变。|Visual spacing only. Paragraph numbers and notes stay in place.|文と文の間に余白を加えます。段落番号とメモの位置は変わりません。'))}</p>
    <div><label>{t(where)}</label><span>{line+1} / {blocks.length}</span></div>
    <input type="range" min={0} max={max} aria-label={t(where)} value={line} onChange={e=>move(+e.target.value)}/>
    <p>{t(voice.available?L('可用设备本地语音朗读。|Read aloud uses a local voice.|端末内の音声で読み上げます。'):speechUnavailable)}</p>
    <button className="primary" onClick={()=>show('')}>{t(ui.close)}</button>
  </div></Sheet>}
  {mode==='note'&&<Sheet title={t(ui.note)+' · ¶ '+(focus+1)} onClose={()=>show('')}>
    <div className="note-edit"><blockquote>{passage(id,focus,l)}</blockquote>
     <textarea aria-label={t(ui.note)} autoFocus rows={5} placeholder={t(L('在这里记下你的想法…|Write your thoughts here…|ここに考えを記す…'))} value={note} onChange={e=>draft(e.target.value)}/>
     <div className="cluster">
       <button className="secondary" onClick={()=>save(focus,{favorite:!annotation?.favorite,note:note.trim()})}><Bookmark size={17}/>{t(annotation?.favorite?ui.unmark:ui.mark)}</button>
       <button className="primary" disabled={!annotation&&!note.trim()} onClick={()=>save(focus,{note:note.trim()})}>{t(annotation?.note&&!note.trim()?L('删除手记|Delete note|メモを削除'):ui.save)}</button>
     </div><p className="muted">{t(ui.private)}</p>
    </div></Sheet>}
  {mode==='endnote'&&<Sheet title={t(L('原书注释|Edition note|原注'))+' · '+linked.n} onClose={()=>show('')}><div className="prose">
    {linked.changed&&<p className="source-warning">{t(focus<0?uncertainText:matchedText)}</p>}
    {focus>=0&&noteRange(id,focus).map(k=><React.Fragment key={k}><p lang={locales[l]}>{passage(id,k,l)}</p>
    {pair&&<p lang={locales[pairL]}>{passage(id,k,pairL)}</p>}</React.Fragment>)}
    <button className="text-btn" onClick={()=>jump(focus<0?Math.max(0,noteStart):focus)}>{t(focus<0?L('查看注释|View notes|注釈を見る'):ui.locate)}<ArrowRight size={16}/></button></div></Sheet>}
 </main>
}
