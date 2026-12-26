import './LedgerLeaves.css'
import {Mail,Eye,Check,Minus,Plus} from 'lucide-react'
import {useInk} from '../model'
import {Notice,Pick,useDial,type Part} from './Dials'
import {countBits,type Line} from './format'
export function Editorial({b}:{b:Part<'editorial'>}){
 const {t}=useInk(),[house]=useDial(0),[guess]=useDial(1),[facts,hear]=useDial(2)
 const papers:[Line,Line,Line][]=[
 ['农具|Implements|農具','自备犁耙，够一家人使。|A plough and harrow sufficient for the family.|家族で使える犂と馬鍬を持つ。','牲口、农具有余，还有周转的本钱。|Spare animals, implements and working capital.|家畜と農具に余裕があり、運転資金もある。'],
 ['下田的人|Who works?|田に出る人','一家常年自己耕种，不雇长工。|The family farms throughout the year, without permanent hired hands.|家族で通年耕し、年雇いは使わない。','户主也劳动，常年另请两个长工。|The head works and also hires two year-round labourers.|本人も働き、年雇いを二人使う。'],
 ['赖以为生|Livelihood|暮らしのもと','家用全凭自己作田，不靠出卖劳力。|The household lives entirely on its own farming and does not sell its labour.|自家の耕作で暮らし、労働力を売ってはいない。','收支相抵，家计常有很大一部分靠雇工的劳动。|After expenses, hired labour regularly accounts for a large part of the household’s living.|経費を引いても、家計の大きな部分を常に雇用労働に頼る。']]
 return <>
  <div className="study-plate county-witness" data-case={b.kind}>
   <header>{t('崞县会议引出的设例|Example prompted by Guo County|崞県会議を手がかりにした設例')}<span>{countBits(facts)} / 3</span></header>
   <Pick group={0} options={['甲户|Household A|甲の家','乙户|Household B|乙の家']} label="农家|Household|農家"/>
   <div className="dispatch-strip">{t('给编辑的第一张纸 · 无自有地，全部租入。|First slip · No owned land. All plots rented.|編集部の最初の紙片・土地の所有なし、全て借地。')}</div>
   <Pick group={1} label="初稿|Draft|草稿" options={['照租地一项定稿|File on tenure alone|借地だけで判定','暂留空格|Leave open|保留']}/>
   {papers.map(([title,left,right],i)=><button key={i} data-toggle={i} aria-pressed={!!(facts&1<<i)} className="slip" onClick={()=>hear(facts^1<<i)}>
    <span>{facts&1<<i?<Check/>:<Plus/>}{t(title)}</span>
    {!!(facts&1<<i)&&<span>{t(house?right:left)}</span>}
   </button>)}
  </div>
  <Notice><b>{t(guess&&(facts&6)===6?'村里已经回话|Evidence received|聞き取りの結果が届いた':guess?'等村里补材料|Awaiting testimony|聞き取りを待つ':'照初稿，两家是一个样子|The first draft makes the two look alike|草稿では二戸とも同じ')}</b>
   {t((facts&6)!==6?'单说没有自己的田，还不知道谁在田里做工，也不知一家人靠什么过活。|Tenure alone tells us neither who works nor what the family lives on.|借地だけでは誰が耕し、何に頼って暮らすのか分からない。':house?'按小册子这些话，乙户接近富农的例子。常年依靠雇工，是同甲户分开的要紧一项。|Under the pamphlet’s definitions B resembles a rich peasant household. Its regular dependence on hired labour separates it from A.|小冊子に照らすと乙は富農の例に近い。常に雇用労働に頼ることが甲との違いだ。':'按小册子，甲户接近中农的例子。换到乙户，同样租田，家计的来路却不同。|A resembles a middle peasant household in the pamphlet. Switch to B. Same tenure, different livelihood.|小冊子では甲は中農の例に近い。乙に替えると同じ借地でも生活のもとが違う。')}
   <div>{t('原文只说一百八十多个农民议了五天。两户细情由本版拟写。|The account mentions over 180 farmers and five days of talks. Both household files are illustrative.|本文にあるのは農民百八十人余りと五日間の会議。二戸の中身は設例だ。')}</div>
  </Notice>
 </>
}
export function WallTown({b}:{b:Part<'wallTown'>}){
 const {t}=useInk(),[file]=useDial(0),[when]=useDial(1),[open,show]=useDial(2)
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
   <Pick group={1} label="情形|Circumstances|事情" options={file?['刚进城|Just arrived|入城直後','以后厂子发展|Later growth|のちに工場が発展']:['一般情形|Ordinary case|通常の場合','经查罪大恶极|Grave crimes established|重大な罪が判明']}/>
   <button className="case-primary" data-reveal="2" aria-expanded={!!open} onClick={()=>show(1-open)}>
    {open?<Minus/>:<Mail/>}{t(open?'合卷|Close|閉じる':'对照四月八日电|Check the 8 April telegram|四月八日電を照合')}
   </button>
  </div>
  {!!open&&<Notice>{t(file?(when?'文件把以后能否改善工资工时，系在企业的经济情况上。发展了可以酌量，电报没有定涨幅。|Later changes depend on the enterprise’s economic position. Growth allows consideration. The cable sets no rate.|その後は企業の経営状態を見て検討する。発展しても上げ幅の指定はない。':'刚进城时，文中看重继续生产、维持原工资，不叫轻率提出新口号。|On entering the city, the text prioritizes keeping production and existing wages up and cautions against hasty slogans.|入城当初は生産と従来の賃金の維持を重く見て、軽々しく新たな要求を掲げないようにした。'):
   (when?'即使罪大恶极，也要先由市政府依法办理，可依乡里请求送回。乡里来人不能自行进城捉拿。|Even then the city government is to act under law. It may transfer the case on village request. The group may not make its own arrest.|重大な場合も市政府が法により扱い、村の求めで送り返すことができる。農民団体が町で自ら捕らえてよいとはしない。':'按这封电报，土地虽在乡里，人住城内，交民主市政府依法处理。|Under this cable the land is rural but the resident falls under the municipal government’s legal authority.|この電報では土地は村でも居住は町なので、民主市政府が法に従い処理する。'))}</Notice>}
 </>
}
export function Levy({b}:{b:Part<'levy'>}){
 const {t}=useInk(),[policy]=useDial(0),[order]=useDial(1),[bits,set]=useDial(2)
 const needs:Line[]=['环境安定，当地对方武装已被消灭|Area secure and opposing armed forces gone|現地の相手の武装勢力がなくなり安定','绝大多数雇贫中农要求分地|Overwhelming demand among labourers, poor and middle peasants|雇農・貧農・中農の圧倒的多数が希望','干部数量、能力足够|Enough qualified cadres|幹部の人数と力量が十分']
 return <>
  <div className="study-plate levy-book" data-case={b.kind}>
   <header>{t('新区 · 五月二十四日|New area · 24 May|新区・五月二十四日')}<span>1948</span></header>
   <Pick group={0} options={['先减租息|Rent and interest cuts first|減租減息が先','马上分地|Divide land now|すぐ分配']} label="先办的事|First move|先の仕事"/>
   <div className="dispatch-strip">{t(policy?'农户眼下分到了地。毛担心在这个时候分，军需负担会过早全落到农民身上。|Households get land now. Mao fears that dividing it this early would shift the whole burden of army supplies onto peasants prematurely.|農家に土地が渡る。時期が早いと軍需の負担まで農民に一挙にかかると毛は懸念した。':'先减租减息，酌量调剂种子口粮。文中又主张在筹款时让地主、富农多出钱。|Reduce rents and interest and adjust seed and food supplies as needed. The text also calls for a larger contribution by landlords and rich peasants.|まず減租減息を行い、必要に応じて種や食糧を融通する。財政負担は地主、富農に多く求める。')}</div>
   <Pick group={1} options={['仍在二十四日|Stay on 24 May|二十四日にとどまる','再看二十五日|Read 25 May|二十五日を読む']} label="两份文件|Documents|二つの文書"/>
   {!!order&&<><small>{t('假定日后复查这个村。逐项记下已经具备的条件。|Assume a later review. Mark conditions now met.|後にこの村を再調査したとして満たす条件を記す。')}</small>
    {needs.map((word,n)=><button className="ticket" key={n} aria-pressed={!!(bits&1<<n)} data-toggle={n} onClick={()=>set(bits^1<<n)}>{bits&1<<n?<Check/>:<Plus/>}{t(word)}</button>)}</>}
  </div>
  <Notice>{t(!order?'二十四日说一两年甚至三年以后才谈下一步。到了日子还要看当地情形。|The first text speaks of one or two years, perhaps three. Time alone cannot settle a locality’s readiness.|二十四日の文書は一、二年あるいは三年後に触れる。年数だけでは決まらない。':bits===7?'二十五日文件的三项都具备，才有依据列入当年范围。后来查得的条件不能倒填回初到这一天。|Only all three together justify inclusion in that year’s plan. Findings from a later review cannot be backdated.|三条件がそろって初めてその年の対象に入れられる。後の調査を最初の日にさかのぼらせることはできない。':'还有条件未能确认。二十五日的文件说，缺一项就不列入当年的范围。|At least one condition remains unconfirmed. The 25 May directive excludes a locality lacking even one.|未確認の条件がある。二十五日の指示では、一つ欠けてもその年の対象にしない。')}</Notice>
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
 const schedule:Line[]=['六月至八月先划范围、准备和开干部会议。|June to August is for choosing areas and preparing and holding cadre meetings.|六月から八月は対象の地域を決め、幹部会議を準備し開催する。','九月到次年三月共七个月。要调查，办分配，发土地证，调整公粮，转回生产。|Seven months from September through March for investigation, division, deeds, grain tax review and a return to production.|九月から翌三月の七か月で調査、分配、土地証交付、公糧調整を行い、生産に戻る。','一至三月也在这七个月里。文件没有把每道工序逐月钉死，最后还得备种、备肥。|January through March still count in the seven. The text gives no rigid month for each step. Seed and fertilizer must also be prepared.|一月から三月も七か月の中だ。各工程の月までは固定せず、種と肥料の準備も求める。','七个月已过。再开一轮分田会以前，翻一翻另一类地方的规定。|The seven months have passed. Before ordering another round, check the rule for places where the task was finished.|七か月が過ぎた。分配を繰り返す前に、すでに済んだ地域の扱いを見る。']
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
