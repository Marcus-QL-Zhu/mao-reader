import {useEffect,useLayoutEffect,useRef,useState,useMemo,Fragment,type CSSProperties} from 'react'
import {ArrowLeft,ArrowRight,ArrowUpRight,Bookmark,BookmarkCheck,BookOpen,ChevronDown,ChevronRight,CornerUpLeft,FileText,List,Map as MapIcon,Minus,NotebookPen,Plus,Search,Settings2,Square,Volume2,ScrollText} from 'lucide-react'
import {type Lang,type Block,passage,tables,num,locales,vol,linkKey,issued,find} from '../src/book'
import {splitMarkers,numberOf,noteTitle,includedNote,noteRange,endnotes,hasVariants,variantText,uncertainText,matchedText} from '../src/references'
import {readingBreaks} from '../src/readingBreaks'
import {vocabulary} from '../src/context'
import {ui} from '../src/edition'
import {plate,atText,useInk,zh,sceneFor,isNoteMarker,secondLanguage,type Column,type NoteVariant} from './model'
import {useCitationFocus} from './citationFocus'
import {trail,nearby,safe,report,type Point} from './catalog'
import {preface} from './preface'
import {Fold} from './Fold'
import {SeeAlso} from './SeeAlso'
import {Agreement} from './Agreement'
import {bookIntroduction,entryText,firstText,outlineStarts} from './contents'
import {Sketch,SketchLink,sketches} from './Sketches'
import {studies} from './studies'
import {linkOffset} from './sourceReturn'
import {shortReturn} from './readings'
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
 function start(n:number,work:string){
   end()
   const synth=window.speechSynthesis
   const v=synth?.getVoices().find(x=>x.localService&&x.lang.toLowerCase().startsWith(l))
   if(!v){notify(voiceLabel(l));return}
   const q=new SpeechSynthesisUtterance(passage(work,n,l))
   voice.current=q;q.voice=v;q.lang=v.lang;q.rate=.98
   q.onend=()=>{if(voice.current===q){voice.current=null;set(-1)}}
   q.onerror=()=>{if(voice.current===q){voice.current=null;set(-1);notify(voiceLabel(l))}}
   synth.speak(q);set(n)
 }
 useEffect(()=>{window.speechSynthesis?.getVoices();return end},[id,l])
 return {speaking,play:(at:number,work:string)=>speaking===-1?start(at,work):end()}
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
const comparisonCopy='https://ebook.theorychina.org.cn/ebook/upload/storage/files/2022/07/26/ce338174299cae528b65e87a9ba78a5164510/files/basic-html/page'
const editorialNotes:Record<string,number[]>={
 'v1-02':[123],'v2-06':[57],'v2-10':[29],'v2-26':[1],'v2-37':[17],'v2-39':[0,9],'v3-09':[8],
 'v3-23':[1],'v3-28':[0],'v3-30':[3],'v4-12':[3],'v4-63':[0],'v4-69':[20]
}
function EditionDetail({id,n}:{id:string;n:number}){
 const {t,examine}=useInk()
 if(id==='v1-02'&&n===123)return <aside className="edition-detail">
   {t('校读　“新序?杂事”中的问号，参校本作间隔号。《新序》是书名，“杂事”是篇名。|Textual note　The question mark in 新序?杂事 stands where the comparison edition has a middle dot separating the book title Xin Xu from the chapter title Miscellaneous Anecdotes.|校記　底本の「新序?杂事」は参照した版では「新序·杂事」。中点の前が書名、後ろが篇名。')}{' '}
   <a href="https://ebook.theorychina.org.cn/ebook/upload/storage/files/2022/07/26/a997a10380dffb8e19c75716cb048b8e28653/files/basic-html/page60.html" target="_blank" rel="noopener noreferrer">{t('核对第一卷第44页|Compare vol. I, p. 44|第一巻44頁を参照')} ↗</a>
 </aside>
 if(id==='v2-26'&&n===1)return <aside className="edition-detail">
   {t('校读　底本写作“文化人和青年学习”。参校本末字为“生”，英日译文按“青年学生”译。|Textual note　The supplied text reads 青年学习. The comparison copy reads 青年学生, “young students”. Both translations follow that reading.|校記　底本の「青年学习」は、対校本の「青年学生」に従って訳した。')}{' '}
   <a href={comparisonCopy+'334.html'} target="_blank" rel="noopener noreferrer">{t('核对第二卷第662页|Compare vol. II, p. 662|第二巻662頁を参照')} ↗</a>
 </aside>
 if(id==='v2-39'&&n===0)return <aside className="edition-detail">
   {t('校读　底本三处“系”字前留空，又作“政治系”。参校本作“CC系”和“政学系”，后者也见本篇编注〔4〕。英日译文据此。|Textual note　Three faction names are incomplete here. The comparison copy reads “CC clique” in all three places and “Political Study Group” where this text has 政治系. See also note 4. Both translations follow that reading.|校記　底本では「系」の前が三か所空白で、また「政治系」とある。対校本に従い、訳文では「CC系」「政学系」とした。後者は本篇の注〔4〕にも見える。')}{' '}
   <button onClick={()=>examine([id,8])}>{t('读编注〔4〕|Read note 4|注〔4〕を読む')}</button>{' '}
   <a href={comparisonCopy+'450.html'} target="_blank" rel="noopener noreferrer">{t('核对第二卷第778页|Compare vol. II, p. 778|第二巻778頁を参照')} ↗</a>
 </aside>
 if((id==='v2-06'&&n===57)||(id==='v2-39'&&n===9))return <aside className="edition-detail">
   {t('校读　底本“团”字前留空。对照同卷《上海太原失陷以后抗日战争的形势和任务》编注〔17〕，此处指“CC团”。|Textual note　The blank before 团 stands for CC. Note 17 to the article on the fall of Shanghai and Taiyuan in this volume gives the full name.|校記　底本で「団」の前が空白になっている。同巻の上海・太原陥落後の情勢を論じた文章の注〔17〕に従い「CC団」と読んだ。')}{' '}
   <button onClick={()=>examine(['v2-06',78])}>{t('读编注〔17〕|Read note 17|注〔17〕を読む')}</button>{' '}
   <a href={comparisonCopy+'72.html'} target="_blank" rel="noopener noreferrer">{t('核对第二卷第400页|Compare vol. II, p. 400|第二巻400頁を参照')} ↗</a>
 </aside>
 if(id==='v2-37'&&n===17)return <aside className="edition-detail">
   {t('校读　“二五减租”按原租额减去四分之一。“倒四六分”“倒三七分”说的是收成分给两家，佃户分六成或七成。两笔账的算法不同。|Reading note　A quarter comes off the old rent. The other figures divide the crop itself, with six or seven shares in ten going to the tenant.|読み方　「二五減租」は従来の小作料を四分の一減らすこと。あとの二つは収穫そのものを分ける割合で、小作人の取り分が六割または七割になる。')}{' '}
   <a href="https://www.marxists.org/reference/archive/mao/selected-works/volume-2/mswv2_37.htm" target="_blank" rel="noopener noreferrer">{t('对照《论政策》英译本|Compare the English edition of On Policy|『政策について』の英訳を参照')} ↗</a>
 </aside>
 if(id==='v2-10'&&n===29)return <aside className="edition-detail">
   {t('校读　底本此处作“遵议会议”。英、日译文依前后两段作“遵义会议”。|Textual note　The Chinese copy prints 遵议会议 here. Both translations follow the preceding and following paragraphs, which read 遵义会议 (Zunyi Conference).|校記　底本のこの箇所は「遵议会议」。訳文は前後の段落に従い「遵義会議」とした。')}{' '}
   <button onClick={()=>examine([id,52])}>{t('对照本篇编注〔8〕|Compare endnote 8|本篇の注〔8〕を読む')}</button>
 </aside>
 if(id==='v3-09'&&n===8)return <aside className="edition-detail">
   {t('校读　“因跳踉大㘎”的末字，底本用了旧字码。本版显示为“㘎”，意为虎吼。|Textual note　An older character code in the fable is shown here as 㘎, the roar of the tiger.|校記　「因跳踉大㘎」の末字は古い文字コードで記録されている。ここでは虎のほえる声を表す「㘎」を表示した。')}{' '}
   <a href="https://www.shidianguji.com/book/SBCK148/chapter/1kru68ox13hgb" target="_blank" rel="noopener noreferrer">{t('参看《柳宗元集》|Compare Liu Zongyuan’s text|『柳宗元集』を参照')} ↗</a>
 </aside>
 if(id==='v3-23'&&n===1)return <aside className="edition-detail">
   {t('校读　“五钱油和盐”的“钱”计重量。参校英译本折作半两。菜按天算，肉按月算。|Reading note　Qian here is a weight. Five qian make half a liang. The vegetables are reckoned by the day, the meat by the month.|読み方　油と塩の「五銭」は重さで、半両にあたる。野菜は一日分、肉はひと月分の量である。')}{' '}
   <a href="https://www.marxists.org/reference/archive/mao/selected-works/volume-3/mswv3_23.htm" target="_blank" rel="noopener noreferrer">{t('对照英译本的给养记录|Compare the ration figures|英訳の支給量と比べる')} ↗</a>
 </aside>
 if(id==='v3-28'&&n===0)return <aside className="edition-detail">
   {t('校读　一九二三年曹锟贿选总统，收钱的议员得了“猪仔议员”的骂名。文中借这件事讥刺拟召开的国民大会。|Reading note　In 1923 Cao Kun bought votes in parliament to secure the presidency. The label “Parliament of Pigs” mocked the men who took the money. The author turns it on the proposed National Assembly.|読み方　一九二三年に曹錕が大総統に選ばれるため議員を買収した。金を受け取った議員は「豚の子議員」とののしられた。ここではこの一件を引いて、招集予定の国民大会を風刺している。')}{' '}
   <a href="https://www.marxists.org/reference/archive/mao/selected-works/volume-3/mswv3_28.htm" target="_blank" rel="noopener noreferrer">{t('对照英译本第三注|See note 3 in the English edition|英訳の注3を参照')} ↗</a>
 </aside>
 if(id==='v3-30'&&n===3)return <aside className="edition-detail">
   {t('校读　这里的“白劳德”是美国共产党人厄尔·白劳德。《德黑兰》一书可查作者署名和副标题。|Textual note　白劳德 is Earl Browder. The link gives the author’s name and the subtitle of Teheran.|校記　ここでいう「白労徳」はアメリカの共産主義者アール・ブラウダー。『テヘラン』の原書で署名と副題を確認できる。')}{' '}
   <a href="https://www.marxists.org/archive/browder/1944/teheran-path.htm" target="_blank" rel="noopener noreferrer">{t('查白劳德的《德黑兰》|Browder’s Teheran|ブラウダー『テヘラン』')} ↗</a>
 </aside>
 if(id==='v4-12'&&n===3)return <aside className="edition-detail">
   {t('校读　第四卷第1187页末尾的“解”，接下页开头的“决”。电子底本将页眉的篇名夹在两字之间。中文照录，英日两译按“在进行解决土地问题时”读。|Textual note　The word 解决 (settle) runs across a page break. The digital text puts the running title between 解 and 决. The Chinese column retains it. Both translations follow the continuous sentence in the printed volume.|校記　第四巻の前の頁の末尾に「解」、次の頁の冒頭に「決」とある。電子版ではこの二字の間に柱の篇名が入っている。中国語欄は底本のままとし、英訳と日本語訳は「土地問題を解決するにあたって」と続けて読んだ。')}{' '}
   <a href="https://ebook.theorychina.org.cn/ebook/upload/storage/files/2022/07/26/6824fdc14cb3177c1199dbd1e97f7d6013320/files/basic-html/page77.html" target="_blank" rel="noopener noreferrer">{t('第1187页|p. 1187|1187頁')} ↗</a>{' '}
   <a href="https://ebook.theorychina.org.cn/ebook/upload/storage/files/2022/07/26/6824fdc14cb3177c1199dbd1e97f7d6013320/files/basic-html/page78.html" target="_blank" rel="noopener noreferrer">{t('第1188页|p. 1188|1188頁')} ↗</a>
 </aside>
 if(id==='v4-63'&&n===0)return <aside className="edition-detail">
   {t('校读　说到航空母舰，声明写“两艘”，编注〔2〕写“一两艘”。四月二十六日，丘吉尔在英国下院说的是“one aircraft carrier, if not two”。同日艾德礼所说的通航条件，声明在下文逐项答复。|Textual note　The statement says “two aircraft carriers”. Note 2 says “one or two”. On April 26 Churchill said “one aircraft carrier, if not two” in the House of Commons. The same record gives Attlee’s account of the terms for passage, which the statement disputes.|校記　空母について、声明は「二隻」、注〔2〕は「一、二隻」とする。四月二十六日のイギリス下院でのチャーチルの発言は「one aircraft carrier, if not two」。同じ議事録に、声明が反論している通航条件についてのアトリーの発言もある。')}{' '}
   <button onClick={()=>examine([id,3])}>{t('读编注〔2〕|Read note 2|注〔2〕を読む')}</button>{' '}
   <a href="https://hansard.parliament.uk/Commons/1949-04-26/debates/e3e10e8e-2138-48e3-8a1b-1f15d35e137e/AttacksOnHmShipsChina" target="_blank" rel="noopener noreferrer">{t('查当日下院记录|Read the Commons debate|当日の下院議事録')} ↗</a>
 </aside>
 if(id==='v4-69'&&n===20)return <aside className="edition-detail">
   {t('校读　这条编注写到了八月的结果。再往前看，一九四七年一月二十二日从北平发出的美国领事电报，记载军事法庭已判皮尔逊强奸罪成立。此后判决经复核被推翻。|Textual note　The note gives the outcome in August. An earlier US consular telegram from Beiping, dated January 22, 1947, reports that a court-martial had found William G. Pierson guilty of rape. The conviction was later overturned on review.|校記　この注には八月の結果が記されている。それに先立つ一九四七年一月二十二日、北平発のアメリカ領事電報は、軍法会議がピアソンに強姦罪で有罪を言い渡したと報じた。判決はその後の審査でくつがえされた。')}{' '}
   <a href="https://history.state.gov/historicaldocuments/frus1947v07/d18" target="_blank" rel="noopener noreferrer">{t('查一月电报|January telegram|一月の電報')} ↗</a>{' '}
   <a href="https://www.cambridge.org/core/books/everyday-occupation/intimate-relations/7EFCAEDB228B9CC7AED86E1C343BD7AB" target="_blank" rel="noopener noreferrer">{t('查审理经过|Account of the proceedings|審理の経緯')} ↗</a>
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
 const pairL=secondLanguage(l,mem)
 const scroll=useRef<HTMLDivElement>(null)
 const citation=useCitationFocus(scroll)
 const content=useRef<HTMLElement>(null)
 const rows=useRef<Array<HTMLElement|null>>([])
 const anchor=useRef<Offset>({at:route.at,f:route.fraction,text:route.column})
 const old=useRef<RouteKey|null>(null)
 type RouteKey=typeof route
 const positioned=useRef(-1)
 const offset=26
 const {speaking,play}=useVoice(id,l)
 const guide=preface(a), sketch=sketches[id],study=studies[id]
 const sourceActivity=route.returnStudy&&(studies[route.returnStudy]||sketches[route.returnStudy])
 const [expandedStudy,setExpandedStudy]=useState(false)
 const [inSheet,showFirst]=useState(false)
 useLayoutEffect(()=>{
   const pane=scroll.current
   const sheet=pane?.querySelector<HTMLDetailsElement>('#deskwork,#reading-plate')
   if(!sheet||!pane)return
   const measure=()=>{
     if(!pane.clientHeight)return
     const y=linkOffset(sheet)
     showFirst(sheet.open&&y<=pane.clientHeight*.4&&y+sheet.offsetHeight>=Math.min(100,pane.clientHeight*.32))
   }
   const size=new ResizeObserver(measure)
   size.observe(sheet);size.observe(pane)
   pane.addEventListener('scroll',measure,{passive:true})
   sheet.addEventListener('toggle',measure)
   measure()
   return ()=>{size.disconnect();pane.removeEventListener('scroll',measure);sheet.removeEventListener('toggle',measure)}
 },[id])
 const startText=()=>{
  const sheet=scroll.current?.querySelector<HTMLDetailsElement>('#deskwork,#reading-plate')
  if(!sheet)return
  const top=linkOffset(sheet)
  read(id,firstText(id),true,sketch?{kind:'sketch',index:0,top,fromBar:true}:{kind:'study',line:0,top,fromBar:true})
 }
 const toc=useMemo(()=>outlineStarts(id),[id])
 const refIndex=useMemo(()=>endnotes(id,blocks),[id])
 const readlines=useMemo(()=>blocks.map(([kind,raw],n)=>{
   const foot=kind==='note'||includedNote(id,n)>=0
   const entry=nearby(id,n)
   const introduction=bookIntroduction(id,n)
   const afterIntro=n===1&&firstText(id)===1
   const see=(target:number,issue?:NoteVariant)=>examine([id,target<0?n:target],issue)
   const m=mem.marks[linkKey(id,n)]
   return <section key={n} ref={el=>{rows.current[n]=el}} data-block={n} className={'text-block'+(foot?' foot':'')+(kind==='h'?' heading':'')+(afterIntro||(introduction&&n>0)?' origin-break':'')+(route.at===n&&n?' located':'')}>
    <button className={'number'+(m?' marked':'')} aria-label={t(ui.note)+' '+(n+1)} onClick={()=>examine([id,n])}>{m?.favorite?<BookmarkCheck/>:m?.note?<NotebookPen/>:n+1}</button>
    {introduction&&<div className="source-caption" data-text-origin="editors">{t(n===0?
      '原书题解　·　正文从 § 2 起|Editors’ note in the book · Text starts at § 2|原書の解題・本文は § 2 から':
      '原书题解|Editors’ note in the book|原書の解題')}</div>}
    {afterIntro&&<div className="source-caption" data-text-origin="author">{t('正文|Text|本文')}　·　{issued(a.date,l)}</div>}
    <div className="cols">
     <div className="lang-block" lang={locales[l]}>{bodyText(id,n,l,mem.breaks,see,refIndex)}</div>
     {pairL&&<div className="lang-block parallel" lang={locales[pairL]}>{bodyText(id,n,pairL,mem.breaks,see,refIndex)}</div>}
    </div>
    {editorialNotes[id]?.includes(n)&&<EditionDetail id={id} n={n}/>}
    {(foot||/(?:参看|见)本[书卷]/.test(raw))&&<SeeAlso id={id} n={n}/>}
    {sketch?.at===n&&<Sketch spec={sketch}/>}
    {study&&(guide.pair.focus[0]===n||study.sources.some(([i])=>i===n))&&<StudyBack spec={study}/>}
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
 const tools:Point=citation?[citation.id,citation.at]:[id,line]
 const fav=!!mem.marks[linkKey(...tools)]?.favorite
 const quoted=citation&&find(citation.id)
 const scope=quoted?t('引文|Cited|引用')+' '+['I','II','III','IV'][quoted.vol-1]+' · '+num(quoted.order)+' · § '+(tools[1]+1):''
 const title=[...toc].reverse().find(n=>n<=line)
 const section=title!==undefined&&(title>0||blocks[0][0]==='h')?entryText(id,title,l):t(a.titles)
 const contained=includedNote(id,line)
 const noteRef=blocks[contained>=0?contained:line]
 const noteId=noteRef?.[0]==='note'?noteRef[1].match(/^〔(\d+)〕/u)?.[1]:undefined
 const span=a.date.match(/\/(\d{4})(?:-|$)/)?.[1]
 const year=a.date.slice(0,4)+(span&&span!==a.date.slice(0,4)?'–'+span.slice(-2):'')
 const where=[['I','II','III','IV'][a.vol-1]+' · '+num(a.order),year,line>0&&bookIntroduction(id,line)?t('题解|Note|解題'):noteRef?.[0]==='note'?t('编注|Note|編注')+(noteId?' '+noteId:''):''].filter(Boolean).join('  ·  ')
 const sceneCaption=t(mem.moments[visit.id]!==undefined?'上次|Last|前回':'相关|Related|関連')+' '+num(route.visit+1)
 const related=trail[guide.scene]
 const previous=tables.meta[idx-1],next=tables.meta[idx+1]
 return <div id="reader" data-article={id} data-dual={mem.dual} data-stock={mem.paper} style={{'--pt':mem.size+'px'} as CSSProperties}>
  <nav className="book-head" data-cited-work={citation?.id} data-cited-at={citation?.at}>
   {citation&&quoted?<button className="toc-btn back-to-reading" onClick={()=>citation.control.click()}
    aria-label={scope+' · '+t(quoted.titles)+' · '+t('收起引文|Close excerpt|引用を閉じる')}>
    <CornerUpLeft/><span className="pocket"><small>{scope}</small><b>{t('收起引文|Close excerpt|引用を閉じる')}</b></span>
    <span className="chapter-tab">{scope}　{t(quoted.titles)}</span></button>:
   <button className="toc-btn" onClick={()=>open('outline')} aria-label={t('篇内目录与查找|Contents and find|目次と検索')+' · '+t(a.titles)+' · § '+(line+1)} aria-pressed={drawer==='outline'}><List/><span className="pocket"><small>{where}</small><b>{t(a.titles)}</b></span><span className="chapter-tab">{section.slice(0,160)}</span><ChevronDown/></button>}
   <div>
    <button title={t(fav?ui.unmark:ui.mark)} aria-pressed={fav} onClick={()=>toggleMark(...tools)}>{fav?<BookmarkCheck/>:<Bookmark/>}</button>
    <button title={t(ui.note)} data-pen onClick={()=>examine(tools)}><NotebookPen/></button>
    <button title={t(speaking<0?'朗读当前段|Read this passage aloud|この段落を朗読':'停止|Stop|停止')} aria-pressed={speaking>=0} onClick={()=>play(tools[1],tools[0])}>{speaking<0?<Volume2/>:<Square/>}</button>
    <button title={t('排版与对照|Type & parallel text|組版と対訳')} data-settings aria-pressed={drawer==='settings'} onClick={()=>open('settings')}><Settings2/></button>
    <button title={t('出处|Sources|出典')} data-source onClick={()=>sources(tools)}><ScrollText/></button>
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
       <small>{t('本版导读　·　写作缘起|Reader’s guide · Why this piece was written|本版の解説・執筆の背景')}</small>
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
   {inSheet&&!sourceActivity?<button data-start-text className="return-study" title={t(a.titles)} onClick={startText}><BookOpen/><span>{t('读正文|Read text|本文へ')}</span></button>:
    sourceActivity?<button data-back data-cross-return className="return-study" title={t(sourceActivity.title)} onClick={()=>history.back()}><CornerUpLeft/><span>{t(shortReturn(route.returnStudy!))}</span></button>:
    study&&expandedStudy?<StudyBack spec={study} bar/>:<button data-back onClick={back} aria-label={sceneCaption+' · '+t(visit.name)} title={t(mem.moments[visit.id]!==undefined?'上次行程|Last scene|前の場面':'相关现场|Related scene|関連場面')+' · '+t(visit.name)}><CornerUpLeft/><span className="scene-short">{sceneCaption}</span><span className="scene-long">{t(visit.name)}</span></button>}
   <button className="first" onClick={()=>read(id,0)}>{t('篇首|Top|冒頭')}</button>
   <PositionControl max={max}/>

  </nav>
 </div>
}
function CitationCheck({id,line,issue}:{id:string;line:number;issue:NoteVariant}){
 const {t,read,examine}=useInk()
 const first=tables.cn[id].findIndex(b=>b[0]==='note')
 const marker=zh(id,line).match(splitMarkers)?.[0]||''
 const printed=numberOf(issue.printed),volOne=id==='v1-15'
 const compare=volOne?(printed===5?4:6):34
 const target=tables.cn[id].findIndex(([kind,s])=>kind==='note'&&s.startsWith('〔'+compare+'〕'))
 const explanation=volOne?
  '底本在十二月决议后列了两个注号，八月致国民党书后列了三个。参校本在这两处各列一注，依次为〔4〕和〔6〕。|This copy gives two references after the December resolution and three after the August letter to the Kuomintang. The comparison copy has one in each place, 〔4〕 and 〔6〕 respectively.|底本では十二月決議の後に二つ、八月の国民党宛書簡の後に三つの注番号が並ぶ。対校本はそれぞれ〔4〕と〔6〕だけを掲げている。':
  '底本的第三十五注讲留学，往下再无第三十六注。参校本在论大资产阶级和民族资产阶级的这两段末尾都标〔34〕，说明增写的时间。|Endnote 35 in this copy is about students abroad. There is no note 36. The comparison copy marks both passages, on the big bourgeoisie and on the national bourgeoisie, with 〔34〕, which explains when they were added.|底本の注〔35〕は留学生の話で、注〔36〕はない。対校本では大ブルジョアジー、民族ブルジョアジーを論じた二つの段落の末尾に、それぞれ加筆の時期を示す〔34〕が付く。'
 const page=volOne?'https://ebook.theorychina.org.cn/ebook/upload/storage/files/2022/07/26/a997a10380dffb8e19c75716cb048b8e28653/files/basic-html/page269.html':comparisonCopy+(printed===35?'311':'312')+'.html'
 const pageLabel=volOne?'第一卷第253页|Vol. I, p. 253|第一巻253頁':printed===35?'第二卷第639页|Vol. II, p. 639|第二巻639頁':'第二卷第640页|Vol. II, p. 640|第二巻640頁'
 return <aside className="citation-check" data-status={issue.missing?'missing':'shifted'}>
   <b>{t('正文|Text|本文')} {issue.printed}{issue.missing?' · '+t('底本注号有异|Numbering differs|底本の注番号に異同あり'):' → '+t('篇末|Endnote|末尾')+' '+marker}</b>
   <p>{t(issue.missing?explanation:matchedText)}</p>
   {issue.missing&&target>=0&&<div className="edition-detail">
    <button data-compare-note={compare} onClick={()=>examine([id,target])}>{t('对照篇末编注|Compare endnote|末尾の注を参照')} 〔{compare}〕</button>{' '}
    <a href={page} target="_blank" rel="noopener noreferrer">{t(pageLabel)} ↗</a>
   </div>}
   {issue.missing&&first>=0&&<button className="link" data-notes-start onClick={()=>read(id,first)}>{t('查本篇全部注释|See all endnotes|本文の注を一覧する')} <ArrowUpRight/></button>}
 </aside>
}
export function Note(){
 const {t,note,variant,lang,read,toggleMark,mem,open}=useInk()
 const [id,n]=note,article=find(id)!,m=mem.marks[linkKey(id,n)]
 const text=noteRange(id,n)
 const citation=tables.cn[id][n][0]==='note'||includedNote(id,n)>=0
 const pact=id==='v4-61'&&includedNote(id,n)===9
 const other=secondLanguage(lang,mem)
 const copies=text.map(k=><Fragment key={k}><p lang={locales[lang]}>{atText([id,k],lang)}</p>
   {other&&<p lang={locales[other]}>{atText([id,k],other)}</p>}</Fragment>)
 const excerpt=<>
  <div className="note-extract">
   {pact?<Agreement at={n} key={n} other={other}>{copies}</Agreement>:copies}
  </div>
  <EditionDetail id={id} n={n}/>
  <SeeAlso id={id} n={n}/>
 </>
 const writing=<>
  <div className="actions">
   <button className="link" onClick={()=>toggleMark(id,n)}>{m?.favorite?<BookmarkCheck/>:<Bookmark/>}{t(m?.favorite?ui.unmark:ui.mark)}</button>
   <button className="link" onClick={()=>read(id,n,true)}><BookOpen/>{t(ui.locate)}</button>
  </div>
  <label className="write">{t('批注 · 自动保存|Annotation · autosaved|メモ・自動保存')}
   <textarea rows={3} value={m?.note||''} maxLength={8000} onChange={e=>toggleMark(id,n,{note:e.target.value})}/></label>
 </>
 return <>
  <div className="eyebrow">{vol(article.vol,lang)}　·　§ {n+1}</div><h3>{t(article.titles)}</h3>
  {variant&&<CitationCheck id={id} line={n} issue={variant}/>}
  {citation&&!pact&&excerpt}
  {pact?<details className="pact-writing" key={n}>
   <summary>{t('收藏、定位与批注|Bookmark, locate or annotate|しおり・位置・メモ')}　§ {n+1}</summary>
   {writing}
  </details>:writing}
  {(!citation||pact)&&excerpt}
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
 const heads=useMemo(()=>outlineStarts(id),[id])
 const current=heads.filter(n=>n<=line).pop()!
 const next=heads.find(n=>n>line)
 const marker=useRef<HTMLButtonElement>(null)
 const [start,set]=useState(String(line+1))
 const rows=q?blocks.flatMap(([,s],n)=>s.toLowerCase().includes(q)||atText([id,n],lang).toLowerCase().includes(q)?[n]:[]):heads
 function locate(){
   marker.current?.focus({preventScroll:true})
   marker.current?.scrollIntoView({block:'center'})
 }
 return <div className="outline">
  <h3>{t(article.titles)}</h3>
  <div className="fields"><Search/><input type="search" placeholder={t('在本篇查找|Find in this work|この篇を検索')} value={value} onChange={e=>{lastId=id;lastSearch=e.target.value;put(lastSearch);showTerms(false)}}/></div>
  <div className="tools-row">
   <form onSubmit={e=>{e.preventDefault();read(id,safe(Math.floor(+start)-1,0,blocks.length-1),true)}}>§ <input aria-label={t(ui.paragraph)} type="number" min={1} max={blocks.length} value={start} onChange={e=>set(e.target.value)}/> / {blocks.length}<button aria-label={t('跳到该段|Go to passage|指定した段落へ')}><ArrowRight/></button></form>
   {!!words.length&&<button onClick={()=>showTerms(!terms)}>{t(terms?'目录|Contents|目次':'名词小注|Key terms|用語注')}　{terms?'':words.length}</button>}
   {id===report&&<button onClick={()=>open('fourteen')}>{t('十四件大事|14 measures|十四項目')}</button>}
  </div>
  {terms?words.map(w=><button key={w.aliases} className="item" onClick={()=>read(id,w.at,true)}><b>{t(w.name)}　§ {w.at+1}</b><p>{t(w.definition)}</p></button>):<>
   {q?<div className="outline-where"><span>{t('匹配的段落|Matching passages|該当する段落')}　{rows.length}</span>
    <button onClick={()=>{lastSearch='';put('')}}>{t('返回目录|Show contents|目次に戻る')}</button>
   </div>:<div className="outline-where">
    <span>{t('目录与段首|Headings & openings|見出しと段落の冒頭')}</span>
    <button onClick={locate} data-locate>{t('读到这里|You are here|現在地')}　§ {line+1}</button>
   </div>}
   {rows.map(n=>{
    const s=q?atText([id,n],lang):entryText(id,n,lang)
    const active=q?n===line:n===current
    const label=bookIntroduction(id,n)
    return <button className="heading-link" key={n} ref={active?marker:null} data-contents-at={n} onClick={()=>read(id,n,true)} aria-current={active?'location':undefined}>
     <small>{n+1}</small><span>{!q&&label&&<b>{t('原书题解|Editors’ note in the book|原書の解題')}</b>}{!q&&n===1&&firstText(id)===1&&<b>{t('正文|Text|本文')}</b>}
     {cut(q&&!s.toLowerCase().includes(q)?zh(id,n):s,q,lang==='en'?104:52)}
     {!q&&(active||n===next)&&<em>{!active?t('接下来|Next|次の箇所'):n===line?t('正在读|Reading now|いま読んでいる箇所'):
       t('本节开头|Section start|この節の冒頭')+' · § '+(current+1)+'–'+(next??blocks.length)}</em>}</span><ChevronRight/></button>
   })}
  </>}
 </div>
}
