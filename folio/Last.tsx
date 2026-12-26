import {useRef,type CSSProperties,type ReactNode} from 'react'
import {ArrowRight,ArrowUpRight,ArrowLeftRight,BookOpen,ChevronLeft,ChevronRight,Download,FilePen,FolderOpen,Lightbulb,Map as MapIcon,NotebookPen,Printer,RotateCcw,Scale} from 'lucide-react'
import {Choice,Frame,Quote,Passage,MapLink,Step,Cite,Write} from './Frame'
import {Recalled,InkDesk,ProofNote,CalendarTag} from './Furniture'
import {useInk,plate,atText,type Memory} from './model'
import {trail,report,seat,safe,type Words,type Point,type Translate} from './catalog'
import {ScrollPrint,Spot} from './Prints'
import {saveFile,find,locales,type Lang} from '../src/book'
import {brand} from '../src/edition'
import {pitch,pitchSteps} from './journal'
import {studies} from './studies'

const agenda=[
 ['避免内战|Avoid civil war|内戦を避ける','双方写下避免内战、和平建国的方针。|Both parties recorded their intention to avoid civil war and build the country in peace.|内戦を避け平和的に国を築く方針を明記した。'],
 ['军队数目|Army size|兵力','中共军队整编为二十个师，驻地也已划定。|Communist forces will form twenty divisions and their stations have been fixed.|共産党軍を二十個師団に再編し、駐屯地も決まった。'],
 ['地方人选|Local posts|地方の人事','中央已承认中共推荐的全部地方人选。|All local officials nominated by the Communists have been accepted.|中央は共産党の推薦した地方の人事をすべて認めた。']
]
const readings=[
 '方针见于纪要。双方同意避免内战，不能把这句话换作各处已经停火。|The aim is in the minutes. Agreement to avoid civil war is no proof that firing has stopped everywhere.|方針は記録にある。内戦を避けるという合意だけで、各地で停戦したとは言えない。',
 '中共提出缩编为二十四个师，至少二十个。政府附上全盘解决的条件，说二十个师“可以考虑”。驻地还要讨论决定。|The Communists offered twenty-four divisions, with twenty as a minimum. The government would consider twenty if other issues were settled. Deployment still needed discussion.|共産党は二十四個師団、最低二十個師団への縮小を提案した。政府は全般的解決を条件に二十個師団を検討し得ると答えた。駐屯地も未定。 ',
 '地方的印信由谁接去，还在商谈。原有的民选政府能否照旧办事，双方写下的是两个主张。|They were still discussing who would govern locally. The minutes record two positions on whether the existing elected governments could carry on.|地方行政を誰が担うかは交渉中だった。既存の民選政府が存続できるかについて、双方の意見が記されている。'
]
const clauses=[
 '坚决避免内战|Resolutely avoid civil war|内戦を断固避ける',
 '则中共所领导的抗日军队缩编至二十个师的数目，可以考虑。|Then a reduction of the Communist-led forces to twenty divisions could be considered.|その場合、共産党の率いる抗日軍を二十個師団に縮小する案は考慮できる。',
 '在全国军令政令统一以后，中央可考虑中共所荐之行政人选。|Once the country’s military and civil commands have been unified, the centre may consider the Communist nominees for administrative posts.|全国の軍令、政令を統一した後、中央は共産党が推薦した行政人事を考慮しうる。'
]
const seals=['方针商定|Aim agreed|方針合意','尚在考虑|Conditional|検討中','还在商谈|In dispute|協議中']
function Minutes({pick}:{pick:number}){
 const {t,choice,setChoice}=useInk()
  return <InkDesk warm heading="重庆　/　家信草稿 · 尚待核对|Chongqing　/　Draft letter · Unverified|重慶　/　手紙の下書き・未確認" footer={t('点一句对照纪要。印记是编者的核对结果。|Select a draft line. Stamps give the editors’ reading of the minutes.|一文ずつ記録と照合する。印は編者の判定。')}>
    <div className="rubber">{agenda.map(([label,line],i)=>{
     const mark=choice('clause'+i),seen=pick===i||mark>0||choice('seen'+i)===1
     return <button key={i} aria-pressed={pick===i} onClick={()=>{setChoice('seen'+pick,1);setChoice('record',i)}}>
      <span>{t(label)}　/　{t(mark===1?'已选|Kept|採用':mark===2?'已缓|On hold|保留':'草稿|Draft|下書き')}</span>
      <b>{t(line)}</b>
      <em className={!seen?'pale':''}>{seen?t(seals[i]):t('未核|Unchecked|未確認')}</em>
     </button>
    })}</div>
 </InkDesk>
}
export function Talks(){
 const {t,choice,setChoice,route:{cue:n},mem}=useInk()
 const k=safe(choice('record'),0,2),mark=choice('clause'+k)
 const preview=agenda.flatMap(([title,s],i)=>choice('clause'+i)===1?[t(s)]:[]).join(' ')
 if(!n)return <Frame title="江上等家信|A letter awaited|便りを待つ" position="58%" kind="evidence"
    scene={<CalendarTag time="10.10">{t('重庆　·　签字|Chongqing · Signatures|重慶・調印')}</CalendarTag>}>
   <p>{t('日本宣布投降。国民党和共产党在重庆坐下来，双方谈了四十三天。十月十日双方代表签了字，十二日会谈纪要见报。|Japan had surrendered after eight years of full-scale war in China. In Chongqing, Nationalists and Communists negotiated for forty-three days. They signed the minutes on 10 October. The press carried them on the twelfth.|八年に及ぶ全面戦争の末、日本は降伏した。重慶で国民党と共産党は四十三日間交渉した。十月十日に代表が調印し、十二日に会談記録が新聞に載った。')}</p>
   <p>{t('在外多年，家里来信催你回去。报纸上印着“和平建国”，你提起笔来，想报一个平安。|After years away you have a letter asking you to come home. With the papers talking of peace, you pick up your pen to reassure your family.|長く故郷を離れたあなたに、帰っておいでと家から手紙が届く。新聞には「平和建国」。家族を安心させようと筆を取る。')}</p>
   <Step to={1}>{t('对着纪要改家书|Check a letter against the minutes|記録と手紙を照らす')}</Step>
   <p className="aside">{t('家信是设例。下引《毛选》编者注〔1〕并录纪要中的文字。|The letter is imagined. Editorial note 1 in the Selected Works reproduces parts of the minutes.|手紙は創作。『選集』編注〔1〕に記録からの引用がある。')}</p>
  </Frame>
 if(n===1)return <Frame title="信上的三句话|Three lines to check|手紙の三文" kind="evidence" art="" scene={<Minutes pick={k}/>} at={['v4-06',9+k]}>
   <Choice id="record" labels={agenda.map(row=>row[0])} then={()=>setChoice('seen'+k,1)}/>
   <small className="from-record">{t('下引纪要，见本篇编者注〔1〕|Minutes, quoted in the editors’ note [1]|会談記録より、本篇の編者注〔1〕所収')}</small>
   <Quote at={['v4-06',9+k]} words={clauses[k]}/>
   <p className="answer">{t(readings[k])}</p>
   <h3>{t('这句草稿的去留|What to do with the draft|下書きの扱い')}</h3>
   <Choice id={'clause'+k} labels={['待看|Undecided|未定','写入草稿|Keep|書く','暂缓|Hold|保留']}/>
   {mark===1&&k!==0&&<p className="aside">{t('你留了这句。“考虑”改成“办妥”，话就说过了头。下一步可自己改写。|Your draft keeps this line. It turns a possibility into a settlement. You can revise it on the next page.|この文を残すと検討が決定に変わってしまう。次で書き直せる。')}</p>}
   <Passage id="v4-06" n={0}>{t('回看毛泽东怎样概括得失|Mao’s assessment|毛沢東による総括')}</Passage>
  </Frame>
 return <Frame title="安好二字|Two words of reassurance|無事の二字" kind="desk"
  scene={<ProofNote label={mem.drafts.letter?'我的信　/　重庆|My letter · Chongqing|私の手紙・重慶':'待改的草稿　/　重庆|Rough draft · Chongqing|下書き・重慶'} by="1945.10">
   {mem.drafts.letter||preview||t('母亲大人膝下……|Dear Mother, …|お母さんへ……')}
  </ProofNote>}>
   <p>{t('十月十七日，毛泽东回到延安后说起谈判期间的战事。家里等的是回程的日子，纪要里没有这个日子。|In Yan’an on 17 October, Mao described fighting during the talks. The family is waiting for a date. The minutes give no date for coming home.|十月十七日、延安に戻った毛沢東は交渉中の戦闘に触れた。家族が待つ帰省の日取りは、記録のどこにもない。')}</p>
   <Quote words="和平这一条写在协定上面，但是事实上并没有实现。|Peace was written into the agreement, but in fact it had not been achieved.|和平は協定に書かれたが、実際には実現していなかった。"/>
   {preview&&<p className="aside">{t('选留的句子|Lines you kept|選んだ下書き')}　{preview}</p>}
   <Write id="letter" label="给家里的信|My letter home|家への手紙" rows={4}/>
   <MapLink>{t('看重庆、延安与受降地点|Chongqing, Yan’an and the surrender sites|重慶、延安と降伏受理の場所')}</MapLink>
  </Frame>
}

const fields=[
 '30 28 182 21 208 124 42 130','194 21 352 15 362 87 213 111','216 121 361 95 366 166 233 182','363 14 511 9 516 86 374 86','526 9 680 15 647 103 529 86',
 '43 142 123 134 114 245 40 242','134 133 208 127 238 227 124 244','383 97 518 97 505 171 387 156','529 97 642 113 614 183 518 171',
 '47 269 214 243 202 345 58 359','230 239 331 223 340 338 215 344','345 219 446 197 478 257 358 285','360 293 480 267 509 328 366 335',
 '467 192 609 207 582 322 524 327','622 208 723 228 693 313 597 322','688 16 742 23 739 202 628 185'
]
const ages=['老区|Old|旧区','半老区|Intermediate|半旧区','新区|New|新区']
const times=['日本投降前|Before Japan’s surrender|日本降伏前','1945.09 – 1947.08','1947.08 以后|After Aug 1947|1947年8月以降']
const phases=[
 ['原有分配|Existing holdings|従来の配分','局部调整|Adjust|一部を調整','复看人选|Review leaders|人選を点検'],
 ['初步解决|Partial reform|部分的解決','普遍分配|Distribute|全面的に分配','再复查|Review|再点検'],
 ['先组织|Organise|先に組織','第一阶段|First stage|第一段階','第二阶段|Second stage|第二段階']
]
const treatments=[
 ['老区多数田早已分下去。不少原来的贫农，已有了田，成了中农。|Much land had already been distributed. Many formerly poor peasants now farmed enough to be classed as middle peasants.|土地の大半はすでに分けられ、かつての貧農の多くが中農となった。',
  '把有出入的一部分调一调。若把全村田收起来再分一次，原来许多人的地又须变动。|Adjust particular holdings. A complete redistribution would unsettle the claims of many who had already received land.|一部を調整する。再び全村を分け直せば、すでに分配を受けた多くの人の土地まで動く。',
  '农会和乡里管事的，既要有贫农，也要吸收中农中办事公道的人。|The directive calls for fair-minded organisers from both poor and middle peasants to take local responsibility.|農民協会と村の仕事には、貧農に加え中農からも公正に取り仕切れる人を招く。'],
 ['已经分过一部分。还有许多贫农要田，原先的办法没有把事情办完。|Some land has changed hands. Many poor households still want land. Earlier reforms left work unfinished.|分配は一部進んだが、多くの貧農がなお土地を求めていた。',
  '这一类地方，要求普遍分配土地，贫农团在农会和乡村政权中担任领导。|Here Mao calls for general redistribution with poor-peasant leagues leading the association and village government.|この地域では広く分配し、貧農団が農民協会と村の政権を指導するよう求めた。',
  '初次分得不妥，准备再分。还要复查一两次。复查哪几块，须在当地调查。|Be ready to redistribute again if necessary and review once or twice. The particular parcels require local inquiry.|不適切なら分け直し、一、二度再点検する。どの区画かは現地で調べる。'],
 ['新到的地方，群众还没有组织起来。地主、富农仍有很大势力。一纸法令送到，乡下缺少人去办。|In newly controlled areas peasants have yet to organise. Landlords and rich peasants remain powerful. There are few people ready to carry out an order.|新区ではまだ住民が組織されず、地主と富農の勢力が大きい。法令が来ても村で実行する人が少ない。',
  '头一段，作者主张先组织群众，中立富农，把分配地主土地的事逐步办起来。|First, organise people locally, keep rich peasants neutral and proceed in steps to redistribute landlords’ land.|第一段階では住民を組織し、富農を中立に保ち、地主の土地の分配を順に進める。',
  '后一段，才及富农出租和多余的土地、一部分财产，并办完前一段留下的事。|Only in the second stage does the proposal reach rich peasants’ rented-out and surplus land and part of their property, as well as unfinished work.|第二段階で富農が貸し出す土地、余剰の土地と財産の一部も対象とし、残った仕事を進める。']
]
const parcels=[[[],[1,6,10],[1,6,10]],[[],fields.map((_,i)=>i),[3,8,10,11]],[[],[0,1,5,6,7,8,9],[2,4,14,15]]]
const already=[fields.map((_,i)=>i).filter(i=>i!==7&&i!==13),[0,3,4,7,8,11],[]]
const divisions=['田大体已经分过|Most land allotted|ほぼ分配済み','田只分过一部分|Some allotted|一部だけ分配済み','田还没有分|No allotment yet|まだ未分配']
function Deeds({age,phase,phaseTo}:{age:number;phase:number;phaseTo:(i:number)=>void}){
 const {t,seek}=useInk()
 const hi=parcels[age][phase]
  return <InkDesk heading="一九四八年　/　三地分田草图|1948　/　Three districts in the same year|一九四八年　/　同じ年の三地域" footer={t('斜纹为已分田，朱线为这一步要办的田。三处田亩均为设例。|Hatching shows previous allotments, red the plots in question. All three plans are illustrative.|斜線は分配済み、朱線はこの段階で扱う田。三か所とも仮の図。')}>
   <div className="plan-roll">
    <div className="area-bands">{ages.map((s,i)=><button key={i} aria-pressed={i===age} onClick={()=>seek(i)}>{t(s)}<small>{t(divisions[i])}</small></button>)}</div>
    <button className="tract" onClick={()=>phaseTo((phase+1)%3)} aria-label={t(phases[age][(phase+1)%3])}>
     <svg viewBox="0 0 760 372" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <defs><pattern id="furrow" width="8" height="9" patternTransform="rotate(26)" patternUnits="userSpaceOnUse"><path d="M2 0V9" stroke="#594927" strokeWidth="2" opacity=".46"/></pattern>
       <pattern id="change" width="7" height="9" patternTransform="rotate(-25)" patternUnits="userSpaceOnUse"><rect width="7" height="9" fill="#d0733f44"/><path d="M2 0V9" stroke="#a53521" strokeWidth="2"/></pattern>
      </defs>
      <g transform={['translate(0 0)','translate(752 0) scale(-.98 1)','translate(0 370) scale(1 -.99)'][age]}>
      <path d="M-24 276L124 253L347 209L462 183L626 196L784 224" stroke="#4c8188" strokeWidth="7" fill="none"/>
      <path d="M-24 281L124 259L347 215L462 189L626 202L784 229" stroke="#4c8188" strokeWidth="2" fill="none"/>
      {fields.map((s,i)=><polygon points={s} key={i} fill={hi.includes(i)?'url(#change)':already[age].includes(i)?'url(#furrow)':'#d8b47980'} stroke={hi.includes(i)?'#a22f17':'#533f22'} strokeWidth={hi.includes(i)?4:1.8}/>)}
      {[[250,197],[270,176],[290,192],[319,169],[349,174],[376,183],[406,170]].map(([x,y],j)=><path key={j} transform={'translate('+x+' '+y+')'} d="M0 0l11 -8 11 7v12H0Z" fill="#33291d"/>)}</g>
     </svg>
     <span>{t(phases[age][phase])}<ArrowRight/></span>
    </button>
   </div>
 </InkDesk>
}
export function Land(){
 const {t,choice,setChoice,route:{cue:n},enter}=useInk()
 const key='fields'+n,k=safe(choice(key),0,2)
 const samples=[
  '这种地区大体上早已分配土地，只须调整一部分土地。|In these districts the land had by and large been distributed long ago. Only some holdings need adjustment.|これらの地域では概してすでに土地を分配しており、一部を調整すればよい。',
  '并且应当准备一次分不好再分第二次，还要复查一、二次。|Be prepared to do it a second time if the first distribution is unsatisfactory, and to make one or two checks.|一度でうまく分けられなければ、二度目も行う用意をし、さらに一、二度再点検する。',
  '因此，不应当企图一下实行土地法，而应当分两个阶段实行土地法。|Therefore, do not attempt to implement the land law all at once. Put it into effect in two stages.|したがって一挙に土地法を実施しようとせず、二つの段階に分けて実施すべきである。'
 ]
 return <Frame title={['只调一部分|Adjust a few plots|一部の調整','再查一遍|Check the division|分けて再点検','先后两段|In two stages|二段階に分ける'][n]} kind="try" art=""
   scene={<Deeds age={n} phase={k} phaseTo={v=>setChoice(key,v)}/>}>
    <h3>{t(ages[n])}　·　{t(times[n])}</h3>
    <p>{t(n===0?'湖南报告写交租、减租。过了二十来年，办法换了，种田的人要取得土地。一九四七年公布《中国土地法大纲》，到次年二月，毛泽东把实施的地方分作三类。|The Hunan Report discussed rents. Two decades later ownership itself was at stake. After the Outline Land Law appeared in 1947, Mao distinguished three kinds of area in February 1948.|湖南報告で問題だったのは小作料。二十年を経て、耕す者が土地を所有することが課題となった。一九四七年に中国土地法大綱が公布され、翌二月、毛沢東は実施地域を三つに分けた。':n===1?'抗战胜利后两年间转到共产党手里的地方，作者称为半老区。|Mao called districts that came under Communist control in the two years after Japan’s surrender intermediate areas.|日本降伏後の二年間に共産党が掌握した地域を半旧区と呼んだ。':'这里以一九四七年大反攻后新建立政权的地方为例。|Here the directive addresses areas newly taken after the 1947 counter-offensive.|一九四七年の大反攻後に新たに政権を築いた地域を扱う。')}</p>
    <Choice id={key} labels={phases[n]}/>
    <p className="answer">{t(treatments[n][k])}</p>
    <Quote words={samples[n]}/>
    {n===2&&<p className="aside">{t('原文估计头一段约两年，第二段约一年。这里讲的是当时的主张，不能据此断定各地都照样办到了。|The plan allows about two years and one year respectively. It is a proposal, not a report of implementation.|第一段階は約二年、第二段階は約一年という見通し。各地の実績とは区別する。')}</p>}
    {n===0?<button className="inline-ref" onClick={()=>enter(2,0)}>{t('重看佃户交租|Back to rent in Hunan|湖南の小作料を見る')}<ArrowUpRight/></button>:<Cite k="land47"/>}
  </Frame>
}

function TwoShifts(){
 const {t,choice,setChoice}=useInk()
 const value=safe(choice('shanghai',40),0,100)
 return <div className="glass-wall">
   <div className="past-factory"><img src={plate('station')} alt={t('一九四九年电厂想象图|Power station, imagined|発電所の想像図')} style={{objectPosition:'66%'}}/></div>
   <div className="past-factory" style={{clipPath:'inset(0 '+(100-value)+'% 0 0)'}}><img src={plate('mill')} alt={t('一九二五年纱厂想象图|Cotton mill, imagined|紡績工場の想像図')} style={{objectPosition:'30%'}}/></div>
   <div className="year-mark" style={{left:value+'%'}}><i><ArrowLeftRight/></i></div>
   <input type="range" value={value} onChange={e=>setChoice('shanghai',+e.currentTarget.value)} aria-label={t('移动竖线，叠看两次换班|Compare shifts in 1925 and 1949|二つの時期を比較する')}/>
   <div className="factory-years">
    <button aria-pressed={value===100} onClick={()=>setChoice('shanghai',100)}><span>1925</span>{t('罢工|Strike|スト')}</button>
    <button aria-label={t('并看|Both|両方')} onClick={()=>setChoice('shanghai',43)}><ArrowLeftRight/></button>
    <button aria-pressed={value===0} onClick={()=>setChoice('shanghai',0)}><span>1949</span>{t('护厂|Guard plant|工場を守る')}</button>
   </div>
   <small className="made">{t('两处工厂　·　木刻想象图|Two different plants · Imagined|二つの工場・想像図')}</small>
 </div>
}
const plantLabels=['私人厂店|Private firm|民営の店','官僚资本企业|Bureaucrat-capital firm|官僚資本企業','医院学校|Hospital or school|病院・学校']
const plantTexts=[
 '凡属私人经营的工厂、商店、银行、仓库、船舶、码头、农场、牧场等，一律保护，不受侵犯。|All privately run factories, shops, banks, warehouses, ships, wharves, farms, ranches and the like shall be protected from encroachment.|私営の工場、商店、銀行、倉庫、船舶、埠頭、農場、牧場などは一律に保護し、侵害しない。',
 '均须照旧供职，并负责保护资财、机器、图表、账册、档案等，听候清点和接管。|All must stay at their posts and safeguard assets, machinery, charts, account books and files pending inventory and takeover.|そのまま勤務し、資産、機械、図表、帳簿、記録などを守り、点検と接収を待たなければならない。',
 '凡在这些机关供职的人员，均望照常供职，人民解放军一律保护，不受侵犯。|All staff of these institutions are asked to stay at their posts. The People’s Liberation Army will protect them from encroachment.|これらの機関の職員には平常どおりの勤務を望む。人民解放軍は一律に保護し、侵害しない。'
]
const services=['沿街灯火|Street lamps|街の灯','水厂|Waterworks|浄水場','电车|Tram|市電']
export function Lights(){
 const {t,choice,setChoice,route:{cue:n},enter}=useInk()
 const p=safe(choice('firm',1),0,2),city=safe(choice('street',2),0,2)
 if(!n)return <Frame title="上海，又到换班时|Another shift in Shanghai|上海、再び交替の時" art="" scene={<TwoShifts/>}>
   <p>{t('上回到上海，看的是一九二五年的纱厂。工人合起来，叫机器停转。一九四九年五月，上海又在打仗，杨树浦的电厂里，有一班工人守着机器，倒要使它照旧转动。|In the cotton mills of 1925, Shanghai workers joined to stop the machines. In May 1949, as fighting reached Shanghai, workers at the Yangshupu power plant stayed to keep the machinery running.|一九二五年、上海の紡績工員は力を合わせて機械を止めた。一九四九年五月、上海で戦闘が続く中、楊樹浦の発電所では機械を回し続けるため持ち場を守った。')}</p>
   <p>{t('三月，解放军还没有进上海。毛泽东已在西柏坡的一次党内会议上，提出工作的重心要搬家。|Before the People’s Liberation Army reached Shanghai, Mao had argued at a Party meeting in Xibaipo in March for a change in the centre of work.|人民解放軍が上海に入る前の三月、西柏坡での党の会議で毛沢東は仕事の重点を移すよう求めた。')}</p>
   <Quote words="党的工作重心由乡村移到了城市。|The centre of the Party’s work has shifted from the countryside to the cities.|党の仕事の重点は農村から都市へ移った。"/>
   <button className="inline-ref" onClick={()=>enter(10,2)}>{t('回到一九二五年的纱厂|Back to the mill in 1925|一九二五年の工場へ')}<ArrowUpRight/></button>
   <p className="aside">{t('两组工人、两处工厂。拖动分界线对看。|Two groups at two plants. Drag the line to compare.|別々の工場で働く人々。境の線を動かして比べる。')}</p>
  </Frame>
 if(n===1)return <Frame title="照旧供职|Stay at your post|勤務を続ける" position="58%" kind="evidence" at={['v4-62',2+p]}
    scene={<div className="handover">
     <small>{t('据四月布告摘意|From the April proclamation|四月の布告の要旨')}</small>
     <b>{t(plantLabels[p])}</b>
     <span>{t(['私营照旧，保护营业|Continue under private ownership|民営のまま営業を保護','原职保护，听候接管|Staff to safeguard assets for transfer|持ち場を守り、接収を待つ','照常供职，予以保护|Continue work under protection|勤務を継続、保護を受ける'][p])}</span>
    </div>}>
   <p>{t('一张布告贴出来。三个人站在下面，一个是店员，一个是管厂里账簿的，一个在医院做事。三人明早都要上工。到了月底，账本却未必交给同一个人。|Three people read a proclamation. One works in a shop, one keeps factory accounts, one works at a hospital. All three are expected at work tomorrow. At month’s end their ledgers may go to different hands.|布告を店員、工場の帳簿係、病院の職員が読んでいる。三人とも明朝は出勤する。月末の帳簿を渡す先まで同じとは限らない。')}</p>
   <Choice id="firm" labels={plantLabels} initial={1}/>
   <Quote words={plantTexts[p]} at={['v4-62',2+p]}/>
   <p>{t(['私人经营的厂店，布告要求保护，员工照常生产，商店照常营业。|The proclamation protects private enterprises and asks them to keep trading and producing.|私営の工場と店は保護し、通常の生産、営業を求める。','这里说的是国民党政府和大官僚经营的企业。政府接管，原来供职的人先守着机器账册。查明属实的私人股份，布告也说承认。|This clause covers enterprises run by the Nationalist government and senior officials. Staff must safeguard equipment and books for takeover. Verified private shares are to be recognised.|国民党政府や大官僚の企業を指す。接収まで職員は機械と帳簿を守る。確認された民間の持分も認める。','公立私立的学校、医院，都列在保护的一条里。|The protection clause covers both public and private schools and hospitals.|公立、私立を問わず、学校と病院は保護の対象となる。'][p])}</p>
   <p className="aside">{t('三个人为设例。布告列的是通则，不能据此给某一座电厂判定产权。|These readers are imagined. A general proclamation cannot settle the ownership of a particular plant.|三人は創作。一般の布告だけで個々の発電所の所有関係は判断できない。')}</p>
  </Frame>
 return <Frame title="电车还在走|The tram still runs|市電は走っている" art="" scene={
  <ScrollPrint art="tram" lens={'city'+city} saveKey={'citypos'+city} center={[.21,.56,.83][city]}>
    <Spot x={22} y={32} label={services[0]} hit={()=>setChoice('street',0)} active={city===0}/>
    <Spot x={77} y={60} label={services[2]} hit={()=>setChoice('street',2)} active={city===2}/>
  </ScrollPrint>}>
   <p>{t('在电厂里听见的，是机器照常响。走到街上，电车照开，电话照通。在杨树浦，电厂和水厂在战斗期间都维持了运转。|Inside the plant the machines kept running. On the street the trams still moved and calls went through. Yangshupu’s water and power plants remained in operation during the fighting.|発電所では機械の音が続き、街では市電が走り、電話も通じた。楊樹浦の発電所と浄水場は戦闘中も運転を続けた。')}</p>
   <Choice id="street" labels={services} initial={2}/>
   <p className="answer">{t(['工厂里一个班，街上多少扇窗。画上哪一家亮灯，是画者的想象。|One shift in the power house, lights in many windows. The particular homes are imagined.|発電所の一勤務がいくつもの窓の灯につながる。個々の家の灯りは創作。','送电和供水都得有人守。水厂在画外，能在杨树浦的地方记载中查到。|Water as well as power required a crew. The waterworks are outside the picture, documented in the local account.|送電にも給水にも人手が要る。浄水場は画面の外にあるが、地元の記録に登場する。','上海工人先前以停工给厂主压力。换了一时一地，保住开工，同样能叫全城人觉出工人的力量。|In 1925, stopping production put pressure on owners. Now keeping services running made workers’ power felt across the city.|一九二五年には仕事を止めることで経営者に圧力をかけた。今度は運転を続けることで町全体が働く人の力を知る。'][city])}</p>
   <Quote words="从我们接管城市的第一天起，我们的眼睛就要向着这个城市的生产事业的恢复和发展。|From the very first day we take over a city, our eyes must turn to restoring and developing production there.|都市を接収した初日から、その都市の生産の回復と発展に目を向けなければならない。"/>
   <Cite k="plant49"/>
  </Frame>
}

const evidence=[
 ['一亩田的两笔账|One field, two accounts|一枚の田の二つの勘定',2,2],
 ['工厂和租界|Mill and settlement|工場と租界',10,1],
 ['族里的一张桌子|A table in the clan hall|祠堂の一卓',5,1],
 ['压迫和处罚|Power and punishment|抑圧と処罰',8,2],
 ['一条铁路|A railway junction|鉄道の交点',14,1],
 ['协定和地方政权|An agreement and local power|協定と地方政権',17,1],
 ['同一部土地法|One land law|一つの土地法',18,0],
 ['停工和开工|Machines stopped and kept running|止める仕事と動かす仕事',19,2]
] as const
const views=['有根据|Supports|支持','有疑问|Challenges|疑問','尚待查|Need evidence|要調査']
const treatment=['保留|Keep|残す','修改|Revise|直す','暂不判断|Undecided|保留']
async function inlinePlate(name:string){
 const url=plate(name)
 if(url.startsWith('data:image/'))return url
 const response=await fetch(url,{mode:'same-origin'})
 if(!response.ok)throw Error(name)
 const data=await response.blob()
 return new Promise<string>((ok,no)=>{
   const file=new FileReader()
   file.onerror=()=>no(file.error)
   file.onload=()=>ok(file.result as string)
   file.readAsDataURL(data)
 })
}
// Separate publication, no scripts. All reader entries are text nodes, never markup.
async function publish(t:Translate,lang:Lang,m:Memory,checked:number[]){
 const doc=document.implementation.createHTMLDocument(t(brand))
 doc.documentElement.lang=locales[lang]
 const style=doc.createElement('style')
 style.textContent='html{overflow-wrap:anywhere}*{box-sizing:border-box}html{background:#23241f}body{background:#fcf2df;color:#241e16;max-width:52rem;margin:2rem auto;min-height:88vh;padding:clamp(22px,6vw,76px);font:18px/1.88 Georgia,"Songti SC","Yu Mincho",SimSun,serif;overflow-wrap:anywhere}small,b,h3{color:#97381e}h1{border-block:4px double #98714d;font-size:2.4em;letter-spacing:.04em;line-height:1.3;padding-block:.42em;margin:.45em 0}h2{border-bottom:1px solid #9d8061;margin:1.8em 0 .75em;line-height:1.45}h2,h3,b,small{break-after:avoid}h3,p{margin:.65em 0}p{white-space:pre-wrap}small{display:block;font-size:.82em}article{margin-bottom:1.3em}blockquote{border-left:2px solid #c9774c;padding-inline:1em;margin:.6em 0;font-size:.95em}figure{display:flex;overflow:hidden;gap:.4em;margin:1em 0 1.7em}figure img{width:32.8%;object-fit:cover;aspect-ratio:1.4}@page{margin:18mm}@media print{html,body{background:white}body{margin:0;padding:0;max-width:none;color:#181719;font-size:12pt}h1,h2,h3{page-break-after:avoid}h2{margin-top:1em}}'
 doc.head.append(style)
 const scale=doc.createElement('meta')
 scale.name='viewport';scale.content='width=device-width, initial-scale=1';doc.head.append(scale)
 const add=(tag:string,value:string,parent:HTMLElement=doc.body)=>{
  const n=doc.createElement(tag);n.textContent=value;parent.append(n);return n
 }
 add('small',t('落笔之前　/　我的读书札记|Before the Ink　/　My reading journal|筆を執る前に　/　私の読書ノート'))
 add('h1',t('我所读到的中国革命|Reading the Chinese revolution|私が読んだ中国革命'))
 const film=add('figure','')
 const names=['shoulder','mill','tram']
 let allImages=true
 for(const name of names){
  const im=doc.createElement('img')
   try{im.src=await inlinePlate(name);im.alt='';film.append(im)}catch{allImages=false}
 }
 add('p',m.drafts.essay||'')
 if(m.drafts.comparison){add('h3',t(pitch.comparison[1]));add('p',m.drafts.comparison)}
 if(checked.length){
   add('h2',t('我选的几件事|Points I selected|自分で選んだ事例'))
  for(const index of checked){
   const [label,i,j]=evidence[index],scene=trail[i]
   const [id,line]=scene.cues[j].at
   const part=add('article','')
    const decision=views[m.decisions['view'+index]]
    add('b',t(label)+(decision?'　·　'+t(decision):''),part);add('p',t(scene.lead),part)
   add('small',t(find(id)!.titles)+'　 § '+(line+1),part)
  }
 }
  if(treatment[m.decisions.verdict])add('p',t('查访后的意见|After inquiry|調査を経て')+'　·　'+t(treatment[m.decisions.verdict]))
  const draftKeys=Object.keys(pitch).filter(k=>!['essay','comparison'].includes(k)&&!!m.drafts[k]?.trim())
 if(draftKeys.length){
  add('h2',t('沿途所写|Writing along the way|道中の記録'))
  for(const k of draftKeys){
    const [i,caption]=pitch[k]
    const part=add('article','')
    add('b',t(trail[i].name)+'　/　'+t(caption),part)
    add('p',m.drafts[k],part)
  }
 }
 const responses=Object.entries(studies).filter(([id,s])=>s.setup?.board.kind==='edit'&&m.drafts['edit-'+id]?.trim())
 if(responses.length){
   add('h2',t('篇首随笔|Notes from the activities|各篇の体験メモ'))
   for(const [id,s] of responses){
    const part=add('article','')
    add('b',t(find(id)!.titles)+'　/　'+t(s.title),part)
    add('p',m.drafts['edit-'+id],part)
   }
 }
 const saved=Object.values(m.marks)
 if(saved.length){
   add('h2',t('书签和批注|Bookmarks and annotations|しおりと書き込み'))
   for(const m of saved){
    const part=add('article','')
    add('b',t(find(m.id)!.titles)+'　§ '+(m.line+1),part)
    add('blockquote',atText([m.id,m.line],lang),part)
    if(m.note)add('p',m.note,part)
   }
 }
 add('small',t('木刻为创作图，情景提要为编者所写。段号按《落笔之前》木刻版计。英、日文引段为机器辅助译稿。|Illustrations and scene summaries are editorial. Passage numbers follow the Woodcut edition. English and Japanese extracts are machine-assisted drafts.|版画と場面要約は編者による創作。段落番号は木版画版による。英語、日本語の引用箇所は機械翻訳を用いた試訳。'))
 saveFile('before-the-ink-'+lang+'.html','<!doctype html>\n'+doc.documentElement.outerHTML,'text/html')
 return allImages
}
const ingredients=['人口|Population|人口','产量|Harvest|収穫','分配|Division|分配']
function Bowls({yieldN,rent,heads}:{yieldN:number;rent:number;heads:number}){
 const {t}=useInk()
 const res=yieldN-rent
 return <InkDesk heading="两户合算　/　粮食分配设例|Two households　/　Illustrative harvest|二世帯　/　収穫の分配例" footer={t('每只碗代表一人一份。细线圈出空碗，余粮另列。|One bowl per person. Outlines indicate empty bowls. Surplus shown separately.|一人に一杯。輪郭だけの碗は不足分。余りは別記。')}>
   <div className="food-total">
     <div><b>{yieldN}</b><span>{t('份收成|rations|食分')}</span></div>
     <div><b>{heads+2}</b><span>{t('口人|people|人')}</span></div>
   </div>
   <div className="food-rows">
    {[heads,2].map((n,i)=>{
     const got=i?rent:res
     return <div className="family-food" key={i}>
      <div><b>{t(i?'收租人家|Owner’s family|地主の家':'佃户家|Tenant’s family|小作人の家')}</b><span>{t(i?'收租|Rent|受取':'留粮|Kept|手元')} {got}</span><em data-hungry={got<n}>{t(got<n?'缺|Short|不足':got>n?'余|Spare|余り':'正好|Enough|ちょうど')} {got!==n?Math.abs(got-n):''}</em></div>
      <div className="ration">{Array.from({length:n},(_,j)=><svg data-blank={j>=got} key={j} viewBox="0 0 60 38" aria-hidden="true">
        {j<got&&<path fill="#ffedc2" d="M5 13Q9 5 15 8Q18 2 22 5Q29 -3 33 4Q43 0 46 8Q52 6 55 13Z"/>}
        <path fill={j>=got?'none':'#b8d2c4'} stroke={j>=got?'#ed7343':'#e9ce99'} strokeWidth="1.7" d="M4 16H56Q54 25 37 31L39 35H21L23 31Q6 27 4 16Z"/>
        {j<got&&<path stroke="#376278" strokeWidth="2" d="M10 20H50M19 25H41"/>}
       </svg>)}</div>
     </div>
    })}
   </div>
 </InkDesk>
}
export function Paper(){
 const {t,choice,setChoice,route:{cue:n},enter,lang,mem,open,notify}=useInk()
 const focus=safe(choice('argument'),0,2)
 const people=safe(choice('mouths',6),3,8),grain=safe(choice('crop',8),6,12),rent=safe(choice('dues',4),0,6)
 const checked=evidence.flatMap((_,i)=>choice('remember'+i)?[i]:[])
 if(!n)return <Frame title="华盛顿来信|A letter from Washington|ワシントンからの書簡" position="64%" kind="evidence" scene={<CalendarTag time="1949">{t('八月　/　美国白皮书|August · US White Paper|八月・米国白書')}</CalendarTag>}>
   <p>{t('八月，美国国务院发表中美关系白皮书。国务卿艾奇逊在致杜鲁门总统的信里，讲到中国的人口、土地，又讲到西方的影响。一个月后，毛泽东在北平写了一篇驳文。|In August the US State Department published its White Paper on China. Secretary of State Dean Acheson’s letter to President Truman discussed population, land and Western influence. A month later Mao wrote a reply in Beiping.|八月、米国務省が対中白書を公表した。アチソン国務長官はトルーマン大統領への書簡で人口、土地、西洋の影響を論じた。翌月、毛沢東は北平で反論を書いた。')}</p>
   <Choice id="argument" labels={['人口和地|People & land|人口と土地','法令|Legislation|法令','思想|Ideas|思想']}/>
   <p className="answer">{t([
    '照艾奇逊说，中国人口增长，土地吃不消。历届政府面前先就摆着一件大事，给人民找饭吃。|In Acheson’s account, a growing population strained the land. Feeding people was the first problem facing successive governments.|アチソンは人口増加で土地への圧力が増し、歴代政府の第一の難問が食糧の確保になったと述べる。',
    '他还写国民政府颁过不少土地改革法令，有的失效，有的根本没有实行。农民缺田的事，他看到了。|He also acknowledged that Nationalist land reform laws had failed or gone unenforced. He recognised the demand for land.|国民政府の土地改革法の中には失敗したものも、実施されなかったものもあったと述べ、土地への要求も認めた。',
    '他把中国同西方相遇、思想传来，列为社会变动的一个原因。回头看《宣言》，书从外国来，译字是中国人自己斟酌的。|Acheson pointed to encounters with the West and its ideas. Recall the Manifesto. The book came from abroad, but a Chinese translator chose what to call the people in it.|西洋やその思想との接触も社会の変化の一因とした。『宣言』は外国の本でも、中国語の訳語を選んだのは中国人だった。'
   ][focus])}</p>
   <Cite k="letter"/>
   <p className="aside">{t('上面是编者摘意。下引是毛文转引的中译。英、日文从该中译译出，核对艾奇逊英文请开信件。|These are editorial summaries. The passage below quotes a Chinese rendering in Mao’s essay. Our drafts translate that Chinese. Consult the letter for Acheson’s English.|上は編者の要約。本文は毛が引用した中国語訳。英訳と和訳もその中国語からの試訳。原文は書簡を参照。')}</p>
  </Frame>
 if(n===1)return <Frame title="八口人，八碗饭|Eight mouths, eight bowls|八人と八杯" art="" kind="try" scene={<Bowls yieldN={grain} heads={people} rent={rent}/>}>
   <p>{t('假定佃户六口，东家两口。一季粮食，折合每人一份，恰够八口吃。先不动人和粮，单把交租的数目挪一挪。|Start with six people in a tenant family and two in the owner’s. The harvest provides eight rations, one per person. First change only the rent.|小作人六人、地主二人と仮定する。収穫は一人一杯で八人分。人数も収穫も変えず、まず小作料だけ動かす。')}</p>
   {[['dues','交租份数|Rent paid|小作料',rent,0,6],['mouths','佃户人数|Tenant household|小作人の人数',people,3,8],['crop','两家总收成|Total harvest|総収穫',grain,6,12]].map(([id,label,v,min,max])=><label key={id} className="amount">{t(String(label))} <b>{v}</b><input min={min} max={max} type="range" value={v} onChange={e=>setChoice(String(id),+e.currentTarget.value)}/></label>)}
   <p className="answer">{t(grain<people+2?'这回合起来也不够，怎样分都有空碗。|There is too little in all. Any division leaves empty bowls.|今度は総量が足りず、どう分けても空の碗が残る。':grain-rent<people?'合起来够吃。租谷交完，佃户家里还有空碗。|There is enough in all. Once the rent is paid the tenants still go short.|合わせれば足りるが、小作料を払うと小作人の家で足りない。':rent<2?'合起来够吃。这一回，单靠租谷吃饭的那一家却不够了。|There is enough in all. This time the family living on rent goes short.|合わせれば足りるが、今度は小作料で暮らす家で足りない。':'如今两家都有饭吃。|Both households now have enough.|今なら両家に行き渡る。')}</p>
   <button className="inline-ref" onClick={()=>{setChoice('mouths',6);setChoice('crop',8);setChoice('dues',4)}}><RotateCcw/>{t('重摆八只碗|Reset eight bowls|元の八杯に戻す')}</button>
   <p>{t('毛泽东举出中国和外国的几次革命，用压迫、剥削来说明人何以起来反抗。这笔假账只能把收成和分配拆开看。要判断当年的中国，还得查当年的实数。|Mao used cases from China and abroad to argue that oppression and exploitation provoked revolt. These invented figures separate output from distribution. Historical claims need historical evidence.|毛沢東は内外の革命を挙げ、抑圧と搾取から反抗を説明した。この仮定で分かるのは収穫と分配の違いまで。当時の判断には当時の数字が要る。')}</p>
   <Write id="comparison" label="要判明这件事，我还想查|Evidence I still need|さらに確かめたい史料" rows={2}/>
  </Frame>
 return <Frame title="落笔之前|Before the ink|筆を執る前に" kind="desk" art="" scene={
   <div className="gather">
    <div className="gather-head"><b>{t('留在札记里|My selection|手元に残す場面')}</b><span>{t('点画选取|Select prints|絵を選ぶ')}　{checked.length} / {evidence.length}</span></div>
    <div className="contact-sheet">
     {evidence.map(([label,i,j],k)=><button key={i} onClick={()=>setChoice('remember'+k,+!checked.includes(k))} aria-pressed={checked.includes(k)}>
      <img alt="" src={plate(i===19?'tram':i===5?'seated':trail[i].art)}/><span>{t(label)}</span><i>{checked.includes(k)?'✓':'+'}</i>
     </button>)}
    </div>
   </div>
  }>
   <p>{t('挑几件亲手查过的事。哪一件能说明人为什么起来革命？哪一件使你对毛泽东的解释还有疑问？事情后来办得怎样，缺哪一份材料才敢下断语，也一并记下。|Pick the cases that help explain why people joined the revolution. Which call Mao’s account into question? Record what you would still need to learn about the outcome.|自分で確かめた事例を選ぶ。人々が革命に加わった理由を説明できるもの、毛沢東の説明に疑問を抱いたもの、結果を判断するのに足りない史料を書き留める。')}</p>
   {!!checked.length&&<div className="case-notes">{checked.map(k=>{const [label,i,j]=evidence[k];return <div key={k}>
    <button className="inline-ref" onClick={()=>enter(i,j)}>{t(label)}<ArrowUpRight/></button>
    <Choice id={'view'+k} labels={views} initial={-1}/>
   </div>})}</div>}
   <Quote words="马克思列宁主义来到中国之所以发生这样大的作用，是因为中国的社会条件有了这种需要，是因为同中国人民革命的实践发生了联系，是因为被中国人民所掌握了。|Marxism-Leninism had such a great effect when it came to China because China’s social conditions called for it, because it became linked with the revolutionary practice of the Chinese people, and because they grasped it for themselves.|マルクス・レーニン主義が中国に伝わってこれほど大きな作用を及ぼしたのは、中国の社会条件がそれを必要とし、中国人民の革命の実践と結びつき、中国人民に把握されたからである。"/>
   <Write id="essay" label="我所读到的中国革命|Reading the Chinese revolution|私が読んだ中国革命" rows={5}/>
   <button className="action" data-export onClick={()=>{void publish(t,lang,mem,checked).then(complete=>{if(!complete)notify(t('插图未载入，已存文字版。|Images unavailable. Text saved.|挿絵を取得できず、文章のみ保存。'))}).catch(()=>notify(t('未能保存，请用手记备份。|Save failed. Use Notes to back up.|保存できません。ノートのバックアップをお使いください。')))}}><Download/>{t('另存我的读书札记|Save my illustrated journal|読書ノートを保存')}</button>
   <p className="aside">{t('单独保存为可打印的网页，含所选场景提要、全部试写、书签与批注。留在本机。|A printable local HTML file with selected scene summaries, all drafts, bookmarks and notes.|選んだ場面の要約、草稿、しおり、書き込みを含む印刷用の HTML。端末に保存する。')}</p>
   <button className="inline-ref" onClick={()=>open('library')}><BookOpen/>{t('从全书中再选一篇|Pick another work|次の一篇を選ぶ')}</button>
  </Frame>
}
