import type {Book} from './format'
export const volume1:Book={
 'v1-05':{
  title:'部队开走的第二天|The morning after the troops leave|部隊が村を発った翌朝',
  prompt:'红四军明早离村。你管这本交代簿。今晚有两个村民来接洽，每人接一件事。点一项便交代一项，等队伍走后再查。|The Fourth Red Army leaves the village at daybreak. You keep the handover book. Two villagers can each take on one duty. Assign them tonight, then see what happens the next morning.|紅軍第四軍は明朝この村を発つ。引き継ぎ簿を預かった。引き受けに来た村人二人に一件ずつ託す。出発後に確かめよう。',
  model:true,more:[[19,'请地方上批评|Local criticism|地元からの批判','群众政权机关对红军的批评']],
  board:{kind:'docket',cap:2,heading:'离村前夜|On the eve of departure|出発前夜',done:'已交代|Handed over|引継済み',
   action:['等到明早|Advance to morning|翌朝へ','回到昨晚|Back to last night|前夜に戻る'],
   tasks:[
    ['留人讲解布告|Have someone explain the notice|布告を読み聞かせる人を決める','赶集回来的人还有地方问。|People back from market know whom to ask.|市から戻っても、尋ねる相手がいる。','墙上有纸。识不得字的赶集人只好回家。|The paper is on the wall. A marketgoer who cannot read goes home none the wiser.|紙は貼ってある。字の読めない人はそのまま家に帰った。'],
    ['接办村里的会|Hand over the village meeting|村の集まりを引き継ぐ','头天没到的几户，今日有人去请。|Someone goes to invite the families absent yesterday.|昨日来られなかった家にも誘いが届く。','昨日召集的人已随队走了。|The person who called the meeting left with the column.|昨日の世話役は隊とともに去った。'],
    ['收下乡亲对部队的意见|Collect complaints about the troops|軍への苦情を受け付ける','意见记了下来，队伍日后可以查。|The complaints are on record for the unit to examine.|苦情は記録に残り、後で部隊が確かめられる。','人来提意见，昨日的办事处已经空了。|A visitor with a grievance finds an empty office.|苦情を持って来た人が見つけたのは空の事務所だった。']
   ],record:'决议把组织群众列在部队的任务内，还要地方上来批评红军。若开检讨会，漏交这一摊事，同某人衣裳不整，哪件该先说，读到第四十八段便明白。|The resolution assigned organising work to the army and invited local criticism. At a review, would you raise a missed handover or an untidy uniform first? Read §48.|決議は住民の組織化を軍の任務に数え、地元から軍への批判も求めた。反省会でまず取り上げるのは引き継ぎの漏れか、服装の乱れか。第48段を読もう。'}
 },
 'v1-06':{
  title:'给一月来信的回信|A reply in January|一月の手紙への返事',
  prompt:'一九三〇年一月。林彪来信征询红军前途。你在誊写复信。挑几条材料写进底稿，再处理两个字眼。争取江西原定“一年”，估量全国形势则说“快要”。|January 1930. Lin Biao has asked about the prospects of the Red Army. Choose material for a reply. The Jiangxi plan once specified one year. For the country as a whole the word is “soon”.|一九三〇年一月、林彪から紅軍の前途を問う手紙が来た。返書の材料を選ぶ。江西獲得の旧計画では「一年」、全国の情勢については「間もなく」。二つをどう書き分けるか。',
  model:true,more:[[5,'眼前的败仗|A recent defeat|目の前の敗戦','一遇到败仗'],[16,'原定一年|The one-year limit|一年の期限','不对的是规定一年为期'],[38,'收信人和改题|Recipient and title|宛先と改題','给林彪的一封信']],
  board:{kind:'letter',jiangxi:true,heading:'一月五日　复信底稿|5 January · draft reply|一月五日　返書の下書き',
   entries:[
    ['假如刚吃败仗|Suppose we just lost a battle|仮に敗戦直後なら','身在败军中，极容易把这几日所见，当作全国的情形。|After a defeat, a few bad days can seem to tell the story of the whole country.|敗れた直後には、ここ数日の見聞を全国の情勢と思い込みやすい。'],
    ['各省　军阀相争|Other provinces · rival armies|各省　軍閥の争い','复信把各派军阀的混战，同民众负担加重连起来看。|The reply links fighting between rival warlords to the burdens falling on ordinary people.|返書は各派の軍閥の争いと民衆の負担の増大を結びつけている。'],
    ['江西　驻军的来路|Jiangxi · who is stationed there?|江西　駐屯軍の出身','作者说，来驻防的多是外省军队，人生地不熟。|Mao notes that troops from other provinces know little of the area.|他省から来た駐屯軍は土地に不案内だと毛沢東は書く。']
   ],
   claims:[
    ['江西限一年，全国也限一年|A year for Jiangxi and the country|江西も全国も一年以内','信里确有一年之说。那是旧计划，复信明说错在限了一年。|One year did appear in the earlier plan. The reply explicitly retracts the deadline.|一年と書いたのは前の計画だ。返書は期限を切ったことを誤りとした。'],
    ['江西撤期限，全国看趋势|Drop the deadline, keep the forecast|期限は外し見通しは残す','末段连举三幅景象，没有列出一个日期。|The last paragraph offers three images without a date.|結びには三つのたとえがある。日付はない。'],
    ['有此可能，姑且等候|Possible. Wait and see.|可能性はある。当分は待つ','复信还反对把“快要”写成一句等候的话。|The reply also objects to turning “soon” into an excuse for waiting.|返書は「まもなく」を静観の口実にすることにも反対する。']
   ],reveal:'回看争取江西的一段。对局势的估量可以影响今日做什么，拿它排明年的日历，便多走了一步。|Go back to the Jiangxi passage. An estimate can guide work today without supplying dates for next year’s calendar.|江西をめぐる段に戻ろう。形勢の見通しから今日の仕事は考えられても、来年の暦までは埋められない。'}
 },
 'v1-10':{
  title:'盐布进村的三条路|Three ways to bring in salt and cloth|塩と布が村に届く三つの道',
  prompt:'苏区受封锁。你挑了一担粮食出村，家里还等着盐和布。替去程和回程各找一个经手人。两头的买卖可以分开办。|The Soviet area is under blockade. You take grain out of the village. Your family needs salt and cloth on the way back. Choose who handles each transaction. They need not be the same.|封鎖されたソビエト区。穀物を担いで村を出る。家族は塩と布を待っている。行きと帰り、それぞれの取引を誰に頼むか決めよう。',
  model:true,more:[[9,'合作社的买卖|The cooperatives|協同組合の取引','消费合作社和粮食合作社']],
  board:{kind:'route',blockade:true,heading:'两张货单|Two waybills|二枚の送り状',directions:['出村　粮食|Out · grain|村から　穀物','进村　盐布|In · salt and cloth|村へ　塩と布'],ends:['村里|Village|村','外面市场|Market outside|域外の市場'],
   roads:[
    ['公家|State|公営','对外贸易局经营一部分粮食输出。|The foreign trade bureau handles part of the grain going out.|対外貿易局が穀物の搬出の一部を担う。','盐和布列在公家直接购进的货物里。|Salt and cloth are among the goods the state brings in directly.|塩と布は公営で直接買い入れる品目だ。'],
    ['合作社|Co-op|組合','粮食合作社可把几户的粮合起来办。|A grain cooperative can pool the harvests of several families.|穀物協同組合なら何軒分かをまとめて扱える。','消费合作社合办各家要买的东西。|A consumers’ cooperative can combine household orders.|消費協同組合で各戸の注文をまとめられる。'],
    ['私铺|Merchant|個人商店','小本铺子照章做买卖，报告说这类营业占优势。|Small private shops can trade within the law. The report says private enterprise still predominates.|法に従って小商いができる。報告によると民営がなお優勢だった。','铺子可以卖布。它有没有货，还看外面运不运得进。|A shop may sell cloth. Its stock still depends on what gets through.|商店で布を売れても、品物があるかどうかは外から届くかにかかる。']
   ],both:'两张单都有人接了。往回走还须真有盐布可买、有路可走。报告写公家办哪些买卖，又写私营仍占优势，两句可以同时成立。|Both orders now have takers. There must still be goods to buy and a way home. Direct state trading and a predominance of private trade could coexist.|二枚とも引受先が決まった。帰りの品物と道の確保は別に要る。公営が一部を担いながら、民営が大半を占めることもある。'}
 },
 'v1-11':{
  title:'汀州待办簿|The Tingzhou duty book|汀州の当番簿',
  prompt:'你在瑞金听报告，试把日子拨回汀州开工农代表会时。城里米贵，灶下无柴，运输队又在催人。假定今日只得两个办事员。你派了哪两件，余下的一件便带到明日。|A report in Ruijin takes you back to an earlier council meeting in Tingzhou. Rice is dear, stoves lack fuel and the transport corps needs recruits. You have two clerks today. Give each a job and leave one for tomorrow.|瑞金で報告を聞き、以前の汀州の労農代表会に時を戻す。米は高く、かまどに薪がなく、輸送隊は人手を催促する。今日の係は仮に二人。二件を割り振れば一件は明日に残る。',
  model:true,board:{kind:'docket',heading:'市政府　今日派工|City office · today’s assignments|市政府　本日の分担',done:'已派|Assigned|配置済み',cap:2,
   action:['散会，翻到次日|Adjourn and turn the page|散会して翌日へ','回到会前|Before the meeting|開会前に戻る'],
   tasks:[
    ['征集运输队|Recruit carriers|輸送隊を募る','有了报名的地方。到底来几人，簿上还不能填。|A clerk takes names. The final number is still unknown.|受付ができた。何人集まるかはまだ空欄だ。','等候编队的人今日还未登记。|Those waiting to join have not been registered.|参加を待つ人の名がまだ登録されていない。'],
    ['访求柴薪|Find a supply of firewood|薪の調達先を探す','派人去问哪里有柴可买。|A clerk goes to find out where people can buy fuel.|係が薪を買える場所を調べに出た。','锅下还冷着，家里照旧得留人寻柴。|The stove is cold. Someone must stay behind to look for fuel.|かまどは冷たいまま。家の誰かが薪探しに残る。'],
    ['查米价，调米|Check prices and arrange rice deliveries|米価を調べ米を手配する','开始询价找米。米运到还要时日。|A clerk seeks prices and stock. Delivery takes time.|値段と在庫を調べ始めた。届くには日数がかかる。','缺米的几户只好自己各处找。|Households short of rice must search on their own.|米の足りない家は自分で探し回るしかない。']
   ],record:'报告记汀州接连几次会专谈动员，后来会也开不成了。长冈乡却到二百多里外办米。才溪也获称许。三个地方的记载，不能拿来折算一担米能动员几个人。|Mao reports that Tingzhou repeatedly discussed recruitment alone until meetings fell apart. Changgang fetched rice from over 200 li away. Caixi also drew praise. None of these reports gives a conversion rate from rice to recruits.|汀州では動員の話ばかり続き、ついに会が開けなくなったと報告は言う。長岡郷は二百里余り先へ米を買いに行った。才渓も評価された。米一荷で何人集まるかを算出できる話ではない。'}
 },
 'v1-12':{
  title:'十年后再找厂主|Back at the mill ten years later|十年後、再び工場主を訪ねる',
  prompt:'你替厂里人送联名书。这位厂主同外资、本地田产瓜葛都不深。把日历从一九二五年翻到华北危急的一九三五年，轮流递上两份要求。两篇文章各把他的难处说在什么地方？|You carry petitions from the mill hands. The owner has few ties to foreign capital or local landed interests. Take him two requests in 1925, then in 1935 as northern China comes under threat. Compare the two essays’ estimates.|外国資本にも地元の土地所有にも縁が薄い工場主に、働く仲間の連名書を届ける。一九二五年から華北に危機が迫る一九三五年へ。二つの要求に対する見通しを、二篇に照らしてみよう。',
  model:true,board:{kind:'contact',face:'mill',heading:'厂门口　联名书|At the mill gate · petitions|工場の門前　連名書',names:['1925|1925|1925','1935|1935|1935'],business:['联合抵制外来压迫|Resist foreign pressure together|外国の圧迫に共に抗する','支持工人加薪|Back a wage increase|賃上げを支持する'],rows:[
    [['有合力的缘故|A shared interest|利害が重なる','外资挤压他的生意。第一篇说，这时候厂主也有反对压迫的要求。|Foreign competition threatens his trade. The first essay sees a reason why he too might resist.|外国資本に商売を圧迫される。第一篇は、その時なら工場主にも抵抗する理由があるとみる。'],['厂内另有利害|Different interests inside|工場内では利害が分かれる','工人自己组织起来争待遇，厂主还要算他自己的账。第一篇在同一段里写了这两面。|When workers organise for better pay, the owner has his own costs to consider. The first essay puts both tendencies in one paragraph.|労働者が団結して待遇改善を求めれば、経営者には自分の勘定がある。第一篇はこの両面を同じ段で扱った。']],
    [['有联合抗日的可能|A possible ally against invasion|抗日で手を結ぶ余地','在瓦窑堡，毛泽东把日本侵略加深放进估量。说的是一部分人的态度可能变，还没有谁签了名。|At Wayaobao, Mao weighs the deepening Japanese invasion. He sees a possible shift among some owners. No signature follows from that estimate.|瓦窯堡で毛沢東は日本の侵略の深まりを考慮に入れた。一部の態度は変わりうる。署名を得たわけではない。'],['尚无承诺|No undertaking|約束はまだない','共同抵抗侵略的理由增加了。厂主会不会答应这次加薪，两篇都未替他作主。|There is more reason to resist invasion together. Neither essay tells us whether this owner will agree to a raise.|共に侵略に抗する理由は増した。この工場主が賃上げに応じるかは、どちらの文章からも決まらない。']]
   ]}
 },
 'v1-13':{
  title:'一张捷报的比例尺|How far does a victory reach?|勝報と地図の縮尺',
  prompt:'一九三六年冬。报馆接到一镇获胜的来电。你正要把消息放大作通栏标题。摊开沿河的图，替对岸等信的人查一查渡船。图中市镇和渡口都是设例。|Winter 1936. Your newspaper receives word of victory in one town. Before giving it a banner headline, unfold the river map and check the ferry for families awaiting news across the water. The places are fictional.|一九三六年冬。新聞社にある町から勝報が届いた。大見出しを組む前に、川沿いの地図を開き、対岸で便りを待つ家族のために渡し船を確かめる。町と渡しは架空の例である。',
  model:true,board:{kind:'scale'}
 },
 'v1-14':{
  title:'十二月声明的空行|Blank lines in the December statement|十二月声明の空欄',
  prompt:'蒋介石离开西安，二十六日发表声明。你手里是两天后毛泽东写的评论。把评论列举的条件，同它引述的蒋氏原话分开校对。|Chiang Kai-shek left Xi’an and issued a statement on 26 December. You have Mao’s commentary two days later. Check his list of terms against the words he attributes to Chiang.|西安を離れた蒋介石は十二月二十六日に声明を出した。手元にあるのは二日後の毛沢東の論評だ。列挙された条件と、論評が引く蒋の言葉を照らし合わせよう。',
  more:[[2,'六项条件及引语|Six terms and a quotation|六項目と引用','言必信，行必果'],[10,'编注〔3〕地点|Note 3 · place|注〔3〕場所','由洛阳抵达南京后'],[11,'编注〔4〕后来|Note 4 · later events|注〔4〕その後','七月才被释放']],
  board:{kind:'files',xian:true,heading:'十二月二十八日　校样|28 December · proof|十二月二十八日　校正刷り',columns:['评论列举的条件|Terms listed by Mao|論評にある条件','核对所引声明|Check the statement as quoted|引用された声明と照合'],papers:[
    ['改组政府|Reorganise government|政府改組','改组国民党与国民政府，驱逐亲日派，容纳抗日分子。|Reorganise the Kuomintang and government, expel the pro-Japanese faction and admit advocates of resistance.|国民党と国民政府を改組し、親日派を追放し、抗日派を迎える。','所引守信的话没有列出改组名单。|The cited pledge names no new members.|引用された信義の言葉に人選はない。'],
    ['释放政治犯|Release prisoners|政治犯の釈放','释放上海爱国领袖及一切政治犯，保证人民的自由权利。|Free the Shanghai leaders and all political prisoners. Guarantee the people’s rights and freedoms.|上海の愛国指導者と全政治犯を釈放し、人民の自由と権利を保障する。','引语没有列明何时放人。|The quotation gives no release date.|引用には釈放日がない。'],
    ['停止内战|End civil war|内戦停止','停止“剿共”，联合红军抗日。|End the anti-Communist campaigns and resist Japan jointly with the Red Army.|「共産軍討伐」をやめ紅軍と共同抗日。','评论说要看撤兵以后的行动。行动还在后头。|Mao says to watch what happens after the withdrawal. That test still lies ahead.|撤兵後の行動を見よう、と論評は言う。確認はこれからだ。'],
    ['召集会议|Call a conference|会議の招集','召集各党各派各界各军商量救国。|Bring parties, social groups and armies together.|各党各派、各界と各軍を集めて救国を協議する。','仅凭这段引文，发不出开会通知。|This quotation supplies too little to issue a meeting notice.|この引用だけでは開催通知は出せない。'],
    ['对外合作|Foreign relations|対外協力','同情中国抗日的国家可以合作。|Cooperate with countries sympathetic to Chinese resistance.|中国の抗日に同情する国々と協力する。','引文没有指名哪一国已同意。|No country is identified here as having agreed.|どの国が承諾したかは記されていない。'],
    ['其他办法|Other measures|その他','还有一项，笼统说其他救国办法。|The last item leaves further measures open.|最後の一項はその他の救国策とだけいう。','具体条文空着。手里的材料不足以代填。|There is no detail here with which to fill the blank.|具体的な中身は空白のまま。手元の材料では埋められない。']
   ],finding:'“言必信，行必果”是评论引来的话。六项是毛泽东所列。这里看得到两者的分别，单凭这篇评论，不能把清单当作蒋氏签字的协定。|The pledge to keep one’s word is quoted. Mao supplies the six terms. His commentary alone cannot turn the list into a signed agreement.|言ったことは守り行うというのが引用の趣旨。六項目を記したのは毛沢東である。この論評だけで蒋が署名した協定とは扱えない。'}
 },
 'v1-15':{
  title:'一份抗日主张怎样传开|How a leaflet travels|抗日の訴えが広まるまで',
  prompt:'一九三七年五月，全面抗战还未爆发。下面是会上提出的要求。你在救亡团体帮忙印传单，今晚还想请街坊来商量。试把报告要求的几项自由逐件放开，看传单能走到哪一步。|May 1937, before full-scale war. The rights below are proposals. You are printing a leaflet for a group resisting Japanese aggression. Tonight you want to call the neighbours together. Try granting the freedoms the report demands one by one.|全面戦争が始まる前の一九三七年五月。以下は会議での要求である。救国団体でビラを刷り、晩には近所の人と相談したい。報告が求めた自由を一つずつ認めると、どこまで動けるだろう。',
  model:true,board:{kind:'gate',heading:'印刷所门前|Outside the print shop|印刷所の前',levers:['言论|Speech|言論','集会|Assembly|集会','结社|Association|結社'],lines:[
    [1,'公开发传单|Distribute openly|公に配る','传单上的主张可以公开说。|The appeal can circulate openly.|ビラの主張を公にできる。','印得出来，公开散发仍有顾虑。|It can be printed. Public distribution still carries a risk.|刷れても、公に配るのはためらわれる。'],
    [3,'当面议这份主张|Debate the appeal in public|集まって訴えを論じる','赞成的、反对的都能到场讲。|Neighbours may meet and speak for or against it.|賛成も反対も集まって述べられる。','要把不同意见摆上会场，缺了一项也有难处。|Holding a meeting and speaking freely there are distinct needs.|会を開くことと、そこで自由に話すことは別々に必要だ。'],
    [7,'常设一个公开团体|Keep a public group going|団体として公に活動する','散会以后，团体还能具名办事。|After the meeting, a group can carry on in its own name.|散会後も団体名で活動を続けられる。','单靠这一回传单，办不了往后的定期集会和联络。|One leaflet cannot sustain regular public meetings and contacts.|一度のビラだけでは定期的な集会や連絡は続かない。']
   ],record:'这是把报告所列条件分开试。三项权利写进要求，同当日已经享有，隔着一段路。|This tests the demands in the report. Listing rights in a programme did not mean people already enjoyed them.|報告が挙げた条件を分けて試した。権利を要求することと、すでに行使できることには隔たりがある。'}
 },
 'v1-16':{
  title:'会场上留下的异议|The objection in the minutes|会場に残った異論',
  prompt:'一九三七年五月，延安。中共全国代表会议听了上篇报告，现在轮到毛泽东作结论。你给未到会的人记一页摘要。先录异议，后录答话，再把其中一方抽去试读。|Yan’an, May 1937. The Party’s national conference has heard the preceding report. Mao is now summing up. Write a digest for an absentee. Include the objection and the reply, then take one out and read again.|一九三七年五月の延安。中国共産党全国代表会議は前篇の報告を聞き、いま毛沢東が結論を述べる。欠席者への要旨に異論と答弁を順に収めてから、片方を抜いて読み返そう。',
  more:[[9,'报告人的答复|The reply|報告者の答え','抗日与民主互为条件']],
  board:{kind:'minutes',heading:'五月的会议摘要|May conference digest|五月の会議要旨',speakers:[
    ['异议　先有抗日行动|Objection · action must come first|異論　まず抗日の行動を','有人担心，着重讲民主会把抗日放轻了。应先有直接行动。|One side feared that stressing democracy would dilute resistance. Direct action had to come first.|民主を強調すれば抗日がおろそかになる。まず直接行動を、という懸念があった。','只录这一段，读者会把会上的异议当成会议的结论。|On its own, an objection may be mistaken for the conclusion.|これだけなら、異論が会議の結論に見えてしまう。'],
    ['答复　发动人须有条件|Reply · conditions for participation|答弁　参加には条件が要る','答复说，民主能保障抗日，抗日也给民主运动以发展条件。|The reply says democracy helps sustain resistance, which can in turn open space for democratic action.|民主は抗日を保障し、抗日は民主運動の発展にも有利に働く、という答えだ。','只录答话，看不出为什么紧要关头还要争论“强调”哪一件事。|The reply alone conceals why emphasis was a matter of dispute in an emergency.|答弁だけでは、危機のさなかに何を「強調」するかが争いになった理由が消える。']
   ],joined:'双方都讲抗日，争执落在先后和条件上。对照上篇报告里言论、集会、结社三项，便能听出这场争论的来由。|Both sides advocate resistance. They differ over what must come first. Compare the previous report on speech, assembly and association.|双方とも抗日を主張した。争点は順序と条件にある。前篇の言論・集会・結社のくだりと読み合わせよう。'}
 },
 'v1-18':{
  title:'两党之间的三张底片|Three exposures of a changing alliance|国共両党を写す三枚のネガ',
  prompt:'一九三七年八月。毛泽东在延安抗日军政大学讲过这篇哲学论文，举的例子是才打过十年内战的两个党。把三个时期的底片轮流放大。同一张上，先看两党怎样相处，再看外面的局势。|August 1937. Mao lectured on this essay at the Anti-Japanese Military and Political University in Yan’an. His example is two parties fresh from a decade of civil war. Examine each period twice, once for their relations and once for the pressures around them.|一九三七年八月の哲学論文。毛沢東は延安の抗日軍事政治大学でこの内容を講じた。例に挙がるのは十年にわたる内戦を戦った二つの党だ。各時期のネガを、両党の関係と外の情勢の二層に分けて見よう。',
  more:[[62,'侵略战争发生时|When invasion comes|侵略戦争が起きた時','暂时地降到次要'],[155,'讲演地点|Where Mao lectured|講演の場所','延安的抗日军事政治大学']],
  board:{kind:'reel',parties:true,heading:'国民党与共产党|Kuomintang and Communist Party|国民党と共産党',ends:['两党关系|Party relations|両党の関係','时局|Wider pressures|当時の情勢'],plates:[
    ['1924–27|1924–27|1924–27','第一次合作|First united front|第一次国共合作','在作者的回顾中，国民党实行联共政策。两党在同一阵线里，仍有各自的主张。|In Mao’s account the Kuomintang pursues cooperation with the Communists. A common front still leaves distinct positions.|毛沢東の回顧では国民党は聯共政策を採る。同じ戦線にあってもそれぞれの主張があった。','北伐中要反对军阀。合作时双方对革命的任务怎样看，仍会影响以后的分合。|The Northern Expedition challenges the warlords. Different views of the revolution’s tasks still matter to the future of the alliance.|北伐で軍閥に立ち向かう。革命の課題をどう見るかは、後の離合集散にも響いた。'],
    ['1927–36|1927–36|1927–36','合作破裂，内战延续|A rupture and civil war|決裂と内戦','旧日盟友兵戎相见。把前一张底片的联合作法照搬过来，解释不了这十年。|Former allies fight each other. The first exposure cannot explain this decade on its own.|かつての盟友が戦う。最初の一枚だけではこの十年を説明できない。','一九三一年以来日本已侵入东北。国内的战争还在继续，两件事有重叠的年月。|Japan invaded Manchuria in 1931. Fighting within China continued. The two wars overlap in time.|一九三一年に日本は中国東北部に侵攻した。国内の戦争も続き、二つは時間的に重なる。'],
    ['1936–37|1936–37|1936–37','从西安事变到全面抗战|From Xi’an to full-scale war|西安事件から全面抗戦へ','西安事变后两党走向停止内战、共同抗日。这里写的是转变中的关系。|After Xi’an the parties move towards ending civil war and resisting Japan together. The relationship is still changing.|西安事件の後、内戦停止と共同抗日に向かう。変化の途上にある関係だ。','作者把抵抗日本侵略放到首位。国内各阶级的冲突暂居其次，那个“暂”字尤其要紧。|Mao gives resistance to Japanese aggression priority. Internal class conflicts take second place for the time being. The qualification matters.|毛沢東は日本の侵略に対する抵抗を第一に置く。国内の階級対立は一時的に二次的となる。「一時的に」に注意したい。']
   ]}
 },
} // end of volume 1
