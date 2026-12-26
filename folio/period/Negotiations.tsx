import './Negotiations.css'
import {Check,Minus,Plus,Factory,School,Radio,Newspaper,Store,ArrowDown} from 'lucide-react'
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
export function Terms({b}:{b:Part<'terms'>}){
 const {t}=useInk(),[side]=useDial(0),[n]=useDial(1)
 const order:Line[]=side?['双方立即先行无条件停战|An immediate, unconditional ceasefire|まず双方が直ちに無条件で停戦','各自指定代表，商谈和平|Appoint delegates for peace talks|双方が代表を指名して和平を協議']:['承认八条为谈判基础|Recognize the eight terms as the basis|八条件を交渉の基礎と認める','在这个基础上谈判|Negotiate on that basis|その上で和平交渉']
 return <>
  <div className="study-plate treaty-desk" data-case={b.kind}>
   <header>{t('和谈的次序|Order of proceedings|和平交渉の順序')}<span>1949.01</span></header>
   <Pick group={0} label="文件|Document|文書" options={['十四日 · 中共|14 · CCP|十四日・中共','十九日 · 行政院|19 · Executive Yuan|十九日・行政院']}/>
   <div className="treaty-order" key={side}>
    <b>{t(order[0])}</b><ArrowDown size={18}/><b>{t(order[1])}</b>
   </div>
   <small>{t('十四日的八条 · 选一条，跟到另一份文件去|Follow a term from 14 January into the other text.|十四日の八条件から一つを選び、もう一つの文書と照合する。')}</small>
   <Pick group={1} label="条目|Clause|項目" options={issues.map(a=>a[0])}/>
   <div className="dispatch-strip"><b>{n+1}　</b>{t(issues[n][1])}</div>
  </div>
  <Notice>{t(side?'十九日短短的决议没有提到这一条。单凭沉默，还不能替行政院在这一条下写上同意或反对。|The brief resolution of the 19th says nothing about this clause. Its silence gives no warrant for marking it accepted or rejected.|十九日の短い決議にこの条項は出てこない。言及がないだけでは賛否は書き込めない。':issues[n][2])}
    <div>{t(side?'先停战是行政院提出的办法。手里的决议没有双方签字。|A ceasefire first is the Executive Yuan’s proposal. This is no signed agreement.|先に停戦するのは行政院の提案。双方が署名した協定はここにはない。':'十四日声明末尾还嘱咐军队不可松懈。文件没有定下停战日期。|The statement ends by urging the army to keep fighting. It sets no date for a ceasefire.|十四日の声明は末尾で戦いを緩めないよう軍に求める。停戦日は決めていない。')}</div>
  </Notice>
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
   <header>{t('三月学习单 · 一条街|March training · one street|三月の研修・一つの通り')}<span>{t('已派|Assigned|配置済み')} {Math.min(count,limit)} / {limit}</span></header>
   <Pick group={1} label="人手|Staff|人手" options={['随军来二人|Two civilian cadres|随行の二人','再从军中学出三人|Train three soldiers too|軍内でも三人を養成']}/>
   <small>{t('试排五处，一处一人。勾出要办的事，人手不足时按街上顺序派。|One person per post. Mark the jobs needed. If staff run short they are assigned from the top down.|一か所に一人。必要な仕事を選ぶ。人手が足りない場合は上から順に配置する。')}</small>
   <div className="duty-count" role="status">{t('待办|Requested|希望')} {count}　{t('已派|Assigned|配置済み')} {Math.min(count,limit)}　{t('仍缺|Short|不足')} {Math.max(0,count-limit)}</div>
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
  <Notice>{t(count>limit?'差事比人多。这里暂照街上的次序排，撤一处才好补另一处。|More tasks than people. Posts are filled in street order. Free a person to cover a different task.|希望が人手を上回る。上から順に配置したので、一か所を外せば別の仕事に回せる。':count===5?'街上的五处都有人了。电报还列了煤炭、金融、外交。军队自己也要成一所学校，意思在这里。|All five posts are covered. The telegram also lists coal, banking and foreign affairs. This is why it calls the army itself a school.|五か所が埋まった。電文には石炭、金融、外交もある。軍そのものが学校だと言うゆえんだ。':'文中说预备了五万三千名干部，分到八九个省、几十个大城市仍嫌少。|The telegram says that even 53,000 cadres would be too few for eight or nine provinces and dozens of large cities.|電報によれば幹部五万三千人を用意しても、八、九省と何十もの大都市には足りない。')}
   <div>{t('二人、三人是这条街的假设数。电报要求三月整月学习城市和新区工作。|The numbers on this street are illustrative. The telegram calls for a full month of training in March in work in cities and newly acquired areas.|この通りの人数は仮定。電報は三月いっぱい都市と新しい地区の仕事を学ぶよう求めた。')}</div>
  </Notice>
 </>
}
