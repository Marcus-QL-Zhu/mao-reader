import {useLayoutEffect,useRef,type ReactNode} from 'react'
import {ArrowUpRight,ChevronDown,ChevronUp,RotateCcw,CornerUpLeft,Hand,Minus,Plus,Check} from 'lucide-react'
import {issued} from '../src/book'
import {atText,useInk} from './model'
import {linkOffset,refocusLink,resumeSheet,focusSheet} from './sourceReturn'
import type {Study as Spec} from './studies'
import {allocate,workdays,debtStatus} from './studyMath'
import {Train,Plough,CaseEmblem} from './StudyPrints'
import {Workshop} from './period/Workshop'
import './study.css'
import {shortReturn} from './readings'
import {Leaves,Occasion,OccasionEnd} from './readings/Leaves'
import {annotations} from './annotations'

function show(node:HTMLDetailsElement){
 const pane=node.closest<HTMLElement>('#pages')
 if(!pane)return
 const target=pane.scrollTop+node.getBoundingClientRect().top-pane.getBoundingClientRect().top-10
 pane.scrollTop=target
 pane.dispatchEvent(new Event('scroll'))
 focusSheet(node)
}
export function StudyBack({spec,bar=false}:{spec:Spec;bar?:boolean}){
 const {t}=useInk()
 const label=t(spec.print?'回到篇首对读|Back to the comparison|冒頭の対照に戻る':'回到篇首互动|Back to the activity|冒頭の体験に戻る')
 return <button className={bar?'return-study':'study-back'} data-back={bar||undefined} title={label+' · '+t(spec.title)} aria-controls="deskwork" onClick={()=>{
   const node=document.querySelector<HTMLDetailsElement>('#deskwork')
   if(!node)return
   if(node.open)show(node)
   else node.open=true
 }}><CornerUpLeft/>{bar?<span>{t(shortReturn(spec.kind))}</span>:<span>{label}　{t(spec.title)}</span>}</button>
}
export function Study({spec,onExpanded}:{spec:Spec;onExpanded?:(open:boolean)=>void}){
 const {t,article,lang,route,read,patch,mem}=useInk()
 const ref=useRef<HTMLDetailsElement>(null)
 const {kind,print}=spec
 const material=print||spec.setup
 const focus=annotations[article.id].focus
 const sources=[focus,...spec.sources.filter(([n])=>n!==focus[0])]
 const move=useRef(0)
 const restoring=useRef(false)
 const locate=()=>{
   cancelAnimationFrame(move.current)
   move.current=requestAnimationFrame(()=>{move.current=requestAnimationFrame(()=>{if(ref.current?.open)show(ref.current)})})
 }
 useLayoutEffect(()=>{
   const from=route.returnTo
   if(from?.kind==='study'){
     restoring.current=true
     ref.current!.open=true
     move.current=requestAnimationFrame(()=>{move.current=requestAnimationFrame(()=>{
       restoring.current=false
       if(from.fromBar&&ref.current){resumeSheet(ref.current,from.top);return}
       const buttons=Array.from(ref.current?.querySelectorAll<HTMLElement>('[data-source-line]')||[])
       refocusLink(buttons.find(el=>Number(el.dataset.sourceLine)===from.line),from.top)
     })})
   }else if(route.tryPage){
     const already=ref.current!.open
     ref.current!.open=true
     if(already)locate()
     // Respect the reader's own scrolling once the fonts have settled.
     const here=ref.current
     void document.fonts.ready.then(()=>{if(here?.isConnected&&here.open)locate()})
   }
   return ()=>{restoring.current=false;cancelAnimationFrame(move.current)}
 },[route])
 const reset=()=>{
   const decisions={...mem.decisions}
   for(const k of Object.keys({...spec.limits,...spec.archived}))delete decisions['study-'+k]
   patch({decisions})
   locate()
 }
 const scenario={bonds:Bonds,lineup:Lineup,debt:Debt,ox:Ox,assembly:Assembly,rail:Rail,proof:Proof}
 const Play=scenario[kind as keyof typeof scenario]
 return <details id="deskwork" className="study" data-study={kind} data-reading={print?.form} ref={ref} onToggle={e=>{
   const expanded=e.currentTarget.open
   onExpanded?.(expanded)
   patch({study:expanded?article.id:undefined})
   if(expanded&&!restoring.current)locate()
 }}>
   <summary>
     <CaseEmblem kind={spec.setup?.board.kind||kind}/>
     <span><small>{t(print?'篇前对读|Before reading|本文を読む前に':'历史互动|Explore the period|歴史をたどる')}　·　{issued(article.date,lang)}</small><b>{t(spec.title)}</b></span>
     <ChevronDown/>
   </summary>
   <div className="study-body">
     <p className="occasion-title">{t(article.titles)}</p>
      <Occasion id={article.id}/>
     {print?<Leaves spec={print}/>:<>
     <p className="case-prompt"><em>{t(spec.setup?.sourceExample?'补充史料|Related evidence|補足史料':spec.model?'设例|Example|仮定の例':'据本文|From the text|本文に沿って')}</em>{t(spec.prompt)}</p>
     {spec.setup?<Workshop board={spec.setup.board}/>:<Play/>}
     </>}
     <OccasionEnd id={article.id}/>
     <div className="study-sources">
       <small>{t('翻到书里|Read the passage|本文を開く')}</small>
       {sources.map(([i,label])=><button key={i} data-source-line={i} onClick={e=>read(article.id,i,true,{kind:'study',line:i,top:linkOffset(e.currentTarget)})}><b>§ {i+1}</b>{t(label)}<ArrowUpRight/></button>)}
       {spec.related&&<button data-source-line={-1} data-cross-study={spec.related[0]} onClick={e=>{
          const [id,at]=spec.related!
          read(id,at,true,{kind:'study',line:-1,top:linkOffset(e.currentTarget)})
        }}><b>{spec.related[0].slice(1).replace('-',' · ')} § {spec.related[1]+1}</b>{t(spec.related[2])}<ArrowUpRight/></button>}
       {material?.externals?.map(([id,at,label],j)=><button key={id+'-'+at} data-source-line={-2-j} data-cross-study={id} onClick={e=>{
          read(id,at,true,{kind:'study',line:-2-j,top:linkOffset(e.currentTarget)})
       }}><b>{id.slice(1).replace('-',' · ')} § {at+1}</b>{t(label)}<ArrowUpRight/></button>)}
     </div>
     {!!material?.references?.length&&<div className="period-citations"><small>{t('补查史料（联网）|Further sources (online)|参照資料（要ネット接続）')}</small>
       {material.references.map(([name,url])=><a href={url} key={url} target="_blank" rel="noreferrer">{t(name)} <ArrowUpRight size={16}/></a>)}
     </div>}
     <div className="study-controls">
       {!print&&<button onClick={reset}><RotateCcw/>{t('重来|Reset|初めから')}</button>}
       <button onClick={()=>{const el=ref.current!;el.open=false;show(el)}}><ChevronUp/>{t('收起|Close|閉じる')}</button>
     </div>
   </div>
 </details>
}
function useMark(name:string,initial=0){
 const {choice,setChoice}=useInk(),key='study-'+name
 return [choice(key,initial),(n:number)=>setChoice(key,n)] as const
}
function Mark({name,options,label,initial=0}:{name:string;options:string[];label:string;initial?:number}){
 const [value,put]=useMark(name,initial)
 const {t}=useInk()
 return <div className="study-options" role="group" aria-label={t(label)}>
   {options.map((o,i)=><button key={o} aria-pressed={value===i} data-option={name} onClick={()=>put(i)}>{t(o)}</button>)}
 </div>
}
function Result({children}:{children:ReactNode}){
 return <div className="study-result" role="status" aria-live="polite">{children}</div>
}
function Bonds(){
 const {t,lang}=useInk()
 const [a,split]=useMark('bonds',3),[actual,view]=useMark('openbill')
 const {army,capital}=allocate(a)
 const money=(n:number)=>lang==='en'?(n*10000).toLocaleString('en-US')+' yuan':n+t('万元| yuan|万元')
 return <>
   <div className="study-plate bond-paper">
     <header>{t('经济建设公债|Economic construction bonds|経済建設公債')}<span>{t('试分|Your proposal|配分案')}</span></header>
     <div className="bond-totals"><strong>{t('前线经费|Army expenses|戦費')}<b>{money(army)}</b></strong>
       <strong>{t('周转本钱|Working capital|事業資金')}<b>{money(capital)}</b></strong></div>
     <div className="bonds" aria-hidden="true">{Array.from({length:6},(_,i)=><i key={i} data-front={i<a}><span>伍拾</span><b>萬</b></i>)}</div>
     <div className="allocation"><button disabled={a===0} onClick={()=>split(a-1)} aria-label={t('前线少拨五十万元|Move 500,000 yuan to trade|戦費を五十万元減らす')}><Minus/></button>
       <input type="range" value={a} min={0} max={6} onChange={e=>split(+e.target.value)} aria-label={t('拨给前线|For the army|戦費')} aria-valuetext={money(army)}/>
       <button disabled={a===6} onClick={()=>split(a+1)} aria-label={t('前线多拨五十万元|Move 500,000 yuan to the army|戦費を五十万元増やす')}><Plus/></button>
     </div>
     <small>{t('拖动分款。每格五十万元，格数为演算方便而设。|Slide to allocate. Each block represents 500,000 yuan in this model.|目盛りを動かして配分。一目盛り五十万元は試算のための単位。')}</small>
   </div>
   <button className="study-action" data-option="openbill" aria-expanded={!!actual} onClick={()=>view(1-actual)}>
    {t(actual?'折起原分单|Fold up the proposal|原案を閉じる':'拆开一九三三年的分单|Open the 1933 proposal|一九三三年の案を開く')}<ChevronDown/></button>
   <Result>{actual?<><b>{t('战费一百万，本钱二百万。|One million for the army, two million in working capital.|戦費に百万元、事業資金に二百万元。')}</b>
    <span>{t(army>100?'这里留给做买卖的本钱，比你留的多。|The proposal leaves more for trade than your allocation.|当時の案は、あなたの配分より多くの元手を残している。':army<100?'这一张给前线拨的钱，比你拨的多。|The proposal allocates more to the army than you did.|当時の案は、あなたより多くを戦費にあてている。':'你分的两笔，同原文相合。|Your two sums match the proposal.|二つの額は当時の案と一致する。')}</span>
    {t('后面这一笔，打算借给合作社、粮食调剂局、对外贸易局。钱借出去，谷子才有本钱运走，盐布才有本钱买来。|The second sum was to be lent to cooperatives and the grain and trade bureaus. They needed cash to ship grain out and buy salt and cloth.|事業資金の二百万元は協同組合、食糧調節局、対外貿易局に貸す予定だった。穀物を送り出すにも、塩や布を買うにも元手が要る。')}</>
    :t('一担谷，万安、泰和的农民卖五角，运到赣州，商人卖四块。报告列这笔账，接下去才谈公债。|Farmers in Wan’an and Taihe sold a load of grain for half a yuan. In Ganzhou the merchants sold it for four. That example comes just before the bond proposal.|万安と泰和で農民が五角（半元）で売った穀物一担を、商人は贛州で四元で売った。報告はその勘定から公債の話に移る。')}</Result>
 </>
}

function Lineup(){
 const {t,article,lang}=useInk()
 const [byAction]=useMark('lineup')
 const labels=['德日意侵略阵线|The German, Japanese and Italian aggressor bloc|独日伊の侵略陣営','日本国内工农|Workers and peasants in Japan|日本国内の労働者と農民','朝鲜工农|Korean workers and peasants|朝鮮の労働者と農民']
 const texts=byAction?[
   ['反对|Oppose|反対する',[0]],['联合|Join forces with|手を結ぶ',[1,2]]
 ] as const:[
   ['提到日本|Japan is named|日本の名がある',[0,1]],['提到朝鲜|Korea is named|朝鮮の名がある',[2]]
 ] as const
 return <>
   <Mark name="lineup" options={['按地名|By place|地名別','按主张|By action|行動別']} label="两种排法|Ways to sort|二通りの分け方"/>
   <div className="study-plate lineup" data-order={byAction}>
     <header>{t('抗日救国十大纲领　五|Ten-Point Programme · V|抗日救国十大綱領　第五項')}</header>
     {texts.map(([key,members],j)=><div className="lineup-row" key={j}>
       <b>{t(key)}</b><div>{members.map(i=><div key={i} data-actor={i}><span>§ {i===0?34:35}</span>{t(labels[i])}</div>)}</div>
     </div>)}
   </div>
   <Result>{byAction?<><q>{atText([article.id,34],lang)}</q>
    {t('这是纲领向各方发出的主张。从这句话还看不出，当时有多少人响应。|The programme called for a coalition. This sentence cannot tell us how many people responded.|これは綱領の呼びかけである。実際に何人が応じたかは、この一文からはわからない。')}</>:
    t('两处都有“日本”二字。把排法换一换，看纲领主张同谁一道反对侵略。|Japan appears twice. Sort by action to see whom the programme calls on to oppose aggression together.|二か所に「日本」とある。行動別にすると、誰とともに侵略に反対しようとしたのかが見えてくる。')}</Result>
 </>
}
function Debt(){
 const {t}=useInk()
 const [place,stamp]=useMark('county'),[note]=useMark('debtrecord')
 const status=debtStatus(place,note)
 const findings={
  unknown:['查地界|Location?|地域を確認','借据只写某村，先从边区辖册查村名。|The note gives a village name. Look up its jurisdiction first.|証書には村名しかない。まず管轄を確かめる。'],
  unverified:['查旧账|Check debt|旧帳を確認','村名查到了。再查旧账，看国内和平开始时这笔债废了没有。|The village is listed. Now check whether the debt had already been cancelled when domestic peace began.|村名が見つかった。国内に和平が訪れた時点で、すでに取り消されていた借金かを調べる。'],
   protected:['不得擅改|Protected|変更不可','国内和平开始时，村在边区管内，债也已经废了。照第一条，债主不能凭这张旧借据，擅自把废掉的债再算回来。|When domestic peace began, the village was under Border Region jurisdiction and the debt had already been cancelled. Under Article One, the creditor could not revive it simply by producing this IOU.|国内に和平が訪れた時点で、村は辺区の管内にあり、債務もすでに取り消されていた。第一条によれば、貸し手が古い証書を持ち出しても勝手に債務を復活させることはできない。'],
  undecided:['仍待查|Pending|未確認','这一页缺了。查不出曾经废债，不能反过来就断定旧债照讨。布告第一条管的范围有限。|A page is missing. No record of cancellation does not establish a right to collect. Article One covers a particular set of cases.|その頁がない。取り消しの記録が見つからないだけで、取り立ててよいとは決められない。第一条の対象には限りがある。']
 }[status]
 return <>
   <div className="study-plate debt-file">
     <header>{t('陕甘宁边区　民国二十七年|Shaanxi–Gansu–Ningxia · 1938|陝甘寧辺区　一九三八年')}</header>
     <div className="file-body">
       <b>{t('旧借据|Old loan note|旧借用証書')}</b>
        <div>{t(place?'和平开始时，村归边区管|Under regional authority when peace began|和平の始まりに辺区の管内':'村名尚未核对|Village not checked|村名未照合')}</div>
        <div>{t(note===0?'债册未翻|Register closed|債務台帳は未確認':note===1?'那时已经废债|Already cancelled by then|当時すでに取り消し済み':'此页散失，废债与否不详|Page missing, status unknown|該当頁がなく未確認')}</div>
       <strong className="document-stamp">{t(findings[0])}</strong>
     </div>
     <button className="study-action" data-option="county" aria-pressed={!!place} onClick={()=>stamp(1-place)}>
       {place?<Check/>:<Hand/>}{t('核对辖册|Check jurisdiction|管轄を照合')}</button>
     <Mark name="debtrecord" label="旧债册|Debt register|債務台帳" options={['未查|Unchecked|未確認','已废债|Cancelled|取り消し済み','缺一页|Page lost|一頁欠落']}/>
   </div>
   <Result>{t(findings[1])}</Result>
 </>
}
function Ox(){
 const {t}=useInk()
 const [one]=useMark('fieldone'),[two]=useMark('fieldtwo')
 const {a,b,total}=workdays(one,two)
 const choices=['各干各的|Work apart|別々に','合做甲田|A together|甲を手伝う','合做乙田|B together|乙を手伝う']
 return <>
   <div className="study-plate plough-slip">
     <header>{t('两天的农活|Two days’ work|二日間の農作業')}<b>{t('已翻|Ploughed|耕した畑')} {total} / 2</b></header>
     <div className="field-grid">
       {[a,b].map((ready,i)=><div key={i} data-ploughed={ready}>
         <Plough worked={ready} ox={(two||one||1)===i+1}/>
         <span>{t(i?'乙田|Field B|乙の畑':'甲田|Field A|甲の畑')}　{t(ready?'翻过了|Ready|済み':'未翻|Waiting|未耕')}</span>
       </div>)}
     </div>
     {['第一天|Day 1|一日目','第二天|Day 2|二日目'].map((day,i)=><div key={day} className="day-plan"><b>{t(day)}</b><Mark label={day} name={i?'fieldtwo':'fieldone'} options={choices}/></div>)}
   </div>
   <Result>{t(total===2?'两块田都翻过了。乙家有人，给甲家帮了一天工。轮到乙家的田，甲家把牛牵了来。还工怎样算，两家自行商量。|Both fields are ploughed. B supplied a day of labour for A. A lent the ox for B’s field. The neighbours decide how to settle the exchange.|二枚とも耕せた。甲の畑には乙が一人手伝いに行き、乙の畑には甲が牛を連れてきた。どう精算するかは両家で相談する。':
    one===two&&one?'两天都排给了同一块田。另一家还在等牛或等人。|Both days went to the same field. The other family is still waiting for help or an ox.|同じ畑に二日とも割り当てた。もう一軒は牛か人手を待っている。':
    total?'还剩一块田。另一天单干，甲家凑不齐人，乙家没有牛。|One field remains. On their own A lacks a second worker and B lacks an ox.|一枚が残った。別々に働く日には、甲は人手、乙は牛が足りない。':
    '人和牛合起来是够的。分开算，甲家差一个人，乙家差一头牛。|Taken together they have enough. Separately, A is one worker short and B is missing an ox.|合わせれば足りる。別々だと甲は一人、乙は牛一頭が足りない。')}</Result>
   <p className="study-note">{t('只算翻过几块田。收成多少，不能由此推定。原文另有一层要紧的话，须得农民自己情愿。|The model counts fields, not yields. The text also insists that participation be voluntary.|ここで数えるのは耕した畑だけで、収穫量まではわからない。本文は自発的な参加も重んじている。')}</p>
 </>
}
function Assembly(){
 const {t}=useInk()
 const [b]=useMark('assembly'),[district]=useMark('ballot')
 const parties=['国民党|Kuomintang|国民党','共产党|Communist Party|共産党','民主同盟|Democratic League|民主同盟','无党派代表|Independents|無党派の代表']
 const regions=['日军占领区|Japanese occupation|日本軍占領区','国民党统治区|Kuomintang rule|国民党統治区','解放区|Liberated areas|解放区']
 const voters=!b?[
   '可以先议抗战。只要家乡还被日军占着，你还不能参加第二步的自由选举。|The coalition could discuss the war. While your district remains under Japanese occupation you still cannot vote freely in the second stage.|抗戦を話し合うことはできる。日本軍の占領が続く間は、第二段階の自由選挙に加われない。',
   '眼下由党派及无党派代表协商。你的选票要等到第二步，届时能不能自由选举，须另看条件。|Party and non-party representatives confer first. Your ballot comes later, when a free election must be possible.|各党派と無党派代表の協議が先だ。投票は第二段階。その時点で自由に選べる条件が必要だ。',
   '中共有一席参加协商。家乡的代表还要到第二步才能由你来选。|The Communist Party has a seat at the talks. Only in the second stage do you vote for a delegate of your own.|共産党が協議の席に着く。自分で地元の代表を選ぶのは第二段階だ。'
 ]:[
   '你的家乡还在日军占领之下。眼下召开大会，当地的人民不能参加选举。|Your home is still under Japanese occupation. If the assembly meets now, the people there cannot vote.|住んでいる所はまだ日本軍の占領下にある。今大会を開いても、地元の人は選挙に参加できない。',
   '你住在国民党统治区。报告说当地的人民没有自由。自由选举这一条，先就成了问题。|You live under Kuomintang rule. In Mao’s account, people there lack the freedoms needed for a free election.|国民党の統治区に住んでいる。報告によれば、ここでは人々に自由がなく、自由な選挙の前提が欠けている。',
   '你住在解放区。报告说，国民党政府不承认解放区。本地人选出的代表，大会认不认呢？|You live in a liberated area. Mao says the Kuomintang government does not recognise it. Would the assembly seat the delegates you chose?|解放区に住んでいる。報告では、国民党政府は解放区を承認していないという。地元で選んだ代表は大会の席に着けるだろうか。'
 ]
 const a=['各党派和无党派代表协商|Parties and independents confer|諸党派と無党派の代表が協議','成立临时联合政府|Form an interim coalition|臨時連合政府をつくる','自由选举，召开国民大会|Hold free elections and convene a National Assembly|自由選挙を経て国民大会を開く','成立正式联合政府|Form a permanent coalition|正式の連合政府をつくる']
 const c=['由国民党一方筹办|Kuomintang organises on its own|国民党が単独で準備','先开国民大会|Convene a National Assembly first|先に国民大会を開く','在会上通过宪法|Adopt a constitution there|その席で憲法を採択','现政府据此取得合法外观|Incumbent government gains an appearance of legitimacy|現政府が合法の外観を得る']
 return <>
   <Mark name="assembly" label="两种主张|Two positions|二つの案" options={['先行协商|Consult first|協議が先','先开大会|Assembly first|大会が先']}/>
   <div className="study-plate process">
    <header>{t(b?'报告对另一办法的描述|The alternative as Mao described it|報告が描いたもう一つの案':'报告人主张的次序|The sequence Mao proposed|報告者が提案した順序')}</header>
     <div className="organisers">
       <small>{t(b?'筹备由一方主持|Preparation in one party’s hands|準備を主導する一党':'参加协商的四方|Four parties to the talks|協議に加わる四者')}</small>
       {parties.map((name,i)=><span key={name} data-seated={!b||!i}>{t(name)}</span>)}
     </div>
    <ol key={b}>{(b?c:a).map((line,i)=><li key={line} data-key={i===(b?1:2)}>
     <span>{b?'0'+(i+1):i<2?'Ⅰ':'Ⅱ'}</span>
     <b>{!b&&i%2===0&&<small className="assembly-stage">{t(i===0?'第一步 · 目前|First stage · Now|第一段階　当面':'第二步 · 将来|Second stage · Later|第二段階　将来')}</small>}{t(line)}</b>
    </li>)}</ol>
   </div>
   <Result>{t(b?'先由一党筹办，谁来参加、谁来主持，在开会以前就定了。末栏写的是毛泽东对这一办法的批评。|When one party makes the arrangements, much about participation and control is decided beforehand. The final line gives Mao’s criticism.|一党が準備を進めると、参加者と主導権が開会前に決まってしまう。最後の欄はこの案に対する毛沢東の批判。':
   '这条路上，国民大会开会以前，先有各方面参加的临时政府。正式政府还要等到选举和大会以后。|In this proposal an interim government of several groups precedes the assembly. A permanent government follows the election and the assembly.|この案では国民大会の前に諸勢力が加わる臨時政府を置く。正式の政府は選挙と大会を経てつくる。')}</Result>
   <div className="ballot">
     <b>{t(!b?'协商在先　·　你住在哪里？|If negotiations come first, where do you live?|協議が先なら　あなたの住まいは？':'眼下就开大会　·　你住在哪里？|If the assembly met now, where would you be voting?|今大会を開くとしたら　あなたの住まいは？')}</b>
     <Mark name="ballot" label="选民住处|Where you live|居住地" options={regions}/>
     <div role="status"><small>{t(!b?'对读 §§132–133|Compare §§132–133|第132、133段を比べる':'按报告 §132|Mao’s argument in §132|報告の第132段より')}</small>{t(voters[district])}</div>
   </div>
 </>
}

function Rail(){
 const {t}=useInk()
 const [car,couple]=useMark('wagon'),[sent,signal]=useMark('departure')
 const options=['旅客|Passengers|乗客','货物|Freight|貨物','军队|Troops|軍隊']
 const caption=[
  '回乡的人上了车，没运走的货还堆在站台上。|People board the train for home. The freight stays on the platform.|帰郷する人々が乗り込む。荷物はまだホームに積まれたままだ。',
  '盼着进货的店铺有了着落，回乡的旅客只得等下一班。|The shops will get their goods. People going home must wait for the next train.|店には商品が届く。帰郷する人々は次の列車を待つ。',
  '客货都等着，军队先上车。中共发言人说，国民党正调兵进攻解放区，铁路一通，远处的军队也好调来了。|Passengers and freight wait while soldiers board. The Communist spokesman argued that the Kuomintang was moving troops against the liberated areas. Rail would bring in units from far away.|乗客も荷物も残し、先に兵士が乗る。中共のスポークスマンによれば、国民党は解放区への攻撃に兵を集めていた。鉄道が通じれば、遠方の部隊も送り込める。'
 ]
 return <>
  <div className="study-plate signal-box">
   <header>{t('车站设例|Illustrative station|仮の駅')}<b>{t(sent?'已放行|Cleared|発車許可':'待发|Waiting|待機')}</b></header>
   <Train sent={!!sent} wagon={car}/>
   <div className="study-options" role="group" aria-label={t('挂上车厢|Couple a carriage|車両をつなぐ')}>
     {options.map((item,i)=><button key={i} data-option="wagon" aria-pressed={car===i} onClick={()=>{if(car!==i){signal(0);couple(i)}}}>{t(item)}</button>)}
   </div>
   <button className="study-action train-switch" data-option="departure" aria-pressed={!!sent} onClick={()=>signal(1-sent)}>
    <i aria-hidden="true"/>{t(sent?'重排这一班车|Reset the train|編成をやり直す':'扳动信号，开车|Clear the line|信号を切り替えて発車')}
   </button>
  </div>
  <Result>{t(sent?caption[car]:'眼下停着一列车。换了车厢，盼着通车的人也跟着换了。|The train is at a standstill. Change the carriage and a different group has reason to want the line reopened.|列車が止まっている。車両を替えると、開通を望む人の顔ぶれも変わる。')}</Result>
  <p className="study-note">{t('车次和装载为设例。|The train and its loads are illustrative.|列車と積荷は仮の例。')}</p>
 </>
}
function Proof(){
 const {article,lang,t}=useInk()
 const [four,insert]=useMark('restorefour'),[feb,put]=useMark('restorefeb')
 const pages=(i:number)=>atText([article.id,i],lang)
 const original=pages(12).match(/[“「]([\s\S]+)[”」]/)?.[1]||pages(12)
 const opening=original.split(/[.。]|，(?=邱李)/,1)[0]
 const omitted=pages(11).match(/[“「"]([^”」"]+)[”」"]/)?.[1]||pages(11)
 const [prior,after]=pages(5).replace(/^(?:（四）|\(4\))\s*/,'').split(/(?:⑸|〔5〕)/)
 return <>
   <div className="study-plate proof-board">
     <header>{t('电文校勘|Collating the telegram|電文の校合')}<b>{t('已复原|Restored|復元')} {four+feb} / 2</b></header>
     <div className="proof-leaves">
       <i>Ⅰ</i><i>Ⅱ</i><i>Ⅲ</i>
       {four?<i className="restored">Ⅳ</i>:<i className="void" aria-label={t('有删节|Omission|削除あり')}>…</i>}
       <i className="tail-leaf">{four?'Ⅴ':'Ⅳ'}</i>
     </div>
     <button data-option="restorefour" className="proof-label" aria-pressed={!!four} onClick={()=>insert(1-four)}>
       <span>〔6〕</span>{t(four?'取下原第四点|Remove original point 4|元の第四項を外す':'放回原第四点|Insert original point 4|元の第四項を戻す')}</button>
     <button data-option="restorefeb" className="proof-label" aria-pressed={!!feb} onClick={()=>put(1-feb)}>
       <span>〔5〕</span>{t(feb?'取下二月那句话|Remove the February clause|二月の句を外す':'补进二月那句话|Insert the February clause|二月の句を戻す')}</button>
     <div className="proof-strip">
       {four===1&&<div className="restored"><b>Ⅳ</b> {opening}… <small>〔6〕</small></div>}
       <div><b>{four?'Ⅴ':'Ⅳ'}</b> {prior.trim()}{feb?<mark>〔{omitted}〕</mark>:'〔5〕'}{after}</div>
     </div>
   </div>
   <Result>{t(four?'末一条的号码从四回到了五。原第四点已提到分东西两兵团，西兵团出豫皖，协同刘伯承、邓小平作战。|The final point goes from four back to five. The original fourth point proposed eastern and western forces. The western one was to move into Henan and Anhui to work with Liu Bocheng and Deng Xiaoping.|末項が第四から第五に戻った。元の第四項は東西二兵団に分かれ、西兵団が河南、安徽へ進み、劉伯承、鄧小平と共同で作戦にあたる案を述べていた。':'印本末条编作第四，篇末编注还保存着另一种次序。|The printed text ends at point four. The editorial notes preserve the earlier order.|刊本は第四項で終わっている。巻末の編注には以前の順序が記されている。')}
   </Result>
   <p className="study-note">{t('这里标出删节所在，编注所引长段只排开头。查全段请点编注。|This display marks the cuts and shows the opening of the longer passage. Open the notes for the full text.|削除の箇所を示し、長い引用は冒頭だけを載せた。全文は編注で読める。')}</p>
 </>
}
