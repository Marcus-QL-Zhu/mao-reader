import './Negotiations.css'
import {Check,Minus,Plus,Factory,School,Radio,Newspaper,Store} from 'lucide-react'
import {useInk} from '../model'
import {countBits,type Line} from './format'
import {Notice,Pick,useDial,type Part} from './Dials'
const issues:[Line,Line,Line][]=[
 ['战犯|War crimes|戦犯','惩办战争罪犯。|Punish war criminals.|戦争犯罪人を処罰する。','未列姓名，也没有把日本战犯和内战战犯分开写。后来二月五日的声明才把这一条分作两项。|No names are given. A later statement, on 5 February, lists Japanese and civil war cases separately.|個人名はなく、日本の戦犯と内戦の戦犯を二項目に分けるのは二月五日の声明だ。'],
 ['宪法|Constitution|憲法','废除中共所称的伪宪法。|Abolish the constitution the Communist Party calls spurious.|共産党が偽憲法と呼ぶ憲法を廃止する。','要议的是现行宪法能否继续有效。|What is at issue is whether the existing constitution can remain in force.|現行憲法の効力を存続させるかが問題になる。'],
 ['法统|Legal authority|法統','废除中共所称的伪法统。|Reject the Nationalist government’s claim to lawful succession.|国民政府が主張する統治の正統性を否定する。','上一条讲成文的宪法，这一条追问现政府凭什么行使权力。|The previous clause concerns a written constitution. This one challenges the government’s very title to rule.|前項は成文憲法。ここでは現政府が統治権を行使する根拠を問う。'],
 ['军队|Armies|軍隊','依民主原则改编一切反动军队。|Reorganize all forces classed as reactionary on democratic principles.|反動軍とされる軍隊をすべて民主的な原則で改編する。','枪声纵然停了，军队归谁管、怎样改编，还没有着落。|Even if firing stops, the terms for reorganizing the armies remain unsettled.|銃声がやんでも軍の所属と改編の方法は未決だ。'],
 ['资本|Capital|資本','没收官僚资本。|Confiscate bureaucrat capital.|官僚資本を没収する。','涉及凭政权聚起的大资本，条文里没有列出企业清册。|The term refers to capital amassed through state power. There is no inventory of firms here.|政治権力を通じて蓄積した資本を指す。企業の一覧は書かれていない。'],
 ['土地|Land|土地','改革土地制度。|Reform the land system.|土地制度を改革する。','写到田地上，只有六个字。哪个村何时分田，这里都还没说。|One short clause. It sets no date for distributing land in any particular village.|短い一項だ。個々の村でいつ田を分けるかは書いていない。'],
 ['条约|Treaties|条約','废除卖国条约。|Abrogate treaties deemed to betray the country.|売国条約を廃棄する。','牵涉对外关系。要废除哪几件，还须另开单子。|Foreign relations are at stake. A list of specific treaties would have to be drawn up.|対外関係にかかわる。どの条約を廃棄するかは別に列挙する必要がある。'],
 ['政府|Government|政府','另开政治协商会议，组织民主联合政府，接收各级政权。|Convene a political consultative conference, form a democratic coalition and take over government at every level.|政治協商会議を開き、民主連合政府をつくり、各級の政権を引き継ぐ。','这一条限定不许反动分子参加。谁有资格坐到会上，已在议事之列。|The clause bars people deemed reactionaries. Who is to sit in the conference is itself an issue.|反動分子とされた人は会議から除外される。誰に参加資格があるかも議題となる。']
]
// The 1 January statement is quoted in the preceding article, §1.
const newYear:Line[]=[
 '蒋介石说，只要实现和平，他个人的进退可以听凭公意。引文没有提到惩办战犯。|Chiang offers to leave his own position to public opinion if peace is achieved. This passage says nothing about trying war criminals.|和平が実現すれば自分の進退は世論に従うと蒋は言う。戦争犯罪人の処罰には触れていない。',
 '蒋介石把不违反现行宪法、不破坏现行宪政列作条件。|Chiang wants the existing constitution and constitutional system preserved.|蒋は現行憲法に背かず、憲政を損なわないことを条件とした。',
 '蒋介石要求中华民国的法统不致中断。双方争的正是这条延续下去的根据。|Chiang insists on continuity of legal authority under the Republic of China. The legitimacy of that authority is itself at issue.|蒋は中華民国の法統を絶やさないよう求めた。その正統性自体が争点になった。',
 '蒋介石要求军队有确实的保障。引文没有说，改编由谁主持。|Chiang wants firm guarantees for the army. The passage does not say who should control any reorganisation.|蒋は軍隊に確かな保障を求めた。誰が改編を担うかには触れていない。',
 '蒋介石说到人民的生活方式和生活水准。引文没有谈哪些资本应当没收。|Chiang speaks of preserving a way of life and a standard of living. The passage does not specify property to be confiscated.|蒋は生活様式と生活水準の維持を取り上げた。没収する資本については述べていない。',
 '蒋介石说要让人民休养生息。引文没有提出改变土地制度的办法。|Chiang calls for a chance for people to recover. He gives no plan here to change land tenure.|蒋は民衆の暮らしを立て直すことに触れた。土地制度を変える案はここにはない。',
 '蒋介石要求和议无害于国家的独立完整。这段话没有开列应当废除的条约。|Chiang says a settlement must preserve national independence and territorial integrity. No treaties are named here.|蒋は国の独立と領土の保全を求めた。廃棄すべき条約の名は挙げていない。',
 '蒋介石说个人可以进退，又要确保中华民国的国体。谁来接收政府的一切权力，引文没有说。|Chiang says he might step down but insists on preserving the Republic’s form of government. He names no body to take over its powers.|蒋は自分の進退を世論に委ねても、中華民国の国体は守るとした。政府の全権を誰に渡すかは語っていない。'
]
export function Terms({b}:{b:Part<'terms'>}){
 const {t}=useInk(),[both]=useDial(0),[n]=useDial(1)
 return <>
  <div className="study-plate treaty-desk" data-case={b.kind}>
   <header>{t('和谈的条件|Terms for talks|和平交渉の条件')}<span>1949.01</span></header>
   <Pick group={1} label="八项条件|Eight terms|八条件" options={issues.map(a=>a[0])}/>
   <div className="treaty-order">
    <small>{t('一月十四日 · 中共声明|14 January · Communist statement|一月十四日　共産党の声明')}</small>
    <b>{n+1}　{t(issues[n][1])}</b>
   </div>
   <Pick group={0} label="对照|Compare|比較" options={['读这一项|Read this term|この項を読む','并看元旦声明|Compare with 1 January|元日の声明と比較']}/>
   {!!both&&<div className="dispatch-strip" aria-live="polite"><b>{t('元旦 · 蒋介石的声明（据前篇引文）|1 January · Chiang’s statement as quoted in the preceding article|元日　前篇が引用した蒋介石の声明')}</b>{t(newYear[n])}</div>}
  </div>
  <Notice>{t(issues[n][2])}</Notice>
 </>
}
const street:[Line,Line,typeof Factory][]=[
 ['学校|School|学校','教员到齐没有，明天照什么课表开课？|Can the teachers come in, and what is tomorrow’s timetable?|教員はそろうか。明日はどの時間割で授業をするか。',School],
 ['报馆|Newspaper|新聞社','接过稿子，还得有人会编排当天的报。|Someone has to put today’s paper together from the copy in hand.|原稿を受け取って、今日の紙面を組める人が要る。',Newspaper],
 ['电台|Radio station|放送局','报馆的稿子送来了。谁来编播？|The copy is in. Who can turn it into a broadcast?|新聞社から原稿が届いた。誰が放送用に編集するか。',Radio],
 ['工会|Trade union|労働組合','工厂开工，得有人同工人商量组织工会。|As the factory opens, someone must discuss a union with the workers.|工場が動きだす。労働者と組合結成を相談する人が要る。',Factory],
 ['粮店|Grain shop|米屋','城里缺粮，先向附近乡村问一问货源和运法。|Grain is short. Ask nearby villages about supplies and transport.|町の食糧が乏しい。近郊の村に供給と輸送の相談をする。',Store]
]
export function CityDuty({b}:{b:Part<'cityDuty'>}){
 const {t}=useInk(),[bits,toggle]=useDial(0),[trained]=useDial(1)
 const count=street.reduce((n,_,i)=>n+(bits>>i&1),0),limit=trained?5:2
 return <>
  <div className="study-plate city-duty" data-case={b.kind}>
   <header>{t('三月学习单 · 一条街|March training · one street|三月の研修・一つの通り')}<span>{t('列入排班|On the list|選んだ仕事')} {count} / {street.length}</span></header>
   <Pick group={1} label="人手|Staff|人手" options={['随军来二人|Two civilian cadres|随行の二人','再从军中学出三人|Train three soldiers too|軍内でも三人を養成']}/>
   <small>{t('试排五处，一处一人。勾出要办的事，人手不足时按街上顺序派。|One person per post. Mark the jobs needed. If staff run short they are assigned from the top down.|一か所に一人。必要な仕事を選ぶ。人手が足りない場合は上から順に配置する。')}</small>
   <div className="duty-count" role="status">{t('可派|Available|人員')} {limit}　{t('已派|Assigned|配置済み')} {Math.min(count,limit)}　{t('排班内仍缺|Unfilled on list|選択分の欠員')} {Math.max(0,count-limit)}</div>
   {street.map(([name,work,Icon],i)=>{
    const picked=!!(bits&1<<i)
    const over=countBits(bits&((1<<i)-1))>=limit
    return <div key={i} className="duty-stop">
     <button className="ticket" aria-pressed={picked} data-toggle={i} onClick={()=>toggle(bits^1<<i)}>
      <Icon/><b>{t(name)}</b>{picked?(over?<Minus/>:<Check/>):<Plus/>}
      {t(picked?over?'缺人|Unfilled|欠員':'有人办|Assigned|担当あり':'待派|Open|未配置')}
     </button>
     {(!picked||over)&&<div>{t(work)}</div>}
    </div>
   })}
  </div>
  <Notice>{t(count>limit?'差事比人多。这里暂照街上的次序排，撤一处才好补另一处。|More tasks than people. Posts are filled in street order. Free a person to cover a different task.|希望が人手を上回る。上から順に配置したので、一か所を外せば別の仕事に回せる。':count===5?'街上的五处都有人了。电报还列了煤炭、金融、外交。军队自己也要成一所学校，意思在这里。|All five posts are covered. The telegram also lists coal, banking and foreign affairs. This is why it calls the army itself a school.|五か所が埋まった。電文には石炭、金融、外交もある。軍そのものが学校だと言うゆえんだ。':'电报说，五万三千名干部正在准备，分到八九个省、几十个大城市，还是不够。|The telegram says 53,000 cadres are being prepared. Even that would be too few for eight or nine provinces and dozens of large cities.|電報によると、幹部五万三千人を準備しているが、八、九省と何十もの大都市に配るにはまだ足りない。')}
   <div>{t('二人、三人是这条街的假设数。电报要求三月整月学习城市和新区工作。|The numbers on this street are illustrative. The telegram calls for a full month of training in March in work in cities and newly acquired areas.|この通りの人数は仮定。電報は三月いっぱい都市と新しい地区の仕事を学ぶよう求めた。')}</div>
  </Notice>
 </>
}
