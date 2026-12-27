import {useRef,useState,useLayoutEffect,useMemo,useDeferredValue} from 'react'
import {studies} from './studies'
import {method} from './readings'
import {themes,topicOf} from './themes'
import {annotations} from './annotations'
import {sketches} from './Sketches'
import {compact} from './mobile'
import {ArrowDownRight,ArrowLeft,ArrowRight,ArrowUpRight,BookOpen,Bookmark,BookMarked,ChevronDown,ChevronLeft,ChevronRight,Compass,Download,FileText,Languages,LibraryBig,Map as MapIcon,NotebookPen,Search,Upload,X,BookmarkCheck,Settings2,ScrollText,Volume2,Play} from 'lucide-react'
import {languages,locales,tables,num,vol,saveFile,issued,find,linkKey,type Article,type Lang,type Saved} from '../src/book'
import {brand,collection,ui,type Ref} from '../src/edition'
import {type Drawer,type Memory,useInk,plate,normalMemory,zh,atText,sceneFor,currentPassage} from './model'
import {chapters,trail,report,phase,type Point,type Words,seat} from './catalog'
import {Cite,Write,ExtraSources} from './Frame'
import {pitch,pitchSteps} from './journal'
import {MapDesk} from './MapDesk'
import {Settings,Outline,Note} from './Reader'
import {media} from '../src/book'

const labels:Record<Drawer,Words>={
 '':'',route:'行程|Journey|行程',library:'全书|Library|全巻',map:'时局图|Map|地図',journal:'手记|Notes|ノート',
 about:'版本说明|This edition|この版について',guide:'走读|Scenes|場面',note:'段旁手记|Margin|書き込み',
 outline:'篇内目录与查找|Contents & find|目次と検索',settings:'阅读设置|Reading options|読書設定',
 sources:'史料与版本|Sources|出典',fourteen:'十四件大事|Fourteen measures|十四の大事'}
export function Top(){
 const {t,lang,langTo,open,drawer,visit,route,read,back,article,mem,line,toCover}=useInk()
 const spot=mem.spots[mem.read]
 const ret=spot?t('接读|Resume|続き')+' §'+(spot.line+1):t('原文|Text|本文')
 const reading=route.mode==='read'
 const visited=mem.moments[visit.id]!==undefined
 const lastScene=t(visited?'上次行程|Last scene|前の場面':'相关现场|Related scene|関連場面')
 const resume=reading?t('返回|Return|戻る')+' §'+(line+1):t('回到|Return to|戻る')+' '+t(visit.name)
 const tab=(d:Drawer,icon:React.ReactNode)=><button data-tool={d} aria-label={t(labels[d])} aria-pressed={drawer===d} title={t(labels[d])} onClick={()=>open(d)}>{icon}<span>{t(labels[d])}</span></button>
 return <header id="mast">
  <button className="brand" onClick={toCover} title={t('回封面|Back to the cover|表紙へ')} aria-label={t('回封面|Back to the cover|表紙へ')}><img src={media('seal.svg')} alt=""/><b>{t(brand)}</b></button>
  <div className="current">
   <button className="trip" data-tool="route" aria-pressed={drawer==='route'} onClick={()=>open('route')} title={reading?t(labels.route)+' · '+lastScene+' · '+t(visit.name):t(labels.route)}><i/>{t(labels.route)} <b>{reading?<span>{t(visited?'上次|Last|前回':'相关|Related|関連')} </span>:null}{num(route.visit+1)}{!reading&&<span> / {trail.length}</span>}</b><ChevronDown/></button>
   <button className="piece" onClick={()=>reading?open('outline'):read()} title={t(article.titles)}>{reading?<BookOpen/>:null}<span>{reading||!route.visit?t(article.titles):t(visit.name)}</span>{reading?<ChevronDown/>:<ArrowUpRight/>}</button>
  </div>
  <nav className="navtools">
   {drawer?<button className="jumpTo back-to-page" data-tool="resume" onClick={()=>open('')} aria-label={resume} title={resume}><ArrowLeft/><span>{reading?'§ '+(line+1):t('回现场|Scene|場面へ')}</span></button>:reading?<button className="jumpTo" data-tool="back" onClick={back} title={lastScene+' · '+t(visit.name)}><ArrowLeft/><span>{t('回现场|Scene|場面へ')}</span></button>:
    <button className="jumpTo" data-tool="read" data-resume={spot?.line} onClick={()=>spot?read(spot.id):read()} title={spot?ret+'　'+t(find(spot.id)!.titles):t(article.titles)}>{spot?<BookMarked/>:<BookOpen/>}<span>{spot?<>{t('接读|Resume|続き')}<span className="resume-section"> §{spot.line+1}</span></>:ret}</span></button>}
   {tab('library',<LibraryBig/>)}{tab('map',<MapIcon/>)}{tab('journal',<NotebookPen/>)}
   <div className="langBar">{languages.map((a,k)=><button className="language" lang={locales[a]} key={a} data-idiom={a} aria-pressed={lang===a} onClick={()=>langTo(a)}>{['中','EN','日'][k]}</button>)}</div>
   <label className="mobile-lang"><Languages/><select aria-label="中文 / English / 日本語" value={lang} onChange={e=>langTo(e.target.value as Lang)}>{languages.map((a,k)=><option value={a} key={a}>{['中文','English','日本語'][k]}</option>)}</select></label>
  </nav>
 </header>
}
export function Companion(){
 const {drawer,open,t,route,visit,article,line,cover}=useInk()
 const h=useRef<HTMLButtonElement>(null)
 useLayoutEffect(()=>{
   if(compact())h.current?.focus({preventScroll:true})
 },[])
 return <aside id="desk" className="paper" aria-label={t(labels[drawer])}>
   <div className="deskhead"><h2>{t(labels[drawer])}</h2>
    <button ref={h} className="close" onClick={()=>open('')} aria-label={t(ui.close)}>
     <span>{cover?t('回封面|Back to the cover|表紙へ'):<>{t(route.mode==='walk'?'回到|Back to|戻る':'接读|Resume|続きを読む')}　{route.mode==='walk'?t(visit.name):'§ '+(line+1)+'　'+t(article.titles)}</>}</span><X/></button>
   </div>
   <div className="desk-body" key={drawer}>
    {drawer==='route'?<RouteList/>:drawer==='map'?<MapDesk/>:drawer==='journal'?<Journal/>:drawer==='library'?<Library/>:drawer==='outline'?<Outline/>:drawer==='note'?<Note/>:drawer==='settings'?<Settings/>:drawer==='fourteen'?<Fourteen/>:drawer==='sources'?<Sources/>:<About/>}
   </div>
 </aside>
}
const shortChapter=['湖南五县|Hunan|湖南五県','城乡之间|City & land|都市と農村','抗战八年|War|日中戦争','战后四年|Postwar|戦後四年']
const chapterLeads=[
 '一顶轿子，坐轿的要体面，抬轿的要吃饭。沿这条路走到县署，再看说话算数的是哪些人。|A chair gives its passenger standing and its bearers a living. Follow the road to the county office to see whose word counts.|駕籠は乗る人の体面にかかわり、担ぐ人の暮らしにかかわる。県庁までたどると、誰の言い分が通るかが見えてくる。',
 '把日历翻回一九〇五年。湖南乡下唱起革命歌以前，中国人已在东京办起了革命的报刊。|Go back to 1905. Before the word “revolution” was sung in Hunan, Chinese writers in Tokyo were putting it into print.|時を一九〇五年に戻す。湖南の村々で「革命」が歌われる以前、東京で中国人が雑誌を出していた。',
 '台儿庄报捷，隔了一个多月，徐州又失守。报馆天天要出报，论持久战却须把几年摆在一处看。|A victory at Tai’erzhuang. A little over a month later, Xuzhou falls. A paper goes to press every day. A protracted war takes years to judge.|台児荘で勝利の報が届き、ひと月余りで徐州が陥落する。新聞は日々出るが、持久戦は何年もの見通しを要する。',
 '重庆签字，家信里还不敢写哪天回乡。往下读到分田，读到上海接管工厂，再回头算一算一家人的口粮。|An agreement is signed in Chongqing. You still have no date to put in a letter home. Follow the fields and factories and return to a family’s food supply.|重慶で調印しても、家への手紙に帰郷の日はまだ書けない。土地の再分配と上海の工場の接収をたどり、一家の食糧に立ち戻る。'
]
function RouteList(){
 const {mem,visit,route,t,enter,read,open,lang}=useInk()
 const list=useRef<HTMLDivElement>(null)
 const [part,showPart]=useState(()=>chapters.findIndex(c=>c.first<=route.visit&&route.visit<c.until))
 const reveal=(n:number)=>{
   const title=list.current?.querySelector<HTMLElement>('[data-chapter="'+n+'"]')
   if(!title)return
   title.scrollIntoView({block:'start'})
   title.focus({preventScroll:true})
 }
 useLayoutEffect(()=>{
   const box=list.current!,panel=box.parentElement!,index=box.querySelector<HTMLElement>('.chapter-index')!
   const headings=Array.from(box.querySelectorAll<HTMLElement>('[data-chapter]'))
   const track=()=>{
     const y=index.getBoundingClientRect().bottom+20
     const next=headings.reduce((n,h,k)=>h.getBoundingClientRect().top<y?k:n,0)
     showPart(panel.scrollTop+panel.clientHeight>=panel.scrollHeight-2?chapters.length-1:next)
   }
   const card=box.querySelector<HTMLElement>('[aria-current="step"]')
   if(card&&route.visit>=2)card.scrollIntoView({block:'center'})
   track()
   panel.addEventListener('scroll',track,{passive:true})
   const observer=new ResizeObserver(track)
   observer.observe(box);observer.observe(panel)
   return ()=>{observer.disconnect();panel.removeEventListener('scroll',track)}
 },[])
 return <div ref={list} className="route-list">
  <nav className="chapter-index" aria-label={t('四段行程|Journey in four parts|四つの行程')}>
   {chapters.map((c,k)=><button key={k} type="button" onClick={()=>reveal(k)} aria-current={part===k?'location':undefined}
    aria-label={t(c.name)+' · '+c.time} title={t(c.name)+' · '+c.time} data-chapter-jump={k}>
     <small>{num(c.first+1)} – {num(c.until)}</small><b>{t(shortChapter[k])}</b>
   </button>)}
  </nav>
  <p className="preface">{t('先赴湖南，读一九二七年的调查。再从东京的印刷所起，顺着年代读到北平。各幕都能单独走。|Begin with the 1927 Hunan inquiry. Then go back to a Tokyo print shop and follow the years to Beiping. You can enter any scene.|一九二七年の湖南調査から始め、その後は東京の印刷所にさかのぼり北平までたどる。どの場面からでも入れる。')}</p>
  <div className="tools-row"><button onClick={()=>open('fourteen')}>{t(labels.fourteen)} <ChevronRight/></button><button onClick={()=>open('library')}>{t('四卷目录|All works|全巻目次')} <ChevronRight/></button></div>
  {chapters.map((c,k)=><section key={k}>
   <h3 tabIndex={-1} data-chapter={k}><small>{c.time}</small>{t(c.name)}</h3>
   <p className="chapter-lead">{t(chapterLeads[k])}</p>
   {trail.slice(c.first,c.until).map((s,q)=>{
    const n=q+c.first,active=s.id===visit.id
    const cursor=active?route.cue:n===0?phase(mem.moments.chair||0):mem.moments[s.id]
    return <div key={s.id} className="route-row" aria-current={active?'step':undefined}>
     <button className="destination" data-to={s.id} onClick={()=>enter(n,active&&mem.moments[s.id]===undefined?cursor:undefined)}>
      <div className="mini-block"><img loading="lazy" alt="" src={plate(s.art)}/><small>{num(n+1)}</small></div>
      <div><div className="r-date">{s.when}　{t(s.where)}</div><b>{t(s.name)}</b>
       {cursor!==undefined&&<small>{t(active?'当前|Here|現在':'上次|Resume|続き')}　·　{t(s.cues[cursor].name)}</small>}</div>
       <ChevronRight/>
     </button>
     {active&&<div className="on-route"><p>{t(s.lead)}</p><div className="tracks">{s.cues.map((v,i)=><button aria-current={route.cue===i?'true':undefined} onClick={()=>enter(n,i)} key={i}>{t(v.name)}</button>)}</div></div>}
    </div>
   })}
  </section>)}
  <button className="link" onClick={()=>open('about')}>{t(ui.about)} <ArrowRight/></button>
 </div>
}
const shelf={text:'',vol:0,activities:false,topic:''}
const scenes:Record<string,{title:string;visit:number;step:number}>={}
for(const [id,link] of Object.entries(annotations)){
 const [v,c]=link.scene.split('.'),visit=seat(v),step=Number(c),cue=trail[visit].cues[step]
 if(cue?.at[0]===id)scenes[id]={title:trail[visit].name.map((s,i)=>s+' · '+cue.name[i]).join('|'),visit,step}
}
const activity=(id:string)=>studies[id]||sketches[id]||scenes[id]
export function cut(s:string,q='',chars=72){
 const at=q?s.toLowerCase().indexOf(q.toLowerCase()):-1
 const start=at<0?0:Math.max(0,at-20),end=start+Math.max(chars,q.length+30)
 return <>{start>0?'…':''}{at<0?s.slice(0,end):<>{s.slice(start,at)}<mark>{s.slice(at,at+q.length)}</mark>{s.slice(at+q.length,end)}</>}{end<s.length?'…':''}</>
}
function Library(){
 const {t,lang,mem,read,tryPage,open,route,enter}=useInk()
 const launch=(id:string)=>{
   const scene=scenes[id]
   if(!studies[id]&&!sketches[id]&&scene)enter(scene.visit,scene.step)
   else tryPage(id)
 }
 const [q,search]=useState(shelf.text),[which,volume]=useState(shelf.vol)
 const [only,restrict]=useState(shelf.activities)
 const [topic,setTopic]=useState(shelf.topic)
 const selected=themes.find(item=>item.id===topic)
 const opening=selected?.opening?trail.find(v=>v.id===selected.opening):undefined
 const allWorks=()=>{
   shelf.text='';search('');shelf.vol=0;volume(0);shelf.topic='';setTopic('')
 }
 const filter=useDeferredValue(q).trim().toLowerCase()
 const results=useMemo(()=>tables.meta.filter(a=>(!which||a.vol===which)&&(!topic||topicOf[a.id]===topic)&&(!only||activity(a.id))).flatMap(a=>{
   const name=activity(a.id)?.title
   if(!filter||a.titles.some(x=>x.toLowerCase().includes(filter)))return [{a,i:-1,s:''}]
  const i=tables.cn[a.id].findIndex(([,s],n)=>s.toLowerCase().includes(filter)||atText([a.id,n],lang).toLowerCase().includes(filter))
  if(i===-1)return [name,annotations[a.id].lead,annotations[a.id].why].some(s=>s?.toLowerCase().includes(filter))?[{a,i:-1,s:''}]:[]
  const x=atText([a.id,i],lang)
  return [{a,i,s:x.toLowerCase().includes(filter)?x:zh(a.id,i)}]
 }),[lang,which,filter,only,topic])
 const resume=Object.values(mem.spots).sort((x,y)=>y.when-x.when).slice(0,3)
 return <div className="library">
  <div className="fixed-tools">
   <div className="fields"><Search/><input value={q} type="search" placeholder={t('查篇名、导读或全文|Title, introduction or text|作品名・導入・全文を検索')} aria-label={t(ui.filter)} onChange={e=>{shelf.text=e.target.value;search(shelf.text)}}/></div>
   <div className="volumes">{[0,1,2,3,4].map(k=><button key={k} aria-pressed={which===k} onClick={()=>{shelf.vol=k;volume(k)}}>{k?vol(k,lang):t(ui.all)}</button>)}</div>
  </div>
  <div className="shelf-modes">
   <label className="subject-select"><select aria-label={t('按题材选篇|Browse by theme|テーマから選ぶ')} value={topic} onChange={e=>{shelf.topic=e.target.value;setTopic(shelf.topic)}}>
    <option value="">{t('全部题材|All themes|全テーマ')}</option>
    {themes.map(a=><option key={a.id} value={a.id}>{t(a.title)}</option>)}
   </select><ChevronDown/></label>
   <button className="only-activities" aria-pressed={only} onClick={()=>{shelf.activities=!only;restrict(!only)}}>
    <i aria-hidden="true">{only?'✓':''}</i>
    <span>{t('篇名直达导读|Open the introduction first|題名から導入へ')}</span>
  </button>
  </div>
  {selected&&!filter&&results.some(r=>r.a.id===selected.start)&&<div className="subject-invitation">
   <p>{t(selected.lead)}</p>
   <button data-start-theme={topic} onClick={()=>opening?enter(seat(opening.id),0):launch(selected.start)}><span>{t('从这里读起|Start here|ここから読む')}　{t(opening?.name??activity(selected.start).title)}</span><ArrowUpRight/></button>
  </div>}
  {!topic&&!only&&!filter&&resume.length>0&&<div className="resume-list">
   <b>{t(ui.resume)}</b>
   {resume.map(v=><button onClick={()=>read(v.id)} key={v.id}>{t(find(v.id)!.titles)} <small>§ {v.line+1}</small></button>)}
  </div>}
  <div className="result-count"><span>{only?t('篇前导读|Introductions|各篇の導入'):filter?t('含此词的篇目|Matches|該当作品'):t('毛泽东选集|Works|毛沢東選集')}　<span className="result-total"><b>{results.length}</b> / 159</span></span><button onClick={()=>open('about')}>{t('版本|Edition|版について')} <ArrowUpRight/></button></div>
  <ol className="work-list" key={filter+which+only+topic}>
   {results.map(({a,i,s},index)=><li key={a.id}>
    {(!index||a.vol!==results[index-1].a.vol)&&<h3>{vol(a.vol,lang)}</h3>}
    <button data-work={a.id} aria-current={route.mode==='read'&&route.id===a.id?'page':undefined} onClick={()=>only?launch(a.id):read(a.id,filter&&i>=0?i:undefined,!!filter&&i>=0)}>
     <span>{num(a.order)}</span>
     <div><b>{cut(t(a.titles),filter,220)}</b><small>{issued(a.date,lang)}{mem.spots[a.id]&&!only&&!filter?'　·　'+t('接读|Resume|続き')+' § '+(mem.spots[a.id].line+1):''}</small>{only&&activity(a.id)&&<em>{t(studies[a.id]?method(a.id):sketches[a.id]?'图解|Diagram|図解':'现场|Scene|場面')}　{cut(t(activity(a.id).title),filter,140)}</em>}{s&&<p>{cut(s,filter,lang==='en'?125:56)}</p>}</div>
     <ChevronRight/>
    </button>
    {!only&&activity(a.id)&&<button className="try-here" data-activity={a.id} onClick={()=>launch(a.id)}><em>{t(studies[a.id]?method(a.id):sketches[a.id]?'图解|Diagram|図解':'现场|Scene|場面')}　{cut(t(activity(a.id).title),filter,140)}</em><ArrowUpRight/></button>}
   </li>)}
  </ol>
  {!results.length&&<div className="shelf-empty"><p className="micro">{t('所选范围里没有相合的篇目。|No matches in this selection.|該当する作品がありません。')}</p><button className="link" onClick={allWorks}>{t('清除筛选|Clear filters|絞り込みを解除')}</button></div>}
 </div>
}
export const matters:[number,string,string,number,number][]=[
 [24,'组织农会|Organising|農民協会の組織','各县入会有多有少，作者分了四等。|Membership differed by county. Mao distinguishes four groups.|加入の程度で県を四つに分けた。',3,2],
 [26,'清算与处罚|Accounts and penalties|清算と処罰','查公款，罚钱，游乡，也有枪毙。|Audits, fines, public parades and executions.|公金を調べ、罰金を科し、引き回した。銃殺もあった。',8,1],
 [37,'米价、租押和利息|Grain, rent and interest|米価、小作料、利子','穷人要借新债的时候，放债的人收了手。|Lenders held back when poor families needed new loans.|新しい借金が要るときに貸し手が手を引いた。',4,1],
 [42,'都团的权力|District rule|都団の権力','乡里有自己的兵，又能派捐、关人。|Local authorities kept troops, levied taxes and held prisoners.|地元に兵がいて、課税も拘禁もできた。',7,0],
 [48,'地主和农民的武装|Armed forces|地主と農民の武装','一省之内，团防有人投向农会，也有人抵抗。|Some militia units sided with the associations. Others opposed them.|協会についた民団も、抵抗した民団もあった。',7,0],
 [50,'县署的变化|County business|県庁の変化','县长开会，请来工农和女界等团体。|Organised workers, farmers and women now joined county meetings.|県長が労働者、農民、女性などの団体を会議に招いた。',7,1],
 [55,'祠堂、庙宇和家里|Clan, temple, home|祠堂、寺廟、家庭','从一桌酒席，读到四条绳索。|A clan feast and the four bonds of power.|一つの宴席から四本の縄を読む。',5,2],
 [60,'乡下的政治宣传|Political education|政治宣伝','军长的名字传到了放牛娃嘴里。|Even the herdboys knew the commanders’ names.|軍人の名が牛飼いの子にまで伝わった。',3,0],
 [65,'农民诸禁|Prohibitions|禁令','从打牌、摆酒，一直说到轿钱。|Cards, banquets and the cost of a sedan chair.|賭け事や宴会から駕籠代まで。',0,3],
 [84,'清匪|Banditry|匪賊の掃討','作者把米价也算作地方治安的一项缘故。|Mao included the price of grain among the reasons for greater security.|毛沢東は治安の改善を米価にも結びつけた。',4,2],
 [87,'废苛捐|Levies|苛税の廃止','乡里减了亩捐，军费负担还在。|Local levies fell. Military expenses remained.|土地の賦課金が減っても軍費の負担は残った。',7,0],
 [89,'文化运动|Schooling|文化運動','村人自己办夜学，同教育局争经费。|Villagers seeking night classes disputed funds with the education office.|村人が夜学を開こうと教育局と資金を争った。',6,1],
 [91,'合作社|Cooperatives|協同組合','买进、卖出、借贷，三样各有难处。|Buying, selling and borrowing each posed a problem.|仕入れ、販売、借入れ、それぞれに難があった。',1,2],
 [93,'修路修塘|Roads and dams|道と堤の修理','从前靠募捐，如今按段派工。|Work once dependent on donations was assigned by section.|寄付頼みの工事が、区間ごとの割り当てに変わった。',2,2]
]
function Fourteen(){
 const {t,enter,read,lang}=useInk()
 return <><p className="preface">{t('按报告次序编排。点题名读该节，点画面名回现场。|In the order of the report. Open a section by title or revisit the related scene.|報告の順序。項目名で本文、場面名で現場に移る。')}</p>
  {matters.map(([n,k,s,a,b],i)=><div key={n} className="matter">
   <button className="matter-link" onClick={()=>read(report,n)}><strong>{num(i+1)}</strong><div><b>{t(k)}</b><p>{t(s)}</p></div><ArrowUpRight/></button>
   <button className="link" onClick={()=>enter(a,b)}>{t(trail[a].name)}　/　{t(trail[a].cues[b].name)} <ArrowRight/></button>
  </div>)}</>
}
function Journal(){
 const {t,lang,mem,read,enter,tryPage,examine,notify,patch,route,line}=useInk()
 const [importing,confirm]=useState<Memory>()
 const saved=Object.values(mem.marks).sort((a,b)=>b.when-a.when)
 const notes=Object.entries(pitch).filter(([k])=>mem.drafts[k])
 const responses=Object.entries(studies).filter(([id,s])=>s.setup?.board.kind==='edit'&&mem.drafts['edit-'+id]?.trim())
 const dump=()=>{
   const lines=['# '+t(brand)+'　·　'+t(labels.journal),'',...notes.flatMap(([k,[id,s]])=>['## '+t(trail[id].name)+' · '+t(s),'',mem.drafts[k],'']),
    ...responses.flatMap(([id,s])=>['## '+t(find(id)!.titles)+' · '+t(s.title),'',mem.drafts['edit-'+id],'']),
    ...saved.flatMap(m=>['## '+t(find(m.id)!.titles)+'　§ '+(m.line+1),'','> '+atText([m.id,m.line],lang),'',m.note,''])]
   saveFile('woodcut-notes.md',lines.join('\n'),'text/markdown')
 }
 const take=async(f:File)=>{
   try{
    if(f.size>12e6)throw Error()
    const data=JSON.parse(await f.text())
    if(![1,2,3].includes(data.version)||!data.marks||!data.spots)throw Error()
    confirm(normalMemory(data))
   }catch{notify(t('备份格式不符|Invalid backup|ファイル形式が違います'))}
 }
 const merge=()=>{
   if(!importing)return
   const imported=importing
   const {drafts,marks,spots,decisions,moments}=mem
   patch({marks:{...imported.marks,...marks},spots:{...imported.spots,...spots},drafts:{...imported.drafts,...drafts},decisions:{...imported.decisions,...decisions},moments:{...imported.moments,...moments}})
   confirm(undefined);notify(t('已合并|Merged|統合しました'))
 }
 return <>
  <p className="micro">{t(ui.private)}</p>
  <div className="tools-row">
   <button disabled={!saved.length&&!notes.length&&!responses.length} onClick={dump}><Download/>{t('导出手记|Export text|書き出す')}</button>
   <button onClick={()=>saveFile('woodcut-backup.json',JSON.stringify({...mem,version:3},null,2),'application/json')}><Download/>{t('备份|Backup|保存')}</button>
   <label><Upload/>{t('导入|Import|読込')}<input type="file" accept=".json" onChange={e=>{if(e.target.files?.[0])void take(e.target.files[0]);e.target.value=''}}/></label>
  </div>
  {importing&&<div className="import"><p>{t('只补入本机还没有的记录。旧版仅导入书签、段落批注和进度。|Add missing items only. From older versions, import bookmarks, margin notes and reading positions.|この端末にない分だけ追加。旧版はしおり・注記・読書位置のみ。')}</p><button className="red" onClick={merge}>{t('合并|Merge|統合')}</button> <button onClick={()=>confirm(undefined)}>{t('取消|Cancel|取消')}</button></div>}
  <button className="inline-ref" onClick={()=>examine(currentPassage(route,line))}><NotebookPen/>{t('记在当前段旁|Annotate this passage|今の段落に書く')}</button>
  <h3 className="section-h">{t('行程中的笔记|Writing on the journey|旅の記録')}　{notes.length}</h3>
  {notes.map(([k,[i,s]])=><button className="item" key={k} onClick={()=>enter(i,pitchSteps[k])}>
   <b>{t(trail[i].name)}　·　{t(s)}</b><p>{mem.drafts[k]}</p>
  </button>)}
  {!notes.length&&<p className="micro">{t('旅途中写下的采访稿、家书和随想会留在这里。|Your dispatches, letters and reflections will appear here.|旅の途中で書いた記事や手紙、感想をここに保存します。')}</p>}
  {!!responses.length&&<><h3 className="section-h">{t('篇首随笔|Notes from the activities|各篇の体験メモ')}　{responses.length}</h3>
    {responses.map(([id,s])=><button className="item" key={id} onClick={()=>tryPage(id)}>
     <b>{t(find(id)!.titles)}　·　{t(s.title)}</b><p>{mem.drafts['edit-'+id]}</p>
    </button>)}</>}
  <h3 className="section-h">{t('书签和批注|Bookmarks & notes|しおりとメモ')}　{saved.length}</h3>
  {saved.map(m=><button key={linkKey(m.id,m.line)} className="item" onClick={()=>read(m.id,m.line,true)}>
    <b>{m.favorite&&<BookmarkCheck/>} {t(find(m.id)!.titles)} · § {m.line+1}</b><p>{cut(atText([m.id,m.line],lang))}</p>{m.note&&<p className="redink">{m.note}</p>}
  </button>)}
  {!saved.length&&<p className="micro">{t('读原文时点段号，即可夹上书签或写批注。|Use a paragraph number to bookmark or annotate it.|本文の段落番号でしおりやメモを追加できます。')}</p>}
 </>
}
function Sources(){
 const {t,note,lang,route,visit,read,open}=useInk()
 const [id,n]=note,a=find(id)!
 const play=route.mode==='walk'
 const list=play?[visit]:trail.filter(s=>s.cues.some(c=>c.at[0]===id))
 const refs=Array.from(new Set(list.flatMap(v=>v.refs)))
 const points=play?visit.cues.filter(({at:[a,j]},i,c)=>c.findIndex(f=>f.at[0]===a&&f.at[1]===j)===i):[]
 return <div className="sources">
   <span className="eyebrow">{vol(a.vol,lang)}　·　{issued(a.date,lang)}</span>
   <h3>{t(a.titles)}</h3>
   <button className="item" onClick={()=>read(id,n,true)}><b>{t(ui.locate)} § {n+1} <ArrowRight/></b><p>{cut(atText([id,n],lang),'',lang==='en'?210:105)}</p></button>
   {points.filter(q=>q.at[0]!==id||q.at[1]!==n).map(q=><button className="inline-ref" key={q.at.join()} onClick={()=>read(...q.at,true)}>{t(q.name)} · § {q.at[1]+1}<ArrowRight/></button>)}
   <p className="micro">{t(ui.translation)}</p>
   <h3 className="section-h">{t('底本附的链接|Links supplied with the text|底本のリンク')}</h3>
   {a.urls.map((url,i)=><a key={url} className="cite" href={url} target="_blank" rel="noreferrer">{t(ui.from)}　{num(i+1)} · {new URL(url).host}<ArrowUpRight/></a>)}
   {!!refs.length&&<h3 className="section-h">{t('旁证与对读|Other sources|関連史料')}</h3>}
   {refs.map(k=><Cite k={k} key={k}/>)}
   {list.map(v=><ExtraSources key={v.id} name={v.id}/>)}
   <button className="link" onClick={()=>open('about')}>{t(ui.about)} <ChevronRight/></button>
  </div>
}
function About(){
 const {t,open}=useInk()
 return <div className="sources">
  <span className="eyebrow">{t('木刻版　·　四卷一百五十九篇|Woodcut edition · 159 works in four volumes|木版画版・全四巻一五九篇')}</span>
  <h3>{t(collection)}</h3>
  <div className="tools-row"><button onClick={()=>open('route')}>{t('从现场读|Journey|場面から読む')} <ArrowRight/></button><button onClick={()=>open('library')}>{t('按卷查找|Library|巻から探す')} <ArrowRight/></button></div>
  <p>{t('中文照录所附电子底本，段号为本版定位所加。篇末注释同正文分排。各篇的“出处”列出底本附带的外部链接，需要联网查阅。|The Chinese follows the supplied digital text. Passage numbers are locators for this edition. Endnotes are set apart. External source links require a connection.|中国語は付属の電子底本に従い、検索用に段落番号を加えた。巻末の注は本文と区別した。出典の外部リンクには接続が必要。')}</p>
  <p>{t(ui.translation)}</p>
  <h3>{t('图像、声音与文字|Images, sound and words|絵と音と言葉')}</h3>
  <p>{t('人物和场面为据文构想的插图，由图像模型辅助制作。声音为本机合成。画面中的文字由编者撰写，引用原文另标段号。推演所列的假定条件，只供核算。|Scenes are imagined illustrations made with an image model. Sound is synthesised locally. The scenes use editorial narration. Quotations carry locators. Assumptions for exercises serve only to illustrate the arithmetic.|人物と場面は画像生成を用いた創作。音声は合成。場面の解説は編者が書き、引用には段落番号を付した。試算上の仮定は計算の例に限る。')}</p>
  <p>{t('时局图依据所列材料绘成。色面只取大概，交叠处不能用一道线划开。河道海岸参照 Natural Earth 的现代资料。|The maps use the sources listed for each group. Overlapping influence cannot be reduced to a single frontier. Modern coasts and rivers are from Natural Earth.|地図の出典は各勢力の項に示す。色面は概略で、重なる勢力に一本の境界は引けない。海岸と河川は Natural Earth の現代資料。')}</p>
  <h3>{t('随手翻阅|Controls|操作')}</h3>
  <p>{t('左右键逐步走。掀帘可点可拖，空格键播放或暂停。按 Esc 收起侧页。书签和笔记存在浏览器里，换设备前请先备份。|Use left and right to step. Drag the curtain or press Space to play or pause. Esc closes the side page. Back up notes before changing devices.|左右キーで前後へ。幕を引くか空白キーで再生と停止。Esc で脇のページを閉じる。端末を替える前にノートを保存してください。')}</p>
 </div>
}
