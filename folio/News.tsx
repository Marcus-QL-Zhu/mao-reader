import {useEffect,useRef,useState,type ReactNode,type Ref} from 'react'
import {ArrowRight,ArrowUpRight,BookOpen,Check,ChevronLeft,ChevronRight,FilePen,MoveHorizontal,Radio,RotateCcw,ScrollText,SquarePen,Stamp,Volume2} from 'lucide-react'
import {Choice,Frame,Quote,Passage,MapLink,Step,Cite,Write} from './Frame'
import {Wipe} from './MapDesk'
import {Recalled,InkDesk,CalendarTag,ProofNote} from './Furniture'
import {useInk} from './model'
import {safe,type Words} from './catalog'
import {audio} from './sound'
import {find} from '../src/book'

const leads=[
  '八路军表示仍将宽待被俘的日本士兵。|Eighth Route Army says it will continue to treat Japanese prisoners humanely.|八路軍は日本人捕虜への寛大な待遇を続けると表明。',
  '获释士兵回去一律被杀。|All released soldiers are killed on return.|釈放された兵士は戻ると全員殺される。',
  '释放俘虏已经收了大效。|Releases have already had a major effect.|釈放はすでに大きな効果を挙げた。'
]
const verdict=[
 '“表示”二字要紧。记者听到当事人说明政策。每一名俘虏受了怎样的待遇，还得查别处的材料。|“Says” matters. A statement of policy is on record. The treatment of individual prisoners requires other evidence.|「表明」が大切だ。方針の説明は記録にある。各捕虜が受けた待遇は別の史料で調べる必要がある。',
 '原来的问话举了一个例子。把“例如”改成“一律”，便添了一件采访没有查明的事。|The reporter proposed a possible case. “All” turns it into an unverified claim about the fate of every prisoner.|記者が挙げたのは仮の例。「全員」と書けば取材で確かめていないことになる。',
 '答话中“必定会有成效”，说的是将来。前半句还说“目前收效尚未显著”。|“Will certainly be effective” was a prediction. Mao said there had been little appreciable effect so far.|「必ず効果がある」は将来の見通し。今のところ効果は顕著ではないとも述べた。'
]
export function Interview(){
 const {t,choice,setChoice,route:{cue:n},mem}=useInk()
 const leaf=safe(choice('copy',0),0,2),claim=choice('captives')
 if(!n)return <Frame title="纸上写了个“放”字|The word “release”|「釈放」の二字" kind="evidence" position="52%"
   scene={<CalendarTag time="10.25">{t('延安　/　采访簿|Yan’an　/　Reporter’s notes|延安　/　取材手帳')}</CalendarTag>}>
   <p>{t('一九三七年七月，卢沟桥事变。日本全面侵华。十月，詹姆斯·贝特兰到了延安。篇名里的“英国记者”生在新西兰，替英国报纸写稿。|In July 1937, the Marco Polo Bridge Incident marked the start of Japan’s full-scale invasion of China. In October James Bertram came to Yan’an. The “British journalist” of the title was born in New Zealand and wrote for the British press.|一九三七年七月の盧溝橋事件を機に日本の中国全面侵攻が始まった。十月、ジェームズ・ベルトラムが延安に来た。題名の「イギリス人記者」はニュージーランド生まれで、英国紙に寄稿していた。')}</p>
   <p>{t('谈到共产党领导的八路军，毛泽东说，同日本军队打仗，对放下武器的人又另有一种办法。|Discussing the Communist-led Eighth Route Army, Mao drew a distinction between fighting the Japanese army and treating soldiers taken prisoner.|共産党が率いる八路軍について、毛沢東は日本軍と戦う一方、捕虜になった兵士には別の方針を取ると語った。')}</p>
   <Quote words="瓦解敌军和宽待俘虏的办法虽然目前收效尚未显著，但在将来必定会有成效的。|Although our policy of disintegrating the enemy forces and treating prisoners leniently has so far had little noticeable effect, it is bound to prove effective in the future.|敵軍を切り崩し捕虜を寛大に扱う方法は、今のところ効果は目立たないが、将来必ず効果を挙げるだろう。"/>
   <Cite k="bertram"/>
  </Frame>
 if(n===1)return <Frame title="追问了一句|A follow-up|記者の追問" kind="evidence" position={claim?'78%':'20%'}
   scene={<ProofNote label={claim?'答话　/　§26|Reply　/　§26|答え　/　§26':'记者　/　§25|Reporter　/　§25|記者　/　§25'}
    by="编者摘意|Editorial précis|編者による要旨">{t(claim?'消息瞒不住，士兵会知道。|The men will find out.|隠そうとしても兵士に伝わる。':'倘使人放回去就被杀，消息还传得开么？|If a released man is killed, how will word get back?|帰って殺されたら、どうやって伝わるのか。')}</ProofNote>}
   at={['v2-05',claim?25:24]}>
   <Choice id="captives" labels={['贝特兰的假设|Bertram’s premise|記者の仮定','毛泽东的回答|Mao’s reply|毛沢東の答え']}/>
   {claim?<Quote at={['v2-05',25]} words="他们越杀得多，就越引起日军士兵同情于华军。这种事瞒不了士兵群众的眼睛。|The more they kill, the more sympathy the Japanese soldiers will have for the Chinese army. Things like this cannot be kept from the mass of the soldiers.|殺せば殺すほど日本軍の兵士は中国軍に同情するようになる。こうしたことは兵士たちの目から隠せるものではない。"/>:
   <Quote words="例如释放回去后日方就把他们杀了，日军全部并不知道你们政策的意义。|Suppose, for instance, that the Japanese kill them after their release, and the Japanese army as a whole never learns the point of your policy.|たとえば、釈放されて帰ると日本側が殺してしまい、日本軍全体にはあなた方の政策の意味が伝わらないという場合です。"/>}
   <p>{t('一个在问，倘若消息传不出去怎么办。一个断定，消息瞒不住。记者手里这页纸，记得下问答，记不下那个获释者后来过的日子。|One man doubts the news will travel. The other is sure it cannot be hidden. Neither statement tells us what happened to a particular prisoner after release.|一人は話が伝わらない場合を問い、もう一人は隠せないと言い切る。この一頁で分かるのは問答までで、個々の釈放者のその後までは分からない。')}</p>
   <Step to={2}>{t('拟一条短讯|Draft a dispatch|短報を書く')}</Step>
  </Frame>
 return <Frame title="发往报馆|For the news desk|新聞社へ" kind="desk"
   scene={<ProofNote label="试拟　/　延安电|Draft　/　Yan’an|試案　/　延安発" by="1937.10.25">{mem.drafts.interview?.trim()||t(leads[leaf])}</ProofNote>}>
   <p>{t('三条导语，都是编者试拟。选一条，把印得出来的留下，把还得查的圈出。|Choose a possible lead. Keep what you can support and flag what still needs checking. All three drafts are invented.|編者が試作した三本の書き出し。一本を選び、確かめたことを残し、裏付けの要る箇所に印を付ける。')}</p>
   <Choice id="copy" vertical labels={leads}/>
   <p className="answer">{t(verdict[leaf])}</p>
   <Write id="interview" label="我发的短讯|My dispatch|私の短報" placeholder={leads[leaf]}/>
   <Passage id="v2-05" n={[25,24,20][leaf]}>{t('再对一遍笔记|Check the passage|問答を確認する')}</Passage>
  </Frame>
}
const cables=[
 ['04.11','上海发来|From Shanghai|上海発','外国观察员报告，中国军队在台儿庄一带反攻得手。驻沪日军当局仍否认。|Foreign observers report a successful Chinese counterattack near Tai’erzhuang. Japanese authorities in Shanghai deny it.|外国人観察者によれば台児荘付近で中国軍の反撃が成功。上海の日本軍当局は否定。'],
 ['05.21','东京发来|From Tokyo|東京発','五月十九日，日军占领徐州。中国军队主力已撤出。|Japan took Xuzhou on 19 May. The main Chinese forces had withdrawn.|五月十九日、日本軍が徐州を占領。中国軍の主力は撤退した。']
]
const heads=[
 '台儿庄反攻得手|Counterattack succeeds at Tai’erzhuang|台児荘で反撃成功',
 '徐州一战可定全局|Xuzhou to decide the war|徐州一戦で大勢決す',
 '两说并存，续候来电|Reports differ, more to follow|両説あり、続報を待つ'
]
function Relay({tap}:{tap:Ref<HTMLButtonElement>}){
 const {t,choice,setChoice,mem,drawer}=useInk()
 const [how,send]=useState(choice('cable')===1?1:0)
 const req=useRef(0)
 const moving=how>0&&how<1
 const p=cables[0]
 function halt(){cancelAnimationFrame(req.current)}
 function deliver(to:number){
  halt()
  if(!to){send(0);setChoice('cable',0);return}
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){send(1);setChoice('cable',1);return}
  const start=performance.now()
  const tick=(time:number)=>{
   const value=safe((time-start)/2220)
   send(value)
   if(value<1)req.current=requestAnimationFrame(tick)
   else setChoice('cable',1)
  }
  req.current=requestAnimationFrame(tick)
 }
 useEffect(()=>halt,[])
 useEffect(()=>{if(drawer&&moving){halt();send(1);setChoice('cable',1)}},[drawer])
 const full=t(p[2])
 return <div className="telegraph">
   <button ref={tap} className="wire" data-received={how===1} onClick={()=>deliver(how===1?0:1)}>
    <span><Radio/>1938.{p[0]}<b>{t(p[1])}</b></span>
    <strong aria-live="off">{how>=1?full:how<=0?<span className="receive">{t('收取四月电报|Receive April’s cable|四月の電報を受け取る')} <ArrowRight/></span>:full.slice(0,Math.ceil(full.length*how))}<i aria-hidden="true"/></strong>
    <small>{t('电报摘意　·　编者排印|Cable précis · Editorial setting|電報の要旨・編者の組版')} {how>=1&&<><RotateCcw/>{t('重收|Replay|再受信')}</>}</small>
   </button>
   {how===1&&<div className="wire-headline"><small>{t('拟题|Headline draft|仮の見出し')}</small><b>{mem.drafts.april?.trim()||t(heads[choice('headline',-1)]||'尚未拟题|No headline yet|まだ見出しはない')}</b></div>}
 </div>
}
const stages=['战略防御|Strategic defence|戦略的防御','准备反攻|Prepare to counterattack|反攻の準備','战略反攻|Counter-offensive|戦略的反攻']
export function War(){
 const {t,choice,setChoice,route:{cue:n},mem}=useInk()
 const tap=useRef<HTMLButtonElement>(null)
 const k=safe(choice('headline',-1),-1,2),phase=safe(choice('period'),0,2)
 const split=safe(choice('warcut',72),0,100)
 if(!n)return <Frame title="夜班来电|The night desk|夜勤の電報" scene={<Relay tap={tap}/>} kind="desk" position="64%">
   <p>{t('报馆的夜班，头一桩事是定明早的标题。先接四月十一日从上海发来的电报。地名有两个，上海是发报处，台儿庄才是战场。|On the night desk you must set tomorrow’s headline. Receive the cable of 11 April. It comes from Shanghai. The fighting is at Tai’erzhuang.|新聞社の夜勤で翌朝の見出しを決める。四月十一日の電報を受け取る。発信地は上海、戦場は台児荘だ。')}</p>
   {choice('cable')===1?<><p className="answer" aria-live="polite">{t(cables[0][2])}</p>
   <Choice id="headline" initial={-1} labels={heads} vertical/>
   <Write id="april" label="另拟标题，以手写为准|Or write your own headline|自分の見出しを優先" rows={2} placeholder={heads[k]}/></>:
    <button className="action" onClick={()=>tap.current?.click()}><Radio/>{t('收取四月电报|Receive April’s cable|四月の電報を受け取る')}</button>}
   <p className="aside">{t('这里借用后来公开的美国外交电报。报馆值班和标题均为设例。|The US diplomatic dispatch became public later. The newsroom and headlines are imagined.|後年公開された米国外交電報を使う。新聞社と見出しは仮定。')}</p>
   <Cite k="april"/>
  </Frame>
 if(n===1)return <Frame title="五月丢了徐州|Xuzhou falls in May|五月、徐州陥落" art="" kind="evidence" scene={
    <div className="valley-map war-map">
     <div className="two-dates"><Wipe a="apr38" b="may38" value={split} set={v=>setChoice('warcut',v)}/></div>
     <div className="date-buttons">{[100,72,0].map((n,i)=><button key={i} onClick={()=>setChoice('warcut',n)} aria-pressed={n===split}>{t(['04.11','拖动比较|Drag to compare|左右に比較','05.21'][i])}</button>)}</div>
    </div>}>
   <p>{t('五月二十一日，东京又发出一份电报。两天前日军占了徐州，中国军队的主力已经撤出。徐州这一站，南北的津浦路同东西的陇海路，在此打了个十字。|The next cable is from Tokyo, 21 May. Japanese troops had taken Xuzhou two days earlier. The main Chinese forces had withdrawn. At Xuzhou the north–south Tianjin–Pukou line crosses the east–west Longhai railway.|次は五月二十一日の東京発の電報。二日前、日本軍が徐州を占領した。中国軍の主力はすでに撤退していた。徐州では南北の津浦線と東西の隴海線が十字に交わる。')}</p>
   <p className="answer">{t('据美国驻日大使电报，日本政府正借报纸和广播劝告本国公众，不可由占领徐州便认定中国的军事抵抗要垮下来。|According to the US ambassador in Tokyo, the Japanese government was using newspapers and radio to discourage the public from assuming that taking Xuzhou would bring down Chinese resistance.|東京の米大使の電報によると、日本政府は新聞やラジオを通じて、徐州占領で中国の軍事抵抗がすぐ崩れると考えないよう国民に促していた。')}</p>
   <Recalled name="april" empty={heads[k]||'四月未拟题，回报馆补写|No April headline. Go back to the news desk.|四月は見出しなし。編集部へ戻る'} to={14} label="四月的标题|April headline|四月の見出し"/>
   <p>{t(!mem.drafts.april&&k===1?'四月把全局押在一仗上。如今换了胜败，照样押一次，还是只凭一仗。|In April you staked the war on a battle. Reversing the verdict in May would still rest the whole war on one battle.|四月に一戦で全局を決めた。五月に勝敗を入れ替えても、一戦で判断する点は変わらない。':'四月反攻得手，五月车站易手。都在徐州附近，消息隔了四十天。|A successful counterattack in April. A lost junction in May. The dispatches are forty days apart.|四月の反撃成功、五月の駅の陥落。二通の電報には四十日の隔たりがある。')}</p>
   <Write id="may" label="五月的判断，改了哪几个字|What I would print in May|五月に書き換えるところ" rows={2}/>
   <Cite k="may"/><Cite k="xuzhou"/>
  </Frame>
 return <Frame title="两张报纸以外|Beyond the headlines|二枚の新聞の先へ" kind="evidence" position="54%"
  scene={<div className="forecast">
   <small>{t('一九三八年五月至六月的预计|A projection made in May–June 1938|一九三八年五、六月の見通し')}</small>
   {stages.map((x,i)=><button key={i} aria-pressed={phase===i} onClick={()=>setChoice('period',i)}><b>0{i+1}</b><span>{t(x)}</span></button>)}
  </div>}>
   <p>{t('五月二十六日到六月三日，毛泽东在延安讲《论持久战》。说中国一定会亡，说中国很快就能胜，他反对这两种估计。|Between 26 May and 3 June, Mao gave the lectures On Protracted War in Yan’an. He argued against both inevitable defeat and quick victory for China.|五月二十六日から六月三日、毛沢東は延安で『持久戦論』を講演した。中国必亡論にも速勝論にも反対した。')}</p>
   <Choice id="period" labels={stages}/>
   <p className="answer">{t(['第一段，日本进攻，中国防御。失去一些城市，不能据此断定再也组织不起抵抗。|In the first stage, Japan attacks and China defends. Lost cities do not establish that further resistance is impossible.|第一段階は日本の攻勢と中国の防御。都市を失っても抵抗を組織できないとは限らない。','第二段，日本转而保守所占地方，中国准备反攻。守住地方也得花兵力。|In the second, Japan holds its gains and China prepares to counterattack. Occupation itself absorbs troops.|第二段階は日本が占領地を守り、中国が反攻を準備する。占領地を守るにも兵力がかかる。','第三段，作者预计中国反攻，日本退却。这是当时写下的估计，纸上没有填开战、收兵的日子。|In the third Mao expected China to counterattack and Japan to retreat. In 1938 he supplied no starting and ending dates for those stages.|第三段階に中国が反攻し日本が退却すると予想した。時期は書き込んでいない。'][phase])}</p>
   <Quote words="三个阶段的具体情况不能预断|The precise course of the three stages cannot be foretold.|三段階の具体的な状況は予断できない。"/>
   {mem.drafts.may&&<Recalled name="may" label="自己的五月判断|My May judgement|五月の判断" to={14} step={1} empty=""/>}
  </Frame>
}

const slips=[
 '没有人批评党的领导人，也听不到政治闲谈。|There is no criticism of Party leaders and no political talk.|党の指導者への批判も、政治についての雑談もない。',
 '与此同时，也感受不到约束或压制。|At the same time there is no feeling of restraint or suppression.|その一方で、束縛も抑圧も感じられない。'
]
const guesses=['同一人|One writer|同じ人','两个人|Two writers|二人','看不定|Hard to tell|分からない']
function ObserverSlips({joined}:{joined:boolean}){
 const {t,lang,setChoice,choice}=useInk()
 const k=choice('slip')
 return <InkDesk heading={joined?'J. S. SERVICE　 /　28 JUL 1944':'延安　/　两行摘录|Yan’an　/　Two extracts|延安　/　二つの抜粋'} footer={t(lang==='en'?'Source language · English':lang==='zh'?'原文为英文，中文为编者试译。':'原文は英文。日本語は編者による試訳。')}>
  <div className={'blind-slip'+(joined?' bound':'')}>
   {slips.map((s,i)=><button key={i} aria-pressed={k===i} onClick={()=>setChoice('slip',i)}>
    <small>{joined?(i===0?'§ A':'§ B'):(i===0?'A':'B')}</small>
    <span>{t(s)}</span>
    {lang!=='en'&&k===i&&<em lang="en">{s.split('|')[1]}</em>}
   </button>)}
  </div>
 </InkDesk>
}
export function Observer(){
 const {t,choice,setChoice,route:{cue:n},mem}=useInk()
 const guess=safe(choice('guess',-1),-1,2),slip=safe(choice('slip'),0,1)
 const type=safe(choice('observed',0),0,2)
 if(!n)return <Frame title="把署名折过去|Fold the name under|署名を伏せる" kind="evidence" art="" scene={<ObserverSlips joined={false}/>}>
   <p>{t('一九四四年，延安。先把日期和姓名折到纸背。头一行说没有人批评，第二行说不感到压制。把两行都当作来人的实话，合起来读一读。|Yan’an, 1944. Fold the date and signature out of sight. One line reports no criticism. The other reports no sense of repression. Try taking both observations seriously.|一九四四年、延安。日付と署名を折り返して隠す。一行は批判がないと書き、もう一行は抑圧を感じないと書く。どちらも訪問者の本心として読んでみる。')}</p>
   <Choice id="guess" labels={guesses} initial={-1}/>
   <p className="answer">{t(slip?'第二行写的是自己觉得怎样。换一位听的人、换个地方，感受还须另问。|The second line describes how it felt to be there. Another listener in another place might answer differently.|二行目はその人の感覚。人や場所が変われば改めて確かめる必要がある。':'头一行写的是来人没有听见什么。还得知道他待了几天，见了些什么人。|The first line reports what the observer did not hear. How long did the visitor stay, and whom did he meet?|一行目は訪問者が耳にしなかったこと。その滞在日数と会った人を知る必要がある。')}</p>
   <Step to={1}>{t('把纸展开|Unfold the report|紙を広げる')}</Step>
  </Frame>
 if(n===1)return <Frame title="到了第六天|On the sixth day|到着六日目" kind="evidence" art="" scene={<ObserverSlips joined/>}>
   {guess>=0&&<p className="aside">{t('刚才的判断|Your first impression|先ほどの判断')}　·　{t(guesses[guess])}</p>}
   <p>{t('七月二十八日，美国外交官谢伟思在同一份报告里连写了这两句。他刚到延安六天。他特别说起外国人的感受，翻译随叫随到，自己到处走动也方便。|US diplomat John S. Service wrote the sentences one after the other on 28 July. He had been in Yan’an six days. He singled out how visiting foreigners felt, describing access to interpreters and freedom to walk around.|七月二十八日、米外交官ジョン・サーヴィスは同じ報告に二文を続けて書いた。延安滞在は六日。特に外国人の感じ方に触れ、通訳も頼め、自由に歩けたと記した。')}</p>
   <p>{t('九月四日他再写报告，讲的是高级干部如何议论具体办法，怎样检查做错的事情。他把这些议论同总目标的讨论分开。|On 4 September he wrote about senior cadres debating specific measures and examining failures, distinguishing that from debate over general objectives.|九月四日には、高級幹部が具体策を討論し失敗を検討する様子を記し、全体目標の議論とは区別した。')}</p>
   <Cite k="service"/><Cite k="serviceLater"/>
   <p className="aside">{t('九月五日，战士张思德在安塞烧炭遇难。下引编者注说明其人。三天后毛泽东在追悼会上讲到批评。|On 5 September Zhang Side, a soldier, died making charcoal at Ansai. The note below identifies him. Three days later Mao spoke about criticism at his memorial.|九月五日、兵士の張思徳が安塞で炭焼き中に亡くなった。下の編注にその経歴がある。三日後の追悼会で毛沢東は批判に触れた。')}</p>
  </Frame>
 return <Frame title="说批评的三处文字|Three accounts of criticism|批判をめぐる三つの記述" kind="evidence" art="" scene={
  <InkDesk heading="延安　/　见闻与主张|Yan’an　/　Observations and aims|延安　/　見聞と主張">
   <div className="files witnesses">{[
    ['07.28','谢伟思 · 初到延安|John Service · First report|サーヴィス・最初の報告','听不到对党的领导人的批评，自己又不觉得受压制。|No criticism of Party leaders heard. No sense of constraint himself.|党の指導者への批判は耳に入らず、本人は抑圧を感じない。'],
    ['09.04','谢伟思 · 再报|John Service · Later report|サーヴィス・続報','高级干部讨论具体的办法，检查工作中的错误。|Senior cadres discuss measures and review errors.|高級幹部は具体策を論じ、仕事の誤りを振り返る。'],
    ['09.08','毛泽东 · 追悼会|Mao Zedong · Memorial|毛沢東・追悼会','谁提的意见都可以听，对的就要改。|Criticism should be heard from anyone. Correct what is wrong.|誰の批判にも耳を傾け、正しければ改めるべきだ。']
   ].map(([date,by,abstract],i)=><button key={i} onClick={()=>setChoice('observed',i)} aria-pressed={type===i}>
    <small>{date}　/　{t(by)}</small><b>{t(abstract)}</b></button>)}</div>
  </InkDesk>}>
   <p className="aside">{t('三条均为编者摘意。七月和九月初两份报告写给美国政府。九月八日一篇，讲给张思德的战友听。|The three summaries are editorial. Service wrote twice to Washington. Mao spoke to Zhang Side’s comrades on 8 September.|三つとも編者の要約。二通の報告は米政府宛て。九月八日の話は張思徳の戦友に向けたもの。')}</p>
   <Choice id="observed" labels={['07.28','09.04','09.08']}/>
   <p>{t(['外来人觉得行动自由，能说明这几天他自己的处境。住了许多年的本地人有没有同样的处境，他并没有替他们逐个问过。|A visitor describes his freedom to move. His report cannot speak for everyone who had lived there for years.|来訪者が自由に歩けたのは彼自身の経験。長く暮らす人が皆どうだったかまでは分からない。','讨论怎样办事，同公开批评一个领导人，是两回事。谢伟思把具体政策、人和总目标分别记了。|Arguing over a measure and publicly criticising a leader are distinct. Service separated policy, personalities and general goals.|方法を論じることと指導者個人を公然と批判することは別である。サーヴィスは具体策と人物、全体目標を区別した。','毛泽东在追悼会上说到一件采纳批评的事。党外人士李鼎铭提出精兵简政，主张缩小军队和行政机关，得到采用。|Mao offered an example at the memorial. Li Dingming, outside the Party, proposed streamlining the armed forces and administration. His suggestion was accepted.|追悼会で毛沢東は、党外の李鼎銘が軍と行政の簡素化を提案し、採用された例を挙げた。'][type])}</p>
   {type===2?<Quote words="不管是什么人，谁向我们指出都行。只要你说得对，我们就改正。|Anyone at all may point out our shortcomings. If what you say is right, we will correct our mistakes.|どんな人でもわれわれの欠点を指摘してよい。あなたの言うことが正しければ、われわれは改める。"/>:<Cite k={type?'serviceLater':'service'}/>}
   <Write id="witness" label="来人的见闻和讲话中的主张，各能说明几分|What the visitor saw and what the speech calls for|訪問者の見聞と演説の主張から分かること" rows={3}/>
  </Frame>
}
