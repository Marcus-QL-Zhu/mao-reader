import {useRef,useLayoutEffect,type ReactNode} from 'react'
import {ArrowUp,ChevronDown,FoldVertical} from 'lucide-react'
import {useInk} from './model'
import {linkOffset,refocusLink} from './sourceReturn'
import {safe,type Point} from './catalog'
import './sketches.css'

// Source positions are checked against the included text in checks/woodcut_audit.mjs.
type SketchID='council'|'grain'|'counts'|'years'
export type SketchDef={at:number;title:string;kind:SketchID}
const titles:Record<SketchID,string>={
 council:'九席议夜学|Nine seats, one night school|九つの席と夜学',
 grain:'三年的公粮|Three years of grain|三年間の公糧',
 counts:'两本户口账|Two village registers|二冊の戸籍簿',
 years:'两回预计|Two forecasts|二度の予測'
}
const at=(kind:SketchID,n:number):SketchDef=>({kind,at:n,title:titles[kind]})
export const sketches:Record<string,SketchDef>={
 'v2-33':at('council',3),'v3-05':at('council',2),'v3-12':at('grain',3),
 'v4-30':at('counts',1),'v4-40':at('years',1),'v4-45':at('years',2)
}

function bringHere(node:HTMLDetailsElement|null){
 if(!node)return
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
   const paper=node.closest('#pages')
   if(!paper||!node.open)return
   const y=paper.scrollTop+node.getBoundingClientRect().top-paper.getBoundingClientRect().top
   paper.scrollTop=y-16
   node.querySelector('summary')?.focus({preventScroll:true})
   paper.dispatchEvent(new Event('scroll'))
 }))
}

export function SketchLink({spec}:{spec:SketchDef}){
 const {t}=useInk()
 return <button className="sketch-link" aria-controls="reading-plate" onClick={()=>{
   const node=document.querySelector<HTMLDetailsElement>('#reading-plate')
   if(!node)return
   if(node.open)bringHere(node)
   else node.open=true
 }}><FoldVertical/>{t('图解|Try|図解')} · {t(spec.title)}</button>
}
function Band({prompt,items,k,initial=0}:{prompt?:string;items:string[];k:string;initial?:number}){
 const {choice,setChoice,t}=useInk()
 const v=safe(choice(k,initial),0,items.length-1)
 return <div className="respond" role="group" aria-label={t(prompt||items[v])}>
  {prompt&&<span>{t(prompt)}</span>}
  <div>{items.map((item,i)=><button key={item} data-option={k} aria-pressed={i===v} onClick={()=>setChoice(k,i)}>{t(item)}</button>)}</div>
 </div>
}
function Go({to,children}:{to:Point;children:ReactNode}){
 const {read}=useInk()
 return <button className="sketch-to" onClick={e=>{
   const button=e.currentTarget,index=Array.from(button.closest('details')!.querySelectorAll('button.sketch-to')).indexOf(button)
   read(...to,true,{kind:'sketch',index,top:linkOffset(button)})
 }}>{children}<span>§ {to[1]+1} ↗</span></button>
}
export function Sketch({spec}:{spec:SketchDef}){
 const {t,read,route,article,patch}=useInk()
 const ref=useRef<HTMLDetailsElement>(null)
 const {kind}=spec
 const restoring=useRef(false)
 useLayoutEffect(()=>{
  const from=route.returnTo
  if(from?.kind==='sketch'&&ref.current){
   const sheet=ref.current
   restoring.current=true
   sheet.open=true
   let frame=requestAnimationFrame(()=>{frame=requestAnimationFrame(()=>{
    restoring.current=false
    refocusLink(sheet.querySelectorAll<HTMLElement>('.sketch-to')[from.index],from.top)
   })})
   return ()=>{restoring.current=false;cancelAnimationFrame(frame)}
  }
  if(!route.tryPage||!ref.current)return
  if(ref.current.open)bringHere(ref.current)
  else ref.current.open=true
 },[route])
 const illustrative=kind==='council'||kind==='counts'
 return <details id="reading-plate" className="sketch" ref={ref} data-sketch={kind} onToggle={e=>{
    patch({study:e.currentTarget.open?article.id:undefined})
    if(e.currentTarget.open&&!restoring.current)bringHere(ref.current)
  }}>
  <summary>
   <FoldVertical/><b>{t(spec.title)}</b>
   <small>{t(illustrative?'编者设例|Illustration|仮定の例':'据原文绘制|From the text|本文より')}</small><ChevronDown/>
  </summary>
  <div className="sketch-drawing">
   {kind==='council'?<Council/>:kind==='grain'?<Grain/>:kind==='counts'?<Register/>:<Forecast/>}
  </div>
  <footer><button onClick={()=>{ref.current!.open=false;read(article.id,spec.at,true)}}><ArrowUp/>{t('收起，读原段|Close and read the passage|閉じて本文に戻る')}　§ {spec.at+1}</button></footer>
 </details>
}

const row=(n:number)=>Array.from({length:n},(_,i)=>i)
function Speaker({x,y,party,support}:{x:number;y:number;party:number;support:boolean}){
 const ink=['var(--accent)','var(--sketch-warm)','var(--sketch-grey)'][party]
 return <g transform={'translate('+x+' '+y+')'} fill={ink} stroke={ink} strokeLinejoin="round">
   <path fill="none" strokeWidth="3" d="M-17 25l-2-27 7-4m28 31 3-27-7-4m-30 21h36"/>
   <path stroke="var(--sheet)" strokeWidth="1.35" d="M-9-13q-1-8 9-9 11 1 9 11L6-5 10-1 16 3 19 22-19 22-16 5-7-2-5-6Z"/>
   <path stroke="var(--sheet)" strokeWidth="1" fill="none" d="M-6-4 4 6V22M8-4 2 3M-10 10l-3 11M7 8l2 7M-5-16l9-2"/>
   <g className="vote-arm" data-up={support}>
    <path strokeWidth="1.2" stroke="var(--sheet)" d="M9 7 17-1 16-10 14-11 15-15 18-13 18-21 22-20 24-15 22-9 25 3 14 14Z"/>
   </g>
   <path stroke="var(--sheet)" strokeWidth="1" d="M-21 18H21V25H-21Z"/>
   <path fill="none" stroke="var(--sheet)" d="M-18 21h16l6 1 9-1"/>
   {support&&<path d="M-5-32l4 4 8-9" fill="none" strokeWidth="3"/>}
 </g>
}
function Council(){
 const {t,choice}=useInk()
 const fees=safe(choice('tuition'),0,2),late=!!choice('later')
 // These are invented preferences for a classroom example, never historical votes.
 const votes=[true,true,true,late,fees===2,late&&fees!==1,fees===1,fees===1&&!late,fees===2]
 const count=votes.filter(Boolean).length
 const labels=['共产党员|Communists|共産党員','党外进步人士|Other progressives|党外の進歩派','中间派|Middle group|中間派']
 return <>
  <p>{t('假定村里要添一班夜学。提案的三位党员都赞成。其余六位，做工的怕收工迟，家里没有学童的不愿摊钱。改两处章程，再看举手的人。|Suppose three Communist members propose a night class. Among the other six, workers may arrive late and families with no pupils object to paying. Change the terms and watch the hands.|村に夜学を開くと仮定する。提案した党員三人は賛成。残る六人には仕事が遅くなる人や、生徒のいない家の負担を嫌う人がいる。規則を変えて挙手の変化を見てみよう。')}</p>
  <div className="council-graphic">
   <div className="voters">
    <svg viewBox="0 0 480 162" aria-hidden="true">
     <path d="M5 125 Q240 -52 475 125M4 129Q240 -46 476 129" stroke="var(--paper-rule)" strokeWidth="1.7" fill="none"/>
     {votes.map((s,i)=><Speaker key={i} x={36+51*i} y={53+(i-4)**2*4} party={Math.floor(i/3)} support={s}/>)}
    </svg>
    <div className="seat-key">{labels.map((a,i)=><span key={a}>{t(a)}<b>{votes.slice(i*3,i*3+3).filter(Boolean).length} / 3</b></span>)}</div>
   </div>
   <output aria-live="polite"><b>{count}<span> / 9</span></b>{t('人赞成|in favour|人が賛成')}<small>{t(count>=5?'已过半|Majority|過半数':'未过半|No majority|過半数に届かず')}</small></output>
  </div>
  <Band k="later" prompt="开课|Class starts|開始" items={['掌灯时|At dusk|日暮れ','晚半个钟头|Half an hour later|三十分後']}/>
  <Band k="tuition" prompt="灯油钱|Lamp oil|灯油代" items={['各户平摊|Every household|各戸で均等','学生自备|Each pupil|生徒が持参','从公款里拨|Public funds|公費から']}/>
  <div className="diagram-gloss" aria-live="polite">{t([
   '各家出一样的钱。学堂里一个人也没有的那几户，也得出钱。|All households pay equally, even those who send no one to school.|どの家も同じ額で、生徒のいない家にも負担がかかる。',
   '别家省了这一笔。来上学的，头一天就得自己带油。|Other families save this expense. Learners need oil of their own from the first evening.|ほかの家の負担は減るが、生徒には初日から自前の油が要る。',
   '学生空手便能来。公款只这一宗，用了它，别处就得省。|Pupils can come empty-handed. The public purse must now save elsewhere.|生徒は手ぶらで来られる。その分ほかの公費を節約する。'
  ][fees])}</div>
  <p className="cutline">{t('九席、夜学和各人的意向是设例。原文说办事先商量，取得多数同意。席位按大体分配，各地可以变通。|Nine seats, preferences and the school are invented. The text calls for consultation and majority consent. It allows local variation in the proportions.|九席、夜学、各自の賛否は架空。本文では相談して多数の同意を得ることを求め、議席の比率は地域に応じて調整できるとする。')}</p>
  <div className="source-pair"><Go to={['v2-33',3]}>{t('各占三分之一|A third each|三分の一ずつ')}</Go><Go to={['v2-33',8]}>{t('商量和多数|Consultation|多数の同意')}</Go><Go to={['v2-33',9]}>{t('变通的规定|Flexibility|運用の幅')}</Go></div>
 </>
}

// Registers differ only in the household sizes. No household is a real historical case.
const books=[[3,4,5,4,3,5,4],[7,5,6,8,4,7,5]]
function Household({persons,i}:{persons:number;i:number}){
 return <g transform={'translate('+(i*80+4)+' 0)'} stroke="var(--text)" strokeWidth="1.5" fill="none">
   <path d="M7 41h61M11 39V20h53v19m-38 0V27h8v12m2 0V26h10v13M0 21l12-5 7-11 36 1 8 11 10 4Z" fill="var(--text)"/>
   <path d="M9 20h55M20 8l-5 9m10-9-4 9m10-9-3 9m8-9v9m6-9 2 9m4-9 3 9m3-8 4 8M15 26h8v7h-8Zm36 0h8v7h-8ZM28 39V25h16v14M36 25v14" stroke="var(--sheet)" strokeWidth="1.1"/>
   <path d="M1 44h70M4 47h27m13 0h23" strokeWidth="1"/>
   {row(persons).map(p=><path key={p} d="M-3-4q3-6 6 0l-2 4 4 3 1 8H-6l1-8 4-3Z" fill="var(--accent)" strokeWidth="0" transform={'translate('+(36+16*(p%4-(Math.min(4,persons-Math.floor(p/4)*4)-1)/2))+' '+(62+Math.floor(p/4)*22)+')'}/>)}
  </g>
}
function Register(){
 const {t,choice}=useInk()
 const page=safe(choice('register'),0,1)
 const chosen=books[page],n=chosen.reduce((x,y)=>x+y,0),ratio=n/4
 return <>
  <p>{t('设甲、乙两村，各一百户、四百口。册上同样圈出七户。把两册翻来看，这七户一共多少人。|Two imaginary villages each have 100 households and 400 people. Seven households are marked in each register. Turn the page to count the people in them.|甲乙二つの村をそれぞれ百戸、四百人とする。どちらの帳簿にも七戸に印がある。二冊をめくり、七戸の人数を数えてみよう。')}</p>
  <Band k="register" items={['甲村 · 七户|Village A · 7 homes|甲村・七戸','乙村 · 七户|Village B · 7 homes|乙村・七戸']}/>
  <svg className="cottages" viewBox="0 0 560 101" aria-hidden="true" key={page}>
   {chosen.map((members,i)=><Household key={i} i={i} persons={members}/>)}
  </svg>
  <div className="lines" aria-live="polite">
   {[['户数|Homes|戸数',7,100,8],['人口|People|人口',n,400,10]].map(([l,a,b,limit])=>{
    const total=+a*100/+b
    return <div className="fraction" key={l} data-over={total>+limit}>
     <span>{t(String(l))}　{a} / {b}</span>
     <div><i style={{width:total*7+'%'}}/><em style={{left:+limit*7+'%'}}>{limit}%</em></div>
     <strong>{total}%</strong>
    </div>
   })}
   <p className="diagram-gloss">{ratio>10?t('七户合四十二口，人口占百分之十点五。户数还在八分以下，人口已越过一成。|The same seven homes contain 42 people. Households are below 8%, but the people in them exceed 10% of the village.|同じ七戸でも四十二人。戸数は八パーセント未満だが、人口は一割を超えた。'):t('七户合二十八口，两笔都是百分之七。换看乙村，圈出的还是七户。|Seven homes contain 28 people. Both shares are 7%. Village B also has seven marked homes.|七戸合わせて二十八人。二つの比率はともに七パーセント。乙村でも印は七戸である。')}</p>
  </div>
  <p className="cutline">{t('竖线标出文件对新区、半老区「打击面」所说的一般上限。文件还分别规定了不同的待遇。圈数用于解释分母，不能当作应凑足的户数。|The lines mark the general limits on the share subject to measures in new and intermediate areas. Treatment differed by category. The example compares denominators. The figures are ceilings, never quotas.|縦線は新区と半旧区で措置の対象とする範囲についての一般的な上限。扱いは区分によって異なる。ここでは分母を比べている。数字は上限で、達成すべき戸数ではない。')}</p>
  <div className="source-pair"><Go to={['v4-28',3]}>{t('新区的情形|In a new area|新区の事情')}</Go><Go to={['v4-39',7]}>{t('何时停止分田|When to stop|いつ終えるか')}</Go></div>
 </>
}

function Sack({n,full}:{n:number;full:boolean}){
 const x=22+(n%10)*48,y=n<10?90:45
 return <g className="grain-bag" transform={'translate('+x+' '+y+')'} style={{color:full?'var(--accent)':'var(--paper-rule)'}}>
   <path d="M-16 11q-3-11 8-23l2-2-4-6 17 1-3 6q11 6 12 20l-1 10-14-1-18 2Z" fill="currentColor" stroke="currentColor" strokeWidth="2"/>
   <path d="M-8-11h14m-14-2 13-1M-14 3l7-10m-6 15 6-12m-5 15L-4 1m-4 12 4-6M9-6l4 11M3 13l9-1" stroke="var(--sheet)" fill="none"/>
  </g>
}
function Grain(){
 const {t,choice,lang}=useInk()
 const year=safe(choice('grain-year'),0,2),values=[9,20,16],amount=values[year]
 return <>
  <p>{t('陕甘宁边区的百姓，每年交粮给军队和机关。图中一袋代表一万担。拨到下一年，看看多出了几袋。|Families supplied grain to troops and offices in the Shaanxi–Gansu–Ningxia Border Region. Each sack stands for 10,000 dan. Change years to compare the load.|陝甘寧辺区の人々は毎年、軍と機関に穀物を納めた。図の一袋は一万担。年を替えて負担を比べられる。')}</p>
  <Band k="grain-year" items={['1940','1941','1942']}/>
  <div className="pantry">
   <svg viewBox="0 0 480 128" aria-hidden="true">
    <path d="M0 112l470 1M0 118h485m-478 5 125-1m44 1h109m66-1 109 1" stroke="var(--mute)" strokeWidth="1.6"/>
    {row(20).map(n=><Sack key={n} n={n} full={n<amount}/>)}
   </svg>
   <output aria-live="polite"><b>{lang==='en'?(amount*10000).toLocaleString('en-US'):amount}<span>{t(' 万担| dan| 万担')}</span></b><small>{t(['头一年|First year|最初の年','多十一万担|110,000 more|十一万担増','比上年少四万担|40,000 fewer|前年より四万担減'][year])}</small></output>
  </div>
  <div className="diagram-gloss" aria-live="polite">{t([
   '上面一排空着，下面还有一处空位。第二年，这二十个位置就全满了。|Nine sacks this year. All twenty spaces would be filled the following year.|この年は九袋。翌年には二十の場所がすべて埋まる。',
   '这一年，百姓除交粮、运盐，还买了五百万元公债。公债另算，没有画进粮袋里。|That year people also hauled salt and bought five million yuan in public bonds. Those burdens are outside this grain tally.|この年には塩の輸送に加え、五百万元の公債も引き受けた。図は穀物だけを示す。',
   '粮数比前一年少了，同头一年比还多七万担。这里记的是全边区的总数，落到各家头上还得看怎样摊派。|Down on 1941, still 70,000 dan above 1940. The regional total alone cannot tell us what any household paid.|前年より減っても、最初の年より七万担多い。辺区全体の数字だけでは一戸ごとの負担は分からない。'
  ][year])}</div>
  <p className="cutline">{t('按本段所列数字绘制。一袋是图上的记号，担是原文的计量单位。|Quantities follow this passage. Sacks are symbols. The original unit of account is the dan.|この段落の数値を図示。袋は図の記号で、本文の単位は担。')}</p>
  <div className="source-pair"><Go to={['v3-09',2]}>{t('吃公粮的机关|Offices drawing rations|公糧を受ける機関')}</Go><Go to={['v3-12',4]}>{t('战时负担|The burden of war|戦時の負担')}</Go></div>
 </>
}

// Month 0 = July 1946. Dotted lines represent a horizon, not recorded outcomes.
function Forecast(){
 const {t,choice}=useInk()
 const second=choice('projection')===1
 const since=second?28:0,months=second?12:60
 const ticks=Array.from({length:6},(_,n)=>1946+n)
 return <>
  <p>{t('把两回预计放在一本月历上。第一回从一九四六年七月数起，第二回从写文章的当月数起。|Lay the two forecasts on a single calendar. The first starts in July 1946. The second starts in the month of writing.|二つの予測を同じ暦に置く。最初は一九四六年七月から、二度目は文章を書いた月から数える。')}</p>
  <Band k="projection" items={['1948.09　电报|Sep 1948 · Cable|1948.09　電報','1948.11　文章|Nov 1948 · Article|1948.11　論説']}/>
  <div className="month-chart">
   <div className="calendar">{ticks.map(y=><b key={y}>{y}</b>)}</div>
   {[0,1].map(n=><div key={n} className="timeband" aria-current={second===!!n?'true':undefined}>
    {row(72).map(i=><span key={i} data-month={i+1} data-year={!(i%12)} data-mark={i===(n?34:32)} data-done={n===0&&i<32&&i>=6} data-reach={n?i>=34&&i<46:i>=6&&i<66}/>)}
   </div>)}
   <output aria-live="polite">
    <span>{since?'1948.11':'1946.07'}　 + {months} {t('个月|mo|か月')}　≈</span> <b>{second?'1949.11':'1951.07'}</b>
   </output>
  </div>
  <p className="diagram-gloss">{second?t('十一月说的「再有一年左右」，约在一九四九年十一月。比九月估计的日子，早了一年零八个月。|“About another year” from November suggests November 1949. That is roughly twenty months earlier than the September forecast.|十一月から「あと一年ほど」で一九四九年十一月ごろ。九月の見通しより約一年八か月早い。'):t('电报写在九月。五年里已有两年多过去，算到头约在一九五一年七月。|More than two of those five years had already passed when the September cable was written. Its horizon was roughly July 1951.|九月に打電した時には、五年のうち二年余りがすでに過ぎていた。五年後は一九五一年七月ごろになる。')}</p>
  <p className="cutline">{t('每格一个月，三角标出落笔的月份，虚线是按原文年数推算的时段。两次估计谈的都是从根本上打倒国民党政府，文中另说全国各地还要更久。|One cell per month. Triangles mark the writing dates. Dashes show the projected span. Both forecasts concern the fall of the Nationalist government. Mao allows longer for the whole country.|一目盛りは一か月。三角は執筆月、破線は原文から計算した期間。どちらも国民党政府の打倒についての見通しで、全国各地にはさらに時間を要すると記されている。')}</p>
  <div className="source-pair"><Go to={['v4-40',1]}>{t('九月七日|7 September|九月七日')}</Go><Go to={['v4-45',2]}>{t('十一月十四日|14 November|十一月十四日')}</Go></div>
 </>
}
