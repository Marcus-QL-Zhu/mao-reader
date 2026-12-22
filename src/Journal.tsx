import {useMemo,useRef,useState} from 'react'
import {ArrowRight,Bookmark,BookOpen,Download,FileDown,NotebookPen,Upload} from 'lucide-react'
import {ui,L,storyById,stories} from './edition'
import {Footer,PageTop,useBook} from './common'
import {doubt} from './Editorial'
import {hearingLine} from './hearing'
import {tables,go,read,passage,find,saveFile,locales,type Personal,linkKey,validPath} from './book'
import {chapters} from './lessons'
import {clothLog} from './CaseWork'
import {summarize} from './bargain'
import {NotesFromRoad,selection,labelFor} from './Thread'
import {journey,stepAt,trailTitle} from './Journey'
import {dayNote,validDay} from './life'
import {stages} from './testimony'
import {labelsFrom,clauseNotes,warDebrief} from './records'
import {Extract} from './Extract'
import {household} from './household'
export default function Journal(){
 const {t,user,set,toast}=useBook(),l=user.lang
 const inp=useRef<HTMLInputElement>(null)
 const [tab,choose]=useState('all')
 const trail=user.trail
 const walked=stages.filter(x=>selection(trail,x.id).length||!!trail.notes[x.id])
 const hasTrip=walked.length>0
 const all=useMemo(()=>[
   ...Object.values(user.marks).map(m=>({type:'mark' as const,when:m.when,m})),
   ...Object.entries(user.stories).filter(([_,x])=>x.day||Object.values(x.lines||{}).some(Boolean)||x.memo||Object.keys(x.choices).length||x.done).map(([id,d])=>({type:'scene' as const,when:d.when,id,d})),
   ...Object.values(user.spots).map(s=>({type:'spot' as const,when:s.when,s}))
 ].sort((a,b)=>b.when-a.when),[user.marks,user.stories,user.spots])
 const list=all.filter(x=>tab==='all'?x.type!=='spot':x.type===tab)
 const stamp=(ms:number)=>new Date(ms).toLocaleDateString(locales[l],{month:'short',year:'numeric',day:'numeric'})
 const answers=(id:string,d:Personal['stories'][string])=>{
  const result=id==='war'?warDebrief(d,t):chapters[id]?.flatMap((act,i)=>{
    const selected=d.choices[i]
    if(selected===undefined||!act.options?.[selected])return []
    return [t(act.title)+'   —   '+t(act.options[selected].label)]
 })||[]
  const c=d.choices
  if(id==='hunan'&&(c.price||c.debt!==undefined||c.rent!==undefined)){
    const {r,b,p,receipt,amount}=household(c)
    result.unshift(t(L('示意账本|Household exercise|家計の試算'))+' · '+t(L('地租|Rent|小作料'))+' '+r+'　'+t(L('还债|Debt|借金返済'))+' '+b+'　'+t(L('米价|Rice price|米価'))+' ×'+p+'　'+t(receipt)+' '+amount)
  }
  if(id==='chongqing')result.push(...clauseNotes(d,t))
  if(id==='hunan'&&d.day){
   result.push(...dayNote(d.day,t))
   for(const older of d.day.previous||[])result.push(...dayNote(older,t))
  }
  result.push(...labelsFrom(d,t))

  return result
 }
 const exportText=()=>{
   const lines=['# '+t(L('落笔之前 · 我的手记|Before the Ink · My notebook|筆を執る前に・読書ノート')),'',t(ui.translation),'']
   if(hasTrip){
     lines.push('## '+t(trailTitle),'',t(L('这些是我的选择和推演。原文与史料请按篇名和段号核对。|These are personal decisions and simulations. Check the work and paragraph references for evidence.|私の選択と試算。根拠は篇名と段番号で本文を照合。')),'')
     for(const q of walked){
      lines.push('### '+t(q.time)+' · '+t(q.title),'',selection(trail,q.id).map(i=>t(labelFor(q,i))).join(' / '))
      if(q.id==='pond'&&trail.hearing?.sealed)lines.push(hearingLine(trail.hearing,t))
      if(q.id==='loan')lines.push(...clothLog(trail,t))
      if(q.id==='lease'&&trail.bargains?.length){
        lines.push('',t(L('交涉推演 · 每次只有一袋余粮|Bargaining exercise · one spare sack per attempt|交渉の試算・毎回余分は一袋')))
        for(const [i,d] of trail.bargains.entries())lines.push((i+1)+'. '+summarize(d,t))
      }
      if(q.id==='land'){
        const n=trail.harvest||80
        lines.push(t(L('假设收成|Assumed harvest|仮の収穫量'))+' '+n+'　·　'+t(L('三种条件下租后余粮|After rent by case|三条件で支払後に残る米'))+' '+[n*.5,n*.625,n].join(' / '))
      }
      if(q.id==='verdict'&&trail.notes.headline)lines.push('','#### '+trail.notes.headline)
      if(q.id==='verdict'&&trail.notes.evidence)lines.push('','> '+trail.notes.evidence)
      if(trail.notes[q.id])lines.push('',trail.notes[q.id])
      if(q.id==='verdict'&&trail.notes.afterword)lines.push('',t(doubt),'',trail.notes.afterword)
      if(trail.resolved.includes(q.id))lines.push('',t(q.question),'',...q.traces.map(([aid,at])=>t(find(aid)!.titles)+' ¶ '+(at+1)))
      lines.push('')
     }
   }
   for(const v of all)if(v.type==='mark'){
      const a=find(v.m.id)!
      lines.push('## '+t(a.titles)+' · ¶ '+(v.m.line+1),'',stamp(v.when),'','> '+passage(a.id,v.m.line,l),'')
      if(l!=='zh')lines.push('> '+passage(a.id,v.m.line,'zh'),'')
      lines.push(v.m.note,'',...a.urls,'')
   }else if(v.type==='scene'){
      lines.push('## '+t(storyById(v.id).short),'',stamp(v.when),'',...answers(v.id,v.d),'',v.d.memo,'')
   }
   saveFile('before-the-ink-notes.md',lines.join('\n'),'text/markdown')
 }
 const backup=()=>saveFile('before-the-ink-backup.json',JSON.stringify({version:2,trail,marks:user.marks,stories:user.stories,spots:user.spots},null,2),'application/json')
 const restore=async(file:File)=>{
  try{
   if(file.size>16*1024*1024)throw Error()
   const data=JSON.parse(await file.text())
   if(![1,2].includes(data.version)||!data.marks||!data.spots||!data.stories)throw Error()
   const marks={...user.marks},spots={...user.spots},sessions={...user.stories}
   let count=0
   let route=trail
   if(data.version===2){
    if(!validPath(data.trail)||stepAt(data.trail.at)<0||data.trail.when<0||data.trail.when>8640000000000000)throw Error()
    if(data.trail.when>=trail.when){
      const fresh=data.trail
      const resolved=[...new Set([...fresh.resolved,...trail.resolved.filter(k=>!Object.hasOwn(fresh.opened,k))])]
      route={...fresh,opened:{...trail.opened,...fresh.opened},notes:{...trail.notes,...fresh.notes},resolved}
      if(fresh.when>trail.when)count++
    }
   }
   for(const [group,items] of Object.entries({marks:data.marks,spots:data.spots,stories:data.stories})){
    for(const [k,v] of Object.entries(items as Record<string,any>)){
      if(!v||!Number.isFinite(v.when)||v.when<0||v.when>8640000000000000)throw Error()
      if(group==='stories'){
       if(!stories.some(s=>s.id===k)||typeof v.memo!=='string'||!Number.isInteger(v.act)||v.act<0||v.act>chapters[k].length||typeof v.choices!=='object'||!v.choices)throw Error()
       if(Object.entries(v.choices).some(([k,c])=>!/^(\d+|rent|debt|price|stage|waste|forecast|phase|voices|wire|later)$/.test(k)||typeof c!=='number'||!Number.isInteger(c)||c<0||c>500))throw Error()
       if(v.seen!==undefined&&(!Array.isArray(v.seen)||v.seen.some((s:any)=>typeof s!=='string'||!/^\d+$/.test(s)||Number(s)>=chapters[k].length)))throw Error()
       if(v.day!==undefined&&(k!=='hunan'||!validDay(v.day)))throw Error()
       if(v.lines!==undefined&&(!v.lines||typeof v.lines!=='object'||Array.isArray(v.lines)||Object.values(v.lines).some(x=>typeof x!=='string'||x.length>4000)))throw Error()
       if(!sessions[k]||sessions[k].when<v.when){
        sessions[k]={memo:v.memo,act:v.act,choices:v.choices,when:v.when,done:!!v.done,seen:v.seen,version:v.version===2?2:1,day:v.day||sessions[k]?.day,lines:v.lines||sessions[k]?.lines};count++
       }
      }else{
       if(!find(v.id)||!Number.isInteger(v.line)||!tables.cn[v.id]?.[v.line])throw Error()
       const base={id:v.id,line:v.line,when:v.when}
       if(group==='marks'){
        if(k!==linkKey(v.id,v.line)||typeof v.note!=='string')throw Error()
        if(!marks[k]||marks[k].when<v.when){marks[k]={...base,note:v.note,favorite:!!v.favorite};count++}
       }else{
        if(k!==v.id)throw Error()
        if(!spots[k]||spots[k].when<v.when){spots[k]=base;count++}
       }
      }
    }
   }
   set({marks,spots,stories:sessions,trail:route})
   toast(t(L('已合并较新的记录|Newer entries merged|新しい記録を統合しました'))+' · '+count)
  }catch{toast(t(L('未导入。请使用本阅读器导出的 JSON 备份。|Import failed. Select a JSON backup from this reader.|読み込めません。このリーダーのJSONバックアップを選んでください。')))}
 }
 return <><main className="journal wrap">
   <PageTop title={t(L('我的手记|My notebook|読書ノート'))} eyebrow={t(ui.private)}>
    <div className="cluster">
     <button className="quiet" onClick={()=>inp.current?.click()}><Upload size={16}/>{t(L('合并备份|Merge backup|バックアップを統合'))}</button>
     <input type="file" hidden ref={inp} accept=".json" onChange={e=>{const f=e.currentTarget.files?.[0];e.currentTarget.value='';if(f)void restore(f)}}/>
     <button className="secondary" disabled={!all.length&&!hasTrip} onClick={backup}><FileDown size={17}/>JSON</button>
     <button className="primary" disabled={!hasTrip&&!all.some(a=>a.type!=='spot')} onClick={exportText}><Download size={17}/>{t(L('导出手记|Export notes|ノートを書き出す'))}</button>
    </div>
   </PageTop>
   <div className="filters"><div>{([['all',ui.all],['scene',L('现场记录|Field notes|体験記録')],['mark',L('书签与批注|Bookmarks & notes|しおりとメモ')],['spot',L('阅读历史|History|閲覧履歴')]] as const).map(([k,v])=><button key={k} aria-pressed={tab===k} onClick={()=>choose(k)}>{t(v)}</button>)}</div></div>
   {hasTrip&&(tab==='scene'||tab==='all')&&<section className="trip-journal">
     <h2>{t(trailTitle)}</h2>
     <a className="text-btn" href={'#'+trail.at}>{t(L('继续行程|Continue|続ける'))}　{journey[stepAt(trail.at)]?.when}<ArrowRight size={15}/></a>
     <NotesFromRoad/>
     <a className="text-btn" href="#thread/verdict">{t(trail.resolved.includes('verdict')?L('看报样与原文|See proof and text|紙面と本文を見る'):L('带着记录去读 1949 年的判断|Carry these notes into 1949|記録を手に1949年を読む'))}<ArrowRight size={16}/></a>
    </section>}
   {!list.length&&!(hasTrip&&(tab==='scene'||tab==='all'))?<div className="empty-state"><NotebookPen/><h2>{t(L('翻开你的第一篇|Make a first entry|最初の一篇を開く'))}</h2>
    <p>{t(L('在现场写下判断，或在正文段落旁添加手记。|Record a judgment in a scene, or use a paragraph number to add a note.|場面で考えを記録したり、本文の段落番号からメモを加えたりできます。'))}</p>
    <button className="primary" onClick={()=>go('home')}>{t(ui.open)} <ArrowRight size={18}/></button></div>:
    <div className="entries">{list.map(x=>x.type==='scene'?
     <article key={x.id}>
      <small>{t(ui.scene)}　·　{stamp(x.when)}</small>
      <h3>{t(storyById(x.id).short)}</h3>
      {answers(x.id,x.d).map((a,i)=><p key={i} className="answer">{a}</p>)}
      <p className="hand">{x.d.memo}</p>
      {x.id==='chongqing'&&[9,10,11].map((n,i)=>x.d.choices[100+i]!==undefined?<Extract key={n} aid="v4-06" at={n} compact/>:null)}
      <button className="link-line" onClick={()=>go(x.d.day?'village':'scene/'+x.id)}>{t(ui.open)}<ArrowRight size={15}/></button>
     </article>:
     x.type==='mark'?<article key={linkKey(x.m.id,x.m.line)}>
       <small>{x.m.favorite&&<Bookmark size={14}/>} ¶ {x.m.line+1}　·　{stamp(x.when)}</small>
       <h3>{t(find(x.m.id)!.titles)}</h3>
       <blockquote>{passage(x.m.id,x.m.line,l)}</blockquote><p className="hand">{x.m.note}</p>
       <button className="link-line" onClick={()=>go('read/'+x.m.id+'/'+x.m.line+'/journal')}>{t(ui.locate)}<ArrowRight size={15}/></button>
     </article>:
     <article key={'spot'+x.s.id}>
       <small>{stamp(x.when)}　·　¶ {x.s.line+1} / {tables.cn[x.s.id].length}</small>
       <h3>{t(find(x.s.id)!.titles)}</h3>
       <button className="link-line" onClick={()=>go('read/'+x.s.id+'/'+x.s.line+'/journal')}>{t(ui.resume)}<BookOpen size={15}/></button>
     </article>)}</div>}
   </main><Footer/></>
}
