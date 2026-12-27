import type {Book} from './format'
export const volume4:Book={
 'v4-01':{title:'桃树边的三笔账|Three entries under a peach tree|桃の木の下の三つの勘定',
  prompt:'八月十三日，延安。毛泽东把百姓抗战比作给桃树浇水。上海，铁路边的小城，连成片的乡村，同是百姓浇的树，哪几处的桃子他有把握摘到手？|Yan’an, 13 August. Mao likens the people who fought Japan to those who watered a peach tree. Compare Shanghai, a railway town and a stretch of countryside. Where did he think those people could actually pick the fruit?|八月十三日、延安。毛は日本と戦った民衆を桃の木に水をやった人にたとえた。上海、鉄道沿いの小さな町、ひと続きの農村。水をやった人が桃を取れると毛が見込んだのはどこか。',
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
   [7,'第二电的受降要求|Second cable · Receiving surrender|第二電の接収要求','有权根据波茨坦公告'],
   [13,'电报末尾的要求|Zhu’s closing request|電報の結びの要求','请你早日回答']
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
    [2,'第二电|Second reply|第二電','十六日，朱德承认日方已宣布投降，又说尚未签字。|On the 16th Zhu De notes the announcement but says the instrument has yet to be signed.|十六日、朱徳は降伏の表明に触れたうえで、まだ調印は済んでいないと述べる。','他据此再次反对原地待命，要求参加受降。电报末尾，朱德请蒋介石早日答复。|Zhu again objects to staying put and claims the right to receive the surrender. He closes by asking Chiang for an early reply.|朱徳は再び現地待機に異議を唱え、降伏の受け入れに加わるよう要求した。最後に蒋介石に早急な回答を求めている。']
   ],
   future:'收报簿先留空。把日历翻到这封电报写成的那一天。|Keep the entry open until the telegram’s date.|電報が書かれた日まで空けておく。'}},
 'v4-05':{title:'往重庆去以前|Before leaving for Chongqing|重慶へ向かう前に',
  prompt:'八月二十六日，去重庆的几个人还没动身。挑一件出发前担心的事，看党内通知怎样估计。再翻十月的报告，查哪一项议定了，哪一项还在谈。|26 August. The delegation has yet to leave for Chongqing. Pick one concern and read the forecast in the Party circular. In the October report, what had the two sides agreed and what was still under discussion?|八月二十六日、重慶へ向かう一行はまだ出発前だ。三つの話題から一つを選び、党内通知の見通しを読んでから、十月の報告を開く。合意したことと、なお交渉が続く問題を分けてみよう。',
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
   business:['只带任命书|Appointment alone|辞令だけ','请佃户来|Invite tenants|小作人を招く','查原租据|Check the old lease|古い小作契約書を調べる'],
   local:{1:['只带任命书|Appointment alone|辞令だけ持参','请管账人来|Ask the payroll clerk|帳簿係と相談','请原厂师傅来|Ask a skilled mill worker|工場の熟練工と相談']},
   rows:[
    [
     ['布告贴得出|Order posted|布告は貼れる','纸上可以规定减多少。佃户没开口，谁家仍暗中照旧交，还查不出。|You can post a rate. Without the tenants’ accounts, concealed payments at the old rate may go undetected.|減額は書ける。小作人に聞かなければ裏で以前どおり払っている家は見えない。'],
     ['谁交过租，谁来议|Payers at the table|納める人が話し合う','照通知的主张，佃户自己争取减租，组织农会。此时还讲减租，田的所有权另是一件事。|The circular calls for tenants to press for cuts and organize associations. A rent cut still leaves land ownership a separate question.|通知は小作人自身が減租を求め農会に集まることを促す。この時点の減租と土地所有権の移転は別だ。'],
     ['纸上一个数目|The rent on paper|紙の上の額','租据上查得到原数，却看不出地主另收了什么。佃农不敢自己提减租，派人下一道命令，接下来谁敢照着少交？|The old lease states a sum. It cannot tell you what else the landlord collects. If the tenants dare not ask for a cut, who will risk paying less on the strength of an order?|契約書に額はあっても、地主がほかに何を取り立てたかはわからない。減租を口に出せない小作人が、命令書だけを頼りに小作料を減らして納められるだろうか。']
    ],
    [
     ['有了名义|Authority on paper|辞令で門は開く','接收厂子的人可以开门，哪一架机子带病，哪一道工序缺人，还得找经手的人问。|You can unlock the gate. Ask the last shift which machines need repairs and where workers are missing.|門は開けられる。機械の故障や人手の足りない工程は使っていた人に聞く必要がある。'],
     ['工账有了来历|How the pay was reckoned|賃金の計算がわかる','谁做多少工，怎样给工钱，管账的人能带你对一回账。照账发了钱，坏机器还得另请人修。|The clerk can show you who worked which shifts and how wages were calculated. Paying the workers still leaves you with a broken machine.|誰が何日働き、賃金をどう決めたか。係と一緒に帳簿を確かめれば支払いはできる。故障した機械は別の人に見てもらう必要がある。'],
     ['向行家学|Learn from the staff|経験者に学ぶ','老师傅听得出哪架机器有毛病。光会修机器，还摸不清一厂的工账。通知叫党员学技术，也学管理。|A skilled worker can hear which machine needs attention. Repairing it leaves the payroll to be worked out. The directive asks Party members to learn both technical and managerial work.|熟練工には音で機械の不調がわかる。機械が直っても、工場の賃金台帳を読みこなすのは別の仕事だ。通知は党員に技術も管理も学ぶよう求めている。']
    ]
   ]}},
 'v4-10':{title:'四十万人以上|Feeding at least 400,000|四十万人以上の食糧',
  prompt:'单按四十万人算，机关、部队自己生产一部分，当地还得另筹多少人的口粮？这里按人份估算，不假定每人每天领几斤粮。|Start at 400,000. If the offices and troops produce part of their own food, how many people’s rations must still be found? Use the same ration for everyone.|四十万人を基に、部隊と機関が自給する分を変える。残りは何人分の食糧を調達すればよいか。一人分は同量と仮定する。',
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
    ['交涉|What is at issue?|交渉の中身','作者把妥协解释为经过和平协商达成协议。|Mao defines compromise here as reaching agreement by peaceful consultation.|ここでは平和な協議によって合意に達することを妥協と呼ぶ。','他又说政府间有了妥协，各国人民仍按不同情况进行不同斗争。|He expects the people of each country to continue their own struggles under varying conditions even after such an agreement.|政府間で妥協しても各国の人々は事情に応じて異なる闘いを続けるとした。','把第一条的意思直搬到第三条，就好像几国政府替本国各方议定了一切。|If the governments reach a compromise, must people at home also settle their disputes with those in power?|第一項の意味を第三項へ移せば、政府間の合意だけで国内の問題まで片づいたようになる。'],
    ['期限|When?|時期','几年，十几年，或者更久。作者预料会达成，未定年月。|A few years, a decade or more, perhaps longer. Mao expects agreement but sets no date.|数年、十数年、あるいはもっと先。合意を見込むが日付はない。','各国有各国的情形。没有一张各地同日收场的日历。|Domestic conditions differ. No common end date is set.|国ごとに事情が違い、終わりの日をそろえていない。','这一页写的是战后初期对将来的估计。不能由此断定条约已经签好。|These are early postwar expectations. They record no signed treaty.|戦後間もない将来の見通しで、調印済みの条約を記したものではない。']
   ]}},
 'v4-12':{title:'一月的协定，七月的布匹|A January truce and cloth in July|一月の停戦協定と七月の布',
  prompt:'一月里，一家人合计今年的穿衣。往常进城买布，省下了工夫好种粮。若是自家纺织，春耕的时候就得另作安排。|In January a family plans how to clothe everyone for the year. Buying cloth in town has always left more time for growing food. Making it at home would change the work they need to plan for spring.|一月、一家で今年の衣類をどうするか相談している。例年どおり町で布を買えば、その分だけ食糧作りに手をかけられる。家で織るなら、春の農作業の段取りも変わってくる。',
  model:true,
  more:[
   [2,'第三条 · 暂时放弃城市|Point 3 · Leaving some cities|第三項・一時的な都市の放棄','若干城市的暂时放弃'],
   [7,'注一 · 停战日期|Note 1 · The ceasefire dates|注一・停戦の日付','一月十三日午夜']
  ],
  board:{kind:'loom'}},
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
 'v4-17':{title:'分过田的地方也有人来信|Letters after the land was divided|土地を分けた後にも届く手紙',
  prompt:'二月的报告上，约三分之二的地方已经分过田。你接手一捆乡下的来信，先按地区拆看。办过的地方里头，还有几种账要查？|The February report says land has been distributed in roughly two thirds of localities. Open a bundle of village letters by area. What remains to check even where the work has been done?|二月の報告では約三分の二の地域で土地を分けた。村から届いた手紙を地域別に開く。実施済みのところにも何が残っているだろう。',
  model:true,
  board:{kind:'claims'}},
 'v4-23':{title:'队伍开拔前还锅|Returning a pot before marching on|出発前に鍋を返す',
  prompt:'一九四七年十月，队伍借了老乡一口锅。临走，换到出借人的一边，看看拿回来的锅还能不能做饭，再决定这张借条可不可以销。|October 1947. Troops borrowed a pot. Before they move on, take the owner’s place. Can you still cook with what they return? Decide what remains on the loan slip.|一九四七年十月、部隊が村人から鍋を借りた。出発前に貸した側に立つ。返ってきた鍋で食事が作れるか。借用書のどの項目が残るだろう。',
  model:true,
  more:[[6,'编注 · 一九二八年六项注意|Note · Six points in 1928|注　一九二八年の六項注意','一九二八年夏提出了六项注意']],
  board:{kind:'saucepan'}},

 'v4-24':{title:'减租以后，这块田归谁|Who owns the field after a rent cut?|小作料を下げた後、田は誰のものか',
  prompt:'设一户佃农一直种着同一块田。把十二月报告里回顾的两种办法落在这块田上，看看佃户每年该交的租和田地的所有权各有什么变动。|Take one tenant family farming the same field throughout. Compare the two policies recalled in the December report. Follow the rent and the ownership of the land separately.|ある小作人が同じ田を耕し続けたとする。十二月の報告が振り返る二つの方針で、納める小作料と田の所有権がそれぞれどう変わるかを見比べる。',
  model:true,
  externals:[
   ['v4-22',9,'十月宣言的第五条|Clause 5 in October|十月宣言の第五項','发展民族工商业']
  ],
  board:{kind:'landPolicy'}},
 'v4-25':{title:'两个月挤进一千字|Two months in a thousand characters|二か月分を千字に',
  prompt:'你是分局书记。每两个月一次的综合报告要亲手写。桌上先摊四件事，挑几件详写，其余略提。翻到下一期，查查上次没写透的事有没有接上。|You are the secretary of a sub-bureau. Write your own report every two months. Select which of four matters to cover fully. Look at the other issue to see what has to be carried over.|分局書記として二か月ごとの総合報告を自分で書く。四件のうち詳しく書くものを選び、ほかは短く触れる。次の回で書き残したことを拾えるか確かめる。',
  model:true,
  board:{kind:'summary'}},
 'v4-26':{title:'一家人的户册和铺账|A family register and a shop ledger|戸別台帳と店の帳簿',
  prompt:'老解放区，一个早在减租时就已改了生计的人，如今家里开着一间小铺。村里要重填户册，又有人来查铺账。两本账各有各的填法。|Picture a family in a long-established Communist base. Its livelihood changed during the rent reductions. It now runs a small shop. The village is revising its household register and someone has also come to inspect the shop’s books.|旧解放区のある一家は、小作料引き下げのころに生計が変わり、いまは小さな店を営んでいる。村で戸別台帳を書き改めることになり、店の帳簿も調べに来た。',
  model:true,
  board:{kind:'trades'}},
 'v4-29':{title:'一份漏登了中农的报纸|A week without middle peasants|中農が紙面から消えた一週間',
  prompt:'第一篇稿子登了贫雇农的事。把来稿添上或撤下，再看中农、店员各能从报上读到什么。|The paper has covered poor peasants and farm labourers. Add or withdraw other reports to see what middle peasants and shop workers can learn from the issue.|貧農と雇農の記事は載った。ほかの原稿を加えたり外したりして、中農や店員の立場から何が読み取れるかを見る。',
  model:true,
  board:{kind:'docket',
   heading:'本周的来稿|This week’s submissions|今週の原稿',
   done:'已排入|Set in type|掲載',
   action:['印一张校样|Print proof|校正刷りを出す','重新排版|Reset type|組み直す'],
   tasks:[
    ['中农的来信|Middle peasant’s letter|中農の手紙','中农一栏记一笔。稿中说也赞成分地，怕自己被多划。|One item for middle peasants. A farmer supports distribution but fears losing land by mistake.|中農一件。分配には賛成だが誤って土地を取られないか心配している。','中农零篇。读者看不出报上说的联合是否包括自己。|No item on middle peasants. Are they included in the alliance?|中農は零件。自分も団結の相手か分からない。'],
    ['铺子歇业|Shop closure|店の休業','店员一栏一笔。有了问歇业缘故的地方。|One for shop staff. Space to ask why the shop shut.|店員一件。休業の訳を問える。','店员零篇。工商业受损一事无从看见。|None for shop staff. The disruption stays off the page.|店員は零件。商工業の被害は紙面に出ない。'],
    ['再访贫雇农|Second farm labour report|貧農と雇農を再訪','贫雇农共两篇，多听一户的情形。|Two reports in all for poor peasants and labourers. Another household is heard.|貧農と雇農の記事は計二件。もう一戸の話も載る。','已有一篇，续访留待下期。|One already set. The follow-up can wait.|すでに一件。続きは次回に回る。']
   ],
   record:'几篇都登，也还要看报纸赞成什么。指示批评有些报纸片面讲贫雇农，甚至把损害工商业的行动当好事来登。|Even with every story in print, the paper could praise a harmful practice. The directive objected both to one-sided coverage of poor peasants and to praise for actions that damaged trade and industry.|全部載せても、何を良いこととして報じたかが残る。指示は貧農と雇農に偏る報道に加え、商工業を損なう行為をほめる報道も批判した。'}},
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
    ['等总结会|Wait for review|総括会議を待つ',0,'此刻无人接到新消息。|No new message goes out now.|今はどこにも連絡が行かない。','文件说有的地方几个月、半年乃至一年才算总账。铺子关着门，伙计一家还得吃饭。|The directive reports delays of months, sometimes a year, before a review. While the shop is shut, the clerk still has a family to feed.|指示によると、何か月も、時には一年たってから総括する所があった。店が閉まっている間も、店員の家族は食べていかなければならない。']
   ],
   follow:'看回音和未办的事|Read back what remains|返事と残る用件を確認'}},
 'v4-32':{title:'一页人名录，一条通则|A list of names and a general rule|人名簿と一般原則',
  prompt:'李鼎铭已经去世。文件提到他参加边区政府的旧事，又在括号里讲开明绅士的土地。分开看看，哪一处讲的是他本人。|Li Dingming had died. The directive recalled his role in the border government. A parenthesis described land held by reform-minded gentry. Which details actually concern Li himself?|李鼎銘はすでに亡くなっていた。指示は辺区政府に参加した李に触れ、括弧の中で開明的な紳士層の土地も論じた。李本人について分かるのはどこまでか。',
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
     ['众人的意思|Wider representation|幅広い層の声','文中要求有广大群众的实际意愿作根据。在分田中间就可以建立，未必要等到分完。|The report requires broad popular backing and allows a congress to be set up during redistribution.|さまざまな立場の住民の声を反映する。分配が終わるのを待たず、途中でも設置できる。'],
     ['权力机关|Local authority|権力機関','报告把当地应有的权力归到人民代表会议和它选出的政府委员会。到这时候，贫农团和农会都转做助手。|In Mao’s account, the representative assembly and the government committee it elects hold local authority. The poor peasants’ league and the peasant association then help them with their work.|報告では、人民代表会議とそこが選ぶ政府委員会が地元の権限を持つ。貧農団と農民協会はともにその補佐に回る。']
    ]
   ]}},
 'v4-36':{title:'崞县会议的五天|Five days in Guo County|崞県の五日間',
  prompt:'两户报来的头一句都说没有自家的地。翻看乡里补来的材料，写在报上的两户会差在哪一笔？|The first line is the same on both slips. Neither family owns its land. Which facts would change the story you print?|二枚の報告はどちらも自作地がないという一文で始まる。村の人が寄せた材料で記事はどう変わるか。',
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
  prompt:'村里头回商量分田。会还没开完，筹措军需的事也到了跟前。照电报的估计，把这两笔账合在一户人家身上算。|Imagine a village meeting about dividing the land. Before the meeting is over, a request comes in for army supplies. Follow the effects of each proposal on one household as Mao saw them in his telegram.|村で初めて土地分配の相談をしていると、軍のために金と食糧を集める話が持ち込まれた。電報の見立てに沿って、一軒の農家にとって二つの方針が何を意味するか見てみよう。',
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
 'v4-46':{title:'一封尚等答复的电报|A telegram awaiting a reply|返電を待つ電報',
  prompt:'十二月十一日，军委发电给平津前线的林彪、罗荣桓等人。平津的电报里，为什么还讲到南边的淮海战场？电尾三问先留着。隔六天，再听向杜聿明等人劝降的广播。|On 11 December the Military Commission wires Lin Biao, Luo Ronghuan and others on the northern front. Why mention the Huaihai campaign far to the south? Leave the three closing questions open. Six days later, what does the radio appeal say to Du Yuming and the other commanders?|十二月十一日、軍事委員会が北平・天津の前線にいる林彪、羅栄桓らに打電した。なぜ南の淮海戦役に触れたのか。末尾の三つの問いを確かめて、六日後に杜聿明らに降伏を勧めた放送の原稿を読む。',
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
 'v4-50':{title:'两份声明里的和平条件|Peace terms in two statements|二つの声明の和平条件',
  prompt:'蒋介石在元旦先讲了自己的条件。翻出一月十四日中共的八条，挑一件并排看。譬如军队，蒋介石要保住的，毛泽东提出怎样处置？|Compare a term from the Communist statement of 14 January with Chiang Kai-shek’s New Year statement. Start with the army. What did Chiang want to secure and what change did Mao demand?|蒋介石は元日に自らの和平条件を示した。一月十四日の共産党の八条件から一つを選んで読み比べよう。たとえば軍隊について、蒋が保障を求めたものを毛はどう変えようとしたか。',
  externals:[
   ['v4-53',0,'到二月，第一条分成两项|The first clause in February|二月に二つに分かれた第一条','惩办日本战争罪犯']
  ],
  board:{kind:'terms'}},
 'v4-52':{title:'判决消息和再捕要求|An acquittal and a demand for arrest|無罪判決と再逮捕の要求',
  prompt:'中央社同一天发了两封电讯。先看南京怎样催促和谈，再看法庭作了什么判决。换到二十八日，把中共提出的两项要求同后来的答复分开。|The Central News Agency carried an appeal for talks and a court ruling on the same day. Compare them with the two demands made on 28 January, then follow the replies.|中央通信社は同じ日に和平交渉を促す談話と法廷の判決を伝えた。二十八日に共産党が出した二つの要求と、その後の回答を日付ごとに見比べる。',
  references:[
   ['一月二十六日判决书节录 · 维基文库|Judgment of 26 January, extract · Wikisource|一月二十六日判決の抜粋・ウィキソース','https://zh.wikisource.org/zh-hans/%E5%9C%8B%E9%98%B2%E9%83%A8%E5%AF%A9%E5%88%A4%E6%88%B0%E7%8A%AF%E8%BB%8D%E4%BA%8B%E6%B3%95%E5%BA%AD%E5%88%A4%E6%B1%BA%E4%B8%89%E5%8D%81%E5%85%AB%E5%B9%B4%E5%BA%A6%E5%AF%A9%E5%AD%97%E7%AC%AC%E4%BA%8C%E5%8D%81%E5%85%AB%E8%99%9F']
  ],
  more:[
   [2,'第二项要求|The second demand|二つ目の要求','特别重要的是蒋介石'],
   [3,'两项都要答复|A reply on both points|両方に回答を求める','以上二项'],
   [0,'一月二十六日两封中央社电讯|Two Central News Agency dispatches, 26 January|一月二十六日の中央通信社電二件','于十六时由石美瑜庭长宣判无罪'],
   [8,'编注中的冈村宁次履历|The editors’ note on Okamura|編注にある岡村寧次の経歴','日本上海派遣军副参谋长']
  ],
  board:{kind:'dateline',
   chronicle:true,
   heading:'冈村宁次案 · 收件簿|Okamura case file|岡村寧次事件の記録',
   dates:[
    ['1.26|26 Jan|1月26日','南京指责中共拖延和谈。同日，军事法庭宣告冈村宁次无罪。|Nanjing accuses the Communists of delaying talks. The military tribunal acquits Okamura the same day.|南京側は共産党が交渉を引き延ばしていると非難。同日、軍事法廷は岡村寧次に無罪を言い渡した。'],
    ['1.28|28 Jan|1月28日','中共发言人要求重新逮捕冈村宁次，另要求逮捕蒋介石等人。两项都要南京答复。|A Communist spokesman demands that Okamura be arrested again and that Chiang Kai-shek and others be arrested. He requests a reply on both counts.|共産党報道官は岡村寧次の再逮捕と蒋介石らの逮捕を求め、両方について南京に回答を要求した。'],
    ['1.31|31 Jan|1月31日','南京方面的答复，见二月五日声明的引述。|Nanjing’s reply as quoted on 5 February.|二月五日の声明が引用する南京側の回答。'],
    ['2.05|5 Feb|2月5日','中共再发表声明，补叙一月底的事。|A further Communist statement looks back over the end of January.|中共が月末の出来事を振り返り、再び声明を出す。']
   ],
   cables:[
    [0,'判决|Judgment|判決','国防部审判战犯军事法庭宣判前日本中国派遣军总司令官冈村宁次无罪。|The Ministry of National Defence military tribunal acquits Okamura, former commander-in-chief of Japan’s China Expeditionary Army.|国防部の軍事法廷は、元中国派遣軍総司令官の岡村寧次に無罪を言い渡した。','落款是一月二十六日。判决书摘录另附，书中下一份材料是反对这一判决的谈话。|The judgment is dated 26 January. A separate transcription is linked. The next document in this file challenges the ruling.|二十六日の判決に抗議したのが、二十八日の談話だ。判決文の抜粋は下の「参照資料」から開ける。'],
    [1,'要求再捕|Demand for re-arrest|再逮捕の要求','中共发言人要求南京立即重新逮捕监禁冈村宁次。|The Communist spokesman demands that Nanjing immediately arrest and detain Okamura again.|中共の報道官は南京側に岡村の即時再逮捕と拘禁を要求。','二十八日的文件能证明提出了要求。末尾还向南京要答复。|This records a demand. The statement closes by asking Nanjing to reply.|二十八日の文書にあるのは要求だ。末尾では南京側の回答を求めている。'],
    [2,'答复|Reply|回答','据二月声明转述，南京答称冈村一案属司法问题。对逮捕蒋介石等人的要求，南京又说和平不该有先决条件。|The February statement reports that Nanjing called Okamura’s case a judicial matter. On arresting Chiang and others it replied that peace should have no preconditions.|二月の声明によると、南京側は岡村の件は司法の問題だと答え、蒋介石らの逮捕要求には和平に前提条件をつけるべきではないと答えた。','此处读到的是二月声明引的答话。不能把二月的反驳也署在一月的答复下面。|We have the reply as quoted in February. Do not attribute the later rebuttal to the January speaker.|ここで読めるのは二月の声明に引かれた回答。二月の反論を一月の回答に紛れ込ませてはいけない。'],
    [3,'后报|Later account|続報','二月五日的声明还说，一月三十一日冈村宁次已被送往日本。|The 5 February statement also says that Okamura was sent back to Japan on 31 January.|二月五日の声明には、一月三十一日に岡村を日本に送還したともある。','这是后来一篇所记。二十八日提出再捕要求时，写稿人还不能知道此事。|The later account supplies this detail. A writer on 28 January could not yet have reported it.|後の文書による記述。再逮捕を要求した二十八日の原稿には書けなかった。']
   ],
   future:'将日历推到下一件文书的日子，先前的记录仍旧在。|Advance to the next document. Earlier records remain available.|次の文書の日まで暦を進める。前の記録も引き続き読める。'}},
 'v4-54':{title:'进城前的一张缺员单|Vacancies in a city street|入城前の人員表',
  prompt:'听说要进城了。随队来的人只够照看两处，街上五处都在等人。排一回班，再照二月电报的办法，把三月份拿来学做城里的事。|The order to enter the city is expected. Two people can take up posts, and five doors need opening. Draw up a roster, then try the telegram’s proposal to spend March learning city work.|入城が近い。同行者で担当できるのは二か所、街には五か所の仕事がある。いったん割り振り、二月の電報に従って三月に都市の仕事を学んでみよう。',
  model:true,
  board:{kind:'cityDuty'}},
 'v4-55':{title:'北平以外的“全面”|How far does a local peace travel?|北平の和平と「全面」和平',
  prompt:'北平的事和平解决了，别处也有人盼望照办。若要等全国谈妥，眼下哪一个机关说了算？在图上对照北平和几处发表意见的地方。|After the local settlement in Beiping, other cities hoped for the same. If they waited for a national agreement, who could speak for the government? Compare Beiping with the places where the various statements were issued.|北平では現地の交渉で戦闘を避けられた。他の町にも同じ道があるのか。地図で、実際に和平が成立した場所と、国民党の関係者がそれぞれ意見を述べた場所とを見比べよう。',
  more:[
   [9,'注八 · 孙科在广州|Note 8 · Sun Ke in Guangzhou|注八・広州の孫科','现政府已迁穗办公'],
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
      '李宗仁愿谈八条。注八记孙科在广州声明，惩办战犯一节不能接受。谈判的代表纵使派了，能带去哪一家的话？|Li Zongren is prepared to discuss the eight terms. Note 8 records Premier Sun Ke (Sun Fo) in Guangzhou rejecting punishment of war criminals. Which position could a delegate carry?|李宗仁は八条件を協議する用意があった。注八によれば広州の孫科は戦犯処罰を拒んだ。代表が持参できるのはどちらの立場か。'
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
 'v4-57':{title:'把答复按人归档|Who said what about responsibility?|責任を語ったのは誰か',
  prompt:'蒋介石、孙科、李宗仁三人各有一份说法。换到李宗仁那一页，留心评论里“我”说的那句话，查一查哪几个字在他的声明里找不到。|Compare three public statements with Mao’s commentary. In the passage about Li Zongren, check who actually said the words written in the first person.|蒋介石、孫科、李宗仁の発言と毛の論評を並べた。李宗仁について書いた段落で、一人称の言葉は本当に李自身のものか確かめる。',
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
   columns:['所引声明大意|Statement in substance|引用された声明の要旨','毛泽东的推论|Mao’s interpretation|毛の推論'],
   papers:[
    ['蒋介石|Chiang Kai-shek|蒋介石','元旦称政府本想商谈，共产党阻碍各项协议实行，政府才动员军队。|On New Year’s Day he says the government wanted negotiations but the Communists obstructed agreements, forcing mobilization.|元日、政府は協議を望んだが共産党が合意の実行を妨げ、動員を余儀なくされたと述べる。','作者把这个说法同二月宣传指示所讲中共应负破坏和平之责接在一起。|The author links this to the February publicity directive blaming the Communists for breaking the peace.|筆者は和平を破った責任を中共に負わせる二月の宣伝指示と結び付けた。'],
    ['孙科|Sun Ke|孫科','元旦晚间广播说各方未能放弃自己的小利害，还提到全国人民努力不够。|In a broadcast that evening he says the parties failed to put petty interests aside and the public did too little.|元日夜の放送で各方面が小さな利害を捨てきれず、国民の努力も足りなかったと述べた。','作者用平均地权四字打趣，说照此就要把责任平分给各方。平分二字是批语。|Playing on a slogan about equal land rights, Mao says this divides the blame equally. “Equally” is the gloss.|毛沢東は「平均地権」をもじって責任を各方面に等分したと評した。等分は筆者の言葉だ。'],
    ['李宗仁|Li Zongren|李宗仁','一月二十二日说到黄河南北的浩劫，声明里又说「中共方面所提八条件，政府愿即开始商谈。」|On 22 January Li describes the devastation on both banks of the Yellow River. He adds, “The government is willing to begin discussions at once on the eight terms proposed by the Communist Party of China.”|一月二十二日、李は黄河の南北の惨状を語り、「中共側の提出した八条件について、政府はただちに協議を始める用意がある」と述べた。','第六段开头的「照我的意见，责任应全归国民党」，是毛泽东学着李的口气说的。第七段特意注明，李并没有这样说。作者是从战祸发生的地方和第一条惩办战犯推论的。|At the start of §6, “in my opinion the Kuomintang must take all the blame” is Mao speaking in Li’s voice. Mao says in §7 that Li did not say this. He draws the inference from the location and the first term on war criminals.|第六段冒頭の「私に言わせれば、責任はすべて国民党が負うべきだ」は毛沢東が李の口ぶりをまねたもの。第七段で李自身はそう言っていないと断る。戦禍の場所と戦犯処罰の第一条からの推論だ。']
   ]}},
 'v4-59':{title:'把通知送在会前|Send the agenda in time|会議の前に知らせる',
  prompt:'县里要给两所小学分煤。开会的通知已经拟好，先删去几句，再挑个时候送去。要是校长到了，煤账还在学校，这个会照样开不成。|Two schools must share a supply of coal. Shorten the notice and decide when to deliver it. If the heads arrive without their coal ledgers, the meeting will have to wait.|小学校二校に石炭を分ける。会議通知を何行か削り、いつ届けるかを決める。校長は来ても石炭の台帳が学校に残っていては、話は進まない。',
  model:true,
  board:{kind:'agenda'}},
 'v4-61':{title:'署名下面还有纸|More paper below the signatures|署名の下に続く文書',
  prompt:'对看第三、四项。南京拒签以后，地方若愿停战，还有没有商谈的余地？毛泽东、朱德的署名以下，另附了一份文件，展开编注〔1〕再看。|Compare points 3 and 4. After Nanjing refused to sign, could a local authority still negotiate? Below the signatures of Mao and Zhu De, open the separate document attached in note 1.|第三項と第四項を読み比べよう。南京が調印を拒んだあとでも、地方に交渉の余地はあるか。毛沢東、朱徳の署名の下で、注〔1〕に収められた別の文書を開いてみよう。',
  more:[
   [0,'开头写给谁|To whom the order is addressed|命令の宛先','各野战军全体指挥员'],[5,'南京签字的另一种情形|When Nanjing could still sign|南京がなお調印できる場合','再一次给该政府以签字的机会'],
   [6,'命令的署名|Signatures on the order|命令の署名','军事委员会主席'],
   [9,'注一 · 哪一天提交|Note 1 · submission date|注一・提出の日','四月十五日'],
   [56,'最后修正案的末句|Last sentence of the draft|最終修正案の末文','本协定于签字后立即生效']
  ],
  board:{kind:'signatures'}},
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
  prompt:'案头有两份名册，一份记民族资产阶级，一份记官僚资产阶级。只差前面几个字，发言、集会、选举，文章里便分作两样写。把两份名册并起来读。|Two registers, one headed “national bourgeoisie”, the other “bureaucrat bourgeoisie”. The first word changes what the essay says about speaking, meeting and voting. Compare the entries side by side.|毛は一九四九年の中国で、どんな企業家を「人民」に含め、どんな企業家を「反動派」と呼んだか。民族ブルジョア階級と官僚ブルジョア階級の欄を並べて、発言、集会、選挙の扱いを比べる。',
  externals:[
   ['v4-64',6,'半月前讲话里的朋友|Friends in the speech a fortnight earlier|半月前の演説で友とされた人々','我们的朋友']
  ],
  more:[[22,'官僚资产阶级即垄断资产阶级|The term monopoly bourgeoisie|独占ブルジョア階級の意味','官僚资产阶级即垄断资产阶级'],[31,'当时为什么又要团结民族资产阶级|Why seek an alliance at this stage?|なぜこの段階で民族ブルジョア階級と団結するのか','团结民族资产阶级']],
  board:{kind:'rights'}},
 'v4-66':{title:'信里说的和评论里说的|Where the letter ends|書簡と論評の境目',
  prompt:'把两句信上的话连起来读。前一句说美国没有办成的事，后一句说往后还要做的事。再看毛泽东怎样解释“鼓励”。|Read the two passages from Acheson’s letter together. The first describes what the US failed to do. The second proposes a future course. Compare Mao’s reading of the word “encourage”.|アチソンの書簡から二か所を続けて読む。過去にできなかったことと今後の提案が並ぶ。「奨励」を毛沢東はどう読んだか。',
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
  prompt:'送别的是司徒雷登。把他同文中另外两个人并看，再读倒数第二段，那里才说到作者还要劝谁。|The farewell names the departing ambassador. Compare his place in the article with the two writers, then look at the people addressed in the next-to-last paragraph.|送る相手は駐華米大使。本文に出てくるほかの二人との違いを見て、最後から二つ目の段落で、毛が説得しようとした相手を確かめる。',
  references:[
   ['美国国务院史料 · 送呈信与白皮书的日期|US State Department · dates of the letter and White Paper|米国務省史料・送付状と白書の日付','https://history.state.gov/historicaldocuments/frus1949v09/d1443']
  ],
  more:[
   [16,'倒数第二段的听众|Audience in the penultimate paragraph|終わりから二段目の聞き手','一部分知识分子'],
   [17,'文末两句话|Mao’s closing words|末尾の二文','司徒雷登走了'],
   [25,'注七 · 闻一多|Note 7 · Wen Yiduo|注七・聞一多','在昆明被国民党特务暗杀'],
   [26,'注八 · 朱自清|Note 8 · Zhu Ziqing|注八・朱自清','终因贫病在北平逝世']
  ],
  board:{kind:'files',
   heading:'送别文章 · 人名索引|A farewell · index of names|送別文・人名索引',
   columns:['照人名读|Read for the name|名前をたどる','再看话向谁讲|Trace the appeal|呼びかけの相手をたどる'],
   papers:[
    ['司徒雷登|John Leighton Stuart|スチュアート','开头那天是八月五日。按文章说法，白皮书发表时，大使已离南京，还没到华盛顿。|On 5 August, the day of publication of the White Paper, the article places the ambassador between Nanjing and Washington.|八月五日、白書が出た時、大使は南京を離れ、まだワシントンに着いていなかったと書く。','文末再点大使，紧挨在前的一段却在商量怎样说服国内一部分知识分子和其他人。|Stuart reappears at the very end. Just before that the subject is how to persuade some intellectuals and others at home.|結びに大使が再登場する。直前の話題は国内の一部の知識人らをいかに説得するかだ。'],
    ['闻一多|Wen Yiduo|聞一多','诗人、教授。注七记一九四六年七月十五日在昆明遇刺。|A poet and professor. Note 7 records his assassination in Kunming on 15 July 1946.|詩人、教授。注七によると一九四六年七月十五日、昆明で暗殺された。','文章把不肯屈服的闻一多写给活着的同辈看。作者提到他时，距事发已三年。|Mao holds up Wen’s refusal to yield for his surviving peers. Three years have passed since his death.|屈しなかった聞一多を同時代の人に示す。執筆時には死から三年がたっていた。'],
    ['朱自清|Zhu Ziqing|朱自清','据注八，一九四八年六月朱自清签名抗议美国扶植日本，拒领美援面粉。八月十二日因贫病去世。|According to note 8, in June 1948 Zhu signed a declaration protesting US support for Japan and refusing US aid flour. He died in poverty and illness on 12 August.|注八によれば一九四八年六月、米国が日本を支援する政策に抗議し、米国の援助物資である小麦粉の受け取りを拒む声明に署名した。八月十二日に貧困と病のため死去した。','正文写宁可饿死，是说他的决心。问他因何逝世，还得看注八。|The phrase about choosing starvation expresses resolve. For the account of his death, read note 8.|餓死しても、という本文の言葉は決意を表す。死の事情は注八で確かめる。']
   ]}},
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
    ['另校 · 英文的一句|Compare · the English wording|照合・英文の要旨','按送呈信英文，现有材料中，没有一件是因为批评政策或者日后可能成为批评的依据而删的。|“No available item has been omitted because it contains statements critical of our policy or might be the basis of future criticism.”|送付状の英文では、政策への批判を含むことや、のちに批判の根拠となりうることを理由に、省いた資料はないという。']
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
