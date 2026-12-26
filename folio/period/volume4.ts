import type {Book} from './format'
export const volume4:Book={
 'v4-01':{title:'桃树边的三笔账|Three entries under a peach tree|桃の木の下の三つの勘定',
  prompt:'八月十三日，延安。你把讲演里的一棵桃树画在笔记上，栽树、浇水、摘桃各记一笔。等讲到上海和铁路沿线，翻页看看，出过力的人究竟能摘到几颗。|Yan’an, 13 August. Sketch the peach tree in your notes on the speech. Mark planting, watering and picking. When the speaker reaches Shanghai and the railway towns, turn the page. Who can reach the fruit?|八月十三日、延安。演説に出てくる桃の木を手帳に描き、植える、水をやる、実をもぐと書き込む。上海や鉄道沿線の話になったらページをめくる。働いた人の手にどれだけ届くだろう。',
  externals:[
   ['v3-31',0,'四天前的预计|Four days earlier|四日前の見通し','时间将大大缩短']
  ],
  more:[
   [9,'三批桃子的去向|Three batches of peaches|三組の桃の行方','但是，胜利果实究竟落到谁手']
  ],
  board:{kind:'peach'}},
 'v4-02':{title:'同一处受降点|Two orders for the same town|同じ町に届く二つの命令',
  prompt:'假定你在一座日军占领的小城当差。把延安、重庆两头的文件叠上去，再往城门、车站、公署各走一趟。纸上准谁接管，谁又得停在原地？|Imagine working in a Japanese-occupied town. Lay the Yan’an and Chongqing instructions over its plan. Visit the gate, the station and the county office. Who may take over on paper, and who must wait?|日本軍が占領する町で働いているとする。延安と重慶の指示を重ね、城門、駅、県公署を回る。書類の上で誰が接収でき、誰が待機を命じられたか。',
  model:true,
  externals:[
   ['v4-03',1,'重庆广播的两则消息|Two dispatches from Chongqing|重慶放送の二つの消息','驻防待命']
  ],
  more:[
   [5,'注一 · 朱德命令全文|Note 1 · Zhu De’s order|注一・朱徳の命令全文','向其附近各城镇交通要道']
  ],
  references:[['日本国会图书馆 · 八月日表|National Diet Library · August calendar|国立国会図書館・八月の年表','https://www.ndl.go.jp/constitution/etc/history01.html'],['美国国家档案馆 · 投降书|US National Archives · Instrument of Surrender|米国国立公文書館・降伏文書','https://www.archives.gov/milestone-documents/surrender-of-japan']],
  board:{kind:'handover'}},
 'v4-03':{title:'先查收报人|Check the address first|宛先を先に見る',
  prompt:'重庆电台接连播了两条消息。替延安总部查一查两道命令各给谁，再按日期翻朱德给蒋介石的两封电报。到十六日，投降二字已说到哪一步？|Two reports come over Chongqing radio. For Yan’an headquarters, check whom each order addresses. Then read both of Zhu De’s cables to Chiang. By the 16th, what has surrender meant in practice?|重慶の放送が伝えた二件の命令の宛先を調べ、朱徳が蒋介石に送った二通の電報を日付順に開く。十六日、降伏はどこまで進んでいたか。',
  more:[
   [7,'第二电的受降要求|Second cable · Receiving surrender|第二電の接収要求','有权根据波茨坦公告']
  ],
  board:{kind:'dateline',
   chronicle:true,
   heading:'八月 · 广播和电报|August · Broadcast and cables|八月・放送と電報',
   dates:[
    ['11日|11 Aug|11日','重庆发令，据十三日电转引。|Orders from Chongqing, as quoted on the 13th.|重慶の命令。十三日電による。'],
    ['13日|13 Aug|13日','延安第一次复电。|First reply from Yan’an.|延安から最初の返電。'],
    ['16日|16 Aug|16日','朱德再电，要求答复。|Zhu De cables again, asking for an answer.|朱徳が再度電報を送り、回答を求めた。']
   ],
   cables:[
    [0,'待命|Stand by|待機','收报人是第十八集团军。所属部队应就地驻防待命。|To the Eighteenth Group Army. Its units are to stand by where they are.|宛先は第十八集団軍。所属部隊はその場に駐屯して待機する。','同一天还有一电。别把这个收报人照抄过去。|There is another message the same day. Check the recipient before copying.|同じ日にもう一通ある。宛名はそのまま写せない。'],
    [0,'推进|Advance|前進','收报人写各战区将士。广播说依既定计划与命令积极推进。|To officers and men of the various war zones. Advance according to existing plans and orders.|各戦区の将兵宛て。既定の計画と命令に従い積極的に前進せよと伝えた。','把收报人补齐，才看出同一天两种待遇。|Filling in the addresses brings out the different treatment on one day.|宛先を補うと、同じ日の扱いの差が見えてくる。'],
    [1,'第一电|First reply|第一電','朱德提出两道命令互相矛盾，指出日军尚在作战。|Zhu De calls the two orders contradictory and says the Japanese forces are still fighting.|朱徳は両命令が矛盾し、日本軍はなお戦っていると述べた。','这里是朱德对两则消息的解释。电报还没写到日本宣布投降以后。|This is Zhu De’s reading of the broadcasts. It predates the Japanese surrender announcement.|二つの放送に対する朱徳の解釈だ。日本の降伏発表より前の電報である。'],
    [2,'第二电|Second reply|第二電','十六日，朱德承认日方已宣布投降，又说尚未签字。|On the 16th Zhu De notes the announcement but says the instrument has yet to be signed.|十六日、朱徳は降伏の表明に触れたうえで、まだ調印は済んでいないと述べる。','他据此再次反对原地待命，又要求参与受降。电报中的请求还在等复。|On that basis he again opposes standing by and seeks a role in accepting surrender. His requests await a reply.|これを根拠に再び待機に反対し、降伏の受け入れへの参加を求めた。要求は返事待ちだ。']
   ],
   future:'收报簿先留空。把日历翻到这封电报写成的那一天。|Keep the entry open until the telegram’s date.|電報が書かれた日まで空けておく。'}},
 'v4-04':{title:'从记者招待会到社论|From the press room to the editorial desk|記者会見から論評まで',
  prompt:'你给报馆校样。三句话都同蒋介石有关，排成一整段引语就出了差错。查发话人、场合和日期，再给每一条归档。|Proof a paper for the press. All three lines concern Chiang, but setting them as one quotation changes the story. Check speaker, occasion and date before filing each line.|新聞の校正をする。三つとも蒋介石に関係するが、一続きの引用にすると誤りになる。話者と場面と日付を確かめて分ける。',
  board:{kind:'sorting',
   heading:'重庆与延安 · 八月|Chongqing and Yan’an · August|重慶と延安・八月',
   bins:['军令|Order|軍令','记者招待会|Press conference|記者会見','新华社评论|Xinhua comment|新華社論評'],
   clues:['不服从委员长的命令，就是人民的公敌。|Those who disobey the Generalissimo are enemies of the people.|委員長の命令に背く者は人民の公敵。','第十八集团军所属部队留在原地等候命令。|Units of the Eighteenth Group Army are to stay where they are and await orders.|第十八集団軍の部隊は現地にとどまり命令を待つ。','这是发出全面内战的信号。|This signals all-out civil war.|全面内戦の合図が出された。'],
   notes:[
    [1,'公敌|Public enemy|公敵','八月十五日下午，地点是重庆。发言人说明在他看来违令者算什么人。|In Chongqing on the afternoon of 15 August the spokesman characterizes those who disobey.|八月十五日午後の重慶。命令に背いた者をどう見るかという発言人の言葉だ。'],
    [0,'原地|In place|現地','十一日命令，十三日朱德复电引出原句。|The 11 August order is quoted in Zhu De’s reply of the 13th.|十一日の命令。十三日付の朱徳の返電に原文が引かれている。'],
    [2,'信号|Signal|合図','十六日评论开头换了发话人，文中明写新华社记者说。|The speaker changes in the 16 August commentary. The text introduces a Xinhua correspondent.|十六日の論評ではここで話者が交代し、新華社記者の言葉と明記される。']
   ],
   result:'要是把引号一路排到底，就成了发言人自己宣布全面内战。这里下判断的是评论者。|A single quotation would make the spokesman announce a civil war himself. That conclusion belongs to the commentator.|引用符を最後まで延ばすと、発言人自らが全面内戦を宣言したことになる。そう判断したのは論評の筆者だ。'}},
 'v4-05':{title:'往重庆去以前|Before leaving for Chongqing|重慶へ向かう前に',
  prompt:'八月二十六日，去重庆的几个人还未动身。把党内通知里的预料逐条封起。到十月开封，先查签在纸上的话，再查还在谈的事情。|26 August. The delegation has yet to leave. Seal away each expectation in the Party circular. Open the packet in October, separating what was agreed on paper from what is still under negotiation.|八月二十六日、重慶への一行はまだ出発前だ。党内通知の見通しを一つずつ封じる。十月になったら開き、書面の合意と交渉の続く問題を調べる。',
  externals:[
   ['v4-06',12,'注二 · 战役始末|Note 2 · Dates of the battle|注二・戦闘の期間','九月十日至十月十二日'],
   ['v4-06',1,'报告举的上党战事|The fighting at Shangdang|報告に出てくる上党の戦闘','山西的上党区']
  ],
  board:{kind:'files',
   heading:'赴渝以前 · 回延安以后|Before departure and on return|出発前と帰着後',
   columns:['八月 · 估计|August · Outlook|八月・予測','拆看十月报告|Open October report|十月の報告を開く'],
   papers:[
    ['避免内战|Averting war|内戦回避','毛泽东、周恩来、王若飞将去重庆。通知说内战的图谋有可能受挫。|Mao Zedong, Zhou Enlai and Wang Ruofei are to go to Chongqing. The circular sees a chance to thwart plans for war.|毛沢東、周恩来、王若飛が重慶へ。内戦の企てを挫ける可能性があると見た。','毛说谈了四十三天，避免内战、和平合作已写成协议。|Mao reports that after forty-three days avoiding civil war and cooperating for peace are in the agreement.|四十三日間の交渉で内戦回避と平和的協力を合意に書き込んだと毛は報告した。'],
    ['解放区和军队|Territory and troops|解放区と軍隊','通知料定国民党会要求缩小解放区、裁减军队，准备有限度地让步。|The circular anticipates demands for smaller liberated areas and fewer troops, and prepares for limited concessions.|解放区の縮小と軍の削減を要求されると予想し、限度を設けて譲歩する用意をした。','报告说解放区问题没有解决，军队问题实际上也未解决。|The report calls the status of the areas unresolved and the troop question effectively unsettled too.|報告では解放区の問題は未解決で、軍の問題も事実上解決していない。'],
    ['和平局面|Peace in practice|平和の実現','假如合作局面出现，中共就要学会合法斗争的办法。|If cooperation follows, the CCP must learn to conduct its struggle by legal means.|協力が実現すれば、中共は合法的に闘う方法を学ぶ必要があるとした。','毛举上党的战事。十月十日签字时，仗还没打完。按报告注二，战役十二日结束，报告是十七日作的。|Mao cites Shangdang. Fighting continued on 10 October when the agreement was signed. Note 2 dates the end of the battle to the 12th. Mao spoke on the 17th.|上党の戦闘を挙げた。十月十日の調印時には戦闘が続いていた。注二によれば戦闘の終結は十二日。報告は十七日だ。']
   ],
   finding:'同一趟谈判，有的写进了协议，有的还在谈，有的约定还等人去办。|One negotiation produced agreements, outstanding questions and undertakings still awaiting execution.|一度の交渉でも、合意したこと、まだ協議中のこと、実行を待つことが分かれる。'}},
 'v4-08':{title:'村里减租，城里开工|Rent in the village, a mill in town|村の小作料、町の工場',
  prompt:'乡里要查减租，城里有座厂子等着开工。假定两件事都由你经手。先拿一纸任命去，再把当地做过这件事的人请来。|Rents need checking in the village. A mill in town is waiting to reopen. Suppose you have both jobs. Try acting on your appointment alone, then ask people who know the work.|村では減租の点検、町では工場の再開が待っている。両方を引き受けたとしよう。辞令だけを手に出かけ、次に地元の経験者に声をかける。',
  model:true,
  board:{kind:'contact',
   heading:'两处交接|Two handovers|二か所の引き継ぎ',
   face:'mill',
   names:['田租|Rent|小作料','机器和工账|Machines and pay|機械と賃金台帳'],
   business:['只带任命书|Appointment alone|辞令だけ','请佃户来|Invite tenants|小作人を招く','请原厂师傅来|Invite mill hands|前からの職人を招く'],
   rows:[
    [
     ['布告贴得出|Order posted|布告は貼れる','纸上可以规定减多少。佃户没开口，谁家仍暗中照旧交，还查不出。|You can post a rate. Without the tenants’ accounts, concealed payments at the old rate may go undetected.|減額は書ける。小作人に聞かなければ裏で以前どおり払っている家は見えない。'],
     ['谁交过租，谁来议|Payers at the table|納める人が話し合う','照通知的主张，佃户自己争取减租，组织农会。此时还讲减租，田的所有权另是一件事。|The circular calls for tenants to press for cuts and organize associations. A rent cut still leaves land ownership a separate question.|通知は小作人自身が減租を求め農会に集まることを促す。この時点の減租と土地所有権の移転は別だ。'],
     ['少了交租人|The tenant is missing|納める人がいない','师傅若不在本村租种，厂里工账再熟，也说不出这笔租是怎样交的。|A mill hand who rents no local plot may know payrolls and still know nothing about this payment.|村で借地していない職人は賃金台帳に詳しくても、この小作料の払い方は分からない。']
    ],
    [
     ['有了名义|Authority on paper|名目はついた','接收厂子的人可以开门，哪一架机子带病，哪一道工序缺人，还得找经手的人问。|You can unlock the gate. Ask the last shift which machines need repairs and where workers are missing.|門は開けられる。機械の故障や人手の足りない工程は使っていた人に聞く必要がある。'],
     ['先问做过什么|Ask about experience|経験を聞く','租过田也可能进过厂。只凭佃农二字，既不能断定他会开机，也不能断定他不会。|A tenant may also have worked at the mill. The label alone tells you nothing about machine skills.|小作をしながら工場で働いた人もいる。肩書だけで機械を扱えるかは決まらない。'],
     ['向行家学|Learn from the staff|経験者に学ぶ','懂机器的可教人开工，懂工账的可接着理账。通知要求党员同现有的技术和管理人才合作。|Machinists can teach others and bookkeepers continue the accounts. The circular asks Party members to work with existing technical and managerial staff.|機械の腕がある人が教え、帳面を知る人は記帳を続ける。通知は党員に地元の技術者や管理者との協力を求めた。']
    ]
   ]}},
 'v4-09':{title:'来年的工数|A year’s work, the same pair of hands|来年の仕事と人手',
  prompt:'十二月里替村里排明年的工。借来一头牛，只能在三天里挑一天用。查租的会也要在这几天开。两本簿子合起来看，哪一天有人赶两处？|In December, plan next year’s labour. The village can borrow an ox for one of three days. Rent accounts must be checked in the same period. Compare the two lists for double bookings.|暮れに来年の仕事を割り振る。村で牛を借りられるのは三日のうち一日。減租を点検する会合も同じ三日間だ。帳面を合わせて掛け持ちを探す。',
  model:true,
  board:{kind:'shifts'}},
 'v4-10':{title:'四十万人以上|Feeding at least 400,000|四十万人以上の食糧',
  prompt:'年关将到，东北和热河要算来年的账。先分清已经来了多少人、一年内估计有多少人脱产。单算三十天口粮，再问其中多少能靠自己种出来。|At year’s end draw up a budget for the Northeast and Rehe. Separate the people who have arrived from the forecast for a year ahead. Calculate thirty days of grain and vary the share they can grow.|年の瀬に東北と熱河の来年の勘定をする。すでに到着した人数と一年内に生産を離れる見込みの人数を分け、三十日分の食糧とその自給分を計算する。',
  model:true,
  board:{kind:'mouths'}},
 'v4-11':{title:'两张桌上的“妥协”|Two negotiations called compromise|二つの席でいう妥協',
  prompt:'一九四六年四月，这三条意见只在中央一部分人手里传阅。两桌都说妥协。先看哪几方在谈，再看几国政府订了协议，各国国内的争论是不是也跟着了结。|In April 1946 only a few of the central leadership saw this paper. Both tables speak of compromise. Check who is talking at each. Would an agreement between governments also settle disputes at home?|一九四六年四月、この三項目は中央の一部の人の間で回覧された。どちらの席でも妥協という。誰が話し合い、政府間の合意で国内の争いも収まるのかを見比べる。',
  more:[[3,'篇末说明 · 传阅与印发|Editorial note · Circulation|文末の解説・回覧と印刷配布','只在中共中央一部分领导同志中间传阅过']],
  board:{kind:'pairing',
   heading:'一九四六年四月 · 两张桌子|April 1946 · Two tables|一九四六年四月・二つの席',
   sides:['各国政府之间|Between governments|各国政府の間','一国内部|Within a country|一国内部'],
   lenses:[
    ['双方|Parties|当事者','一边列美、英、法，一边列苏联。|The US, Britain and France on one side, the Soviet Union on the other.|一方が米英仏、もう一方がソ連。','文中改说各国人民及各自国内的反动力量。|The paper turns to the people of each country and the forces it calls reactionary at home.|各国の人民と、国内で本文が反動勢力と呼ぶ相手に移る。','同一个字眼，两桌已经换了人。|The word stays. The participants change.|言葉は同じでも、向き合う人が替わった。'],
    ['交涉|What is at issue?|交渉の中身','作者把妥协解释为经过和平协商达成协议。|Mao defines compromise here as reaching agreement by peaceful consultation.|ここでは平和な協議によって合意に達することを妥協と呼ぶ。','他又说政府间有了妥协，各国人民仍按不同情况进行不同斗争。|He expects the people of each country to continue their own struggles under varying conditions even after such an agreement.|政府間で妥協しても各国の人々は事情に応じて異なる闘いを続けるとした。','把第一条的意思直搬到第三条，就好像几国政府替本国各方议定了一切。|Reading the first into the third would let an international agreement settle every domestic question by implication.|第一項の意味を第三項へ移せば、政府間の合意だけで国内の問題まで片づいたようになる。'],
    ['期限|When?|時期','几年，十几年，或者更久。作者预料会达成，未定年月。|A few years, a decade or more, perhaps longer. Mao expects agreement but sets no date.|数年、十数年、あるいはもっと先。合意を見込むが日付はない。','各国有各国的情形。没有一张各地同日收场的日历。|Domestic conditions differ. No common end date is set.|国ごとに事情が違い、終わりの日をそろえていない。','这一页写的是战后初期对将来的估计。不能由此断定条约已经签好。|These are early postwar expectations. They record no signed treaty.|戦後間もない将来の見通しで、調印済みの条約を記したものではない。']
   ]}},
 'v4-12':{title:'一月的协定，七月的布匹|A January truce and cloth in July|一月の停戦協定と七月の布',
  prompt:'一月协定已经登报。你替村里排工，把收粮、种棉、纺纱、织布一样样接起来。翻到七月二十日，看原来省下的那道工，到底省得省不得。|The January truce is in the papers. Plan village work from grain and cotton to yarn and cloth. Omit one stage, turn to 20 July and see what the village must still provide.|一月の停戦協定が新聞に載った。穀物の収穫から綿作、糸紡ぎ、機織りまで村の仕事を配る。一つ省いて七月二十日を開き、その仕事を省けたかを見る。',
  model:true,
  more:[
   [7,'注一 · 停战日期|Note 1 · The ceasefire dates|注一・停戦の日付','一月十三日午夜']
  ],
  board:{kind:'loom'}},
 'v4-15':{title:'给“调解”加上引号|Two marks around “mediation”|「調停」を括弧に入れる',
  prompt:'采访稿到报馆，标题只排出美国调解几个字。先把斯蒂尔的问题补上，再换毛泽东答话里的口气。引号跟着谁的判断走？|A draft headline reads US mediation. Add the question the reporter put to Mao, then try Mao’s wording. Whose judgement do the quotation marks convey?|取材原稿が届いた。見出しには米国の調停とだけある。記者の質問を入れ、毛沢東の答えの語調に替える。かぎ括弧は誰の判断を示すか。',
  board:{kind:'press',
   heading:'九月二十九日 · 标题校样|29 September · Headline proof|九月二十九日・見出しの校正',
   type:['给调解加引号|Quote “mediation”|調停を括る','补上失败与否|Ask about failure|失敗を問う'],
   editions:[
    ['美国调解中国内战|US mediates China’s civil war|米国が中国内戦を調停','先把调解当作题目。采访中连这一名称也有争论。|Mediation is taken for granted in this heading. The interview disputes the term itself.|調停という名目をそのまま置いた。会談ではこの呼び方自体が争点になる。'],
    ['美国“调解”中国内战|US “mediation” in China’s civil war|中国内戦での米国の「調停」','答话把美国援蒋和所谓调解放在一处。引号留给答话人的怀疑。|Mao places US aid to Chiang alongside what he calls its supposed mediation. The quotation marks carry his doubt.|毛は米国の蒋介石援助といわゆる調停を並べる。括弧にはその疑いが込められる。'],
    ['美国调解中国内战失败了吗？|Has US mediation failed in China?|米国の調停は失敗したか','这最接近记者第一问。斯蒂尔还追问，若政策照旧，结局如何。|This is close to Steele’s first question. He also asks what would follow if the policy continued.|記者の最初の問いに近い。さらにこの政策を続ければどうなるかと聞いた。'],
    ['美国“调解”中国内战失败了吗？|Has US “mediation” failed in China?|米国の「調停」は失敗したか','问句借了记者的，引号借了答者的。题目可这样编，不能把两样都算成斯蒂尔的原话。|The question borrows from the reporter, the quotation marks from the reply. This composite headline cannot be printed as Steele’s words.|問いは記者から、括弧は答えから借りた。見出しにはできても、記者本人の発言としては載せられない。']
   ]}},
 'v4-13':{title:'把记者的问话装回去|Put the reporter’s question back|記者の問いを戻す',
  prompt:'一九四六年八月，延安。采访稿里若只留纸老虎三个字，读者会把这句话当成什么意思？沿着答语划两道线，再翻出斯特朗的问句。|Yan’an, August 1946. What might a reader take away if only “paper tiger” survived the interview? Mark the answers about killing and about winning, then bring back Strong’s question.|一九四六年八月、延安。記事に「張り子の虎」とだけ残したら、読者はどう受け取るだろう。答えの殺傷と勝敗に線を引き、ストロングの問いを戻す。',
  more:[
   [19,'长远的观点|The long view|長期の視点','从长远的观点']
  ],
  board:{kind:'underlines',
   heading:'斯特朗的访问|Strong’s interview|ストロングの取材',
   lines:[
    [18,'比方|Metaphor|比喩','纸老虎|paper tiger|張り子の虎','前半答的是用什么吓人。只读到这句，下一层意思全漏掉了。|Here Mao is talking about intimidation. Stopping here loses the next distinction.|ここでは何で人を脅すかを語った。この一節だけではその先の区別が落ちる。'],
    [18,'杀伤|Killing|殺傷','大规模屠杀|mass slaughter|大量殺戮','毛在同一段里明说原子弹可以大规模杀人。|In the same paragraph Mao explicitly acknowledges the bomb’s capacity for mass killing.|同じ段落で原爆が大量殺傷の兵器だとはっきり述べた。'],
    [18,'胜负|Outcome|勝敗','决定战争胜败的是人民|the outcome of a war is decided by the people|戦争の勝敗を決めるのは人民','答话到此换了题目，讲的是以后谁能赢。|Mao now turns to who will prevail in the long run.|ここから問うのは、結局誰が勝つかだ。']
   ],
   sides:[
    [17,'记者问了哪里|The places named|記者が挙げた場所','斯特朗说的是假如从冰岛、冲绳、中国的基地轰炸苏联。问句中的假如，不可写成已经发生的战报。|Strong asks what if bases in Iceland, Okinawa and China are used to bomb the Soviet Union. This is a hypothetical question, not news of an attack.|アイスランド、沖縄、中国の基地からソ連を爆撃したら、という仮定だ。実際の空襲を伝える記事ではない。'],
    [19,'答话往下说|The next paragraph|答えの続き','往下读见“从长远的观点”。这一时间尺度，才是他把比方推及别处的根据。|The next paragraph explicitly takes the long view. That horizon underlies the wider analogy.|次の段落で長い目で見ると明言する。この時間の幅が比喩を広げる根拠となる。']
   ],
   context:'把问句放回去|Restore the question|問いを戻す'}},
 'v4-14':{title:'报上得失的地名|Town names in the news|戦報に並んだ町の名',
  prompt:'给报馆抄一份地名表。换一条铁路线，从编注中挑几个城镇记下。编辑又要一栏部队损失。同一批材料，能不能把两栏都填上？|Copy town names from the editorial notes for a newspaper. Pick a railway and enter several towns. The editor also wants losses by town. Do the same notes fill both columns?|新聞社で地名表を作る。鉄道路線を選び、編注から町の名を拾う。編集者は町ごとの部隊の損失も求めた。手元の資料で両方書けるだろうか。',
  more:[
   [14,'注五 · 山东|Note 5 · Shandong|注五・山東','德州、泰安、枣庄'],
   [15,'注六 · 陇海|Note 6 · Longhai|注六・隴海','砀山、兰封'],
   [16,'注七 · 同蒲|Note 7 · Tongpu|注七・同蒲','洪洞、赵城、霍县']
  ],
  board:{kind:'townList'}},
 'v4-16':{title:'把十月的引句送回七月|Send the quotation back to July|十月の引用を七月に戻す',
  prompt:'十月一日送来一份总结，头一句却说七月二十日。沿着引号往回读。哪些是开头就讲过的根据，哪些是三个月打完才添的数？|The summary dated 1 October opens on 20 July. Follow the quotation back. What reasons were already given in July? Which figures had to wait for three months of fighting?|十月一日付の総括が七月二十日の話から始まる。引用をさかのぼる。初めから挙げた根拠と、三か月たって加わった数字を分ける。',
  more:[
   [2,'三个月的统计范围|Scope of the three-month total|三か月の集計範囲','尚未计算在内']
  ],
  board:{kind:'sorting',
   heading:'七、八、九月 · 截止九月底|July to September · End of quarter|七、八、九月・九月末締め',
   bins:['七月原有|In July|七月に記載','十月新报|October addition|十月の追記','不入本数|Excluded|集計外'],
   clues:['《三个月总结》开头引出的一句，断言能够战胜蒋介石。|The opening of the summary quotes a confident prediction of victory over Chiang.|総括の冒頭が引く、蒋介石に勝てるとの見通し。','作者说过去三个月中，已歼灭进攻解放区的正规军二十五个旅。|Mao reports twenty-five regular brigades destroyed in the past three months.|解放区を攻撃した正規軍のうち過去三か月に二十五個旅団を殲滅したと記す。','同年二月至六月东北的战果。|Results in the Northeast from February to June.|同年二月から六月までの東北での戦果。'],
   notes:[
    [0,'开头的断语|The prediction|冒頭の断定','七月指示已经讲了人心、士气、经济。十月又引它，不能算新得一项战果。|The July directive cites popular support, morale and the economy. Quoting it again creates no new battle result.|七月の指示は人心、士気、経済を挙げていた。十月に再録しても新たな戦果にはならない。'],
    [1,'二十五个旅|25 brigades|二十五個旅団','这是总结中列的数字，须注明统计的三个月和报告人。|This figure comes from the summary. Keep its three-month period and attribution attached.|総括が挙げた数字。集計した三か月と報告者を添える。'],
    [2,'东北一项|Earlier northeastern figures|東北の分','第三段特意交代二月至六月的东北数字没有算在内。|Paragraph three explicitly leaves out the earlier months in the Northeast.|第三段落は東北の二月から六月の分を明記して除いた。']
   ],
   result:'七月有胜负的推断，十月有作者用来作证的报告数字。把第二张纸塞回七月，读报的人就平白多知道了三个月的事情。|In July there is a forecast. In October there are figures Mao offers in support. Backdating the second slip would give a July reader three months’ foreknowledge.|七月は勝敗の予想、十月はその根拠として挙げた報告の数字だ。後者を七月に戻すと三か月先のことまで知っていたことになる。'}},
 'v4-17':{title:'分过田的地方也有人来信|Letters after the land was divided|土地を分けた後にも届く手紙',
  prompt:'二月的报告上，约三分之二的地方已经分过田。你接手一捆乡下的来信，先按地区拆看。办过的地方里头，还有几种账要查？|The February report says land has been distributed in roughly two thirds of localities. Open a bundle of village letters by area. What remains to check even where the work has been done?|二月の報告では約三分の二の地域で土地を分けた。村から届いた手紙を地域別に開く。実施済みのところにも何が残っているだろう。',
  model:true,
  board:{kind:'claims'}},
 'v4-18':{title:'延安和边区|Yan’an and the wider region|延安と辺区',
  prompt:'编辑把相隔近五个月的两份文件合在一起。先在十一月那一页找延安，再翻到三月十九日。把视野从城里放宽，读四月九日的“继续留在”。|Two documents written nearly five months apart share a title. Find Yan’an in November and turn to 19 March. Widen the frame before reading the 9 April instruction to stay.|五か月近く離れた二文書が一つに編まれた。十一月の延安を探し、三月十九日へ進む。市街から視野を広げて四月九日の「引き続きとどまる」を読む。',
  more:[
   [15,'篇末说明 · 两个写作地点|Editorial note · Two places of writing|末尾の解説・二つの執筆地','靖边县青阳岔']
  ],
  board:{kind:'county'}},
 'v4-19':{title:'电报里的“尚未”|The weight of “not yet”|電報の「まだ」',
  prompt:'收报人要把来电誊清。纸条上两行话各缺了几字。先照残稿读，再把程度和限度添回去。最后那一句还等谁动笔？|Copy a cable with words missing from two lines. Read what remains, then restore the degrees and limits. At the last line, whose pen is needed next?|電報を書き取る。二行とも数語欠けている。残った文を読み、程度と限度を表す語を戻す。末尾では次に誰が筆を執るのか。',
  board:{kind:'restore',
   heading:'四月十五日 · 来电抄件|15 April · Cable copy|四月十五日・電報控え',
   keys:['补程度|Degree|程度','补限度|Limit|限度'],
   pages:[
    ['疲劳|Fatigue|疲労','已经相当疲劳|Already quite tired|すでにかなり疲れている','尚未十分疲劳|Not yet exhausted|まだ疲れ切っていない','去掉末半句，容易把眼下的情形与设想中的下一步混为一谈。|Without the qualification, a future expectation could pass for a present fact.|後半を抜くと、この先の見通しを現状と間違えやすい。'],
    ['粮食|Food supply|食糧','已经相当困难|Already quite difficult|すでにかなり困難','尚未极端困难|Not yet extreme|極端な困難には至らない','困难有深浅。此处没有说粮食已尽。|Shortage has degrees. This says nothing about food being gone.|不足には程度がある。食糧が尽きたとは述べていない。']
   ],
   compare:['原件把两层估计并排写在第一条。|Two estimates sit side by side in the first point.|第一項に二つの見立てが並ぶ。','相当二字只交代已经到哪一步。|“Quite” tells you how far things have gone.|「かなり」は今どの程度かを示す。','尚未二字划出界限。还得看它前面肯定了多少。|“Not yet” draws a limit. Restore what has already happened as well.|「まだ」で限度を示した。そこまでに起きたことも戻そう。','末条请收报人复电说明意见。这一页存的是去电，不能据此代填答复。|The last point asks for the recipient’s view. This sheet preserves the outgoing cable. It supplies no reply.|最後に意見を返電するよう求めている。残るのは発信文で、返答はここからは分からない。']}},
 'v4-21':{title:'这一年从七月算起|A year beginning in July|七月から始まる一年',
  prompt:'九月一日，派人送一份年度总结。印好的簿子从元旦起算，文件却把去年七月当作头一个月。重圈这十二个月，再照末条分送。|On 1 September send out the annual summary. Your printed ledger starts in January. The document counts from last July. Mark the twelve months again, then check the distribution list.|九月一日、年間の総括を届ける。用紙は元日始まり、文書は前年七月始まり。十二か月を囲み直し、末項に従って配る。',
  board:{kind:'fiscal'}},
 'v4-22':{title:'一间铺子，一间厂，一块地|A shop, a factory and a field|店、工場、畑',
  prompt:'十月十日，街上贴了宣言。私人的布店、官僚资本办的厂子、出租的田，三件都有人来问。各执一张凭据，先查适用哪一条。|A proclamation goes up on 10 October. Inquiries come about a private cloth shop, a factory owned by bureaucrat capital and land let to tenants. Match the papers to the relevant clauses.|十月十日、街に宣言が貼られた。個人の布店、官僚資本の工場、小作に出した田の持ち主から照会が来る。それぞれの書類をどの条項で読むか。',
  model:true,
  board:{kind:'deeds',
   heading:'宣言第五、第六条|Clauses five and six|宣言の第五、六項',
   field:'所据条文|Applicable provision|根拠となる条項',
   issuers:['第五条|Clause 5|第五項','第六条|Clause 6|第六項'],
   items:[
    ['本地商人的布店|Local merchant’s shop|地元商人の布店',1,'第五条同时说没收官僚资本和发展民族工商业。这里设的是普通民族商业。|Clause 5 calls for both confiscating bureaucrat capital and developing national industry and commerce. This shop is an example of the latter.|第五項には官僚資本の没収と民族商工業の発展が並ぶ。この店は後者の例だ。','一纸营业执照只说开店，还得查出资人。|A trading licence alone will not identify the source of capital.|営業許可証だけでは出資者は分からない。'],
    ['官僚资本的工厂|Factory of bureaucrat capital|官僚資本の工場',1,'还是第五条，这回适用的是没收官僚资本。|Clause 5 again. This time the provision is confiscation of bureaucrat capital.|同じ第五項でも、今度は官僚資本を没収する部分だ。','认定资本的性质在先。墙上有厂名，不能单据厂名定性。|Ownership must be established first. A name on a factory wall is insufficient.|先に資本の性質を調べる。看板だけでは決まらない。'],
    ['地主收租的田|Landlord’s rented-out field|地主が貸し出した田',2,'第六条说耕者有其田。|Clause 6 calls for land to the tiller.|第六項は耕す者が土地を持つとした。','宣言的这一行没有开列本村怎样丈量、各户分多少。|This line gives no village surveys or household quotas.|村での測量方法や各戸の配分量までこの一文に書かれてはいない。']
   ]}},
 'v4-23':{title:'队伍开拔前还锅|Returning a pot before marching on|出発前に鍋を返す',
  prompt:'一九四七年十月，队伍借了老乡一口锅。临走，换到出借人的一边，看看拿回来的锅还能不能做饭，再决定这张借条可不可以销。|October 1947. Troops borrowed a pot. Before they move on, take the owner’s place. Can you still cook with what they return? Decide what remains on the loan slip.|一九四七年十月、部隊が村人から鍋を借りた。出発前に貸した側に立つ。返ってきた鍋で食事が作れるか。借用書のどの項目が残るだろう。',
  model:true,
  board:{kind:'saucepan'}},
 'v4-24':{title:'两笔“没收”往哪去|Two confiscations, two destinations|二つの没収とその行先',
  prompt:'抄十二月的经济纲领。两个没收挨得很近，一张田契、一册股本簿，收进来以后各归谁？第三册是民营工商业，也来请你落一笔。|Copy the December economic programme. Two confiscations appear in one sentence. Enter the destination of a plot of land and a share register, then consider a third ledger for private industry.|十二月の経済綱領を写す。一文に没収が二度出る。地券と株主台帳のそれぞれに引き渡し先を書き、民間商工業の帳面も開く。',
  externals:[
   ['v4-22',9,'十月宣言的第五条|Clause 5 in October|十月宣言の第五項','发展民族工商业']
  ],
  board:{kind:'deeds',
   heading:'三份清册|Three inventories|三つの台帳',
   field:'文件所说的去向|Destination in the programme|綱領での扱い',
   issuers:['归农民|To peasants|農民へ','归国家|To the state|国家へ','保护|Protect|保護'],
   items:[
    ['封建阶级的土地|Land of the feudal class|封建階級の土地',1,'原文第一笔是把土地交给农民。|The first transfer is land to the peasants.|最初は土地を農民に渡す。','前文还回顾抗战时期改行减租减息的缘故。把两个时期的办法移在一起，会把收租和分田混了。|Earlier Mao recalls why rent and interest were reduced during the war against Japan. The two periods call for different entries.|前段は抗戦期に減租減息へ移った理由を述べる。時期を混ぜると小作料と土地分配を取り違える。'],
    ['四大家族为首的垄断资本|Monopoly capital headed by the four families|四大家族を中心とする独占資本',2,'第二笔写归新民主主义的国家所有。|The second goes to the state of New Democracy.|二つ目は新民主主義の国家の所有とした。','同是没收，不能据此把机器设备分给个人。|The same verb gives no warrant to divide machines among individuals.|没収という動詞が同じでも機械を個人に分けるとは書かれていない。'],
    ['民族工商业|National industry and commerce|民族商工業',3,'第三笔写保护。|The third calls for protection.|三つ目の動詞は保護だ。','把两个没收连抄，漏了这个动词，适用范围就扩大了。|Leaving out this third verb would widen the first two provisions.|二つの没収だけを写し、この動詞を落とすと適用範囲を広げてしまう。']
   ]}},
 'v4-25':{title:'两个月挤进一千字|Two months in a thousand characters|二か月分を千字に',
  prompt:'你是分局书记。每两个月一次的综合报告要亲手写。桌上先摊四件事，挑几件详写，其余略提。翻到下一期，查查上次没写透的事有没有接上。|You are the secretary of a sub-bureau. Write your own report every two months. Select which of four matters to cover fully. Look at the other issue to see what has to be carried over.|分局書記として二か月ごとの総合報告を自分で書く。四件のうち詳しく書くものを選び、ほかは短く触れる。次の回で書き残したことを拾えるか確かめる。',
  model:true,
  board:{kind:'summary'}},
 'v4-26':{title:'开店以后还按旧籍办么|A shopkeeper’s former status|店を開いた人の昔の区分',
  prompt:'老解放区里，一户人家如今劳动、开店，册上还写着原来的成分。把年数拨一拨。先查这一户能否改定成分，再查柜上的货。两次可用同一栏作准么？|In an older liberated area a working family now keeps a shop, but the register still shows its old status. Vary the years elapsed. Check eligibility for reclassification, then the shop’s stock. Does one entry settle both?|旧解放区で自分で働き店を営む家に、以前の階級区分が残っている。年数を替え、区分を変更できるか確かめ、店の商品も調べる。一欄だけで両方決められるか。',
  model:true,
  board:{kind:'trades'}},
 'v4-27':{title:'一张伙食单，一张任命书|A mess account and a commission|食事の帳面と任命書',
  prompt:'从士兵的座位上看，伙食吃得不好，你选了代表去查账。下级干部又缺人，大家推了一个信得过的人。两个推选，各到哪一步才算办妥？|As a soldier you elect a representative to look into bad meals. When junior officers are short, the ranks put forward someone they trust. How far does each selection take you?|兵士の立場で、食事の問題を調べる代表を選ぶ。下級幹部が足りず、信頼できる人も推薦した。二つの選出はどこまで効くのか。',
  board:{kind:'pairing',
   heading:'一九四八年一月 · 连队|January 1948 · A company|一九四八年一月・中隊',
   sides:['伙食账|Mess account|給食の記録','干部缺额|Vacancy|幹部の欠員'],
   lenses:[
    ['谁出面|Who acts?|誰が出るか','士兵选代表，协助连队首长管理给养和伙食。|Elected soldiers’ representatives assist the company officers with supplies and meals.|兵士の選んだ代表が給養や食事の管理で中隊の長を助ける。','在有必要时，士兵从自己人中推选下级干部候选人。|When necessary soldiers put forward one of their number for a junior post.|必要な時、兵士が仲間から下級幹部候補を推す。','一张纸写代表，一张纸写候选人。两个名目，各有下文。|One paper says representative, the other candidate. The next steps differ.|片方は代表、もう一方は候補。それぞれ次の手順が違う。'],
    ['签字止于哪一步|Who has the last word?|決定権はどこにあるか','原文在协助后面加了括号，明说不能超过连队首长。|The parenthesis after “assist” puts a limit on the representatives’ authority.|協力という語の後の括弧で中隊長の権限を越えないとした。','名单送到上级，等候委任。推选也只在某些必要的时候办。|The nomination goes upwards for appointment. The procedure is reserved for certain needs.|名簿を上に送り任命を待つ。推薦も特に必要な場合に限られる。','若只抄下士兵选出几个字，一头会把协助当作独管，另一头会把候选当作已经委任。|Stopping at “elected by soldiers” turns assistance into sole control and a nomination into an appointment.|選出したところで書き止めると、補助を独自の管理に、候補を任命済みに取り違える。']
   ]}},
 'v4-29':{title:'一份漏登了中农的报纸|A week without middle peasants|中農が紙面から消えた一週間',
  prompt:'假定你手头只有本周三处版面。第一张稿子已经提到贫雇农。把其余几篇排进去，换到中农、店员和村里读者一边，看看谁能从报上找到自己的事。|You have three spaces in the weekly paper. One story already mentions poor peasants and farm labourers. Set the rest and see what a middle peasant, a shop assistant and a village reader can find about themselves.|今週の紙面は三枠。貧農と雇農の記事が一本ある。残りを組み、中農、店員、村の読者にとって自分のことが読めるかを見る。',
  model:true,
  board:{kind:'docket',
   heading:'一周剪报 · 另两栏|Weekly paper · Two spaces left|一週間の紙面・残り二枠',
   done:'已排入|Set in type|掲載',
   action:['印一张校样|Print proof|校正刷りを出す','重新排版|Reset type|組み直す'],
   cap:2,
   full:'版已排满。抽下一篇才能补进另一篇。|The page is full. Pull a story to make space.|二枠とも埋まった。一本外すと別の記事を置ける。',
   tasks:[
    ['中农的来信|Middle peasant’s letter|中農の手紙','中农一栏记一笔。稿中说也赞成分地，怕自己被多划。|One item for middle peasants. A farmer supports distribution but fears losing land by mistake.|中農一件。分配には賛成だが誤って土地を取られないか心配している。','中农零篇。读者看不出报上说的联合是否包括自己。|No item on middle peasants. Are they included in the alliance?|中農は零件。自分も団結の相手か分からない。'],
    ['铺子歇业|Shop closure|店の休業','店员一栏一笔。有了问歇业缘故的地方。|One for shop staff. Space to ask why the shop shut.|店員一件。休業の訳を問える。','店员零篇。工商业受损一事无从看见。|None for shop staff. The disruption stays off the page.|店員は零件。商工業の被害は紙面に出ない。'],
    ['再访贫雇农|Second farm labour report|貧雇農を再訪','贫雇农共两篇，多听一户的情形。|Two reports in all for poor peasants and labourers. Another household is heard.|貧雇農は計二件。もう一戸の話も載る。','已有一篇，续访留待下期。|One already set. The follow-up can wait.|すでに一件。続きは次回に回る。']
   ],
   record:'篇数只用来查遗漏。文件批评孤立地讲贫雇农，又批评对损害工商业的做法不作声。|The count helps spot omissions. The directive objects to covering poor peasants in isolation and to silence on harm to commerce.|件数で見落としを探す。本文は貧雇農だけを切り離して語ることと、商工業の被害を黙って見過ごすことを批判した。'}},
 'v4-31':{title:'铺子等不及总结会|The shops cannot wait for a review|総括会議を待てない店',
  prompt:'本地两家铺子的货被人分了。县里知道办错，省里还没听说。你在地委值班，眼下电话只通到县里，往上可发电报，骑马能到店。挑一条路先去问。|The goods of two shops have been divided up. The county knows a mistake was made. The province has heard nothing. At the prefectural office you can phone the county, wire the province or ride to the shop. Where do you start?|二店の商品が分けられてしまった。県は誤りに気づいたが省にはまだ伝わらない。地方の当番で、電話は県まで、省へは電報、店へは馬で行ける。まずどこに聞くか。',
  model:true,
  board:{kind:'relay',
   heading:'店门上的封条|The seals on two shops|二店の封印',
   message:'值班簿拟记　两店停业，急查货物下落、经手人及所据指示。|Draft entry · Two shops closed. Trace the goods, who handled them and whose instruction they followed.|当直日誌案　二店休業。商品の行方、扱った人、根拠にした指示を急ぎ調べる。',
   people:['县里经手人|County clerk|県の担当者','省里|Provincial office|省の機関','两店掌柜|Shopkeepers|二店の店主'],
   channels:[
    ['电话|Phone|電話',1,'这条线只通到县里。|Only the county is on this line.|つながるのは県まで。','县里能先叫停，拿错的货是否还齐，得有人到店里点验。|The county can issue a halt. A visit is still needed to inventory the goods.|県でいったん止められる。品がそろっているかは店で確かめる。'],
    ['电报|Telegram|電報',2,'可把这件事报到省里。|The province can be notified.|省に知らせられる。','上面知道有错处，还得往下传。两家掌柜都没接到开门的信。|The province has heard. A correction must travel back down. Neither shopkeeper has word to reopen.|上に伝わった。下への連絡が残る。店主に再開の知らせは届かない。'],
    ['骑马|Ride|馬で行く',4,'把消息送到店门口。|Take the news to the shops.|店先へ行く。','货缺了多少，掌柜能当面说。要防别处再办错，还须把经过报上去。|The owners can count what is missing. Other offices still need a report to prevent repetition.|不足分を店主から聞ける。よそで繰り返さないために上への報告も要る。'],
    ['等总结会|Wait for review|総括会議を待つ',0,'此刻无人接到新消息。|No new message goes out now.|今はどこにも連絡が行かない。','文件说有的地方几个月、半年乃至一年才算总账。这段日子铺子照样得付生计。|The directive mentions delays of months, half a year or even a year. A shop still has to keep people fed.|数か月、半年、一年もたってから総括する例があったという。その間も暮らしは続く。']
   ],
   follow:'看回音和未办的事|Read back what remains|返事と残る用件を確認'}},
 'v4-32':{title:'一页人名录，一条通则|A list of names and a general rule|人名簿と一般原則',
  prompt:'李鼎铭在上年十二月已经病逝。三月的文件仍举出他的名字。翻看曾有过的合作，再把括号里的通则放到地亩册旁。凭哪一句话，能写下哪一笔？|Li Dingming had died the previous December. The March directive still names him. Look back at his service, then lay the parenthesis beside a land register. Which entries could the evidence support?|李鼎銘は前年十二月に病没した。三月の指示にはその名が出てくる。かつての協力を確かめ、括弧の中の一般原則を土地台帳と並べる。どの記述から何が書けるだろう。',
  more:[
   [6,'注二 · 李鼎铭当选|Note 2 · Li’s election|注二・李鼎銘の選出','李鼎铭，一九四一年']
  ],
  references:[['许昌 · 李鼎铭追悼会史料|Xuchang · Li Dingming’s memorial|許昌・李鼎銘追悼会の記録','https://xc.rootinhenan.gov.cn/sitesources/xc/page_pc/txyd/article169410b50021476890b33257bc9b1fcb.html']],
  board:{kind:'pairing',
   heading:'人名与地亩|Names and holdings|人名と土地',
   sides:['合作名单|Cooperation|協力者名簿','地亩册|Land register|土地台帳'],
   lenses:[
    ['已知|On record|記録あり','注二载，李鼎铭在一九四一年当选陕甘宁边区政府副主席。|Note 2 records Li’s election as vice-chairman of the border region government in 1941.|注二では一九四一年、李鼎銘が陝甘寧辺区政府副主席に選ばれた。','括号里泛指开明绅士凭封建制度占有的土地。|The parenthesis concerns land held under the feudal system by members of the enlightened gentry in general.|括弧は開明的な紳士が封建制度の下で所有する土地一般について述べる。','这两页里没有李家的地亩数。人名见于正文，不等于手里已有他家地契。|Neither leaf states Li’s acreage. Naming him supplies no title deed.|李家の面積は書かれていない。名前が出ても個人の土地証書にはならない。'],
    ['怎么办|Proposed action|扱い','作者列举过去曾给予帮助、又不反对土地改革的人，主张继续团结。|Mao urges continued cooperation with people who helped in the past and do not oppose land reform.|以前助力し土地改革を妨げなかった人との協力を続けるよう求める。','文中说取得本人同意之后交农民分配。|The text calls for obtaining their consent before the land goes to the peasants for distribution.|本人の同意を得た後、農民に渡して分配するという。','一般办法中有同意这一道手续。谁在何日同意、交了几亩，此文没有登记。|Consent is in the policy. Individual signatures, dates and acreage are missing.|同意という手続きは方針にある。個々の同意の日や引き渡した面積の記録はない。']
   ]}},
 'v4-33':{title:'一份战报里提到的冬天|The winter behind a March report|三月の戦報に出てくる冬',
  prompt:'宜川的战报送来，前面尽是战事，写到后面，忽然翻回去年冬天。把发言人举出的几条缘故并排放着，再翻一月的指示，查士兵在何处有发言的份。|A battle report from Yichuan suddenly turns back to winter. Set out the reasons the spokesman gives for the outcome. Then check the January directive for the matters in which soldiers could have a say.|宜川の戦報は途中で前年の冬にさかのぼる。発言人が挙げた理由を並べ、一月の指示で兵士がどんなことに口を出せたかを確かめる。',
  board:{kind:'minutes',omissions:true,
   heading:'发言人所举的几方面|Factors the spokesman names|発言人が挙げた要因',
   speakers:[
    ['前方和后方|Front and rear|前線と後方','发言人列前线指挥，也列后方工作人员和民众的协助。|The spokesman credits both front-line command and help from workers and residents in the rear.|前線の指揮と、後方の担当者や住民の支援を挙げた。','少记了这一项，就把后方的人从战报上抹了。|Leaving this out erases people in the rear.|これを抜くと後方の人が消える。'],
    ['当时的处境|Circumstances|当時の事情','他还说对方较孤立、地形有利。|He also describes isolation on the other side and favourable terrain.|相手の孤立と地形の有利さも挙げた。','不记这些处境，就好像一次经验在各处都一般灵验。|Without these circumstances a local experience may look universal.|事情を落とすと、一か所の経験がどこでも通じるように見える。'],
    ['两个多月的冬训|Over two months in winter|二か月余りの冬季整軍','他最着重诉苦和三查。诉说旧日遭遇，再查阶级、工作、斗志。|He stresses accounts of past suffering and three checks on class background, work and morale.|とくに過去の苦しみを語ることと、階級、仕事、闘志の三点検を重んじた。','战报为什么要讲到伙食和士兵的意见，还得往前翻。|Go back to see why meals and soldiers’ voices enter this discussion.|食事と兵士の意見がなぜ関わるか、前の文書を開く。']
   ],
   joined:'几条都在，发言人却给冬天那两个月最多笔墨。一月文件把经济民主写到连队伙食上，士兵选代表协助管理。两文放在一起，才见这几个字的日常用处。|The report lists several causes but dwells on the winter campaign. The January paper brings economic democracy down to company meals, with soldiers electing representatives to help manage them.|複数の理由のうち冬の二か月を詳しく扱った。一月の文書は経済民主を中隊の日々の食事に結びつけ、兵士が代表を選んで管理を助けるとした。'}},
 'v4-34':{title:'今年先不办|Not this year|今年は見送る',
  prompt:'一九四八年三月二十日，通报说今年不准备成立中央人民政府。把前后几项按进度放进三格，辨一辨哪些地方已相连、哪些机关还在合并，哪一年只是估计。|20 March 1948. The circular rules out forming a central people’s government this year. Sort the entries. Which areas are already contiguous, what is being merged and which year is an estimate?|一九四八年三月二十日、今年は中央人民政府の樹立を予定しないと通報した。地域のつながり、機関の統合、年の見通しを進み具合で三つに分ける。',
  board:{kind:'sorting',
   heading:'三月的进度簿|March register|三月の進み具合',
   bins:['已有|Already true|実現済み','正在办|Under way|進行中','估计|Expected|見込み'],
   clues:['晋察冀、晋冀鲁豫和山东渤海区在地域上连成一片。|Shanxi-Chahar-Hebei, Shanxi-Hebei-Shandong-Henan and the Bohai area in Shandong form one connected area.|晋察冀、晋冀魯豫、山東の渤海地区は地続きになった。','把上述三区统一在一个党委、一个政府、一个军事机构之下。|Place the three areas under one Party committee, government and military authority.|三地域の党委員会、政府、軍事機関を一つずつにまとめる。','中央人民政府大约在一九四九年成立。|Formation of a central people’s government probably in 1949.|中央人民政府の樹立はおそらく一九四九年。'],
   notes:[
    [0,'地域相连|Territory|地域','通报把“业已”用在这三区上。它另列东北到安徽等更大范围，作为以后的条件。|The circular says these three are already linked. A larger span from the Northeast to Anhui appears among future conditions.|「すでに」は三地域にかかる。東北から安徽などの広い範囲は今後の条件だ。'],
    [1,'机关合并|Offices|機関','通报用“正将”，还特别提到渤海区也许迟一点。|The text describes work in progress, with a possible delay for Bohai.|統合中であり、渤海地区は少し遅れるかもしれないとある。'],
    [2,'成立政府|Government|政府樹立','大约二字要保留。文中说最好取得一两个头等大城市，也没有把这句写成硬性数目。|Keep “probably”. Securing one or two major cities is called desirable. It is not framed as an absolute quota.|「おそらく」を残す。大都市一、二か所の獲得も望ましいという表現で絶対条件ではない。']
   ],
   result:'相连的地方、合并的机关、准备成立的政府，三件事在三月里各有各的进度。|One March document gives three distinct stages for territory, administration and government.|三月の一文書でも地域、機関、政府で段階は違う。'}},
 'v4-35':{title:'村里的三块牌子|Three signs in one village|村の三枚の看板',
  prompt:'村里有了贫农团、农会，又立起一块人民代表会议的牌子。要找人诉说分地不公，和要定一件全村经常办的公事，各到哪一处？把牌子轮换着看。|A village has a poor peasants’ league, a peasants’ association and now a people’s congress. You want to raise a complaint about land and settle a standing public matter. Compare the three signs.|村に貧農団と農会があり、人民代表会議の看板も立った。土地分配の不公平を訴えたい時と、村の公務を定める時を比べる。',
  board:{kind:'contact',
   face:'meeting',
   heading:'代表会议成立以后|Once the congress is formed|代表会議を設けた後',
   names:['贫农团|Poor peasants’ league|貧農団','农会|Peasants’ association|農会','人民代表会议|People’s congress|人民代表会議'],
   business:['反映分田意见|Raise land concerns|分配への意見','决定全村公事|Decide village affairs|村の公務を決める'],
   rows:[
    [
     ['贫农的意见|Poor peasants’ views|貧農の意見','可从贫农中收集意见。报告说要依靠贫农，还要联合中农。|It can bring forward poor peasants’ concerns. The report also calls for unity with middle peasants.|貧農の意見を集められる。報告は中農との団結も求めた。'],
     ['协助办理|Assists|補佐する','代表会议一经建立，贫农团是它的助手。|Once the congress exists, the league assists it.|代表会議の成立後、貧農団は助手となる。']
    ],
    [
     ['农户的声音|Farm households|農家の声','农会可把农户意见带到会上。报告把农会和贫农团并列为代表会议的基础。|It can carry members’ views to the meeting. The report puts both associations at the foundation of the congress.|農家の意見を伝えられる。農会と貧農団をともに代表会議の基礎と位置づけた。'],
     ['仍为助手|Still assists|やはり助手','成立代表会议以后，农会也不能独占全村权力。|After the congress is formed the association cannot exercise all village authority alone.|代表会議の成立後は農会だけで村の権限を握ることはできない。']
    ],
    [
     ['众人的意思|Wider representation|広い意思','文中要求有广大群众的实际意愿作根据。在分田中间就可以建立，未必要等到分完。|The report requires broad popular backing and allows a congress to be set up during redistribution.|広い住民の意思に基づく。分配が終わるのを待たず、途中でも設置できる。'],
     ['权力机关|Local authority|権力機関','报告把当地应有的权力归到人民代表会议和它选出的政府委员会。|The report assigns local authority to the congress and its elected government committee.|現地の権限は人民代表会議と、そこで選ぶ政府委員会に帰するとした。']
    ]
   ]}},
 'v4-36':{title:'崞县会议的五天|Five days in Guo County|崞県の五日間',
  prompt:'一九四八年四月，你在《晋绥日报》编辑部。桌上放着一九三三年的小册子和两张户口材料，两家都靠租来的地。先草拟一句，再请当地人补上农具、用工和生计三笔。|April 1948. At the Jin-Sui Daily you have a pamphlet from 1933 and two household slips. Both families rent all their land. Make a first entry, then ask local people about tools, labour and livelihood.|一九四八年四月、『晋綏日報』編集部。机には一九三三年の小冊子と二枚の世帯票。二戸ともすべて借地だ。下書きをしてから、農具、働き手、生計を地元の人に聞く。',
  model:true,
  externals:[
   ['v1-09',7,'小册子 · 富农也会租地|Pamphlet · Rich peasants renting land|小冊子・富農も借地する','全部土地都是租入的'],
   ['v1-09',9,'小册子 · 中农的生计|Pamphlet · How middle peasants live|小冊子・中農の生計','中农的生活来源']
  ],
  board:{kind:'editorial'}},
 'v4-37':{title:'洛阳城门口的来件|Two petitions at Luoyang’s gate|洛陽城門の二件の申し出',
  prompt:'洛阳再度易手。城外的农民团体要进城找人，城内的工人来议工钱。你接下两件事，把田、住宅和厂子的位置看清，再查不同情形下电报给谁留下决定的余地。|Luoyang has changed hands again. A rural association wants to come into town. Workers in town raise a wage claim. Locate field, home and factory. What room for action does the cable leave in each case?|洛陽の支配が再び替わった。城外の農民団体は町に人を捜しに来たい。町の工員は賃金を相談しに来た。田、住居、工場を確かめ、事情が違えばどんな扱いになるかを電報で読む。',
  model:true,
  board:{kind:'wallTown'}},
 'v4-38':{title:'提早分田以后|What follows an early division of land?|分配を早めるとどうなるか',
  prompt:'新进一个村，眼前就要筹粮。把分田的日子提到今天，看看这笔负担跟着谁走。再翻过一天，拿五月二十五日的三条，查一查这个村何时才够条件。|In a newly entered village provisions are needed now. Move land redistribution up to today and see who carries the burden. Turn the page to the 25 May tests for deciding when a village qualifies.|新しく入った村で早速食糧が要る。土地分配を今日に繰り上げると負担は誰に移るか。翌五月二十五日の三条件を使って、村が対象となる時期を考える。',
  model:true,
  board:{kind:'levy'}},
 'v4-39':{title:'秋冬七个月，来春好下田|Seven months before spring planting|春の耕作までの七か月',
  prompt:'村里催问分地日期。工作团手里的日历从六月翻到来年春天，七个月在当中。另有一个村已经大体分完了。换村看，地里要做的活还一样么？|A village wants a date for redistribution. Follow the work team from June to next spring. Seven months are set aside. Switch to a village where land has largely been distributed. What now needs doing?|村で分配の日を聞かれた。工作隊の暦を六月から翌春まで進め、その中の七か月を確かめる。ほぼ分配を終えた村に替えると、畑の仕事はどうなるか。',
  more:[
   [3,'六月至八月的筹备|June–August preparations|六月から八月の準備','今年六月至八月'],
   [9,'各村都要赶的农时|Work common to both villages|どの村にも共通する農作業','在冬季，要号召农民积肥']
  ],
  board:{kind:'seasonal'}},
 'v4-41':{title:'委员到了，事情谁定的|Who made the decision?|決めたのは誰か',
  prompt:'报馆快断纸了。把日报改成周刊，这件事由谁来定？把印刷房的回话往前挪一天，再换一件只待照办的事，看看会议记录该怎样写。|The newspaper is running out of paper. Who decides whether to go weekly? Bring the printer’s message forward, then try a routine errand. See what belongs in the minutes.|新聞社の用紙が底をつく。週刊に変えるかどうかは誰が決めるのか。印刷所の返事を早めてみよう。次に、すでに決まった用事に替えて、議事録に何を残すかを考える。',
  model:true,
  board:{kind:'motions'}},
 'v4-42':{title:'九月点名簿和来年的会期|A September roll and next year’s meetings|九月の出席簿と翌年の会期',
  prompt:'九月的出席簿还少了几笔。照通报开头，把三批人一一登记。读到末尾的妇女、青年和工人，再查一查各人去的是哪一个会。|Complete the September register in three entries. At the end of the circular, check which meetings the women, young people and workers were to attend, and which had already met.|九月の出席簿に、通報の冒頭にある三つの組を順に記入する。末尾の女性、青年、労働者はどの大会の代表か。すでに開かれた会もある。',
  more:[[26,'注七 · 八月在哈尔滨恢复的全国组织|Note 7 · re-establishment at Harbin|注七・ハルビンで再建した全国組織','恢复了中国工人阶级统一的全国组织']],
  board:{kind:'assemblyRoll'}},
 'v4-44':{title:'周年纪念的旧引文|An anniversary quotation|記念論文の引用をたどる',
  prompt:'校样上，一周年、三十一周年，两个日子都对。把中国两年的战果另抄一张，试贴到两篇纪念文章上，查清是谁接着谁的话往下讲。|Both “first” and “thirty-first” belong on the proof. Try filing two years of Chinese war figures with each anniversary essay. See who is quoting whom.|校正紙の一周年も三十一周年も間違いではない。中国の二年間の戦果を別紙に写し、それぞれの記念論文に添えてみる。引用する側とされる側が分かる。',
  board:{kind:'anniversary'}},
 'v4-46':{title:'一封尚等答复的电报|A telegram awaiting a reply|返電を待つ電報',
  prompt:'十二月十一日，军委发电给平津前线的林彪、罗荣桓等人。平津的电报里，为什么还讲到南边的淮海战场？电尾三问先留着。隔六天，再听向杜聿明等人劝降的广播。|On 11 December the Military Commission wires Lin Biao, Luo Ronghuan and others on the northern front. Why mention the Huaihai campaign far to the south? Leave the three closing questions open and listen to the broadcast addressed to Du Yuming and others six days later.|十二月十一日、軍事委員会が北平・天津の前線の林彪、羅栄桓らに打電した。なぜ南の淮海戦役に触れたのか。末尾の三つの問いはそのままに、六日後の杜聿明らへの降伏勧告放送を聞く。',
  externals:[
   ['v4-47',1,'十七日的广播稿记十五日的事|The 15th in the script dated the 17th|十七日の放送原稿にある十五日の出来事','黄维兵团已在十五日晚全军覆没']
  ],
  more:[
   [4,'北边所估的日期|Estimated dates in the north|北方の日程の見込み','据我们估计'],
   [22,'编记 · 电报发给谁|Editors’ note · recipients|編集者の注記・宛先','给林彪、罗荣桓等的电报']
  ],
  board:{kind:'dateline',
   chronicle:true,
   heading:'十二月 · 电报与广播稿|December · wire and broadcast|十二月・電報と放送原稿',
   dates:[
    ['12.11|11 Dec|12月11日','给平津前线的电报。|Telegram to the Beiping–Tianjin front.|北平・天津の前線への電報。'],
    ['12.17|17 Dec|12月17日','向杜聿明等人劝降的广播稿。|Script urging Du Yuming and his fellow commanders to surrender.|杜聿明らに降伏を促す放送原稿。']
   ],
   cables:[
    [0,'平津|Beiping–Tianjin|北平・天津','估计十五日左右可以集中，提议二十日至二十五日间行动。|Units are expected to assemble around the 15th. Action is proposed for the 20th to the 25th.|十五日ごろ集結の見込み。二十日から二十五日の間の行動を提案。','还附有条件。对方的情形到那时须大致如旧。|There is a proviso. The opposing forces must still be in much the same position then.|条件がつく。その時点で相手の状況が今とほぼ同じ場合だ。'],
    [0,'淮海|Huaihai|淮海','电报说，黄维兵团解决后，准备把杜聿明余部的事再缓两个星期。|The telegram proposes waiting two more weeks to finish dealing with Du’s remaining forces after the defeat of Huang Wei’s group.|電報では、黄維兵団を破った後、杜聿明の残部への最終措置を二週間見合わせる予定だ。','文中说是怕蒋介石急调北方的军队从海上南下。十一日还不能把黄维一事填作已办。|The stated concern is that Chiang might rush northern troops south by sea. Huang’s defeat cannot yet be entered as an accomplished fact.|蒋介石が北の軍を急ぎ海路で南下させるのを恐れたとある。十一日に黄維の件を完了とは書けない。'],
    [0,'待回电|Reply pending|返電待ち','赞成不赞成，计划有何缺点，执行有何困难，三项都等前方回话。|The sender asks for an assessment, flaws in the plan and difficulties in carrying it out.|計画への意見、欠点、実行上の難点について前線の返答を待つ。','两篇文件谁也没代收电人回答。|Neither document gives the recipients’ reply to those questions.|この二つの文書には受信者の返答が載っていない。'],
    [1,'劝降书|Surrender appeal|降伏勧告','十七日的广播稿说，黄维兵团在十五日晚覆没。|The script of the 17th reports the defeat of Huang Wei’s group on the night of the 15th.|十七日の放送原稿によると、黄維兵団は十五日夜に全滅した。','事情发生在十五日，广播稿写在十七日。北边计划的事办得怎样，广播稿没有交代。|The event is dated the 15th. Our document is dated the 17th. It says nothing about whether the northern timetable held.|出来事は十五日、手元の文書は十七日。北方の予定どおりに進んだかは書かれていない。']
   ],
   future:'手里还只有十一日的电报，须等后来的文件。|Only the telegram of the 11th is in hand. Wait for a later document.|手元にあるのは十一日の電報だけ。後日の文書を待つ。'}},
 'v4-47':{title:'抬头三人，末段全军|Three names and an entire army|三人の名から全将兵へ',
  prompt:'你在部队里听到劝降的广播。念到抬头，自己的名字不在上面。再听战损的算法，听到哪一句，才晓得有自己的份？|Imagine hearing a surrender appeal over the radio in your unit. Your name is missing from the salutation. Follow the tally of losses and find the words that finally include you.|部隊で降伏勧告の放送を聞く。宛名に自分の名はない。損失の数え方をたどり、どの言葉で自分も含まれるのかを確かめる。',
  more:[
   [0,'开头点了哪些人|The complete address|宛先の全員','杜聿明将军'],
   [9,'编记 · 两司令部的广播稿|Editorial note · script for two headquarters|編注・両司令部の放送原稿','两人民解放军司令部写的一个广播稿']
  ],
  board:{kind:'underlines',
   heading:'一篇劝降的广播稿|A broadcast to the ranks|降伏勧告の放送原稿',
   context:'对看抬头和正文|Compare address and body|宛名と本文を比べる',
   lines:[
    [0,'抬头|Address|宛名','诸位军长师长团长|corps, division and regimental commanders|軍長、師団長、連隊長','三人点了名，往下还写到团长。发命令的人先听到自己的称呼。|Three generals are named, then commanders down to regimental level. The men who give the orders hear their titles first.|将軍三人は名指し、次は連隊長まで。命令を下す人が先に自分の職名を聞く。'],
    [2,'损失|Losses|損失','三十四个整师|thirty-four whole divisions|三十四個師団','照广播稿的算法，六个半师起义、投诚，另有二十七个半师被歼。三十四是对方失去的部队数，拿它算阵亡人数就错了。|The script counts 6½ divisions that changed sides or surrendered and 27½ they say were wiped out. The 34 measures formations lost. It gives no death toll.|放送原稿の内訳は蜂起・投降が六個師団半、殲滅されたとするのが二十七個師団半。三十四は失った部隊の数で、戦死者数は分からない。'],
    [2,'保证|Guarantee|保障','全体官兵的生命安全|every officer and man|将兵全員の生命の安全','话仍是对下令的人讲的。照广播稿说的条件，全军放下武器、停止抵抗，保证才及于全军。|The commanders are still being addressed. The appeal offers safety to every rank on condition that the whole army disarm and cease resistance.|命令を出す人に呼びかけながら、全軍が武器を置いて抵抗をやめれば、一般兵の命も保障すると述べる。']
   ],
   sides:[
    [0,'开头|Opening|冒頭','邱、李两兵团的军长、师长、团长也点到了。|The address includes commanders in both Qiu’s and Li’s army groups.|邱、李の両兵団の軍長、師団長、連隊長も宛先に含まれる。'],
    [1,'发问|Questions|問いかけ','广播稿说援军已靠不住。数字和保证都是这场劝降的一部分。|The appeal argues that relief can no longer be counted on. Both the tally and the promise serve the appeal for surrender.|援軍はもう頼れないと説く。数字も保障も降伏を促すために記したものだ。']
   ]}},
 'v4-48':{title:'把“将要”排回报纸|Restoring the future tense|紙面に未来形を戻す',
  prompt:'年终排报，校样压掉了说话人的姓名，又压掉了年月。先补一项，再补一项。铁路线下边那两个字若是漏了，新年献词就成了竣工通报。|The year-end proof has lost its bylines and dates. Restore one, then the other. Drop the future tense below the railway item and a New Year message turns into a completion notice.|年末の校正紙から発言者名と日付が落ちた。一つずつ戻そう。鉄道の欄から未来を示す言葉が抜けると、年頭の辞が竣工の知らせになってしまう。',
  more:[[21,'编记 · 新华社新年献词|Editorial note · for Xinhua|編注・新華社の新年の辞','为新华社写的一九四九年新年献词']],
  board:{kind:'restore',
   heading:'十二月三十日 · 新华社新年献词|30 December · Xinhua New Year message|十二月三十日・新華社の新年の辞',
   keys:['署名|Attribution|発言者','年月和语气|Date and tense|年月と時制'],
   pages:[
    ['军事解决|Military settlement|軍事的解決','文章转引孙科|Sun Fo, quoted by Mao|毛沢東が孫科の発言を引用','一九四七年六月 · 当时的主张|June 1947 · position then|一九四七年六月・当時の主張','孙科当时主张打到底可以解决。|Sun then argued that fighting to the finish would settle the matter.|孫科は戦い抜けば解決できると主張した。'],
    ['恢复和平|Restoring peace|和平の回復','还是转引孙科|Sun Fo again, in quotation|同じく孫科の発言を引用','一九四八年十二月 · 新近的声明|December 1948 · recent statement|一九四八年十二月・新しい声明','孙科新任行政院长，把原来的用兵也说成了为恢复和平。|Now premier, Sun presents the earlier resort to arms as a means to restore peace.|行政院長に就いた孫科は、それまでの用兵も和平を回復するためと述べた。'],
    ['铁路公路全部恢复|All rail and road traffic restored|鉄道と道路の全面復旧','毛泽东 · 新年献词|Mao · New Year message|毛沢東・新年の辞','一九四九年 · 将要|1949 · will be|一九四九年・これから','稿子写在前一年十二月。将要二字，正是铁路能否通车的关节。|The message was written the previous December. It forecasts the resumption of traffic. It cannot tell a traveller whether a train runs today.|執筆は前年十二月。復旧の見通しを述べており、今日列車が走るかは分からない。']
   ],
   compare:['三条短讯还辨不出谁在讲话，也看不出车通了没有。|Three undated lines. Who is speaking? Can a traveller board a train?|短い三行。誰の発言かも列車が動くのかも分からない。','两段话出于同一人。少了年月，还看不见前后之变。|One man made both statements. Their order is still missing.|二つの発言は同じ人のものだが、前後の変化がまだ見えない。','旧闻在前，预想在后。再补出前两条的说话人。|Past statements precede a forecast. Restore the speakers of the first two items.|以前の発言のあとに見通しが続く。初めの二つの発言者を戻そう。','隔了一年半，孙科的话变了。下面另起一笔，写的是作者对来年的估计。|Sun’s position shifted in a year and a half. The last item is the author’s forecast for the year ahead.|一年半で孫科の言葉が変わった。末尾は筆者による翌年の見通しだ。']}},
 'v4-49':{title:'破折号前后|On either side of the dash|ダッシュの前と後',
  prompt:'新年头一天，蒋介石提出和议的条件。三天后，毛泽东给新华社写了评论。沿着破折号，把读稿人的声音分开，听听两头各说的是哪些人。|Chiang sets out his terms on New Year’s Day. Three days later Mao writes a commentary for Xinhua. Change readers at the dash. Who is meant by “the people” on either side?|元日、蒋介石が和平の条件を出す。三日後に毛沢東が新華社に書いた論評を、ダッシュのところで読み手を替えて読む。それぞれのいう人民は誰を指すのか。',
  more:[[15,'编记 · 新华社的几篇评论|Editorial note · Xinhua commentaries|編注・新華社の論評','为新华社写的揭露国民党']],
  board:{kind:'underlines',
   heading:'和议的生活条件|Living standards in the peace terms|和平の条件と生活水準',
   context:'摊开声明与评论|Set statement beside comment|声明と論評を見比べる',
   lines:[
    [6,'引号以内|Quotation|引用','最低生活水准|minimum standard of living|最低生活水準','这里引蒋介石的话，把人民合在一处说。引号到此为止。|Chiang’s words treat the people as a whole. His quotation ends here.|蒋介石は人民をひとまとめにしている。引用はここまで。'],
    [6,'破折号后|After the dash|ダッシュの後','中国买办地主阶级|The comprador and landlord classes|中国の買弁・地主階級','换了毛泽东说话。他先将维持二字用到买办、地主身上，指他们的奢侈生活。|Mao takes over. He first applies “maintain” to the luxury of landlords and compradors, intermediaries for foreign businesses.|ここからは毛沢東。維持するという言葉を、まず買弁（外国商社の仲介人）や地主のぜいたくな暮らしに当てる。'],
    [6,'再读下去|A second meaning|続く一節','中国劳动人民|The working people of China|中国の勤労人民','同是维持，轮到工农身上便是照旧挨饿受冻。这个反话若也算在蒋介石名下，意思全错了。|For workers and peasants, what would be “maintained” is hunger and cold. The irony belongs to Mao.|同じ「維持」でも労働者や農民には飢えと寒さが続く。これは毛沢東の皮肉だ。']
   ],
   sides:[
    [0,'元旦声明的引文|New Year statement as quoted|元日声明の引用','开头已有评论者的称呼。到引号里才轮到声明的原话。|The opening labels are the commentator’s. The quoted statement begins inside the quotation marks.|冒頭の呼び方は論評者のもの。かぎ括弧に入って声明の文言が始まる。'],
    [6,'一月四日的评论|Comment of 4 January|一月四日の論評','这一天作者照引元旦声明的一句，紧跟着逐层反驳。|On 4 January the writer repeats one sentence of the New Year statement and argues against it clause by clause.|一月四日、筆者は元日声明の一文を引き、次々に反論を加えた。']
   ]}},
 'v4-50':{title:'先谈条件，先停战|Terms first, or a ceasefire first?|条件が先か、停戦が先か',
  prompt:'家里托人来问，既然要和谈，几时能停火？在十四日的声明里拣出一条自己关心的事。换成十九日行政院的决议，再看头一件要办的事。|Word comes from home. If there are to be peace talks, when will the shooting stop? Mark a term that matters to you on the 14th. Lay the resolution of the 19th over it and check what has to happen first.|家からことづてが届く。和平交渉をするなら、いつ砲声がやむのか。十四日の声明で気がかりな一項を選び、十九日の行政院決議では何が先に来るかを確かめる。',
  externals:[
   ['v4-53',0,'到二月，第一条分成两项|The first clause in February|二月に二つに分かれた第一条','惩办日本战争罪犯']
  ],
  board:{kind:'terms'}},
 'v4-51':{title:'一月里的三份公文|Three January documents|一月の三つの公文書',
  prompt:'报馆只留一小栏登消息。你若只抄十九日的决议，二十一日那篇评论就成了没头的话。把元旦和十四日的主张逐件补进去，看看发言人究竟在问哪两家。|You have one narrow column. Print only the resolution of the 19th and the comment of the 21st makes little sense. Put back the proposals of the 1st and 14th. Whose authority is being questioned?|紙面の空きは一段だけ。十九日の決議だけを載せると二十一日の論評の筋が通らない。元日と十四日の提案を補い、発言者が誰の権限を問うているかを読む。',
  externals:[
   ['v4-50',0,'十四日的声明全文|Statement of the 14th|十四日の声明全文','在下列条件的基础之上']
  ],
  board:{kind:'minutes',
   omissions:true,
   heading:'一月二十一日 · 对校|21 January · copy desk|一月二十一日・照合',
   speakers:[
    ['一日 · 蒋介石|1 · Chiang Kai-shek|一日・蒋介石','中共确切表示和平诚意，政府愿与商讨怎样停战。|Given a clear sign of the Communists’ sincerity, the government is willing to discuss how to cease hostilities.|中共が和平の誠意を明示すれば、政府は停戦の方法を協議する用意がある。','漏了这一句，便看不出一边说商讨停战，一边说先行停战，都是南京方面的话。|Without this, a reader misses that discussing a ceasefire and ceasing fire first both came from Nanjing.|これを省くと、停戦を協議するのも先に停戦するのも、南京側の提案だと分からない。'],
    ['十四日 · 毛泽东|14 · Mao Zedong|十四日・毛沢東','中共提出以八条为基础谈判。|The Communist Party proposes talks on the basis of eight terms.|中共は八条件を基礎に交渉を提案。','发言人说，十九日的决议把两件建议一齐撇开了。漏了这一件，读者只见到南京内部的争论。|The spokesman says the resolution passed over two proposals. Omit this one and all the reader sees is a dispute within Nanjing.|発言者は二つの提案を無視したと述べる。これを省くと南京内部の食い違いしか見えない。'],
    ['十九日 · 行政院|19 · Executive Yuan|十九日・行政院','双方立即先行无条件停战，并各派代表商谈。|Both sides should first cease fire unconditionally and at once, and appoint delegates for talks.|双方は直ちに無条件で停戦し、各自が代表を指名して協議する。','少了行政院这纸决议，评论里连连追问的先行二字就没了出处。|This resolution supplies the “first” that the commentator keeps questioning.|論評が繰り返し問う「まず」という順序は、この決議に出てくる。']
   ],
   joined:'发言人先说十九日对两件旧案不置可否，又拿行政院的决议去对总统的声明，追问南京到底以哪一份为准。|The spokesman says the resolution passes over both earlier proposals. He then sets the cabinet against the president and asks which proposal speaks for Nanjing.|発言者は十九日の決議が先の二案に触れないと指摘し、さらに行政院と総統のどちらの提案が有効かを問う。'}},
 'v4-52':{title:'判决消息和再捕要求|An acquittal and a demand for arrest|無罪判決と再逮捕の要求',
  prompt:'一份短讯，少排了“要求”两字，就成了冈村宁次已经被捕。逐日拆开法庭、发言人和答复的记录，替报馆守住这两个字。|Lose the words “calls for” in a headline and Okamura Yasuji appears to be back in custody. Check the court record, the demand and the reply in date order before the paper goes to press.|見出しから「要求」の二字が抜けると、岡村寧次が再逮捕されたことになる。入稿前に判決、発言、回答を日付順に確かめる。',
  references:[
   ['一月二十六日判决书节录 · 维基文库|Judgment of 26 January, extract · Wikisource|一月二十六日判決の抜粋・ウィキソース','https://zh.wikisource.org/zh-hans/%E5%9C%8B%E9%98%B2%E9%83%A8%E5%AF%A9%E5%88%A4%E6%88%B0%E7%8A%AF%E8%BB%8D%E4%BA%8B%E6%B3%95%E5%BA%AD%E5%88%A4%E6%B1%BA%E4%B8%89%E5%8D%81%E5%85%AB%E5%B9%B4%E5%BA%A6%E5%AF%A9%E5%AD%97%E7%AC%AC%E4%BA%8C%E5%8D%81%E5%85%AB%E8%99%9F']
  ],
  more:[
   [0,'一月二十六日两封中央社电讯|Two Central News Agency dispatches, 26 January|一月二十六日の中央通訊社電二件','于十六时由石美瑜庭长宣判无罪'],
   [8,'编注中的冈村宁次履历|The editors’ note on Okamura|編注にある岡村寧次の経歴','日本上海派遣军副参谋长']
  ],
  board:{kind:'dateline',
   chronicle:true,
   heading:'冈村宁次案 · 收件簿|Okamura case file|岡村寧次事件の記録',
   dates:[
    ['1.26|26 Jan|1月26日','军事法庭作出判决。|Judgment by the military tribunal.|軍事法廷の判決。'],
    ['1.28|28 Jan|1月28日','中共发言人发表谈话。|A Communist Party spokesman issues a statement.|中共の報道官が談話を発表。'],
    ['1.31|31 Jan|1月31日','南京方面的答复，见二月五日声明的引述。|Nanjing’s reply as quoted on 5 February.|二月五日の声明が引用する南京側の回答。'],
    ['2.05|5 Feb|2月5日','中共再发表声明，补叙一月底的事。|A further Communist statement looks back over the end of January.|中共が月末の出来事を振り返り、再び声明を出す。']
   ],
   cables:[
    [0,'判决|Judgment|判決','国防部审判战犯军事法庭宣判前日本中国派遣军总司令官冈村宁次无罪。|The Ministry of National Defence military tribunal acquits Okamura, former commander-in-chief of Japan’s China Expeditionary Army.|国防部の戦犯裁判軍事法廷は元支那派遣軍総司令官の岡村寧次に無罪を言い渡した。','落款是一月二十六日。判决书摘录另附，书中下一份材料是反对这一判决的谈话。|The judgment is dated 26 January. A separate transcription is linked. The next document in this file challenges the ruling.|日付は一月二十六日。判決文の翻刻は別掲。次の談話はこの判決に抗議したものだ。'],
    [1,'再捕|Re-arrest|再逮捕','中共发言人要求南京立即重新逮捕监禁冈村宁次。|The Communist spokesman demands that Nanjing immediately arrest and detain Okamura again.|中共の報道官は南京側に岡村の即時再逮捕と拘禁を要求。','二十八日的文件能证明提出了要求。末尾还向南京要答复。|This records a demand. The statement closes by asking Nanjing to reply.|二十八日の文書にあるのは要求だ。末尾では南京側の回答を求めている。'],
    [2,'答复|Reply|回答','据二月声明所引，南京发言人把这件事归入司法，反对列为和谈先决条件。|As quoted in February, Nanjing’s spokesman calls it a judicial matter and rejects it as a precondition for talks.|二月の声明によれば、南京の報道官は司法の問題であり、和平交渉の前提条件にはできないと答えた。','此处读到的是二月声明引的答话。不能把二月的反驳也署在一月的答复下面。|We have the reply as quoted in February. Do not attribute the later rebuttal to the January speaker.|ここで読めるのは二月の声明に引かれた回答。二月の反論を一月の回答に紛れ込ませてはいけない。'],
    [3,'后报|Later account|続報','二月五日的声明还说，一月三十一日冈村宁次已被送往日本。|The 5 February statement also says that Okamura was sent back to Japan on 31 January.|二月五日の声明には、一月三十一日に岡村を日本に送還したともある。','这是后来一篇所记。二十八日提出再捕要求时，写稿人还不能知道此事。|The later account supplies this detail. A writer on 28 January could not yet have reported it.|後の文書による記述。再逮捕を要求した二十八日の原稿には書けなかった。']
   ],
   future:'将日历推到下一件文书的日子，先前的记录仍旧在。|Advance to the next document. Earlier records remain available.|次の文書の日まで暦を進める。前の記録も引き続き読める。'}},
 'v4-53':{title:'和谈的第一项|The first item on the agenda|和平条件の第一条',
  prompt:'和谈的案卷交到你手里。照一月十四日的旧稿，第一条只有一行。把两件争执分别夹进去，看看哪一件是二月才明文添上的。|A file of peace terms arrives. Clause one takes up a single line in the January draft. Insert the two disputes separately. Which one did the February statement expressly add?|和平条件の書類が届く。一月十四日の原稿で第一条は一行だけ。二件の争いを別々に差し込み、二月に明記された追加分を確かめる。',
  externals:[
   ['v4-52',1,'一月二十八日要求再捕|Demand of 28 January|一月二十八日の再逮捕要求','重新逮捕监禁']
  ],
  board:{kind:'files',
   heading:'第一条 · 惩办战争罪犯|Clause 1 · punish war criminals|第一条・戦犯の処罰',
   objection:'一月十四日只列总目。以下均按二月五日声明摘意。|On 14 January there is only a heading. These summaries follow the statement of 5 February.|一月十四日には総項目だけがある。以下は二月五日の声明の要旨。',
   columns:['南京一月三十一日答复|Nanjing reply, 31 January|南京の一月三十一日回答','对看二月五日的申说|Compare the reply of 5 February|二月五日の説明と照合'],
   papers:[
    ['甲 · 日本战犯|A · Japanese war criminals|甲・日本の戦犯','对冈村宁次案，南京答称这是司法问题，同商谈和平无关。|Nanjing calls the Okamura case a judicial matter unrelated to peace talks.|南京側は岡村事件を司法の問題とし、和平交渉と無関係だと答えた。','冈村宁次获判无罪，是一月二十六日的事。中共发言人明说要在第一条加上这一项。|The acquittal came after the 14th. The Communist spokesman explicitly calls for adding this item to clause one.|無罪判決は十四日の後。中共の報道官は第一条にこの項目を加えると明言した。'],
    ['乙 · 内战战犯|B · Civil war cases|乙・内戦の戦犯','对于逮捕蒋介石等人的要求，南京答称和平不应有先决条件。|Asked to arrest Chiang and others, Nanjing responds that peace should have no preconditions.|蒋介石らの逮捕要求に、南京側は和平に前提条件を付けるべきでないと回答した。','中共发言人说，既拿惩办战犯作谈判基础，眼下就该防止所指的人逃走。|The Communist spokesman argues that if punishment is a basis for talks, those accused must at least be kept from leaving.|中共の報道官は、処罰を交渉の基礎とするなら、少なくとも指名された者の逃亡を防ぐべきだとした。']
   ],
   finding:'谈判基础、先决条件、眼前要办的事，三句话各有争执。这里列的是两边的主张，案卷里还没有共同签署的条文。|A basis for talks, a precondition and an immediate task are contested distinctions. The file records rival positions. There is no jointly signed clause here.|交渉の基礎、前提条件、今すぐの措置。どの言い方にも争いがある。ここにあるのは双方の主張で、共同で署名した条項はまだない。'}},
 'v4-54':{title:'进城前的一张缺员单|Vacancies in a city street|入城前の人員表',
  prompt:'听说要进城了。随队来的人只够照看两处，街上五处都在等人。排一回班，再照二月电报的办法，把三月份拿来学做城里的事。|The order to enter the city is expected. Two people can take up posts, and five doors need opening. Draw up a roster, then try the telegram’s proposal to spend March learning city work.|入城が近い。同行者で担当できるのは二か所、街には五か所の仕事がある。いったん割り振り、二月の電報に従って三月に都市の仕事を学んでみよう。',
  model:true,
  board:{kind:'cityDuty'}},
 'v4-55':{title:'北平以外的“全面”|How far does a local peace travel?|北平の和平と「全面」和平',
  prompt:'北平的事和平解决了。外埠的读者来信问，本地能否照办？先看图上哪一处已办成，再把几处发言的机关标出来，找一个说话能算数的。|Beiping has reached a local settlement. A reader elsewhere asks if the same can be done at home. First mark the place where it has happened. Locate the offices making statements. Who can speak for them all?|北平は平和的に解決した。うちの町でもできるか、とよそから投書が来る。実現した場所を確かめ、発言した機関を地図に置いて、全体を代表できるのは誰かを考える。',
  more:[
   [9,'注八 · 孙科在广州|Note 8 · Sun Fo in Guangzhou|注八・広州の孫科','现政府已迁穗办公'],
   [12,'注十一 · 上海的四项意见|Note 11 · four points in Shanghai|注十一・上海での四項目','北平局部和平成了骗局']
  ],
  board:{kind:'survey',
   heading:'二月十五日 · 一地与各地|15 February · local settlements|二月十五日・各地の和平',
   box:[116.5,31.5,38],
   towns:[
    ['beiping',15,4],
    ['hankou',-17,7],
    ['nanjing',16,-22],
    ['guangzhou',18,-7],
    ['shanghai',16,20]
   ],
   steps:['湖北与南京|Hubei and Nanjing|湖北と南京','南京与广州|Nanjing and Guangzhou|南京と広州','上海的答记者问|Press in Shanghai|上海の記者会見'],
   layers:['已办成的事|Settlement in hand|実現したこと','各地的说法|Public positions|各地の発言'],
   sheets:[
    [
     [
      ['cpc','-','-','-','-'],
      '红星 · 北平已由傅作义协助解放军和平解决。|Red · Fu Zuoyi helped the PLA reach a peaceful settlement in Beiping.|赤・北平では傅作義が解放軍に協力し平和的に解決。',
      '以二月十五日这篇评论为限。文中说别处也有人希望照办，未说都已办到。|This map is limited to the commentary of 15 February. Others are reported to want such a settlement. That is the extent of the claim.|二月十五日の論評の範囲で読む。他の土地にも希望者がいるというところまでだ。'
     ],
     [
      ['cpc','gui','nanjing','-','-'],
      '褐 · 桂系白崇禧　绿 · 南京方面　红 · 北平|Brown · Bai Chongxi, Guangxi clique. Green · Nanjing. Red · Beiping.|褐・広西派の白崇禧　緑・南京側　赤・北平',
      '先有白崇禧与湖北省参议会要求言和。蒋介石元旦发表有条件的声明，八日又遣张群到汉口争取白的支持。|Bai Chongxi and the Hubei assembly pressed for peace. Chiang attached terms in his New Year statement and sent Zhang Qun to Hankou on 8 January to seek Bai’s support.|白崇禧と湖北省参議会が先に和平を求めた。蒋介石は元日に条件を示し、八日には張群を漢口に派遣して白の支持を求めた。'
     ]
    ],
    [
     [
      ['cpc','-','-','-','-'],
      '红 · 仍只标北平一处。|Red · still only Beiping.|赤・引き続き北平一か所。',
      '行政院换了办公地点，北平的办法没有因此就成了全国的协定。|The cabinet has moved. That does not make Beiping’s settlement a national agreement.|行政院の移転で北平の解決が全国協定になるわけではない。'
     ],
     [
      ['cpc','-','nanjing','republic','-'],
      '绿 · 代总统在南京，行政院在广州。红 · 北平。|Green · acting president in Nanjing, cabinet in Guangzhou. Red · Beiping.|緑・代総統は南京、行政院は広州。赤・北平。',
      '李宗仁愿谈八条。注八记孙科在广州声明，惩办战犯一节不能接受。谈判的代表纵使派了，能带去哪一家的话？|Li Zongren is prepared to discuss the eight terms. Note 8 records Sun Fo in Guangzhou rejecting punishment of war criminals. Which position could a delegate carry?|李宗仁は八条件を協議する用意があった。注八によれば広州の孫科は戦犯処罰を拒んだ。代表が持参できるのはどちらの立場か。'
     ]
    ],
    [
     [
      ['cpc','-','-','-','-'],
      '红 · 北平已有地方解决。|Red · the local settlement in Beiping.|赤・北平では地方的解決が成立。',
      '一月二十七日，国防部说此举有助于「保全北平故都基础与文物古迹」。二月九日，该部政工局长邓文仪却说「北平局部和平成了骗局」。|On 27 January the Defence Ministry praised the settlement for protecting the old capital and its historic sites. On 9 February Deng Wenyi of the same ministry called the Beiping settlement a sham.|一月二十七日、国防部は古都北平の基盤と文化財、史跡の保全に役立ったと評価した。二月九日、同じ国防部の政工局長鄧文儀は、北平の局地的和平をまやかしと呼んだ。'
     ],
     [
      ['cpc','-','nanjing','-','republic'],
      '绿 · 上海发言，南京未事先过目。红 · 北平。|Green · a statement in Shanghai, unseen in advance by Li in Nanjing. Red · Beiping.|緑・上海での発言を南京の李は事前に見ていない。赤・北平。',
      '邓文仪说自己站在国防部立场，四项意见未先送李宗仁过目。上海标的是发言地点，不据此把整个国防部搬到上海。|Deng Wenyi says he speaks for the ministry. He did not show Li his four points beforehand. Shanghai marks the statement, not the ministry’s headquarters.|鄧文儀は国防部の立場で発言したといい、四項目を事前に李宗仁に示していない。上海は発言地であり、国防部の所在地を示す印ではない。'
     ]
    ]
   ]}},
 'v4-56':{title:'报馆的两封来稿|Two pieces of copy|新聞社に届いた二つの文面',
  prompt:'把报馆接到的两段材料分排左右。第一遍看日子，第二遍看收信人，第三遍把各自省不得的半句话排回去。|Set two pieces of copy side by side. Check their dates, then their intended readers, then the half-sentence that cannot be cut from either one.|二つの文面を左右に組む。日付、宛先の順に照合し、どちらからも省けない半句を元へ戻す。',
  board:{kind:'pairing',
   heading:'剪报与指示|Clipping and directive|切り抜きと指示',
   sides:['中央社电|Central News Agency|中央通訊社電','特别宣传指示|Publicity directive|特別宣伝指示'],
   lenses:[
    ['日子|Datelines|日付','一月二十六日由中央社发出。二十八日中共发言人逐段引用。|Filed on 26 January. Quoted by the Communist spokesman on the 28th.|一月二十六日配信。二十八日に中共報道官が引用。','二月十三日由国民党中央宣传部发出。十六日这篇评论把它引出来。|Issued on 13 February by the Kuomintang publicity department. Quoted in the commentary on the 16th.|二月十三日に国民党中央宣伝部が発し、十六日のこの論評が引用。','报上评论的日期迟于所引的文件。不要把十六日写成发指示的日子。|Both commentaries postdate their sources. The 16th belongs to the comment, not the directive.|いずれも論評の日付は引用した文書より遅い。十六日は論評の日だ。'],
    ['收件人|Audience|宛先','南京政府发言人借通讯社公开讲话，催中共指派代表。|Through the news agency, Nanjing publicly presses the Communists to appoint delegates.|南京の政府報道官は通信社を通して中共に代表の指名を促した。','这回先把驳斥的办法发给各党部、各党报。|The party issues instructions to its own branches and newspapers on how to rebut criticism.|今度は各党部と党機関紙に反論の仕方を指示した。','读者能直接读到消息。第二份先交到写消息的人手里。|The first went to the reading public. The second went to the people who would write the news.|第一の文面は一般読者へ。第二は報道する側に向けられた。'],
    ['不能删的半句|Keep the qualification|省けない半句','说要早日结束战争，又把约定地点、派定代表的事向中共提出。|It urges an early end to war and presses the Communists to name delegates and agree a venue.|早期終戦を求め、中共に代表の指名と場所の決定を迫った。','把作战到底同无条件投降相较，又反对接受一月十四日的八条。|It prefers fighting on to unconditional surrender and rejects the eight terms of 14 January.|無条件降伏するくらいなら戦い抜くとし、一月十四日の八条件にも反対。','两份材料都有各自的条件。二月十六日评论抓住的，是其中关于惩办战犯的一项。|Each text has its qualifications. The commentator on 16 February singles out the dispute over punishing war criminals.|どちらにも条件が付く。二月十六日の論評は、とりわけ戦犯処罰をめぐる争いを取り上げた。']
   ]}},
 'v4-57':{title:'把答复按人归档|Who said what about responsibility?|責任を語ったのは誰か',
  prompt:'把三个人的话各归一页。先照引号里的字记，再把作者的批语放到旁边。若把两栏混抄，李宗仁便亲口说了一句自己没有说的话。|Give each speaker a page. Copy the words inside quotation marks, then add the writer’s comments alongside. Mix the columns and Li Zongren will have said something he never actually said here.|発言者ごとに一枚をあて、引用と筆者の論評を分ける。二つの欄を混ぜると、李宗仁が自分では口にしていないことを言ったことになる。',
  externals:[
   ['v4-50',0,'八条原文|All eight terms|八条件の原文','惩办战争罪犯'],
   ['v4-56',0,'二月十三日的指示|Directive of 13 February|二月十三日の指示','各党部各党报']
  ],
  more:[
   [3,'孙科的元旦广播|Sun’s New Year broadcast|孫科の元日放送','可惜当时各方'],
   [5,'李宗仁怎样写黄河南北|Li on the Yellow River region|李が語る黄河の南北','黄河南北'],
   [6,'作者自己注明没有明说|Where the author flags the inference|明言していないと断る箇所','也没有说共产党']
  ],
  board:{kind:'files',
   heading:'战争责任 · 分人立卷|Responsibility by speaker|戦争責任・発言者別',
   columns:['所引声明大意|Statement in substance|引用された声明の要旨','添上作者的批语|Add the writer’s reading|筆者の論評を添える'],
   papers:[
    ['蒋介石|Chiang Kai-shek|蒋介石','元旦称政府本想商谈，共产党阻碍各项协议实行，政府才动员军队。|On New Year’s Day he says the government wanted negotiations but the Communists obstructed agreements, forcing mobilization.|元日、政府は協議を望んだが共産党が合意の実行を妨げ、動員を余儀なくされたと述べる。','作者把这个说法同二月宣传指示所讲中共应负破坏和平之责接在一起。|The author links this to the February publicity directive blaming the Communists for breaking the peace.|筆者は和平を破った責任を中共に負わせる二月の宣伝指示と結び付けた。'],
    ['孙科|Sun Fo|孫科','元旦晚间广播说各方未能放弃自己的小利害，还提到全国人民努力不够。|In a broadcast that evening he says the parties failed to put petty interests aside and the public did too little.|元日夜の放送で各方面が小さな利害を捨てきれず、国民の努力も足りなかったと述べた。','作者用平均地权四字打趣，说照此就要把责任平分给各方。平分二字是批语。|Playing on a slogan about equal land rights, Mao says this divides the blame equally. “Equally” is the gloss.|毛沢東は「平均地権」をもじって責任を各方面に等分したと評した。等分は筆者の言葉だ。'],
    ['李宗仁|Li Zongren|李宗仁','一月二十二日说到黄河南北的浩劫，声明里又说「中共方面所提八条件，政府愿即开始商谈。」|On 22 January Li describes the devastation on both banks of the Yellow River. He adds, “The government is willing to begin discussions at once on the eight terms proposed by the Communist Party of China.”|一月二十二日、李は黄河の南北の惨状を語り、「中共側の提出した八条件について、政府はただちに協議を始める用意がある」と述べた。','第六段开头的「照我的意见，责任应全归国民党」，是毛泽东学着李的口气说的。第七段特意注明，李并没有这样说。作者是从战祸发生的地方和第一条惩办战犯推论的。|At the start of §6, “in my opinion the Kuomintang must take all the blame” is Mao speaking in Li’s voice. Mao says in §7 that Li did not say this. He draws the inference from the location and the first term on war criminals.|第六段冒頭の「私に言わせれば、責任はすべて国民党が負うべきだ」は毛沢東が李の口ぶりをまねたもの。第七段で李自身はそう言っていないと断る。戦禍の場所と戦犯処罰の第一条からの推論だ。']
   ],
   finding:'愿意商谈八条，只能先记成愿意谈。至于责任归谁，还须辨明是发言人明讲的，还是评论者推出来的。|Record readiness to discuss the eight terms as just that. On responsibility, separate explicit claims from the commentator’s inferences.|八条件を協議する用意は、まずそのまま記す。責任の所在については、本人の発言と論評者の推論を分ける。'}},
 'v4-59':{title:'把通知送在会前|Send the agenda in time|会議の前に知らせる',
  prompt:'县里要给两所小学分煤。开会的通知已经拟好，先删去几句，再挑个时候送去。要是校长到了，煤账还在学校，这个会照样开不成。|Two schools must share a supply of coal. Shorten the notice and decide when to deliver it. If the heads arrive without their coal ledgers, the meeting will have to wait.|小学校二校に石炭を分ける。会議通知を何行か削り、いつ届けるかを決める。校長は来ても石炭の台帳が学校に残っていては、話は進まない。',
  model:true,
  board:{kind:'agenda'}},
 'v4-60':{title:'“四月一日”这几个字|What happened on the first of April?|「四月一日」の中身',
  prompt:'报纸送到外县，开头提到南京四月一日的惨案。你没看见先前的消息。把注二里的学校、游行和伤亡补在纸边，回头看作者还加了哪一层判断。|The paper arrives in an outlying county. You missed the earlier news. Fill in the schools, march and casualties from note 2. Then return to the political judgment the writer adds.|地方に届いた新聞が南京の四月一日事件に触れている。前の報道を読んでいない。注二から学校、行進、死傷者を余白に補い、筆者がどんな政治的判断を加えたかを読む。',
  externals:[
   ['v4-50',0,'一月提出的八项条件|The eight terms of January|一月の八条件','在下列条件的基础之上']
  ],
  board:{kind:'restore',
   heading:'南京 · 正文和注二|Nanjing · text and note 2|南京・本文と注二',
   keys:['补读注二|Read note 2|注二を補う','四月四日评论|4 April comment|四月四日の論評'],
   pages:[
    ['四月一日|1 April|四月一日','南京十一所专科以上学校，六千多名学生游行。|Over 6,000 students from eleven institutions of higher education marched in Nanjing.|南京の専門学校以上の十一校から六千人余りが行進した。','作者说这次惨案的发生有政治上的原因。|The author argues that the violence had political causes.|筆者は事件に政治的な原因があったと論じる。','人数和学校数出在编注里。|Both numbers come from the editors’ note.|人数と学校数は編注にある。'],
    ['街上的要求|The demand in the street|街頭の要求','学生要求南京方面接受中共的八项和谈条件。|The students called for acceptance of the Communist Party’s eight peace terms.|学生は南京側に中共の和平八条件の受け入れを求めた。','作者把南京方面对八项条件的态度，特别是惩办战犯一项，同这件事连了起来。|Mao connects the incident to Nanjing’s stand on the terms, particularly the punishment of war criminals.|毛沢東はこの事件を南京側の八条件、とくに戦犯処罰への姿勢と結び付けた。','要求接受全部八条，同评论着重点出的一条，须分开记。|The marchers’ demand covers eight terms. The writer singles out one.|学生の要求は八条件。論評はとくに一項を挙げる。'],
    ['事后|Afterwards|事件の後','据注二，军警特务殴打学生，二人死亡，一百余人受伤。|According to note 2, troops, police and agents beat the students. Two died and over a hundred were injured.|注二によれば軍、警察、特務が学生を殴打し、二人が死亡、百人余りが負傷した。','作者主张从查办这件事做起，看南京方面有没有谈判诚意。|The author makes action over the violence a test of Nanjing’s good faith in negotiations.|筆者は事件の処理を南京側の交渉の誠意を測る試金石とした。','文中要求逮捕和严惩有关人员。文件本身没有交代这些要求后来是否实现。|The demand for arrests and severe punishment does not establish what was done later.|逮捕と厳罰の要求がある。その後の実施状況はここからは分からない。']
   ],
   compare:['原来的读者也许读过前几天的报道。今天从注二读起。|A reader then may have seen earlier reports. Begin with note 2.|当時の読者は数日前の報道を見たかもしれない。まず注二から読む。','注是后来编的。要知道四月四日这篇评论的主张，还得摊开正文。|This is a later editorial note. Open the text for the argument made on 4 April.|後から付いた編注だ。四月四日の主張は本文に戻って確かめる。','只读评论，学生本来要什么还不十分明白。|The comment alone leaves the students’ demand unclear.|論評だけでは学生が何を求めたかが見えにくい。','游行要求接受八条。评论又追问，谈判中说愿意商谈这些条件，眼前的案子怎么办？|The marchers call for all eight terms. The commentary asks what willingness to discuss them means for the case at hand.|学生は八条件の受け入れを求めた。論評は交渉に応じるなら目前の事件をどう扱うのかと問う。']}},
 'v4-61':{title:'署名下面还有纸|More paper below the signatures|署名の下に続く文書',
  prompt:'四月二十一日，给解放军的命令传下来了。南京不肯签字，地方若愿停战，还能谈么？对看第三、四项。读到毛泽东、朱德署名，命令就完了。再展开后来编书时附的注一。|An order reaches the People’s Liberation Army on 21 April. Nanjing has refused to sign. May a local authority still negotiate? Compare points 3 and 4. The order ends at Mao’s and Zhu’s signatures. Then unfold note 1, added later by the editors.|四月二十一日、解放軍への命令が下った。南京が調印を拒んでも、地方が停戦を望めば交渉できるか。第三、第四項を比べる。毛沢東と朱徳の署名で命令は終わる。その下に後から付いた注一を開く。',
  more:[
   [0,'开头写给谁|To whom the order is addressed|命令の宛先','各野战军全体指挥员'],[5,'南京签字的另一种情形|When Nanjing could still sign|南京がなお調印できる場合','再一次给该政府以签字的机会'],
   [6,'命令的署名|Signatures on the order|命令の署名','军事委员会主席'],
   [9,'注一 · 哪一天提交|Note 1 · submission date|注一・提出の日','四月十五日'],
   [56,'最后修正案的末句|Last sentence of the draft|最終修正案の末文','本协定于签字后立即生效']
  ],
  board:{kind:'signatures'}},
 'v4-64':{title:'筹备会发出请柬|Invitations for a conference yet to meet|まだ開かれていない会議の招待状',
  prompt:'六月十五日，你在北平帮筹备会誊名单。一张纸抄下提议请来的代表，一张记讲话中所讲的朋友和被排除的人。有人可以写上两张，哪一张也还当不得签到簿。|Beiping, 15 June. Draw up two lists for the preparatory committee. One names groups proposed for representation. The other records whom the speech includes as friends and whom it excludes. A name may appear twice. Neither sheet proves attendance.|六月十五日の北平。準備会で二枚の名簿を清書する。一枚は会議に代表を送るよう提案された人々、もう一枚は演説で友とされた人々と除外された人々。同じ人が両方に入っても、出席簿にはならない。',
  more:[
   [2,'拟请哪些代表|The proposed delegations|想定した代表','国内少数民族和海外华侨'],
   [15,'注一 · 筹备会实到人数|Note 1 · actual attendance in June|注一・六月の準備会の出席者数','一百三十四人']
  ],
  board:{kind:'roster',
   heading:'筹备会 · 照两段明列的称呼登记|Preparations · groups named explicitly|準備会・二つの段落に明記された呼称',
   lists:['拟有代表参加 · 第三段|Proposed representation · §3|代表の参加を想定・第三段','统一战线明列 · 第七段|Named in the united front · §7|統一戦線に列挙・第七段','讲话列为例外 · 第七段|Explicitly excluded · §7|明記された除外対象・第七段'],
   cards:[
    ['各民主党派、人民团体、各界民主人士|Democratic parties, people’s organizations and democrats from all walks of life|各民主党派、人民団体、各界の民主人士','讲话主张请代表参加，未在这里逐个圈定人选。|The speech calls for representatives without naming each one.|代表の参加を求めたが、個々の人選はここにない。',1],
    ['国内少数民族、海外华侨|National minorities and overseas Chinese|国内少数民族と海外華僑','名单从国内写到国外，不限于北平到会的这些人。|The proposed representation extends beyond Beiping and beyond China.|その範囲は北平だけでなく海外にまで及ぶ。',1],
    ['工人、农民|Workers and peasants|労働者と農民','讲话转到统一战线，从这两项说起。|The speaker begins with these two when describing the united front.|統一戦線を説明する際に最初に挙げた二つ。',2],
    ['城市小资产阶级、民族资产阶级|Urban petty bourgeoisie and national bourgeoisie|都市小ブルジョア階級と民族ブルジョア階級','同是讲到资产阶级，作者在这里划了界。|Here the speaker draws a distinction within the bourgeoisie.|同じブルジョア階級でも、ここで線を引いた。',2],
    ['设例 · 团体推举的工人|Example · a worker chosen by an organization|仮の例・団体の推薦を受けた労働者','一处记他受谁推举，一处记他的阶级。这里只是设例，不是当日到场的证据。|One entry records who chose the worker, the other a class. This example supplies no evidence of attendance.|一枚には推薦母体、もう一枚には階級を記す。仮の例であり、実際の出席は示さない。',3],
    ['官僚资产阶级、国民党反动派等|Bureaucrat bourgeoisie, Kuomintang reactionaries and others|官僚ブルジョア階級、国民党反動派など','帝国主义者、封建主义者和帮凶们也列在除外的一边。|The exclusions also name imperialists, feudalists and accomplices.|帝国主義者、封建主義者、手先も除いている。',4]
   ],
   finish:'只按作者在这两处明列的称呼分抄。一个工人也可以是团体的代表。注一说筹备会第一次全会有二十三个单位、一百三十四人到会。那是六月的筹备会。|The columns follow the wording of two different passages. A worker might also represent an organization. Note 1 counts 134 participants from 23 bodies at the first preparatory session in June.|二つの段落に明記された呼称を写した。労働者が団体の代表を兼ねることもある。注一の二十三団体、一三四人という数字は六月の準備会第一回全体会議のものだ。'}},
 'v4-63':{title:'长江上的四月和七月|The Yangtze in April and July|長江の四月と七月',
  prompt:'据英国首相艾德礼说，紫石英号原定接替驻南京的伴侣号。船行到镇江附近，却打响了。把江上情形先记到四月为止，对一对英国首相和解放军发言人说的“许可”。再翻开注一后半页，已是三个月以后的事了。|According to Prime Minister Attlee, HMS Amethyst was to relieve HMS Consort at Nanjing. Fighting broke out near Zhenjiang. Close the log at the end of April. Whose permission do the British prime minister and the PLA spokesman have in mind? The rest of note 1 takes us three months further on.|アトリー英首相によると、アメジストは南京のコンソートと交代するはずだった。ところが鎮江付近で砲火が交わされた。航海日誌をいったん四月末で閉じる。英首相と解放軍報道官のいう許可は誰の許可か。注一の後半を開くと、もう三か月後だ。',
  references:[
   ['英国下院 · 四月二十六日答问|House of Commons · 26 April debate|英下院・四月二十六日の質疑','https://api.parliament.uk/historic-hansard/commons/1949/apr/26/attacks-on-hm-ships-china'],
   ['英国皇家海军 · 四艘舰只的记录|Royal Navy · the four ships|英国海軍・四隻の記録','https://www.royalnavy.mod.uk/news/2019/may/09/190509-rn-commemorate-yangtze']
  ],
  more:[
   [4,'注三 · 艾德礼的说法|Note 3 · Attlee’s position|注三・アトリーの発言','国民党政府的许可']
  ],
  board:{kind:'riverLog'}},
 'v4-65':{title:'一九四九年六月的名单|Who counts as “the people” in June 1949?|一九四九年六月の「人民」の範囲',
  prompt:'案头有两份名册，一份记民族资产阶级，一份记官僚资产阶级。只差前面几个字，发言、集会、选举，文章里便分作两样写。把两份名册并起来读。|Two registers, one headed “national bourgeoisie”, the other “bureaucrat bourgeoisie”. The first word changes what the essay says about speaking, meeting and voting. Compare the entries side by side.|手元の名簿は民族ブルジョア階級と官僚ブルジョア階級の二冊。先頭の二字で、発言、集会、選挙に関する記述が変わる。二冊を並べてみる。',
  externals:[
   ['v4-64',6,'半月前讲话里的朋友|Friends in the speech a fortnight earlier|半月前の演説で友とされた人々','我们的朋友']
  ],
  more:[[22,'官僚资产阶级即垄断资产阶级|The term monopoly bourgeoisie|独占ブルジョア階級の意味','官僚资产阶级即垄断资产阶级'],[31,'当时为什么又要团结民族资产阶级|Why seek an alliance at this stage?|なぜこの段階で民族ブルジョア階級と団結するのか','团结民族资产阶级']],
  board:{kind:'rights'}},
 'v4-66':{title:'从一封信里剪出两条|Two cuttings from one letter|同じ手紙から取った二つの切り抜き',
  prompt:'电讯稿上有一句，说美国政府无力控制中国内战的结局。把下一条也剪下来，看看艾奇逊还主张美国做什么。再读毛泽东的解释，给他自己的话另画一道线。|Your wire copy says the US government could not control the outcome of the Chinese civil war. Cut out the next passage as well. What does Acheson still urge the US to do? Mark where Mao’s interpretation begins.|通信原稿には中国内戦の結末は米政府の力では左右できなかったとある。次の箇所も切り抜く。アチソンはなお何をすべきだと説くのか。毛沢東自身の解釈には別の線を引く。',
  references:[
   ['美国国务院史料 · 送呈信与白皮书的日期|US State Department · dates of the letter and White Paper|米国務省史料・送付状と白書の日付','https://history.state.gov/historicaldocuments/frus1949v09/d1443']
  ],
  more:[
   [8,'另一处引文的上下文|Context of the second quotation|二つ目の引用の前後','目前和将来']
  ],
  board:{kind:'underlines',
   heading:'送呈杜鲁门的信 · 文中译引|Letter to Truman as quoted|トルーマン宛ての書簡の引用',
   context:'分开读信和评论|Separate letter and comment|書簡と論評を分ける',
   lines:[
    [7,'已经发生|Outcome|すでに起きたこと','超出美国政府控制的能力|was beyond the power of the United States government to control|アメリカ政府の力ではどうにもならなかった','说的是内战已经出现的结局。下文还说试图左右中国内部的力量而未获成功。|The reference is to the outcome of the war. The letter also says the US tried without success to influence forces within China.|すでに生じた内戦の結末を指す。中国内部の諸勢力に働きかけたが成功しなかったともいう。'],
    [8,'今后的主张|Future policy|今後の主張','目前和将来|now and in the future|現在も将来も','再往下读到鼓励二字，时日已经换了。艾奇逊讲的是今后应当支持哪些发展。|When Acheson calls for encouragement the time has shifted. He is speaking of developments the US should support.|奨励という言葉のところでは時が移っている。これからどんな動きを支持すべきかという話だ。'],
    [16,'作者的解释|Mao’s reading|筆者の解釈','这就是说|In other words|つまり','从这里起，推翻现行制度是毛泽东对鼓励一语的解释。把后半句圈进艾奇逊的引号，便张冠李戴了。|Overthrowing the system is Mao’s interpretation of “encourage”. It would be a misattribution to put it inside Acheson’s quotation.|体制を覆すというのは毛沢東による「奨励」の解釈だ。アチソンの引用符の中に入れると発言者が違ってしまう。']
   ],
   sides:[
    [7,'上段|First cutting|前の切り抜き','本段开头是作者的概括，写到信中说才是引文。|The paragraph starts with Mao’s summary. He then introduces the quotation from the letter.|この段落は毛沢東の要約から始まり、書簡を紹介したあとに引用が来る。'],
    [8,'下段|Next cutting|次の切り抜き','这一段也是先议论，再引信。两处英文均按本书中文引文译出。|Again, comment precedes quotation. The English in this reader translates the Chinese quotations as printed.|ここでも論評が先で、引用が後だ。読本の訳文は本書の中国語の引用に基づく。']
   ]}},
 'v4-67':{title:'送别的对象，劝说的对象|The man leaving and the people addressed|去る人と、語りかける相手',
  prompt:'校对送别文章，先看送谁。把题目暂时折住，顺着闻一多和朱自清读到倒数第二段，看看留下来听这些话的是哪些人。|Proofread a farewell. First identify the man leaving. Fold back the title and follow Wen Yiduo and Zhu Ziqing to the next-to-last paragraph. Who is still here to hear these words?|送別の文章を校正する。まず誰を送るのか。題を隠し、聞一多と朱自清をたどって最後から二段目まで読む。残ってこの言葉を聞くのは誰か。',
  references:[
   ['美国国务院史料 · 送呈信与白皮书的日期|US State Department · dates of the letter and White Paper|米国務省史料・送付状と白書の日付','https://history.state.gov/historicaldocuments/frus1949v09/d1443']
  ],
  more:[
   [16,'倒数第二段的听众|Audience in the penultimate paragraph|終わりから二段目の聞き手','一部分知识分子'],
   [17,'文末两句话|Two closing sentences|末尾の二文','司徒雷登走了'],
   [25,'注七 · 闻一多|Note 7 · Wen Yiduo|注七・聞一多','在昆明被国民党特务暗杀'],
   [26,'注八 · 朱自清|Note 8 · Zhu Ziqing|注八・朱自清','终因贫病在北平逝世']
  ],
  board:{kind:'files',
   heading:'送别文章 · 人名索引|A farewell · index of names|送別文・人名索引',
   columns:['照人名读|Read for the name|名前をたどる','再看话向谁讲|Trace the appeal|呼びかけの相手をたどる'],
   papers:[
    ['司徒雷登|John Leighton Stuart|スチュアート','开头那天是八月五日。按文章说法，白皮书发表时，大使已离南京，还没到华盛顿。|On 5 August, the day of publication of the White Paper, the article places the ambassador between Nanjing and Washington.|八月五日、白書が出た時、大使は南京を離れ、まだワシントンに着いていなかったと書く。','文末再点大使，紧挨在前的一段却在商量怎样说服国内一部分知识分子和其他人。|Stuart reappears at the very end. Just before that the subject is how to persuade some intellectuals and others at home.|結びに大使が再登場する。直前の話題は国内の一部の知識人らをいかに説得するかだ。'],
    ['闻一多|Wen Yiduo|聞一多','诗人、教授。注七记一九四六年七月十五日在昆明遇刺。|A poet and professor. Note 7 records his assassination in Kunming on 15 July 1946.|詩人、教授。注七によると一九四六年七月十五日、昆明で暗殺された。','文章把不肯屈服的闻一多写给活着的同辈看。作者提到他时，距事发已三年。|Mao holds up Wen’s refusal to yield for his surviving peers. Three years have passed since his death.|屈しなかった聞一多を同時代の人に示す。執筆時には死から三年がたっていた。'],
    ['朱自清|Zhu Ziqing|朱自清','据注八，一九四八年六月朱自清签名抗议美国扶植日本，拒领美援面粉。八月十二日因贫病去世。|According to note 8, in June 1948 Zhu signed a declaration protesting US support for Japan and refusing US aid flour. He died in poverty and illness on 12 August.|注八によれば一九四八年六月、米国の日本扶植政策に抗議し、米国援助の小麦粉受領を拒む声明に署名。八月十二日に貧困と病のため死去した。','正文写宁可饿死，是说他的决心。问他因何逝世，还得看注八。|The phrase about choosing starvation expresses resolve. For the account of his death, read note 8.|餓死しても、という本文の言葉は決意を表す。死の事情は注八で確かめる。']
   ],
   finding:'标题送司徒雷登。中间举已经去世的两个人作榜样。临收笔时，作者把话转到对美国还存有幻想的人身上。|Stuart is the subject of the farewell. The two men offered as examples had already died. Near the end Mao turns to people he thinks still have illusions about the United States.|題はスチュアートを送る。手本に挙げる二人はすでに亡い。結び近くで筆者はアメリカにまだ幻想を抱くと考える人々に話を移す。'}},
 'v4-68':{title:'白皮书的选稿桌|On the White Paper editor’s desk|白書の資料を選ぶ机',
  prompt:'一九四九年八月，学校里正开讨论白皮书的座谈会。你替同学编一页材料。每写一句按语，都得把来路交代清楚。手里这几张剪报，到底够写到哪一步？|August 1949. Your school is discussing the US White Paper on China. Put together a one-page handout. Each editorial line must name its sources. How much will the cuttings actually support?|一九四九年八月、学校で米国の中国白書をめぐる座談会が開かれている。配布用の一枚を編む。注記には根拠が要る。手元の切り抜きからどこまで書けるか。',
  externals:[
   ['v4-66',7,'《丢掉幻想，准备斗争》中的另一处引文|Another passage in Discard Illusions and Prepare for Struggle|「幻想を捨て、闘争に備えよ」にある別の引用','艾奇逊在他的信中说']
  ],
  references:[
   ['艾奇逊送呈信英文 · China Heritage 录文|Acheson’s letter in English · China Heritage|アチソンの送付状英文・China Heritage 所収','https://chinaheritage.net/journal/white-paper-red-menace/'],
   ['美国国务院史料 · 送呈信与白皮书的日期|US State Department · dates of the letter and White Paper|米国務省史料・送付状と白書の日付','https://history.state.gov/historicaldocuments/frus1949v09/d1443']
  ],
  more:[
   [0,'当时的学校和报馆也在讨论|Debates in schools and newspapers|学校と新聞社での討論','各种讨论白皮书的座谈会正在开']
  ],
  board:{kind:'letter',
   heading:'座谈会 · 附在按语前面的材料|Evidence for the handout|座談会・注記に添える資料',
   entries:[
    ['七月三十日 · 编选的说法|30 July · selection policy|七月三十日・編集方針','据文中所引，艾奇逊说，找到的材料虽有批评美国政策的也没有删略。|Acheson is quoted as saying that even material critical of US policy was retained among the items found.|本文の引用によれば、アチソンは見つかった資料のうち米国の政策を批判するものも省かなかったと述べた。'],
    ['同一封信 · 关于舆论|Same letter · public opinion|同じ書簡・世論','艾奇逊把政府能听取有见识和批评性的舆论说成制度的长处。|Acheson credits the system with responsiveness to informed and critical public opinion.|アチソンは見識ある批判的世論に政府が応じることを制度の長所とした。'],
    ['八月二十八日 · 评论|28 August · commentary|八月二十八日・論評','毛泽东问，反对美国外交政策的人们说了许多话，美国政府听进去了多少？|Mao questions how far Washington listened to people opposing US foreign policy.|アメリカの外交政策に反対する人々の声を米政府がどれほど聞いたのかと、毛沢東は問う。'],
    ['另校 · 英文的一句|Compare · the English wording|照合・英語の一文','按送呈信英文，现有材料中，没有一件是因为批评政策或者日后可能成为批评的依据而删的。|“No available item has been omitted because it contains statements critical of our policy or might be the basis of future criticism.”|送付状の英文では、政策への批判を含むことや、のちに批判の根拠となりうることを理由に、省いた資料はないという。']
   ],
   support:[1,6,15,9],
   claims:[
    ['书中自称收了批评材料。|The compilers say they included criticism.|編者は批判的資料も収めたという。','署名不能删。手头有艾奇逊的说明，可以照此转述。|Keep the attribution. Acheson’s account supports the reported claim.|発言者名を残そう。アチソンの説明としてなら伝えられる。'],
    ['两人争的是谁的意见得到了听取。|The two writers disagree over whose views got a hearing.|二人は誰の意見が聞かれたかを争っている。','一人说制度能听取批评，一人问哪些人的批评。并列两段，读者才能自己对勘。|One speaks of responsiveness to criticism. The other asks whose criticism. With both passages present the reader can judge.|一方は批判に応じる制度を語り、他方は誰の批判かを問う。二つを並べて読み手が確かめられる。'],
    ['各种意见一件不缺。|Every view is represented.|あらゆる意見が漏れなく載った。','即便四张都贴上，找到的材料也还不是天下所有的意见。还得查编书时到手的档案、选目和未收入的来件。|Even all four cuttings cannot establish this. To test completeness one needs the files received, the selection list and the material left out.|四枚を貼っても、見つかった資料ですべての声を代表したとは言えない。編集時の受領記録、目録、未収録資料が要る。'],
    ['英文排除了哪一种删法？|What grounds for omission are ruled out?|英文で否定したのは何を理由とする削除か。','英文把「因批评政策而删」这一个理由排除了。本文所引中文却先说「凡是找到了的材料都没有删略」。这两种说法的范围有别，抄录时把所据版本标明。|The English denies omitting a document because it invites criticism. The Chinese quotation first says that nothing found was omitted. The scope differs. Identify which wording you are using.|英文は政策批判を理由にした削除を否定する。本文の中国語引用は、まず見つけた資料はすべて省略しなかったと述べる。範囲が違うので、どちらの文面かを明記する。']
   ],
   reveal:'送呈信写于七月三十日，白皮书八月五日发表，本文又在二十三天以后。|The letter is dated 30 July, the White Paper appeared on 5 August, and this article followed 23 days later.|送付状は七月三十日付。白書は八月五日に公表され、その二十三日後にこの文章が出た。'}},
} // end of volume 4
