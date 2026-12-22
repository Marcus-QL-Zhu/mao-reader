import {useState,useDeferredValue,useEffect,useMemo} from 'react'
import {ArrowRight,BookOpen,ChevronRight,Search,Compass} from 'lucide-react'
import {Footer,IconBtn,PageTop,useBook} from './common'
import {ui,collection,L} from './edition'
import {starts} from './marks'
import {type Article,tables,loadTranslation,issued,vol,read,go,num,languages,passage} from './book'
type Match={a:Article;i?:number;preview?:string;prefix?:string;suffix?:string}
export default function Library(){
 const {user,t,set}=useBook(), l=user.lang
 const [term,search]=useState(()=>sessionGet('lib.term'))
 const [full,scope]=useState(()=>sessionGet('lib.scope')!=='titles')
 const [filter,narrow]=useState(()=>sessionGet('lib.filter')||'all')
 const [counter,refresh]=useState(0)
 const q=useDeferredValue(term).trim().toLowerCase()
 const v=user.libVol
 useEffect(()=>{
  try{sessionStorage.setItem('lib.term',term);sessionStorage.setItem('lib.scope',full?'all':'titles');sessionStorage.setItem('lib.filter',filter)}catch{}
  if(q&&full)Promise.all([loadTranslation('ja'),loadTranslation('en')]).then(()=>refresh(c=>c+1)).catch(()=>{})
 },[q,full,filter])
 const hits=useMemo(()=>{
  const result:Match[]=[]
  for(const a of tables.meta){
   if(v&&a.vol!==v)continue
   if(filter==='guided'&&!starts[a.id]||filter==='recent'&&!user.spots[a.id]||filter==='saved'&&!Object.values(user.marks).some(x=>x.id===a.id))continue
   if(!q||a.titles.some(s=>s.toLowerCase().includes(q))||a.date.includes(q)||a.id===q){
    result.push({a});continue
   }
   if(!full)continue
   outer:for(const lang of [l,...languages.filter(x=>x!==l)]){
    if(lang!=='zh'&&!tables[lang][a.id])continue
    for(let i=0;i<tables.cn[a.id].length;i++){
     const p=passage(a.id,i,lang), pos=p.toLowerCase().indexOf(q)
     if(pos>=0){
      const back=lang==='en'?50:20
      result.push({a,i,preview:p.slice(pos,pos+q.length),prefix:(pos>back?'…':'')+p.slice(Math.max(0,pos-back),pos),suffix:p.slice(pos+q.length,pos+q.length+back*2)+(p.length>pos+q.length+back*2?'…':'')})
      break outer
     }
    }
   }
  }
  if(filter==='recent')result.sort((x,y)=>user.spots[y.a.id].when-user.spots[x.a.id].when)
  return result
 },[q,v,full,filter,user.marks,user.spots,l,counter])
 const reset=()=>{search('');scope(true);narrow('all');set({libVol:0})}
 return <><main id="main" className="library wrap">
  <PageTop title={t(L('选集文库|Library|選集を読む'))} eyebrow={t(collection)+'  ·  1925 — 1949'}>
   <button className="quiet" onClick={()=>go('home')}><Compass size={18}/>{t(L('从历史现场开始|Start with a scene|歴史の現場から読む'))}<ArrowRight size={17}/></button>
  </PageTop>
  <div className="lib-search">
   <label><Search/><input type="search" value={term} onChange={e=>search(e.currentTarget.value)} placeholder={t(L('搜索三语篇名、正文或年份|Search titles, text or year in any language|三言語の題名・本文・年を検索'))} aria-label={t(ui.filter)}/></label>
   <label><input type="checkbox" checked={full} onChange={e=>scope(e.target.checked)}/>{t(L('检索正文|Include full text|本文も検索'))}</label>
  </div>
  <div className="lib-grid">
    <aside><div className="volume-list">
      {[0,1,2,3,4].map((n)=><button key={n} aria-pressed={n===v} onClick={()=>set({libVol:n})}>
        <span>{n?vol(n,l):t(L('全部作品|All works|全作品'))}
        {n>0&&<small>{['','1925 — 1937','1937 — 1941','1941 — 1945','1945 — 1949'][n]}</small>}</span><i>{tables.meta.filter(a=>!n||a.vol===n).length}</i>
      </button>)}
    </div></aside>
    <div>
     <div className="filters">
      <div>{([['all',ui.all],['guided',L('有现场|Guided|ガイドあり')],['recent',L('最近读过|Recent|履歴')],['saved',L('有手记|Annotated|メモあり')]] as const).map(([id,label])=><button key={id} aria-pressed={filter===id} onClick={()=>narrow(id)}>{t(label)}</button>)}</div>
      <small aria-live="polite">{hits.length} {t(L('篇|works|篇'))}</small>
     </div>
     {hits.length===0&&<div className="empty-state"><Search/><h2>{t(L('没有匹配的文章|No matching works|該当する文章がありません'))}</h2><button className="secondary" onClick={reset}>{t(L('清除筛选|Clear filters|絞り込みを解除'))}</button></div>}
     {hits.map(({a,i,preview,prefix,suffix})=>{
       const s=starts[a.id],spot=user.spots[a.id]
       return <article className="entry" key={a.id}>
        <button className="entry-title" onClick={()=>read(a.id,i)}>
          <span className="entry-no">{a.vol}.{num(a.order)}</span>
          <span><strong>{t(a.titles)}</strong>
          {l!=='zh'&&<span lang="zh-CN" className="orig-title">{a.titles[0]}</span>}
          <span className="entry-meta">{issued(a.date,l)} {spot&&<em><BookOpen size={13}/> ¶ {spot.line+1}</em>}</span>
          {preview&&<span className="excerpt">{prefix}<mark>{preview}</mark>{suffix}</span>}
          </span>
        </button>
        {s&&<button className="scene-tag" onClick={()=>go(s)}><Compass size={15}/>{t(ui.scene)}</button>}
        <IconBtn label={t(ui.read)} onClick={()=>read(a.id,i)}><ChevronRight/></IconBtn>
       </article>
     })}
    </div>
  </div>
 </main><Footer/></>
}
function sessionGet(key:string){try{return sessionStorage.getItem(key)||''}catch{return ''}}
