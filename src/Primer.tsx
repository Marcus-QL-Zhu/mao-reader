import {useMemo,useState} from 'react'
import {ArrowRight,BookOpen,BookMarked,ChevronRight,FileText,Globe2,Landmark,Search} from 'lucide-react'
import {type Article,find,go,issued,read,locales,tables} from './book'
import {Sheet,SourceLink,useBook} from './common'
import {L,ui,type Ref} from './edition'
import {period,vocabulary,dictionary} from './context'
import {SourceMap} from './Atlas'
import {byDate,relevant} from './epochs'
import {Extract} from './Extract'
import {questions} from './questions'

export const primerTitle=L('前情与词解|Context and terms|背景と用語')
export function Prompt({a,open}:{a:Article;open:()=>void}){
 const {t}=useBook()
 return <button className="primer-invite" onClick={open}>
   <div><span><BookOpen size={15}/>{t(L('带着问题读|As you read|読みながら考える'))}</span><strong>{t(questions[a.id])}</strong></div>
   <span>{t(primerTitle)}<ChevronRight size={15}/></span>
 </button>
}
export function Primer({a,line,jump,close}:{a:Article;line:number;jump:(i:number)=>void;close:()=>void}){
 const {user,t}=useBook()
 const [query,search]=useState('')
 const [all,setAll]=useState(false),[locate,map]=useState(false)
 const era=byDate(relevant(a.date.split('/')[0]))
 const end=tables.cn[a.id].length-1
 const explanation=a.id==='v2-07'?6:/^（(?![一二三四五六七八九十]+）)/.test(tables.cn[a.id][end][1])?end:-1
 const {text,related}=period(a)
 const neighbour=find(related)!
 const words=useMemo(()=>vocabulary(a),[a])
 const q=query.trim().toLocaleLowerCase()
 const display=(all||q?dictionary.map(([aliases,s,d])=>words.find(w=>w.name[0]===L(s)[0])||{aliases,name:L(s),definition:L(d),at:-1}):words)
  .filter(x=>!q||[...x.name,...x.definition,x.aliases].some(k=>k.toLocaleLowerCase().includes(q)))
 const sources:Ref[]=a.id==='v4-06'?['pactDate','minutes']:a.id==='v1-02'?['visit','grain']:a.id==='v2-09'?['april','may']:a.id>='v4-66'?['whitePaper','revolution']:a.vol===4?['revolution','country']:a.id>='v1-12'?['front','country']:['country','revolution']
 const prompt=t(L('查找中、英、日词语|Search in 中文, English or 日本語|中国語・英語・日本語で検索'))
 const now=words.find(w=>w.at===line)
 return <Sheet title={t(primerTitle)} onClose={close} wide extra="primer-sheet">
  <div className="primer-main">
   <span className="kicker"><Landmark size={15}/>{issued(a.date,user.lang)} · {t(L('编辑导读|Editorial guide|編集ガイド'))}</span>
   <h3>{t(questions[a.id])}</h3><p>{t(text)}</p>
   {explanation>=0&&<Extract aid={a.id} at={explanation} label={t(L('篇末说明|Editorial note|編者の説明'))} compact/>}
   <button className="context-map" onClick={()=>map(true)}><Globe2 size={16}/>{t(L('相关时局图|Related map|関連する情勢地図'))}　{era.when} · {t(era.tab)}<ChevronRight size={14}/></button>
   {locate&&<SourceMap date={era.id} onClose={()=>map(false)}/>}
   <div className="source-list">{sources.map(x=><SourceLink key={x} source={x}/>)}{a.id==='v4-01'&&<SourceLink source="barrett"/>}</div>
   <div className="primer-links"><button className="text-btn" onClick={()=>read(neighbour.id,0)}><BookMarked size={16}/><span>{t(L('对读|Read alongside|読み比べ'))} · {t(neighbour.titles)}</span><ArrowRight size={15}/></button>
    {['v3-19','v1-17','v4-66','v4-67','v4-68','v4-69','v4-70'].includes(a.id)&&<button className="text-btn" onClick={()=>go(a.vol===4?'dispatch/1949':'dispatch')}><FileText size={15}/>{t(L('英文档案对读|Read the US archives|米国の公文書を読む'))}<ArrowRight size={15}/></button>}
    {['v1-01','v1-16','v4-70'].includes(a.id)&&<button className="text-btn" onClick={()=>go('crossing/2')}><Globe2 size={15}/>{t(L('三种文字里的《共产党宣言》|The Manifesto in three languages|三つの言語で読む『共産党宣言』'))}<ArrowRight size={15}/></button>}
    {['v2-05','v2-09','v2-23','v4-52','v4-53'].includes(a.id)&&<button className="text-btn" onClick={()=>go('crossing')}><Globe2 size={15}/>{t(L('跨海专题|Across borders|海を越えて'))}<ArrowRight size={15}/></button>}</div>
  </div>
  <div className="primer-lexicon">
   <div className="lexicon-head">
    <div className="cluster">
     <button aria-pressed={!all&&!q} onClick={()=>{setAll(false);search('')}}>{t(L('本篇用语|In this text|この篇の用語'))} {words.length}</button>
     <button aria-pressed={!!(all||q)} onClick={()=>{setAll(true);search('')}}>{t(ui.all)} {dictionary.length}</button>
    </div>
    <label><Search size={15}/><input type="search" value={query} aria-label={prompt} placeholder={prompt} onChange={e=>search(e.target.value)}/></label>
   </div>
   {display.length===0&&<p className="muted">{t(q?L('没有符合的词条|No matches|一致する用語はありません'):L('本篇暂未收录专门词条，可浏览全部词解。|No specific entries here. Browse all terms.|この篇に該当する語がありません。全用語をご覧ください。'))}</p>}
   {display.map(w=><details key={w.name[0]} open={!q&&w.name[0]===now?.name[0]||!!q&&display.length<=3}>
    <summary><ChevronRight size={14}/><span>{t(w.name)}</span>{w.at>=0&&<small>¶ {w.at+1}</small>}</summary>
    <p>{t(w.definition)}</p>
    <div className="term-names">{w.name.map((s,i)=><span lang={locales[(['zh','en','ja'] as const)[i]]} key={i}>{s.split(' · ')[0]}</span>)}</div>
    {w.at>=0&&<button className="text-btn" onClick={()=>jump(w.at)}>{t(L('本篇首次出现|First occurrence|最初の用例'))} · ¶ {w.at+1}<ArrowRight size={15}/></button>}
   </details>)}
  </div>
 </Sheet>
}
