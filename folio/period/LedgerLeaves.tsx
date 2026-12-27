import './LedgerLeaves.css'
import {Mail,Eye,Check,Minus,Plus} from 'lucide-react'
import {useInk} from '../model'
import {Notice,Pick,useDial,type Part} from './Dials'
import {type Line} from './format'
export function Editorial({b}:{b:Part<'editorial'>}){
 const {t}=useInk(),[house]=useDial(0),[facts,hear]=useDial(2)
 const papers:[Line,Line,Line][]=[
 ['农具|Implements|農具','自备犁耙，够一家人使。|A plough and harrow sufficient for the family.|家族で使えるすきとまぐわを持つ。','牲口、农具有余，还有周转的本钱。|Spare animals, implements and working capital.|家畜と農具に余裕があり、運転資金もある。'],
 ['下田的人|Who works?|田に出る人','一家常年自己耕种，不雇长工。|The family farms throughout the year, without permanent hired hands.|家族で通年耕し、年雇いは使わない。','户主也劳动，常年另请两个长工。|The head works and also hires two year-round labourers.|本人も働き、年雇いを二人使う。'],
 ['赖以为生|Livelihood|暮らしのもと','家用全凭自己作田，不靠出卖劳力。|The household lives entirely on its own farming and does not sell its labour.|自家の耕作で暮らし、労働力を売ってはいない。','收支相抵，家计常有很大一部分靠雇工的劳动。|After expenses, hired labour regularly accounts for a large part of the household’s living.|経費を引いても、家計の大きな部分を常に雇用労働に頼る。']]
 return <>
  <div className="study-plate county-witness" data-case={b.kind}>
   <header>{t('崞县会议引出的设例|Example prompted by Guo County|崞県会議を手がかりにした設例')}</header>
   <Pick group={0} options={['甲户|Household A|甲の家','乙户|Household B|乙の家']} label="农家|Household|農家"/>
   <div className="dispatch-strip">{t('给编辑的第一张纸 · 无自有地，全部租入。|First slip · No owned land. All plots rented.|編集部の最初の紙片・土地の所有なし、全て借地。')}</div>
   {papers.map(([title,left,right],i)=><button key={i} data-toggle={i} aria-pressed={!!(facts&1<<i)} className="slip" onClick={()=>hear(facts^1<<i)}>
    <span>{facts&1<<i?<Check/>:<Plus/>}{t(title)}</span>
    {!!(facts&1<<i)&&<span>{t(house?right:left)}</span>}
   </button>)}
  </div>
  <Notice><b>{t((facts&6)===6?'用工和生计两条有了下落|Labour and livelihood established|働き手と生計がわかった':
    facts&2?'下田的人查明了，家里靠什么过活？|Who works is clear. What supports the family?|耕す人はわかった。暮らしは何に頼るのか。':
    facts&4?'知道了收入来路，还差谁下田|Income is clear. Who works the land?|収入の元はわかった。田畑で働くのは誰か。':
    facts&1?'农具多寡还定不了成分|Tools alone cannot establish class|農具の多寡だけでは決められない':
    '只照租地一项登报，两户便登成了一样|Rent alone makes the households look alike|借地だけ記事にすれば二戸とも同じになる')}</b>
   {t((facts&6)!==6?(facts&1?
    '犁耙是现成看得见的。至于常年请不请长工、一家的花费有多少仰仗雇工的劳动，光盘点家什便查不出。|Ploughs and harrows are easy to count. They tell you little about year-round hiring or how much of the family’s living comes from hired labour.|すきやまぐわは数えられる。年間を通じて人を雇うか、その労働にどれほど生計を頼るかは道具を数えてもわからない。':
    '两家都没有自己的田。还须查清用工和家计，拿村里人的话来核对小册子。|Both rent all their land. Ask villagers about labour and livelihood together, then compare their answers with the pamphlet.|二戸とも自作地がない。村人に働き手と生計の両方を聞き、小冊子と照らし合わせる。'):
    house?'乙户也下田，家计却常年有很大一部分靠长工的劳动，接近小册子所说的富农。|The second family works its fields but depends heavily on hired hands year after year. It resembles the pamphlet’s rich peasant household.|乙も自ら耕すが、毎年暮らしの大きな部分を雇い人の労働に頼る。小冊子の富農の例に近い。':
    '甲户靠全家自己劳动过活，接近小册子所说的中农。换到乙户，同样租田，家计的来路却不同。|The first family lives on its own labour, much like the middle peasants in the pamphlet. The second also rents but earns its living differently.|甲は家族の労働で生計を立て、小冊子の中農の例に近い。乙も借地だが生計の立て方が違う。')}
   <div>{t('两户是编者举的例子。毛泽东说，连编辑都没读懂一九三三年的《怎样分析农村阶级》。他要编辑下乡听一听，看看农民在哪些地方拿不定主意。|The two households are examples. Mao says even editors struggled with How to Analyse the Classes in the Countryside, written in 1933. He wanted them to listen to villagers and find out where the distinctions were hard to draw.|二戸は編集部による設例。毛によれば、一九三三年の『農村の階級をどう分析するか』を編集者も読みこなせなかった。村に出かけ、農民がどういう場合に判断に迷うかを聞くよう促した。')}</div>
  </Notice>
 </>
}
export function WallTown({b}:{b:Part<'wallTown'>}){
 const {t}=useInk(),[file]=useDial(0)
 const at=file?3:1, [when]=useDial(at),[open,show]=useDial(at+1)
 return <>
  <div className="study-plate luoyang-gate" data-case={b.kind}>
   <header>{t('洛阳 · 位置示意|Luoyang · Diagram|洛陽・模式図')}<span>1948</span></header>
   <Pick group={0} options={['乡里来件|Village petition|村の申し出','厂里来件|Mill petition|工場の申し出']} label="来件|Petition|申し出"/>
   <div className="luoyang">
    <div>
      <b>{t('城外|Outside|城外')}</b>
      <svg viewBox="0 0 110 75" aria-hidden="true">
        <path fill="#9d9046" d="M2 38L62 15L109 34L54 70Z"/>
        <path d="M16 44L73 21M24 48L84 26M33 51L90 30M43 58L97 34M33 25L90 45" stroke="#f5e0be" strokeWidth="2"/>
      </svg>
      {!file&&<strong>{t('田在乡里|The land|土地')}</strong>}
    </div>
    <i aria-hidden="true"/>
    <div>
      <b>{t('城内|Inside|城内')}</b>
      <svg viewBox="0 0 110 75" aria-hidden="true">
       {file?<path fill="#4c422e" d="M5 64V37L34 24V37L64 24V37H72L76 4H85L88 37H102V64ZM15 44V55H24V44ZM35 44V55H44V44ZM55 44V55H64V44Z" fillRule="evenodd"/>:<path d="M20 64V40H2L54 11L108 40H90V64H68V47H43V64ZM50 21L64 34H84Z" fill="#4c422e" fillRule="evenodd"/>}
      </svg>
      <strong>{t(file?'工厂|Factory|工場':'家在城里|The home|住居')}</strong>
    </div>
   </div>
   <div className="dispatch-strip">{t(file?'厂里有人提出加工钱、减工时。|Workers seek higher wages and shorter hours.|賃上げと労働時間の短縮を求める。':'乡里农民团体请求进城捉拿住在城里的地主。|A peasants’ group asks to enter town to seize a landlord who lives here.|村の農民団体が町に住む地主を捕まえに来たいという。')}</div>
   <Pick group={at} label="情形|Circumstances|事情" options={file?['刚进城|Just arrived|入城直後','以后厂子发展|Later growth|のちに工場が発展']:['一般情形|Ordinary case|通常の場合','经查罪大恶极|Grave crimes established|重大な罪が判明']}/>
   <button className="case-primary" data-reveal={at+1} aria-expanded={!!open} onClick={()=>show(1-open)}>
    {open?<Minus/>:<Mail/>}{t(open?'合卷|Close|閉じる':'对照四月八日电|Check the 8 April telegram|四月八日電を照合')}
   </button>
  </div>
  {!!open&&<Notice>{t(file?(when?'文件把以后能否改善工资工时，系在企业的经济情况上。发展了可以酌量，电报没有定涨幅。|Later changes depend on the enterprise’s economic position. Growth allows consideration. The cable sets no rate.|その後は企業の経営状態を見て検討する。発展しても上げ幅の指定はない。':'刚进城时，文中看重继续生产、维持原工资，不叫轻率提出新口号。|On entering the city, the text prioritizes keeping production and existing wages up and cautions against hasty slogans.|入城当初は生産と従来の賃金の維持を重く見て、軽々しく新たな要求を掲げないようにした。'):
   (when?'即使罪大恶极，也要先由市政府依法办理，可依乡里请求送回。乡里来人不能自行进城捉拿。|Even then the city government is to act under law. It may transfer the case on village request. The group may not make its own arrest.|重大な場合も市政府が法により扱い、村の求めで送り返すことができる。農民団体が町で自ら捕らえてよいとはしない。':'按这封电报，土地虽在乡里，人住城内，交民主市政府依法处理。|Under this cable the land is rural but the resident falls under the municipal government’s legal authority.|この電報では土地は村でも居住は町なので、民主市政府が法に従い処理する。'))}</Notice>}
 </>
}
export function Levy({b}:{b:Part<'levy'>}){
 const {t}=useInk(),[policy]=useDial(0)
 return <>
  <div className="study-plate levy-book" data-case={b.kind}>
   <header>{t('五月二十四日 · 给邓小平的电报|24 May · Telegram to Deng Xiaoping|五月二十四日　鄧小平宛の電報')}</header>
   <Pick group={0} options={['先减租减息|Cut rent and interest first|まず小作料と利息を下げる','马上分地|Divide the land now|すぐに土地を分ける']} label="新到这个村先办的事|First measure in the village|村に着いてまず行うこと"/>
   <dl className="levy-ledger" aria-live="polite">
    <dt>{t('农户手里|At home|農家の手元')}</dt>
    <dd>{t(policy?'佃户分到了田，往后就有自家的地可种了。|A tenant family now has land of its own to farm.|小作していた一家は、分配された土地を自分で使えるようになる。':'田还租着。少交些租，少付些利息，家里便能多留一点过日子。|The family still rents the land. Lower rent and interest leave more of the crop and income for the household.|小作は続く。小作料と利息が減れば、家の暮らしに回せる分が増える。')}</dd>
    <dt>{t('军需账上|Army supplies|軍需の負担')}</dt>
    <dd>{t(policy?'军队就在附近，钱粮还得筹。毛泽东担心，地主富农那一份也会过早落到农民肩上。|The army still needs money and grain. Mao feared that peasants would immediately have to pay even the share previously borne by landlords and rich peasants.|軍隊はまだ近くにいて、金と食糧が要る。地主や富農が出すはずの分まで、早くも農民の肩にかかると毛沢東は危ぶんだ。':'田暂缓分。军需这笔款子，电报主张让地主、富农多出，佃户少出。|While landlords and rich peasants still hold the land, Mao proposes asking them for a larger share of the money the army needs.|土地の分配は見合わせる。軍に必要な金は、まだ土地を持っている地主や富農に多めに出させるよう電報は求めた。')}</dd>
   </dl>
  </div>
  <Notice><b>{t('五月二十五日 · 给各地的党内指示|25 May · A directive to Party organisations|五月二十五日　各地への党内指示')}</b>
   {t('隔天的指示要划定当年土改的范围。哪怕村里绝大多数雇农、贫农和中农都要求分地，办事的干部也够，地方上还在打仗，就不能列进去。文中举的例子有华北等地的接敌区。明年办不办，明年再看。|The next day’s directive set rules for choosing districts for land reform in 1948. Imagine that nearly all local farm labourers, poor peasants and middle peasants want land, and that there are enough trained organisers. Fighting nearby could still rule the district out. The directive cites parts of north China near the front and leaves the following year open.|翌日の指示は、この年に土地改革を行う地域の選び方を定めた。雇農、貧農、中農の圧倒的多数が分配を望み、仕事のできる幹部も十分にいても、戦闘の続く地域は対象に入れない。華北などで敵と接する地域が実例に挙がっている。翌年行うかは、改めて状況を見て決める。')}
  </Notice>
 </>
}
export function Seasonal({b}:{b:Part<'seasonal'>}){
 const {t}=useInk(),[place]=useDial(0),[phase]=useDial(1),[book,turn]=useDial(2)
 const settled:Line[]=[
  '六月。过去分的田已接近平均数。有零星田亩要调，土地证要补，照实办。|June. Distribution is close to the average. Deal with individual plot adjustments and any deeds still owed.|六月。分配はほぼ平均に近い。残った区画の調整や土地証の交付は個別に行う。',
  '秋冬。邻村在分田，这里不重分。两村都要播麦、秋耕，冬天都得积肥。|Autumn and winter. The other village is distributing land. This one need not repeat it. Both sow wheat and plough in autumn and collect manure in winter.|秋冬。隣村は土地を分配中だが、こちらはやり直さない。どちらの村でも麦まき、秋耕、冬の肥料づくりがある。',
  '春耕在即。中农同贫雇农田亩还有点出入，文件说容许这种小差别。|With spring planting near, the directive allows small differences in holdings between middle peasants, poor peasants and farm labourers.|春耕を控え、中農と貧農、雇農のあいだで土地の広さになお小差があってもよいとする。',
  '到了四月，七个月的期限原不管这个村。这里以恢复和发展生产为中心，另有建政和支前的事要办。|By April, the seven-month timetable has never applied to this village. Production is central, alongside organizing local government and supporting the front.|四月になった。この村にはもともと七か月の期限がない。生産の回復と発展を中心に、政権づくりや前線支援にも取り組む。'
 ]
 const steps:Line[]=['筹备|Prepare|準備','秋冬|Autumn, winter|秋冬','次年春|Spring|翌春','再翻一页|After March|四月以降']
 const schedule:Line[]=['六月至八月先划范围、准备和开干部会议。|June to August is for choosing areas and preparing and holding cadre meetings.|六月から八月は対象の地域を決め、幹部会議を準備し開催する。','九月到次年三月共七个月。要调查，办分配，发土地证，调整公粮，转回生产。|Seven months from September through March for investigation, division, deeds, grain tax review and a return to production.|九月から翌三月の七か月で調査、分配、土地証交付、公糧調整を行い、生産に戻る。','一至三月也在这七个月里。文件没有把每道工序逐月钉死，最后还得备种、备肥。|January through March still count in the seven. The text gives no rigid month for each step. Seed and fertilizer must also be prepared.|一月から三月も七か月の中だ。各工程の月までは固定せず、種と肥料の準備も求める。','七个月过了。田地只差少许的村子，还要再分一次吗？换到另一村看看。|Seven months have passed. If a village has only small differences in landholdings, should it start again? Look at the other village.|七か月が過ぎた。田畑の広さがわずかに違う村で、もう一度配り直すのか。もう一つの村を見てみよう。']
 return <>
  <div className="study-plate seasonal" data-case={b.kind}>
   <header>{t('五月二十五日的安排|Plan of 25 May|五月二十五日の計画')}<span>1948–49</span></header>
   <Pick group={0} label="村庄|Village|村" options={['列入计划|In the plan|計画の対象','分田已大体办完|Already settled|分配済み']}/>
   <div className="seasonal-rule">{[6,7,8,9,10,11,12,1,2,3,4,5].map((m,i)=>
    <span key={m} data-em={phase===(i<3?0:i<7?1:i<10?2:3)} data-year={i>=7} data-set={!place&&i>=3&&i<10}>{m}</span>)}</div>
   <small>{t(place?'这村大体分完了，不另画七个月的期限。|Distribution here is largely complete. No seven-month deadline applies.|この村はほぼ分配済み。七か月の期限は設けない。':'六月到次年五月 · 红线圈出列入计划地区的七个月。|June to the following May. The red line marks seven months in scheduled areas.|六月から翌五月。赤線は計画に入れた地域の七か月。')}</small>
   <Pick group={1} options={steps} label="农时|Seasons|時期"/>
   <div className="dispatch-strip">{t(place?settled[phase]:schedule[phase])}</div>
   <button className="case-primary" data-reveal="2" aria-expanded={!!book} onClick={()=>turn(1-book)}>{book?<Minus/>:<Eye/>}{t(book?'合上农事簿|Close book|帳面を閉じる':'翻看生产一栏|Check the farm column|生産欄を読む')}</button>
  </div>
  {!!book&&<Notice><div>{t('两类地方都不能等。秋季播麦、秋耕，冬天积肥，都关系到一九四九年的收成。|In both villages sowing wheat and ploughing in autumn, then gathering manure in winter, matter to the 1949 harvest.|どちらの村でも秋の麦まきと耕起、冬の肥料づくりが一九四九年の収穫にかかわる。')}</div><div>{t(place?'文件说这就算土地问题已解决。不要为抹平小差别再来一遍，中心工作转到生产。|The directive treats this as settled. Instead of repeating the process over small differences it puts production first.|小差があっても解決済みとし、もう一度やり直さず生産を中心にする。':'分完地还要备种、肥料和燃料，安排互助和贷款。把土地证当成末项，明春下田的事便漏掉了。|After deeds come seed, fertilizer, fuel, cooperation and loans. Stopping at the deed leaves spring planting out of the plan.|土地証の後も種、肥料、燃料、助け合いと貸付の準備が要る。土地証で終えると春の耕作が抜ける。')}</div></Notice>}
 </>
}
