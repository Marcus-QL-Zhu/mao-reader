import {L,type Ref} from './edition'
import {type Text} from './book'
export type Option={label:Text;response:Text}
export type Act={img:string;title:Text;body:Text;at:number;aid?:string;ask?:Text;options?:Option[];ref?:Ref;kind?:'ledger'|'map'|'time'|'play'|'pact'|'gate'|'clipping';hint?:Text}
const o=(a:string,b:string):Option=>({label:L(a),response:L(b)})
export const chapters:Record<string,Act[]>={
 hunan:[
  {img:'hunan',title:L('先听谁说？|Whom do you ask first?|まず、誰の話を聞くか'),kind:'gate',at:1,
   body:L('农会是农民自己组织起来议事、办事的团体。长沙城里有人说农会把乡下搅乱了，毛泽东在五县听到另一种说法。选一处开始走访，随时可以换地方。|Peasants formed associations to act together. In Changsha some called them a source of disorder. Mao heard a different account in five counties. Start anywhere and return to try another visit.|農民協会は農民が集まって相談し、行動する組織だ。長沙で混乱のもとと言われた協会について、毛は五県で別の話を聞いた。どこからでも訪ね、後で別の場所に戻れる。')},
  {img:'granary',title:L('米缸能撑到收获吗？|Will the rice last?|収穫まで米はもつか'),kind:'ledger',at:83,
   body:L('假设这户人家收了 100 份粮，全家一年要吃 60 份。先扣掉地租和旧债，再看看，米价涨一倍，谁会发愁？|Suppose a household harvests 100 measures of grain and needs 60 to eat for the year. Deduct the rent and old debts. Who has reason to worry when prices double?|ある家の収穫を100、年間の食糧を60と仮定する。小作料と借金を差し引いてみよう。米価が倍になれば、困るのは誰だろう。')},
  {img:'hall',title:L('祠堂里，多了一桌人|A seat in the ancestral hall|祠堂の宴に加わる'),at:56,
   body:L('衡山白果。按报告的记述，一群女子结队走进祠堂，坐下吃酒。你面前的桌上只有碗筷。要弄懂她们跨过了什么门槛，还得查一查旧规。|Baiguo, Hengshan. The report describes a group of women entering the clan hall and sitting down to feast. The bowls and chopsticks tell you little about the threshold they crossed. Look behind the occasion.|衡山県白果。報告によれば、女性たちが連れ立って祠堂に入り、座って宴に加わった。目の前の食器だけでは、彼女たちが何を乗り越えたのかは見えない。'),
   ask:L('翻看一条旧规|Examine a custom|古い慣習を調べる'),
   options:[
    o('谁能入席|Who could sit here?|誰が席に着けたか','报告说，按这里的老例，妇女和穷人不得入祠吃酒。能坐下来，意味着旧规第一次或再次失效。不能由此推断各地都已改变。|Mao describes an old rule excluding women and the poor. Sitting down made the rule unenforceable on that occasion. This episode alone cannot tell us how far the change spread.|報告は、女性と貧しい人を宴から締め出すしきたりを記す。この時はその規則を押し通せなかった。他の土地でも変わったかは別の問いだ。'),
    o('谁管公款|Who held the purse?|誰が公金を管理したか','族长和经管人掌握祠款。报告还写到，有的地方办夜校要动用祠堂公款。入席与钱怎么花，背后都有决定权的问题。|Clan elders and stewards controlled the hall’s funds. Elsewhere in the report, some night schools draw on that money. Both the seating and the budget raise the question of who may decide.|族長や管理人が祠堂の資金を扱った。夜学にその資金を使った地区もあったという。席順と予算のどちらにも、誰が決めるかという問題がある。'),
    o('谁能惩罚人|Who could impose penalties?|誰に処罰の権限があったか','报告把祠堂写成能施加严酷惩罚的地方。读下去，留意作者怎样从具体事例转向“族权”这个概念。|The account describes severe punishments once imposed in clan halls. Notice how Mao moves from particular cases to the wider concept of clan authority.|祠堂では厳しい処罰も行われたと記される。個々の例から「族権」という概念へ、議論がどう進むかに注目したい。')
   ]},
  {img:'register',title:L('一张会籍，三种盘算|Three views of one register|同じ名簿、異なる思惑'),at:19,
   body:L('入会册搁在桌上。几个月前，有人劝农会的人别办下去。如今有人托人作保，想把名字写上去。以下是报告所作的群体概括。|A register lies on the table. Months ago some villagers urged the organisers to give up. Now some are looking for sponsors to help them join. These are group portraits drawn by Mao.|机には会員名簿。数か月前には結成をやめるよう勧めた人もいた。今では保証人を頼む人までいる。以下は報告が描いた集団像である。'),
   ask:L('换一个位置看这本册子|Look from a different position|立場を変えてみる'),
   options:[
     o('富农|Better-off farmer|富農','作者写有些富农观望军情，还怕被抽丁。有的家庭只让老人挂名。名字出现了，态度未必跟着变。|Mao says some better-off farmers watched military news and feared conscription. A family might register only an elderly member. A name alone tells us little about commitment.|戦況を見守り、徴兵を恐れ、高齢の家族の名前だけを登録する富農もいたと書く。名前があっても熱意まではわからない。'),
     o('中农|Middle peasant|中農','报告里的中农暂时有米吃，不急于冒险。农会力量扩大后，观望的人开始入会。|In Mao’s account this family has rice for now and sees little reason to take risks. Some who waited join as the association gains strength.|ひとまず食べる米があれば、危険を冒す理由は少ない。協会が力を増すと、様子を見ていた人も加入するという。'),
     o('贫农|Poor peasant|貧農','租地、欠债、青黄不接，等待本身也有代价。作者把贫农称为运动的主力。读第 22 段，看看他的论据。|Rent, debt and a lean season make waiting costly too. Mao calls poor peasants the driving force. Read paragraph 22 for his evidence.|小作料、借金、端境期。待つことにも代償がある。毛沢東が貧農を運動の主力とした根拠を第22段落で確かめよう。')
   ]},
  {img:'hunan',title:L('回到长沙，再听那声“糟”|Back in Changsha|長沙に戻って'),at:14,
   body:L('报告也记下了罚款、戴高帽游乡和闯入私人住宅。作者承认有这些举动，并为运动的激烈程度辩护。读到“过分”时，试着把事件本身、作者的评价和你的判断分开。|The report also describes fines, public humiliation and entry into private homes. Mao acknowledges these acts and defends the intensity of the movement. As you read about “excesses”, distinguish the reported events from his defence and your judgment.|罰金、さらし者にする行為、私宅への立ち入りも記される。毛沢東はそれらを認め、運動の激しさを擁護した。「行きすぎ」を読むとき、出来事、著者の評価、自分の判断を分けてみよう。'),
   ask:L('你最想再听谁的证言？|Whose account is still missing?|さらに誰の証言を聞きたいか'),
   options:[o('入会的妇女|Women who joined|加入した女性','她们在日常决策中能否继续发言？|Did their say in everyday decisions last?|日々の決定にも発言し続けられただろうか。'),o('受到惩罚的人|People punished|処罰を受けた人','谁定下惩罚，受罚者有没有申辩的机会？|Who set the penalty? Could anyone appeal?|罰を決めたのは誰で、弁明の機会はあったか。'),o('没有入会的人|People who stayed out|加入しなかった人','未入会者中，有多少出于反对，又有多少只是无法加入？|Who objected, and who was simply unable to join?|反対した人と、入れなかった人はどれくらいいたか。')]}
 ],
 practice:[
  {img:'school',title:L('先写下第一印象|A first impression|第一印象を記す'),at:90,aid:'v1-02',
   body:L('1937 年的《实践论》追问认识从哪里来。先回到十年前湖南报告里的一幕。村民对新办的小学颇有怨言，在外求学的青年回乡时也发现了这一点。|In 1937, On Practice asks how we come to know. Start ten years earlier, with an episode from the Hunan report. Villagers object to a new kind of primary school. A student returning home notices their hostility.|1937年の『実践論』は、認識がどこから来るかを問う。十年前の湖南の報告に戻ろう。村人は新式の小学校に不満を抱き、帰郷した学生もそれに気づいた。'),
   ask:L('你暂时怎样解释？|What is your working hypothesis?|どう仮説を立てるか'),
   options:[o('村里人不重视教育|Education is not valued|教育を重視していない','若真如此，他们对其他形式的学校也应当冷淡。|If so, other kinds of school should meet the same response.|それなら、ほかの形の教育にも消極的なはずだ。'),o('学校教的东西用不上|The lessons have little use|授業が生活に役立たない','要检验这个猜想，得看看课本，还得去问学生。|To test this, look at the books and ask the students.|教科書を見て、生徒に尋ねてみたい。'),o('读书占去了劳作时间|Work leaves no time for school|働く時間がなくなる','能否找一所时间安排不同的学校来比较？|Could you compare a school with a different timetable?|時間帯の違う学校と比較できるだろうか。')]},
  {img:'school',title:L('同一群人，另一所学校|Same people, another school|同じ村人、別の学校'),at:90,aid:'v1-02',
   body:L('再翻一页。有人愿意送孩子进私塾，农民还在筹款办夜学。毛泽东说，自己做学生时也曾怪农民，后来改变了看法。|Turn the page. Some prefer traditional schools. Farmers raise funds for night classes. Mao says that as a student he too blamed the villagers, then changed his mind.|先を読むと、私塾を選ぶ人もいれば、農民が資金を集め夜学を開いてもいた。学生の頃に農民を責めた自分の見方が変わった、と毛沢東は書く。'),
   ask:L('再找一条线索|Follow a clue|手がかりをたどる'),
   options:[o('查课本|Open the textbook|教科書を見る','按作者的解释，课本讲的是城里的事，跟农村生活相去甚远。要判断这条解释，最好找当地教材来核实。|Mao says the books taught urban subjects remote from rural needs. Local textbooks would help test his account.|都市の話ばかりで農村に合わなかったという。確かめるには現地の教科書を探したい。'),o('问教师|Ask about teachers|教師の話を聞く','报告批评教师对农民的态度。教师自己的声音，在这段里听不到。|The report criticises teachers’ treatment of farmers. The teachers themselves do not speak here.|報告は教師の農民への態度を批判する。ここで教師自身の声は聞こえない。'),o('查经费|Follow the money|資金を調べる','教育局和农民曾争取使用同一笔公款。谁来办学，也是争论的一部分。|Farmers and the education bureau sought the same public funds. Control of the school was at stake.|教育局と農民が同じ公金を求めた。学校を運営するのは誰かも争点だった。')]},
  {img:'practice',title:L('把解释带回去试一试|Put your explanation to work|仮説を現場に戻す'),at:18,
   body:L('想象你能试办一周的课，只能改变一个条件。下面是一个认识实验。你的选择不会改变史实。|Imagine running a trial class for a week. You can change one thing. This is a thought experiment. Your choice does not change the historical record.|一週間だけ試験授業ができると仮定する。変えられる条件は一つ。これは思考実験であり、選択で史実は変わらない。'),
   ask:L('改变什么？|What would you change?|何を変えるか'),
   options:[o('课程改为核算田租|Teach rent calculations|小作料の計算を教える','观察谁愿意再来。若人数变多，内容的相关性就值得继续查证。|See who comes back. Higher attendance would give you a reason to examine relevance further.|再び来る人を調べる。増えれば、内容と生活の関係をさらに検証したい。'),o('把同一堂课改到晚上|Move the lesson to evening|同じ授業を夜に行う','如果出席情况改变了，劳作时间或许比你原先预想的更重要。|A change in attendance might tell you that work schedules matter more than you expected.|出席状況が変われば、労働時間は思った以上に重要かもしれない。'),o('让村民轮流当教员|Let villagers teach in turn|村人が交代で教える','关系和教学方式可能同时变化。设计实验时，这是个需要留意的干扰因素。|Both personal relations and teaching methods may change. Can you separate those effects?|人間関係も教え方も変わりうる。二つの効果を区別できるだろうか。')]}
 ],
 bertram:[
  {img:'tokyo',title:L('东京，1905 年|Tokyo, 1905|1905年、東京'),ref:'tokyo',at:101,aid:'v2-23',
   body:L('先去东京的留学生圈子。孙中山、黄兴等人在这里组织中国同盟会，日本民间人士宫崎滔天参与支持。留学、出版和个人交往，让革命主张得以越过海峡。|Begin among Chinese students in Tokyo. Sun Yat-sen, Huang Xing and others formed the Tongmenghui here with support from Japanese activists including Miyazaki Tōten. Students, publications and personal ties carried revolutionary arguments across the sea.|東京の中国人留学生の集まりから始めよう。孫文や黄興らはここで中国同盟会を結成し、宮崎滔天ら日本の民間人が支援した。留学、出版、個人の交流を通して革命思想が海を渡った。'),
   ask:L('当时的日本有哪些不同角色？|Who in Japan did what?|日本では誰がどう動いたか'),
   options:[o('民间支持者|Private supporters|民間の支援者','宫崎滔天支持中国革命者，参与了结社。一个人的立场不能代替国家政策。|Miyazaki supported revolutionaries and helped organise. His commitments tell us little about government policy on their own.|宮崎は中国の革命家を助け、結社に関わった。その立場だけで政府の政策は語れない。'),o('政府与留学生|Officials and students|政府と留学生','同年日本政府出台针对清国留学生的管理规定，引发罢课、归国等抗议。可从跨海专题查阅东京大学展览材料。|In the same year, new Japanese rules for students from Qing China prompted boycotts and withdrawals. The feature links to the University of Tokyo exhibition.|同年、日本政府の清国留学生取締規程に抗議して、授業拒否や帰国が起きた。特集で東京大学の展示資料を参照できる。')]},
  {img:'war',title:L('战争进入日常|War enters daily life|戦争が日常に入り込む'),at:5,ref:'bridge',
   body:L('1931 年，日军侵占中国东北。1937 年 7 月卢沟桥事变后，日本全面侵华战争爆发。10 月的延安，一位记者问毛泽东，战争至今造成了什么结果。|Japan’s military seized Manchuria after the 1931 Mukden Incident. Fighting at the Marco Polo Bridge in July 1937 escalated into Japan’s full-scale invasion of China. In October at Yan’an, a journalist asks Mao what the war has brought so far.|1931年の満州事変以後、日本軍は中国東北部を占領した。1937年7月の盧溝橋事件を機に、日本の中国侵略は全面戦争へと拡大した。10月、延安で記者が毛沢東に戦争の結果を問う。'),
   ask:L('你要把哪一层信息写进报道？|Which part of the answer do you follow up?|どの点を取材するか'),
   options:[o('平民遭遇|Civilian experience|市民の経験','答话提到攻城、劫掠、纵火和杀戮。要追查具体情况，还要寻找当地居民的证言。|The answer mentions attacks, looting, arson and killing. Establishing local details would require testimony from residents.|攻撃、略奪、放火、殺害に言及している。個々の状況を知るには住民の証言も必要だ。'),o('政治动员|Political mobilisation|政治動員','作者由战争灾难谈到团结抗战。留意他在何处由描述损失转向争取政策支持。|Mao moves from devastation to a case for unity in resistance. Where does description turn into an appeal for policy?|被害の記述から抗戦の団結を訴える。どこで事実の記述が政策への支持の呼びかけに変わるか。')]},
  {img:'bertram',title:L('贝特兰的追问|Bertram presses the point|ベルトラムの問い'),at:24,ref:'bertram',kind:'clipping',
   body:L('篇名中的“英国记者”詹姆斯·贝特兰出生在新西兰奥克兰。谈到释放日军俘虏时，他提出一个难题。假如获释者回去后被杀，其他日军士兵无从知情，政策还能起作用吗？|James Bertram, the “British journalist” of the title, was born in Auckland, New Zealand. He asks a hard question. If the Japanese military killed returning prisoners and their comrades never heard about their release, would the policy still work?|題名の「イギリス人記者」ジェームズ・ベルトラムはニュージーランドのオークランド生まれだ。釈放された捕虜が戻って殺され、仲間に伝わらなかったら、寛大な待遇に効果はあるのかと問いかけた。'),
   ask:L('先去核对哪一件事？|What would you verify first?|何から確かめるか'),
   options:[o('政策如何表述|The declared policy|政策の表明','毛泽东表示仍会优待、释放俘虏。他把日本士兵与日本帝国主义区别开来。表态可查，执行情况另需证据。|Mao says the policy of humane treatment and release will continue. He distinguishes Japanese soldiers from Japanese imperialism. The interview establishes his position, while implementation needs separate evidence.|毛沢東は寛大な待遇と釈放を続けると答え、日本兵と日本帝国主義を区別する。方針の表明と実際の運用は別々に確かめたい。'),o('消息怎样传播|How news travels|情報の伝わり方','毛泽东相信军队难以封锁消息。这个判断可以用日方士兵日记、书信与当时的军令去检验。|Mao believes that news cannot be suppressed. Diaries, letters and military orders could help test his prediction.|軍内で情報を隠し通せないと毛沢東は考えた。日本兵の日記や手紙、当時の軍命令を調べれば検証に近づく。')]}
 ],
 war:[
  {img:'dispatch',title:L('报馆里有两种声音|Two reports reach the desk|編集部に届く二つの報告'),at:4,ref:'april',
   body:L('假设你在报馆值夜班，手上有一份后来公开的美国外交电报。你要排出明早的头条。先看同一封电报里的两种说法。|Imagine you are on the night desk, given a US diplomatic cable released much later. Two accounts sit in the same message. What goes on tomorrow’s front page?|後に公表された米国の外交電報が、夜勤の編集者であるあなたに届いたと仮定しよう。一通に二つの見方がある。朝刊の見出しを決める。'),
   ask:L('你用哪条标题？以下均为拟写。|Choose a headline. Both are reconstructions.|どちらの見出しを選ぶか。ともに創作。'),
   options:[o('局部反攻得手，胜负仍待观察|Local gains, outcome open|局地反撃に成功、先行きは未定','这条标题留下了战场之外的问题。日本能否增援？中国能否继续承受损失？|Your headline leaves open whether Japan can reinforce and whether China can sustain losses.|日本の増援や、中国が損失に耐えられるかという問題を残した。'),o('前线大捷，战争即将结束|Victory at the front, end in sight|前線で大勝、終戦近し','从一次胜利推到全面胜利，你还需要证明什么？下一封电报会考验这个判断。|What evidence would let one victory predict the outcome of an entire war? The next dispatch puts that inference to the test.|一度の勝利から戦争全体の結末を導くには、どんな根拠が要るだろう。次の報告で考え直そう。')]},
  {img:'war',title:L('五月，徐州失守|May. Xuzhou falls|五月、徐州陥落'),at:3,ref:'may',kind:'map',
   body:L('五月十九日，日军占领徐州，中国军队主力已撤出。这里是津浦、陇海两线的交会处。两天后，又有一份从东京发出的电报。|On 19 May Japan took Xuzhou after the main Chinese forces withdrew. Two important railways cross here. Two days later a cable left Tokyo.|5月19日、中国軍主力が撤退した後、日本軍が徐州を占領した。ここは津浦線と隴海線の交点だ。二日後、東京から電報が発信された。'),
   ask:L('这两封电报合在一起，足够证明什么？|Taken together, what do the cables establish?|二通の電報だけで何が言えるか。'),
   options:[o('足以断定中国即将战败|China’s imminent defeat is certain|中国の敗北は目前と断定できる','占领交通枢纽影响补给，但电报没有说明中国军队还能不能重新组织。|A junction affects supply. Neither cable establishes whether the Chinese forces can regroup.|交通の要地は補給に関わる。中国軍が再編できるかは電報から分からない。'),o('足以断定中国即将获胜|China’s imminent victory is certain|中国の勝利は目前と断定できる','四月的一次反攻无法回答中国能否在别处反复获胜。|A counterattack in April cannot tell you if the result can be repeated elsewhere.|4月の反撃だけで別の場所でも繰り返し勝てるとは分からない。'),o('能看出战局变化，不能断定全局胜负|The front changed. The final outcome remains open.|戦況の変化は分かるが、勝敗は断定できない','接下来要问，什么条件会随时间改变？|Which conditions could change over time?|時間とともに変わる条件は何か。')]},
  {img:'dispatch',title:L('一条尚未发生的时间线|A future still unwritten|まだ起きていない未来'),at:62,kind:'time',
   body:L('1938 年 5 月 26 日至 6 月 3 日，延安。毛泽东在抗日战争研究会讲演。依次读他的三步推断，找一找每一步成立需要什么。|Yan’an, 26 May to 3 June 1938. Mao addresses the Society for the Study of the War of Resistance. Trace the conditions behind each stage he anticipates.|1938年5月26日から6月3日、延安。毛沢東は抗日戦争研究会で講演した。三段階の見通しが何を条件にしているかを追う。')}
 ],
 yanan:[
  {img:'yanan',title:L('演出就要开始了|Before curtain up|開演前'),at:6,
   body:L('你从大城市带来了一出戏。今天的观众中有人识字，有人常听地方戏，也有人赶了一天路才到。想象你正在改写开场。只有一句话的时间，你会先交代什么？|You bring a play from the city. Some listeners read, some know local opera, others have travelled all day. Imagine rewriting the opening. You have one line. Where do you begin?|都会から芝居を持ってきた。観客には字を読む人も、地方劇に親しむ人も、一日歩いて来た人もいる。冒頭の一言を書き直すなら、何から始めるだろう。'),
   ask:L('选择一句试演台词|Try an invented opening line|試演用の台詞を選ぶ'),
   options:[o('“今天讨论生产问题。”|“Today we address the question of production.”|「今日は生産問題を論じる。」','主题清楚，但谁遇到了什么麻烦？和下一种开头比较，哪一句更适合你的场合？|The subject is clear. But who is in trouble? Compare the other opening. Which better suits this occasion?|主題は明確だが、誰が何に困っているのか。別の書き出しと比べてみよう。'),o('“天黑了，这袋种子还没分完。”|“It’s dark, and we still haven’t shared out the seed.”|「もう日が暮れたのに、まだ種を分けきれない。」','这句让听众先看到一个麻烦。它能说明分配出了什么问题吗？需要谁来讲下去？|This starts with a problem. Does it explain why the distribution stalled? Whose voice comes next?|具体的な困りごとが見える。何で手間取っているのかはわかるか。次は誰に語らせるか。')]},
  {img:'press',title:L('把台词带到村里|Take the script outside|台詞を村へ持ち出す'),at:7,kind:'play',
   body:L('在座谈会的引言中，毛泽东把语言问题同写作者的生活联系起来。一张印出来的传单和一句当面说的话，可能遇到完全不同的听众。|In his opening remarks Mao connects language to the writer’s daily life. A leaflet and a line spoken aloud may reach very different audiences.|毛沢東は座談会の序論で、言葉の問題を作者の暮らしと結びつけた。印刷したビラと、口に出した台詞では届く相手が違うかもしれない。')},
  {img:'yanan',title:L('谁来决定观众需要什么？|Who decides what an audience needs?|観客の望みを決めるのは誰か'),at:23,
   body:L('讨论从“为谁”转到“如何”。在结论部分，作者谈到普及与提高。设想明天剧团只够排练一场。|The discussion moves from whom to serve to how. Mao considers making art accessible and raising its standards. Tomorrow there is time for one rehearsal.|議論は「誰のため」から「どのように」へ。結論では普及と向上の関係が論じられる。明日、劇団には一回の稽古しかできない。'),
   ask:L('你会怎样用这一次机会？|How would you use it?|一度の機会をどう使うか'),
   options:[o('请几位观众一起排演|Invite some listeners to rehearse|観客にも稽古に加わってもらう','他们会改掉哪一句？如果少数人的建议和编剧的初衷冲突，你会怎样取舍？|Which line would they change? What if a few suggestions contradict your aims?|どの台詞を変えたいと言うだろう。少数の意見と作者の意図が衝突したらどうするか。'),o('试一种不熟悉的表现手法|Experiment with a new form|なじみのない表現を試す','怎样分清观众需要时间适应和作品没有说清楚？|How can you distinguish an audience needing time from a work that fails to communicate?|慣れるのに時間がかかる場合と、表現が伝わらない場合をどう見分けるか。')]}
 ],
 chongqing:[
  {img:'chongqing',title:L('码头传来签约的消息|News at the wharf|埠頭に届いた合意の知らせ'),at:0,
   body:L('1945 年 10 月 12 日。日本已经投降。重庆码头，一个等儿子回家的母亲让你代写封信。她读到国民党和共产党刚公布的会谈纪要。她问，这就能回家了吗？|12 October 1945. Japan has surrendered. A mother at the Chongqing docks asks you to write to her son. The Nationalists and Communists have released a record of their talks. Does this mean he can come home?|1945年10月12日。日本はすでに降伏した。重慶の船着場で、母親が息子への手紙の代筆を頼む。国共両党の会談紀要が発表された。これで帰ってこられるのか。'),
   ask:L('先核对哪个问题？|What do you check first?|何を先に確かめるか'),
   options:[o('双方怎样说和平|What did both sides say about peace?|両党は平和についてどう述べたか','留意文件里哪些句子以“双方”开头，哪些只是某一方的主张。|Watch for statements by both parties and proposals from only one.|「双方」の文と一方の提案を区別しよう。'),o('谁能命令军队停下|Who can order the armies to stop?|誰が軍を止められるか','这封家书要寄给一个具体的人。看看纪要能不能告诉你，他的部队归谁指挥。|The letter has a particular recipient. Can the minutes tell you who will command his unit?|宛先は一人の息子だ。彼の部隊の指揮権が紀要から分かるだろうか。')]},
  {img:'table',title:L('把条款分成两叠|Sort the clauses|条項を仕分ける'),at:9,kind:'pact',ref:'minutes',
   body:L('找出“已经同意”和“可以考虑”的区别。把三张摘要分成两叠，再看会谈纪要和《毛选》的编注。|Distinguish “agreed” from “could consider”. Sort the slips, then compare the minutes and the notes in the collection.|「合意」と「検討できる」を区別しよう。三枚を分け、会談紀要と選集の編注を比べる。')},
  {img:'table',title:L('并排读两份回顾|Two accounts side by side|二つの記述を並べる'),at:0,ref:'agreement',
   body:L('毛在延安报告说谈了四十三天。美国外交文件收录的蒋介石备忘录写四十天，从 9 月 2 日代表会谈算起。备忘录还把纪要公开写在 10 日，和下面列出的中方日程相差两天。先分清抵达、会谈、签署和公布，暂时保留差异。|Mao speaks of 43 days. A Chiang Kai-shek memorandum in US diplomatic records says 40, dating the delegates’ talks from 2 September. It also dates publication to the 10th, two days earlier than the Chinese chronology below. Distinguish arrival, talks, signature and release.|毛は43日と報告した。米国の外交文書が収録する蒋介石の覚書は代表会談を9月2日から40日とする。公開日も10日とし、下の中国側年表と二日違う。到着、交渉、署名、公開を分けて考えよう。'),
   ask:L('你会怎样处理差异？|How do you handle the discrepancy?|違いをどう扱うか'),
   options:[o('并列两种记载|Keep both accounts|両方を併記する','留下写作者、文件类型与时间范围，读者才能复核。|Keep the author, type of document and time span visible so others can check.|著者、文書の種類、対象期間を併記してこそ検証できる。'),o('去查会谈日程|Look for a schedule|会談日程を調べる','区分抵达、接触、正式代表会谈和离开。还没找到足够证据时，暂时保留差异。|Distinguish arrival, first contacts, formal talks and departure. Leave the difference open until the evidence warrants a conclusion.|到着、接触、正式会談、出発を区別する。十分な根拠がそろうまでは差を残しておこう。')]}
 ]
}
