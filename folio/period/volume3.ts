import type {Book} from './format'
export const volume3:Book={
 'v3-01':{title:'散失的调查册|The missing survey notebooks|散逸した調査ノート',
  prompt:'一九四一年，几份乡村调查要付印。你来编一页书目。留在手头的，失去原册的，后来还记得的，查一项写一项。末了翻过书背，看看跋里交代的用途。|In 1941 several village surveys are going to press. Compile a catalogue. Check which records are available, which have been lost and what the writer remembers. Then turn to the postscript.|一九四一年、農村調査を刊行する。手元にあるもの、原本を失ったもの、後で思い出したことを確かめながら目録を作る。最後に跋を開く。',
  more:[
   [9,'四月十九日的跋|Postscript of 19 April|四月十九日の跋','联系群众和动员群众']
  ],
  board:{kind:'shelf',
   heading:'调查册书目|Survey catalogue|調査の目録',
   books:[
    ['湖南几册|Hunan|湖南の数冊','原册已失|Notes lost|原本散逸','丢的是这里说的几份材料。衡山那个小狱吏讲监狱的事，作者还记得。|Several sets of notes were lost. Mao still remembers a junior jailer in Hengshan describing the prisons.|ここでいう何冊かは失われた。それでも衡山の下級獄吏が監獄について語ったことは覚えている。'],
    ['井冈山两县|Two Jinggangshan counties|井岡山の二県','原册已失|Notes lost|原本散逸','还说得出找过县里负责的干部。访过谁和当初逐条写了什么，不能混作一件。|He recalls interviewing county officials. That cannot restore their answers word for word.|県の幹部を訪ねたことは覚えている。相手がわかっても当時の答えの全文は戻らない。'],
    ['兴国|Xingguo|興国','收入|Printed|収録','乡里的干部和普通农民都到过调查会。|Township workers and ordinary peasants attended.|郷の幹部や普通の農民が調査会に来た。'],
    ['长冈、才溪|Changgang and Caixi|長岡・才渓','收入|Printed|収録','连兴国在内，序里特地点出的三份主要调查都齐了。|With Xingguo these make up the three main surveys named in the preface.|興国と合わせて、序に挙がる主要調査三つになる。']
   ],
   links:['翻到跋|Open the postscript|跋を開く','内战时请什么人、怎样开会，到抗战时还有参考。对地主等阶层的政策已经变了。把旧记录用作今天的办法，须先分清这两件事。|Whom to ask and how to run a meeting still mattered. Policy towards landlords had changed. The method and the policy travelled differently across the years.|内戦期に誰を訪ね、どう会を開いたかは今も参考になる。地主などへの政策は変わった。調査法と当時の方針を分けて使う。']}},
 'v3-02':{title:'填一张本县调查表|A county return with blanks|空欄のある県の調査票',
  prompt:'你到县里接事，行李中有一部希腊史。眼前要报本县出什么、收成归谁、年年是否一样。试从书箱、收租簿和访谈中找凭据，能填几格便填几格。|You arrive at a county post with a history of Greece in your luggage. The office needs local crops, who keeps the harvest and whether the division changes. Try the books, rent records and interviews.|県に着任した。荷物にギリシャ史が一冊。県の産物、収穫の行先、年による違いを報告する。書物、小作料の帳面、聞き取りを合わせて、根拠のある欄を埋める。',
  model:true,
  board:{kind:'gate',
   aside:1,heading:'一户佃家的试填表|One tenant’s return|小作一戸の調査票',
   levers:['希腊史|Greek history|ギリシャ史','三年租簿|Three rent rolls|三年の帳簿','访问佃户|Interview|小作人を訪問'],
   lines:[
    [1,'书箱附记|Books in hand|蔵書の欄','能说明读过什么。县里的田还空着。|You can list what you read. The local plot is still blank.|何を読んだかは書ける。県の田の欄は空いたまま。','书目未附，调查还可以做。|A bibliography can wait. The survey can proceed.|書目がなくても調査は進められる。'],
    [4,'种什么|Crop|作物','户主说种稻。这是一户的口述。|The tenant says rice. This is one household’s testimony.|「稲を作る」とのこと。一戸の証言だ。','还没问过佃户。即使拿谷交租，也可能是别处买的。|Ask the tenant. Even grain paid in rent might have been bought elsewhere.|小作人にまだ聞いていない。たとえ米で納めても、よそで買った米かもしれない。'],
    [2,'交了多少|Rent paid|納めた量','三笔收租都有记载。不见收成总数，还算不出所占成数。|Three payments recorded. Shares need total yields as well.|三回の納入記録がある。割合には収穫全体も要る。','还没有核过逐年交租的凭据。|Year-by-year receipts remain unchecked.|年々の支払いを示す帳簿が未確認。'],
    [6,'歉年与丰年|Bad year and good|凶作と豊作','设访得两年收成不同，册上收租一样多。歉年交出去的成数便大。|Suppose yields differed but recorded rent stayed fixed. Rent then took a larger share of the poor crop.|聞き取った収穫は違い、小作料は同量とする。凶年ほど納める割合が大きい。','要把两年的收成和实交的租对起来。|Match each year’s harvest with the rent actually paid.|収穫と実際の納入を年ごとに突き合わせる。']
   ],
   record:'簿上与口头的材料要查实，收成与地租的关系要研究。一户查清了，仍不能拿来代表全县。对读作者怎样解释“实事”“是”“求”。|Verify statements and records. Study the relation between harvest and rent. One household still cannot stand for a county. Compare Mao’s account of seeking truth from facts.|聞き取りと帳簿を確かめ、収穫と小作料の関係を調べる。一戸だけで県全体を語れない。本文の「実事」「是」「求」の説明と照合する。'}},
 'v3-03':{title:'从慕尼黑到远东的比方|A Munich analogy in East Asia|極東をミュンヘンにたとえる',
  prompt:'五月二十五日，你在整理党内指示。文件提到“慕尼黑”。把欧洲旧约和眼前的判断分开放，试试看哪一张能作日美签约的凭证。|25 May. You are filing a Party directive. It refers to Munich. Separate the earlier European agreement from the present warning. Which slip, if any, establishes a signed US-Japanese deal?|五月二十五日、党内指示を整理する。「ミュンヘン」とある。欧州の旧協定といまの見通しを分け、日米の調印の証拠があるかを見る。',
  references:[
   ['耶鲁大学文献库 · 慕尼黑协定|Yale Avalon Project · Munich Pact|イェール大学史料集・ミュンヘン協定','https://avalon.law.yale.edu/imt/munich1.asp']
  ],
  board:{kind:'sorting',
   heading:'五月的文件夹|May file|五月の書類',
   bins:['有签字的旧约|Signed precedent|調印済みの旧協定','文中的警告|Warning|本文の警告','待核传闻|Reported rumours|要確認の風説'],
   clues:['一九三八年九月，德、英、法、意四国就捷克斯洛伐克领土问题达成协定。|In September 1938 Germany, Britain, France and Italy agreed on Czechoslovak territory.|一九三八年九月、独英仏伊がチェコスロヴァキア領に関する協定を結んだ。','本文说日美妥协的危险正在酝酿。|The text warns of a compromise taking shape between Japan and the United States.|本文は日米妥協の危険が生じつつあるとする。','有人传说八路军不愿配合作战。|A report says the Eighth Route Army refuses to cooperate.|八路軍が協力して戦おうとしないとの話がある。'],
   notes:[
    [0,'欧洲旧事|Europe|欧州の先例','四国议定捷克斯洛伐克把苏台德地区割给德国。签名的人中，偏没有捷克斯洛伐克的代表。|Four powers agreed on the transfer of the Sudetenland from Czechoslovakia to Germany. No Czechoslovak representative signed.|四か国がチェコスロヴァキアのズデーテン地方をドイツに割譲すると決めた。当事国のチェコスロヴァキア代表の署名はない。'],
    [1,'东方慕尼黑|An Eastern Munich|東方のミュンヘン','毛泽东借前例说明他担心中国利益被牺牲。“酝酿”二字得照写。|Mao fears China’s interests will be sacrificed. His wording describes something in the making.|中国の利益が犠牲になると著者は危惧する。まだ動きが生じつつあるという書き方だ。'],
    [2,'战场消息|Front report|戦場の知らせ','文中将它列为日方散布的谣言。查战场情况要看双方记录。|Mao calls it a Japanese rumour. Comparing field reports would be a separate task.|著者は日本側の流した風説とする。戦場の事実は双方の記録で確かめたい。']
   ],
   result:'按文中说法，日、美、蒋之间正在酝酿妥协。这里只查得到欧洲四国的签字。|There are signatures on the European agreement. This file contains no signed US-Japanese bargain of the kind feared. The analogy helps explain the warning.|欧州の協定には署名がある。ここに危惧された日米の密約の署名はない。比喩から警告の由来がわかる。'}},
 'v3-04':{title:'六月二十二日的消息|News of 22 June|六月二十二日の知らせ',
  prompt:'上月文件还在警惕美国同日本妥协。六月二十二日德军进攻苏联，隔日有了新指示。按日期摊开，查“联合”的对象究竟写到哪些人。|Last month’s paper warned of a US deal with Japan. Germany attacks the Soviet Union on 22 June. A new directive follows the next day. Check the dates and exactly whom the directive seeks to unite.|先月の文書はアメリカと日本の妥協を警戒した。六月二十二日に独ソ戦が始まり、翌日に新たな指示が出た。順に開いて、誰と手を結ぶと書くか確かめる。',
  compare:['v3-03',0,'五月的顾虑|Concerns in May|五月の懸念','日美妥协'],
  board:{kind:'dateline',
   chronicle:true,heading:'事变与文件的日期|Events and documents|事件と文書の日付',
   dates:[
    ['5 · 25|25 May|5月25日','先看东方。|Begin in East Asia.|まず東アジアを見る。'],
    ['6 · 22|22 Jun|6月22日','欧洲战局有变。|A change in Europe.|欧州で戦局が変わる。'],
    ['6 · 23|23 Jun|6月23日','中共中央作指示。|A CPC directive.|中国共産党中央の指示。']
   ],
   cables:[
    [0,'美日|US and Japan|米日','前一篇反对牺牲中国利益的日美妥协。|The preceding text warns against a settlement at China’s expense.|前篇は中国の利益を犠牲にする日米妥協に反対した。','有所反对的是这样一种妥协。|It objects to a particular kind of compromise.|反対する対象はそうした妥協だ。'],
    [1,'德苏|Germany and USSR|独ソ','德军进攻苏联。|Germany invades the Soviet Union.|ドイツ軍がソ連に侵攻した。','这是第二天指示开头所据的消息。这一栏只记事件发生日。|This is the event cited at the start of the next day’s directive. The date is the date of invasion.|翌日の指示が冒頭に据えた知らせ。ここでは侵攻の日を記す。'],
    [2,'英国、美国|Britain and US|英米','第三项主张联合英美及其他各国反对德意日法西斯统治者的人。|Point three seeks allies in Britain, the United States and elsewhere who oppose the fascist rulers of Germany, Italy and Japan.|第三項は英米などで独伊日のファシスト支配者に反対する人々との連携を求めた。','五月反对一项交涉可能的后果，六月按对法西斯的态度找同盟者。美国二字前后出现，所指的行动变了。|May concerns the possible outcome of talks. June seeks allies by their opposition to fascism. The US appears in both, in different connections.|五月は交渉の行方を警戒し、六月は反ファシズムの立場で仲間を求める。同じ米国でも論じる行動が違う。']
   ],
   future:'等到这一天再读，免得把新指示倒填到旧电报里。|Wait for this date before adding the new directive to the file.|この日を待って開き、後の指示を古い電報に書き込まずにすませよう。'}},
 'v3-06':{title:'开学时的两本履历|Two notebooks on the first day of class|入学の日の二冊のノート',
  prompt:'中央党校开学。设两位学员同桌，一个刚从学校出来，一个在乡里办过几年事。让他们交换一本减租笔记。哪里有数字，哪里只有道理，缺的请对方补。|First day at the Central Party School. One student has just left school, the other has years in a village office. Compare their notes on rent reduction and see what each can supply.|中央党校の初日。学校を出たばかりの人と農村で数年働いた人が机を並べる。減租のノートを交換し、数字と考え方を補い合う。',
  model:true,
  compare:['v2-37',17,'设例所据的减租办法|Rent policy used here|設例の根拠となる減租方針','二五减租'],
  board:{kind:'pairing',
   heading:'开学日 · 同桌|First day · desk mates|初日・同じ机',
   sides:['学校来的|From school|学校から','乡里来的|From a village|農村から'],
   lenses:[
    ['怎么算|Calculation|計算','照原租减二成五。笔记本上有比例，原租多少没写。|Cut a quarter off the old rent. The rate is there, the original amount is missing.|元の小作料を二割五分減らす。割合はあるが元の額がない。','一户过去交谷四十斗。只抄了旧账，没写怎么算。|One family paid forty dou of grain. An old entry, with no rule for reduction.|ある家はもともと穀物四十斗を納めた。額だけで計算法はない。','两本合起来，才算出少交十斗。这是借减租作的算例。|Together the notes yield a ten-dou reduction. The numbers are ours.|二冊を合わせて十斗減るとわかる。減租を借りた設例だ。'],
    ['能否推开|Apply elsewhere?|他にも通じるか','学过减租，还没看见本县的租约。|Knows the policy but has seen no local contracts.|方針は学んだが、この県の契約を見ていない。','这一家少交十斗，便想家家都少交十斗。|Supposes every household can deduct ten dou.|一戸が十斗なら全戸も十斗と考えた。','第二户若只交二十斗，同一比例就只减五斗。拿条文代替调查，拿一户代替各户，各有各的毛病。|A second rent of twenty would fall by five. A rule cannot supply the local figures, and one case cannot supply every other one.|別の家が二十斗なら五斗減る。条文だけでは地元の額がわからず、一戸の額で全戸も決まらない。']
   ]}},
 'v3-07':{title:'城墙上的两个字|Two characters on the city wall|城壁に書かれた二文字',
  prompt:'从延安城门口经过，墙上标语起头两个字有些古怪。先走近，把认不出的那一笔圈上。照平常的写法改过，退到街上再读。|Passing the city gate in Yan’an, you stumble over the first word on a wall. Step closer, circle the difficult strokes, repaint them in the ordinary form and step back.|延安の城門を通る。壁の標語の初めの二字が読みにくい。近づいて引っかかる所に丸をつけ、ふつうの字に直して通りから読む。',
  board:{kind:'wall'}},
 'v3-09':{title:'一张越缩越小的供给图|When the supply area shrinks|補給を担う地域が縮む',
  prompt:'你管根据地的供给。原有六处交粮，机关照原额领用。把还能送来粮食的地方一处处减掉。再缩减机关的领粮额，看看缺口。|You keep the grain accounts of a wartime base. Six villages supply its offices. Reduce the number still able to deliver, then lower the offices’ draw and check the shortfall.|根拠地の食糧係だ。六か所から納める穀物を機関が受け取っている。届けられる所が減ったら、機関の受取額も変えて不足を見る。',
  model:true,
  board:{kind:'balance',
   heading:'公粮收支|Public grain|公糧の出入り',
   unit:'假定数 · 袋|Model · sacks|仮の数・袋',
   labels:['各地能交|Receipts|届く量','机关领取|Office draw|機関の受取量'],
   supply:[
    ['六处|6 villages|六か所',12],
    ['四处|4 villages|四か所',8],
    ['三处|3 villages|三か所',6]
   ],
   claims:[
    ['照旧|As before|従来通り',10],
    ['减两袋|Cut two|二袋減',8],
    ['减四袋|Cut four|四袋減',6]
   ],
   notes:[
    ['过去的范围，十袋办得到。|The original area can meet a ten-sack claim.|従来の範囲なら十袋を出せる。','少领两袋，多留两袋。先记住这一笔。|Two fewer taken, two more left. Keep that figure in mind.|二袋減らせば二袋余分に残る。覚えておこう。','存下六袋。文中没有要求一切时候都照最少的数目办。|Six in reserve. The article sets no permanent minimum.|六袋残る。本文はいつも最少で済ませよとは言っていない。'],
    ['短两袋。若只向剩下的村子催，负担就加在他们身上。|Two short. Pressing only the remaining villages would shift the burden to them.|二袋不足。残った村に催促すれば負担はそこに移る。','眼下相抵，再少一处便吃紧。|Balanced for now. One more loss changes that.|いまは釣り合う。もう一か所減れば苦しい。','留出两袋。缩减机关也要想清哪些事仍须办。|Two remain. Reducing an office requires deciding what work must continue.|二袋残る。機関を縮めるには残す仕事を決める必要もある。'],
    ['三处交六袋，机关要十袋。文中“鱼大水小”说的正是这种不相称。|Six sacks in, ten out. This is the mismatch behind Mao’s image of a big fish in too little water.|六袋しか届かず十袋要る。本文が魚は大きく水が少ないとたとえた不釣合いだ。','已经减过，仍然差两袋。不能只报精简过一次。|One reduction still leaves a gap of two.|一度減らしたが二袋足りない。','收支才抵得上。追悼张思德的文章点出了提议精兵简政的李鼎铭。|The two sides balance. The memorial for Zhang Side names Li Dingming as the man who proposed streamlining.|ようやく収支が合う。張思徳の追悼文には提案者の李鼎銘が登場する。']
   ],
   legend:'每处两袋，收支只算机关一项。原文没有开出这张粮单。|Two sacks per village. Only office needs are modelled. This bill is illustrative.|一か所二袋、機関の分だけを計算した仮例。'}},
 'v3-10':{title:'十月里的斯大林格勒|Stalingrad in October|十月のスターリングラード',
  prompt:'十月十二日，给延安的读者编一页战讯。城里还在打，三张纸条里，哪张能登在当日的战况栏？|Set a page of war news for Yan’an on 12 October. Fighting continues in the city. Which of these slips belongs in today’s dispatches?|十月十二日、延安の読者に戦況を伝える。まだ市街戦が続く。三枚のうち当日の戦況欄に載せられるのはどれか。',
  references:[
   ['美国大屠杀纪念馆 · 战役结局|USHMM · German defeat at Stalingrad|米国ホロコースト記念博物館・戦いの結末','https://encyclopedia.ushmm.org/content/en/timeline-event/holocaust/1942-1945/german-defeat-at-stalingrad']
  ],
  more:[
   [2,'德军的进攻|The German advance|ドイツ軍の攻勢','停止了德军的进攻'],
   [5,'作者的判断|Mao’s judgement|著者の判断','灭亡的决定点']
  ],
  board:{kind:'sorting',
   heading:'一九四二年十月十二日 · 延安|Yan’an · 12 October 1942|一九四二年十月十二日・延安',
   bins:['旧例|Precedent|先例','战况|Current report|戦況','预计|Forecast|予想'],
   clues:['据作者观察，德军在斯大林格勒和高加索的进攻都受了阻。|Mao reports the German advance checked at Stalingrad and in the Caucasus.|著者によると、ドイツ軍の進撃はスターリングラードでもカフカスでも阻まれている。','报上有人把眼前的战役比作上一次世界大战的凡尔登。|Newspapers compare this battle to Verdun in the last world war.|新聞は今度の戦いを前の世界大戦のヴェルダンになぞらえた。','日本法西斯明年的日子也不好过。|Next year will go badly for fascist Japan too.|来年は日本のファシズムにとっても厳しい年となろう。'],
   notes:[
    [1,'伏尔加河畔|On the Volga|ヴォルガ河畔','文中算的四十八天，只到十月九日苏联情报局宣布红军突围。开头说的胜利，指这一段战事。|Mao counts 48 days up to the Soviet bulletin of 9 October announcing a breakout. The opening claim of victory refers to this phase.|著者の四十八日間は赤軍の包囲突破を伝えた十月九日のソ連情報局発表まで。冒頭の勝利はこの期間を指す。'],
    [0,'红色凡尔登|Red Verdun|赤いヴェルダン','凡尔登是旧战例。作者说两次都有人看重德国的攻势，拿两战的性质相比却不合适。|Verdun is an earlier battle. Mao sees a common tendency to overrate German attacks but rejects the wider analogy.|ヴェルダンは以前の戦例だ。ドイツの攻勢に目を奪われる点は似ていても、戦いの性質は違うと著者は言う。'],
    [2,'远东|Far East|極東','十月里的推断只说来年困难，没给日本战败开出日期。|In October Mao predicts trouble for Japan next year. He gives no date for defeat.|十月の時点で翌年の苦境を見込んだ。日本の敗戦の日付までは挙げていない。']
   ],
   result:'后记　一九四三年二月二日，斯大林格勒的德军余部投降。把这一句填回去年十月，读者就看不出作者是冒着判断错误的风险落笔的。|Postscript · The remaining German forces at Stalingrad surrendered on 2 February 1943. Backdating that news to October hides how much Mao was risking in print.|後記　一九四三年二月二日、同市に残るドイツ軍が降伏。この記事を前年十月に紛れ込ませると、見通しを誤る恐れを抱えながら筆を執った事情が消えてしまう。'}},
 'v3-11':{title:'两处战场，两种历时|Two theatres, two calendars|二つの戦場、二つの暦',
  prompt:'在报上读到红军胜利，先找战场。把日历推到这篇祝词发表的十一月，另一边的仗已经打了多久？|A tribute hails a Red Army victory. Find the front it means. Advance to November, when Mao wrote, and count how long the war on the other front had lasted.|赤軍の勝利を祝う一文だ。まず戦場を確かめ、暦をこの祝辞の十一月まで進めて、もう一方の戦争がどれだけ続いていたかを数える。',
  externals:[
   ['v3-04',0,'一九四一年六月的消息|News of June 1941|一九四一年六月の報せ','六月二十二日进攻苏联']
  ],
  board:{kind:'theatres'}},
 'v3-13':{title:'一张布告走两趟|A notice makes two rounds|二度回す布告',
  prompt:'抢收的布告已经贴出。你下乡走一趟，收几张回条。今天只能改一处，改过再送去，听听还有哪几家办不到。|The harvest notice has gone up. Visit the villages and collect their replies. Amend one provision today, send it round again and see who still cannot comply.|刈り入れの布告を掲げた。村々を回って返事を集める。今日は一か所だけ直してもう一度配り、なお参加できない家の話を聞く。',
  model:true,
  board:{kind:'returning',
   heading:'乡里互助收割|Sharing harvest labour|刈り入れの手伝い',
   order:'初稿　明早各户出一人，自带镰刀，到祠堂集合，一同下田。|Draft · Each household to send one person with a sickle to the ancestral hall tomorrow morning. All to work together.|草案　明朝、各戸一人、鎌持参で祠堂に集合し、そろって田へ出ること。',
   posts:[
    ['上湾|Upper Bend|上湾','三家合用一把镰刀。|Three families share one sickle.|三軒で鎌が一本。','镰刀合用，分人捆禾|Share sickles and assign binders|鎌を共用し、束ねる人も置く','一个人割，两个捆，三家都有活干。|One cuts and two bind. All three can work.|一人が刈り、二人が束ねる。三軒とも働ける。'],
    ['河西|West Bank|河西','渡船午后才来。|The ferry comes after noon.|渡し船は午後に来る。','两岸分头集合|Meet on each bank|両岸で別々に集まる','河西的在本岸集合，清早便可动手。|Those west of the river can start work on their side at daybreak.|西岸の人は渡らず、朝から動ける。'],
    ['后街|Back Street|裏通り','两家各只有一名大人在家，还须看孩子。|Two households each have just one adult at home with children to mind.|二軒は子守に大人が一人ずつ残るだけだ。','轮班看孩子|Take turns minding children|交代で子守をする','两家轮换出工，各来半日。|The adults take turns. Each gives half a day.|交代で半日ずつ出られる。']
   ],
   finish:'改过的办法再经人一试，才有第二回的意见可收。|Only a second trial brings replies to the amended notice.|新しいやり方を試してもらい、やっと二度目の意見が届く。'}},
 'v3-14':{title:'黄河边的两栏数目|Two counts on the Yellow River|黄河の二つの兵力表',
  prompt:'你在排印一封质问书。全西北的主力记作三个集团军，单是河防又列出三个军。先分清番号，照文中所说拨动签子，再排作者的判断。|You are setting an open challenge in type. It lists three army groups for the Northwest and three corps for river defence alone. Sort out the units, move the counters as described, then read Mao’s charge.|公開質問状を組む。西北の主力は三個集団軍、河防だけでも三個軍とある。単位を確かめ、文中の通りに札を動かしてから、著者の追及を読む。',
  board:{kind:'formations'}},
 'v3-15':{title:'先到田头，后到年关|From harvest to the New Year|秋の収穫から正月まで',
  prompt:'秋粮进了仓，你替乡里排三次会。看看每次拿到的凭据，佃户交过的租、来年的种子和军队借走的东西，各能找谁对账。|The grain is in. Schedule three village meetings. See whose word you have for rent paid, seed for next year and goods borrowed by the troops.|秋の穀物が蔵に入った。村で三度の集まりを手配する。納めた小作料、来年の種、軍が借りた品は誰と確かめられるだろう。',
  model:true,
  more:[
   [1,'秋冬准备明年生产|Preparing for next year|秋冬に翌年の生産を準備','今年秋冬准备好明年']
  ],
  board:{kind:'diary',
   heading:'乡里会期簿|Village calendar|村の会合帳',
   days:[
    [
     '一九四三年秋收|Harvest 1943|一九四三年秋の収穫',
     [
      ['抄减租布告|Copy the rent order|減租の布告を写す','只知道应减多少。|You have the prescribed reduction.|減らすべき額が分かる。',0],
      ['请佃户带收条|Ask tenants for receipts|小作人に領収書を頼む','收条同原租约相对，才见实交的数。|Compare receipts with the old lease to see what was paid.|契約と領収書を突き合わせて実額が出る。',1]
     ]
    ],
    [
     '秋冬之交|Late autumn|秋から冬へ',
     [
      ['找出收条查租|Check rent receipts|領収書で小作料を調べる','实租查到了，来年备种还没问。|Rent is verified. Next year’s seed is still unaccounted for.|小作料は判明したが、来年の種はまだだ。',1],
      ['找种田的和驻军备耕|Plan sowing with farmers and troops|農家と駐屯兵を集める','哪块地谁种，种子谁出，可以先议一议。|Agree who will farm which plots and supply seed.|誰がどの畑を耕し、種を出すかを話し合える。',2]
     ]
    ],
    [
     '次年农历正月|First lunar month, 1944|翌年の旧正月',
     [
      ['只开队内检讨会|Hold an army meeting only|部隊内で反省会','队里说已还，物主还没有来对过。|The soldiers say they returned the goods. The owners have yet to confirm.|返したと兵は言う。持ち主に確かめていない。',0],
      ['请居民同驻军核对|Invite residents and soldiers|住民と部隊で照合','逐件核对，有损坏才议赔偿道歉。|Check each item. Discuss compensation and apologies where damage occurred.|一つずつ照合し、壊した品があれば弁償と謝罪を相談する。',4]
     ]
    ]
   ],
   marks:['实租|Rent paid|実納額','备种|Seed plan|種の手配','核对损坏|Check damage|破損の確認'],
   verdict:['会开了三回，账上还没有一件经两头核过。|Three meetings. No account checked with both sides.|三度集まったが、双方で確かめた件はまだない。','只查实一件。再翻一遍簿子，看哪一回少请了人。|One matter checked. See whose name is missing at the other meetings.|確認できたのは一件。誰を呼び忘れたか見直す。','还欠一件。看一看缺的那一栏，赶得上时节把人请来么？|One gap remains. Look at the missing entry. Can you still bring the right people together in time?|あと一件。空欄を見て、この時期に間に合うよう当事者を呼べるか考える。','三本账各有下落。现在可把会期同原文所定的季节一一对过。|All three are accounted for. Compare the dates with the seasons specified in the directive.|三件とも見通しが立った。指示の時期と会の日取りを比べてみよう。']}},
 'v3-16':{title:'六年前公开的四项承诺|Four pledges, six years later|六年前の四つの約束',
  prompt:'蒋介石在会上重提中共作过的承诺。把一九三七年的宣言拆成四条，一条一条去核毛泽东的答复。到第四条，尤其留心那支军队的番号。|Chiang invokes earlier public pledges by the CCP. Take the 1937 declaration clause by clause and compare Mao’s answers. At the fourth, watch what happened to the name of one army.|蒋介石が会議で以前の約束を持ち出した。一九三七年の宣言を一条ずつ毛沢東の答えと照合する。第四条ではある部隊の番号に注意したい。',
  more:[
   [12,'一九三七年宣言|The declaration|一九三七年の宣言','九月二十二日发表共赴国难宣言']
  ],
  board:{kind:'files',
   heading:'共赴国难宣言|The 1937 declaration|国難に共に当たる宣言',
   columns:['一九三七 · 中共承诺|1937 · CCP pledge|一九三七年・中共の約束','一九四三 · 看毛的答复|1943 · Mao’s reply|一九四三年・毛の答え'],
   objection:'一九四三 · 据本文引蒋介石的发言，他要求中共放弃武装割据，停止袭击国军破坏抗战，实践四条诺言。|1943 · As quoted here, Chiang demands that the CCP give up armed separatism, stop what he calls attacks on government troops that sabotage resistance, and keep all four pledges.|一九四三年・本文が引く蒋介石の発言では、中共に武装割拠をやめ、国軍を襲って抗戦を妨げるとする行為をやめ、四項目を守るよう求めた。',
   papers:[
    ['三民主义|Three People’s Principles|三民主義','为实行孙中山的三民主义奋斗。|Work to realize Sun Yat-sen’s Three People’s Principles.|孫文の三民主義の実現に努める。','毛举边区和敌后各根据地的政策，说没有一条相违。|Mao cites policies in the border region and bases behind Japanese lines and says none contravenes the principles.|毛は、辺区と各抗日根拠地での中共の政策はどれも孫文の三民主義に反しないと言う。'],
    ['土地与政权|Land and government|土地と政権','停止以暴动推翻国民党政权、以暴力没收地主土地的政策。|End the policies of insurrection against the Kuomintang government and forcible confiscation of landlords’ land.|暴動で国民党政権を倒し、暴力で地主の土地を没収する政策をやめる。','毛说已经遵守，继续遵守又以国民党不投降、不破裂合作、不发动反共内战为条件。|Mao says the pledge has been kept. He makes future compliance conditional on no surrender, break in cooperation or anti-Communist civil war by the Kuomintang.|守ってきたと毛は言う。今後の履行には国民党が降伏せず、合作を破らず、反共内戦を起こさないという条件を置く。'],
    ['边区|Border region|辺区','把红色政府改为特区民主政府，求得政权统一。|Reorganize the Red government into a democratic special region to unify the country’s administration.|赤色政権を特区の民主政府に改組し、政権の統一を図る。','毛说改组早办了，要求国民政府依法承认边区和敌后根据地。|Mao says reorganization is complete. He asks the National Government for legal recognition of the region and the bases.|改組は済んだとして、国民政府に辺区と根拠地の法的承認を求める。'],
    ['军队统辖|Army command|軍の統轄','改红军番号，编入国民革命军，受国民政府军事委员会统辖，开往前线。|Redesignate the Red Army, incorporate it into the National Revolutionary Army and serve at the front under the Military Council of the National Government.|紅軍の名称と番号を改め、国民革命軍に編入し、国民政府軍事委員会の統轄で前線に出る。','毛承认新四军此时由中共中央直接统辖。他追溯到一九四一年一月十七日的解散令，要求撤令、恢复番号，才好恢复统辖。|Mao acknowledges that the CCP Central Committee now commands the New Fourth Army directly. He cites the dissolution order of 17 January 1941 and seeks its repeal and reinstatement of the unit before command can revert.|毛は新四軍が中共中央の直轄にあると認める。一九四一年一月十七日の解散令を挙げ、統轄を戻すために命令の撤回と番号の復活を求める。']
   ],
   finding:'蒋的总责问只引一次。逐条的分说出自毛的文章，双方并未在这里合签一张履约清单。|Chiang’s general charge is quoted once. The clause-by-clause answers come from Mao. The parties have signed no joint reckoning here.|蒋の発言は総括的な問いかけだ。逐条の説明は毛の文章による。双方が履行を認めて署名した一覧表はここにはない。'}},
 'v3-18':{title:'争议过后的下一次分工|Who works together tomorrow?|明日の仕事を誰とするか',
  prompt:'延安讨论四中全会到遵义会议间的事情。假定明天还要一道下乡查田。你执笔写纪要，也须开出同行人的名单。两张纸分开改。|In Yan’an the discussion covers the years between the Fourth Plenary Session and the Zunyi Meeting. Suppose a land inquiry starts tomorrow. Draft the minutes and the field roster separately.|延安で四中全会から遵義会議までの経緯を検討している。あす村へ土地調査に行くとしよう。議事録と同行者の名簿を別々に書き直す。',
  model:true,
  board:{kind:'contact',
   face:'meeting',
   heading:'纪要 · 当年的分田主张|Minutes · The old land policy|議事録・当時の土地分配案',
   names:['全盘否定|Reject it all|全否定する','写明分歧|Specify the dispute|相違点を記す'],
   business:['不请旧同事|Exclude the former colleague|かつての同僚を外す','仍请他同行|Ask him to come|同行を頼む'],
   rows:[
    [
     ['两头抹去|Both erased|二つとも消えた','当年同意给少地的农民分田，这一层也被抹去了。下乡的又少了个知道经过的人。|Agreement on allotting land to peasants with little of their own vanishes. So does a witness to what happened.|土地の少ない農民に分けるという一致点まで消えた。現地に行く人から経緯を知る者も一人減った。'],
     ['同行，议论仍笼统|Together, still vague|同行するが議論は曖昧','人请来了。要是照纪要再问一遍，究竟是分田错了，还是把坏田分给富农错了，簿上找不着。|He comes along. Read back the minutes. Was the dispute about dividing land at all, or about giving rich peasants poor land? They do not say.|同行はする。土地を分けること自体か、富農に悪い土地を分けることか、記録からは分からない。']
    ],
    [
     ['事已写明|The issue is clear|争点は明らか','在没收地主土地分给少地、无地农民这一点上原有一致。纪要指明地主不分田、富农分坏田的分歧，名单却取消了共事的机会。|There was agreement on distributing landlords’ land to those with little or none. The disputed exclusions and poor plots are on record, but there will be no joint inquiry.|地主の土地を土地の少ない農民と持たない農民に分ける点は一致。地主への不分配と富農への悪地の割当てを争点と記したが、一緒には調べられない。'],
     ['两张纸，各记各的|Two distinct records|別々の記録','纪要批评地主不分田、富农分坏田，名单仍有当年主张这办法的人。再读原文里“弄清楚”和“宽大”各指的是什么。|The minutes fault withholding land from landlords and giving poor plots to rich peasants. The colleague who argued for it remains. See what Mao wants clarified and whom he would treat leniently.|地主に分けず、富農に悪い土地を与えた点を批判しながら、当時の提案者も同行する。何を明らかにし、誰に寛大であれとしたかを本文で読む。']
    ]
   ]}},
 'v3-20':{title:'两个双十节|Two Double Tenth Days|二度の双十節',
  prompt:'两张剪报，都印着十月十日，一张说不会有内战，一张写和平建国。装订前，把年份和文种分别添回去。|Two clippings marked 10 October. One denies a civil war is coming. The other calls for peaceful reconstruction. Restore the year and the kind of document before binding them.|十月十日付の切り抜きが二枚。一方は内戦を否定し、一方は平和建国を掲げる。綴じる前に年と文書の種類を戻す。',
  board:{kind:'restore',
   heading:'双十节 · 剪报|Double Tenth clippings|双十節の切り抜き',
   keys:['补年份|Restore year|年を補う','补文种|Identify document|文書の種類'],
   pages:[
    ['否认中国将有内战|No civil war ahead|中国で内戦は起こらない','一九四四年 · 抗战中|1944 · War with Japan continues|一九四四年・抗戦中','蒋介石的演说|Speech by Chiang Kai-shek|蒋介石の演説','毛在次日的评论里，偏从演说责人背叛的那些话里，读出准备内战的意思。|In the next day’s comment Mao finds signs of preparations for civil war in Chiang’s warning against betrayal.|翌日の論評で毛は、裏切りを戒める演説の言葉から内戦準備の意図を読み取った。'],
    ['和平建国|Peaceful reconstruction|平和建国','一九四五年 · 日本投降后|1945 · After Japan’s surrender|一九四五年・日本降伏後','重庆谈判的双十协定|Double Tenth Agreement at Chongqing|重慶交渉の双十協定','毛回到延安，举上党的战事，说明有了协定，仗还在打。|Back in Yan’an Mao cites the fighting at Shangtang. There was an agreement and the fighting continued.|延安に戻った毛は上党の戦闘を挙げ、協定ができても戦いは続いていると語った。']
   ],
   compare:['同月同日。把两张并作一张，演说便像有了两边的签名。|Same day and month. Merge the clippings and a speech acquires two signatures.|月日は同じ。一枚にしてしまうと、演説に双方が署名したように見える。','相隔一年，日本已经投降。再看看谁有权代表哪一方说话。|A year apart, with Japan’s surrender in between. Who speaks for whom?|一年の間に日本が降伏した。誰がどちらを代表して発言したのだろう。','一个人演说和两方面订约，分量各异。两事相隔多久？|A speech by one man and a bilateral agreement carry different weight. How far apart are they?|一人の演説と双方が結んだ協定では重みが違う。どれほど間があるか。','现可展开按语，对读前后两次评论，看看各自以什么为据。|Open the notes to see what evidence Mao uses on each occasion.|注記を開き、二度の論評が何を根拠にしたかを比べる。']}},
 'v3-21':{title:'一百五十万人和一所夜校|A million and a half people, one night school|百五十万人と一校の夜学',
  prompt:'边区的数目一算，学堂应当多开。轮到本村，借得一处屋子，一天只好教一班。你挨家去问，排一排课，看看哪一家仍要落下。|The regional figures call for schools. Your village can borrow one room for one class a day. Ask the households, set a timetable and see who still has to stay away.|辺区の数字からすれば学校がいくつも要る。この村では部屋が一つ借りられ、一日に一組だけ教えられる。各戸を訪ねて予定を立て、誰が通えないかを確かめる。',
  model:true,
  board:{kind:'attendance'}},
 'v3-22':{title:'库房能撑几个年头|How long will the stores last?|倉の蓄えは何年もつか',
  prompt:'新开辟的地方，头一回发东西，四样都齐。假定以后买不进来，你替库房逐项找来路。织布的另存了一季原棉，试着只开织坊，接连翻两年账。|In a newly opened district the first issue is fully stocked. Suppose outside purchases stop. Find local suppliers. The weavers have one more season of raw cotton. Open just the mill and turn through two years.|新しく開いた地区で最初の配給には四品そろった。外から買えないと仮定して地元の調達先を探す。織物工房の手持ちの綿はあと一期分。工房だけを開いて二年分の帳面をめくる。',
  model:true,
  board:{kind:'stock',
   heading:'领用簿 · 四项|Requisitions · Four lines|支給簿・四品目',
   dates:['眼前|Now|現在','一年后|In a year|一年後','两年后|In two years|二年後'],
   goods:[
    ['原棉|Raw cotton|原綿','留地种棉|Plant cotton|綿を植える','库里没有新棉可发。|No fresh cotton to issue.|新しい綿を配れない。'],
    ['棉纱和布|Yarn and cloth|糸と布','办纺织坊|Set up spinning and weaving|紡織工房を開く','即便收了棉花，也还穿不上身。|Even a cotton crop cannot yet be worn.|綿が採れてもまだ着られない。'],
    ['铁|Iron|鉄','本地炼铁|Smelt iron locally|地元で製鉄する','修农具少了铁料。|No new iron for tool repairs.|農具の修理に鉄が足りない。'],
    ['纸|Paper|紙','开造纸坊|Start a paper mill|紙をすく','公文和账簿都须省纸。|Letters and ledgers must use less paper.|公文書も帳簿も紙を節約する。']
   ],
   note:'只计有没有来路，数目、成色还须查验。文中说陕甘宁边区决定两年自给，公营、私营和合作社都在内。|This counts sources. Quantity and quality still need checking. The region’s two-year goal included state, private and cooperative producers.|数えたのは調達先。量と質は別に調べる。陝甘寧辺区の二年で自給する目標には、公営、私営、協同組合を含む。'}},
 'v3-28':{title:'两个会，两本名册|Two meetings, two registers|二つの会議、二冊の名簿',
  prompt:'重庆，七月七日。新闻里头有两个会名，都以国民二字起头。先按本文把到会的人点清，再看蒋介石请这些人讨论的是哪个会。|Chongqing, 7 July. Two bodies with similar names appear in one report. Count those present, then identify the meeting Chiang wants them to discuss.|七月七日、重慶。よく似た名の会議が二つ、同じ記事に出てくる。出席者を数え、その人たちに蒋介石がどちらの会議を議論してほしいと述べたかを確かめる。',
  board:{kind:'delegates'}},
 'v3-23':{title:'晋察冀寄来的剪报|A clipping from Shanxi-Chahar-Hebei|晋察冀から来た切り抜き',
  prompt:'先替编辑部拟一句短评。游击队一天要搬几次家，顾得上生产么？再把一月二十八日的报道剪几条贴进稿里，看看短评要不要改。|Draft a first line for the paper. Can a guerrilla unit that moves several times a day produce its own supplies? Paste in evidence from the 28 January report, then reconsider your line.|一日に何度も移る遊撃隊に生産ができるか。まず短評を書き、一月二十八日の記事から切り抜きを添え、書き直す必要があるかを見る。',
  more:[
   [2,'荒地和伙耕|Plots and partners|荒れ地と共同耕作','小块荒地'],
   [3,'三个作坊|Three workshops|三つの工房','一个毡帽坊']
  ],
  board:{kind:'letter',
   clipping:true,heading:'张平凯的报道 · 记上年事|Zhang Pingkai on the previous year|張平凱の前年の報告',
   entries:[
    ['地从哪里来|Land|耕地','有的小块荒地也利用起来。缺人手的农民，同部队伙耕。|Small waste plots were put to use. Farmers short of hands worked jointly with the troops.|小さな荒れ地も使い、人手の足りない農家とは部隊が共同で耕した。'],
    ['第四区队的作坊|Workshops of the Fourth Detachment|第四区隊の工房','区队办了毡帽坊、油坊和面坊。|The unit ran a felt-hat shop, an oil mill and a flour mill.|フェルト帽の工房、搾油場、製粉所を開いた。'],
    ['二月到九月初|February to early September|二月から九月初め','据同一篇报道，这个区队还打了七十一次仗。|The same report credits this unit with seventy-one engagements.|同じ記事によると、この区隊は七十一回戦った。']
   ],
   claims:[
    ['动荡地方一概办不到|Impossible in any unsettled area|不安定な地区では一切無理','只要贴上一条办成的实事，原稿中的“一概”就得改动。|A single instance of production overturns a blanket denial.|実例が一つでもあれば「一切」という字句を改める必要がある。'],
    ['晋察冀有办成的例子|Some units there managed it|晋察冀には実例がある','把区队名字留下，读者才知道这话说到多大范围。|Keep the unit names to show the limits of the claim.|区隊名を残せば、どこまで言えるかが伝わる。'],
    ['各地都可照办|All units can do the same|どこでも同じようにできる','这几张剪报都从同一篇里来。另一个地方有无地、有无人合耕，尚未访过。|These are extracts from one report. Land and partners elsewhere remain to be investigated.|すべて一つの記事の抜粋だ。ほかの土地や共同耕作の相手はまだ調べていない。']
   ],
   reveal:'先前缺的是办成的凭据。文中举例来驳一概不能生产的说法。|What was missing was evidence of a success. Mao uses examples to challenge a blanket denial.|それまで欠けていたのは実績の裏づけだ。本文は実例を挙げて一律に不可能とする見方に反論した。'}},
 'v3-24':{title:'给“命运”添一个“两”字|One title, two possible futures|一つの題、二つの行方',
  prompt:'一九四五年四月，七大会场。发言人说别人已经写了一本书，我们也要写一本。把封面并放，再查两边各有哪些话真是作者自己说的。|At the Seventh Congress in April 1945 the speaker says someone has written a book and “we” must write one too. Set the two covers together. Whose own words do you actually have?|一九四五年四月の第七回党大会。ある人が本を書いたから、われわれも書こうという。表紙を並べ、どちらの著者の言葉が手元にあるかを確かめる。',
  externals:[
   ['v3-25',129,'次日的提议|Next day’s proposal|翌日の提案','一个由国民党'],
   ['v3-25',130,'次日的反驳|Next day’s rebuttal|翌日の反論','一手包办']
  ],
  more:[
   [19,'注一 · 书名|Note 1 · The book|注一・書名','中国之命运'],
   [20,'注二 · 报告|Note 2 · The report|注二・報告','联合政府']
  ],
  board:{kind:'pairing',
   heading:'七大开幕的两本书|Two books at the opening|開会の辞の二冊',
   sides:['中国之命运|China’s Destiny|中国の命運','两个中国之命运|Two possible destinies|二つの中国の命運'],
   lenses:[
    ['作者|Author|著者','注一指蒋介石一九四三年出版的书。|Note 1 identifies Chiang’s book of 1943.|注一が指すのは蒋介石の一九四三年の著書。','这是毛的开幕词。注二说他要写的那本书，指次日的报告《论联合政府》。|This is Mao’s opening speech. Note 2 identifies the promised book as the following day’s report, On Coalition Government.|毛の開会の辞。注二によれば書こうとする本とは翌日の報告「連合政府について」。','一个“两”字，给同一书名添了争论。开幕词和所预告的报告也要分清。|“Two” turns one title into a dispute. Keep the opening speech distinct from the report it announces.|「二つの」と添えたことで同じ題が論争を帯びる。開会の辞と予告された報告も区別したい。'],
    ['政权|Who governs?|政権','次日报告指责国民党一手包办国民大会。这是毛对对方主张的描述。|The next day Mao accuses the Kuomintang of managing the proposed National Assembly alone. This is his account of the other side.|翌日の報告は国民党が国民大会を独断で取り仕切ると批判する。毛による相手方の描写だ。','毛在会上主张由中共领导，发动群众。次日报告提出各党派及无党派代表组成临时联合政府。|Mao calls for popular mobilization under CCP leadership. His report then proposes a provisional coalition of party and non-party representatives.|毛は中共の指導下での民衆の動員を唱え、翌日は各党派と無党派の代表による臨時連合政府を提案する。','两项主张都经由毛的发言传到读者手里。不能把左页当蒋的原话。|Both positions reach us through Mao’s speeches. The left leaf is no verbatim statement by Chiang.|両方とも毛の発言を通して伝わる。左の欄を蒋の直接の言葉としては読めない。'],
    ['战后|After the war|戦後','毛说即使日本战败，分裂、贫弱的老中国仍可能留下来。|Even after Japan’s defeat a divided, impoverished old China could remain, Mao warns.|日本が敗れても分裂し貧しい古い中国が残りうると毛は警告する。','他把独立、自由、民主、统一、富强列作另一种前途。|His other prospect is a free, independent, democratic, united and prosperous China.|独立、自由、民主、統一、富強をもう一つの将来とした。','对日作战和战后政权，两件事在这次开幕词里同时摆上了台。|The war against Japan and the question of postwar power share the platform.|抗日戦争と戦後の政権の問題を同じ場で論じた。']
   ]}},
 'v3-26':{title:'散会后讲给谁听|Taking a story out of the hall|会場を出て誰に語るか',
  prompt:'散会以前，替代表记下三件办完的事。出了会场，乡亲听你讲起挖山的老头。顺着故事讲下去，把山、挖山的人和末了来帮忙的，各找一个着落。|Before the delegates leave, note the three things settled. Outside the hall, tell the villagers about an old man digging at two mountains. Follow the speech to see who digs, what stands in the way and who comes to help.|散会前に決まった三件を記す。会場の外で、村の人に山を掘る老人の話をする。山、掘る人、最後に助けに来た者を演説の中に探す。',
  board:{kind:'parable'}},
 'v3-27':{title:'标题和事情的先后|The order in the title and the order in time|表題の順と始まった順',
  prompt:'标题先讲军队生产，后提整风。抄年表的人顺手照这个次序排了。把表翻到正文，逐年核查。菱形记普遍展开那年。|The title puts army production first. A copyist has assigned the years in that order. Switch to the text and check the dates. A diamond marks the start of a widespread campaign.|表題で軍隊の生産が先に出るので、その順に年表に写した。本文に切り替えて一年ずつ確かめる。ひし形は広く始まった年だ。',
  externals:[
   ['v3-23',3,'第四区队的手工业|The Fourth Detachment’s workshops|第四区隊の手工業','一个毡帽坊']
  ],
  board:{kind:'sequence',
   heading:'延安 · 年表校样|Yan’an · Timeline proof|延安・年表の校正',
   keys:['照标题试排|Trial by title|表題順の仮置き','依正文校正|Check text|本文で直す'],
   times:['1942|1942|1942','1943|1943|1943','1944|1944|1944','1945|1945|1945'],
   rows:[
    ['生产运动|Production|生産運動',0,1],
    ['整风运动|Rectification|整風運動',1,0]
   ],
   entries:[
    ['标题先见生产，便把一九四二年给了它。拿第五段来核。|Giving the first year to production follows the title. Check paragraph five.|最初の年に生産を置いた。第五段落と照合する。','毛说先普遍开始的是整风。他说的开头年份，不能当作从前没人生产。|Mao dates widespread rectification first. That says nothing against earlier local production.|先に広く始まったのは整風と毛は記す。それ以前にも各地で生産はあった。'],
    ['照试排，整风到这年才开始。两行都有颜色，起头却颠倒了。|The draft dates rectification here. Both rows now show activity, but the starts are reversed.|仮置きではこの年が整風の始まり。両方に色はついたが始まりが逆だ。','生产运动普遍展开。文中把二者分别联到精神生活和物质生活上。|Production spreads. Mao links rectification to intellectual life and production to material life.|生産運動が広がった。整風を精神生活に、生産を物質生活に結びつけている。'],
    ['若只留这一年的表，已经看不出先后。|Keep only this year and the original order disappears.|この年だけを残すと先後は分からない。','这年晋察冀有区队办作坊。另篇列过实情，别把个别区队的开工年填作全区起点。|A detachment ran workshops in Shanxi-Chahar-Hebei this year. One unit’s example cannot date the whole campaign.|この年、晋察冀で工房を開いた区隊がある。一隊の事例を全体の始まりとはできない。'],
    ['文章写在四月。标题突出眼前的供给困难，试排却拿它当了年表。|Written in April. The title stresses the pressing supply problem. The draft mistakes it for a chronology.|四月の文章は目前の補給問題を表題に掲げた。それをそのまま年表に写していた。','九十多万人的供给摆在前面。两个起始年份要到后面才读得到。|Supplying over 900,000 troops comes first in the discussion. The two starting years appear later.|九十万人余りへの補給をまず論じ、二つの開始年は後から出てくる。']
   ]}},
 'v3-29':{title:'托人带给谁的话|Which Americans should hear this?|米国の誰に伝えるのか',
  prompt:'回国的客人已收拾好行李。试把六月托他们带的话和七月的评论分别写上收件人。批评所指的人、受托的人和文章要争取的人，能写成一个名字么？|Two visitors are ready to leave for home. Address the June message they were asked to carry and the July commentary. Can the target, the messenger and the audience share one name?|帰国する客が荷造りを終えた。六月に託された伝言と七月の論評に宛名を入れる。批判の対象、使いの人、訴えたい相手は同じだろうか。',
  board:{kind:'contact',
   face:'wire',
   heading:'两件稿子 · 试写收件人|Two texts · Address the envelopes|二つの文章・宛名書き',
   names:['六月 · 送行的话|June · Farewell|六月・見送りの言葉','七月 · 新华社评论|July · News commentary|七月・新華社の論評'],
   business:['回国的两人|Two visitors|帰国する二人','大使及决策者|Ambassador and policymakers|大使と政策決定者','美国人民|American public|米国の人々'],
   rows:[
    [
     ['当面听话的人|Heard it in person|その場で聞いた人','闭幕词说前一天有两个美国人要回国。毛托他们带话，没有把他们的职务写出来。|The closing address mentions two Americans going home the day before. Mao entrusted them with a message and did not give their positions.|閉会の辞は前日帰国する米国人二人に伝言を託したと語る。二人の役職は記していない。'],
     ['请转告|For onward delivery|取り次ぎを依頼','要转告的是美国政府中定政策的人。赫尔利在这段话里被点名，原话中托带的对象比大使一个人广。|The message goes to those who set US policy. Hurley is named, but the intended recipients extend beyond the ambassador.|伝言は米政府の政策を決める人々へ。ハーレーも名指しされるが大使一人に限らない。'],
     ['先把人分开|Distinctions first|まず区別する','毛把美国人民同政府分开，又把普通工作人员同决策者分开。又说明，为着打日本，订了条约可以到解放区。|Mao distinguishes the public from the government and staff from policymakers. He allows an exception for entry into liberated areas to fight Japan under a prior agreement.|政府と人々、職員と政策決定者を分けている。日本と戦うためにあらかじめ条約を結べば解放区に入れるとの例外も設けた。']
    ],
    [
     ['未见托付|No new commission|依頼の記載なし','七月这篇由新华社发出。六月的送行话不能证明七月又托了这两人。|This July piece went through Xinhua. The June conversation is no evidence of another errand.|七月は新華社の論評。六月の伝言から二度目もこの二人に託したとは言えない。'],
     ['被批评的政策|Policy under attack|批判された政策','赫尔利在开头出现，毛批评他所代表的对华政策。文章到结尾另有要说话的对象。|Hurley appears in the opening as the face of a policy towards China that Mao attacks. The closing lines address a wider public.|冒頭でハーレーを名指しし、彼の代表する対中政策を批判した。結びでは別の人々に向けている。'],
     ['末尾的听众|The final audience|結びの聞き手','评论说美国一部分舆论已有异议，希望美国人民认识危险。对政策何时会改，文章说还不能断定。|The piece notes dissent in part of the American press and calls on the public to see the danger. It gives no date for a change in policy.|米国世論の一部に異論があると記し、米国の人々に危険を知ってほしいと訴える。政策転換の時期は断じていない。']
    ]
   ]}},
 'v3-30':{title:'换一个收报人|Change the addressee|宛先を替える',
  prompt:'电报只剩下一行国名，收报人一行磨掉了。把福斯特和赫尔利的名字轮流填上，拿七月里两件事试一试。|Only the country survives on a telegram. The recipient’s line has rubbed away. Try Foster and Hurley in turn against the two events in July.|電報には国名だけが残り宛名が擦れて消えた。フォスターとハーレーを順に入れて七月の二つの出来事と照合する。',
  model:true,
  more:[
   [0,'电报抬头|Cable heading|電報の宛名','福斯特同志'],
   [3,'注一 · 解散和重建|Note 1 · Dissolution and return|注一・解散と再建','重建美国共产党']
  ],
  board:{kind:'contact',
   face:'wire',
   heading:'美国 · 收报栏|United States · Addressee|米国・宛名欄',
   names:['福斯特和美共中央|Foster and the CPUSA leadership|フォスターと米共産党中央委員会','驻华大使赫尔利|Ambassador Hurley|駐華大使ハーレー'],
   business:['恢复美国共产党|Restoring the US Communist Party|米共産党の再建','美国的对华政策|US policy towards China|米国の対中政策'],
   rows:[
    [
     ['七月二十九日贺电|Greetings of 29 July|七月二十九日の祝電','注一说白劳德主持解散美国共产党、另组政治协会。福斯特反对，七月特别代表大会决定重建。电文里的投降主义是毛对白劳德路线的批评。|Note 1 recounts Browder’s dissolution of the party and creation of a political association. Foster opposed him. The July convention restored the party. Mao’s charge of capitulation targets Browder’s line.|注一ではブラウダーが党を解散して政治協会を作り、フォスターが反対した。七月の特別大会で再建を決めた。電文が投降主義と批判したのはブラウダーの路線だ。'],
     ['同一话题，另有听众|Same issue, different audience|同じ話題、別の聞き手','贺电也谈对华政策，说美国资本集团干预中国。挨批评的人和收贺电的人却相去甚远。|The cable too discusses policy towards China. It accuses US capital interests of interference. The people being criticized are distinct from those being congratulated.|祝電も対中政策に触れ、米国の資本家集団による干渉を非難する。批判を受ける側と祝電を受ける側は違う。']
    ],
    [
     ['贺词对不上|A misplaced greeting|祝意が合わない','政治协会的特别会议与驻华使馆不是一个机关。电头上列的是福斯特和美共中央。|The political association’s convention and the embassy were separate bodies. The cable names Foster and the party’s Central Committee.|政治協会の特別会議と大使館は別の機関だ。電報の宛名はフォスターと党中央委員会。'],
     ['找对了前文的人|Right person, earlier text|前の文章の人物','七月十二日的评论批评赫尔利所代表的政策。那篇是发给报界的评论，并非给大使的私人电报。|The 12 July commentary attacks the policy Hurley represents. It was a public article, not a personal cable to the ambassador.|七月十二日の論評はハーレーの代表する政策を批判した。大使への私信ではなく公の論評だった。']
    ]
   ]}},
 'v3-31':{title:'翻过卷末的四天|Four days between volumes|巻をまたぐ四日間',
  prompt:'把日历夹在两卷中间。从八月九日逐日翻过，查一查延安的文章和当日的外交文件。这里按文件日期排，没有假定延安当日就收到了外电。|Slip a calendar between the volumes. Turn from 9 August to the 13th. The Yan’an texts and diplomatic papers appear by document date. We do not know when news reached Yan’an.|二巻の間に暦を挟み、八月九日から十三日までめくる。延安の文章と外交文書を日付で並べた。延安に同日届いたという意味ではない。',
  references:[
   ['日本国会图书馆 · 一九四五年八月年表|National Diet Library · August 1945|国立国会図書館・一九四五年八月の年表','https://www.ndl.go.jp/constitution/etc/history01.html'],
   ['八月十日日方照会|Japan’s note of 10 August|八月十日の日本側申入れ','https://www.ndl.go.jp/constitution/shiryo/01/010/010tx.html'],
   ['八月十一日盟国答复|Allied reply of 11 August|八月十一日の連合国側回答','https://history.state.gov/historicaldocuments/frus1945v06/d412']
  ],
  board:{kind:'dateline',
   chronicle:true,
   heading:'一九四五年八月|August 1945|一九四五年八月',
   dates:[
    ['9日|9 Aug|9日','延安发表声明。同日长崎遭原子弹轰炸。|A statement in Yan’an. An atomic bomb falls on Nagasaki that day.|延安で声明。同じ日、長崎に原爆が投下された。'],
    ['10日|10 Aug|10日','日本政府经中立国转话。|Japan communicates through neutral states.|日本政府が中立国を通じ申し入れた。'],
    ['11日|11 Aug|11日','盟国作答。|The Allies reply.|連合国側が回答した。'],
    ['12日|12 Aug|12日','这组文件今天没有增补。再读昨日的回文，留心日方在等什么。|No new item in this selection. Reread yesterday’s reply for the issue still in dispute.|この資料には今日付の追記がない。前日の回答から何が争点かを読む。'],
    ['13日|13 Aug|13日','翻开第四卷。延安干部会议。|Volume IV opens. A meeting of cadres in Yan’an.|第四巻へ。延安の幹部会議。']
   ],
   cables:[
    [0,'卷三声明|Statement|第三巻の声明','苏联八日宣战。九日毛说，对日战争的时间将大大缩短。|The USSR declared war on the 8th. On the 9th Mao says this will greatly shorten the war with Japan.|八日にソ連が宣戦。九日、毛は対日戦争が大幅に短くなると述べた。','“将”字还在。长崎的事情没有写进这篇声明。|The verb points forward. The statement contains no account of Nagasaki.|まだ見通しの段階だ。長崎についてこの声明には記述がない。'],
    [1,'日本的照会|Japanese note|日本の申入れ','日本表示愿接受波茨坦公告，附有不损及天皇统治权的谅解。|Japan offers to accept the Potsdam terms on the understanding that the Emperor’s sovereign prerogatives will stand.|日本は天皇の統治大権を損なわないとの了解の下で、ポツダム宣言受諾の用意を伝えた。','发出一项附有条件的答复，还等着对方回话。|A qualified answer still awaits a reply.|条件をつけた回答で、相手の返事を待つ。'],
    [2,'盟国答复|Allied reply|連合国の回答','以美国国务卿贝尔纳斯名义发出的答复说，投降后天皇和日本政府的统治权将受盟军最高司令官制约。|The reply in Secretary of State Byrnes’s name subjects the Emperor’s and government’s authority after surrender to the Supreme Commander for the Allied Powers.|バーンズ米国務長官名の回答は、降伏後の天皇と日本政府の統治権限が連合国最高司令官の制限下に置かれるとした。','这封回文所定的是降伏后的权力关系。日本最后的答复还不在夹页里。|The reply deals with authority after surrender. Japan’s final answer is outside this packet.|回答は降伏後の権限について述べた。日本の最終回答はこの挟み込みにはない。'],
    [4,'卷四讲演|Address|第四巻の演説','十三日，毛称日本投降大势已定，作为历史阶段的抗战已经过去。|On the 13th Mao regards Japanese surrender as assured and the War of Resistance as a stage already past.|十三日、毛は日本の降伏は大勢が決し、歴史の一段階として抗戦は過ぎたと語った。','“大势已定”是十三日的判断。把它读成当天已办完受降手续，就多读了一层。|“Assured” is a judgement on the 13th. It does not record completed surrender formalities.|「大勢が決した」は十三日の判断だ。降伏の手続きがその日に済んだという記録ではない。']
   ],
   future:'先留下空白。翻过日期，才有这一纸文字。|Leave this space blank until the document’s date.|その日が来るまで空欄にしておく。'}},
} // end of volume 3
